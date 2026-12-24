import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Benign Diseases of the Colorectum: Diverticular Disease, Polyps, Colitis and Other Conditions`,

  overview: `The colon and rectum are the site of a wide range of non-malignant diseases that bring patients to the surgeon: diverticular disease, adenomatous and other polyps, the inherited polyposis syndromes, ulcerative colitis and Crohn colitis, infective and tropical colitides, ischaemic and radiation injury, angiodysplasia and other causes of lower gastrointestinal bleeding, and disorders of colonic motility such as acute colonic pseudo-obstruction. They are "benign" only in the histological sense. Perforated diverticulitis, fulminant colitis, toxic megacolon and massive colonic bleeding carry a substantial mortality, and several of these conditions (adenomas, polyposis syndromes and long-standing colitis) are the soil from which colorectal cancer grows.

Three themes run through this lecture. The first is that **colorectal cancer must be excluded before a benign label is accepted**. A sigmoid stricture after diverticulitis, a caecal mass in a patient with weight loss, chronic bloody diarrhoea in a 60-year-old and iron-deficiency anaemia in an elderly man may all be cancer, and the patient deserves endoscopic or radiological assessment of the whole colon with biopsy. The second is that **infection must be excluded before inflammation is treated with immunosuppression**. In West Africa amoebic colitis, intestinal tuberculosis, schistosomiasis, cytomegalovirus colitis in people living with HIV and Clostridioides difficile infection all mimic inflammatory bowel disease, and giving high-dose steroids to a patient with amoebic colitis can precipitate fulminant necrotising colitis and perforation. The third is that **the operation must fit the physiology of the patient on the day**. A stable patient with a pericolic abscess can often avoid surgery altogether; a patient in septic shock with faecal peritonitis needs a short, safe operation and resuscitation, not a heroic reconstruction.

The traditional teaching that diverticular disease and inflammatory bowel disease are rare in Africans is no longer safe. Both have been reported with increasing frequency in Nigerian and other sub-Saharan hospital series, in step with urbanisation, dietary change and wider access to colonoscopy and CT, although reliable population figures are not available. At the same time, conditions that are uncommon in high-income countries, such as amoebic colitis, intestinal tuberculosis and sigmoid volvulus, remain common here. The Nigerian surgeon therefore has to know both sets of diseases and how to tell them apart with limited resources.

This lecture covers the applied anatomy and physiology of the colon and rectum, a structured clinical approach, diverticular disease, colorectal polyps and the polyposis syndromes, the surgical aspects of ulcerative colitis and Crohn colitis, infective and tropical colitides, ischaemic and radiation colitis, benign causes of lower gastrointestinal bleeding, colonic dysmotility, the principles of benign colorectal surgery, special patient groups and practice in resource-limited settings. Colorectal cancer, anal disease, intestinal obstruction and colonic volvulus are dealt with in detail in companion articles and appear here mainly as differential diagnoses and complications.`,

  learningObjectives: [
    `Describe the applied anatomy, blood supply and physiology of the colon and rectum and relate them to the pathogenesis of diverticular disease, ischaemic colitis and lower gastrointestinal bleeding`,
    `Classify diverticular disease using the modified Hinchey system and plan management of uncomplicated and complicated diverticulitis, including percutaneous drainage, emergency surgery and elective resection`,
    `Classify colorectal polyps, explain the adenoma–carcinoma and serrated pathways, and outline polypectomy, management of the malignant polyp and post-polypectomy surveillance`,
    `Recognise the inherited polyposis syndromes and Lynch syndrome, and describe the indications for and choice of prophylactic surgery`,
    `Distinguish ulcerative colitis from Crohn colitis and from infective mimics common in West Africa, assess the severity of acute colitis, and state the indications for emergency and elective surgery`,
    `Diagnose and manage amoebic colitis, intestinal tuberculosis, Clostridioides difficile infection, ischaemic colitis, radiation proctitis and angiodysplasia`,
    `Resuscitate, localise and treat acute lower gastrointestinal bleeding of colonic origin using a stepwise algorithm`,
    `Manage acute colonic pseudo-obstruction and recognise the special considerations in children, the elderly, pregnant women and resource-limited practice`,
  ],

  sections: [
    {
      title: `Applied Anatomy and Physiology of the Colon and Rectum`,
      content: `The large bowel is about 1.5 m long and runs from the ileocaecal valve to the anorectal junction. It is divided into the caecum and appendix, ascending colon, hepatic flexure, transverse colon, splenic flexure, descending colon, sigmoid colon and rectum. Its outer longitudinal muscle is gathered into three taeniae coli, which converge at the base of the appendix and spread out again at the rectosigmoid junction to form a complete longitudinal coat over the rectum. This anatomical fact explains why diverticula almost never affect the rectum and why the surgeon uses the splaying of the taeniae to identify the upper rectum during sigmoid resection.`,
      subsections: [
        {
          title: `Blood supply and watershed areas`,
          content: `The midgut part of the colon (caecum to the distal third of the transverse colon) is supplied by the superior mesenteric artery through the ileocolic, right colic (absent in many people) and middle colic arteries. The hindgut part (distal transverse colon to upper rectum) is supplied by the inferior mesenteric artery through the left colic artery, the sigmoid branches and the superior rectal artery. The middle and inferior rectal arteries arise from the internal iliac and internal pudendal arteries.

These arcades are joined by the **marginal artery of Drummond**, which runs close to the mesenteric border, and in some people by a more central arc of Riolan. Two areas have a tenuous collateral supply and are prone to ischaemia when perfusion falls:

- **Griffiths point** at the splenic flexure, where the territories of the middle colic and left colic arteries meet
- **Sudeck point** at the rectosigmoid junction, between the last sigmoid artery and the superior rectal artery

The venous drainage follows the arteries into the portal system, which is why colonic infection (for example amoebiasis or pylephlebitis after diverticulitis) seeds the liver. Lymph drains through epicolic, paracolic, intermediate and central nodes along the named vessels; this is the anatomical basis of oncological resection, but in benign disease the surgeon can divide the mesentery close to the bowel and so preserve vessels and nerves.`,
        },
        {
          title: `Physiology relevant to surgical disease`,
          content: `The colon absorbs water and sodium, secretes potassium and bicarbonate, salvages energy from fermentation of fibre into short-chain fatty acids (the main fuel of colonocytes, which is why a defunctioned segment develops diversion colitis), stores faeces and propels them by segmental contractions and a few high-amplitude propagated contractions each day. About 1–1.5 L of ileal effluent enters the caecum daily, and normally 100–200 mL of water leaves in the stool.

Wall tension follows the law of Laplace: for a given intraluminal pressure, tension is proportional to the radius. The caecum, being widest, is the segment that perforates in distal obstruction with a competent ileocaecal valve and in acute pseudo-obstruction. The sigmoid, being narrowest, generates the highest segmental pressures, which contribute to the formation of pulsion diverticula.

The rectum is a capacitance organ. Rectal distension triggers the desire to defecate and reflex relaxation of the internal anal sphincter; after a restorative proctocolectomy or a low anastomosis these functions are lost or altered, which explains the frequency, urgency and clustering of stools that patients experience afterwards.`,
        },
      ],
    },
    {
      title: `Clinical Approach to Benign Colorectal Disease`,
      content: `Most patients present with one of a small number of syndromes: acute abdominal pain with sepsis, rectal bleeding, chronic diarrhoea with or without blood, a change in bowel habit, iron-deficiency anaemia, abdominal distension, or a fistula. A disciplined approach prevents the two classic errors: missing a cancer and missing an infection.`,
      subsections: [
        {
          title: `History and examination`,
          content: `The history establishes the tempo (hours, days or months), the character of the stool (blood mixed with stool, blood on the paper, mucus, pus), the number of stools by day and night, urgency and tenesmus, weight loss, fever, travel and contact with dysentery, recent antibiotics or hospital admission, HIV status, previous pelvic radiotherapy, cardiovascular disease and anticoagulants, and a family history of colorectal cancer, polyps or inflammatory bowel disease.

Examination looks for anaemia, fever, tachycardia and hypotension; mouth ulcers, finger clubbing, erythema nodosum, pyoderma gangrenosum and uveitis; abdominal distension, tenderness, guarding and masses; perianal skin tags, fissures and fistulae (which suggest Crohn disease); and, in every case, digital rectal examination, proctoscopy and, where possible, rigid or flexible sigmoidoscopy with biopsy.

**Red-flag features** that demand assessment of the whole colon include age over 40–50 years with new rectal bleeding or change in bowel habit, iron-deficiency anaemia, weight loss, a palpable abdominal or rectal mass, nocturnal symptoms and a strong family history.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Main uses | Points of interpretation |
|---|---|---|
| Full blood count, urea, electrolytes, CRP, albumin | Severity of sepsis, colitis or bleeding | Low albumin and high CRP predict colectomy in acute colitis; urea rises after upper GI bleeding |
| Stool microscopy (fresh, warm), culture, C. difficile toxin | Dysentery, colitis | Trophozoites with ingested red cells indicate invasive amoebiasis; one negative sample does not exclude it |
| Faecal calprotectin | Separates inflammatory from functional diarrhoea | Raised in IBD, infection and neoplasia; normal value makes IBD unlikely |
| Plain abdominal and erect chest radiograph | Obstruction, megacolon, free gas | Transverse colon over 6 cm in colitis suggests toxic megacolon; caecum over 9–12 cm risks perforation |
| CT with intravenous contrast | Diverticulitis, abscess, perforation, ischaemia, fistula | Investigation of choice in acute diverticulitis; pericolic gas, abscess size and free fluid guide treatment |
| CT angiography | Active lower GI bleeding | Detects bleeding at about 0.3–0.5 mL/min and directs embolisation |
| Colonoscopy with biopsy | Polyps, colitis extent, bleeding, exclusion of cancer | Avoid in acute severe colitis and acute diverticulitis because of perforation risk; use flexible sigmoidoscopy instead |
| Water-soluble contrast enema | Strictures, fistulae, anastomotic leaks | Barium is avoided when perforation is possible |
| HIV test, chest radiograph, GeneXpert | Infective mimics | Essential before immunosuppression in our setting |

Colonoscopy is the single most useful test in elective benign colorectal practice because it both diagnoses and treats. It should be deferred for about 6–8 weeks after an attack of diverticulitis and avoided during severe colitis, when a gentle unprepared flexible sigmoidoscopy with biopsy is safer.`,
        },
      ],
    },
    {
      title: `Diverticular Disease: Definitions, Epidemiology and Pathogenesis`,
      content: `A diverticulum is an abnormal sac or pouch protruding from the wall of a hollow organ. A **true** diverticulum contains all layers of the wall (for example Meckel diverticulum); a **false** or pseudo-diverticulum consists of mucosa and submucosa herniating through the muscle coat. Colonic diverticula of the common sigmoid type are false, acquired, pulsion diverticula. The terminology used in clinical practice is precise and examiners expect it:

- **Diverticulosis**: the presence of diverticula, usually asymptomatic and found incidentally
- **Diverticular disease**: diverticulosis associated with symptoms, such as chronic lower abdominal pain or altered bowel habit, without overt inflammation (symptomatic uncomplicated diverticular disease)
- **Diverticulitis**: inflammation of one or more diverticula, usually from a microperforation; it may be uncomplicated or complicated
- **Complicated diverticulitis**: diverticulitis with abscess, perforation, peritonitis, fistula, stricture or obstruction
- **Diverticular bleeding**: haemorrhage from a diverticulum, usually without inflammation`,
      subsections: [
        {
          title: `Epidemiology`,
          content: `In high-income Western countries diverticulosis is age-related: it is uncommon below 40 years and is found in a large proportion of people over 60, with the sigmoid involved in most cases. Only a minority of people with diverticulosis ever develop diverticulitis, and population studies suggest the lifetime risk is lower than the older figure of 10–25% that is often quoted. In East Asia right-sided (caecal and ascending colon) diverticula predominate and present as right-sided diverticulitis that mimics appendicitis.

Burkitt and Painter linked the Western distribution to low dietary fibre, contrasting it with the rarity of the condition in rural Africa in the mid-twentieth century. Nigerian and other African hospital series continue to report diverticular disease less often than Western series, but colonoscopy and CT studies from urban centres show that it is no longer rare, and it is an important cause of lower GI bleeding in elderly Nigerians. Reliable population prevalence figures for Nigeria are not available, and the student should avoid quoting invented numbers.

Recognised risk factors for diverticulitis include obesity, physical inactivity, smoking, a low-fibre diet high in red meat, and drugs (non-steroidal anti-inflammatory drugs, corticosteroids and opioids, which also increase the risk of perforation). The old advice to avoid nuts, seeds and popcorn is not supported by evidence.`,
        },
        {
          title: `Pathogenesis`,
          content: `Diverticula form at points of weakness in the circular muscle where the vasa recta penetrate the wall to reach the submucosa, between the mesenteric and antimesenteric taeniae. This is why they lie in rows, and why the vessel stretched over the dome of a diverticulum can rupture into the lumen and cause brisk painless bleeding.

Three factors interact:

- **Raised intraluminal pressure**, from segmentation of the narrow sigmoid with a small-volume, low-fibre stool
- **Abnormal wall structure**: thickening of the circular muscle, shortening of the taeniae (elastosis) and increased collagen cross-linking with age, giving the concertina-like "myochosis" seen at operation
- **Altered motility, microbiota and low-grade inflammation**, which may explain the chronic symptoms of some patients

Diverticulitis begins with a micro- or macroperforation of a diverticulum, often attributed to inspissated faeces (a faecolith) obstructing the neck. The resulting inflammation may be contained by the mesentery and pericolic fat (phlegmon or abscess), may track to an adjacent organ (fistula), or may spread freely (purulent or faecal peritonitis). Repeated inflammation and fibrosis produce strictures.`,
        },
      ],
    },
    {
      title: `Diverticulitis: Classification and Management`,
      content: `The typical patient with acute diverticulitis is middle-aged or elderly and presents with left iliac fossa pain, fever, anorexia and a change in bowel habit, with tenderness and sometimes a mass in the left iliac fossa. The condition is often described as "left-sided appendicitis". A redundant sigmoid can lie across the midline and cause suprapubic or right-sided pain. The differential diagnosis includes colorectal cancer (which can coexist and perforate), ischaemic colitis, Crohn disease, pelvic inflammatory disease, ovarian pathology, ureteric colic and, in Nigeria, amoebic colitis.`,
      subsections: [
        {
          title: `The modified Hinchey classification`,
          content: `The original Hinchey classification (1978) described four operative stages. The modified version, adapted for CT, is used today:

| Stage | Description | Usual management |
|---|---|---|
| 0 | Mild clinical diverticulitis | Outpatient or short admission |
| Ia | Confined pericolic inflammation or phlegmon | Supportive care, with or without antibiotics |
| Ib | Pericolic or mesocolic abscess | Antibiotics; drainage if large |
| II | Pelvic, distant intra-abdominal or retroperitoneal abscess | Percutaneous drainage plus antibiotics |
| III | Generalised purulent peritonitis | Emergency surgery |
| IV | Generalised faecal peritonitis | Emergency resection, usually Hartmann |

Other systems (for example the WSES CT classification and the Hansen–Stock classification) exist, but Hinchey remains the standard language of examinations. Remember that Hinchey describes the anatomy of the sepsis, while decisions also depend on the physiology: immunosuppression, comorbidity and organ dysfunction shift the patient towards earlier intervention.`,
        },
        {
          title: `Uncomplicated diverticulitis`,
          content: `A contrast-enhanced CT confirms the diagnosis, stages the disease and excludes other conditions. In uncomplicated disease it shows segmental wall thickening with pericolic fat stranding and no abscess or extraluminal gas beyond a few locules.

Management has become much less aggressive. Two randomised trials, AVOD from Sweden and DIABOLO from the Netherlands, showed that antibiotics did not speed recovery or prevent complications or recurrence in immunocompetent patients with CT-confirmed uncomplicated left-sided diverticulitis. International guidelines (for example ASCRS 2020) therefore allow selective use of antibiotics. In practice:

1. Well, immunocompetent patients who tolerate oral fluids and have reliable follow-up can be managed as outpatients with oral fluids, simple analgesia (paracetamol rather than NSAIDs or opioids where possible) and review.
2. Antibiotics are reserved for patients with systemic features (fever, raised inflammatory markers), immunosuppression, significant comorbidity, pregnancy or failure to improve. A common oral regimen is amoxicillin–clavulanate, or ciprofloxacin with metronidazole; intravenous ceftriaxone with metronidazole is used for inpatients. Local resistance patterns should guide the choice.
3. Patients who cannot tolerate oral intake, are frail or are in pain despite analgesia are admitted for intravenous fluids and antibiotics.

Where CT is not available, many Nigerian centres still give antibiotics to all patients with a clinical diagnosis, which is reasonable because the absence of an abscess has not been proven.`,
        },
        {
          title: `Abscess and peritonitis`,
          content: `Small pericolic abscesses (under about 3–4 cm) usually resolve with intravenous antibiotics alone. Larger abscesses are drained percutaneously under CT or ultrasound guidance, which controls sepsis and converts an emergency operation into an elective one or avoids surgery completely. If drainage is not possible or the patient deteriorates, operation is needed.

Generalised peritonitis (Hinchey III and IV) requires resuscitation, broad-spectrum intravenous antibiotics and emergency laparotomy or laparoscopy. Options are:

- **Hartmann procedure**: resection of the diseased sigmoid, closure of the rectal stump and an end colostomy. It is the safest choice in faecal peritonitis, septic shock, immunosuppression or when the surgeon is inexperienced, but up to half of patients, especially the elderly, never have the colostomy reversed.
- **Primary resection and anastomosis with a defunctioning loop ileostomy**: in selected stable patients with purulent peritonitis, operated on by an experienced colorectal surgeon. Randomised trials (for example DIVERTI and LADIES) suggest similar mortality to Hartmann with a higher rate of stoma reversal.
- **Laparoscopic peritoneal lavage and drainage** without resection: an option only in Hinchey III with no visible perforation, in experienced hands; trials (LADIES, SCANDIV, DILALA) showed more early reinterventions in some series and it is not suitable for faecal peritonitis.

In a patient in septic shock, a damage-control approach is used: resect the perforated segment with staplers, leave the bowel in discontinuity, close the abdomen temporarily, resuscitate in intensive care and return within 24–48 hours to decide on anastomosis or stoma.`,
        },
        {
          title: `Fistula, stricture and elective resection`,
          content: `**Colovesical fistula** is the commonest diverticular fistula and occurs mainly in men, because in women the uterus lies between the sigmoid and bladder; after hysterectomy a colovaginal fistula becomes more likely. Pneumaturia, faecaluria and recurrent urinary tract infection with mixed organisms are typical. CT shows gas in the bladder (in the absence of catheterisation), a thickened bladder wall adjacent to the sigmoid and the diverticular disease. Cystoscopy may show a patch of oedema but rarely the opening. Treatment is one-stage sigmoid resection with primary anastomosis and repair of the bladder defect, with a catheter for 7–10 days. Colonoscopy is needed beforehand because colorectal and bladder cancer can produce the same fistula.

A **diverticular stricture** presents with large-bowel obstruction and is often impossible to distinguish from carcinoma without histology; it should be resected with oncological margins if doubt remains.

**Elective sigmoid resection** is no longer recommended routinely after two attacks. The decision is individualised and considers the frequency and severity of attacks, persistent symptoms, immunosuppression (transplant recipients, chronic steroids), a previous drained abscess (recurrence is common) and patient preference. The operation, usually laparoscopic, removes the sigmoid with the **distal margin on the upper rectum** where the taeniae splay out; leaving distal sigmoid behind (a colosigmoid rather than a colorectal anastomosis) roughly doubles the recurrence rate in older series. Every diverticulum need not be removed proximally, but the proximal margin should be on soft, pliable bowel.

Colonoscopy or CT colonography should be performed about 6–8 weeks after an episode of complicated diverticulitis, and after uncomplicated disease if the colon has not been assessed recently or there are red-flag features, because cancer is found more often than in the general population after complicated attacks.`,
        },
        {
          title: `Special forms of diverticular disease`,
          content: `- **Right-sided diverticulitis**: caecal or ascending colon diverticula, which may be true solitary diverticula, cause right iliac fossa pain that is usually diagnosed as appendicitis until CT or operation. Most cases settle with antibiotics; if found at operation for presumed appendicitis with a normal appendix, appendicectomy and antibiotics are usually enough, and resection is reserved for a mass that may be cancer.
- **Diverticulitis in young patients** (under about 50 years) was once thought to be more aggressive. Current evidence does not support routine elective resection on the basis of age alone.
- **Immunosuppressed patients** (transplant recipients, chronic steroids, chemotherapy) have more severe and often atypical attacks, a higher rate of free perforation and a higher mortality. They are given antibiotics, are imaged early and are considered for elective resection after recovery.
- **Segmental colitis associated with diverticulosis** is chronic mucosal inflammation confined to a diverticular segment with the rectum spared; it can mimic IBD and usually responds to aminosalicylates.
- **Giant colonic diverticulum** is a rare gas-filled sac, usually from the sigmoid, seen as a large lucency on a plain film; symptomatic cases are treated by resection.`,
        },
      ],
    },
    {
      title: `Colorectal Polyps: Classification, Biology and Management`,
      content: `A polyp is any lesion that protrudes from the mucosal surface into the lumen. The word is descriptive, not diagnostic; a polyp may be neoplastic, hamartomatous, inflammatory or hyperplastic, and some flat lesions with no protrusion are just as important. Polyps matter because most colorectal cancers arise from adenomas or serrated lesions, and removing them prevents cancer. The National Polyp Study and later screening programmes established that colonoscopic polypectomy reduces subsequent colorectal cancer incidence and mortality.`,
      subsections: [
        {
          title: `Histological classification`,
          content: `| Group | Types | Malignant potential |
|---|---|---|
| Neoplastic (adenomas) | Tubular, tubulovillous, villous | Yes; rises with size, villous component and dysplasia |
| Serrated lesions | Hyperplastic polyp, sessile serrated lesion, traditional serrated adenoma | Hyperplastic polyps (small, distal) minimal; sessile serrated lesions significant |
| Hamartomatous | Juvenile polyp, Peutz–Jeghers polyp | Single juvenile polyp negligible; syndromes carry increased risk |
| Inflammatory | Pseudopolyps in colitis, inflammatory cap polyp | None in themselves, but mark previous severe colitis |
| Others | Lipoma, leiomyoma, lymphoid polyp, carcinoid (neuroendocrine) tumour | Variable |

Adenomas are classified by architecture: tubular adenomas have less than 25% villous component, villous adenomas more than 75%, and tubulovillous adenomas lie between. Dysplasia is graded as low or high grade. **Advanced adenomas** are those 10 mm or more in size, with a villous component or with high-grade dysplasia; they carry the highest risk of synchronous and future cancer. Large villous adenomas of the rectum can secrete large volumes of potassium-rich mucus and present, rarely, with hypokalaemia, hyponatraemia, dehydration and renal impairment (McKittrick–Wheelock syndrome).

Macroscopically, polyps are described as pedunculated, sessile or flat, often using the Paris classification (0-Ip pedunculated, 0-Is sessile, 0-IIa slightly elevated, 0-IIb flat, 0-IIc depressed). Flat and depressed lesions and laterally spreading tumours are easily missed and have a higher risk of submucosal invasion.`,
        },
        {
          title: `Pathways from polyp to cancer`,
          content: `The **adenoma–carcinoma sequence**, described by Fearon and Vogelstein, is a stepwise accumulation of genetic changes: loss of the APC tumour suppressor gene initiates the adenoma, KRAS mutation drives growth, and loss of chromosome 18q (SMAD4) and TP53 mutation accompany the transition to invasive cancer. This chromosomal instability pathway accounts for most sporadic cancers and for familial adenomatous polyposis. The sequence is thought to take about 10 years on average, which gives the window for screening.

The **serrated pathway** accounts for perhaps 15–30% of cancers. Sessile serrated lesions, which are commoner in the right colon, carry BRAF mutations and widespread promoter methylation (CpG island methylator phenotype), which may silence the MLH1 mismatch repair gene and produce microsatellite-unstable cancers. These lesions are flat, pale and covered with a mucus cap, making them easy to miss, and are an important cause of interval cancers after colonoscopy.

The **mismatch repair (microsatellite instability) pathway** is the mechanism in Lynch syndrome and in sporadic MLH1-methylated cancers. Defective repair of replication errors accelerates progression from adenoma to carcinoma, which is why colonoscopic surveillance in Lynch syndrome is performed every 1–2 years.`,
        },
        {
          title: `Polypectomy techniques`,
          content: `Most polyps are asymptomatic and are found at screening or during investigation of other symptoms. Larger lesions may bleed (occult or overt), cause mucus discharge, tenesmus or, rarely, intussusception. A polyp found on sigmoidoscopy or CT is an indication for complete colonoscopy, because synchronous polyps are common.

Endoscopic removal is the standard treatment for nearly all benign polyps:

- **Cold snare polypectomy** is preferred for small polyps (under about 10 mm) and is safer than hot biopsy forceps, which should be abandoned.
- **Hot snare polypectomy** is used for pedunculated polyps; large stalks may be pre-treated with an endoloop or clips to prevent bleeding.
- **Endoscopic mucosal resection (EMR)** lifts a flat or sessile lesion with a submucosal injection and removes it en bloc or piecemeal. It is the standard for large non-pedunculated lesions. Piecemeal resection requires a check of the scar at about 2–6 months because of residual or recurrent adenoma.
- **Endoscopic submucosal dissection (ESD)** and **transanal endoscopic surgery** remove lesions en bloc when submucosal invasion is suspected, in specialist centres.

A large benign-looking polyp that cannot be removed safely should be referred to an expert endoscopist rather than sent directly to surgery: most such lesions can be removed endoscopically, avoiding a colectomy. Surgical resection is reserved for lesions that cannot be removed endoscopically or that show features of deep invasion. All retrieved polyps go for histology, and a site that may need to be found again (at surgery or follow-up) is tattooed with India ink.

Complications of polypectomy include immediate or delayed bleeding (up to about 2 weeks later, commoner after large right-sided resections and in patients on anticoagulants), perforation and post-polypectomy coagulation syndrome (localised pain, fever and tenderness from transmural burn without free perforation, managed with antibiotics and observation).`,
        },
        {
          title: `The malignant polyp`,
          content: `A malignant polyp is one in which adenocarcinoma has invaded through the muscularis mucosae into the submucosa (pT1). Cancer confined to the mucosa (intramucosal carcinoma, now usually reported as high-grade dysplasia) has no lymphatic access and is cured by complete removal.

The risk of lymph-node metastasis in a pT1 cancer is assessed from the histology:

| Favourable features | Unfavourable features |
|---|---|
| Well or moderately differentiated | Poorly differentiated or mucinous |
| No lymphovascular invasion | Lymphovascular invasion |
| Clear resection margin (more than 1 mm) | Margin 1 mm or less, or piecemeal with uncertain margin |
| Haggitt level 1–3 in a pedunculated polyp | Haggitt level 4 (invasion of the bowel wall below the stalk) |
| Superficial submucosal invasion (Kikuchi sm1) in a sessile polyp | Deep submucosal invasion (sm2–sm3) |
| No or low-grade tumour budding | High-grade tumour budding |

A pedunculated polyp with only favourable features is adequately treated by polypectomy, followed by early endoscopic review of the site. Unfavourable features carry an estimated nodal risk of roughly 10% or more and usually justify an oncological resection after discussion at a multidisciplinary meeting, balancing that risk against the patient's operative risk.`,
        },
        {
          title: `Surveillance after polypectomy`,
          content: `Surveillance recommendations differ between guidelines and are updated regularly. The BSG/ACPGBI/PHE 2020 guideline separates patients into high-risk and low-risk groups after a complete, high-quality clearance colonoscopy:

- **High risk**: two or more premalignant polyps including at least one advanced polyp (10 mm or more, or high-grade dysplasia), or five or more premalignant polyps; a single surveillance colonoscopy at 3 years is recommended.
- **Low risk**: patients without these findings; they return to the national screening programme rather than having surveillance.
- Large non-pedunculated polyps (20 mm or more) removed piecemeal: a site check at 2–6 months and a second site check 12 months after that.

In this guideline an advanced polyp also includes a serrated polyp of 10 mm or more or a serrated polyp with dysplasia.

United States guidance (the US Multi-Society Task Force) uses a more graded set of intervals, for example 7–10 years after one or two small tubular adenomas and 3 years after an advanced adenoma. In Nigeria, where organised screening programmes are not established, a pragmatic approach based on these guidelines is reasonable, but a clear written plan must be given to the patient, because loss to follow-up is the main cause of failure.`,
        },
      ],
    },
    {
      title: `Inherited Polyposis and Lynch Syndrome`,
      content: `About 5% of colorectal cancers arise in recognised inherited syndromes. They should be suspected in any patient with colorectal cancer under 50 years, with multiple (usually 10 or more cumulative) adenomas, with hamartomatous polyps, or with a family history of colorectal, endometrial or related cancers in several relatives or generations. Genetic counselling and testing, now increasingly available through Nigerian tertiary centres and international collaborations, allows at-risk relatives to be identified.`,
      subsections: [
        {
          title: `Comparison of the main syndromes`,
          content: `| Syndrome | Gene and inheritance | Polyps | Key extracolonic features |
|---|---|---|---|
| Familial adenomatous polyposis (FAP) | APC, chromosome 5q, autosomal dominant | Hundreds to thousands of adenomas from adolescence | Duodenal and periampullary adenomas, desmoid tumours, osteomas, epidermoid cysts, CHRPE, thyroid cancer |
| Attenuated FAP | APC (milder variants) | Usually under 100, right-sided, later onset | As FAP but less frequent |
| MUTYH-associated polyposis | MUTYH, autosomal recessive | Tens to hundreds of adenomas | Duodenal adenomas; no affected parents |
| Lynch syndrome | MLH1, MSH2, MSH6, PMS2, EPCAM; autosomal dominant | Few adenomas, rapid progression | Endometrial, ovarian, gastric, urothelial, small bowel, biliary cancers |
| Peutz–Jeghers syndrome | STK11, autosomal dominant | Hamartomas, mainly small bowel | Mucocutaneous melanin pigmentation; breast, pancreatic, gonadal cancers |
| Juvenile polyposis syndrome | SMAD4 or BMPR1A, autosomal dominant | Multiple juvenile polyps of colon and stomach | Hereditary haemorrhagic telangiectasia overlap with SMAD4 |

Without treatment, colorectal cancer develops in virtually all people with classical FAP, typically by 40 years of age.`,
        },
        {
          title: `Familial adenomatous polyposis`,
          content: `Children of an affected parent are offered genetic testing and, if positive (or if testing is not available), annual or biennial flexible sigmoidoscopy or colonoscopy from about 12–14 years of age. Prophylactic surgery is usually performed in the late teens or early twenties, timed to the polyp burden, education and the patient's wishes. The options are:

| Operation | Advantages | Disadvantages | Best suited to |
|---|---|---|---|
| Total colectomy with ileorectal anastomosis (IRA) | Single stage, good function, no pelvic dissection (fertility and sexual function preserved) | Rectal cancer risk remains; lifelong rectal surveillance | Few rectal polyps (fewer than about 20) and attenuated phenotypes |
| Restorative proctocolectomy with ileal pouch–anal anastomosis (IPAA) | Removes almost all at-risk mucosa | Pelvic dissection; reduced female fecundity; pouch complications; adenomas can still arise in the pouch or anal transition zone | Dense rectal polyposis, severe phenotypes |
| Total proctocolectomy with end ileostomy | Removes all colorectal mucosa | Permanent stoma | Low rectal cancer, poor sphincter function, or failed pouch |

After colectomy, the main causes of death in FAP are **duodenal or periampullary cancer and desmoid tumours**. Upper GI surveillance with a forward-viewing and side-viewing endoscope starts at about 25 years and is graded using the Spigelman classification. Desmoids, often triggered by surgery, are locally aggressive fibromatoses of the mesentery and abdominal wall; they are managed with NSAIDs (sulindac), anti-oestrogens, chemotherapy or newer agents in specialist centres, and surgery is avoided where possible because of high recurrence.`,
        },
        {
          title: `Lynch and the hamartomatous syndromes`,
          content: `**Lynch syndrome** (formerly hereditary non-polyposis colorectal cancer) is the commonest inherited colorectal cancer syndrome. The cancers are often right-sided, occur at a younger age and are mismatch repair deficient. The Amsterdam II criteria and revised Bethesda guidelines were used to select patients for testing, but many countries now test all colorectal and endometrial cancers for mismatch repair deficiency by immunohistochemistry or microsatellite instability. Carriers are offered colonoscopy every 1–2 years (every 2 years in the BSG/ACPGBI 2019 guidance), starting at about 25 years for MLH1 and MSH2 carriers and at about 35 years for MSH6 and PMS2 carriers, aspirin chemoprevention (CAPP2 trial), and discussion of risk-reducing hysterectomy and bilateral salpingo-oophorectomy once childbearing is complete. When cancer occurs, a more extensive colectomy may be considered.

**Peutz–Jeghers syndrome** presents with pigmented macules on the lips, buccal mucosa and digits, and with hamartomatous polyps that cause small bowel intussusception, obstruction and bleeding, often in childhood or adolescence. At laparotomy, the surgeon reduces the intussusception and clears the small bowel of polyps by intraoperative enteroscopy and enterotomy polypectomy rather than resecting long segments, because repeated resections lead to short bowel. Elective surveillance with capsule endoscopy and balloon enteroscopic polypectomy aims to prevent emergencies.

**Juvenile polyposis syndrome** is diagnosed with five or more juvenile polyps in the colorectum, juvenile polyps elsewhere, or any juvenile polyp with a family history. It must be distinguished from the single sporadic juvenile polyp of childhood, which has no malignant potential.`,
        },
      ],
    },
    {
      title: `Ulcerative Colitis and Crohn Colitis: Diagnosis`,
      content: `Ulcerative colitis (UC) and Crohn disease (CD) are chronic idiopathic inflammatory bowel diseases (IBD) arising from an abnormal immune response to gut microbiota in genetically susceptible people. Their incidence has risen in newly industrialised regions, including Africa, and Nigerian centres report increasing numbers of cases, although diagnosis is often delayed because colitis is treated empirically as infection for months or years. The surgeon is involved in diagnosis, in the management of acute severe colitis and complications, and in elective resection.`,
      subsections: [
        {
          title: `Distinguishing UC from Crohn colitis`,
          content: `| Feature | Ulcerative colitis | Crohn disease |
|---|---|---|
| Distribution | Rectum always involved, continuous proximal spread; colon only (except backwash ileitis) | Any part from mouth to anus; terminal ileum commonest; skip lesions; rectum often spared |
| Depth | Mucosal and submucosal | Transmural |
| Main symptoms | Bloody diarrhoea, urgency, tenesmus | Abdominal pain, diarrhoea (less often bloody), weight loss, mass |
| Perianal disease | Uncommon | Common: fistulae, abscesses, oedematous skin tags, fissures |
| Endoscopy | Diffuse granular, friable mucosa, loss of vascular pattern, pseudopolyps | Aphthous and deep linear ulcers, cobblestoning, strictures |
| Histology | Crypt abscesses, crypt distortion, goblet cell depletion | Non-caseating granulomas (in a minority), transmural lymphoid aggregates |
| Operative findings | Normal serosa unless acute | Thickened bowel, fat wrapping ("creeping fat"), fistulae |
| Smoking | Protective | Harmful; worsens course |
| Effect of surgery | Proctocolectomy is curative for the bowel disease | Not curative; recurrence at the anastomosis is common |

About 10% of colitis cannot be classified at first and is called IBD unclassified. Extraintestinal manifestations occur in both: those related to disease activity (peripheral arthritis, erythema nodosum, episcleritis, aphthous ulcers) and those independent of activity (ankylosing spondylitis, uveitis, primary sclerosing cholangitis, which is strongly associated with UC). Pyoderma gangrenosum may follow either pattern.`,
        },
        {
          title: `Extent and severity`,
          content: `The Montreal classification describes UC extent as E1 (proctitis), E2 (left-sided, distal to the splenic flexure) and E3 (extensive, proximal to the splenic flexure). Extent matters because the cancer risk and the choice of topical or systemic therapy depend on it.

Severity of an acute attack is assessed with the **Truelove and Witts criteria**. Acute severe UC is defined as six or more bloody stools a day plus at least one of the following:

| Marker | Threshold for acute severe colitis |
|---|---|
| Pulse | More than 90 beats per minute |
| Temperature | More than 37.8 °C |
| Haemoglobin | Less than 10.5 g/dL |
| ESR | More than 30 mm/h (CRP more than 30 mg/L is often used instead) |

Acute severe UC is a medical and surgical emergency. Before corticosteroids a substantial proportion of patients with a severe attack died (figures of a quarter or more are quoted); with modern management mortality is low, but roughly a quarter to a third of patients still need colectomy during the admission.`,
        },
        {
          title: `Excluding infection first`,
          content: `Before any diagnosis of IBD is accepted, and before every flare is treated with immunosuppression, infection must be excluded. In our setting the essential steps are:

- Fresh, warm stool for microscopy (Entamoeba histolytica trophozoites), culture (Shigella, Salmonella, Campylobacter) and Clostridioides difficile toxin
- Serology for amoebiasis where available
- HIV testing, and in people living with HIV, biopsy for cytomegalovirus inclusions
- Chest radiograph and, if the terminal ileum or caecum is involved, tissue for acid-fast bacilli, culture and GeneXpert to exclude tuberculosis
- Stool and rectal snip for schistosome ova in endemic areas

Biopsies taken at flexible sigmoidoscopy, even in a district hospital, and sent with a clear clinical history, are more valuable than repeated courses of empirical antibiotics.`,
        },
      ],
    },
    {
      title: `Medical and Surgical Management of Colitis`,
      content: `Medical treatment of IBD belongs to gastroenterology, but the surgeon must understand it because its success or failure determines whether and when an operation is needed. Joint care by a physician and a surgeon from the day of admission is the standard for acute severe colitis.`,
      subsections: [
        {
          title: `Outline of medical therapy`,
          content: `- **Aminosalicylates** (mesalazine orally and rectally) induce and maintain remission in mild to moderate UC; they are of little value in Crohn disease.
- **Corticosteroids** induce remission but must never be used for maintenance. In acute severe colitis the usual regimen is intravenous hydrocortisone 100 mg four times daily or methylprednisolone 60 mg once daily.
- **Thiopurines** (azathioprine, mercaptopurine) and **methotrexate** maintain remission; thiopurine methyltransferase activity should be checked where possible, and methotrexate is contraindicated in pregnancy.
- **Biological agents** (anti-TNF drugs such as infliximab and adalimumab; vedolizumab; ustekinumab) and small molecules (tofacitinib and other JAK inhibitors) treat moderate to severe disease. Screening for latent tuberculosis and hepatitis B is mandatory before starting them, which is especially important in Nigeria.
- **Supportive care**: correction of anaemia, electrolytes and nutrition; venous thromboembolism prophylaxis with low-molecular-weight heparin even in the presence of rectal bleeding, because IBD flares are strongly prothrombotic; avoidance of opioids, antidiarrhoeals, anticholinergics and NSAIDs, which may precipitate toxic megacolon.`,
        },
        {
          title: `Acute severe colitis and toxic megacolon`,
          content: `Patients with acute severe UC are admitted and managed with a defined timetable:

1. On admission: stool tests to exclude infection, plain abdominal radiograph, flexible sigmoidoscopy with biopsy (for CMV and to confirm the diagnosis), intravenous steroids, fluids, potassium and magnesium replacement, LMWH and a stool chart.
2. Daily: pulse, temperature, stool frequency, abdominal examination, CRP and albumin, with a plain radiograph if the abdomen becomes distended or tender.
3. On about the third day: assess response. The Oxford criteria predict that a patient still passing more than eight stools a day, or three to eight stools with a CRP above 45 mg/L, has a high chance of needing colectomy.
4. Non-responders are offered rescue therapy with infliximab (5 mg/kg intravenously) or ciclosporin, with the surgeon involved in the decision and the patient counselled about colectomy.
5. If there is no clear response within about 4–7 days of rescue therapy, or at any time if the patient deteriorates, colectomy is performed. Delay increases mortality.

**Toxic megacolon** is total or segmental non-obstructive colonic dilatation (transverse colon more than 6 cm on a supine radiograph) with systemic toxicity. It can occur in UC, Crohn colitis, infective colitis (including C. difficile and amoebic colitis) and ischaemia. Intensive medical therapy is given for no more than 24–72 hours; perforation, haemorrhage, worsening toxicity or progressive dilatation demand immediate surgery. Perforation in a patient on high-dose steroids may produce few abdominal signs, so vigilance and serial imaging are needed.

The emergency operation is a **subtotal colectomy with end ileostomy**, leaving the rectum either as a closed stump, as a mucous fistula or with the stump closed and its end placed in the subcutaneous fat of the wound, to reduce pelvic sepsis if the stump breaks down. The rectum is not removed in the emergency because pelvic dissection in a sick patient risks bleeding and nerve injury and is unnecessary to control the disease.`,
        },
        {
          title: `Elective surgery for ulcerative colitis`,
          content: `Indications for elective surgery in UC include chronic disease refractory to or dependent on medical therapy (including intolerable drug side effects and growth failure in children), dysplasia or cancer, and stricture. The options are:

- **Restorative proctocolectomy with ileal pouch–anal anastomosis**, usually staged (subtotal colectomy first, then proctectomy and pouch with a loop ileostomy, then closure). A J-pouch is constructed from the terminal ileum and stapled or hand-sewn to the anal canal. Most patients achieve about five to seven bowel actions in 24 hours (often one at night) with good continence. Complications include anastomotic leak and pelvic sepsis, pouchitis (treated with antibiotics such as ciprofloxacin or metronidazole), cuffitis, pouch failure, reduced female fecundity and sexual or urinary dysfunction.
- **Total proctocolectomy with permanent end ileostomy**, for older patients, poor sphincter function or patient choice.
- **Colectomy with ileorectal anastomosis**, used occasionally when the rectum is relatively spared, accepting the need for rectal surveillance.

Patients with extensive colitis have an increased risk of colorectal cancer that rises with duration, extent and severity of inflammation, and is especially high with primary sclerosing cholangitis. Surveillance colonoscopy, preferably with chromoendoscopy and targeted biopsies, starts about 8 years after symptom onset (but annually from the time of diagnosis in patients with primary sclerosing cholangitis), with the interval of 1, 3 or 5 years set by risk. Proctitis alone does not need surveillance. Dysplasia that is visible and completely resectable endoscopically can be managed by endoscopic resection and close follow-up; invisible (random biopsy) dysplasia, multifocal dysplasia and unresectable lesions are indications to discuss colectomy.`,
        },
        {
          title: `Surgery for Crohn colitis`,
          content: `Surgery in Crohn disease treats complications rather than cures the disease, and the guiding principle is **bowel conservation**. Indications are failure of medical therapy, stricture with obstruction, fistula, abscess, bleeding, dysplasia or cancer, and growth failure in children. Intra-abdominal abscesses should be drained percutaneously first, nutrition optimised (exclusive enteral nutrition is effective in children and useful preoperatively in adults) and steroids reduced where possible, because operating on a malnourished, septic, steroid-treated patient carries a high leak rate.

Options include segmental colectomy for limited disease, subtotal colectomy with ileorectal anastomosis when the rectum is spared, proctocolectomy with end ileostomy for pancolitis with rectal and perianal involvement, and strictureplasty for short small bowel strictures. Ileal pouch–anal anastomosis is generally avoided in Crohn disease because of high pouch failure rates. Stopping smoking is the most important modifiable factor for reducing postoperative recurrence, and high-risk patients are usually given postoperative medical prophylaxis with an ileocolonoscopy at about 6 months to detect early anastomotic recurrence.`,
        },
      ],
    },
    {
      title: `Infective and Tropical Colitides`,
      content: `Infection is the commonest cause of acute colitis in Nigeria, and several infections produce chronic or surgical disease that closely imitates IBD or cancer. The surgeon meets them as dysentery with complications, as an ileocaecal or colonic mass, as perforation or as toxic dilatation.`,
      subsections: [
        {
          title: `Amoebic colitis`,
          content: `Entamoeba histolytica is acquired by faecal–oral transmission of cysts and is endemic in Nigeria. Trophozoites invade the colonic mucosa, producing discrete undermined "flask-shaped" ulcers with normal intervening mucosa, most often in the caecum and rectosigmoid. Clinical forms include:

- **Amoebic dysentery**: gradual onset of bloody diarrhoea with mucus and abdominal pain, often without high fever
- **Fulminant necrotising amoebic colitis**: severe toxicity, distension and perforation, sometimes multiple; mortality is high
- **Amoeboma**: a mass of granulation tissue, usually caecal, that mimics carcinoma and regresses with treatment
- **Amoebic stricture**, and spread to the liver (amoebic liver abscess)

Diagnosis is by stool microscopy for haematophagous trophozoites, stool antigen tests or PCR where available, serology, and biopsy from the edge of an ulcer. Treatment is with a tissue amoebicide, metronidazole 750 mg orally three times daily for 7–10 days (or tinidazole), followed by a luminal agent such as diloxanide furoate 500 mg three times daily for 10 days or paromomycin, to eradicate cysts. Fulminant colitis with perforation requires resection of the affected colon with exteriorisation (stomas); primary anastomosis in friable amoebic colon is unsafe. **Steroids given to an undiagnosed amoebic colitis can be fatal**, which is why amoebiasis must be excluded before treating presumed IBD.`,
        },
        {
          title: `Intestinal tuberculosis`,
          content: `Abdominal tuberculosis is common in Nigeria, particularly in people living with HIV. The ileocaecal region is the commonest site because of its abundant lymphoid tissue and relative stasis. Ulcerative, hypertrophic and ulcerohypertrophic forms produce transverse ulcers, strictures, a contracted pulled-up caecum and a right iliac fossa mass. Patients present with chronic pain, weight loss, fever, night sweats, subacute obstruction or a mass.

Intestinal tuberculosis is the great mimic of Crohn disease, and the distinction is critical because anti-TNF therapy given to a patient with tuberculosis may be disastrous. Features favouring tuberculosis include transverse rather than longitudinal ulcers, a patulous ileocaecal valve, caseating or large confluent granulomas, positive acid-fast bacilli, culture or GeneXpert on biopsy, necrotic mesenteric lymph nodes on CT, ascites and evidence of pulmonary tuberculosis. When doubt persists, a therapeutic trial of antituberculous treatment with careful endoscopic reassessment is accepted practice in endemic areas. Surgery is reserved for obstruction not responding to treatment, perforation, bleeding and diagnostic uncertainty; limited ileocaecal resection or strictureplasty is preferred.`,
        },
        {
          title: `Clostridioides difficile and other infections`,
          content: `**Clostridioides difficile infection** follows antibiotic exposure (especially clindamycin, cephalosporins, fluoroquinolones and co-amoxiclav), hospital admission, older age and proton pump inhibitor use. It ranges from mild diarrhoea to pseudomembranous colitis, toxic megacolon and perforation. Diagnosis is by stool testing for toxin or toxin genes. Treatment:

- Stop the inciting antibiotic where possible and isolate the patient (alcohol hand gel does not kill spores; wash with soap and water).
- Oral vancomycin 125 mg four times daily for 10 days, or oral fidaxomicin 200 mg twice daily for 10 days, are recommended by current IDSA and European guidelines; the 2021 IDSA/SHEA focused update prefers fidaxomicin where it is available. Oral metronidazole 400–500 mg three times daily is now regarded as second line, acceptable only for non-severe disease when neither vancomycin nor fidaxomicin is available, but it remains widely used in our setting for that reason. Severe disease is usually defined by a white cell count of 15 × 10^9/L or more or a serum creatinine above 1.5 mg/dL (about 133 µmol/L), and metronidazole should not be relied on in severe disease.
- Fulminant disease (hypotension, shock, ileus or megacolon) is treated with oral or nasogastric vancomycin 500 mg four times daily plus intravenous metronidazole 500 mg every 8 hours (with rectal vancomycin if there is ileus), and early surgical review. Subtotal colectomy with end ileostomy is the standard operation; a loop ileostomy with colonic lavage is an alternative in specialist hands. Rising lactate and white cell count signal the need for surgery.

**Schistosoma mansoni** causes colonic granulomatous inflammation and inflammatory polyps in endemic parts of Nigeria, with bloody diarrhoea and anaemia; praziquantel 40 mg/kg orally as a single dose (or divided into two doses on the same day) treats the infection, although established fibrosis and polyps may persist. **Shigella, Campylobacter and non-typhoidal Salmonella** cause acute infective colitis that is self-limiting or responds to antibiotics. **Cytomegalovirus colitis** in advanced HIV or in steroid-refractory IBD causes deep ulcers, bleeding and perforation and is treated with ganciclovir.`,
        },
      ],
    },
    {
      title: `Ischaemic, Radiation and Other Colitides`,
      content: `Several non-infective, non-IBD processes injure the colon and present to the surgeon with bleeding, pain or stricture. Their recognition depends on context: the elderly vasculopath, the woman treated for cervical cancer, the patient straining for years.`,
      subsections: [
        {
          title: `Ischaemic colitis`,
          content: `Colonic ischaemia is the commonest form of intestinal ischaemia. Most cases are non-occlusive, caused by a temporary fall in flow in elderly patients with atherosclerosis, heart failure, arrhythmia, dehydration, sepsis or vasoconstrictor drugs. It also follows aortic surgery when the inferior mesenteric artery is ligated without adequate collaterals, and it occurs in younger people with vasculitis, sickle cell disease, cocaine use and long-distance running. The watershed areas at the splenic flexure and rectosigmoid are most often affected; the rectum, with its dual blood supply, is usually spared.

The typical presentation is sudden crampy left-sided abdominal pain followed within 24 hours by the passage of bright or dark blood mixed with stool. Most cases are mild and transient, involving only the mucosa. CT shows segmental wall thickening; colonoscopy (with gentle insufflation, within 48 hours) shows oedema, petechial haemorrhage and segmental ulceration, and histology confirms the diagnosis.

| Severity | Features | Management |
|---|---|---|
| Reversible mucosal ischaemia | Mild pain and bleeding, stable | Fluids, bowel rest, correct the cause, consider antibiotics |
| Transmural ischaemia with stricture | Later obstructive symptoms | Resection if symptomatic |
| Gangrene | Peritonitis, sepsis, gas in the wall or portal vein | Emergency resection of all non-viable bowel, usually with stoma |
| Fulminant universal colitis | Rare, toxic | Subtotal colectomy with ileostomy |

Right-sided colonic ischaemia, isolated or with small bowel involvement, has a worse prognosis because it may signify superior mesenteric artery disease and should prompt CT angiography. After aortic surgery, bloody diarrhoea in the first days demands urgent flexible sigmoidoscopy.`,
        },
        {
          title: `Radiation proctitis`,
          content: `Pelvic radiotherapy for cervical, prostatic and rectal cancer injures the rectum. Cervical cancer is one of the commonest cancers in Nigerian women, so radiation proctitis is a frequent cause of rectal bleeding in our gynaecological oncology population. Acute proctitis during treatment (diarrhoea, tenesmus) is usually self-limiting. Chronic radiation proctopathy appears months to years later from obliterative endarteritis and ischaemia, with telangiectasia, friable mucosa, bleeding, ulceration, stricture and rectovaginal fistula.

Management is stepwise: correction of anaemia; sucralfate or short-chain fatty acid enemas; endoscopic argon plasma coagulation or topical application of 4% formalin to the telangiectatic mucosa for bleeding; hyperbaric oxygen where available; and, for refractory bleeding, stricture or fistula, a defunctioning colostomy or resection. Biopsy of irradiated anterior rectal wall should be minimised because it may cause a fistula, but recurrent cancer must always be considered.`,
        },
        {
          title: `Solitary rectal ulcer and other conditions`,
          content: `**Solitary rectal ulcer syndrome** affects young adults with a history of chronic straining, incomplete evacuation, mucus and bleeding. Despite the name, lesions may be multiple or polypoid, usually on the anterior rectal wall 5–10 cm from the verge, and are associated with internal intussusception or rectal prolapse. Histology shows fibromuscular obliteration of the lamina propria, which distinguishes it from cancer and IBD. Treatment is conservative: bowel education, fibre, avoidance of straining and biofeedback; surgery (rectopexy) is reserved for associated prolapse.

**Microscopic colitis** (collagenous and lymphocytic) causes chronic watery diarrhoea in older people with a normal-looking colon; random biopsies make the diagnosis, and budesonide is effective. **Diversion colitis** occurs in defunctioned bowel and resolves when continuity is restored. **Neutropenic enterocolitis (typhlitis)** affects the caecum of neutropenic patients on chemotherapy and is managed conservatively unless perforation occurs. **Endometriosis** of the rectosigmoid causes cyclical pain and bleeding and may mimic cancer at endoscopy.`,
        },
      ],
    },
    {
      title: `Lower Gastrointestinal Bleeding of Colonic Origin`,
      content: `Acute lower GI bleeding has traditionally been defined as bleeding from a source distal to the ligament of Treitz; many authorities now call small bowel bleeding "mid-GI" bleeding and reserve the term lower GI bleeding for the colon and anorectum, where most cases arise. It is commoner in the elderly and usually stops spontaneously, but a minority bleed massively. The principal benign colonic causes are diverticular bleeding, angiodysplasia, ischaemic colitis, colitis of any cause, post-polypectomy bleeding, radiation proctitis and haemorrhoids; colorectal cancer must always be considered. A brisk upper GI bleed can present with bright red rectal blood, and must be excluded in the unstable patient.`,
      subsections: [
        {
          title: `Diverticular bleeding and angiodysplasia`,
          content: `**Diverticular bleeding** results from rupture of a vasa recta stretched over the dome or neck of a diverticulum. It is classically sudden, painless and large-volume, with maroon or bright red blood. Although most diverticula are left-sided, right-sided diverticula are thought to bleed disproportionately often. Around three-quarters of diverticular bleeds stop spontaneously, but recurrence is common. Endoscopic treatment (clips, adrenaline injection, band ligation) is possible when the stigmata are seen.

**Angiodysplasia** consists of dilated, tortuous submucosal vessels, typically in the caecum and ascending colon of patients over 60 years. It causes chronic occult bleeding and iron-deficiency anaemia more often than acute haemorrhage. It is associated with chronic kidney disease, von Willebrand disease and aortic stenosis (**Heyde syndrome**, in which acquired von Willebrand deficiency from shear stress across the valve promotes bleeding, and which may improve after valve replacement). Colonoscopy shows flat, cherry-red, fern-like lesions; treatment is argon plasma coagulation, with angiographic embolisation or right hemicolectomy for refractory bleeding, and octreotide or thalidomide in selected patients with recurrent bleeding from multiple lesions.`,
        },
        {
          title: `A stepwise approach to the bleeding patient`,
          content: `The BSG 2019 guideline structures management around haemodynamic stability, assessed with the shock index (heart rate divided by systolic blood pressure; more than 1 indicates instability):

1. Resuscitate: two large-bore cannulae, crystalloid, blood tested for group and crossmatch, full blood count, clotting and urea. Transfuse with a restrictive threshold (haemoglobin below 7 g/dL, or below 8 g/dL with cardiovascular disease). Review anticoagulants and antiplatelet agents.
2. Stable minor bleeding (for example an Oakland score of 8 or less): discharge for urgent outpatient investigation.
3. Stable major bleeding: admit and perform colonoscopy on the next available list after bowel preparation.
4. Unstable, or shock index above 1 after resuscitation: CT angiography to localise bleeding, followed within an hour, where available, by catheter angiography and super-selective embolisation. An upper GI endoscopy is performed first if an upper source is suspected (high urea, history of dyspepsia or NSAIDs, liver disease).
5. Laparotomy is reserved for patients in whom bleeding continues and radiological or endoscopic control has failed or is not available.

At laparotomy, intraoperative colonoscopy (or on-table enteroscopy) helps localise the source. A blind segmental colectomy has an unacceptable rebleeding rate; if the site cannot be found and the patient continues to bleed, subtotal colectomy with ileostomy or ileorectal anastomosis is the safer operation. In many Nigerian hospitals CT angiography and interventional radiology are not available out of hours, which makes early transfer of stable patients, careful colonoscopy and a planned approach to surgery even more important.`,
        },
      ],
    },
    {
      title: `Colonic Dysmotility and Pseudo-obstruction`,
      content: `Disorders of colonic motility present as acute or chronic dilatation. The key surgical distinction is between mechanical obstruction (cancer, volvulus, stricture), which is covered in the companion articles on intestinal obstruction and colonic volvulus, and pseudo-obstruction, in which there is no mechanical blockage.`,
      subsections: [
        {
          title: `Acute colonic pseudo-obstruction`,
          content: `Acute colonic pseudo-obstruction (Ogilvie syndrome) is massive dilatation of the colon, usually the caecum and right colon, without mechanical cause. It affects elderly or immobile patients after surgery (especially orthopaedic, cardiac and pelvic operations), caesarean section, trauma, sepsis, electrolyte disturbance (hypokalaemia, hypocalcaemia, hypomagnesaemia), hypothyroidism and drugs such as opioids, anticholinergics and calcium-channel blockers. The mechanism is thought to be imbalance of autonomic supply, with relative sympathetic excess.

The abdomen is distended and tympanic but often surprisingly soft; bowel sounds may be present. A plain radiograph shows colonic dilatation, and a CT or water-soluble contrast enema is essential to exclude mechanical obstruction before treatment. The risk of caecal perforation rises with caecal diameter (particularly beyond about 10–12 cm) and with the duration of distension.

Management proceeds stepwise:

1. Conservative treatment for 24–72 hours if the caecum is not critically distended and there is no peritonitis: nil by mouth, nasogastric tube if vomiting, rectal tube, correction of fluids and electrolytes, stopping offending drugs, mobilisation and position changes.
2. Intravenous neostigmine 2 mg given slowly over 3–5 minutes, with cardiac monitoring and atropine immediately available because of the risk of bradycardia; a randomised trial by Ponec and colleagues showed prompt decompression in most patients. Contraindications include mechanical obstruction, recent myocardial infarction, bradycardia and bronchospasm.
3. Colonoscopic decompression, with placement of a decompression tube, when neostigmine fails or is contraindicated.
4. Surgery (caecostomy, or resection with stoma if there is ischaemia or perforation) for peritonitis, perforation or failure of other measures.`,
        },
        {
          title: `Chronic megacolon and constipation`,
          content: `Chronic dilatation of the colon may be congenital (Hirschsprung disease, which may present late in adolescence or adulthood with lifelong constipation) or acquired. Acquired causes include chronic idiopathic megacolon, chronic laxative or opioid use, hypothyroidism, neurological disease (spinal injury, Parkinson disease, multiple sclerosis), Chagas disease in South America and chronic intestinal pseudo-obstruction. In Africa, a long redundant sigmoid (dolichosigmoid) predisposes to sigmoid volvulus, a common surgical emergency in Nigeria.

Evaluation includes thyroid function, calcium, a plain radiograph, colonic transit study, anorectal physiology and rectal biopsy for ganglion cells when Hirschsprung disease is possible. Most patients with slow-transit constipation are managed medically with fibre, osmotic laxatives and prokinetics. Surgery (for example subtotal colectomy with ileorectal anastomosis) is reserved for carefully selected patients with proven slow transit and normal evacuation after specialist assessment, because results are poor when an evacuation disorder or generalised dysmotility is present.`,
        },
      ],
    },
    {
      title: `Principles of Benign Colorectal Surgery`,
      content: `Operations for benign colorectal disease differ from cancer operations in that the mesentery can be divided close to the bowel, the extent of resection is defined by the disease rather than by lymphatic drainage, and the aim is to restore function with the least morbidity. They share the same principles of preparation, anastomosis and stoma care.`,
      subsections: [
        {
          title: `Preparation and the safe anastomosis`,
          content: `Preoperative preparation includes correction of anaemia, fluid and electrolyte deficits and malnutrition; review of steroid and immunosuppressant use; marking of potential stoma sites by a stoma nurse with the patient sitting and standing; venous thromboembolism prophylaxis; and antibiotic prophylaxis given within 60 minutes of incision. Many centres combine mechanical bowel preparation with oral antibiotics before elective left-sided resections. Enhanced recovery after surgery (ERAS) protocols, which emphasise counselling, avoidance of prolonged fasting, carbohydrate loading, goal-directed fluids, opioid-sparing analgesia, early feeding and early mobilisation, are applicable in Nigerian hospitals and reduce length of stay.

A safe anastomosis requires a good blood supply, no tension, healthy bowel ends, accurate technique (hand-sewn or stapled) and a patient whose physiology can support healing. Risk factors for leak include malnutrition (albumin under about 30 g/L), steroids, immunosuppression, contamination, shock, smoking, male sex and a low pelvic anastomosis. When several factors are present the surgeon should defunction the anastomosis or avoid it.

Anastomotic leak typically presents on the third to seventh postoperative day with tachycardia, fever, ileus, rising CRP, abdominal pain or a failure to progress. A CRP that continues to rise after the third day should prompt a CT scan. Management ranges from antibiotics and percutaneous drainage for a small contained leak to relaparotomy, washout and takedown with end stoma for generalised peritonitis.`,
        },
        {
          title: `Stomas in benign disease`,
          content: `| Stoma | Typical indication | Points of care |
|---|---|---|
| End colostomy | Hartmann procedure, irreversible distal disease | Usually left iliac fossa; formed stool; reversal is a major operation |
| Loop ileostomy | Defunctioning a pelvic or high-risk anastomosis | Spouted 2–3 cm; high output may cause dehydration and acute kidney injury |
| End ileostomy | Subtotal colectomy for colitis, proctocolectomy | Spout prevents skin excoriation from enzymatic effluent |
| Loop colostomy | Defunctioning distal sepsis, fistula, radiation injury | Bulky; prolapse and hernia are common |
| Caecostomy | Pseudo-obstruction in an unfit patient | Rarely used; tube or formal |

Stoma complications include ischaemia and necrosis, retraction, stenosis, prolapse, parastomal hernia, skin excoriation, high output and psychological distress. In Nigeria the cost and availability of appliances is a major practical problem and patients may resort to improvised bags; involvement of a stoma nurse, patient support groups and careful siting (away from skin folds, the umbilicus and scars, within the patient's view) improves outcomes. Religious and cultural concerns about prayer and cleanliness should be discussed openly before surgery.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `The principles above apply to all patients, but presentation, priorities and the threshold for intervention change in children, older people, pregnant women and people living with HIV, and in hospitals where CT, endoscopy and intensive care are scarce.`,
      subsections: [
        {
          title: `Children`,
          content: `The commonest cause of painless rectal bleeding in a child of 2–8 years is a **juvenile polyp**, usually a single rectosigmoid hamartoma that bleeds or prolapses through the anus as a cherry-red mass. It is removed by snare polypectomy and, if solitary, needs no surveillance. Other causes of rectal bleeding in children include anal fissure, infective colitis, intussusception, Meckel diverticulum, early-onset IBD and polyposis syndromes. Paediatric IBD is often extensive and growth failure is an indication for surgery. Hirschsprung disease, the main cause of mechanical-looking functional obstruction in neonates, is covered in a separate article. Diverticulitis is very rare in children.`,
        },
        {
          title: `Older people`,
          content: `In the elderly, diverticular disease, angiodysplasia, ischaemic colitis, C. difficile infection, pseudo-obstruction and cancer predominate. Presentations are atypical: peritonitis may produce little tenderness, and confusion or falls may be the only sign of sepsis. Frailty, anticoagulants and comorbidity shape every decision. A Hartmann procedure is often the safest emergency operation, but the high chance that the colostomy will be permanent must be discussed. Polypharmacy (opioids, anticholinergics, calcium-channel blockers) is an important, correctable contributor to pseudo-obstruction and constipation.`,
        },
        {
          title: `Pregnancy`,
          content: `IBD that is quiescent at conception usually remains so; active disease at conception predicts flares and adverse pregnancy outcomes, so women are advised to conceive during remission. Most maintenance drugs, including aminosalicylates, thiopurines and anti-TNF agents, are continued, while **methotrexate is contraindicated** (and must be stopped months before conception) because it is teratogenic. Flares are treated with corticosteroids. Flexible sigmoidoscopy without sedation is safe; MRI without gadolinium is preferred to CT. Acute severe colitis in pregnancy still requires colectomy if medical therapy fails, because uncontrolled colitis is more dangerous to the fetus than surgery. Diverticulitis is uncommon in pregnancy and is managed with antibiotics such as amoxicillin–clavulanate (avoiding fluoroquinolones). Acute colonic pseudo-obstruction after caesarean section is a recognised association.`,
        },
        {
          title: `People living with HIV`,
          content: `In people living with HIV, especially with low CD4 counts, the differential diagnosis of colitis widens to include cytomegalovirus, tuberculosis, cryptosporidiosis and other opportunistic infections, and Kaposi sarcoma and lymphoma may involve the colon. Biopsy is mandatory before steroids are given. Perforation from CMV colitis carries a high mortality. Antiretroviral therapy should be started or continued in coordination with the HIV team.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Where CT, colonoscopy and interventional radiology are limited or unaffordable, the surgeon must make the most of clinical assessment and simpler tools:

- Ultrasound by a trained operator can identify diverticular abscesses, thickened bowel and free fluid, and can guide percutaneous drainage.
- Rigid or flexible sigmoidoscopy with biopsy in the clinic or ward diagnoses most distal colitis, proctitis and rectosigmoid lesions.
- A fresh, warm stool examined promptly in the laboratory remains the cheapest and most valuable test for amoebic colitis.
- Water-soluble contrast enemas help to distinguish pseudo-obstruction from mechanical obstruction and to detect leaks.
- Empirical treatment of amoebiasis is reasonable in dysentery when microscopy is not available, but not as a substitute for investigation of chronic colitis.
- When in doubt in an emergency, choose the operation that controls sepsis most reliably (resection with stoma) rather than a primary anastomosis that relies on intensive care support the hospital cannot provide.
- Early referral of complex cases (polyposis syndromes, IBD needing biologics or pouch surgery, refractory bleeding) to tertiary centres, with a clear summary and histology, prevents repeated non-diagnostic operations.

Financial barriers matter. Many patients pay out of pocket, so investigations should be chosen for their impact on management, and the family should be counselled early about the likely cost of surgery, stoma appliances and long-term drugs.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Colonic diverticula of the sigmoid type are false, acquired pulsion diverticula that form where the vasa recta penetrate the circular muscle; they spare the rectum because the taeniae form a complete longitudinal coat there.`,
    `CT with intravenous contrast is the investigation of choice in suspected acute diverticulitis; colonoscopy is deferred for about 6–8 weeks.`,
    `The modified Hinchey classification grades diverticulitis from mild clinical disease (0) and phlegmon (Ia) through pericolic abscess (Ib), distant abscess (II), purulent peritonitis (III) to faecal peritonitis (IV).`,
    `Antibiotics can be used selectively in immunocompetent patients with uncomplicated diverticulitis; large abscesses are drained percutaneously; faecal peritonitis or septic shock is treated with resection, usually by the Hartmann procedure.`,
    `Elective sigmoid resection is individualised rather than automatic after two attacks, and the distal margin must be on the upper rectum.`,
    `Most colorectal cancers arise through the adenoma–carcinoma sequence or the serrated pathway; advanced adenomas are 10 mm or more, villous or high-grade, and endoscopic removal prevents cancer.`,
    `A malignant pedunculated polyp with favourable histology (well differentiated, no lymphovascular invasion, clear margin over 1 mm, Haggitt level 1–3) is treated by polypectomy alone.`,
    `Classical FAP leads to cancer in virtually all untreated patients; prophylactic colectomy is followed by lifelong upper GI surveillance because duodenal cancer and desmoids are the main later causes of death.`,
    `UC is continuous, mucosal and always involves the rectum; Crohn disease is transmural with skip lesions and perianal disease; proctocolectomy cures the bowel disease in UC but not in Crohn disease.`,
    `Acute severe UC (Truelove and Witts) is managed jointly by physician and surgeon with intravenous steroids, LMWH, assessment on about the third day, rescue therapy and timely subtotal colectomy with end ileostomy.`,
    `In Nigeria, amoebic colitis, intestinal tuberculosis, schistosomiasis and CMV colitis must be excluded before IBD is diagnosed or treated with immunosuppression.`,
    `Colonic ischaemia affects watershed areas (splenic flexure and rectosigmoid), is usually non-occlusive and transient, and needs surgery only for gangrene, perforation or stricture.`,
    `Unstable lower GI bleeding is localised by CT angiography and treated by embolisation where possible; blind segmental colectomy should be avoided.`,
    `Acute colonic pseudo-obstruction is treated by correcting the cause, then intravenous neostigmine with cardiac monitoring, then colonoscopic decompression, with surgery for perforation or ischaemia.`,
  ],

  examTips: [
    `Define your terms precisely: diverticulosis, diverticular disease and diverticulitis are three different things, and examiners notice when they are used interchangeably.`,
    `When asked about management of diverticulitis, structure the answer by modified Hinchey stage and always mention the patient's physiology, immune status and the exclusion of cancer by colonoscopy after recovery.`,
    `In a UC versus Crohn comparison question, a well-organised table (distribution, depth, symptoms, perianal disease, endoscopy, histology, response to surgery) earns more marks than a paragraph.`,
    `For acute severe colitis, quote the Truelove and Witts criteria and give a timeline (admission, the third day assessment, rescue therapy, colectomy) rather than a list of drugs.`,
    `In West African examinations, always add the local mimics (amoebic colitis, ileocaecal tuberculosis, schistosomiasis) to differential diagnoses of colitis and right iliac fossa masses.`,
    `Know the emergency operation for colitis exactly: subtotal colectomy with end ileostomy and preservation of the rectal stump; never proctocolectomy in the emergency.`,
    `For polyposis syndromes, give the gene, the inheritance, the extracolonic features and the choice between IRA and IPAA with its rationale.`,
  ],

  clinicalPearls: [
    `Gas in the bladder of a man who has never been catheterised is a colovesical fistula until proven otherwise; colonoscopy is still needed to exclude a colonic cancer as the cause.`,
    `Large painless rectal bleeding in an elderly patient with known left-sided diverticula often comes from the right colon, either from right-sided diverticula or angiodysplasia.`,
    `A patient with acute severe colitis on high-dose steroids can perforate with a soft abdomen; rising pulse, fever and a falling albumin matter more than tenderness.`,
    `Never give steroids to a patient with dysentery until amoebiasis has been excluded; the consequence may be fulminant necrotising colitis.`,
    `Low-molecular-weight heparin should be given to patients admitted with acute colitis even though they are passing blood; the risk of thrombosis is much greater than the risk of worsening bleeding.`,
    `An amoeboma of the caecum regresses with metronidazole; a caecal mass in a patient with dysentery deserves a trial of treatment and repeat assessment before a right hemicolectomy for presumed cancer.`,
    `Elderly patients with aortic stenosis and recurrent iron-deficiency anaemia should be examined for angiodysplasia (Heyde syndrome).`,
    `Before giving neostigmine for pseudo-obstruction, exclude mechanical obstruction with CT or a water-soluble contrast enema and have atropine drawn up at the bedside.`,
  ],

  commonMistakes: [
    `Accepting a diagnosis of diverticular stricture or "colitis" without biopsy and failing to exclude colorectal cancer.`,
    `Performing colonoscopy or barium enema during acute diverticulitis or acute severe colitis, risking perforation.`,
    `Treating chronic bloody diarrhoea with repeated courses of antibiotics for months instead of taking biopsies, or starting steroids for presumed IBD without excluding amoebiasis, tuberculosis and CMV.`,
    `Delaying colectomy in acute severe colitis that is not responding to medical therapy, so that the patient comes to surgery malnourished, septic or perforated.`,
    `Attempting proctectomy or primary pouch formation as an emergency operation for fulminant colitis.`,
    `Leaving the distal sigmoid behind at elective resection for diverticular disease, which increases recurrence.`,
    `Performing a blind segmental colectomy for unlocalised lower GI bleeding, which has a high rebleeding rate.`,
    `Sending a large benign-looking polyp straight for colectomy instead of referring it to an expert endoscopist for EMR.`,
    `Forgetting upper GI surveillance after colectomy for FAP.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the small and large intestines and on the rectum.`,
    `Steele SR, Hull TL, Hyman N, Maykel JA, Read TE, Whitlow CB, editors. The ASCRS Textbook of Colon and Rectal Surgery. 4th ed. Cham: Springer; 2022.`,
    `Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the treatment of left-sided colonic diverticulitis. Dis Colon Rectum. 2020;63(6):728–747.`,
    `Hinchey EJ, Schaal PG, Richards GK. Treatment of perforated diverticular disease of the colon. Adv Surg. 1978;12:85–109.`,
    `Chabok A, Påhlman L, Hjern F, Haapaniemi S, Smedh K; AVOD Study Group. Randomized clinical trial of antibiotics in acute uncomplicated diverticulitis. Br J Surg. 2012;99(4):532–539.`,
    `Daniels L, Ünlü Ç, de Korte N, et al. Randomized clinical trial of observational versus antibiotic treatment for a first episode of CT-proven uncomplicated acute diverticulitis. Br J Surg. 2017;104(1):52–61.`,
    `Fearon ER, Vogelstein B. A genetic model for colorectal tumorigenesis. Cell. 1990;61(5):759–767.`,
    `Haggitt RC, Glotzbach RE, Soffer EE, Wruble LD. Prognostic factors in colorectal carcinomas arising in adenomas: implications for lesions removed by endoscopic polypectomy. Gastroenterology. 1985;89(2):328–336.`,
    `Rutter MD, East J, Rees CJ, et al. British Society of Gastroenterology/Association of Coloproctology of Great Britain and Ireland/Public Health England post-polypectomy and post-colorectal cancer resection surveillance guidelines. Gut. 2020;69(2):201–223.`,
    `Lamb CA, Kennedy NA, Raine T, et al. British Society of Gastroenterology consensus guidelines on the management of inflammatory bowel disease in adults. Gut. 2019;68(Suppl 3):s1–s106.`,
    `Truelove SC, Witts LJ. Cortisone in ulcerative colitis: final report on a therapeutic trial. Br Med J. 1955;2(4947):1041–1048.`,
    `Travis SP, Farrant JM, Ricketts C, et al. Predicting outcome in severe ulcerative colitis. Gut. 1996;38(6):905–910.`,
    `Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776–789.`,
    `Ponec RJ, Saunders MD, Kimmey MB. Neostigmine for the treatment of acute colonic pseudo-obstruction. N Engl J Med. 1999;341(3):137–141.`,
    `McDonald LC, Gerding DN, Johnson S, et al. Clinical practice guidelines for Clostridium difficile infection in adults and children: 2017 update by the Infectious Diseases Society of America (IDSA) and Society for Healthcare Epidemiology of America (SHEA). Clin Infect Dis. 2018;66(7):e1–e48.`,
    `Stanley SL Jr. Amoebiasis. Lancet. 2003;361(9362):1025–1034.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man presents with 4 days of left iliac fossa pain and fever of 38.6 °C. He is haemodynamically stable with localised left iliac fossa tenderness and no generalised peritonitis. Contrast CT shows sigmoid diverticulitis with a 6 cm pericolic abscess and no free gas. What is the most appropriate management?`,
      options: [
        `Oral amoxicillin–clavulanate and outpatient review`,
        `Emergency Hartmann procedure`,
        `Intravenous antibiotics and percutaneous image-guided drainage of the abscess`,
        `Laparoscopic peritoneal lavage and drainage`,
        `Urgent colonoscopy to exclude carcinoma`,
      ],
      correctAnswer: 2,
      explanation: `This is a large mesocolic abscess (modified Hinchey Ib to II) in a stable patient. Abscesses larger than about 3–4 cm respond poorly to antibiotics alone, so percutaneous CT or ultrasound-guided drainage with intravenous antibiotics is the standard and often avoids emergency surgery. Outpatient oral antibiotics are for uncomplicated disease. A Hartmann procedure is reserved for generalised peritonitis or failed drainage. Lavage is a Hinchey III option, and colonoscopy during acute diverticulitis risks perforation; it is deferred for about 6–8 weeks.`,
    },
    {
      id: 'q2',
      question: `A 48-year-old healthy woman has 2 days of mild left iliac fossa pain. She is afebrile, tolerating oral fluids, with mild localised tenderness. CRP is 38 mg/L. CT confirms uncomplicated sigmoid diverticulitis with no abscess or extraluminal gas. She lives near the hospital and can return easily. Which approach is best supported by current evidence?`,
      options: [
        `Outpatient care with oral fluids, paracetamol and review, giving antibiotics only if she develops systemic features or fails to improve`,
        `Admission for intravenous ceftriaxone and metronidazole for 7 days`,
        `Admission, nil by mouth and nasogastric decompression`,
        `Elective laparoscopic sigmoid colectomy after this first attack`,
        `Long-term mesalazine to prevent recurrence`,
      ],
      correctAnswer: 0,
      explanation: `The AVOD and DIABOLO trials showed that antibiotics do not speed recovery or prevent complications in immunocompetent patients with CT-proven uncomplicated diverticulitis, and the ASCRS 2020 guideline supports selective antibiotic use with outpatient care in such patients. Admission for intravenous antibiotics or bowel rest with a nasogastric tube is unnecessary for a well patient who tolerates fluids. Elective resection is not indicated after a single uncomplicated attack, and mesalazine has not been shown to prevent recurrence in trials.`,
    },
    {
      id: 'q3',
      question: `A 72-year-old diabetic man is brought in with 24 hours of generalised abdominal pain. He is confused, pulse 128/min, BP 80/50 mmHg despite 2 L of crystalloid, with a rigid abdomen. Laparotomy after resuscitation reveals a perforated sigmoid diverticulum with gross faecal contamination of the peritoneal cavity. What is the most appropriate operation?`,
      options: [
        `Peritoneal lavage and drainage without resection`,
        `Closure of the perforation with an omental patch`,
        `Sigmoid resection with primary anastomosis and no stoma`,
        `Transverse loop colostomy and drainage`,
        `Sigmoid resection with end colostomy and closure of the rectal stump`,
      ],
      correctAnswer: 4,
      explanation: `This is Hinchey IV faecal peritonitis in a patient in septic shock. The Hartmann procedure (resection, end colostomy, closed rectal stump) removes the septic source quickly and avoids an anastomosis that would be likely to leak. Lavage without resection is only considered for selected Hinchey III disease and fails in faecal peritonitis. Simple closure or proximal diversion leaves the perforated segment behind and has a higher mortality. Primary anastomosis without a stoma is unsafe in a shocked, contaminated patient.`,
    },
    {
      id: 'q4',
      question: `A 66-year-old man has had three urinary tract infections with mixed coliform organisms in 6 months, and now reports passing air in his urine. He had an episode of left iliac fossa pain treated with antibiotics last year. He has never been catheterised. Which investigation is most useful as the first step to confirm the diagnosis and its cause?`,
      options: [
        `Cystoscopy`,
        `CT of the abdomen and pelvis with contrast`,
        `Barium enema`,
        `Intravenous urography`,
        `Transabdominal ultrasound of the bladder`,
      ],
      correctAnswer: 1,
      explanation: `The history suggests a colovesical fistula from diverticular disease. CT is the most sensitive single test: gas in a bladder that has not been catheterised, focal bladder wall thickening adjacent to thickened sigmoid and the diverticular disease itself are seen, and other causes such as carcinoma can be assessed. Cystoscopy usually shows only non-specific oedema. A barium enema rarely shows the track and is avoided when inflammation is active. Intravenous urography and ultrasound have poor sensitivity for fistulae. Colonoscopy is still required before surgery.`,
    },
    {
      id: 'q5',
      question: `A 2 cm pedunculated sigmoid polyp is removed en bloc at colonoscopy in a 58-year-old man. Histology shows a well-differentiated adenocarcinoma invading the head of the polyp (Haggitt level 2), no lymphovascular invasion, no high-grade budding and a clear resection margin of 3 mm. CT shows no metastases. What is the most appropriate next step?`,
      options: [
        `Laparoscopic sigmoid colectomy with lymphadenectomy`,
        `Adjuvant chemotherapy for 6 months`,
        `Pelvic radiotherapy`,
        `Endoscopic surveillance with a check of the polypectomy site and no further resection`,
        `Repeat colonoscopy in 10 years`,
      ],
      correctAnswer: 3,
      explanation: `This malignant pedunculated polyp has only favourable features: well differentiated, no lymphovascular invasion, Haggitt level 2 and a margin over 1 mm. The risk of nodal metastasis is very low, lower than the risk of a colectomy, so polypectomy is curative and endoscopic follow-up of the site is appropriate. Colectomy would be indicated for unfavourable features such as a margin of 1 mm or less, poor differentiation or lymphovascular invasion. Chemotherapy and radiotherapy have no role, and a 10-year interval is far too long after a malignant polyp.`,
    },
    {
      id: 'q6',
      question: `A 61-year-old woman undergoing colonoscopy for iron-deficiency anaemia is found to have a 3 cm flat, laterally spreading lesion in the ascending colon. Biopsies show tubulovillous adenoma with low-grade dysplasia. There is no depression, ulceration or other feature of deep invasion. What is the best management?`,
      options: [
        `Referral to an expert endoscopist for endoscopic mucosal resection, with a site check afterwards`,
        `Laparoscopic right hemicolectomy`,
        `Repeat colonoscopy in 3 years`,
        `Argon plasma coagulation of the lesion`,
        `Multiple biopsies to remove the lesion piece by piece`,
      ],
      correctAnswer: 0,
      explanation: `Large non-pedunculated benign-looking adenomas can usually be removed endoscopically by EMR in expert hands, avoiding a colectomy and its morbidity; a site check at about 2–6 months detects residual adenoma after piecemeal removal. Surgery is reserved for lesions that cannot be removed endoscopically or show features of deep submucosal invasion. Simply surveying leaves a premalignant lesion in place. Argon plasma coagulation alone does not provide histology, and repeated biopsies cause scarring that makes later EMR difficult.`,
    },
    {
      id: 'q7',
      question: `A 17-year-old girl whose father died of colorectal cancer at 38 years undergoes colonoscopy. There are several hundred adenomas throughout the colon and more than 50 adenomas in the rectum, several larger than 1 cm. Genetic testing confirms a pathogenic APC variant. What is the most appropriate operation?`,
      options: [
        `Annual colonoscopic polypectomy of all polyps larger than 5 mm`,
        `Total colectomy with ileorectal anastomosis`,
        `Restorative proctocolectomy with ileal pouch–anal anastomosis`,
        `Celecoxib chemoprevention without surgery`,
        `Right hemicolectomy and rectal surveillance`,
      ],
      correctAnswer: 2,
      explanation: `In classical FAP with dense rectal polyposis (more than about 20 rectal adenomas, or large rectal adenomas), the retained rectum after ileorectal anastomosis carries a high cancer risk, so restorative proctocolectomy with IPAA is preferred. Ileorectal anastomosis is suitable when the rectum is relatively spared and offers better function and fertility. Endoscopic clearance of hundreds of polyps is impossible, chemoprevention is only an adjunct, and segmental resection leaves most of the at-risk mucosa in place.`,
    },
    {
      id: 'q8',
      question: `A 34-year-old man had a total colectomy with ileorectal anastomosis for familial adenomatous polyposis 12 years ago and attends regular rectal surveillance. Apart from continuing rectal surveillance, which additional surveillance is most important for reducing his risk of death?`,
      options: [
        `Annual thyroid ultrasound`,
        `Annual skull radiographs for osteomas`,
        `Annual CT of the abdomen for desmoid tumours`,
        `Annual retinal examination for CHRPE`,
        `Upper GI endoscopy with a side-viewing duodenoscope to assess duodenal and periampullary adenomas`,
      ],
      correctAnswer: 4,
      explanation: `After prophylactic colectomy, duodenal and periampullary cancer and desmoid tumours are the leading causes of death in FAP. Upper GI surveillance with forward and side-viewing endoscopy, graded by the Spigelman classification, allows endoscopic or surgical treatment of advanced duodenal polyposis. Thyroid surveillance is considered in some patients but is less important. Osteomas and CHRPE are benign markers. Routine annual CT for desmoids is not standard; imaging is guided by symptoms or a palpable mass.`,
    },
    {
      id: 'q9',
      question: `A 4-year-old boy has had painless bright red blood on the surface of his stools for 3 weeks. He is well and thriving. His mother once saw a small cherry-red lump protrude from the anus after defecation that went back by itself. Abdominal examination is normal. What is the most likely diagnosis and treatment?`,
      options: [
        `Rectal prolapse treated with sclerotherapy`,
        `Juvenile polyp treated by endoscopic snare polypectomy`,
        `Haemorrhoids treated with rubber band ligation`,
        `Peutz–Jeghers polyp treated by laparotomy`,
        `Ulcerative proctitis treated with mesalazine suppositories`,
      ],
      correctAnswer: 1,
      explanation: `A single juvenile polyp is the commonest cause of painless rectal bleeding in children aged 2–8 years and may autoprolapse as a cherry-red mass. It is a hamartoma, usually in the rectosigmoid, and is removed by snare polypectomy; a solitary juvenile polyp needs no further surveillance. Rectal prolapse presents as concentric mucosal folds, not a discrete red lump. Haemorrhoids are rare at this age. Peutz–Jeghers polyps are mainly in the small bowel with pigmentation, and proctitis produces diarrhoea with blood and mucus.`,
    },
    {
      id: 'q10',
      question: `A 19-year-old man presents with colicky abdominal pain and vomiting. He has dark pigmented macules on his lips and buccal mucosa. Ultrasound shows a small bowel intussusception. At laparotomy, a jejunal intussusception caused by a 3 cm polyp is reduced, and several further polyps are palpable in the small bowel. What is the best operative strategy?`,
      options: [
        `Resect all the small bowel containing polyps`,
        `Reduce the intussusception only and close`,
        `Perform a right hemicolectomy`,
        `Clear the small bowel of polyps using intraoperative enteroscopy and enterotomy polypectomy, preserving bowel length`,
        `Form a defunctioning jejunostomy`,
      ],
      correctAnswer: 3,
      explanation: `This is Peutz–Jeghers syndrome, with hamartomatous polyps that cause recurrent intussusception. Because patients face repeated episodes throughout life, the surgeon should clear as many polyps as possible by intraoperative enteroscopy and polypectomy through enterotomies, avoiding resection, which risks short bowel syndrome. Reducing the intussusception alone leaves polyps that will cause further emergencies. Right hemicolectomy addresses the wrong organ, and a jejunostomy is unnecessary and creates a high-output stoma.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old woman with known extensive ulcerative colitis is admitted with 10 bloody stools a day. Her pulse is 106/min, temperature 38.0 °C, haemoglobin 9.8 g/dL and CRP 72 mg/L. Abdominal radiograph shows no colonic dilatation. Stool tests have been sent. Apart from fluids and electrolytes, what is the most appropriate initial treatment?`,
      options: [
        `Oral prednisolone 40 mg daily and discharge with review in a week`,
        `Intravenous hydrocortisone 100 mg four times daily and prophylactic low-molecular-weight heparin`,
        `Emergency subtotal colectomy`,
        `Loperamide and codeine to reduce stool frequency`,
        `Intravenous infliximab immediately without steroids`,
      ],
      correctAnswer: 1,
      explanation: `She meets the Truelove and Witts criteria for acute severe colitis. First-line treatment is intravenous corticosteroids (hydrocortisone 100 mg four times daily or methylprednisolone 60 mg daily) with LMWH, because colitis is strongly prothrombotic. Oral steroids at home are inadequate for severe disease. Colectomy is reserved for non-response, deterioration or complications. Antidiarrhoeals and opioids may precipitate toxic megacolon. Infliximab is a rescue therapy for steroid non-responders, usually assessed around the third day.`,
    },
    {
      id: 'q12',
      question: `A 31-year-old man with acute severe ulcerative colitis has had 3 days of intravenous methylprednisolone. Infections, including CMV, have been excluded. He still passes 9 bloody stools a day, his CRP is 64 mg/L and albumin has fallen to 28 g/L. He is not toxic and the colon is not dilated. What is the most appropriate next step?`,
      options: [
        `Continue intravenous steroids alone for a further 2 weeks`,
        `Switch to oral mesalazine and discharge`,
        `Add oral azathioprine and reassess in 2 weeks`,
        `Proctocolectomy with ileal pouch–anal anastomosis this week`,
        `Rescue therapy with infliximab or ciclosporin, with joint surgical review and colectomy if there is no response`,
      ],
      correctAnswer: 4,
      explanation: `By the Oxford criteria (more than eight stools a day on the third day), this patient is likely to need colectomy. The accepted next step is rescue therapy with infliximab or ciclosporin, with the surgeon involved and the patient counselled, proceeding to subtotal colectomy if there is no clear response within about 4–7 days. Prolonged steroids alone delay surgery and increase mortality. Azathioprine acts too slowly. Mesalazine is ineffective in severe disease. A pouch is never constructed in the acute setting.`,
    },
    {
      id: 'q13',
      question: `A 29-year-old woman with ulcerative colitis on day 4 of intravenous steroids develops abdominal distension and tachycardia of 130/min. Plain radiograph shows a transverse colon diameter of 8 cm. Despite 24 hours of intensive treatment she worsens, and CT now shows a small amount of free gas. What operation should be performed?`,
      options: [
        `Subtotal colectomy with end ileostomy, preserving the rectal stump`,
        `Panproctocolectomy with ileal pouch–anal anastomosis`,
        `Defunctioning loop ileostomy alone`,
        `Total proctocolectomy with permanent end ileostomy`,
        `Transverse colectomy with primary anastomosis`,
      ],
      correctAnswer: 0,
      explanation: `Toxic megacolon with perforation demands emergency surgery. The standard operation is subtotal colectomy with end ileostomy, leaving the rectal stump closed, exteriorised as a mucous fistula or buried in the wound. It removes the diseased, perforated colon without a pelvic dissection, which is hazardous in a septic patient and can be done later as a planned pouch procedure. A loop ileostomy leaves the perforated colon in place. A primary anastomosis in this setting is unsafe, and segmental resection leaves the remaining colitis behind.`,
    },
    {
      id: 'q14',
      question: `A 32-year-old man in Enugu has had 6 months of right lower abdominal pain, weight loss and evening fevers. There is a tender right iliac fossa mass. Colonoscopy shows a deformed caecum with transverse ulcers and a patulous ileocaecal valve. He is HIV-negative. Before any immunosuppressive treatment is considered, which step is most important?`,
      options: [
        `Start adalimumab for presumed Crohn disease`,
        `Perform an urgent right hemicolectomy`,
        `Obtain biopsies for histology, acid-fast bacilli, mycobacterial culture and GeneXpert, with a chest radiograph`,
        `Give a 2-week course of ciprofloxacin and metronidazole`,
        `Measure serum CEA and arrange palliative care`,
      ],
      correctAnswer: 2,
      explanation: `Ileocaecal tuberculosis is common in Nigeria and closely mimics Crohn disease. Transverse ulcers, a patulous valve and constitutional symptoms favour tuberculosis. Biopsies for caseating granulomas, AFB, culture and GeneXpert, plus a chest radiograph, are essential because starting anti-TNF therapy in untreated tuberculosis can cause disseminated disease. Surgery is reserved for complications or diagnostic failure. Empirical antibiotics do not treat tuberculosis, and assuming cancer without histology is a serious error.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old trader presents with 3 weeks of bloody diarrhoea with mucus, lower abdominal cramps and low-grade fever. Sigmoidoscopy shows discrete ulcers with undermined edges and normal intervening mucosa. A fresh warm stool shows motile trophozoites containing ingested red blood cells. What is the most appropriate treatment?`,
      options: [
        `Intravenous hydrocortisone for presumed ulcerative colitis`,
        `Oral ciprofloxacin for 5 days`,
        `Diloxanide furoate alone for 10 days`,
        `Metronidazole followed by a luminal amoebicide such as diloxanide furoate`,
        `Sigmoid colectomy`,
      ],
      correctAnswer: 3,
      explanation: `Haematophagous trophozoites and flask-shaped ulcers with normal intervening mucosa establish invasive amoebic colitis. Treatment is a tissue amoebicide, metronidazole 750 mg three times daily for 7–10 days, followed by a luminal agent such as diloxanide furoate or paromomycin to eradicate cysts and prevent relapse. Steroids could precipitate fulminant necrotising colitis. Ciprofloxacin treats bacterial dysentery. A luminal agent alone does not kill tissue-invading trophozoites, and surgery is reserved for complications such as perforation.`,
    },
    {
      id: 'q16',
      question: `A 74-year-old woman on day 6 of clindamycin for a diabetic foot infection develops eight episodes of watery diarrhoea a day, abdominal tenderness and a white cell count of 17 × 10^9/L. Stool is positive for Clostridioides difficile toxin. She is haemodynamically stable and the colon is not dilated. What is the most appropriate management?`,
      options: [
        `Loperamide and continued clindamycin`,
        `Emergency subtotal colectomy`,
        `Intravenous vancomycin`,
        `Probiotics alone`,
        `Stop clindamycin if possible, isolate her and give oral vancomycin 125 mg four times daily for 10 days`,
      ],
      correctAnswer: 4,
      explanation: `Current IDSA and European guidelines recommend stopping the inciting antibiotic, contact isolation and oral vancomycin (or fidaxomicin) for C. difficile infection; a white count over 15 × 10^9/L indicates severe disease, for which metronidazole is not adequate. Intravenous vancomycin is not excreted into the colon and is ineffective. Antidiarrhoeals may precipitate toxic megacolon. Colectomy is for fulminant disease with shock, megacolon or perforation, and probiotics alone have no proven role in treatment.`,
    },
    {
      id: 'q17',
      question: `Two days after open repair of an abdominal aortic aneurysm, a 70-year-old man passes two loose bloody stools and develops left-sided abdominal tenderness. His lactate is mildly raised. The inferior mesenteric artery was ligated at operation. What is the most appropriate immediate investigation?`,
      options: [
        `Urgent flexible sigmoidoscopy`,
        `Barium enema`,
        `Upper GI endoscopy`,
        `Faecal calprotectin`,
        `Stool culture and observation for 72 hours`,
      ],
      correctAnswer: 0,
      explanation: `Ischaemic colitis of the sigmoid after aortic surgery with IMA ligation is the main concern. Urgent flexible sigmoidoscopy with gentle insufflation assesses the mucosa directly and distinguishes mucosal ischaemia (managed conservatively) from transmural necrosis (which needs resection). Barium is contraindicated if necrosis or perforation is possible. Upper GI endoscopy addresses a different source, calprotectin is non-specific and slow, and waiting 72 hours risks missing gangrene, which carries a high mortality.`,
    },
    {
      id: 'q18',
      question: `An 80-year-old woman with heart failure had an episode of hypotension from dehydration. The next day she has crampy left-sided pain and passes dark red blood mixed with stool. She is now stable, with mild left-sided tenderness and no peritonism. CT shows segmental wall thickening at the splenic flexure with no pneumatosis or free gas. What is the most appropriate management?`,
      options: [
        `Emergency left hemicolectomy`,
        `Intravenous fluids, bowel rest, correction of the precipitating cause and close clinical monitoring`,
        `Intravenous heparin infusion and thrombolysis`,
        `Mesenteric angioplasty and stenting`,
        `High-dose intravenous corticosteroids`,
      ],
      correctAnswer: 1,
      explanation: `This is non-occlusive ischaemic colitis in a watershed area (Griffiths point at the splenic flexure) after a low-flow state. Most cases involve only the mucosa and resolve with supportive treatment: fluids, bowel rest, correction of cardiac output and offending drugs, often antibiotics, and serial examination for signs of transmural necrosis. Surgery is for peritonitis, gangrene or perforation. Anticoagulation, thrombolysis and stenting are for occlusive mesenteric disease, and steroids have no role.`,
    },
    {
      id: 'q19',
      question: `A 76-year-old man passes large volumes of maroon blood per rectum. After 2 L of crystalloid and two units of blood his pulse is 118/min and systolic BP 92 mmHg. His urea is normal and there is no history of dyspepsia, NSAID use or liver disease. Proctoscopy shows blood coming from above. What is the most appropriate next investigation?`,
      options: [
        `Colonoscopy after 4 L of bowel preparation`,
        `Capsule endoscopy`,
        `Nuclear red cell scan the next morning`,
        `CT angiography of the abdomen and pelvis`,
        `Immediate laparotomy and left hemicolectomy`,
      ],
      correctAnswer: 3,
      explanation: `With a shock index above 1 after resuscitation, the BSG guideline recommends CT angiography to localise the bleeding, followed by catheter angiography and embolisation. A normal urea and the absence of upper GI risk factors make an upper source less likely, although it should be sought if suspected. Bowel preparation for colonoscopy is impractical in an unstable patient. Capsule endoscopy and delayed nuclear scans are too slow. A blind segmental colectomy has a high rebleeding rate and is a last resort.`,
    },
    {
      id: 'q20',
      question: `A 78-year-old man with severe aortic stenosis has recurrent iron-deficiency anaemia requiring transfusion. Upper GI endoscopy is normal. Colonoscopy shows several flat, cherry-red, fern-like vascular lesions in the caecum and ascending colon, with no tumour. What is the most appropriate initial treatment of the lesions?`,
      options: [
        `Right hemicolectomy`,
        `Oral tranexamic acid alone`,
        `Endoscopic argon plasma coagulation`,
        `Mesenteric angiography and embolisation of the ileocolic artery`,
        `High-fibre diet and iron supplementation only`,
      ],
      correctAnswer: 2,
      explanation: `These are angiodysplasias, and their association with aortic stenosis is Heyde syndrome, in which acquired von Willebrand deficiency promotes bleeding. Endoscopic ablation with argon plasma coagulation is the first-line treatment for bleeding lesions seen at colonoscopy. Right hemicolectomy is reserved for refractory bleeding confined to the right colon. Embolisation is used for active haemorrhage, not elective treatment of chronic oozing. Iron alone does not stop the transfusion requirement, and aortic valve replacement may also help.`,
    },
    {
      id: 'q21',
      question: `A 79-year-old woman has a gross abdominal distension 4 days after hemiarthroplasty for a hip fracture. The abdomen is tympanic but soft and non-tender. Electrolytes have been corrected and opioids reduced. Water-soluble contrast enema shows no mechanical obstruction. After 48 hours of conservative treatment, the caecum has increased to 11 cm. Her ECG shows sinus rhythm at 84/min. What is the most appropriate next step?`,
      options: [
        `Intravenous neostigmine 2 mg given slowly with cardiac monitoring and atropine available`,
        `Emergency right hemicolectomy`,
        `Oral metoclopramide and further observation for 1 week`,
        `Barium follow-through`,
        `Insertion of a rectal stent`,
      ],
      correctAnswer: 0,
      explanation: `This is acute colonic pseudo-obstruction (Ogilvie syndrome) with a caecum over 10 cm that has failed conservative treatment after mechanical obstruction was excluded. Intravenous neostigmine, given slowly with cardiac monitoring and atropine at hand because of bradycardia, decompresses most patients. Colonoscopic decompression follows if neostigmine fails. Surgery is reserved for perforation, ischaemia or failure of these measures. Prolonged observation risks caecal perforation, barium is inappropriate, and stents treat malignant mechanical obstruction.`,
    },
    {
      id: 'q22',
      question: `A 54-year-old woman completed pelvic chemoradiotherapy for cervical cancer 2 years ago. She now has intermittent rectal bleeding and is anaemic (haemoglobin 8.9 g/dL). Sigmoidoscopy shows multiple telangiectasia with friable mucosa on the anterior rectal wall, and no mass or ulcer. What is the most appropriate treatment?`,
      options: [
        `Abdominoperineal resection of the rectum`,
        `Defunctioning sigmoid colostomy as first-line treatment`,
        `Intravenous hydrocortisone`,
        `Multiple deep biopsies of the anterior wall to exclude recurrence`,
        `Endoscopic argon plasma coagulation or topical 4% formalin, with correction of anaemia`,
      ],
      correctAnswer: 4,
      explanation: `This is chronic radiation proctopathy with bleeding telangiectasia. First-line treatments are endoscopic argon plasma coagulation or topical application of 4% formalin, with iron or transfusion and sometimes sucralfate enemas or hyperbaric oxygen. Diversion or resection is reserved for refractory bleeding, stricture or fistula. Steroids are not effective for this vascular problem. Deep biopsies of the irradiated anterior wall risk a rectovaginal fistula and are avoided unless a suspicious lesion is seen.`,
    },
    {
      id: 'q23',
      question: `A 27-year-old woman describes years of straining at stool, a feeling of incomplete evacuation and passage of mucus and blood. Sigmoidoscopy shows a shallow ulcer on the anterior rectal wall 7 cm from the anal verge. Biopsy shows fibromuscular obliteration of the lamina propria with no granulomas or dysplasia. What is the most appropriate initial management?`,
      options: [
        `Anterior resection of the rectum`,
        `Bowel habit retraining with fibre, avoidance of straining and biofeedback`,
        `Oral mesalazine and rectal steroids`,
        `Metronidazole followed by diloxanide furoate`,
        `Laparoscopic ventral rectopexy for all patients`,
      ],
      correctAnswer: 1,
      explanation: `The history and the characteristic histology indicate solitary rectal ulcer syndrome, related to straining and often internal intussusception. First-line management is conservative: bowel education, fibre, stopping straining and biofeedback. Rectopexy is reserved for patients with significant associated prolapse or failed conservative treatment, not offered to all. Resection is rarely justified. Mesalazine and steroids treat proctitis, which the biopsy excludes, and amoebicides are for amoebic colitis, which would show trophozoites and flask-shaped ulcers.`,
    },
    {
      id: 'q24',
      question: `A 52-year-old man who takes long-term prednisolone after a kidney transplant has had two attacks of sigmoid diverticulitis, one complicated by an abscess that was drained percutaneously. Colonoscopy shows no neoplasia. He is listed for elective laparoscopic sigmoid colectomy. Which technical point most reduces the risk of recurrence?`,
      options: [
        `Removing every diverticulum in the colon, including those in the transverse colon`,
        `Ligating the inferior mesenteric artery at its origin with full lymphadenectomy`,
        `Placing the proximal margin in the descending colon even if the bowel there is thickened`,
        `Placing the distal resection margin on the upper rectum, where the taeniae coalesce`,
        `Leaving the distal sigmoid in place to make the anastomosis easier`,
      ],
      correctAnswer: 3,
      explanation: `Recurrence after sigmoid resection for diverticular disease is significantly higher when distal sigmoid is left behind. The distal margin should be on the upper rectum, identified where the taeniae splay out, and the proximal margin on soft, pliable bowel. It is not necessary to remove every proximal diverticulum. High IMA ligation with lymphadenectomy is an oncological manoeuvre that is not needed in benign disease. Anastomosing thickened bowel increases leak and recurrence. His immunosuppression and previous abscess justify the operation.`,
    },
    {
      id: 'q25',
      question: `A 28-year-old woman with left-sided ulcerative colitis, well controlled on oral mesalazine and azathioprine, is 14 weeks pregnant. She develops a moderate flare with five bloody stools a day. Infection has been excluded. Which plan is most appropriate?`,
      options: [
        `Stop all IBD drugs until delivery`,
        `Replace azathioprine with methotrexate`,
        `Continue mesalazine and azathioprine and treat the flare with corticosteroids`,
        `Advise termination of pregnancy because of the risk of the drugs`,
        `Perform an elective colectomy during the second trimester`,
      ],
      correctAnswer: 2,
      explanation: `Active disease is a greater threat to the pregnancy than most IBD drugs. Aminosalicylates and thiopurines are continued in pregnancy, and flares are treated with corticosteroids, as in non-pregnant patients. Stopping maintenance treatment risks more severe flares. Methotrexate is teratogenic and contraindicated. Termination is not indicated for these drugs, and colectomy is reserved for acute severe colitis that fails medical treatment, not for a moderate flare that should respond to steroids.`,
    },
  ],
};

export default article;
