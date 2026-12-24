import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Colorectal Surgery: Oncologic and Technical Principles`,

  overview: `Colorectal cancer is one of the commonest cancers in the world and one of the commonest operations a general surgeon performs with curative intent. Its outcome depends, more than for almost any other solid tumour, on the quality of the operation. Two surgeons can remove the same tumour from the same patient; one leaves a clear circumferential margin, an intact mesorectum and twenty lymph nodes in the specimen, the other tears the mesorectal envelope, retrieves six nodes and leaves tumour on the pelvic side wall. The first patient has a good chance of cure; the second is likely to return within two years with pelvic recurrence, which is painful, difficult to treat and usually fatal. Oncologic principles are therefore not abstractions for the examination hall; they are the technical decisions a registrar makes with the diathermy in hand.

This lecture is about those principles and about the technical craft that delivers them. It is deliberately focused. Screening, the molecular genetics of carcinogenesis and the medical oncology of metastatic disease are covered in a separate library article on colorectal cancer from screening to treatment, and benign colorectal and anorectal diseases have their own articles. Here the emphasis is on what the surgeon must know to stage the disease, plan and perform a sound resection, join bowel safely, make a good stoma, run modern perioperative care, recognise and manage complications, and handle the emergency presentation that is so common in our practice.

In high-income countries the disease is mainly one of people over 60, and population screening means that a growing proportion of tumours are found early. In Nigeria and across West Africa the picture is different. Published Nigerian series repeatedly describe a younger age at presentation than in Western series, a high proportion of rectal tumours, late presentation with obstruction, bleeding, anaemia or a palpable mass, and frequent delays because rectal bleeding was attributed to haemorrhoids or treated with herbal remedies before a digital rectal examination was done. Access to MRI, radiotherapy and chemotherapy is uneven, histopathology turnaround can be slow, and many patients pay out of pocket. A surgeon in Enugu must therefore know the international standard and also how to deliver as much of it as possible with the resources at hand.

The lecture proceeds in a logical order: definitions and scope; surgical anatomy; pathology and modes of spread; staging; preoperative assessment and the multidisciplinary team; the core principles of oncologic resection; the standard colonic operations; rectal cancer surgery including total mesorectal excision and neoadjuvant therapy; anastomotic technique; stomas; enhanced recovery and perioperative care; complications, especially anastomotic leak; emergency colorectal cancer surgery; adjuvant therapy, follow-up and prognosis; and finally special groups and practice in resource-limited settings. Each section is written to be taught from, with tables for the classifications and comparisons that examiners expect candidates to reproduce.`,

  learningObjectives: [
    `Describe the surgical anatomy of the colon and rectum, including the arterial supply, lymphatic drainage, mesorectal fascia and autonomic nerves, and relate each to the conduct of a cancer resection.`,
    `Stage colorectal cancer using the TNM (eighth edition) system, interpret a rectal cancer staging MRI report, and explain why circumferential resection margin and extramural venous invasion matter.`,
    `State the principles of oncologic colorectal resection: adequate margins, high vascular ligation, complete mesocolic or mesorectal excision, en bloc resection of adherent structures and adequate lymph node harvest.`,
    `Select the correct standard operation for a tumour at each site of the colon and rectum, and outline the indications for anterior resection, abdominoperineal excision, Hartmann's procedure and local excision.`,
    `Explain the principles of safe intestinal anastomosis and of stoma construction, and list the complications of each with their prevention and management.`,
    `Apply enhanced recovery after surgery (ERAS) principles, antibiotic and thromboprophylaxis to the elective colorectal patient.`,
    `Recognise and grade anastomotic leak and construct a management plan based on the patient's physiology and the site and size of the leak.`,
    `Plan the emergency management of obstructing, perforated and bleeding colorectal cancer, and adapt oncologic principles to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Colorectal cancer means adenocarcinoma arising in the colon or rectum; more than nine in ten malignant colorectal tumours are adenocarcinomas, and this lecture is about them. Neuroendocrine tumours, lymphomas, gastrointestinal stromal tumours and squamous carcinomas of the anal canal behave differently and are treated differently.

The distinction between **colon** and **rectum** is not academic, because the two are staged, treated and followed up differently. The rectum lies in the bony pelvis, has no serosa over most of its circumference, is surrounded by the mesorectum, and its cancers recur locally in the pelvis if the mesorectum is not excised intact. Rectal cancers may need preoperative radiotherapy; colon cancers almost never do. Definitions of the upper limit of the rectum vary. Many surgeons and radiologists now use the MRI definition, the level of the sigmoid take-off (where the sigmoid mesentery leaves the sacral promontory); others use a measured distance of 12 cm or 15 cm from the anal verge on rigid sigmoidoscopy. The working subdivision used in planning is:

| Part of rectum | Distance of lower edge from anal verge (rigid scope) | Practical significance |
|---|---|---|
| Low rectum | Up to about 5 cm | Sphincter preservation difficult; highest risk of involved margin |
| Mid rectum | About 5–10 cm | Usually needs total mesorectal excision and a low anastomosis |
| Upper rectum | About 10–15 cm | Partial mesorectal excision with a 5 cm mesorectal margin is acceptable |

**Global burden.** According to GLOBOCAN estimates, colorectal cancer is the third commonest cancer worldwide and the second commonest cause of cancer death, with rising incidence in countries undergoing economic transition and, worryingly, a rising incidence of early-onset disease (under 50 years) in several high-income countries.

**Nigerian and West African picture.** Colorectal cancer was once considered rare in Africa, but hospital-based series from Nigerian teaching hospitals over the last three decades report increasing numbers. Recurrent observations are a younger median age than in Western series, a high proportion of rectal tumours, a high proportion of mucinous and signet-ring histology in some series, advanced stage at presentation, and long delays between the first symptom and diagnosis. Because these are hospital series rather than population registries, they describe the patients who reach us rather than true incidence, but they define the clinical problem we face.

**Why technique matters.** Before total mesorectal excision was popularised, local recurrence after rectal cancer surgery was commonly reported at 20–40%. Units that adopted meticulous TME with pathological audit of the specimen reported local recurrence below 10%, and later trials combining TME with selective radiotherapy reduced it further. Similar, though smaller, gains have been reported for complete mesocolic excision in colon cancer. Surgeon and unit volume, specimen quality and lymph node yield are measurable surrogates of surgical quality and are increasingly audited.`,
      subsections: [
        {
          title: `Risk factors the surgeon should ask about`,
          content: `A focused history at the first visit identifies patients who need genetic counselling, a more extensive operation or closer surveillance.

- **Age**: risk rises steeply after 50, but young age does not exclude cancer, especially in our population.
- **Family history**: one first-degree relative with colorectal cancer roughly doubles the risk; several relatives, or relatives affected young, suggest a hereditary syndrome.
- **Hereditary syndromes**: Lynch syndrome (mismatch repair gene mutations, right-sided and synchronous tumours, endometrial cancer in women) and familial adenomatous polyposis (hundreds to thousands of adenomas, cancer almost certain without colectomy).
- **Inflammatory bowel disease**: long-standing extensive ulcerative colitis or Crohn's colitis.
- **Previous adenoma or colorectal cancer**: metachronous tumours occur, so the whole colon must be examined.
- **Lifestyle**: diets high in red and processed meat and low in fibre, obesity, physical inactivity, smoking and alcohol.

These factors matter to the surgeon because a patient with Lynch syndrome or polyposis may be better served by a more extensive colectomy than the segmental resection that would suffice for sporadic cancer.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Colon and Rectum`,
      content: `An oncologic resection is an anatomical operation: the surgeon removes the tumour together with the lymphovascular territory that drains it, enclosed in its intact embryological envelope. Knowing the arteries, the planes and the nerves is therefore the foundation of the technique.

**Embryological planes.** The ascending and descending colon are secondarily retroperitoneal: their mesenteries fused with the posterior parietal peritoneum during development, forming the fascia of Toldt. Mobilisation of the colon is the separation of this fused mesocolon from the retroperitoneum (Gerota's fascia, ureter, gonadal vessels and duodenum) along an avascular embryological plane. Staying in this plane keeps the mesocolon intact and protects the ureter; straying into the mesentery causes bleeding and breaches the envelope, and straying too deep injures the retroperitoneal structures.

**Arterial supply.**

| Artery | Origin | Territory | Surgical relevance |
|---|---|---|---|
| Ileocolic | Superior mesenteric artery (SMA) | Terminal ileum, caecum, appendix | Ligated at its origin in right hemicolectomy |
| Right colic | SMA (present in a minority as a separate trunk) | Ascending colon | Often arises from the ileocolic or middle colic |
| Middle colic | SMA | Transverse colon | Right branch taken in right hemicolectomy; whole trunk in extended right or transverse colectomy |
| Left colic | Inferior mesenteric artery (IMA) | Descending colon, splenic flexure | Preserved in a low tie |
| Sigmoid branches | IMA | Sigmoid colon | Taken in sigmoid colectomy |
| Superior rectal | Continuation of IMA | Upper and mid rectum | Main supply of the rectum; travels in the mesorectum |
| Middle rectal | Internal iliac artery | Lower rectum (variable) | Runs in the lateral ligaments; may bleed during lateral dissection |
| Inferior rectal | Internal pudendal artery | Anal canal | Divided in the perineal phase of abdominoperineal excision |

The **marginal artery** (of Drummond) runs along the mesenteric border of the colon and links the SMA and IMA territories. It is weakest at the splenic flexure (**Griffiths' point**) and at the rectosigmoid junction (**Sudeck's point**), the two classical watershed areas. After high ligation of the IMA, the left colon used for a colorectal anastomosis survives on the middle colic artery through the marginal artery, so the marginal artery must be preserved and its pulsatile bleeding at the cut end confirmed before anastomosis.

**Venous drainage.** The inferior mesenteric vein runs separately from the artery, lateral to the duodenojejunal flexure, and usually joins the splenic vein behind the pancreas (less often the superior mesenteric vein or their confluence); dividing it at the lower border of the pancreas is a key step in splenic flexure mobilisation. Colonic venous blood drains to the portal vein, which explains why the liver is the commonest site of distant metastasis, whereas the lower rectum also drains to the systemic circulation through the middle and inferior rectal veins, so low rectal cancers can metastasise to the lung without liver involvement.

**Lymphatic drainage.** Lymph passes through four tiers of nodes that follow the arteries: epicolic (on the bowel wall), paracolic (along the marginal artery), intermediate (along the named arteries) and principal or central (at the origin of the named arteries from the SMA or IMA). Spread generally proceeds stepwise along the arteries, which is the rationale for ligating the feeding vessel at its origin. Lymphatic spread along the bowel wall beyond about 5 cm is uncommon, which is the basis of the traditional longitudinal margin.`,
      subsections: [
        {
          title: `The mesorectum and pelvic fasciae`,
          content: `The **mesorectum** is the fatty, lymphovascular tissue that surrounds the rectum, thickest posteriorly and laterally, and contains the superior rectal vessels and the pararectal lymph nodes. It is enclosed in a thin, glistening fascial envelope, the **mesorectal (visceral) fascia**. Outside it lies the **parietal (presacral) fascia** covering the sacrum, the presacral veins and the pelvic autonomic nerves. Between the two is a loose areolar plane, the "holy plane" described by Heald, which is almost bloodless when entered correctly.

- **Waldeyer's fascia** (rectosacral fascia) runs from the presacral fascia at about the fourth sacral segment to the mesorectal fascia and must be divided sharply to reach the pelvic floor; tearing it bluntly can avulse presacral veins, which bleed torrentially.
- **Denonvilliers' fascia** lies anterior to the lower rectum, between it and the prostate and seminal vesicles in the male or the vagina in the female. For anterior tumours the dissection is kept anterior to this fascia to secure the margin; for posterior tumours it can be taken behind it to spare the nerves.
- The **lateral ligaments** are condensations of tissue carrying the middle rectal vessels and nerve fibres to the rectum; they are divided close to the mesorectal fascia, not close to the pelvic side wall.
- The mesorectum tapers and ends at the level of the levator ani, so in very low tumours there is little fat between the tumour and the circumferential margin. This is why low rectal cancers have the highest rate of involved margins and why the abdominoperineal specimen classically "cones in" if the dissection follows the mesorectum all the way down.`,
        },
        {
          title: `Pelvic autonomic nerves`,
          content: `Bladder and sexual dysfunction after rectal surgery are usually nerve injuries, and most are avoidable.

| Nerve | Where it is at risk | Consequence of injury |
|---|---|---|
| Superior hypogastric plexus (sympathetic) | Anterior to the aorta at the origin of the IMA, during high ligation | Ejaculatory failure, retrograde ejaculation |
| Hypogastric nerves (sympathetic) | Posterolateral, at the start of the posterior pelvic dissection, just outside the mesorectal fascia | Ejaculatory dysfunction, bladder storage symptoms |
| Pelvic splanchnic nerves, S2–S4 (parasympathetic) | Lateral pelvic side wall, during division of the lateral ligaments | Erectile dysfunction, impaired bladder emptying |
| Inferior hypogastric (pelvic) plexus and neurovascular bundles | Anterolateral to the lower rectum near the seminal vesicles and prostate | Erectile dysfunction, urinary retention |

To protect the superior hypogastric plexus, the IMA is ligated 1–2 cm from its origin after the nerve trunks have been swept posteriorly, rather than flush with the aorta. Staying exactly on the mesorectal fascia during the posterior and lateral dissection preserves the hypogastric nerves and splanchnic nerves.`,
        },
      ],
    },
    {
      title: `Pathology, Spread and Staging`,
      content: `Most colorectal adenocarcinomas develop through the adenoma–carcinoma sequence over many years; a smaller proportion arise through the serrated pathway, typically in the right colon, and a minority in hereditary or inflammatory settings. For the surgeon, the pathology that matters is how the tumour spreads, because each route of spread has a corresponding technical principle.

| Mode of spread | Mechanism | Surgical principle that addresses it |
|---|---|---|
| Direct (local) | Through the bowel wall into mesentery, peritoneum and adjacent organs | En bloc resection of adherent organs; never separate a tumour from an adherent structure |
| Lymphatic | Stepwise along nodes following the arteries | High ligation at the origin of the feeding artery; complete mesocolic or mesorectal excision |
| Haematogenous | Portal vein to liver; systemic veins (low rectum) to lung | Early vascular ligation (debated); staging CT of chest, abdomen and pelvis |
| Transcoelomic | Seeding of peritoneal surfaces, ovaries (Krukenberg), pouch of Douglas | Careful inspection of peritoneum; avoid tumour perforation |
| Implantation | Exfoliated cells in the lumen or wound | Rectal washout before distal transection; wound protection; avoid perforation |

**Macroscopic types.** Tumours may be annular (stenosing, typical of the left colon, presenting with obstruction), ulcerative, polypoid or exophytic (typical of the caecum, presenting with anaemia), or diffusely infiltrating (linitis-like, uncommon). Mucinous carcinoma (more than half the tumour composed of extracellular mucin) and signet-ring cell carcinoma have a worse prognosis, a higher rate of peritoneal spread and, for rectal tumours, a poorer response to chemoradiotherapy.

**Histological features reported on the resection specimen that change management**

- **Grade** (low grade versus high grade).
- **Depth of invasion** (pT) and **nodal status** (pN), with the number of nodes examined and involved.
- **Lymphovascular and perineural invasion.**
- **Extramural venous invasion (EMVI)**: tumour within veins beyond the muscularis propria; a strong predictor of distant metastasis.
- **Tumour deposits**: discrete tumour nodules in the mesentery without residual node structure, classified as N1c if no nodes are involved.
- **Tumour budding**: increasingly reported, particularly in early cancers removed endoscopically.
- **Margins**: proximal, distal and, most importantly for the rectum, the circumferential resection margin (CRM).
- **Plane of surgery** (mesorectal or mesocolic grade): a direct audit of the surgeon.
- **Mismatch repair (MMR) or microsatellite instability (MSI) status**, which identifies possible Lynch syndrome and affects adjuvant and metastatic treatment choices.`,
      subsections: [
        {
          title: `The circumferential resection margin`,
          content: `The **circumferential resection margin** is the non-peritonealised surgical surface of the specimen, created by the surgeon's dissection. It is most relevant to the rectum, but also applies to the ascending and descending colon, whose posterior surfaces are dissected off the retroperitoneum. The CRM is considered **involved** when tumour (primary, node, deposit or tumour in a vein) lies **1 mm or less** from the inked surgical surface.

An involved CRM is the strongest single predictor of local recurrence after rectal cancer surgery and is also associated with distant metastasis and poorer survival. It reflects either an advanced tumour that has outgrown the mesorectum (a staging problem, addressed by MRI and neoadjuvant therapy) or a breach of the mesorectal fascia during dissection (a surgical problem, addressed by technique). The pathologist's assessment of the mesorectal plane separates the two.

| Mesorectal grade | Description | Implication |
|---|---|---|
| Mesorectal plane (complete) | Intact, smooth mesorectum; only minor irregularities; no defect deeper than 5 mm | Good surgery; lowest local recurrence |
| Intramesorectal plane (nearly complete) | Moderate bulk; irregular surface; no exposed muscularis propria | Intermediate risk |
| Muscularis propria plane (incomplete) | Little bulk; defects reaching muscularis propria | Highest risk of involved CRM and recurrence |`,
        },
        {
          title: `TNM staging and stage grouping`,
          content: `Staging answers two questions: can this tumour be removed with curative intent, and does the patient need treatment before or after surgery? Clinical staging (cTNM) comes from examination, endoscopy and imaging; pathological staging (pTNM) from the resection specimen; and after neoadjuvant therapy the prefix "y" is used (ypTNM).

**TNM classification (UICC/AJCC eighth edition), summarised**

| Category | Definition |
|---|---|
| Tis | Carcinoma in situ: intraepithelial or invading the lamina propria only |
| T1 | Invades submucosa |
| T2 | Invades muscularis propria |
| T3 | Invades through the muscularis propria into pericolorectal tissues |
| T4a | Penetrates the visceral peritoneum |
| T4b | Directly invades or is adherent to other organs or structures |
| N0 | No regional node metastasis |
| N1a | Metastasis in 1 regional node |
| N1b | Metastasis in 2–3 regional nodes |
| N1c | Tumour deposits in subserosa, mesentery or non-peritonealised pericolic or perirectal tissue, without nodal metastasis |
| N2a | Metastasis in 4–6 regional nodes |
| N2b | Metastasis in 7 or more regional nodes |
| M1a | Metastasis confined to one organ, without peritoneal metastasis |
| M1b | Metastasis in more than one organ, without peritoneal metastasis |
| M1c | Peritoneal metastasis, with or without other organ involvement |

**Stage grouping (eighth edition)**

| Stage | T | N | M |
|---|---|---|---|
| 0 | Tis | N0 | M0 |
| I | T1–T2 | N0 | M0 |
| IIA | T3 | N0 | M0 |
| IIB | T4a | N0 | M0 |
| IIC | T4b | N0 | M0 |
| IIIA | T1–T2 with N1/N1c, or T1 with N2a | N1–N2a | M0 |
| IIIB | T3–T4a with N1/N1c; T2–T3 with N2a; T1–T2 with N2b | N1–N2b | M0 |
| IIIC | T4a with N2a; T3–T4a with N2b; T4b with N1–N2 | N1–N2 | M0 |
| IVA | Any T | Any N | M1a |
| IVB | Any T | Any N | M1b |
| IVC | Any T | Any N | M1c |

**Historical systems.** Dukes' classification (A: confined to the bowel wall; B: through the wall without nodal involvement; C: lymph node metastasis; with D, added later, for distant metastasis) and its modifications such as Astler–Coller are still quoted in older Nigerian literature and by some examiners. Candidates should know them, but TNM is the system that drives treatment and must be used in clinical records.

**Adequate nodal staging.** A minimum of **12 lymph nodes** should be examined to call a colon cancer node-negative with confidence. Fewer nodes may mean an inadequate operation, a poor pathological dissection, or (in the rectum) a response to neoadjuvant therapy, which often reduces node yield. A low node count in an apparently node-negative colon cancer is regarded as a high-risk feature when adjuvant chemotherapy is being considered.`,
        },
        {
          title: `Rectal cancer MRI: what the report must say`,
          content: `High-resolution pelvic MRI is the cornerstone of rectal cancer staging because it shows the tumour's relationship to the mesorectal fascia, the predicted CRM. A structured report should state:

1. The height of the lower edge of the tumour from the anal verge and its relation to the anorectal junction and the puborectalis.
2. The T stage, including the depth of extramural spread beyond the muscularis propria in millimetres (often subclassified T3a under 1 mm, T3b 1–5 mm, T3c 5–15 mm, T3d over 15 mm).
3. The shortest distance from tumour, involved node, deposit or EMVI to the mesorectal fascia; 1 mm or less means the **CRM is threatened** (some guidelines and radiologists also flag 1–2 mm as "at risk").
4. The presence or absence of **EMVI**.
5. Suspicious mesorectal nodes and suspicious **lateral pelvic (internal iliac and obturator) nodes**.
6. For low tumours, involvement of the internal sphincter, intersphincteric plane, external sphincter or levator ani.

On the basis of MRI, rectal cancers are commonly divided into risk groups. An "early" tumour (for example T1–T2 or limited T3 with clear predicted CRM, no EMVI and no suspicious nodes) can usually go straight to surgery; an "intermediate" or "locally advanced" tumour may benefit from short-course or long-course radiotherapy; and a tumour with a threatened CRM, T4 disease, EMVI or lateral nodes generally needs neoadjuvant treatment aimed at shrinking it away from the planned plane of excision. Exact risk-group definitions differ between the ESMO, NCCN and national guidelines.

**Endorectal ultrasound** is more accurate than MRI for distinguishing T1 from T2 and is useful when local excision of an early cancer is being considered, but it cannot assess the mesorectal fascia of bulky tumours.`,
        },
        {
          title: `Staging for distant disease`,
          content: `- **Contrast-enhanced CT of the chest, abdomen and pelvis** is the standard staging investigation for both colon and rectal cancer, looking for liver, lung and peritoneal metastases, nodal disease and local invasion.
- **Liver MRI** characterises indeterminate liver lesions and maps metastases before liver resection.
- **PET-CT** is not routine; it is used for suspected recurrence, a rising CEA with normal imaging, and before major resection of metastatic disease.
- **Carcinoembryonic antigen (CEA)** is measured before surgery. It is neither sensitive nor specific enough for diagnosis, but a raised preoperative value carries prognostic weight and provides a baseline for follow-up; failure to fall to normal after resection suggests residual disease.

Where CT is unavailable or unaffordable, chest radiography and abdominal ultrasound of the liver are acceptable minimum staging, with the understanding that small metastases will be missed and that operative inspection and palpation of the liver become more important.`,
        },
      ],
    },
    {
      title: `Preoperative Assessment and the Multidisciplinary Team`,
      content: `A good colorectal cancer operation begins weeks before the knife: confirming the diagnosis, completing staging, preparing the patient and planning the operation in a multidisciplinary team (MDT) meeting that includes surgeon, radiologist, pathologist, oncologist and stoma nurse.

**Confirming the diagnosis**

- **Digital rectal examination** in every patient with rectal bleeding or change in bowel habit. It detects most low rectal cancers, assesses fixity and the relation to the sphincters, and costs nothing.
- **Rigid sigmoidoscopy** measures the height of a rectal tumour from the anal verge more reliably than a flexible scope, and allows biopsy in the clinic.
- **Colonoscopy** with biopsy is the investigation of choice. It must reach the caecum because synchronous cancers occur in a few percent of patients and synchronous adenomas are common. If an obstructing tumour prevents complete colonoscopy, CT colonography before surgery or colonoscopy within 3–6 months after surgery is required.
- **Tattooing** of small tumours or malignant polyp sites with India ink, placed at several points around the lumen, allows them to be found at laparoscopy, where the bowel cannot be palpated.

**Assessing and optimising the patient**

- **Anaemia** is common and is an independent risk factor for complications and transfusion. Iron deficiency should be identified and treated before elective surgery; intravenous iron corrects it faster than oral iron when surgery is a few weeks away. Transfusion should follow restrictive thresholds.
- **Nutrition**: weight loss, low albumin and sarcopenia predict complications, including anastomotic leak. Malnourished patients benefit from preoperative oral nutritional supplements and, if severely malnourished, a period of nutritional support.
- **Comorbidity and fitness**: cardiorespiratory assessment, glycaemic control, smoking cessation and, where available, prehabilitation (exercise, nutrition and psychological preparation).
- **Frailty** in older patients predicts outcome better than age.

**Planning the operation**

- Choice of operation according to tumour site and stage; open versus laparoscopic approach.
- Need for neoadjuvant therapy (rectal cancer) or for synchronous resection of metastases.
- Likelihood of a stoma, and **preoperative stoma siting** by a stoma nurse or trained surgeon for every patient who might need one.
- **Informed consent** covering the operation, the possibility of a temporary or permanent stoma, anastomotic leak, sexual and urinary dysfunction (rectal surgery), and the likely bowel function afterwards.`,
      subsections: [
        {
          title: `Clinical presentation by tumour site`,
          content: `The symptoms of colorectal cancer depend on where the tumour lies, because the calibre of the bowel and the consistency of its contents change from right to left. Examiners expect candidates to contrast the right colon, the left colon and the rectum.

| Feature | Right colon (caecum, ascending) | Left colon (descending, sigmoid) | Rectum |
|---|---|---|---|
| Usual macroscopic type | Exophytic, polypoid | Annular, stenosing | Ulcerating or annular |
| Bowel contents | Liquid | Semi-solid to formed | Formed |
| Dominant symptoms | Fatigue, breathlessness, weight loss, vague right-sided pain | Change in bowel habit, colicky pain, dark blood mixed with stool | Fresh bleeding, mucus, tenesmus, sense of incomplete evacuation |
| Typical signs | Iron-deficiency anaemia, right iliac fossa mass | Distension, left iliac fossa mass | Mass on digital rectal examination |
| Typical emergency | Anaemia; occasionally obstruction at the ileocaecal valve | Large bowel obstruction | Obstruction, fistula to bladder or vagina in advanced disease |

**Symptoms that suggest advanced disease** include pain in the sacrum or perineum (posterior or lateral pelvic invasion), pneumaturia or faeculent vaginal discharge (fistula), jaundice or hepatomegaly (liver metastases), ascites and an umbilical (Sister Mary Joseph) nodule (peritoneal disease), and a fixed mass on rectal examination.

**Differential diagnosis.** In our setting the important differentials of a colorectal mass or bleeding are haemorrhoids (which may coexist with cancer), ileocaecal tuberculosis and amoeboma (both mimic a right iliac fossa or caecal mass), diverticular disease (less common in Nigeria than in Western populations), inflammatory bowel disease, lymphoma, and anal or anorectal squamous carcinoma. Histology settles the question, which is why biopsy before major surgery matters.

**Basic investigations** at the first visit are a full blood count (microcytic anaemia), renal function and electrolytes, liver function tests, serum albumin, CEA, blood grouping, and in the patient with obstruction an erect chest radiograph and plain abdominal film.`,
        },
        {
          title: `Malignant polyps and early cancers`,
          content: `A polyp removed endoscopically may turn out to contain invasive cancer (a pT1 "malignant polyp"). The question is whether polypectomy alone is curative or whether a formal resection is needed to remove possible nodal disease. Features associated with a higher risk of residual disease or lymph node metastasis include:

- An involved or close resection margin (commonly defined as cancer within 1 mm of the diathermy margin).
- Poorly differentiated or signet-ring histology.
- Lymphovascular invasion.
- High-grade tumour budding.
- Deep submucosal invasion (for example Haggitt level 4 in pedunculated polyps or Kikuchi sm3 in sessile lesions).
- Piecemeal removal that prevents assessment of the margin.

If none of these is present, endoscopic surveillance is usually adequate. If any is present, the MDT should consider segmental resection with lymphadenectomy, weighing the risk of nodal disease against the patient's operative risk. For early rectal cancers, transanal local excision (transanal endoscopic microsurgery or transanal minimally invasive surgery) is an option in selected low-risk T1 tumours or in patients unfit for major surgery.`,
        },
      ],
    },
    {
      title: `Principles of Oncologic Resection`,
      content: `The principles below apply to every curative colorectal cancer operation, open or laparoscopic. They are worth learning as a list because examiners ask for them directly, but they are better understood as answers to the modes of spread described earlier.

1. **Adequate longitudinal margins.** For colon cancer, a margin of at least 5 cm proximally and distally is the traditional minimum; in practice the extent of resection is determined by the vascular pedicle that is ligated, and the margins are usually much longer. For rectal cancer, a distal mural margin of 1 cm is generally accepted (even less in carefully selected low tumours after neoadjuvant therapy), because distal intramural spread beyond 1 cm is uncommon, but the distal **mesorectal** margin must be 5 cm or reach the pelvic floor.
2. **High vascular ligation.** The feeding artery is divided at or near its origin so that the central (principal) nodes are removed with the specimen. For left-sided and rectal cancers this means a high tie of the IMA; for right-sided cancers, ligation of the ileocolic and, where relevant, right and middle colic vessels at their origins.
3. **Complete mesocolic or mesorectal excision.** The mesentery is removed intact within its fascial envelope, by sharp dissection in the embryological plane, without breaching it. This is complete mesocolic excision (CME) for colon cancer and total mesorectal excision (TME) for rectal cancer.
4. **En bloc resection.** Any organ or structure adherent to the tumour (abdominal wall, bladder, uterus, small bowel, ovary) is excised in continuity with it. Adhesion may be inflammatory or malignant and cannot be distinguished at operation; separating them risks tumour spillage and an R1 or R2 resection, and converts a curable T4b cancer into an incurable one.
5. **Adequate lymphadenectomy**, yielding at least 12 nodes for staging.
6. **Avoidance of tumour perforation and spillage.** Gentle handling, early isolation of the tumour, wound protectors at the extraction site, and a cytocidal washout of the rectal stump before distal transection and anastomosis in left-sided and rectal resections.
7. **Negative circumferential margin**, especially in the rectum and in the retroperitoneal colon.
8. **Assessment of the whole abdomen**: liver, peritoneum, ovaries, omentum and the rest of the colon for synchronous lesions.

The aim is an **R0 resection** (no residual tumour, microscopically clear margins). An R1 resection leaves microscopic residual tumour (for example an involved CRM); an R2 resection leaves macroscopic tumour.`,
      subsections: [
        {
          title: `Complete mesocolic excision and central ligation`,
          content: `Complete mesocolic excision with central vascular ligation (CME/CVL), described by Hohenberger and colleagues in 2009, applies the logic of TME to the colon: sharp separation of the visceral (mesocolic) fascia from the parietal fascia, keeping the mesocolon intact, combined with ligation of the supplying vessels at their roots on the SMA or IMA. The Japanese concept of **D3 lymphadenectomy** (removal of epicolic, intermediate and main nodes) is very similar.

Observational series report higher node yields, better mesocolic specimens and lower local recurrence with CME, but the technique, especially for right-sided tumours, involves dissection on the superior mesenteric vein and its tributaries, including the gastrocolic trunk of Henle, where bleeding can be serious. Randomised evidence of a survival benefit is still accumulating, and not all guidelines mandate full CME/CVL. What is universally accepted is that an intact mesocolic plane, a high tie and an adequate node yield are markers of a good operation.`,
        },
        {
          title: `High tie versus low tie of the IMA`,
          content: `| Feature | High tie (at or near the aortic origin) | Low tie (below the left colic artery) |
|---|---|---|
| Nodes removed | Includes the apical (principal) IMA nodes | Apical nodes may be left behind |
| Reach for a low anastomosis | Better, especially combined with IMV division and splenic flexure mobilisation | More limited |
| Blood supply to the left colon | Depends on the marginal artery from the middle colic | Left colic artery preserved |
| Nerve risk | Superior hypogastric plexus at risk if ligated flush with the aorta | Lower risk |

Survival benefit from routine high tie has not been proven conclusively in randomised trials, but high tie provides better staging, improves reach and is standard practice in most units for rectal and sigmoid cancer. The safe compromise is to ligate the IMA 1–2 cm from the aorta after identifying and sweeping away the nerves, and to confirm good marginal arterial bleeding from the proximal colon before anastomosis.`,
        },
      ],
    },
    {
      title: `Standard Colonic Resections`,
      content: `The operation is determined by the tumour's lymphovascular territory, not by its exact position. The table summarises the standard resections; surgeons and units vary in detail, especially for splenic flexure and transverse colon tumours.

| Tumour site | Standard operation | Vessels ligated | Anastomosis |
|---|---|---|---|
| Caecum, ascending colon | Right hemicolectomy | Ileocolic, right colic (if present), right branch of middle colic | Ileocolic (ileo-transverse) |
| Hepatic flexure, proximal transverse | Extended right hemicolectomy | As above plus middle colic trunk | Ileo-descending or ileo-transverse |
| Mid-transverse colon | Extended right hemicolectomy or transverse colectomy | Middle colic at origin | Ileocolic or colocolic |
| Splenic flexure | Extended right hemicolectomy, segmental splenic flexure resection or left hemicolectomy | Middle colic left branch and/or left colic | Variable |
| Descending colon | Left hemicolectomy | Left colic (often IMA high tie) | Colocolic or colorectal |
| Sigmoid colon | Sigmoid colectomy or high anterior resection | IMA (high tie) | Colorectal |
| Synchronous tumours, Lynch syndrome, obstructed left colon with caecal compromise | Subtotal or total colectomy | Multiple | Ileosigmoid or ileorectal |

**Right hemicolectomy: key steps**

1. Laparotomy (midline or transverse) or laparoscopy; full staging inspection of the abdomen.
2. Medial-to-lateral or lateral-to-medial mobilisation of the right colon and its mesentery off the retroperitoneum in the plane anterior to Gerota's fascia, identifying and protecting the duodenum, right ureter and gonadal vessels.
3. Division of the ileocolic vessels at their origin from the SMA and of the right branch of the middle colic (or the trunk, for extended resections).
4. Mobilisation of the hepatic flexure, separating the greater omentum from the transverse colon (or taking the omentum with the specimen for tumours near the flexure).
5. Division of the terminal ileum about 10–15 cm from the ileocaecal valve and of the transverse colon at the chosen level, with confirmation of bleeding from both ends.
6. Ileocolic anastomosis (stapled side-to-side or hand-sewn end-to-end or end-to-side) and closure of the mesenteric defect, if the surgeon's practice is to close it.

**Left hemicolectomy and sigmoid colectomy.** The left colon is mobilised along the white line of Toldt, the left ureter and gonadal vessels are identified and protected, the IMA is ligated and the IMV divided as appropriate. For a tension-free colorectal anastomosis after sigmoid or rectal resection, the **splenic flexure** is mobilised (completely or partially) and the IMV divided at the lower border of the pancreas. Splenic injury from traction on the omentum and splenocolic ligament is a recognised complication, and the dissection should be done under direct vision.`,
      subsections: [
        {
          title: `Laparoscopic and robotic colectomy`,
          content: `Randomised trials such as the COST trial in the United States, the European COLOR trial and the British CLASICC trial established that laparoscopic resection of colon cancer, performed by trained surgeons, gives oncological outcomes (recurrence and survival) equivalent to open surgery, with less pain, faster return of bowel function and shorter hospital stay. For rectal cancer, results of trials comparing laparoscopic with open TME have been less uniform with respect to specimen quality, and the procedure is technically demanding in a narrow male pelvis. Robotic surgery offers better instrument articulation in the pelvis, but trials have not shown clear oncological superiority over laparoscopy, and its cost places it beyond most African centres at present.

The principles do not change with the approach: the same planes, the same high ligation, the same intact specimen. A laparoscopic operation that produces a torn mesorectum and eight nodes is a worse cancer operation than a careful open one. Conversion to open surgery is a sound decision, not a failure, when progress is unsafe or the plane is lost.`,
        },
      ],
    },
    {
      title: `Rectal Cancer Surgery and Neoadjuvant Therapy`,
      content: `Rectal cancer is where surgical technique has the largest effect on outcome. The goals are an R0 resection with a clear CRM, an intact mesorectum, preservation of the sphincters and pelvic nerves where possible, and a functional, durable reconstruction.

**Total mesorectal excision.** TME is the sharp dissection, under direct vision, of the entire mesorectum within its fascial envelope, in the areolar plane between the mesorectal and parietal fasciae, down to the pelvic floor. It is the standard for cancers of the mid and low rectum. For upper rectal tumours, a **partial (tumour-specific) mesorectal excision** dividing the mesorectum at right angles 5 cm below the tumour is oncologically equivalent and avoids an ultra-low anastomosis. The dissection proceeds posteriorly first (in the presacral plane, dividing Waldeyer's fascia sharply), then laterally (dividing the lateral ligaments close to the mesorectum), and anteriorly (in front of or behind Denonvilliers' fascia depending on tumour position). Blunt hand dissection, which tears the mesorectum and the presacral veins, is not acceptable.

**Choice of operation**

| Operation | Indication | Reconstruction |
|---|---|---|
| High anterior resection | Rectosigmoid and upper rectal cancer | Colorectal anastomosis above the peritoneal reflection |
| Low anterior resection with TME | Mid and low rectal cancer where a clear distal and circumferential margin can be achieved above the sphincters | Low colorectal or coloanal anastomosis, usually with a defunctioning loop ileostomy |
| Intersphincteric resection | Very low tumours not invading the external sphincter, in selected patients with good continence | Hand-sewn coloanal anastomosis with defunctioning stoma |
| Abdominoperineal excision (APE) | Tumour invading the sphincters or levators, or where a clear distal margin would leave no functional sphincter, or poor baseline continence | Permanent end colostomy |
| Extralevator APE (ELAPE) | Low tumours involving or close to the levators | Permanent colostomy; perineal wound may need a flap |
| Hartmann's procedure | Frail patients, poor continence, or where an anastomosis is unsafe | End colostomy; rectal stump closed |
| Local excision (TEM/TAMIS) | Selected low-risk T1 tumours, or patients unfit for major surgery | None |

**Abdominoperineal excision** removes the rectum, anal canal and sphincters through combined abdominal and perineal approaches. The conventional APE specimen tends to narrow at the level of the levators (the "waist"), which is where most involved margins and perforations occurred; the **extralevator** approach, usually performed with the patient prone for the perineal phase, takes the levators en bloc to produce a cylindrical specimen. The large perineal defect, especially after radiotherapy, has a high rate of wound complications and may need closure with a myocutaneous flap or biological mesh; this is a natural point of collaboration between colorectal and plastic surgeons.`,
      subsections: [
        {
          title: `Neoadjuvant therapy for rectal cancer`,
          content: `Preoperative treatment aims to reduce local recurrence, shrink a tumour away from the mesorectal fascia, increase the chance of an R0 resection and, in some patients, allow organ preservation. Landmark trials shaped current practice: the **Swedish Rectal Cancer Trial** (short-course preoperative radiotherapy improved local control and survival in the pre-TME era); the **Dutch TME trial** (short-course radiotherapy reduced local recurrence even with standardised TME); and the **German CAO/ARO/AIO-94 trial** (preoperative chemoradiotherapy gave lower local recurrence and less toxicity than the same treatment given postoperatively).

| Regimen | Schedule | Interval to surgery | Typical use |
|---|---|---|---|
| Short-course radiotherapy (SCRT) | 25 Gy in 5 fractions over one week | Immediate (within about a week) or delayed (6–8 weeks or more) | Intermediate-risk tumours with clear predicted CRM; frail patients |
| Long-course chemoradiotherapy (CRT) | 45–50.4 Gy in 25–28 fractions with concurrent fluoropyrimidine (capecitabine or 5-FU) | Usually 6–12 weeks | Threatened CRM, T4, low tumours where downstaging is needed |
| Total neoadjuvant therapy (TNT) | SCRT or CRT plus systemic chemotherapy, all before surgery | After completion of all treatment | High-risk locally advanced tumours; increases complete response rates |

Trials such as RAPIDO (short-course radiotherapy followed by chemotherapy before TME) and PRODIGE 23 (induction chemotherapy before chemoradiotherapy) reported reduced disease-related treatment failure or improved disease-free survival with TNT compared with standard chemoradiotherapy, and TNT is now recommended for high-risk tumours in several guidelines. Details of patient selection differ between guidelines, and practice is evolving.

**Response assessment and organ preservation.** A proportion of patients have no residual tumour at operation after neoadjuvant treatment (pathological complete response). Patients with a clinical complete response on examination, endoscopy and MRI may be offered a **watch-and-wait** strategy, first popularised by Habr-Gama in Brazil, with intensive surveillance and salvage surgery for regrowth. This requires reliable MRI, endoscopy and follow-up, and is not appropriate where a patient cannot attend surveillance.`,
        },
        {
          title: `Lateral nodes, transanal TME and other debates`,
          content: `- **Lateral pelvic lymph nodes.** Low rectal tumours can spread to internal iliac and obturator nodes outside the TME plane. Japanese practice has long included prophylactic lateral node dissection; Western practice relies on chemoradiotherapy. Multicentre data suggest that patients with enlarged lateral nodes on the staging MRI have a high lateral recurrence rate with chemoradiotherapy and TME alone, and many units now combine chemoradiotherapy with selective lateral node dissection for nodes that were enlarged at staging or remain enlarged after treatment. Size thresholds and indications are not yet uniform between guidelines.
- **Transanal TME (TaTME)** dissects the lower mesorectum from below, through the anus, which can help in the narrow male pelvis. Reports of urethral injury and unusual patterns of multifocal local recurrence in some national registries led to calls for strict training and audit.
- **Distal margin after neoadjuvant therapy.** Margins of less than 1 cm may be acceptable when the tumour has responded and the mesorectum is completely excised, which allows more sphincter-saving operations.
- **Low anterior resection syndrome (LARS).** A cluster of urgency, frequency, clustering of stools and incontinence after sphincter-preserving surgery, more common after low anastomoses, radiotherapy and leak. Patients choosing between a low anastomosis and a permanent colostomy should be told that a low anastomosis does not guarantee good function.`,
        },
      ],
    },
    {
      title: `Principles of Intestinal Anastomosis`,
      content: `An anastomosis heals by the same biology as any wound: an inflammatory phase in which strength depends almost entirely on the sutures or staples, a proliferative phase from about the third or fourth day in which collagen is laid down, and a long remodelling phase. The submucosa, rich in collagen, is the strength layer and must be included in every suture. Collagenase activity is high around the anastomosis in the first few days, which is one reason why leaks commonly present between the third and seventh postoperative days.

**The principles of a safe anastomosis**

1. **Good blood supply** to both ends: pulsatile bleeding from the marginal artery or the cut edge, healthy pink colour, no venous congestion.
2. **No tension**: adequate mobilisation (including the splenic flexure for low colorectal anastomoses); the bowel should lie in the pelvis without pulling.
3. **Accurate apposition** of healthy bowel, serosa to serosa, with inversion of the mucosa, including the submucosa in each bite.
4. **Healthy tissue**: no tumour, no inflammation, no gross oedema or faecal loading at the cut ends.
5. **A patient fit to heal**: adequate oxygen delivery, normovolaemia, controlled glucose, reasonable nutrition, no high-dose steroids.
6. **No distal obstruction**, which would put pressure on the suture line.
7. **Good technique**: sutures placed about 3–5 mm apart and about 3–5 mm from the edge, tied to approximate rather than strangulate.

**Hand-sewn versus stapled anastomoses.** Systematic reviews show broadly similar leak rates for hand-sewn and stapled ileocolic and colorectal anastomoses in experienced hands; stapled side-to-side ileocolic anastomosis has been associated with fewer leaks than hand-sewn end-to-end in some analyses, and a circular stapler is essential for most low colorectal anastomoses deep in the pelvis. Single-layer interrupted or continuous extramucosal (seromuscular–submucosal) suturing is standard for hand-sewn colonic anastomoses; it is quick, uses less suture and is as safe as two-layer techniques. In our setting, where staplers are expensive or unavailable, a well-performed hand-sewn anastomosis is entirely acceptable for colonic and high rectal anastomoses.

| Configuration | Typical use | Notes |
|---|---|---|
| End-to-end | Colocolic, high colorectal | Size mismatch handled by a Cheatle cut (antimesenteric slit) of the smaller end |
| End-to-side | Ileocolic; low colorectal (Baker-type) | Accommodates size mismatch |
| Side-to-side (functional end-to-end) | Stapled ileocolic after right hemicolectomy | Wide lumen; quick with linear staplers |
| Colonic J-pouch or transverse coloplasty | Low colorectal or coloanal | Improves early function compared with straight coloanal anastomosis |
| Double-stapled colorectal | Low anterior resection | Linear stapler across rectum, circular stapler through the anus |`,
      subsections: [
        {
          title: `Testing and protecting the anastomosis`,
          content: `- **Check the "doughnuts"**: after a circular stapled anastomosis, both rings of tissue (proximal and distal) should be complete; an incomplete doughnut suggests a defect that must be repaired or protected.
- **Air leak test**: the pelvis is filled with saline, the bowel above is occluded, and air is insufflated through the anus; bubbles indicate a leak, which should be repaired and usually defunctioned. This cheap test is recommended routinely for left-sided anastomoses.
- **Perfusion assessment**: indocyanine green fluorescence angiography, where available, may lead to a change in the level of transection when perfusion is poor; its effect on leak rates is still being studied.
- **Defunctioning loop ileostomy**: recommended for most low colorectal and coloanal anastomoses, particularly after radiotherapy, in men, and when the test is doubtful. It does not stop the anastomosis from breaking down, but it diverts the faecal stream so that a defect is less likely to become a symptomatic leak; a Swedish randomised trial (Matthiessen and colleagues) showed fewer symptomatic leaks and fewer reoperations with a defunctioning stoma after low anterior resection. Its main value is to reduce the clinical consequences of a leak, the need for emergency reoperation and the risk of death. It carries its own costs: high output, dehydration, acute kidney injury and a second operation to close it.
- **Drains**: routine pelvic or abdominal drains do not prevent leaks or reduce their consequences; ERAS guidance advises against routine use, though many surgeons still drain the pelvis after a low anterior resection.

**When not to join bowel.** In the presence of generalised faecal peritonitis, haemodynamic instability requiring vasopressors, gross bowel oedema, severe malnutrition or high-dose immunosuppression, the safest option may be an end stoma (Hartmann's procedure) or an anastomosis protected by a proximal stoma. The decision is a judgement balancing the risk of leak against the cost of a stoma that may never be reversed.`,
        },
        {
          title: `Risk factors for anastomotic leak`,
          content: `| Group | Risk factor |
|---|---|
| Patient | Male sex (narrow pelvis); obesity; malnutrition and low albumin; diabetes; smoking; alcohol excess; steroids and immunosuppression; ASA grade III or more; anaemia |
| Disease | Low rectal tumour; advanced stage; preoperative radiotherapy; bowel obstruction; peritonitis |
| Operation | Low anastomosis (the lower, the higher the risk); emergency surgery; long operation; blood loss and transfusion; intraoperative contamination; multiple stapler firings across the rectum; tension or poor perfusion |
| Physiology | Hypotension, hypoxia and vasopressor use; hypothermia |

Published leak rates vary widely with definition and population, but in general they are lowest for ileocolic and colocolic anastomoses and highest for low colorectal and coloanal anastomoses.`,
        },
      ],
    },
    {
      title: `Stomas: Indications, Construction and Complications`,
      content: `A stoma is a surgically created opening of the bowel onto the abdominal wall. Stomas are part of everyday colorectal cancer surgery, and a poorly sited or badly fashioned stoma can ruin a patient's life even after a technically perfect cancer resection.

| Type | Typical indication | Construction | Output |
|---|---|---|---|
| End colostomy | After APE; Hartmann's procedure | Flush or slightly raised (about 0.5–1 cm), usually left iliac fossa | Formed stool |
| Loop colostomy | Palliative diversion of an obstructing rectal cancer; temporary diversion | Transverse or sigmoid loop over a rod or bridge | Semi-formed to formed |
| End ileostomy | Total colectomy; some emergencies | Spouted about 2–3 cm (Brooke eversion), usually right iliac fossa | Liquid, typically 500–1,000 mL per day once settled |
| Loop ileostomy | Defunctioning a low anastomosis | Spouted afferent limb, distal limb flush | Liquid; risk of high output |
| Mucous fistula | Distal bowel brought out after emergency resection | Flush | Mucus only |

**Siting.** The ideal site lies within the rectus abdominis (to reduce the risk of herniation and prolapse), on a flat area of skin visible to the patient, away from skin creases, scars, the umbilicus, bony prominences and the belt line, and checked with the patient lying, sitting, bending and standing. In practice in our region, religious and cultural considerations (for example prayer positions and the wearing of wrappers or trousers) should be discussed, and siting should always be done before an elective operation.

**Construction principles**

1. A circular skin disc and a cruciate incision in the anterior rectus sheath, splitting the muscle, with an aperture of about two finger-breadths (adjusted to the bowel and the patient's body habitus).
2. Bringing the bowel out without tension or twisting and with a good blood supply.
3. For an ileostomy, eversion (Brooke technique) to create a spout so that the irritant effluent goes into the bag and not onto the skin.
4. Mucocutaneous sutures through the full thickness of the bowel edge and the subcuticular layer of skin, not through the epidermis, to avoid implantation of mucosa.
5. Immediate application of an appliance cut to size.`,
      subsections: [
        {
          title: `Stoma complications and their management`,
          content: `| Timing | Complication | Key points |
|---|---|---|
| Early | Ischaemia or necrosis | Dusky or black stoma; check depth with a test tube and torch; necrosis below the fascia needs urgent revision |
| Early | Retraction | Often due to tension or obesity; may cause leakage and skin damage; convex appliances help; revision if severe |
| Early | Mucocutaneous separation | Treated with fillers and dressings under the appliance; may lead to stenosis |
| Early | High output | Commonest after ileostomy; dehydration, acute kidney injury, hypomagnesaemia |
| Early | Bleeding, oedema, obstruction | Usually self-limiting; obstruction at the fascia may need revision |
| Late | Parastomal hernia | The commonest late complication, especially after colostomy; support belts; repair (often with mesh) for symptoms or obstruction |
| Late | Prolapse | More common with loop transverse colostomies; reduce, sugar to reduce oedema, revise if recurrent |
| Late | Stenosis | Difficulty passing stool; dilatation or local revision |
| Late | Peristomal skin problems | Irritant dermatitis from leakage, allergy, infection, pyoderma gangrenosum; correct appliance fitting is the key |
| Late | Recurrent cancer at the stoma, psychosexual and body-image problems | Need for counselling and support groups |

**High-output stoma.** An output persistently above about 1.5–2 litres per day causes dehydration, sodium and magnesium depletion and renal impairment. Management includes excluding obstruction, sepsis and drugs (such as prokinetics); restricting oral hypotonic fluids (water, tea, soft drinks) to about 1 litre a day while giving an oral rehydration solution with a sodium concentration of at least 90 mmol per litre (such as the St Mark's solution); loperamide taken 30–60 minutes before meals, often at doses higher than those used for ordinary diarrhoea; codeine; and a proton pump inhibitor when output is very high. Intravenous fluids and electrolyte replacement are needed for dehydrated patients. Daily weight, fluid balance, urinary output and serum electrolytes including magnesium guide treatment.

**Reversal.** A defunctioning loop ileostomy is usually closed after the anastomosis has been shown to be healed by contrast enema or endoscopy. Closure is often planned between about 8 and 12 weeks; some units close it before or during adjuvant chemotherapy and others wait until chemotherapy is complete, and in practice many patients wait much longer. Early closure (within about two weeks) has been studied in selected patients without a leak. Hartmann's reversal is a substantial operation, and a significant proportion of Hartmann's stomas, especially in older patients, are never reversed. Patients should be told this before the first operation.`,
        },
      ],
    },
    {
      title: `Enhanced Recovery and Perioperative Care`,
      content: `Enhanced recovery after surgery (ERAS) is a bundle of evidence-based interventions that reduce the physiological stress of surgery and allow earlier return of function. Pioneered in colorectal surgery, ERAS has been shown in randomised trials and meta-analyses to shorten hospital stay and reduce complications without increasing readmission. The benefit comes from high compliance with the whole bundle rather than any single element.

| Phase | Element | Practice |
|---|---|---|
| Preoperative | Education and counselling | Patient and family know the plan, including early feeding and mobilisation and stoma care |
| Preoperative | Optimisation | Treat anaemia, stop smoking, reduce alcohol, nutrition support, glycaemic control |
| Preoperative | Fasting | Solids up to 6 hours and clear fluids up to 2 hours before anaesthesia |
| Preoperative | Carbohydrate loading | Clear carbohydrate drink the evening before and 2–3 hours before surgery (caution in insulin-treated diabetes) |
| Preoperative | No long-acting sedative premedication | Avoid prolonged drowsiness |
| Intraoperative | Minimally invasive surgery where possible | Laparoscopy reduces pain and ileus |
| Intraoperative | Fluid management | Avoid both overload and hypovolaemia; goal-directed therapy in high-risk patients |
| Intraoperative | Normothermia | Forced-air warming, warmed fluids |
| Intraoperative | Analgesia | Thoracic epidural for open surgery, or spinal or wound infiltration and transversus abdominis plane blocks; opioid-sparing |
| Intraoperative | PONV prophylaxis | Multimodal antiemetics |
| Postoperative | No routine nasogastric tube | Remove at the end of surgery if inserted |
| Postoperative | No routine drains | Especially after colonic resection |
| Postoperative | Early oral intake | Fluids and diet from the day of surgery or the first day |
| Postoperative | Early mobilisation | Out of bed on the day of surgery or the first day |
| Postoperative | Early removal of urinary catheter | Usually within 24 hours after colonic surgery; longer after pelvic surgery |
| Postoperative | Multimodal analgesia | Regular paracetamol, NSAIDs where safe, minimise opioids |
| Postoperative | Prevention of ileus | Chewing gum, avoiding fluid overload, minimising opioids |

**Bowel preparation.** Practice has swung back and forth. Mechanical bowel preparation alone does not reduce complications in colonic surgery. Large registry analyses and some trials suggest that mechanical preparation combined with **oral antibiotics** reduces surgical site infection and possibly anastomotic leak, and several guidelines now recommend this combination before left-sided and rectal resections, while others recommend oral antibiotics alone or no preparation for right-sided resections. Guidelines differ, and units should follow an agreed local protocol. A low anterior resection with a defunctioning ileostomy is generally done after mechanical preparation so that faeces do not sit between the stoma and the anastomosis.`,
      subsections: [
        {
          title: `Antibiotic and thromboprophylaxis`,
          content: `**Antibiotic prophylaxis** covering aerobic Gram-negative bacilli and anaerobes is given intravenously within 60 minutes before incision and repeated if the operation is prolonged or blood loss is large. A common regimen is cefuroxime 1.5 g IV with metronidazole 500 mg IV; co-amoxiclav 1.2 g IV is an alternative; gentamicin with metronidazole is used in penicillin allergy according to local policy. Prophylaxis should not be continued beyond 24 hours; continuing antibiotics for days after a clean-contaminated operation does not prevent infection and promotes resistance. Patients already contaminated (perforation, faecal peritonitis) need a treatment course, not prophylaxis.

**Surgical site infection prevention** also includes clipping rather than shaving, alcohol-based chlorhexidine skin preparation, wound protectors, glove and instrument change before closure, and maintaining normothermia and normoglycaemia.

**Venous thromboembolism prophylaxis.** Colorectal cancer surgery carries a high risk of deep vein thrombosis and pulmonary embolism. Mechanical prophylaxis (graduated compression stockings or intermittent pneumatic compression) plus pharmacological prophylaxis with low-molecular-weight heparin (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and body weight) is standard. Guidelines from NICE and the ACCP recommend **extended prophylaxis for 28 days** after major abdominal or pelvic surgery for cancer. Early mobilisation is part of prophylaxis, not a substitute for it.`,
        },
      ],
    },
    {
      title: `Complications of Colorectal Resection`,
      content: `Every patient should be watched for complications with a clear daily review: observations, abdominal examination, wound, stoma, drain (if any), fluid balance, and a low threshold for blood tests and imaging when progress deviates from the expected ERAS pathway.

| Complication | Typical timing | Key points |
|---|---|---|
| Haemorrhage (intra-abdominal or anastomotic) | First 24–48 hours | Tachycardia, hypotension, falling haemoglobin; return to theatre if unstable; anastomotic bleeding often stops or responds to endoscopic control |
| Anastomotic leak | Typically third to seventh day; can be later | See below; the most feared complication |
| Surgical site infection | Fifth to tenth day | Open the wound, drain pus, dress; consider deeper collection |
| Intra-abdominal or pelvic abscess | After the fifth day | Often a contained leak; CT and percutaneous drainage |
| Postoperative ileus | First week | Exclude leak, collection, electrolyte disturbance (potassium, magnesium) and obstruction |
| Small bowel obstruction | Any time | Internal hernia through mesenteric defect, adhesion, stoma problem |
| Ureteric injury | Intraoperative; may present later with urinoma, ileus, fever or fistula | Left ureter at risk during IMA ligation and sigmoid mobilisation; repair with stent if recognised |
| Splenic injury | Intraoperative | During splenic flexure mobilisation; haemostatics, splenorrhaphy or splenectomy |
| Urinary retention and sexual dysfunction | After pelvic surgery | Nerve injury; catheter for longer; counselling and treatment |
| Venous thromboembolism | Up to weeks after surgery | Prophylaxis as above; treat with therapeutic anticoagulation |
| Incisional and parastomal hernia | Months to years | Small-bite closure of the midline reduces incisional hernia |
| Low anterior resection syndrome | Long term | Dietary advice, bulking agents, loperamide, pelvic floor therapy, transanal irrigation |
| Perineal wound breakdown | After APE, especially after radiotherapy | Flap closure, NPWT, prolonged wound care |`,
      subsections: [
        {
          title: `Anastomotic leak: definition and grading`,
          content: `The International Study Group of Rectal Cancer (ISREC, Rahbari and colleagues, 2010) defined anastomotic leak after anterior resection as a defect of the intestinal wall at the anastomotic site (including suture and staple lines of neorectal reservoirs) leading to a communication between the intra- and extraluminal compartments; a pelvic abscess close to the anastomosis is also regarded as a leak. The same grading is widely used for colonic anastomoses.

| ISREC grade | Definition | Typical management |
|---|---|---|
| A | Leak with no change in patient management (often a radiological finding, for example on contrast enema before stoma closure) | Observation; delay stoma closure |
| B | Leak requiring active therapeutic intervention but manageable without re-laparotomy | Antibiotics, percutaneous or transanal drainage, endoscopic vacuum therapy |
| C | Leak requiring re-laparotomy | Washout, defunctioning or takedown of the anastomosis |`,
        },
        {
          title: `Recognising a leak early`,
          content: `Leaks are diagnosed late more often than they are missed altogether, and delay is what kills. Warning signs are often subtle at first:

- A patient who is "not progressing" on an ERAS pathway: not eating, not mobilising, needing more analgesia.
- Persistent tachycardia, new atrial fibrillation, fever, tachypnoea or oliguria.
- Increasing abdominal pain or distension, prolonged ileus, or new peritonism.
- Confusion in an older patient.
- Faeculent or purulent discharge from a drain, the wound or the vagina, or per rectum.
- Rising white cell count and **C-reactive protein**. A CRP that is falling by the third or fourth postoperative day makes a leak unlikely and supports discharge; a high or rising CRP (many units use a threshold of around 150 mg/L on the third day) should prompt clinical review and usually CT.

**CT of the abdomen and pelvis with intravenous and, ideally, rectal (luminal) contrast** is the investigation of choice; it shows extraluminal contrast, gas and fluid collections around the anastomosis. A negative CT does not exclude a leak in a deteriorating patient; clinical judgement prevails, and an unstable patient with peritonitis goes to theatre without waiting for imaging.`,
        },
        {
          title: `Management algorithm for anastomotic leak`,
          content: `1. **Resuscitate** first: oxygen, intravenous fluids, cultures and broad-spectrum antibiotics covering Gram-negative and anaerobic organisms, urinary catheter, and early involvement of senior surgeons and critical care using sepsis pathways.
2. **Assess physiology and extent.** Is the patient stable or in septic shock? Is the leak contained (abscess, small defect) or free (generalised peritonitis)?
3. **Contained leak, stable patient**: antibiotics and drainage of the collection, percutaneously under CT or ultrasound guidance or transanally for pelvic collections. Endoscopic vacuum therapy is an option for low rectal leaks where available. If the anastomosis is already defunctioned, many leaks heal with this approach.
4. **Free leak, peritonitis or septic shock**: urgent laparotomy (or laparoscopy in selected stable patients). Thorough washout and source control. Options depend on the condition of the patient and the anastomosis: takedown of the anastomosis with end stoma (the safest choice in a sick patient or with a large defect), or preservation of the anastomosis with repair, drainage and a proximal defunctioning stoma when the defect is small and the bowel healthy.
5. **After an ileocolic leak** in an unstable patient, the anastomosis is usually taken down with end ileostomy and mucous fistula or closed colon.
6. **Supportive care**: nutrition (enteral where possible, parenteral if not), VTE prophylaxis, wound and stoma care, and attention to the patient's psychological state.
7. **Later consequences**: leaks increase the risk of permanent stoma, poor function and, in some studies, local recurrence of cancer. The leak should be recorded, discussed openly with the patient, and audited.`,
        },
      ],
    },
    {
      title: `Emergency Colorectal Cancer Surgery`,
      content: `In many African hospitals a large proportion of colorectal cancers present as emergencies, mainly with large bowel obstruction and less often with perforation or haemorrhage. Emergency presentation carries higher operative mortality and worse long-term survival than elective surgery. The principles remain oncologic, but the first priority is the patient's life.

**Large bowel obstruction.** The classic picture is progressive colicky pain, distension, absolute constipation and late vomiting, often preceded by weeks of change in bowel habit. Plain abdominal radiography shows dilated colon proximal to the obstruction; CT confirms the site and cause, excludes pseudo-obstruction and volvulus, and stages the tumour. With a **competent ileocaecal valve**, a closed-loop obstruction develops and the caecum distends progressively; a caecal diameter above about 10–12 cm, caecal tenderness and peritonism signal impending perforation and demand urgent decompression.

| Site of obstructing tumour | Usual options | Comments |
|---|---|---|
| Caecum to proximal transverse colon | Right or extended right hemicolectomy with primary ileocolic anastomosis | Generally safe; an end ileostomy with mucous fistula if the patient is unstable or bowel is ischaemic |
| Distal transverse, splenic flexure, descending, sigmoid colon | Segmental resection with primary anastomosis (with or without on-table lavage, with or without defunctioning ileostomy); Hartmann's procedure; subtotal colectomy with ileosigmoid or ileorectal anastomosis; colonic stent as a bridge to elective surgery; proximal defunctioning colostomy | Choice depends on patient physiology, bowel condition, caecal viability and surgeon experience |
| Rectum | Defunctioning loop colostomy (or ileostomy), then staging and neoadjuvant treatment as for elective rectal cancer | Emergency resection of an obstructing rectal cancer risks an involved margin |

**Subtotal colectomy** is preferred when the caecum is ischaemic, perforated or severely distended, or when there may be synchronous tumours in an unprepared colon. Bowel function is less good (more frequent stools) than after a segmental resection.

**Self-expanding metal stents** placed endoscopically under fluoroscopy can relieve left-sided malignant obstruction as a bridge to elective surgery or as palliation. Trials and guidelines (for example the European Society of Gastrointestinal Endoscopy) suggest that bridging stents reduce stoma rates and short-term morbidity, but concerns about perforation and possible adverse oncological effects mean that they are recommended for selected patients and that emergency resection remains reasonable. Stenting is also an attractive palliative option in patients with incurable metastatic disease.`,
      subsections: [
        {
          title: `Perforation and bleeding`,
          content: `**Perforation** may occur at the tumour itself (with local abscess or free perforation) or proximally, in the distended caecum, due to closed-loop obstruction. Faecal peritonitis is managed with resuscitation, antibiotics and urgent laparotomy; the tumour and the perforated segment are resected according to oncologic principles where possible, and an anastomosis is usually avoided in favour of a stoma. Tumour perforation increases the risk of peritoneal and local recurrence and is recorded as a high-risk feature (pT4a or worse) when adjuvant treatment is considered.

**Bleeding** from colorectal cancer is usually chronic and occult, causing iron-deficiency anaemia, but brisk bleeding occasionally occurs. Resuscitation, colonoscopy (or CT angiography to localise bleeding) and, where possible, a planned resection after stabilisation are preferable to blind emergency colectomy.

**Principles for emergency operations**

- Operate by the most senior surgeon available; emergency colorectal surgery by consultants is associated with better outcomes.
- Damage control: in a patient in septic shock, resect, staple off the ends, wash out, leave the abdomen open if necessary and return for definitive reconstruction after resuscitation.
- Whatever the urgency, perform as good an oncologic resection as the patient's state allows (high ligation, intact mesentery, en bloc resection of adherent structures), because many of these patients still have curable disease.
- Obtain CT staging of the chest after recovery if it was not done before surgery.`,
        },
      ],
    },
    {
      title: `Adjuvant Therapy, Follow-up and Prognosis`,
      content: `Surgery cures most patients with stage I and many with stage II and III disease, but micrometastatic disease is the main cause of failure in node-positive patients. Adjuvant chemotherapy is decided at the MDT once the histology is known.

**Colon cancer**

- **Stage I**: surgery alone.
- **Stage II**: surgery alone for most; adjuvant chemotherapy is considered for high-risk stage II (T4 tumour, perforation or obstruction at presentation, fewer than 12 nodes examined, lymphovascular or perineural invasion, poorly differentiated histology in MMR-proficient tumours, involved margin). MMR-deficient (MSI-high) stage II tumours have a good prognosis and do not benefit from fluoropyrimidine alone.
- **Stage III**: adjuvant chemotherapy with a fluoropyrimidine plus oxaliplatin (CAPOX or FOLFOX), ideally starting within 6–8 weeks of surgery. The IDEA collaboration showed that 3 months of CAPOX is a reasonable choice for lower-risk stage III disease (T1–T3 N1), while 6 months is preferred for higher-risk disease (T4 or N2). Oxaliplatin causes cumulative sensory neuropathy, which is one reason why shorter treatment is attractive. Older or frail patients may receive a fluoropyrimidine alone.

**Rectal cancer.** Adjuvant chemotherapy after neoadjuvant therapy and surgery is used according to the pathological stage and the neoadjuvant regimen; practice differs between guidelines. Patients who did not receive preoperative radiotherapy and are found to have an involved CRM may be offered postoperative chemoradiotherapy.

**Follow-up.** The aim is to detect recurrence or metachronous cancer while it is still treatable, and to manage the consequences of treatment. A typical schedule, consistent with major guidelines though details differ, is:

| Modality | Typical frequency |
|---|---|
| Clinical review and CEA | Every 3–6 months for the first 2–3 years, then 6-monthly up to 5 years |
| CT chest, abdomen and pelvis | Every 6–12 months for the first 3 years, then as indicated up to 5 years |
| Colonoscopy | At 1 year after surgery (or within 3–6 months if the colon was not fully examined before surgery), then at intervals according to findings |
| Rectal cancer after local excision or watch and wait | More frequent MRI and endoscopy as per protocol |

**Metastatic disease.** Isolated liver or lung metastases are potentially curable by resection (with or without perioperative chemotherapy), with long-term survival in a meaningful minority. A rising CEA should therefore trigger imaging, and patients with limited metastatic disease should be discussed with a hepatobiliary team rather than labelled incurable.`,
      subsections: [
        {
          title: `Prognosis`,
          content: `Survival depends mainly on stage. Approximate five-year survival figures from Western cancer registries are of the order of 90% for stage I, 70–85% for stage II, from about 45% to over 80% for stage III depending on the substage, and about 10–15% for stage IV overall (higher after resection of limited metastases). African hospital series generally report poorer survival, reflecting later stage at presentation, emergency surgery, limited access to adjuvant treatment and loss to follow-up, but reliable population-based survival data for Nigeria are lacking.

**Adverse prognostic factors**

- Advanced T and N stage, and the number of involved nodes.
- Involved circumferential or longitudinal margin.
- Extramural venous invasion, lymphovascular and perineural invasion.
- Tumour deposits.
- Poorly differentiated, mucinous or signet-ring histology.
- Emergency presentation with obstruction or perforation.
- Raised preoperative CEA.
- Inadequate lymph node harvest.
- Poor specimen quality (incomplete mesorectum).
- Anastomotic leak (in some studies).

Several of these factors are under the surgeon's control.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `**The elderly.** Many patients with colorectal cancer are elderly, and age alone is not a contraindication to curative surgery. Frailty, cognition, nutrition and functional reserve matter more than chronological age. Older patients benefit particularly from laparoscopic surgery and ERAS, are at greater risk of delirium and of not having a Hartmann's stoma reversed, and may reasonably choose less aggressive treatment, for example short-course radiotherapy, local excision or a permanent stoma instead of a low anastomosis with uncertain function. Shared decision-making with the patient and family is essential.

**Young patients and hereditary cancer.** Colorectal cancer in patients under 50 should prompt consideration of a hereditary syndrome and universal MMR testing of the tumour. A young patient with Lynch syndrome and colon cancer may be offered subtotal colectomy instead of segmental resection because of the high risk of metachronous cancer. Familial adenomatous polyposis is managed by prophylactic proctocolectomy with ileal pouch–anal anastomosis or colectomy with ileorectal anastomosis, depending on rectal polyp burden. In children and adolescents colorectal cancer is rare, often mucinous or signet-ring, often advanced, and frequently presents late because the diagnosis is not suspected.

**Pregnancy.** Colorectal cancer in pregnancy is uncommon but its symptoms (rectal bleeding, constipation, abdominal pain, anaemia) are easily attributed to pregnancy or haemorrhoids. Rectal examination and flexible sigmoidoscopy or colonoscopy can be done safely when indicated. MRI without gadolinium is the preferred staging investigation; CT is used when the benefit justifies the radiation. Management is planned with obstetricians and oncologists according to gestation: surgery is generally preferred in the second trimester for colonic tumours; in late pregnancy, treatment may be deferred until after delivery; chemotherapy is avoided in the first trimester; and radiotherapy is contraindicated during pregnancy. Tumours of the rectum may obstruct vaginal delivery.

**Practice in resource-limited settings.** The core of good colorectal cancer surgery does not depend on expensive technology.

- **Diagnose early**: do a digital rectal examination on every patient with rectal bleeding, change in bowel habit or unexplained anaemia, and arrange proctoscopy and sigmoidoscopy; never attribute bleeding to haemorrhoids without excluding a higher cause in at-risk patients.
- **Obtain histology** before major surgery wherever possible, so that patients are not subjected to inappropriate operations for benign or lymphomatous disease.
- **Stage pragmatically**: CT where available; otherwise chest radiography and liver ultrasound, with careful operative assessment.
- **Use the MDT** even if it is small or virtual: a surgeon, a radiologist, a pathologist and an oncologist discussing cases improves decisions.
- **Perform a sound open operation**: open TME with good lighting, long instruments and an assistant who understands the plane produces excellent specimens; staplers are helpful but not essential for colonic and high rectal anastomoses.
- **Ask the pathologist** for node counts, margins and mesorectal grade, and audit them.
- **Site stomas carefully** and ensure supply of appliances, which may be costly for patients; stoma nurses and patient support groups improve outcomes and acceptance.
- **Plan for follow-up** with simple, affordable protocols, and counsel patients about the importance of returning.
- **Recognise limits**: refer patients who need radiotherapy, complex pelvic surgery or liver resection to centres that offer them, and avoid operations whose complications cannot be managed locally.`,
      subsections: [
        {
          title: `Palliative surgery`,
          content: `Many patients present with incurable disease. Palliative goals are relief of obstruction, bleeding, pain and tenesmus, with the least morbidity and the shortest hospital stay.

- **Asymptomatic primary tumour with unresectable metastases**: routine resection of the primary is not generally recommended; systemic therapy is given where available, and the primary is dealt with if it causes symptoms.
- **Obstruction**: a defunctioning stoma, a bypass (for example ileotransverse anastomosis for an unresectable right-sided tumour) or a colonic stent.
- **Bleeding or tenesmus from rectal cancer**: palliative radiotherapy where available, or local procedures.
- **Malignant ascites, peritoneal disease and liver failure**: palliative care involvement, symptom control and honest discussion with the family.

A palliative resection is reasonable when the primary is symptomatic and the patient is fit, because it may give better symptom control than a stoma alone. The decision should be individualised and documented.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Colorectal cancer outcome depends heavily on the quality of surgery: an intact mesorectum or mesocolon, a clear circumferential margin and an adequate node harvest are measurable markers of a good operation.`,
    `The circumferential resection margin is involved when tumour lies 1 mm or less from the surgical surface; it is the strongest predictor of local recurrence after rectal cancer surgery.`,
    `Pelvic MRI is the key staging test for rectal cancer because it predicts the CRM, EMVI and nodal status and so selects patients for neoadjuvant therapy; CT of the chest, abdomen and pelvis stages distant disease.`,
    `At least 12 lymph nodes should be examined to stage a colon cancer as node-negative with confidence; a low node count is a high-risk feature.`,
    `Oncologic resection means adequate margins, high ligation of the feeding artery, complete mesocolic or mesorectal excision, en bloc resection of adherent structures and avoidance of tumour perforation.`,
    `Total mesorectal excision is sharp dissection in the areolar plane between the mesorectal and parietal fasciae; for upper rectal tumours a partial mesorectal excision with a 5 cm mesorectal margin is adequate.`,
    `Neoadjuvant short-course radiotherapy, long-course chemoradiotherapy or total neoadjuvant therapy is chosen by MRI risk; a clinical complete response may allow watch and wait where surveillance is reliable.`,
    `A safe anastomosis needs good blood supply, no tension, healthy bowel and a patient fit to heal; a defunctioning loop ileostomy mainly reduces the clinical consequences of a low anastomotic leak (fewer symptomatic leaks and reoperations) rather than preventing breakdown of the join.`,
    `Stomas should be sited preoperatively within the rectus muscle on a flat, visible area; ileostomies are spouted, colostomies are nearly flush, and high output must be managed actively.`,
    `ERAS, antibiotic prophylaxis within 60 minutes of incision, and extended (28-day) thromboprophylaxis after major abdominopelvic cancer surgery are standard perioperative care.`,
    `Anastomotic leak typically presents between the third and seventh postoperative day; a failure to progress, tachycardia or a rising CRP should prompt CT, and management depends on physiology and whether the leak is contained.`,
    `Right-sided obstructing cancers are usually treated by resection and primary anastomosis; left-sided obstruction has several options, and obstructing rectal cancer is defunctioned and then staged and treated as elective disease.`,
  ],

  examTips: [
    `When asked for the principles of oncologic resection, list them in a logical order tied to the modes of spread (margins, high tie, mesenteric excision, en bloc resection, node harvest, no spillage, clear CRM); examiners reward structure.`,
    `Know the TNM eighth edition definitions, especially T4a versus T4b, N1c (tumour deposits) and M1a/M1b/M1c; candidates often confuse N1c with N1b.`,
    `Be able to draw the arterial supply of the colon and rectum, label Griffiths' and Sudeck's points, and explain why the marginal artery matters after high IMA ligation.`,
    `In vivas on rectal cancer, always state the height of the tumour, its MRI stage, the CRM and the plan for the sphincters before naming an operation.`,
    `For anastomotic leak questions, describe resuscitation and the assessment of physiology before choosing between drainage and laparotomy; use the ISREC A–B–C grading.`,
    `Know the difference between an end colostomy, a loop ileostomy and a Hartmann's procedure, with indications, construction and complications; a stoma table is a high-yield answer.`,
    `In emergency obstruction questions, separate right-sided, left-sided and rectal tumours, and mention the competent ileocaecal valve and caecal diameter as signs of impending perforation.`,
  ],

  clinicalPearls: [
    `Rectal bleeding in a Nigerian adult of any age deserves a digital rectal examination and sigmoidoscopy before it is called haemorrhoids; young age does not exclude rectal cancer in our population.`,
    `If a tumour is stuck to another organ, take that organ with it; an inflammatory adhesion and a malignant one look the same at operation, and separating them may turn a curable T4b cancer into an R2 resection.`,
    `Before joining bowel, cut the marginal artery and watch it spurt; dark venous ooze or no bleeding means poor supply, and the anastomosis should be moved to healthier bowel.`,
    `A patient on an ERAS pathway who is not eating, not walking and needs more analgesia on the third day has a leak until proven otherwise; check the CRP and get a CT.`,
    `Mark the stoma site before every elective colorectal cancer operation, even when you hope not to need one; a stoma placed in a skin crease or under a belt will leak for the rest of the patient's life.`,
    `The air leak test costs a bag of saline and a bladder syringe; use it after every left-sided anastomosis and act on bubbles.`,
    `Divide Waldeyer's fascia sharply under direct vision; blunt finger dissection at the back of the pelvis tears presacral veins and the mesorectum alike.`,
  ],

  commonMistakes: [
    `Treating rectal bleeding as haemorrhoids without a digital rectal examination and endoscopy, which delays diagnosis by months.`,
    `Operating on a rectal cancer without pelvic MRI or MDT discussion, missing a threatened CRM that neoadjuvant therapy could have addressed.`,
    `Failing to examine the whole colon before surgery, so that a synchronous cancer is found only at follow-up.`,
    `Separating a tumour from an adherent organ instead of resecting en bloc, or resecting a segment of bowel without its mesentery and central nodes.`,
    `Fashioning an anastomosis under tension or on poorly perfused bowel, especially after high IMA ligation without splenic flexure mobilisation.`,
    `Attributing postoperative tachycardia, ileus or confusion to "chest infection" or "normal recovery" and delaying the CT that would reveal a leak.`,
    `Spouting a colostomy or leaving an ileostomy flush; and failing to anticipate and treat high stoma output, leading to acute kidney injury.`,
    `Continuing prophylactic antibiotics for days after surgery, while omitting extended thromboprophylaxis.`,
    `Attempting emergency resection and low anastomosis of an obstructing rectal cancer rather than defunctioning, staging and treating it as elective disease.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Steele SR, Hull TL, Hyman N, et al (eds). The ASCRS Textbook of Colon and Rectal Surgery. 4th ed. Cham: Springer; 2022.`,
    `Brierley JD, Gospodarowicz MK, Wittekind C (eds). TNM Classification of Malignant Tumours (UICC). 8th ed. Oxford: Wiley-Blackwell; 2017.`,
    `Heald RJ, Husband EM, Ryall RD. The mesorectum in rectal cancer surgery: the clue to pelvic recurrence? Br J Surg. 1982;69(10):613–616.`,
    `Hohenberger W, Weber K, Matzel K, Papadopoulos T, Merkel S. Standardized surgery for colonic cancer: complete mesocolic excision and central ligation, technical notes and outcome. Colorectal Dis. 2009;11(4):354–364.`,
    `Quirke P, Durdey P, Dixon MF, Williams NS. Local recurrence of rectal adenocarcinoma due to inadequate surgical resection: histopathological study of lateral tumour spread and surgical excision. Lancet. 1986;2(8514):996–999.`,
    `Kapiteijn E, Marijnen CA, Nagtegaal ID, et al. Preoperative radiotherapy combined with total mesorectal excision for resectable rectal cancer. N Engl J Med. 2001;345(9):638–646.`,
    `Sauer R, Becker H, Hohenberger W, et al. Preoperative versus postoperative chemoradiotherapy for rectal cancer. N Engl J Med. 2004;351(17):1731–1740.`,
    `Swedish Rectal Cancer Trial. Improved survival with preoperative radiotherapy in resectable rectal cancer. N Engl J Med. 1997;336(14):980–987.`,
    `Bahadoer RR, Dijkstra EA, van Etten B, et al. Short-course radiotherapy followed by chemotherapy before total mesorectal excision (TME) versus preoperative chemoradiotherapy, TME, and optional adjuvant chemotherapy in locally advanced rectal cancer (RAPIDO): a randomised, open-label, phase 3 trial. Lancet Oncol. 2021;22(1):29–42.`,
    `Clinical Outcomes of Surgical Therapy Study Group. A comparison of laparoscopically assisted and open colectomy for colon cancer. N Engl J Med. 2004;350(20):2050–2059.`,
    `Rahbari NN, Weitz J, Hohenberger W, et al. Definition and grading of anastomotic leakage following anterior resection of the rectum: a proposal by the International Study Group of Rectal Cancer. Surgery. 2010;147(3):339–351.`,
    `Matthiessen P, Hallböök O, Rutegård J, Simert G, Sjödahl R. Defunctioning stoma reduces symptomatic anastomotic leakage after low anterior resection of the rectum for cancer: a randomized multicenter trial. Ann Surg. 2007;246(2):207–214.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations, 2018 update. World J Surg. 2019;43(3):659–695.`,
    `Grothey A, Sobrero AF, Shields AF, et al. Duration of adjuvant chemotherapy for stage III colon cancer. N Engl J Med. 2018;378(13):1177–1188.`,
    `Glynne-Jones R, Wyrwicz L, Tiret E, et al. Rectal cancer: ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up. Ann Oncol. 2017;28(suppl 4):iv22–iv40.`,
    `National Institute for Health and Care Excellence. Colorectal cancer (NG151). London: NICE; 2020, updated.`,
    `Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229–263.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old trader presents with eight months of rectal bleeding and tenesmus, treated at a patent medicine store as "piles". Digital rectal examination reveals an ulcerated mass with its lower edge about 6 cm from the anal verge. Biopsy confirms adenocarcinoma. Which investigation is most important in deciding whether he should have treatment before surgery?`,
      options: [
        `Serum carcinoembryonic antigen`,
        `Endorectal ultrasound`,
        `High-resolution pelvic MRI`,
        `Barium enema`,
        `PET-CT`,
      ],
      correctAnswer: 2,
      explanation: `Pelvic MRI shows the relationship of the tumour, nodes, deposits and EMVI to the mesorectal fascia, predicting the circumferential resection margin, and is the basis for selecting neoadjuvant therapy. Endorectal ultrasound is accurate for distinguishing T1 from T2 tumours but cannot assess the mesorectal fascia of bulky tumours. CEA has prognostic value only. Barium enema shows the luminal lesion but not local extent. PET-CT is not routine staging for primary rectal cancer.`,
    },
    {
      id: 'q2',
      question: `The pathology report on an anterior resection specimen for a mid-rectal cancer states that tumour lies 0.8 mm from the inked non-peritonealised surface and that the mesorectum shows defects reaching the muscularis propria. Which statement best describes this result?`,
      options: [
        `The circumferential margin is involved and the mesorectal excision is incomplete, predicting a high risk of local recurrence`,
        `The circumferential margin is clear because tumour does not touch the ink`,
        `The distal margin is involved and re-excision of the anastomosis is needed`,
        `The result is satisfactory because at least 12 lymph nodes were presumably examined`,
        `The mesorectal grade is irrelevant once the circumferential margin is known`,
      ],
      correctAnswer: 0,
      explanation: `The circumferential resection margin is regarded as involved when tumour lies 1 mm or less from the surgical surface, and defects reaching the muscularis propria define an incomplete (muscularis propria plane) mesorectal excision. Both predict local recurrence. The margin does not need to touch the ink to be involved. The report concerns the circumferential, not the distal, margin. Node count does not compensate for an involved margin, and the mesorectal grade is an independent audit of surgical quality.`,
    },
    {
      id: 'q3',
      question: `A sigmoid colon cancer is found to penetrate the visceral peritoneum but is not attached to any other organ. Three of 18 lymph nodes contain metastases and staging CT shows no distant disease. What is the TNM stage?`,
      options: [
        `T3 N1b M0, stage IIIA`,
        `T4b N1b M0, stage IIIC`,
        `T4a N2a M0, stage IIIC`,
        `T4a N1a M0, stage IIB`,
        `T4a N1b M0, stage IIIB`,
      ],
      correctAnswer: 4,
      explanation: `Penetration of the visceral peritoneum without invasion of another organ is T4a; T4b requires direct invasion or adherence to other organs. Metastasis in 2–3 regional nodes is N1b; N2a requires 4–6 nodes. Under the eighth edition, T3–T4a with N1 disease is stage IIIB. T3 understates the depth of invasion. Any nodal metastasis makes the cancer stage III, so stage IIB is wrong, and IIIC is reserved for combinations such as T4b with any nodal disease or T4a with N2.`,
    },
    {
      id: 'q4',
      question: `During a laparoscopic right hemicolectomy for caecal cancer, the specimen is removed with the ileocolic vessels divided 4 cm from the superior mesenteric vessels. The pathologist retrieves 7 lymph nodes, all negative. What is the most accurate interpretation?`,
      options: [
        `The patient has stage I disease and needs no further consideration of adjuvant therapy`,
        `Nodal staging may be inadequate, and the low node count is a high-risk feature`,
        `Laparoscopic surgery always yields fewer nodes and this result is expected`,
        `The pathologist should be asked to examine the specimen again only if CEA is raised`,
        `The patient should have an immediate completion colectomy to retrieve more nodes`,
      ],
      correctAnswer: 1,
      explanation: `At least 12 nodes should be examined to stage a colon cancer as node-negative with confidence. Ligating the ileocolic pedicle well short of its origin leaves central nodes behind, and a low count is regarded as a high-risk feature when considering adjuvant chemotherapy. The T stage, not just the nodes, determines stage, so stage I cannot be assumed. Laparoscopy performed properly yields node counts equivalent to open surgery. Re-examination of the specimen is reasonable regardless of CEA; completion colectomy is not standard.`,
    },
    {
      id: 'q5',
      question: `A 58-year-old man is undergoing anterior resection for an upper rectal cancer. The inferior mesenteric artery is ligated flush with the aorta. Postoperatively he reports dry ejaculation, but erections are normal. Which structure was most likely injured?`,
      options: [
        `Pelvic splanchnic nerves (S2–S4)`,
        `Pudendal nerve`,
        `Inferior hypogastric plexus at the seminal vesicles`,
        `Superior hypogastric plexus`,
        `Obturator nerve`,
      ],
      correctAnswer: 3,
      explanation: `The superior hypogastric plexus carries sympathetic fibres anterior to the aorta near the origin of the IMA and is at risk when the artery is ligated flush with the aorta; injury causes ejaculatory dysfunction with preserved erection. The pelvic splanchnic nerves are parasympathetic and their injury mainly causes erectile failure and bladder emptying problems. Damage to the inferior hypogastric plexus near the seminal vesicles usually affects erection and bladder. The pudendal and obturator nerves are not involved in ejaculation in this way.`,
    },
    {
      id: 'q6',
      question: `At laparotomy for a sigmoid colon cancer, the tumour is firmly adherent to the dome of the bladder. Frozen section is not available. What is the most appropriate surgical action?`,
      options: [
        `Separate the tumour from the bladder by sharp dissection and send the bladder wall for histology`,
        `Resect the sigmoid colon en bloc with a cuff of bladder wall and repair the bladder`,
        `Close the abdomen and refer for neoadjuvant chemotherapy`,
        `Perform a defunctioning colostomy and leave the tumour in place`,
        `Resect the colon and leave the adherent part of the tumour on the bladder for postoperative radiotherapy`,
      ],
      correctAnswer: 1,
      explanation: `An inflammatory and a malignant adhesion cannot be distinguished at operation, so an adherent structure is resected en bloc with the tumour. Partial cystectomy with repair achieves an R0 resection of a possible T4b cancer. Separating the tumour from the bladder risks tumour spillage and an involved margin. Closing or defunctioning abandons a resectable, potentially curable cancer. Leaving tumour on the bladder is an R2 resection, and radiotherapy is not a substitute for complete excision.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old woman's MRI shows a low rectal cancer 5 cm from the anal verge, staged T3c N1, with tumour 0.5 mm from the mesorectal fascia anteriorly and EMVI present. CT shows no metastases. She is fit. What is the most appropriate next step?`,
      options: [
        `Immediate total mesorectal excision with low anterior resection`,
        `Transanal local excision`,
        `Abdominoperineal excision without preoperative treatment`,
        `Adjuvant chemotherapy after immediate surgery, with radiotherapy only if the margin is involved`,
        `Neoadjuvant treatment (long-course chemoradiotherapy or total neoadjuvant therapy) followed by restaging`,
      ],
      correctAnswer: 4,
      explanation: `A threatened circumferential margin (1 mm or less), EMVI and nodal disease make this a high-risk locally advanced tumour; neoadjuvant chemoradiotherapy or total neoadjuvant therapy aims to shrink it away from the planned plane, reduce local recurrence and may allow sphincter preservation. Immediate TME or APE risks an involved margin. Local excision is only for selected early T1 tumours. Deferring radiotherapy until the margin is found involved after surgery is inferior to preoperative treatment, as shown by the German rectal cancer trial.`,
    },
    {
      id: 'q8',
      question: `In planning a left-sided colorectal anastomosis after high ligation of the inferior mesenteric artery, which vessel is the descending colon now chiefly dependent on for its blood supply?`,
      options: [
        `The marginal artery, fed by the middle colic artery`,
        `The left colic artery`,
        `The middle rectal artery`,
        `The superior rectal artery`,
        `The inferior phrenic artery`,
      ],
      correctAnswer: 0,
      explanation: `High ligation of the IMA divides the left colic, sigmoid and superior rectal arteries together, so the remaining left colon survives on the middle colic artery through the marginal artery of Drummond. The marginal artery must therefore be preserved and its pulsatile bleeding confirmed before anastomosis. The left colic and superior rectal arteries are branches of the ligated IMA. The middle rectal artery supplies the lower rectum, not the proximal colon. The inferior phrenic artery does not supply the colon.`,
    },
    {
      id: 'q9',
      question: `A 63-year-old man undergoes a low anterior resection with a double-stapled colorectal anastomosis 4 cm from the anal verge after chemoradiotherapy. The air leak test is negative and both doughnuts are complete. What is the most appropriate additional step?`,
      options: [
        `Place two pelvic drains and no stoma`,
        `Convert to Hartmann's procedure`,
        `Keep the patient nil by mouth for seven days`,
        `Fashion a defunctioning loop ileostomy`,
        `Give therapeutic antibiotics for five days`,
      ],
      correctAnswer: 3,
      explanation: `A low colorectal anastomosis after radiotherapy in a man carries a high leak risk even when the intraoperative tests are reassuring. A defunctioning loop ileostomy reduces symptomatic leaks, their clinical consequences and the need for emergency reoperation. Drains do not prevent leaks or reduce their effects. Converting a satisfactory anastomosis to Hartmann's procedure is unnecessary. Prolonged fasting contradicts ERAS, and antibiotics beyond 24 hours do not prevent infection after a clean-contaminated operation.`,
    },
    {
      id: 'q10',
      question: `On the third day after a sigmoid colectomy with primary anastomosis, a 66-year-old woman is not eating, needs more opioid, has a pulse of 112 per minute and new atrial fibrillation. Her abdomen is mildly tender. CRP is 240 mg/L and rising. Blood pressure is 128/76 mmHg. What is the most appropriate next step?`,
      options: [
        `Treat for a chest infection and review in 48 hours`,
        `Start a nasogastric tube and wait for ileus to resolve`,
        `Resuscitate, start antibiotics and arrange urgent CT of the abdomen and pelvis with contrast`,
        `Immediate relaparotomy without imaging`,
        `Arrange a water-soluble contrast enema in two weeks`,
      ],
      correctAnswer: 2,
      explanation: `Failure to progress, tachycardia, new atrial fibrillation and a high, rising CRP on the third day strongly suggest an anastomotic leak. In a haemodynamically stable patient, resuscitation, antibiotics and urgent CT with contrast define whether the leak is contained or free and guide drainage or surgery. Attributing the signs to chest infection or ileus delays diagnosis. Immediate relaparotomy without imaging is reserved for unstable patients with peritonitis. A delayed contrast enema is for confirming healing before stoma closure.`,
    },
    {
      id: 'q11',
      question: `CT on the sixth day after an anterior resection with a defunctioning loop ileostomy shows a 5 cm presacral collection communicating with a small posterior anastomotic defect. The patient is febrile but haemodynamically stable with no peritonitis. What is the most appropriate management?`,
      options: [
        `Antibiotics and drainage of the collection, percutaneously or transanally`,
        `Relaparotomy and takedown of the anastomosis with end colostomy`,
        `Close the loop ileostomy to restore the faecal stream`,
        `Observation alone without antibiotics`,
        `Abdominoperineal excision`,
      ],
      correctAnswer: 0,
      explanation: `A contained leak with an abscess in a stable, already defunctioned patient is an ISREC grade B leak, managed by antibiotics and image-guided or transanal drainage, with endoscopic vacuum therapy as an option where available. Relaparotomy and takedown are for free leaks, peritonitis or septic shock (grade C). Closing the ileostomy would worsen pelvic sepsis. Observation without treatment is appropriate only for asymptomatic radiological (grade A) leaks. Abdominoperineal excision has no role in treating an anastomotic leak.`,
    },
    {
      id: 'q12',
      question: `A 70-year-old man has an obstructing carcinoma of the hepatic flexure. He is resuscitated and is haemodynamically stable; the bowel is viable and contamination is absent at laparotomy. What is the most appropriate operation?`,
      options: [
        `Defunctioning loop ileostomy only`,
        `Hartmann's procedure`,
        `Caecostomy`,
        `Extended right hemicolectomy with primary ileocolic anastomosis`,
        `Ileotransverse bypass without resection`,
      ],
      correctAnswer: 3,
      explanation: `Right-sided and hepatic flexure obstructing cancers are generally treated by right or extended right hemicolectomy with primary anastomosis, which is safe in a stable patient with viable bowel and no contamination, and is an oncologic resection. A loop ileostomy or caecostomy leaves a resectable cancer in place and does not treat the disease. Hartmann's procedure applies to left-sided resections. Bypass without resection is a palliative option for unresectable tumours, not for a resectable cancer in a fit patient.`,
    },
    {
      id: 'q13',
      question: `A 76-year-old woman presents with large bowel obstruction from a sigmoid cancer. Abdominal CT shows a caecal diameter of 13 cm with pneumatosis in the caecal wall, and the ileocaecal valve is competent. She is resuscitated and taken to theatre, where the caecum is ischaemic. What is the most appropriate operation?`,
      options: [
        `Sigmoid colectomy with primary colorectal anastomosis`,
        `Subtotal colectomy`,
        `Transverse loop colostomy`,
        `Colonic stent insertion`,
        `Caecostomy tube and sigmoid colectomy`,
      ],
      correctAnswer: 1,
      explanation: `Closed-loop obstruction with a competent ileocaecal valve has caused caecal ischaemia; the ischaemic caecum and the obstructing sigmoid tumour must both be removed, making subtotal colectomy the logical operation, with ileosigmoid or ileorectal anastomosis or an end ileostomy depending on her condition. Segmental sigmoid colectomy leaves an ischaemic caecum. A loop colostomy and stent do not deal with caecal ischaemia. A caecostomy through ischaemic bowel is unsafe.`,
    },
    {
      id: 'q14',
      question: `A 52-year-old man presents with an obstructing cancer of the mid rectum. He is stable and the caecum is not tender. CT shows no distant metastases. What is the most appropriate initial operation?`,
      options: [
        `Emergency low anterior resection with primary anastomosis`,
        `Emergency abdominoperineal excision`,
        `Subtotal colectomy with ileorectal anastomosis`,
        `Hartmann's procedure with rectal resection`,
        `Laparoscopic defunctioning loop colostomy, then MRI staging and treatment as elective rectal cancer`,
      ],
      correctAnswer: 4,
      explanation: `An obstructing rectal cancer is best relieved with a defunctioning stoma, allowing proper MRI staging, MDT discussion and neoadjuvant therapy where indicated before a planned TME. Emergency resection in an unprepared, unstaged pelvis risks an involved circumferential margin and a poor-quality mesorectal excision. Abdominoperineal excision may never be needed if the tumour responds. Subtotal colectomy leaves the rectal tumour in place, and an emergency Hartmann's resection has the same oncological drawbacks as emergency anterior resection.`,
    },
    {
      id: 'q15',
      question: `A patient with a new loop ileostomy after anterior resection has a stoma output of 2.8 litres per day on the fifth postoperative day, with a rising creatinine. He is drinking large volumes of water to "replace the loss". What is the most appropriate change in management?`,
      options: [
        `Encourage more water intake and add fruit juice`,
        `Close the ileostomy urgently`,
        `Restrict hypotonic fluids, give a high-sodium oral rehydration solution and loperamide before meals, with intravenous fluids as needed`,
        `Start a prokinetic to speed transit`,
        `Stop all oral intake and start parenteral nutrition indefinitely`,
      ],
      correctAnswer: 2,
      explanation: `In high-output stoma, drinking hypotonic fluids draws sodium into the lumen and increases output. Treatment is restriction of hypotonic fluid to about one litre, an oral rehydration solution with at least 90 mmol per litre of sodium, loperamide before meals, sometimes codeine and a proton pump inhibitor, intravenous replacement for dehydration, and monitoring of electrolytes including magnesium. More water or juice worsens losses. Early closure is unsafe. Prokinetics increase output, and indefinite parenteral nutrition is unnecessary.`,
    },
    {
      id: 'q16',
      question: `A stoma nurse is not available and you are siting an end colostomy before elective abdominoperineal excision. Which choice of site is best?`,
      options: [
        `Lateral to the rectus sheath in the left flank, to reduce the risk of herniation`,
        `In a skin crease below the umbilicus so it is hidden by clothes`,
        `At the planned midline incision to avoid a second wound`,
        `Over the left anterior superior iliac spine where the skin is firm`,
        `Within the left rectus abdominis on a flat area the patient can see, checked lying, sitting and standing`,
      ],
      correctAnswer: 4,
      explanation: `A stoma should pass through the rectus muscle, which reduces the risk of parastomal herniation and prolapse, and lie on a flat, visible area of skin away from creases, scars, the umbilicus, bony prominences and the belt line, checked in several postures. A site lateral to the rectus increases herniation. Skin creases and bony prominences prevent a good appliance seal. Placing the stoma in the main incision causes wound contamination and leakage.`,
    },
    {
      id: 'q17',
      question: `Three months after Hartmann's procedure, a man's end colostomy has sunk below skin level and the appliance leaks daily, causing peristomal dermatitis. What is this complication called and what is the first-line approach?`,
      options: [
        `Prolapse; manual reduction and sugar application`,
        `Parastomal hernia; immediate mesh repair`,
        `Retraction; a convex appliance and stoma nurse review, with revision if conservative measures fail`,
        `Stenosis; daily digital dilatation`,
        `Necrosis; urgent laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `A stoma that has sunk below the skin is retracted. Leakage and skin damage are managed first with a convex appliance, belts and seals fitted by a stoma nurse; surgical revision is reserved for failure. Prolapse is protrusion, not recession, of bowel. A parastomal hernia is a bulge beside the stoma. Stenosis causes narrowing and difficulty passing stool rather than a recessed stoma with leakage. Necrosis is an early complication with a dusky or black stoma.`,
    },
    {
      id: 'q18',
      question: `In a unit adopting enhanced recovery for elective colorectal resection, which preoperative instruction is consistent with ERAS recommendations?`,
      options: [
        `Clear fluids up to 2 hours before anaesthesia and a carbohydrate drink 2–3 hours before surgery`,
        `Nil by mouth from midnight, including water`,
        `Routine nasogastric tube insertion the evening before surgery`,
        `Long-acting sedative premedication the night before surgery`,
        `Admission three days before surgery for bed rest and bowel preparation`,
      ],
      correctAnswer: 0,
      explanation: `ERAS recommends solids up to 6 hours and clear fluids up to 2 hours before anaesthesia, with a carbohydrate drink to reduce insulin resistance (with caution in insulin-treated diabetes). Fasting from midnight causes dehydration and insulin resistance without reducing aspiration risk in most patients. Routine nasogastric tubes increase pulmonary complications and discomfort. Long-acting sedatives delay mobilisation. Prolonged preoperative admission and bed rest are contrary to ERAS principles and increase thromboembolic risk.`,
    },
    {
      id: 'q19',
      question: `After an uncomplicated open right hemicolectomy for cancer, which thromboprophylaxis plan is most consistent with major guidelines?`,
      options: [
        `Early mobilisation alone, as he is walking on the first day`,
        `Mechanical prophylaxis plus low-molecular-weight heparin, continued for 28 days after surgery`,
        `Low-molecular-weight heparin until discharge only`,
        `Aspirin 75 mg daily for 7 days`,
        `Therapeutic-dose anticoagulation for 3 months`,
      ],
      correctAnswer: 1,
      explanation: `Major abdominal cancer surgery carries a high venous thromboembolic risk. Guidelines from NICE and the ACCP recommend mechanical prophylaxis plus prophylactic-dose low-molecular-weight heparin, extended for 28 days after surgery. Early mobilisation helps but is not a substitute. Stopping at discharge under-treats the risk, which persists for weeks. Aspirin is not the recommended agent for this indication. Therapeutic anticoagulation is for established thrombosis, not prophylaxis, and increases bleeding risk.`,
    },
    {
      id: 'q20',
      question: `A 49-year-old man has a stage III (T3 N2a) sigmoid colon cancer resected with clear margins. He is fit and recovered well. What adjuvant treatment is most appropriate?`,
      options: [
        `No adjuvant therapy; follow-up only`,
        `Postoperative pelvic chemoradiotherapy`,
        `Single-agent capecitabine for 3 months`,
        `Fluoropyrimidine plus oxaliplatin (CAPOX or FOLFOX), with 6 months preferred for this higher-risk disease`,
        `Immunotherapy alone regardless of mismatch repair status`,
      ],
      correctAnswer: 3,
      explanation: `Stage III colon cancer benefits from adjuvant fluoropyrimidine plus oxaliplatin. The IDEA collaboration showed that 3 months of CAPOX is acceptable for lower-risk disease (T1–T3 N1), but N2 disease is higher risk, so 6 months is preferred. Follow-up alone forgoes a proven survival benefit. Radiotherapy has no routine role in colon cancer. Single-agent fluoropyrimidine is generally reserved for older or frail patients. Immunotherapy is not standard adjuvant treatment outside trials, and its use depends on MMR status.`,
    },
    {
      id: 'q21',
      question: `A 31-year-old woman has a caecal adenocarcinoma. Her mother had endometrial cancer at 45 and an uncle had colon cancer at the age of 40 years. Immunohistochemistry shows loss of MLH1 and PMS2 expression. What is the best surgical consideration?`,
      options: [
        `Right hemicolectomy only, as for any sporadic caecal cancer`,
        `Polypectomy and surveillance`,
        `Left hemicolectomy`,
        `Discussion of subtotal colectomy because of the high risk of metachronous cancer in suspected Lynch syndrome`,
        `Panproctocolectomy with permanent end ileostomy as the only option`,
      ],
      correctAnswer: 3,
      explanation: `Young age, a family history of endometrial and early colon cancer, and loss of mismatch repair proteins suggest Lynch syndrome (after excluding sporadic MLH1 promoter methylation). Because metachronous colon cancer risk is high, subtotal colectomy should be discussed as an alternative to segmental resection, along with genetic counselling and germline testing. A standard right hemicolectomy is acceptable if she declines, but not as the only consideration. Polypectomy is not treatment for invasive cancer. Left hemicolectomy is the wrong territory. Panproctocolectomy is unnecessary.`,
    },
    {
      id: 'q22',
      question: `A 68-year-old woman requires abdominoperineal excision for a low rectal cancer invading the levator ani after long-course chemoradiotherapy. Which technical choice best reduces the risk of an involved circumferential margin?`,
      options: [
        `Conventional APE following the mesorectum down to the levators before dividing them`,
        `Extralevator APE taking the levators en bloc to create a cylindrical specimen`,
        `Low anterior resection with coloanal anastomosis`,
        `Transanal local excision followed by observation`,
        `Hartmann's procedure leaving the anorectal stump`,
      ],
      correctAnswer: 1,
      explanation: `Conventional APE tends to cone in at the level of the levators, creating a waist where perforation and involved margins are most common. Extralevator APE removes the levators en bloc with the rectum, producing a cylindrical specimen and reducing margin involvement for tumours at or close to the levators. A sphincter-saving resection or local excision cannot clear a tumour invading the levators. Hartmann's procedure leaves the tumour-bearing low rectum behind.`,
    },
    {
      id: 'q23',
      question: `A 61-year-old man underwent long-course chemoradiotherapy for a T3 N1 low rectal cancer. At 12 weeks, digital examination, endoscopy and MRI show no residual tumour. He lives near the hospital and agrees to frequent reviews. What option should be discussed?`,
      options: [
        `Immediate abdominoperineal excision regardless of response`,
        `Discharge from follow-up as cured`,
        `Further radiotherapy boost and discharge`,
        `Palliative care referral`,
        `Watch-and-wait with intensive surveillance, offering salvage surgery if regrowth occurs`,
      ],
      correctAnswer: 4,
      explanation: `A clinical complete response after neoadjuvant therapy allows a watch-and-wait strategy, with frequent examination, endoscopy and MRI, and salvage surgery for regrowth, avoiding the morbidity of TME and a possible permanent stoma. It requires reliable surveillance, which this patient can attend. Radical surgery remains an option, but not mandatory regardless of response. Discharge as cured ignores the risk of regrowth. An additional boost is not routine, and palliative care is inappropriate for a potentially cured patient.`,
    },
    {
      id: 'q24',
      question: `Two years after curative anterior resection for a stage III rectal cancer, a 57-year-old man's CEA rises from 3 to 22 ng/mL. CT shows two metastases confined to the right lobe of the liver and no other disease. What is the most appropriate next step?`,
      options: [
        `Discussion at an MDT with a hepatobiliary surgeon for consideration of liver resection with perioperative chemotherapy`,
        `Palliative care only, as liver metastases are incurable`,
        `Repeat CEA in one year`,
        `Pelvic radiotherapy`,
        `Immediate repeat anterior resection`,
      ],
      correctAnswer: 0,
      explanation: `Limited, resectable colorectal liver metastases are potentially curable by hepatic resection, often combined with perioperative chemotherapy, and long-term survival is achieved in a meaningful minority. Such patients should be discussed with a hepatobiliary team after full staging (liver MRI, and PET-CT where available). Labelling them incurable denies effective treatment. Delaying evaluation allows progression. Pelvic radiotherapy and repeat anterior resection do not treat liver metastases when the pelvis is clear.`,
    },
    {
      id: 'q25',
      question: `A 29-year-old woman, 18 weeks pregnant, has rectal bleeding. Sigmoidoscopy reveals an adenocarcinoma of the sigmoid colon. Which staging and treatment approach is most appropriate?`,
      options: [
        `Termination of pregnancy before any investigation`,
        `Contrast-enhanced CT and immediate chemotherapy`,
        `MRI without gadolinium for staging, MDT planning with obstetricians, and resection in the second trimester`,
        `Defer all investigation and treatment until after delivery at term`,
        `Neoadjuvant pelvic radiotherapy followed by resection`,
      ],
      correctAnswer: 2,
      explanation: `In pregnancy, MRI without gadolinium is the preferred staging investigation, and management is planned jointly with obstetricians and oncologists according to gestation. For a resectable colonic cancer, surgery in the second trimester is generally preferred. Termination is not automatically required. CT exposes the fetus to radiation and chemotherapy is not first-line here. Deferring treatment for over five months risks progression. Radiotherapy is contraindicated in pregnancy and is not used for colon cancer.`,
    },
  ],
};

export default article;
