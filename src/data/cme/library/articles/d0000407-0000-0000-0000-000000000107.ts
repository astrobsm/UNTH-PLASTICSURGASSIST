import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Inflammatory Bowel Disease: Surgical Principles and Procedures',

  overview: `Inflammatory bowel disease (IBD) is the collective name for two chronic, relapsing, immune-mediated inflammatory disorders of the gastrointestinal tract: ulcerative colitis (UC) and Crohn's disease (CD). A smaller group of patients with colitis that cannot be confidently assigned to either is labelled IBD unclassified (IBDU), and the term indeterminate colitis is reserved for the pathologist's report on a colectomy specimen that still cannot be categorised. For most of the twentieth century IBD was regarded as a disease of North America and Northern Europe, and in Nigerian teaching hospitals it was taught as a rarity. That view is no longer safe. The incidence is rising across newly industrialised countries, case series from Nigerian and other West African centres are appearing more often, and every surgeon who runs an emergency list will at some point face a young adult with bloody diarrhoea and a dilated colon, or a patient with a "tuberculous" ileocaecal mass that turns out to be Crohn's disease.

The surgeon's place in IBD is different for the two diseases, and that difference is the central idea of this lecture. Ulcerative colitis is confined to the mucosa of the colon and rectum, so removing the colon and rectum removes the disease: surgery for UC is curative of the intestinal disease, and the debate is about timing and about how to restore continuity. Crohn's disease can affect any part of the gut from mouth to anus, is transmural, and recurs after resection: surgery for CD is never curative, so the aim is to treat complications while conserving bowel, because the patient may need several operations over a lifetime and the enemy is short bowel syndrome.

This lecture covers definitions and epidemiology, the pathology that explains the surgical behaviour of each disease, clinical features and extraintestinal manifestations, the differential diagnosis that matters in Nigeria (particularly intestinal tuberculosis and infective colitis), classification systems, investigations and their interpretation, and the medical therapy every surgeon must understand because it determines the timing and risk of surgery. It then sets out, step by step, the management of acute severe ulcerative colitis and toxic megacolon, the elective operations for UC including restorative proctocolectomy with ileal pouch-anal anastomosis, the operations for Crohn's disease including resection and strictureplasty, the management of perianal Crohn's disease, the complications of IBD surgery, cancer surveillance, special groups, and practice in a resource-limited setting.

For the final-year student the aim is clear: recognise IBD, distinguish UC from CD in a table, know the indications for surgery and the emergency operation for fulminant colitis, and avoid the classic errors. For the resident the aim is deeper: be able to run the third-day assessment in acute severe colitis, choose between operations, explain the stages of a pouch, plan a bowel-sparing operation for Crohn's disease, and manage perianal sepsis without destroying the sphincter.`,

  learningObjectives: [
    `Define ulcerative colitis, Crohn's disease and IBD unclassified, and contrast their pathology, distribution and natural history in a way that explains why surgery cures one and not the other.`,
    `Describe the epidemiology of IBD globally and the emerging picture in Nigeria and West Africa, and list the infective conditions that must be excluded in our setting, particularly intestinal tuberculosis.`,
    `Apply the Montreal classification, the Truelove and Witts criteria and the third-day (Oxford) assessment to decide when a patient with acute severe ulcerative colitis needs rescue therapy or colectomy.`,
    `List the elective and emergency indications for surgery in ulcerative colitis and Crohn's disease, and choose the appropriate operation for a given patient.`,
    `Explain the principles, staging and complications of restorative proctocolectomy with ileal pouch-anal anastomosis, including pouchitis, cuffitis and pouch failure.`,
    `Describe bowel-sparing surgery for Crohn's disease: limited resection, anastomotic technique, strictureplasty types and their indications and contraindications.`,
    `Outline the assessment and staged management of perianal Crohn's disease, including the role of MRI, examination under anaesthesia, setons and biological therapy.`,
    `Plan perioperative care in IBD: optimisation of nutrition, steroid and biologic management, thromboprophylaxis, stoma planning and postoperative recurrence prevention.`,
    `Adapt the management of IBD to a resource-limited setting, including access to drugs, stoma appliances and endoscopy, and recognise when referral is needed.`,
  ],

  sections: [
    {
      title: 'Definitions and the Surgeon’s Role',
      content: `Inflammatory bowel disease is a group of chronic idiopathic inflammatory disorders of the intestine characterised by relapse and remission. The two principal entities differ in distribution, depth of inflammation, complications and, above all, surgical behaviour.

- **Ulcerative colitis (UC):** a diffuse, continuous mucosal inflammation that always involves the rectum (unless modified by topical treatment) and extends proximally for a variable distance, without skip lesions. The small bowel is spared apart from "backwash ileitis" in pancolitis.
- **Crohn's disease (CD):** a patchy, transmural, granulomatous inflammation that may affect any part of the gastrointestinal tract from mouth to anus, most often the terminal ileum and caecum, with skip lesions, strictures, fistulae and perianal disease.
- **IBD unclassified (IBDU):** chronic colitis in which clinical, endoscopic and biopsy features cannot reliably separate UC from CD.
- **Indeterminate colitis:** a pathological label for a colectomy specimen with overlapping features, usually after fulminant colitis, where deep ulceration can mimic transmural disease.

The surgeon is involved at several points in the life of a patient with IBD: as the first doctor to see an undiagnosed patient with an abdominal emergency; as part of the multidisciplinary team (MDT) with the gastroenterologist, radiologist, pathologist, stoma nurse and dietitian; as the operator when medical treatment fails or a complication develops; and as the long-term follow-up for stomas, pouches and perianal disease. Modern guidelines from the European Crohn's and Colitis Organisation (ECCO), the British Society of Gastroenterology (BSG) and the American Society of Colon and Rectal Surgeons (ASCRS) all stress that surgery is not a failure of treatment but one of its options, and that delayed surgery in a deteriorating patient is a common cause of avoidable death.`,
      subsections: [
        {
          title: 'Why surgery cures UC but not Crohn’s disease',
          content: `In UC the disease lives in the mucosa of the colon and rectum. A total proctocolectomy removes every cell that can become inflamed in the large bowel, so the colitis cannot recur (although extraintestinal disease such as primary sclerosing cholangitis may persist, and an ileal pouch may develop its own inflammation). In CD the disease is a property of the whole gut, and the anastomosis or the bowel just proximal to it is the usual site of recurrence. Wide resection margins do not prevent this, which is why the modern Crohn's operation removes only the bowel causing the complication.`,
        },
        {
          title: 'The surgeon in the IBD multidisciplinary team',
          content: `Joint medical and surgical care improves outcomes. The surgeon should be involved early, not only when the patient is in extremis: for example on admission of every patient with acute severe colitis, before starting rescue therapy, and when a Crohn's patient has a stricture that is unlikely to respond to drugs. Early surgical review allows the patient to meet the stoma nurse, have the stoma site marked and understand the options before the emergency, which makes later consent informed rather than rushed.`,
        },
        {
          title: 'Global epidemiology and risk factors',
          content: `IBD affects several million people worldwide. The highest incidence and prevalence are in North America, Northern and Western Europe and Oceania, where prevalence exceeds 0.3% of the population. In these regions incidence has plateaued, but prevalence continues to rise because the disease begins young, is rarely fatal and is lifelong. In newly industrialised regions of Asia, the Middle East, South America and Africa, incidence is rising, a pattern that parallels urbanisation and westernised diet and lifestyle.

- **Age:** peak onset is in the second to fourth decades, with a smaller second peak in the sixth and seventh decades. About a quarter of patients present in childhood or adolescence.
- **Sex:** roughly equal; UC is slightly commoner in men in some series and CD slightly commoner in women.
- **Smoking:** the most consistent environmental factor, with opposite effects. Smoking increases the risk and severity of CD and the rate of postoperative recurrence, whereas UC is commoner in non-smokers and ex-smokers.
- **Appendicectomy:** appendicectomy for appendicitis in early life is associated with a lower risk of UC.
- **Other factors:** diets low in fibre and high in processed food, early antibiotic exposure, and urban living are associated with risk, while breastfeeding appears protective.`,
        },
        {
          title: 'IBD in Nigeria and West Africa',
          content: `Reliable population-based incidence data for Nigeria do not exist. Published experience consists of case reports and hospital case series from teaching hospitals, which describe UC more often than CD, frequent delays to diagnosis, and frequent initial misdiagnosis as amoebic colitis, typhoid enteritis, intestinal tuberculosis or colorectal cancer. Several reasons are suggested for the apparent rarity: true lower incidence, limited access to colonoscopy and histopathology, the high background prevalence of infective diarrhoea and tuberculosis, and the cost of investigation. The practical lesson for the Nigerian surgeon is that IBD is uncommon but not rare, that the number of reported cases is rising, and that it must be considered in any young adult with chronic bloody diarrhoea or a chronic ileocaecal inflammatory mass once infection has been properly excluded.`,
        },
        {
          title: 'Aetiology in brief',
          content: `IBD results from an inappropriate immune response to the intestinal microbiota in a genetically susceptible host, triggered or modified by environmental factors.

- **Genetics:** more than 200 susceptibility loci are known. NOD2 (CARD15) variants were the first identified CD gene and are linked to ileal, stricturing disease. First-degree relatives have a several-fold increased risk, and concordance in monozygotic twins is higher for CD than for UC.
- **Barrier and microbiome:** impaired mucosal barrier function and reduced microbial diversity (dysbiosis) allow bacterial antigens to drive inflammation.
- **Immune response:** CD is traditionally associated with a Th1 and Th17 cytokine profile (interferon gamma, interleukin 12 and 23, tumour necrosis factor), whereas UC shows an atypical Th2 response. These pathways are the targets of biological drugs.
- **Very early onset IBD:** disease starting before 6 years of age, particularly before 2 years, may reflect a single-gene immune defect such as interleukin 10 receptor deficiency.`,
        },
      ],
    },
    {
      title: 'Pathology: Ulcerative Colitis versus Crohn’s Disease',
      content: `The distinction between UC and CD is the most examined table in IBD, and it matters because it determines the operation. A pouch built for a patient who actually has Crohn's disease fails in a substantial proportion of cases.

| Feature | Ulcerative colitis | Crohn's disease |
| --- | --- | --- |
| Site | Rectum and colon only | Mouth to anus, commonly terminal ileum |
| Rectal involvement | Almost always | Often spared |
| Distribution | Continuous from the rectum | Patchy with skip lesions |
| Depth | Mucosal (deeper only in fulminant colitis) | Transmural |
| Granulomas | Absent | Present in about a third to a half |
| Gross appearance | Friable, granular mucosa, pseudopolyps | Cobblestoning, deep linear ulcers, fat wrapping |
| Bowel wall | Thin, shortened, featureless colon | Thickened, rubbery, narrow lumen |
| Fistula and abscess | Rare | Common |
| Perianal disease | Uncommon, minor | Common and often complex |
| Strictures | Uncommon (suspect cancer) | Common |
| Smoking | Protective | Harmful |
| Effect of surgery | Curative for intestinal disease | Not curative, recurrence expected |

Fat wrapping (creeping fat) is the encroachment of mesenteric fat onto the antimesenteric surface of the bowel and is virtually pathognomonic of CD at operation. The mesentery in CD is thick, oedematous and bleeds easily, which is why mesenteric division in Crohn's resections demands secure haemostasis.`,
      subsections: [
        {
          title: 'Microscopic features',
          content: `In UC the inflammation is diffuse and mucosal, with crypt architectural distortion, crypt abscesses, goblet cell depletion, basal plasmacytosis and Paneth cell metaplasia in the distal colon. In CD the inflammation is focal and patchy, with transmural lymphoid aggregates, fissuring ulcers and non-caseating epithelioid granulomas. A caseating granuloma, or acid-fast bacilli, point to tuberculosis rather than CD. Chronic architectural distortion distinguishes IBD from acute self-limiting infective colitis, which shows preserved crypt architecture.`,
        },
        {
          title: 'Patterns of Crohn’s disease behaviour',
          content: `Crohn's disease evolves over time. Most patients begin with inflammatory (non-stricturing, non-penetrating) disease, and over 10–20 years a large proportion progress to stricturing or penetrating disease. This evolution explains why many CD operations are for complications rather than for inflammation: a fibrotic stricture does not respond to anti-inflammatory drugs, and a fistula with an abscess needs drainage. Perianal disease is a separate modifier that may coexist with any behaviour pattern.`,
        },
        {
          title: 'Toxic megacolon: the pathology',
          content: `In fulminant colitis, inflammation extends beyond the mucosa into the muscularis propria, damaging the myenteric plexus and smooth muscle. The colon loses tone and dilates, usually the transverse colon because it is uppermost in the supine patient. The thinned wall may perforate, often without dramatic peritonism in a patient on high-dose steroids. Precipitants include hypokalaemia, hypomagnesaemia, opioids, antidiarrhoeal and anticholinergic drugs, barium enema and colonoscopy during the acute phase.`,
        },
      ],
    },
    {
      title: 'Clinical Features and Extraintestinal Disease',
      content: `**Ulcerative colitis** presents with bloody diarrhoea, urgency, tenesmus, mucus, and lower abdominal cramping. Proctitis may present with fresh blood and even constipation, because the proximal colon is normal. Systemic upset (fever, weight loss, tachycardia) indicates extensive or severe disease.

**Crohn's disease** presents according to site and behaviour. Ileocaecal disease causes right iliac fossa pain, diarrhoea without much blood, weight loss and a tender mass, and can mimic appendicitis. Stricturing disease causes colicky pain, distension and vomiting after meals (subacute obstruction). Penetrating disease causes abscesses and fistulae to the skin, bladder, vagina or other bowel. Crohn's colitis causes bloody diarrhoea that may be indistinguishable from UC. Children may present only with growth failure and delayed puberty.

Examination should include weight, body mass index, pallor, clubbing, mouth ulcers, abdominal mass, stomas or scars, and a careful perianal examination for skin tags, fissures, fistula openings and abscess.`,
      subsections: [
        {
          title: 'Extraintestinal manifestations',
          content: `Extraintestinal manifestations occur in a substantial minority of patients and must be documented, because some follow intestinal activity and settle after colectomy while others do not.

| System | Manifestation | Relation to bowel activity |
| --- | --- | --- |
| Joints | Peripheral large-joint arthritis | Parallels activity |
| Joints | Sacroiliitis, ankylosing spondylitis | Independent |
| Skin | Erythema nodosum | Parallels activity |
| Skin | Pyoderma gangrenosum | Partly independent |
| Eyes | Episcleritis | Parallels activity |
| Eyes | Uveitis | Independent, urgent referral |
| Liver | Primary sclerosing cholangitis (PSC) | Independent, persists after colectomy |
| Kidney | Oxalate stones (ileal CD), uric acid stones (ileostomy) | Related to absorption |
| Gallbladder | Cholesterol gallstones (ileal CD or resection) | Related to bile salt loss |
| Blood | Anaemia, venous thromboembolism | Thrombosis risk rises with activity |

Venous thromboembolism deserves emphasis: IBD at least doubles the risk, and the risk is highest during a flare and after surgery, so every hospitalised patient with active IBD needs pharmacological thromboprophylaxis, even if passing blood per rectum.`,
        },
        {
          title: 'Differential diagnosis in our setting',
          content: `In Nigeria the first task with any colitis or ileocaecal inflammation is to exclude infection.

| Condition | Clues | Key test |
| --- | --- | --- |
| Intestinal tuberculosis | Fever, night sweats, chest disease, ascites, HIV, short strictures, patulous ileocaecal valve | Biopsy with caseating granulomas, AFB, GeneXpert, culture |
| Amoebic colitis | Flask ulcers, liver abscess, travel or endemic exposure | Stool microscopy, serology, biopsy |
| Bacterial dysentery | Acute onset, contacts | Stool culture |
| Clostridioides difficile colitis | Recent antibiotics, hospital | Stool toxin assay |
| Cytomegalovirus colitis | Immunosuppression, HIV, steroid-refractory UC | Biopsy immunohistochemistry |
| Schistosomal colitis | Endemic area, polyps | Ova in stool or rectal snip |
| Typhoid enteritis | Fever, ileal perforation | Blood culture |
| Ischaemic colitis | Older patient, vascular disease | CT, colonoscopy |
| Lymphoma or carcinoma | Mass, older age | Biopsy |
| NSAID enteropathy, Behcet disease, Yersinia | History, oral and genital ulcers | Clinical and biopsy |

Steroids and biologics given to a patient with undiagnosed intestinal tuberculosis can cause disseminated, fatal disease, so this differential is not academic.`,
        },
      ],
    },
    {
      title: 'Classification and Severity Scoring',
      content: `Classification standardises description, guides treatment and allows comparison between centres. The Montreal classification (2005) is the most widely used for both diseases.

| Montreal UC extent | Definition |
| --- | --- |
| E1 ulcerative proctitis | Limited to the rectum |
| E2 left-sided colitis | Distal to the splenic flexure |
| E3 extensive colitis | Proximal to the splenic flexure |

| Montreal UC severity | Definition |
| --- | --- |
| S0 remission | No symptoms |
| S1 mild | Up to four stools a day, no systemic toxicity |
| S2 moderate | More than four stools a day, minimal toxicity |
| S3 severe | Six or more bloody stools a day with systemic toxicity |

| Montreal CD | Categories |
| --- | --- |
| Age at diagnosis (A) | A1 up to 16 years, A2 17–40 years, A3 over 40 years |
| Location (L) | L1 ileal, L2 colonic, L3 ileocolonic, L4 isolated upper GI (modifier) |
| Behaviour (B) | B1 non-stricturing non-penetrating, B2 stricturing, B3 penetrating |
| Perianal modifier | "p" added when perianal disease is present |`,
      subsections: [
        {
          title: 'Truelove and Witts criteria',
          content: `Truelove and Witts (1955) defined severe UC in the landmark trial of cortisone. Their criteria remain the standard definition of acute severe ulcerative colitis (ASUC): six or more bloody stools a day plus at least one sign of systemic toxicity.

| Variable | Mild | Severe |
| --- | --- | --- |
| Bloody stools per day | Fewer than four | Six or more |
| Pulse | Normal | Over 90 per minute |
| Temperature | Normal | Over 37.8 °C |
| Haemoglobin | Normal | Under 10.5 g/dL |
| ESR | Under 30 mm/h | Over 30 mm/h (or CRP over 30 mg/L) |

Moderate disease lies between these columns. Any patient meeting the severe criteria should be admitted, as ASUC remains a potentially fatal condition.`,
        },
        {
          title: 'Other scores you should recognise',
          content: `- **Mayo score (UC):** combines stool frequency, rectal bleeding, endoscopic findings and physician global assessment, each scored 0–3; the endoscopic subscore alone is widely used (a score of 3 indicates spontaneous bleeding and ulceration).
- **Harvey-Bradshaw index (CD):** a simple bedside index of general well-being, pain, liquid stools, mass and complications.
- **Crohn's Disease Activity Index (CDAI):** a research index requiring a seven-day diary.
- **Rutgeerts score:** endoscopic grading of postoperative recurrence at the ileocolic anastomosis, discussed later.
- **Paris classification:** a paediatric modification of Montreal that adds growth failure.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigation aims to confirm the diagnosis, assess extent and severity, exclude infection, detect complications and prepare for surgery.

- **Full blood count:** anaemia (iron deficiency or chronic disease), leucocytosis, thrombocytosis as a marker of activity.
- **C-reactive protein and ESR:** CRP correlates better with CD activity than with UC, and is the key number in the third-day assessment of ASUC.
- **Electrolytes, urea, creatinine, magnesium:** hypokalaemia and hypomagnesaemia predispose to toxic dilatation.
- **Albumin:** low albumin indicates severity and predicts colectomy and postoperative complications.
- **Liver function tests:** raised alkaline phosphatase suggests PSC.
- **Stool tests:** culture, microscopy for ova and amoebae, C. difficile toxin on every admission with a flare.
- **Faecal calprotectin:** a neutrophil protein that distinguishes inflammatory from functional bowel disease and monitors activity.
- **Screening before immunosuppression:** HIV, hepatitis B and C, tuberculosis (chest radiograph, interferon gamma release assay or tuberculin test), varicella status.`,
      subsections: [
        {
          title: 'Imaging',
          content: `- **Plain abdominal radiograph:** mandatory on admission with ASUC. Look for colonic dilatation (transverse colon over 5.5–6 cm defines toxic megacolon with systemic toxicity), mucosal islands, thumbprinting, absence of faecal residue in the inflamed colon (a rough guide to extent) and free gas. Small bowel dilatation in ASUC is an adverse sign.
- **Erect chest radiograph:** free subdiaphragmatic gas; a CT is more sensitive in a patient on steroids.
- **CT abdomen and pelvis:** the investigation of choice for an acutely unwell CD patient: abscess, phlegmon, perforation, obstruction.
- **MR enterography:** the preferred cross-sectional study of small bowel CD, showing wall thickening, enhancement, strictures with prestenotic dilatation and fistulae, without radiation; important in young patients who will need repeated imaging.
- **Pelvic MRI:** the gold-standard imaging for perianal fistula, defining tracks, extensions and abscesses in relation to the sphincters.
- **Intestinal ultrasound:** cheap, repeatable and increasingly used by trained operators to assess bowel wall thickness and complications.
- **Barium follow-through:** largely replaced, but still useful where MRI and CT are unavailable.`,
        },
        {
          title: 'Endoscopy and histology',
          content: `Ileocolonoscopy with biopsies from the terminal ileum and every colonic segment (including normal-looking mucosa) is the key diagnostic test. Upper GI endoscopy is added in children and in suspected upper GI CD. Capsule endoscopy assesses the small bowel but should not be used where a stricture is known or suspected unless a dissolvable patency capsule has first passed, because the capsule may impact.

In ASUC, full colonoscopy is dangerous and should be avoided. A gentle unprepared flexible sigmoidoscopy with minimal insufflation confirms the diagnosis, grades severity and allows biopsies for histology and CMV. Biopsy specimens should be labelled by site, and the request form should state any suspicion of tuberculosis so the pathologist performs Ziehl-Neelsen staining.`,
        },
        {
          title: 'Distinguishing intestinal TB from Crohn’s',
          content: `| Feature | Favours tuberculosis | Favours Crohn's disease |
| --- | --- | --- |
| Symptoms | Fever, night sweats, ascites | Perianal disease, longer history |
| Chest | Active or healed pulmonary TB | Normal |
| Ulcers | Transverse, circumferential | Longitudinal, aphthous, cobblestoning |
| Ileocaecal valve | Patulous, gaping | Narrowed or ulcerated |
| Segment length | Usually short, few segments, centred on the ileocaecal region | Longer segments, multiple skip lesions |
| Granulomas | Large, confluent, caseating | Small, sparse, non-caseating |
| CT | Necrotic lymph nodes, ascites | Comb sign, fibrofatty proliferation |
| Microbiology | AFB, GeneXpert or culture positive | Negative |

When the distinction remains uncertain in a high-burden country, a supervised trial of standard anti-tuberculous therapy with reassessment of clinical and endoscopic response at about 2–3 months is an accepted strategy before starting immunosuppression.`,
        },
      ],
    },
    {
      title: 'Medical Therapy the Surgeon Must Understand',
      content: `The surgeon does not usually prescribe maintenance treatment, but must understand the drugs, because they determine the indications for surgery (failure or intolerance), the timing of surgery, and the risk of infection and anastomotic leak.

| Drug class | Examples and typical adult dosing | Use | Surgical relevance |
| --- | --- | --- | --- |
| Aminosalicylates | Mesalazine 2.4–4.8 g/day orally, plus rectal preparations | Induction and maintenance in mild to moderate UC | Little effect on surgical risk |
| Corticosteroids | Prednisolone 40 mg daily orally, tapered over 6–8 weeks; IV hydrocortisone 100 mg 6-hourly or methylprednisolone 60 mg daily in ASUC | Induction only, never maintenance | Prednisolone 20 mg/day or more for over 6 weeks increases infective complications and leak; perioperative steroid cover |
| Thiopurines | Azathioprine 2–2.5 mg/kg/day; check TPMT where available | Steroid-sparing maintenance | Bone marrow suppression, lymphoma, skin cancer |
| Methotrexate | 25 mg weekly IM or SC for induction in CD, then 15 mg weekly for maintenance, with folic acid | CD induction and maintenance | Teratogenic; hepatotoxic |
| Anti-TNF agents | Infliximab 5 mg/kg IV at 0, 2 and 6 weeks then 8-weekly; adalimumab SC | Moderate to severe UC and CD, fistulising CD | Screen for TB and hepatitis B; perioperative effect debated |
| Calcineurin inhibitor | Ciclosporin 2 mg/kg/day IV infusion, with level monitoring | Rescue in ASUC | Nephrotoxicity, seizures with low magnesium or cholesterol |
| Anti-integrin | Vedolizumab IV | UC and CD | Gut-selective |
| Anti-IL-12/23 and anti-IL-23 | Ustekinumab; risankizumab, mirikizumab | CD and UC | No clear increase in surgical complications reported |
| JAK inhibitors | Tofacitinib, upadacitinib | UC (upadacitinib also CD) | Thrombosis and herpes zoster risk |

Doses are indicative of common adult practice; local formularies and current guidelines should be followed, and newer agents are rarely available in Nigerian public hospitals.`,
      subsections: [
        {
          title: 'Perioperative implications',
          content: `- **Steroids:** a patient on more than about 20 mg prednisolone daily is at higher risk of sepsis and anastomotic leak; this is one reason for defunctioning or for a staged operation. Patients on steroids within the previous few months need intravenous hydrocortisone cover at induction and in the early postoperative period, then a gradual taper to avoid adrenal crisis.
- **Anti-TNF agents:** observational data on whether recent infliximab increases complications are conflicting; the large prospective PUCCINI study found no independent association between preoperative anti-TNF exposure and postoperative infection. Most guidelines do not mandate delaying necessary surgery, but they influence the decision to defunction an anastomosis.
- **Thiopurines:** generally continued or briefly paused without major effect on surgical risk.
- **Nutrition:** malnutrition (weight loss over 10% in six months, albumin under 30 g/L) is a strong predictor of complications. Exclusive enteral nutrition for several weeks before elective CD surgery reduced inflammation and postoperative complications in observational studies; parenteral nutrition is used when the gut cannot be used.
- **Thromboprophylaxis:** low molecular weight heparin (for example enoxaparin 40 mg SC daily) for every admitted patient with active IBD, continued after surgery and often extended after discharge following major pelvic surgery.
- **Anaemia:** correct with intravenous iron when time allows; transfuse when needed.`,
        },
      ],
    },
    {
      title: 'Acute Severe Ulcerative Colitis and Toxic Megacolon',
      content: `ASUC is a medical and surgical emergency. Before corticosteroids, mortality from a first severe attack was very high; with modern joint management and timely colectomy, mortality in specialist centres is now around 1% or less. Death today usually results from delayed surgery, perforation, or unrecognised sepsis in a patient masked by steroids.

The standard pathway is as follows.

1. Admit under joint medical and surgical care and confirm severity by Truelove and Witts criteria.
2. Send stool for culture and C. difficile toxin; perform unprepared flexible sigmoidoscopy with biopsies (including CMV).
3. Obtain baseline bloods (FBC, CRP, electrolytes, magnesium, albumin, LFTs) and a plain abdominal radiograph.
4. Start intravenous corticosteroids: hydrocortisone 100 mg 6-hourly or methylprednisolone 60 mg daily.
5. Give intravenous fluids, correct potassium and magnesium, give LMWH thromboprophylaxis, and transfuse if haemoglobin is low.
6. Stop opioids, antidiarrhoeals, anticholinergics and NSAIDs.
7. Keep a stool chart (frequency, consistency, blood) and monitor daily CRP, albumin and abdominal girth or tenderness.
8. Involve the colorectal surgeon and stoma nurse from the first day.
9. Assess response on the third day of IV steroids and decide on rescue therapy or colectomy.`,
      subsections: [
        {
          title: 'The third-day assessment',
          content: `Travis and colleagues (Oxford, 1996) showed that on the third day of intensive treatment, a stool frequency of more than eight a day, or a frequency of three to eight a day with a CRP over 45 mg/L, predicted colectomy in about 85% of patients. Other adverse markers include low albumin, colonic dilatation, mucosal islands and small bowel dilatation on the radiograph, and deep ulceration at endoscopy.

About two thirds of patients respond to IV steroids. A non-responder at day 3 has two options, which should be discussed openly with the patient: rescue medical therapy (infliximab or ciclosporin) or colectomy. The two rescue drugs have similar efficacy in randomised comparison (the CYSIF and CONSTRUCT trials). Infliximab is given at 5 mg/kg IV; because severe colitis loses drug into the stool, some units use an accelerated or higher-dose (10 mg/kg) schedule, although the evidence for this is observational and guidelines differ. Ciclosporin is avoided when serum magnesium or cholesterol is low, in renal impairment and in uncontrolled hypertension. If rescue therapy is chosen, response is reassessed within about 4–7 days; a patient who fails rescue proceeds to colectomy. Sequential rescue (ciclosporin then infliximab or the reverse) carries a higher risk of serious infection and should be confined to specialist centres.`,
        },
        {
          title: 'Indications for emergency colectomy',
          content: `- Failure of IV steroids with refusal or failure of rescue therapy.
- Toxic megacolon that does not improve rapidly (within 24–72 hours) on maximal medical therapy, or that worsens.
- Free or contained perforation.
- Massive haemorrhage requiring repeated transfusion.
- Clinical deterioration at any point: rising pulse, fever, increasing tenderness, peritonism, new dilatation.

Prolonged medical therapy beyond about 7–10 days in a non-responding patient increases postoperative complications without increasing the chance of avoiding colectomy. In the patient on steroids, signs of perforation are masked, so a soft abdomen does not exclude it; a CT should be obtained at a low threshold.`,
        },
        {
          title: 'The operation: subtotal colectomy and ileostomy',
          content: `The emergency operation for ASUC or toxic megacolon is a **subtotal colectomy with end ileostomy**, leaving the rectum (and usually the distal sigmoid) in situ. It removes most of the diseased bowel, is quick, avoids pelvic dissection in a sick, steroid-treated, malnourished patient, preserves the pelvic nerves and planes for a later pouch, and allows the pathologist to examine the whole colon before a final decision between UC and CD.

Key technical points:

- Laparoscopic surgery is feasible in experienced hands and reduces adhesions and wound complications, but open surgery is appropriate when the colon is grossly dilated or perforated.
- Handle a dilated colon gently; perforation during mobilisation contaminates the field. Some surgeons decompress first.
- Divide the mesentery close to the bowel and preserve the superior rectal vessels. Many surgeons also preserve the ileocolic pedicle when a later pouch is planned, to keep options for reach at the second stage; practice varies.
- Rectal stump options: close the rectosigmoid and leave it in the pelvis; bring the closed stump to lie in the subcutaneous layer of the lower wound so that a stump blowout becomes a wound fistula rather than pelvic sepsis; or bring the end out as a mucous fistula. A rectal drainage catheter for several days reduces the risk of stump dehiscence.
- Fashion a spouted end ileostomy in the pre-marked right iliac fossa site.

Never perform an emergency proctectomy or primary pouch in this setting: the morbidity is high, the diagnosis is not yet secure, and the patient's nutrition and immune state are poor.`,
        },
      ],
    },
    {
      title: 'Elective Surgery for Ulcerative Colitis',
      content: `Elective surgery is offered when medical treatment fails to give an acceptable quality of life, when drug side effects are unacceptable, when dysplasia or cancer develops, and in children with growth failure.

| Indication | Comment |
| --- | --- |
| Chronic refractory disease | Persistent symptoms or steroid dependence despite optimal therapy |
| Drug intolerance | Steroid complications, thiopurine toxicity, infections on biologics |
| Dysplasia not amenable to endoscopic resection | Invisible dysplasia, multifocal dysplasia, high-grade dysplasia |
| Colorectal cancer | Oncological resection principles apply |
| Stricture | Treat as malignant until proven otherwise |
| Growth retardation in children | Surgery before puberty can allow catch-up growth |
| Patient preference | An informed choice of surgery over lifelong drugs |

The available operations are compared below.

| Operation | Advantages | Disadvantages | Best suited to |
| --- | --- | --- | --- |
| Total proctocolectomy with permanent end ileostomy | One operation, removes all disease, no pouch problems | Permanent stoma, perineal wound complications, pelvic nerve risk | Older patients, poor sphincter function, patient choice, low-rectal cancer |
| Restorative proctocolectomy with IPAA | Removes all disease, avoids permanent stoma, preserves anal continence | Several operations, pouchitis, frequency, reduced fecundity, pouch failure | Motivated patients with good sphincters and confirmed UC |
| Subtotal colectomy with ileorectal anastomosis | Single operation, no stoma, no pelvic dissection | Retained rectum remains diseased with cancer risk, needs surveillance | Selected patients with relative rectal sparing, young women before childbearing |
| Continent ileostomy (Kock pouch) | Avoids external appliance | High revision rate (valve slippage) | Rarely, after failed IPAA in specialist centres |`,
      subsections: [
        {
          title: 'Restorative proctocolectomy and IPAA',
          content: `The ileal pouch-anal anastomosis, introduced by Parks and Nicholls (1978) and refined with the J-pouch by Utsunomiya, is the operation of choice for most patients with UC who want to avoid a permanent stoma. The colon and rectum are removed, a reservoir is constructed from the terminal ileum and anastomosed to the top of the anal canal, preserving the anal sphincters.

Pouch configurations include the J-pouch (two limbs of ileum about 15–20 cm long, the commonest because it is simple and quick, usually stapled), the S-pouch (three limbs with an efferent spout, giving extra reach but risking evacuation difficulty) and the W-pouch (four limbs, larger capacity, now rarely used).

The anastomosis may be stapled, leaving a short cuff of anorectal transition zone (about 1–2 cm above the dentate line) which gives better function and nocturnal continence, or handsewn after mucosectomy, which removes all at-risk mucosa and is preferred when there is dysplasia or cancer in the lower rectum. Both require surveillance of the remaining cuff or anal transition zone.`,
        },
        {
          title: 'Staging the pouch operation',
          content: `| Strategy | Stage 1 | Stage 2 | Stage 3 |
| --- | --- | --- | --- |
| One-stage | Proctocolectomy and IPAA without stoma | – | – |
| Two-stage | Proctocolectomy, IPAA and loop ileostomy | Ileostomy closure | – |
| Modified two-stage | Subtotal colectomy and end ileostomy | Completion proctectomy and IPAA without loop ileostomy | – |
| Three-stage | Subtotal colectomy and end ileostomy | Completion proctectomy, IPAA and loop ileostomy | Ileostomy closure |

The three-stage approach is standard after emergency colectomy or in patients on high-dose steroids, who are malnourished, or whose diagnosis is uncertain. The two-stage approach with a defunctioning loop ileostomy suits a well, elective patient. A one-stage pouch is reserved for selected low-risk patients in experienced units. Before the loop ileostomy is closed, a contrast pouchogram and examination confirm the pouch is intact.`,
        },
        {
          title: 'Technical principles of the pouch',
          content: `- Dissect the rectum close to the bowel wall (or in the total mesorectal excision plane when cancer is present) to protect the pelvic autonomic nerves; injury causes impotence, retrograde ejaculation and bladder dysfunction.
- Ensure reach: the apex of the pouch must reach the anal canal without tension. Manoeuvres include full mobilisation of the small bowel mesentery to the third part of the duodenum, transverse peritoneal incisions on the mesentery, and selective division of ileocolic or distal superior mesenteric branches while preserving the marginal arcade.
- Test the pouch for leaks by insufflation or saline and inspect the anastomotic doughnuts.
- Use a drain in the pelvis and consider a defunctioning ileostomy, particularly in patients on steroids or with tension.

Functional results in experienced units: about four to seven bowel movements a day and one at night, with good daytime continence in most and minor nocturnal seepage in some. Long-term pouch survival is around 90% at ten years in large series.`,
        },
        {
          title: 'Contraindications and cautions for IPAA',
          content: `- Crohn's disease: established CD is a contraindication in most units because of high rates of pouch fistula and failure; a carefully selected patient with isolated Crohn's colitis and no small bowel or perianal disease may be offered a pouch only after specialist discussion.
- Poor anal sphincter function or previous obstetric injury, assessed clinically and by anorectal physiology.
- Low rectal cancer requiring radiotherapy or with sphincter involvement.
- Advanced age is a relative caution rather than an absolute bar; function depends more on sphincter status than age.
- Obesity and a short, fatty mesentery make reach difficult.
- Women who wish to conceive should be counselled about reduced fecundity after pelvic dissection, discussed later.`,
        },
      ],
    },
    {
      title: 'Surgery for Crohn’s Disease',
      content: `Historically, up to three quarters of patients with Crohn's disease needed at least one operation in their lifetime, and a substantial proportion of those needed a second; population studies suggest that resection rates have fallen with earlier use of immunomodulators and biologics. The principles of Crohn's surgery are:

1. Operate for complications or failure of medical therapy, not for the diagnosis alone.
2. Conserve bowel: resect only the segment causing the problem, with margins of grossly normal bowel; microscopic disease at the margin does not increase recurrence.
3. Use strictureplasty where suitable, particularly for multiple or recurrent jejunoileal strictures and in patients who have already lost bowel.
4. Drain sepsis first, optimise, then operate electively.
5. Be prepared to protect or avoid an anastomosis in the high-risk patient.
6. Plan postoperative prevention of recurrence before the patient leaves hospital.

The landmark trial by Fazio and colleagues (1996) randomised patients undergoing ileocolic resection to limited (2 cm) or extended (12 cm) margins and found no difference in recurrence, establishing the modern minimal-margin approach.`,
      subsections: [
        {
          title: 'Indications for surgery in Crohn’s',
          content: `| Category | Indications |
| --- | --- |
| Failure of medical therapy | Persistent symptoms despite optimal therapy, steroid dependence, drug toxicity |
| Obstruction | Fibrotic stricture with obstructive symptoms or prestenotic dilatation |
| Penetrating disease | Intra-abdominal abscess not settling with drainage, enterocutaneous, enterovesical or enterovaginal fistula |
| Emergencies | Free perforation, massive haemorrhage, toxic colitis, complete obstruction |
| Neoplasia | Dysplasia or cancer of small bowel or colon |
| Children | Growth failure despite optimal medical and nutritional therapy |

Limited (under 40 cm) ileocaecal CD is increasingly treated by early laparoscopic resection as an alternative to biologics. The LIR!C trial (Ponsioen and colleagues, 2017) showed that laparoscopic ileocaecal resection gave quality of life comparable to infliximab in patients with non-stricturing terminal ileitis who had failed conventional therapy, and many patients avoided long-term biologics.`,
        },
        {
          title: 'Ileocaecal resection and anastomosis',
          content: `Ileocaecal (ileocolic) resection is the commonest Crohn's operation. The diseased terminal ileum and caecum are resected with a short margin of grossly normal bowel. Because the mesentery is thick and friable, it is divided close to the bowel with secure ligation or energy devices; a radical mesenteric excision is not needed for benign disease, although there is ongoing research into whether including more mesentery reduces recurrence.

Anastomotic options:
- **Stapled side-to-side (functional end-to-end):** wide, commonly used; meta-analyses suggest fewer leaks than handsewn end-to-end.
- **Handsewn end-to-end or end-to-side:** acceptable in experienced hands.
- **Kono-S anastomosis:** an antimesenteric, handsewn functional end-to-end anastomosis with a supporting column, designed to reduce recurrence; early trials are encouraging.

The decision to anastomose, defunction or create an end stoma depends on risk factors: preoperative abscess or fistula, steroids, malnutrition, low albumin, anaemia, smoking and emergency surgery. With several risk factors, a primary anastomosis with a proximal loop ileostomy, or a split stoma, is safer than a primary anastomosis alone.`,
        },
        {
          title: 'Strictureplasty',
          content: `Strictureplasty widens the lumen without removing bowel and is the clearest example of the bowel-sparing principle. It is used for short fibrotic jejunoileal strictures, multiple strictures, recurrent stricture at a previous anastomosis, and patients with a short bowel or at risk of it. Recurrence at strictureplasty sites is comparable to that after resection, and cancer at a strictureplasty site is rare but reported, so the stricture should be biopsied if it looks suspicious.

| Type | Stricture length | Technique |
| --- | --- | --- |
| Heineke-Mikulicz | Short, up to about 10 cm | Longitudinal antimesenteric incision closed transversely |
| Finney | Intermediate, about 10–20 cm | Bowel folded into a U and a side-to-side anastomosis created |
| Michelassi (side-to-side isoperistaltic) | Long, over about 20 cm or several close strictures | Segment divided in the middle, two limbs overlapped and anastomosed side to side |

Contraindications are free perforation, an abscess or phlegmon at the stricture, a fistula entering the segment, suspected malignancy, a long stricture under tension, multiple strictures in a short segment better treated by resection, and severe malnutrition. Strictureplasty is rarely used in the colon because of the cancer risk; colonic strictures are usually resected. Endoscopic balloon dilatation is an alternative for short (under about 5 cm), accessible, straight strictures, particularly anastomotic ones.`,
        },
        {
          title: 'Abscess, phlegmon and fistula',
          content: `An intra-abdominal abscess in CD should first be drained percutaneously under CT or ultrasound guidance, with antibiotics, nutritional support and avoidance of new immunosuppression. This converts an emergency laparotomy (with a high stoma rate) into a planned elective resection several weeks later, with a higher chance of a primary anastomosis. Small abscesses under about 3 cm may settle with antibiotics alone.

Fistulae in CD are named by the organs they connect. An enteroenteric fistula between two loops of small bowel may be asymptomatic and need no operation unless it causes bypass and malabsorption. Enterovesical fistula presents with pneumaturia, faecaluria and recurrent urinary infection; surgery is usually indicated, resecting the diseased bowel and closing the bladder defect with catheter drainage. Enterocutaneous fistulae are managed by the SNAP principles (sepsis control, nutrition, anatomy defined, procedure planned), with definitive surgery delayed until the patient is well. The source bowel is resected, while the organ that is secondarily involved (bladder, sigmoid, vagina) is usually repaired rather than removed.`,
        },
        {
          title: 'Crohn’s colitis and other sites',
          content: `- **Segmental colitis:** segmental colectomy is acceptable when only one or two segments are diseased, with a higher recurrence rate than total colectomy.
- **Extensive colitis with rectal sparing:** subtotal or total colectomy with ileorectal anastomosis can preserve continence for many years.
- **Colitis with severe rectal and perianal disease:** total proctocolectomy with permanent end ileostomy. An intersphincteric proctectomy reduces the risk of a non-healing perineal wound.
- **Gastroduodenal CD:** strictures are usually treated by endoscopic dilatation; bypass (gastrojejunostomy) or strictureplasty is rarely needed.
- **Diffuse jejunoileitis:** multiple strictureplasties to avoid short bowel.
- **Emergency toxic Crohn's colitis:** subtotal colectomy with end ileostomy, as for UC.`,
        },
        {
          title: 'Postoperative recurrence and prevention',
          content: `After an ileocolic resection, endoscopic recurrence at the neo-terminal ileum occurs in most patients within one year if no preventive therapy is given, and endoscopic findings precede clinical relapse. Rutgeerts and colleagues (1990) graded this:

| Rutgeerts score | Endoscopic findings | Significance |
| --- | --- | --- |
| i0 | No lesions | Low risk |
| i1 | Up to five aphthous ulcers | Low risk |
| i2 | More than five aphthous ulcers, or lesions confined to the anastomosis | Intermediate |
| i3 | Diffuse aphthous ileitis with inflamed mucosa | High risk of clinical recurrence |
| i4 | Diffuse inflammation with large ulcers, nodules or narrowing | Highest risk |

The POCER trial (De Cruz and colleagues, 2015) showed that ileocolonoscopy at six months after surgery, with treatment escalation for recurrence, reduced endoscopic recurrence compared with conventional care. Risk factors for recurrence include smoking, penetrating disease, perianal disease, previous resection and young age at onset. Smoking cessation is the single most effective preventive measure under the patient's own control. High-risk patients usually start a thiopurine or a biologic soon after surgery.`,
        },
      ],
    },
    {
      title: 'Perianal Crohn’s Disease',
      content: `Perianal disease affects about a quarter to a third of patients with CD over the course of the disease and is commoner with colonic and rectal involvement. It includes skin tags, fissures, ulcers, abscesses, fistulae, rectovaginal fistulae and anorectal strictures. It causes pain, discharge and incontinence, and has a major impact on quality of life and sexual function. The guiding principle is to control sepsis, preserve the sphincters and use medical therapy to promote healing; aggressive cutting surgery in active proctitis leads to non-healing wounds and incontinence.

Fistulae are described anatomically by the Parks classification (intersphincteric, transsphincteric, suprasphincteric, extrasphincteric, plus superficial) and practically as simple or complex.

| Simple fistula | Complex fistula |
| --- | --- |
| Low (superficial, low intersphincteric or low transsphincteric) | High (high transsphincteric, suprasphincteric, extrasphincteric) |
| Single external opening | Multiple external openings |
| No abscess | Associated abscess or extension |
| No rectovaginal connection | Rectovaginal fistula |
| No anorectal stricture | Anorectal stricture |
| Rectum not inflamed | Active proctitis |`,
      subsections: [
        {
          title: 'Assessment',
          content: `- **Pelvic MRI:** defines the anatomy of tracks and occult abscesses before any intervention, and is the gold standard; endoanal ultrasound is an alternative in experienced hands.
- **Examination under anaesthesia (EUA):** the surgeon's definitive assessment, combined with abscess drainage and seton placement. Gentle probing only; never create false tracks.
- **Endoscopy:** sigmoidoscopy or colonoscopy to assess rectal inflammation, which governs healing potential and the choice of definitive repair.
- **Sphincter function:** document continence and, if available, anorectal physiology before any division of muscle.`,
        },
        {
          title: 'Stepwise management',
          content: `1. Drain any abscess promptly through an incision close to the anal verge, keeping the potential fistula track short.
2. At EUA, place a loose (non-cutting) draining seton through each complex track. The seton keeps the track open, prevents recurrent abscess and protects the sphincter.
3. Start or optimise medical therapy: antibiotics (metronidazole or ciprofloxacin) for symptom control, then an anti-TNF agent (infliximab or adalimumab) with or without a thiopurine as the mainstay of fistula healing. Present and colleagues (1999) and the ACCENT II trial (Sands and colleagues, 2004) established infliximab for induction and maintenance of fistula closure.
4. Remove setons once the proctitis is controlled and the tracks have dried, usually after the induction course of biologics.
5. Consider definitive repair only in quiescent disease: fistulotomy for simple low fistulae without proctitis; endorectal advancement flap, ligation of the intersphincteric fistula tract (LIFT) or other sphincter-sparing techniques for complex fistulae; local injection of mesenchymal stem cells has been studied in specialist centres.
6. For refractory, disabling disease, offer faecal diversion (loop ileostomy or colostomy), which relieves symptoms in most but restores continuity in only a minority; proctectomy with permanent stoma is the final option.

Skin tags should generally be left alone, because excision in CD can leave non-healing wounds. Fissures in CD are often painless, eccentric and broad based, and are managed medically rather than by sphincterotomy. Anorectal strictures may be dilated gently, but severe strictures with proctitis often end in proctectomy.`,
        },
        {
          title: 'Rectovaginal fistula in Crohn’s',
          content: `Rectovaginal fistula is distressing and difficult. Low fistulae with minimal symptoms may be managed medically. Repair (advancement flap, transperineal repair, or interposition of gracilis or labial fat in recurrent cases) is attempted only when the rectum is not inflamed, often under a defunctioning stoma. Obstetric injury must be distinguished from Crohn's fistula, because the treatment differs. Patients should be warned that recurrence is common and that more than one procedure may be needed.`,
        },
      ],
    },
    {
      title: 'Stomas, Pouch Problems and Other Complications',
      content: `IBD surgery has specific complications in addition to the general risks of bowel surgery (leak, bleeding, wound infection, ileus, adhesive obstruction, venous thromboembolism).

| Complication | Typical setting | Key management points |
| --- | --- | --- |
| Rectal stump blowout | After subtotal colectomy | Rectal drainage tube, subcutaneous stump placement, CT and drainage |
| High-output ileostomy | Early after surgery, short bowel | Restrict hypotonic fluids, oral rehydration solution, loperamide, PPI, magnesium and sodium replacement |
| Pelvic sepsis after IPAA | Leak from pouch-anal anastomosis or pouch staple lines | CT, drainage (radiological or transanal), defunctioning; major cause of pouch failure |
| Anastomotic stricture or pouch-vaginal fistula | After IPAA, often after a leak or in unrecognised Crohn's | Digital or Hegar dilatation for a web-like stricture; fistula needs MRI, defunctioning and specialist repair |
| Pouchitis | Months to years after IPAA | Antibiotics; exclude CMV, C. difficile, Crohn's of the pouch |
| Cuffitis | Retained rectal cuff after stapled IPAA | Topical mesalazine or steroids |
| Pouch failure | Sepsis, Crohn's, poor function | Excision or permanent defunctioning |
| Perineal wound non-healing | After proctectomy, especially CD | Intersphincteric dissection, flap closure if chronic |
| Sexual and urinary dysfunction | Pelvic dissection | Close rectal dissection, counselling, treatment of erectile dysfunction |
| Short bowel syndrome | Repeated CD resections | Nutritional support, intestinal rehabilitation |
| Recurrent Crohn's | Anastomosis | Endoscopic surveillance, prophylactic therapy |`,
      subsections: [
        {
          title: 'Stoma care in IBD',
          content: `The ileostomy should be sited preoperatively by a stoma nurse or trained surgeon, with the patient sitting, standing and lying, away from skin creases, scars, bony prominences and the belt line, and within the rectus abdominis muscle to reduce herniation. An ileostomy should be spouted about 2–3 cm so that the corrosive effluent drains into the appliance rather than onto the skin.

Early complications include ischaemia, retraction, peristomal skin excoriation and high output. Late complications include parastomal hernia, prolapse, stenosis and peristomal pyoderma gangrenosum. High output (above about 1.5–2 litres a day) causes dehydration, hyponatraemia, hypomagnesaemia and acute kidney injury; patients should restrict plain water and hypotonic drinks, take an oral rehydration solution with a sodium content of about 90 mmol/L or more, and use loperamide before meals. In Nigeria the cost and supply of stoma appliances are real concerns that must be discussed with the patient before surgery.`,
        },
        {
          title: 'Pouchitis and other pouch disorders',
          content: `Pouchitis is idiopathic inflammation of the ileal reservoir and is the commonest long-term complication of IPAA; up to about half of patients experience at least one episode over long follow-up. It is commoner in patients with PSC and extraintestinal manifestations. It presents with increased frequency, urgency, incontinence, cramping, bleeding and sometimes fever.

Diagnosis requires pouch endoscopy with biopsy, because symptoms alone are unreliable and the differential includes cuffitis, irritable pouch syndrome, Crohn's disease of the pouch, infection (C. difficile, CMV), ischaemia and pouch outlet obstruction. Acute pouchitis usually responds to ciprofloxacin or metronidazole for about two weeks. Chronic antibiotic-dependent or refractory pouchitis may need prolonged or combination antibiotics, probiotics, or biologics.

Persistent perianal fistulae, strictures of the pre-pouch ileum or granulomas on pouch biopsy suggest Crohn's disease of the pouch. Pouch failure (excision or permanent diversion) occurs in roughly 5–10% at ten years, most often from pelvic sepsis, Crohn's disease, poor function or refractory pouchitis.`,
        },
        {
          title: 'Short bowel syndrome',
          content: `Short bowel syndrome results when the remaining small bowel cannot maintain nutrition and hydration without support. As a rough guide, intestinal failure is likely with less than about 100 cm of small bowel and an end jejunostomy, or less than about 50–60 cm with the colon in continuity; the presence of the colon, the ileocaecal region and the ileum improve absorption. Consequences include dehydration, electrolyte loss, malnutrition, vitamin B12 and fat-soluble vitamin deficiency, gallstones, oxalate renal stones (with colon in continuity) and complications of parenteral nutrition. Management is in an intestinal failure unit: fluid and electrolyte control, oral rehydration, antimotility and antisecretory drugs, nutritional support (enteral or parenteral), GLP-2 analogues such as teduglutide in selected patients, autologous reconstruction and, rarely, intestinal transplantation. The best treatment is prevention by bowel-sparing surgery.`,
        },
      ],
    },
    {
      title: 'Cancer Risk and Surveillance',
      content: `Long-standing colitis, whether UC or Crohn's colitis, increases the risk of colorectal cancer. Risk rises with duration of disease (becoming relevant after about 8–10 years), extent (extensive colitis greater than left-sided; proctitis alone carries little added risk), severity of chronic inflammation, PSC (the strongest single risk factor), a family history of colorectal cancer, post-inflammatory pseudopolyps and strictures. The absolute risk has fallen in recent decades, probably because of better inflammation control, surveillance and timely colectomy.

Colitis-associated cancer differs from sporadic cancer: it arises from flat or subtle dysplasia, is often multifocal and occurs at a younger age. Surveillance colonoscopy is therefore recommended from about 8 years after the onset of symptoms in patients with colitis involving more than the rectum, at intervals stratified by risk (annually for high risk such as PSC or recent dysplasia, less often for lower risk). Patients with PSC begin surveillance at the diagnosis of PSC. Surveillance is best performed during remission, using high-definition chromoendoscopy or targeted biopsies, according to the SCENIC international consensus (2015).`,
      subsections: [
        {
          title: 'Managing dysplasia',
          content: `| Finding | Usual management |
| --- | --- |
| Visible dysplasia, endoscopically resectable with clear margins | Endoscopic resection and continued close surveillance |
| Visible dysplasia not resectable | Colectomy |
| Invisible high-grade dysplasia (confirmed by a second GI pathologist) | Colectomy |
| Invisible low-grade dysplasia | Repeat chromoendoscopy by an expert; discuss colectomy, especially if multifocal |
| Colonic stricture in UC | Assume malignancy; colectomy usually advised |
| Colitis-associated cancer | Oncological proctocolectomy; IPAA possible for colonic cancer in selected cases |

After IPAA, the anal transition zone or cuff, and the pouch itself, carry a small risk of dysplasia, particularly where dysplasia or cancer was present in the original specimen or in PSC, and these patients need pouch surveillance. After ileorectal anastomosis the rectum needs lifelong surveillance. Small bowel adenocarcinoma is a rare complication of long-standing small bowel CD, and anal or fistula-associated carcinoma may arise in chronic perianal CD; any change in a long-standing fistula should prompt biopsy.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Pregnancy, the Elderly',
      content: `Some patient groups change the balance of decisions in IBD surgery.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `Paediatric IBD is more often extensive and aggressive. Growth failure, delayed puberty and reduced bone density are central concerns. Exclusive enteral nutrition (a polymeric formula as the sole diet for about 6–8 weeks) is first-line induction therapy for paediatric CD in many guidelines, avoiding steroids. Surgery should be timed to allow catch-up growth before epiphyseal fusion; a limited ileocaecal resection in an adolescent with localised disease and growth failure can transform growth and well-being. Very early onset IBD should prompt immunological and genetic assessment. Transition from paediatric to adult services is a vulnerable period for disengagement and needs planning.`,
        },
        {
          title: 'Pregnancy and fertility',
          content: `Active disease at conception is the main determinant of adverse pregnancy outcome, so the aim is remission before conception and maintenance of effective therapy during pregnancy; most IBD drugs (5-ASA, thiopurines, anti-TNF agents) are continued, while methotrexate is teratogenic and must be stopped well before conception.

Pelvic dissection for IPAA causes tubal adhesions and reduces female fecundity substantially compared with medical treatment; laparoscopic surgery appears to reduce this effect. Options for a young woman who wishes to conceive include deferring proctectomy (leaving the rectal stump after subtotal colectomy until her family is complete), colectomy with ileorectal anastomosis where the rectum allows, or proceeding with IPAA and assisted reproduction if needed.

Mode of delivery: vaginal delivery is usually acceptable after IPAA, but many units advise caesarean section to protect the sphincters of a woman with a pouch, and caesarean section is generally recommended in active perianal CD. Surgery during pregnancy, for example for ASUC failing medical therapy, carries risk to the fetus, but the risk from untreated fulminant colitis is greater; subtotal colectomy with ileostomy is the operation, ideally in the second trimester, with obstetric involvement.`,
        },
        {
          title: 'The elderly',
          content: `Late-onset IBD is often milder in extent but older patients tolerate severe colitis and sepsis poorly, have more comorbidity and polypharmacy, and are at greater risk of steroid complications, infection on immunosuppression and venous thromboembolism. Mortality from ASUC rises steeply with age, so the threshold for timely colectomy should be lower, not higher. The differential diagnosis must include ischaemic colitis, diverticular colitis, microscopic colitis and cancer. Sphincter function, not age itself, guides the choice between a pouch and a permanent ileostomy; many older patients choose a permanent ileostomy as the simpler and more reliable option.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `IBD care in Nigeria takes place where colonoscopy, MRI, histopathology turnaround, biologics, therapeutic drug monitoring, parenteral nutrition and stoma appliances are limited or expensive and often paid for out of pocket. Good surgical judgement can still deliver safe care.

- **Diagnose carefully:** exclude tuberculosis, amoebiasis, schistosomiasis and HIV-related infection before steroids. Where diagnosis remains uncertain, a supervised anti-tuberculous trial is reasonable, but set a date to reassess and do not let it delay surgery in a deteriorating patient.
- **Use what works and is affordable:** sulfasalazine and mesalazine, oral and IV steroids, azathioprine and methotrexate remain effective. Biologics may be accessible through patient support programmes or private funding; screen for TB and hepatitis B first.
- **Recognise ASUC early:** the Truelove and Witts criteria and the third-day assessment need only a stool chart, a pulse, a temperature, a haemoglobin, a CRP or ESR and a plain radiograph, all available in most hospitals.
- **Do not delay colectomy:** where rescue therapy is unavailable or unaffordable, a non-responder at day 3 should proceed to subtotal colectomy, which is safe, simple and saves lives.
- **Favour staged surgery:** subtotal colectomy and ileostomy can be done in any general surgical unit; a pouch is best done later by a surgeon with regular pouch experience, through referral if necessary.
- **Plan the stoma:** involve a stoma nurse or trained nurse, counsel the patient and family about appliance supply and cost, and teach skin care and high-output management.
- **Nutrition:** use oral supplements and nasogastric enteral feeding, which are cheaper and safer than parenteral nutrition, to optimise patients before elective Crohn's surgery.
- **Keep records and refer:** build an IBD register in the department, discuss cases at a joint gastroenterology and surgery meeting, and refer complex perianal disease, pouch problems and intestinal failure to centres with experience.`,
      subsections: [
        {
          title: 'When the diagnosis is made at laparotomy',
          content: `A surgeon may open a patient for presumed appendicitis, typhoid perforation or intestinal obstruction and find thickened terminal ileum with fat wrapping. The correct actions are: if the appendix and caecal base are normal, an appendicectomy may be performed to avoid future diagnostic confusion, although it is not obligatory; do not resect inflamed but uncomplicated ileal CD found incidentally, because the patient has had no work-up, no medical treatment and no consent for a bowel resection (planned early resection, as in LIR!C, is a different situation); take a lymph node or serosal biopsy if tuberculosis is in the differential; resect only if there is perforation, obstruction or abscess; and document the findings carefully. When the bowel is perforated in a sick patient, a resection with end ileostomy, or exteriorisation, is safer than a primary anastomosis.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Ulcerative colitis is a continuous mucosal disease of the rectum and colon; Crohn's disease is patchy, transmural and can involve any part of the gut. This difference determines the surgical strategy.`,
    `Proctocolectomy cures the intestinal disease of UC; surgery for Crohn's disease is never curative, so it treats complications while conserving bowel.`,
    `IBD is uncommon but increasingly reported in Nigeria; intestinal tuberculosis, amoebiasis and other infections must be excluded before steroids or biologics.`,
    `Acute severe UC is defined by six or more bloody stools a day plus a sign of systemic toxicity (Truelove and Witts) and is managed jointly by physicians and surgeons from the first day.`,
    `On the third day of IV steroids, more than eight stools a day, or three to eight with a CRP over 45 mg/L, predicts colectomy in most patients; rescue therapy or colectomy must then be decided.`,
    `The emergency operation for fulminant colitis or toxic megacolon is subtotal colectomy with end ileostomy, leaving the rectum; never an emergency pouch or proctectomy.`,
    `Restorative proctocolectomy with ileal J-pouch anal anastomosis is the elective operation of choice for most UC patients who wish to avoid a permanent stoma, usually performed in two or three stages.`,
    `In Crohn's disease, resect with margins of grossly normal bowel only; wider margins do not reduce recurrence. Strictureplasty preserves length for short fibrotic strictures.`,
    `Drain Crohn's abscesses percutaneously first, optimise nutrition, then perform elective resection; defunction or avoid an anastomosis in high-risk patients.`,
    `Perianal Crohn's disease is managed by MRI, EUA, abscess drainage, loose setons and anti-TNF therapy; avoid fistulotomy of complex fistulae and excision of skin tags.`,
    `Pouchitis is the commonest long-term complication of IPAA and usually responds to ciprofloxacin or metronidazole; refractory pouch inflammation should raise the question of Crohn's disease.`,
    `Long-standing extensive colitis and PSC increase colorectal cancer risk; surveillance colonoscopy starts about eight years after symptom onset, and invisible high-grade dysplasia is an indication for colectomy.`,
    `Every admitted patient with active IBD needs pharmacological thromboprophylaxis, even with rectal bleeding.`,
  ],

  examTips: [
    `Draw the UC versus Crohn's table from memory: site, rectal involvement, continuity, depth, granulomas, fistulae, perianal disease, smoking and the effect of surgery. It is a favourite short-answer and viva question.`,
    `When asked about the emergency operation for toxic megacolon, say "subtotal colectomy with end ileostomy, preserving the rectum" and explain why: safe, quick, keeps the pouch option and allows histological diagnosis.`,
    `Quote the Truelove and Witts criteria and the Oxford third-day rule with numbers; examiners expect "more than eight stools, or three to eight with CRP over 45".`,
    `In a Crohn's viva, always state the principle first: "surgery is not curative, so conserve bowel and treat the complication", then give the operation.`,
    `Know the three strictureplasty types by stricture length and the contraindications; a candidate who offers strictureplasty for a stricture with an abscess or suspected cancer fails the question.`,
    `For perianal Crohn's, the sequence is MRI, EUA, drain, loose seton, biologic, then consider repair in quiescent disease; mention that skin tags are left alone.`,
    `In Nigerian examinations, always mention exclusion of intestinal tuberculosis and amoebiasis before immunosuppression, and the dangers of steroids in undiagnosed TB.`,
  ],

  clinicalPearls: [
    `A soft abdomen in a patient on high-dose steroids does not exclude perforation; tachycardia, rising CRP or new dilatation should prompt CT and a surgical decision.`,
    `The most dangerous drugs in ASUC are the ones that seem kind: opioids, loperamide and anticholinergics can precipitate toxic dilatation.`,
    `Fat wrapping on the bowel at laparotomy is virtually diagnostic of Crohn's disease; caseating granulomas and necrotic nodes point to tuberculosis.`,
    `Placing the closed rectal stump in the subcutaneous layer of the lower wound turns a potentially lethal pelvic stump blowout into a manageable wound fistula.`,
    `Before building a pouch, read the colectomy histology again; a diagnosis changed to Crohn's disease is the most important reason to stop.`,
    `Mark the stoma site before every IBD operation, including emergencies where time allows; a badly sited ileostomy ruins quality of life for years.`,
    `An abscess drained percutaneously today is an elective resection with a primary anastomosis in six weeks; an emergency laparotomy for the same abscess often ends with a stoma.`,
    `A long-standing perianal fistula that changes character, becomes hard or bleeds should be biopsied for carcinoma.`,
  ],

  commonMistakes: [
    `Starting corticosteroids for presumed IBD without excluding intestinal tuberculosis, amoebic colitis and C. difficile infection.`,
    `Continuing failed medical therapy in ASUC beyond the third-day assessment and rescue window, so that the patient reaches colectomy septic, malnourished and at higher risk of death.`,
    `Performing full colonoscopy or barium enema in acute severe colitis, which can precipitate perforation or toxic megacolon.`,
    `Performing an emergency proctectomy or primary pouch in fulminant colitis instead of a subtotal colectomy with end ileostomy.`,
    `Taking wide margins in Crohn's resections or resecting every inflamed segment found at laparotomy, which leads over the years to short bowel syndrome.`,
    `Laying open a complex perianal Crohn's fistula or excising skin tags, causing incontinence or non-healing wounds.`,
    `Omitting thromboprophylaxis in an admitted IBD patient because of rectal bleeding.`,
    `Forgetting perioperative steroid cover in a patient recently on corticosteroids, risking adrenal crisis after surgery.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Lamb CA, Kennedy NA, Raine T, et al. British Society of Gastroenterology consensus guidelines on the management of inflammatory bowel disease in adults. Gut. 2019;68(Suppl 3):s1–s106.`,
    `Spinelli A, Bonovas S, Burisch J, et al. ECCO guidelines on therapeutics in ulcerative colitis: surgical treatment. Journal of Crohn's and Colitis. 2022;16(2):179–189.`,
    `Adamina M, Bonovas S, Raine T, et al. ECCO guidelines on therapeutics in Crohn's disease: surgical treatment. Journal of Crohn's and Colitis. 2020;14(2):155–168.`,
    `Truelove SC, Witts LJ. Cortisone in ulcerative colitis: final report on a therapeutic trial. British Medical Journal. 1955;2(4947):1041–1048.`,
    `Travis SP, Farrant JM, Ricketts C, et al. Predicting outcome in severe ulcerative colitis. Gut. 1996;38(6):905–910.`,
    `Satsangi J, Silverberg MS, Vermeire S, Colombel JF. The Montreal classification of inflammatory bowel disease: controversies, consensus, and implications. Gut. 2006;55(6):749–753.`,
    `Fazio VW, Marchetti F, Church M, et al. Effect of resection margins on the recurrence of Crohn's disease in the small bowel: a randomized controlled trial. Annals of Surgery. 1996;224(4):563–571.`,
    `Rutgeerts P, Geboes K, Vantrappen G, et al. Predictability of the postoperative course of Crohn's disease. Gastroenterology. 1990;99(4):956–963.`,
    `De Cruz P, Kamm MA, Hamilton AL, et al. Crohn's disease management after intestinal resection: a randomised trial (POCER). Lancet. 2015;385(9976):1406–1417.`,
    `Ponsioen CY, de Groof EJ, Eshuis EJ, et al. Laparoscopic ileocaecal resection versus infliximab for terminal ileitis in Crohn's disease (LIR!C): a randomised controlled, open-label, multicentre trial. Lancet Gastroenterology and Hepatology. 2017;2(11):785–792.`,
    `Sands BE, Anderson FH, Bernstein CN, et al. Infliximab maintenance therapy for fistulizing Crohn's disease (ACCENT II). New England Journal of Medicine. 2004;350(9):876–885.`,
    `Laine L, Kaltenbach T, Barkun A, et al. SCENIC international consensus statement on surveillance and management of dysplasia in inflammatory bowel disease. Gastroenterology. 2015;148(3):639–651.`,
    `Parks AG, Nicholls RJ. Proctocolectomy without ileostomy for ulcerative colitis. British Medical Journal. 1978;2(6130):85–88.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old man with known extensive ulcerative colitis is admitted with 10 bloody stools a day, pulse 108 per minute, temperature 38.1 °C and haemoglobin 9.8 g/dL. Stool for C. difficile toxin is negative. Which is the most appropriate initial treatment?`,
      options: [
        `Oral prednisolone 40 mg daily and review in clinic in two weeks`,
        `Intravenous hydrocortisone 100 mg 6-hourly with fluids, electrolyte correction and LMWH thromboprophylaxis`,
        `Immediate subtotal colectomy with end ileostomy`,
        `Oral loperamide and codeine to reduce stool frequency`,
        `Colonoscopy to the caecum to define the extent of disease`,
      ],
      correctAnswer: 1,
      explanation: `He meets Truelove and Witts criteria for acute severe UC, so first-line treatment is intravenous corticosteroid with supportive care and thromboprophylaxis, under joint medical and surgical review. Oral steroids as an outpatient are inadequate for severe disease. Immediate colectomy is not indicated without perforation, haemorrhage or toxic megacolon, because about two thirds respond to IV steroids. Antidiarrhoeals and opioids risk toxic dilatation, and full colonoscopy in ASUC risks perforation; an unprepared flexible sigmoidoscopy is sufficient.`,
    },
    {
      id: 'q2',
      question: `A 31-year-old woman with acute severe UC is on the third day of intravenous methylprednisolone. She is passing 6 bloody stools a day, her CRP is 62 mg/L and albumin 28 g/L. The abdomen is soft and the radiograph shows a transverse colon of 4.5 cm. What is the best interpretation and next step?`,
      options: [
        `She is responding; switch to oral prednisolone and plan discharge`,
        `Continue intravenous steroids unchanged for another 10 days`,
        `Add oral mesalazine and repeat the assessment in a week`,
        `She is unlikely to respond to steroids alone; discuss rescue therapy with infliximab or ciclosporin versus colectomy`,
        `Perform an urgent laparotomy for toxic megacolon`,
      ],
      correctAnswer: 3,
      explanation: `By the Oxford third-day criteria, three to eight stools a day with a CRP over 45 mg/L predicts colectomy in about 85% of patients, so she needs a decision on rescue medical therapy or surgery now. She has not responded, so discharge is wrong. Prolonging failed steroids increases postoperative risk without improving the chance of avoiding surgery. Adding mesalazine is not a rescue strategy. A colon of 4.5 cm is not toxic megacolon and laparotomy is not yet indicated.`,
    },
    {
      id: 'q3',
      question: `A 22-year-old woman with fulminant ulcerative colitis has failed intravenous steroids and infliximab. She is tachycardic, febrile and on prednisolone equivalent of 60 mg daily, with albumin 24 g/L. She hopes to avoid a permanent stoma in the future. Which operation is most appropriate now?`,
      options: [
        `Subtotal colectomy with end ileostomy, leaving the rectal stump`,
        `Restorative proctocolectomy with ileal J-pouch and loop ileostomy`,
        `Total proctocolectomy with permanent end ileostomy`,
        `Subtotal colectomy with primary ileorectal anastomosis`,
        `Loop ileostomy alone to rest the colon`,
      ],
      correctAnswer: 0,
      explanation: `In a sick, malnourished patient on high-dose steroids, subtotal colectomy with end ileostomy removes most of the disease safely, avoids pelvic dissection and preserves the option of a later pouch once histology confirms UC. A primary pouch or proctectomy in this state carries high morbidity and risks the pelvic nerves. A permanent proctocolectomy denies her future choice. An ileorectal anastomosis into an inflamed rectum in a septic patient on steroids is likely to leak, and loop ileostomy alone does not treat fulminant colitis.`,
    },
    {
      id: 'q4',
      question: `During subtotal colectomy for toxic megacolon, the surgeon is concerned about the risk of rectal stump dehiscence. Which technique most reduces the danger of pelvic sepsis from the stump?`,
      options: [
        `Excising the rectum at the same operation`,
        `Oversewing the stump and leaving it deep in the pelvis without a drain`,
        `Placing the closed rectosigmoid stump in the subcutaneous layer of the lower wound, or as a mucous fistula, with transanal rectal drainage`,
        `Performing a primary colorectal anastomosis`,
        `Irrigating the rectal stump with povidone iodine daily`,
      ],
      correctAnswer: 2,
      explanation: `Bringing the closed rectosigmoid to the subcutaneous layer, or as a mucous fistula, means that a dehiscence presents as a wound discharge rather than pelvic sepsis, and a rectal drainage catheter decompresses the stump. Proctectomy in the acute setting adds morbidity and nerve risk. A deep pelvic stump without these measures is exactly the arrangement that causes pelvic abscess when it leaks. A primary anastomosis in this situation is unsafe, and antiseptic irrigation has no proven role.`,
    },
    {
      id: 'q5',
      question: `A 29-year-old teacher with ulcerative colitis had a subtotal colectomy and end ileostomy 6 months ago. Histology confirms UC. She is well, off steroids, has normal anal sphincter function and wishes to avoid a permanent stoma. What is the most appropriate next operation?`,
      options: [
        `Ileorectal anastomosis into the retained rectum`,
        `Completion proctectomy with permanent ileostomy`,
        `Continent Kock ileostomy`,
        `No further surgery; leave the rectal stump indefinitely without surveillance`,
        `Completion proctectomy with ileal J-pouch anal anastomosis, usually with a temporary loop ileostomy`,
      ],
      correctAnswer: 4,
      explanation: `After a first-stage subtotal colectomy, a well patient with confirmed UC and good sphincters is the ideal candidate for completion proctectomy and IPAA, with a loop ileostomy in the classic three-stage approach. An ileorectal anastomosis leaves diseased rectum with ongoing inflammation and cancer risk, and is rarely suitable after severe colitis. Permanent ileostomy is an option but does not meet her wish. The Kock pouch has high revision rates and is reserved for special cases. An unsurveyed rectal stump remains at risk of cancer and proctitis.`,
    },
    {
      id: 'q6',
      question: `A patient is being counselled before restorative proctocolectomy with IPAA. Which statement best describes the expected long-term outcome in an experienced unit?`,
      options: [
        `About four to seven bowel actions a day with good daytime continence, and pouch survival around 90% at ten years`,
        `One or two formed stools a day with no risk of nocturnal seepage`,
        `Pouchitis is rare, occurring in under 2% of patients`,
        `About 40% of pouches fail within five years`,
        `Function is normal, so cancer surveillance is never needed`,
      ],
      correctAnswer: 0,
      explanation: `Typical results are four to seven bowel movements a day, often with one at night, good daytime continence and some minor nocturnal seepage, with roughly 90% pouch survival at ten years. One or two stools a day is unrealistic for a pouch. Pouchitis is common, affecting up to about half of patients over long follow-up. A 40% early failure rate overstates the risk, and the anal transition zone or pouch still needs surveillance in higher-risk patients such as those with prior dysplasia or PSC.`,
    },
    {
      id: 'q7',
      question: `Two years after a stapled ileal J-pouch for UC, a 35-year-old man reports 12 stools a day, urgency, cramps and low-grade fever. Pouch endoscopy shows diffuse inflammation of the pouch mucosa; biopsies show no granulomas, and CMV and C. difficile tests are negative. What is the most appropriate first treatment?`,
      options: [
        `Pouch excision with permanent ileostomy`,
        `Topical mesalazine suppositories to the anal transition zone`,
        `A two-week course of ciprofloxacin or metronidazole`,
        `High-dose oral prednisolone for eight weeks`,
        `Urgent laparotomy for pelvic sepsis`,
      ],
      correctAnswer: 2,
      explanation: `This is acute pouchitis, confirmed endoscopically with infection excluded, and first-line treatment is a short course of ciprofloxacin or metronidazole, to which most patients respond. Pouch excision is for failure after other measures. Mesalazine suppositories treat cuffitis, which is inflammation of the retained rectal cuff rather than diffuse pouch inflammation. Steroids are not first line for pouchitis. There is no evidence of a leak or abscess requiring surgery; pelvic sepsis would be assessed by CT first.`,
    },
    {
      id: 'q8',
      question: `A 24-year-old man with Crohn's disease has had three previous small bowel resections. He now has obstructive symptoms from two short (4 cm and 6 cm) fibrotic jejunal strictures, with no abscess or fistula. Which operation is most appropriate?`,
      options: [
        `Resection of the whole segment containing both strictures with wide margins`,
        `Bypass of the strictured segment with a side-to-side jejunocolic anastomosis`,
        `Total colectomy`,
        `Finney strictureplasty for each stricture`,
        `Heineke-Mikulicz strictureplasty of each stricture`,
      ],
      correctAnswer: 4,
      explanation: `Short fibrotic strictures under about 10 cm without sepsis or suspected cancer are ideal for Heineke-Mikulicz strictureplasty, which preserves bowel length in a patient already at risk of short bowel syndrome. Wide resection sacrifices bowel and does not reduce recurrence. Bypass leaves a blind loop with bacterial overgrowth and cancer risk and is obsolete for small bowel Crohn's. Colectomy treats the wrong organ. The Finney technique is for longer strictures of about 10–20 cm.`,
    },
    {
      id: 'q9',
      question: `A 28-year-old woman with known Crohn's disease presents with fever and right iliac fossa pain. CT shows a 6 cm abscess adjacent to a thickened terminal ileum, accessible percutaneously. She has lost 12% of her body weight and her albumin is 26 g/L. What is the best initial management?`,
      options: [
        `Immediate laparotomy with ileocaecal resection and primary anastomosis`,
        `Percutaneous CT-guided drainage, antibiotics and nutritional optimisation, with elective resection later if needed`,
        `Start infliximab immediately to treat the inflammation`,
        `Oral antibiotics and discharge with clinic review`,
        `Laparotomy and drainage with a loop colostomy`,
      ],
      correctAnswer: 1,
      explanation: `An accessible Crohn's abscess should be drained percutaneously with antibiotics and nutritional support, converting an emergency into a planned resection in a fitter patient with a higher chance of safe primary anastomosis. Immediate resection in a septic, malnourished patient carries a high leak and stoma rate. Biologics must not be started with undrained sepsis. A 6 cm abscess will not settle with oral antibiotics as an outpatient, and a colostomy is not the logical diversion for ileocaecal disease.`,
    },
    {
      id: 'q10',
      question: `In the randomised trial by Fazio and colleagues of patients having ileocolic resection for Crohn's disease, what was the effect of extended (12 cm) compared with limited (2 cm) resection margins?`,
      options: [
        `Extended margins halved the recurrence rate`,
        `Extended margins abolished recurrence when margins were histologically clear`,
        `Limited margins increased anastomotic leak rates`,
        `There was no significant difference in recurrence between the two groups`,
        `Limited margins caused more short bowel syndrome`,
      ],
      correctAnswer: 3,
      explanation: `The trial found no difference in recurrence between limited and extended margins, and microscopic disease at the margin did not predict recurrence. This underpins the bowel-sparing approach of resecting only to grossly normal bowel. Extended margins did not halve or abolish recurrence. Leak rates were not increased by limited margins. It is extended, repeated resection, not limited margins, that leads to short bowel syndrome over a lifetime.`,
    },
    {
      id: 'q11',
      question: `A 34-year-old man with Crohn's disease has painful perianal discharge. MRI shows a high transsphincteric fistula with two external openings and a small intersphincteric abscess. Sigmoidoscopy shows active proctitis. What is the most appropriate surgical management?`,
      options: [
        `Fistulotomy laying open the entire track`,
        `Endorectal advancement flap repair at the same sitting`,
        `Proctectomy with permanent colostomy`,
        `Examination under anaesthesia, drainage of the abscess and placement of loose draining setons, with medical therapy including an anti-TNF agent`,
        `Excision of the perianal skin tags and the external openings`,
      ],
      correctAnswer: 3,
      explanation: `A complex fistula with abscess and active proctitis needs sepsis control by EUA, abscess drainage and loose setons, followed by medical therapy, usually an anti-TNF agent, to promote healing. Fistulotomy of a high transsphincteric track divides much of the sphincter and risks incontinence and non-healing. Advancement flaps fail in active proctitis and are reserved for quiescent disease. Proctectomy is a last resort for refractory disease. Excising tags and openings creates non-healing wounds and does not treat the track.`,
    },
    {
      id: 'q12',
      question: `A 25-year-old Nigerian man has had 4 months of right iliac fossa pain, evening fevers, night sweats and weight loss. Colonoscopy shows transverse ulcers around a gaping ileocaecal valve. Biopsy shows confluent granulomas with central necrosis. Chest radiograph shows apical fibrosis. Which is the most appropriate management?`,
      options: [
        `Standard anti-tuberculous therapy, with HIV testing and clinical and endoscopic review of response`,
        `Oral prednisolone 40 mg daily as for Crohn's disease`,
        `Infliximab induction at 0, 2 and 6 weeks`,
        `Right hemicolectomy as first-line treatment`,
        `Azathioprine as steroid-sparing maintenance`,
      ],
      correctAnswer: 0,
      explanation: `Constitutional symptoms, transverse ulcers, a patulous ileocaecal valve, caseating confluent granulomas and evidence of pulmonary TB strongly favour intestinal tuberculosis, which is treated with standard anti-tuberculous chemotherapy and HIV testing. Prednisolone, infliximab and azathioprine would all risk dissemination of tuberculosis and are dangerous here. Surgery is reserved for complications such as obstruction, perforation or a non-responding mass, not first-line treatment of medically treatable intestinal TB.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old woman has had extensive ulcerative colitis for 15 years and also has primary sclerosing cholangitis. Surveillance chromoendoscopy finds invisible high-grade dysplasia in random biopsies from two segments, confirmed by a second gastrointestinal pathologist. What is the most appropriate management?`,
      options: [
        `Repeat colonoscopy in five years`,
        `Increase mesalazine dose and repeat colonoscopy in three years`,
        `Endoscopic mucosal resection of the biopsy sites`,
        `Segmental colectomy of the affected segments`,
        `Proctocolectomy, with the choice of pouch or ileostomy discussed with the patient`,
      ],
      correctAnswer: 4,
      explanation: `Confirmed invisible high-grade dysplasia, especially multifocal and with PSC, carries a high risk of synchronous or future cancer and is an indication for proctocolectomy; she may choose IPAA or a permanent ileostomy after counselling. Prolonged surveillance intervals are inappropriate, and higher mesalazine doses do not treat dysplasia. Endoscopic resection requires a visible, well-demarcated lesion, which is absent here. Segmental colectomy leaves at-risk mucosa in a field-change disease and is not appropriate in UC.`,
    },
    {
      id: 'q14',
      question: `A 19-year-old man undergoes laparotomy for presumed acute appendicitis. The appendix and caecal base look normal, but 20 cm of terminal ileum is thickened with fat wrapping and no perforation, abscess or obstruction. What is the most appropriate action?`,
      options: [
        `Resect the abnormal terminal ileum with a primary anastomosis`,
        `Perform an appendicectomy if the caecal base is healthy, avoid resecting the ileum, and investigate after surgery`,
        `Perform a right hemicolectomy with wide mesenteric clearance`,
        `Fashion a defunctioning loop ileostomy`,
        `Close the abdomen and start high-dose steroids on the ward immediately without further tests`,
      ],
      correctAnswer: 1,
      explanation: `Uncomplicated terminal ileitis with fat wrapping suggests Crohn's disease, which responds to medical therapy and should not be resected when it has no complication. Removing a normal appendix with a healthy caecal base avoids future diagnostic confusion and is safe. Resection or a radical right hemicolectomy sacrifices bowel unnecessarily. A loop ileostomy is not indicated without complications. Starting steroids without confirming the diagnosis and excluding tuberculosis is dangerous, particularly in Nigeria.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man has a 30 cm segment of distal ileum containing three closely spaced strictures. He has had one previous resection and has about 300 cm of small bowel. There is no sepsis or suspicion of cancer. Which strictureplasty technique is best suited to this segment if strictureplasty is chosen?`,
      options: [
        `Heineke-Mikulicz strictureplasty of the whole segment as one incision`,
        `Finney strictureplasty of the whole segment`,
        `Michelassi side-to-side isoperistaltic strictureplasty`,
        `Endoscopic balloon dilatation of each stricture`,
        `Stricturectomy with end-to-end handsewn anastomosis of each stricture separately`,
      ],
      correctAnswer: 2,
      explanation: `The Michelassi side-to-side isoperistaltic strictureplasty is designed for long segments or several closely spaced strictures over about 20 cm, preserving length while widening the lumen. Heineke-Mikulicz suits short strictures of up to about 10 cm, and a long incision closed transversely would kink and leave tension. Finney suits intermediate lengths of about 10–20 cm. Balloon dilatation is for short, accessible, usually anastomotic strictures. Three separate resections remove more bowel and add anastomoses without benefit.`,
    },
    {
      id: 'q16',
      question: `A 36-year-old woman underwent ileocolic resection for Crohn's disease 6 months ago and feels well. She still smokes 15 cigarettes a day. Ileocolonoscopy shows diffuse aphthous ileitis with diffusely inflamed mucosa in the neo-terminal ileum. Which is the best description and response?`,
      options: [
        `Rutgeerts i0; no change in management`,
        `Rutgeerts i1; repeat colonoscopy in five years`,
        `Rutgeerts i3; escalate therapy and support smoking cessation`,
        `Normal postoperative appearance; reassure`,
        `Anastomotic leak; urgent laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `Diffuse aphthous ileitis with inflamed mucosa is Rutgeerts i3, which carries a high risk of clinical recurrence. The POCER approach supports colonoscopy at six months and escalation of therapy, and smoking cessation is the most important modifiable factor. A score of i0 means no lesions and i1 means five or fewer aphthous ulcers. This is not a normal appearance. An anastomotic leak would present early with sepsis, not as mucosal inflammation in a well patient six months later.`,
    },
    {
      id: 'q17',
      question: `A 27-year-old man with ileocaecal Crohn's disease is to undergo elective resection. He has been on prednisolone 30 mg daily for 10 weeks, his albumin is 27 g/L, he has a preoperative abscess drained percutaneously last month, and he smokes. Which operative strategy is safest?`,
      options: [
        `Ileocaecal resection with primary anastomosis and no stoma, because elective surgery is safe`,
        `Ileocaecal resection with anastomosis protected by a proximal loop ileostomy, or an end ileostomy, given his multiple risk factors`,
        `Postpone surgery indefinitely and increase prednisolone`,
        `Right hemicolectomy with extended lymphadenectomy`,
        `Ileocolic bypass leaving the diseased segment in situ`,
      ],
      correctAnswer: 1,
      explanation: `He has several risk factors for anastomotic leak: steroids above 20 mg daily for more than six weeks, hypoalbuminaemia, previous abscess and smoking. With multiple risk factors, protecting or avoiding an anastomosis is safer. A primary anastomosis without diversion exposes him to a high leak risk. Increasing steroids worsens risk and does not treat a fibrotic or penetrating complication. Extended lymphadenectomy is unnecessary for benign disease, and bypass leaves diseased bowel with blind loop and cancer risks.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old woman has an ileostomy after subtotal colectomy for ulcerative colitis. Ten days after surgery her stoma output is 2.5 litres a day, she is thirsty and drinking large volumes of water and tea, and her creatinine is rising. What is the most appropriate advice?`,
      options: [
        `Restrict hypotonic fluids, take an oral rehydration solution with high sodium, use loperamide before meals and correct magnesium`,
        `Encourage more plain water to replace the losses`,
        `Start a high-fibre diet with fruit juice`,
        `Reverse the ileostomy urgently`,
        `Stop all oral intake permanently and start long-term parenteral nutrition`,
      ],
      correctAnswer: 0,
      explanation: `High-output ileostomy causes sodium and water depletion, and drinking hypotonic fluids such as water and tea increases sodium loss into the stoma and worsens output. Management is to restrict hypotonic fluids, use oral rehydration solution with a sodium content of about 90 mmol/L or more, give loperamide before meals and replace magnesium. Fruit juice is hypotonic. Early reversal is not appropriate after colectomy for UC. Most patients do not need long-term parenteral nutrition.`,
    },
    {
      id: 'q19',
      question: `A 26-year-old woman with ulcerative colitis requires proctocolectomy for steroid-dependent disease. She is recently married and hopes to have children within the next two years. Which counselling statement is most accurate?`,
      options: [
        `Pelvic surgery has no effect on female fertility`,
        `She must avoid pregnancy for life after any colectomy`,
        `IPAA improves fertility compared with medical treatment`,
        `Vaginal delivery is absolutely contraindicated after any abdominal surgery`,
        `Pelvic dissection for IPAA reduces female fecundity, so one option is subtotal colectomy with proctectomy deferred until her family is complete`,
      ],
      correctAnswer: 4,
      explanation: `Pelvic dissection for IPAA causes adhesions around the tubes and substantially reduces female fecundity; a laparoscopic approach appears to lessen this. A young woman wishing to conceive can have a subtotal colectomy with ileostomy and defer proctectomy and pouch construction until her family is complete. It is incorrect that pelvic surgery has no effect, or that IPAA improves fertility. Pregnancy is not forbidden after colectomy, and vaginal delivery is often acceptable after IPAA, though many units advise caesarean section to protect the sphincter.`,
    },
    {
      id: 'q20',
      question: `A patient with ulcerative colitis has been admitted with a flare and has frequent bloody stools. The house officer has withheld enoxaparin because of rectal bleeding. Which statement is correct?`,
      options: [
        `Thromboprophylaxis is contraindicated in any patient with gastrointestinal bleeding`,
        `Mechanical stockings alone are adequate in all IBD patients`,
        `IBD reduces the risk of venous thromboembolism because of anaemia`,
        `Pharmacological thromboprophylaxis is recommended for admitted patients with active IBD, including those with rectal bleeding, unless bleeding is massive`,
        `Thromboprophylaxis is only needed after surgery`,
      ],
      correctAnswer: 3,
      explanation: `Active IBD markedly increases the risk of venous thromboembolism, and guidelines recommend pharmacological thromboprophylaxis for all hospitalised patients with active disease, including those with rectal bleeding, unless the bleeding is life-threatening. Rectal bleeding from colitis is not a contraindication in itself. Mechanical methods alone are inadequate for most. Anaemia does not protect against thrombosis, and the risk is present during a flare, not only after surgery.`,
    },
    {
      id: 'q21',
      question: `A pathology report on a patient who had subtotal colectomy for presumed UC describes deep fissuring ulcers, transmural lymphoid aggregates, non-caseating granulomas and skip areas. The patient also has a perianal fistula. She asks about a pouch. What is the most appropriate advice?`,
      options: [
        `The findings suggest Crohn's disease; an ileal pouch carries a high risk of fistula and failure, so it should generally not be offered without specialist review`,
        `The findings are typical of UC; proceed with IPAA`,
        `The findings indicate tuberculosis; start anti-tuberculous therapy and proceed with IPAA`,
        `The findings are irrelevant once the colon is removed`,
        `Perform an ileorectal anastomosis immediately to avoid a stoma`,
      ],
      correctAnswer: 0,
      explanation: `Transmural inflammation, fissures, non-caseating granulomas, skip lesions and perianal fistula indicate Crohn's disease. A pouch in Crohn's disease has high rates of pouch fistula, pelvic sepsis and failure, so it is generally not offered except in carefully selected cases after specialist discussion. These features are not typical of UC. Non-caseating granulomas with these features do not indicate TB. The diagnosis matters because it determines the reconstruction. An ileorectal anastomosis is not appropriate without assessing the rectum and perianal disease.`,
    },
    {
      id: 'q22',
      question: `A 38-year-old man with UC has had a subtotal colectomy and is being assessed for IPAA. Which finding is the strongest contraindication to proceeding with an ileal pouch-anal anastomosis?`,
      options: [
        `Age 38 years`,
        `Previous emergency subtotal colectomy`,
        `Body mass index of 26 kg/m2`,
        `A history of erythema nodosum`,
        `Poor anal sphincter function with established faecal incontinence`,
      ],
      correctAnswer: 4,
      explanation: `A pouch depends on anal sphincter function, and a patient with established incontinence will have a poor result, so this is a strong contraindication; a permanent ileostomy is usually better. Age 38 is not a barrier, and even older patients can have pouches if sphincters are good. Previous emergency subtotal colectomy is the usual first stage of a three-stage pouch. A modestly raised BMI may complicate reach but is not a contraindication. Erythema nodosum is an activity-related extraintestinal manifestation that does not prevent a pouch.`,
    },
    {
      id: 'q23',
      question: `A 23-year-old man with acute severe UC on day 2 of IV steroids develops increasing abdominal distension. His pulse is 118 per minute, temperature 38.6 °C, and the radiograph shows a transverse colon of 7.5 cm. His abdomen is mildly tender but not rigid. What is the most appropriate management?`,
      options: [
        `Colonoscopic decompression and continue steroids for a week`,
        `Neostigmine infusion as for pseudo-obstruction`,
        `Urgent surgical review, CT to exclude perforation, and early subtotal colectomy if there is no rapid improvement`,
        `Add infliximab and review in five days`,
        `Barium enema to define the extent of colitis`,
      ],
      correctAnswer: 2,
      explanation: `Colonic dilatation over 6 cm with systemic toxicity is toxic megacolon. Steroids mask peritonism, so a mildly tender abdomen does not exclude perforation; urgent surgical review, CT and early subtotal colectomy if he does not improve rapidly are required. Colonoscopy and barium enema risk perforation in the acute phase. Neostigmine is for acute colonic pseudo-obstruction, not inflammatory toxic dilatation. Adding rescue therapy and waiting five days in a toxic, dilating colon risks perforation and death.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old woman with Crohn's disease and a 2 cm perianal skin tag is referred by her family doctor for excision because it is unsightly. She has no fistula or abscess. What is the most appropriate response?`,
      options: [
        `Excise the tag under local anaesthetic in the clinic`,
        `Excise the tag with a lateral internal sphincterotomy`,
        `Place a seton through the base of the tag`,
        `Advise against excision, because wounds may not heal in Crohn's disease, unless it causes major hygiene problems in quiescent disease`,
        `Perform an examination under anaesthesia and fistulotomy`,
      ],
      correctAnswer: 3,
      explanation: `Skin tags in perianal Crohn's disease are generally left alone because excision can produce chronic non-healing wounds, especially in active disease; excision is considered only for significant symptoms in quiescent disease. Clinic excision exposes her to that risk. Sphincterotomy is inappropriate and risks incontinence in Crohn's patients, who may already have loose stools. A seton treats a fistula track, which she does not have. Fistulotomy is meaningless without a fistula.`,
    },
    {
      id: 'q25',
      question: `A 17-year-old boy with localised ileocaecal Crohn's disease has growth failure, delayed puberty and recurrent subacute obstruction from a short fibrotic stricture despite exclusive enteral nutrition and azathioprine. His bone age shows open epiphyses. What is the most appropriate management?`,
      options: [
        `Long-term oral prednisolone to control symptoms until growth is complete`,
        `Elective laparoscopic ileocaecal resection to relieve obstruction and allow catch-up growth`,
        `Total proctocolectomy with ileal pouch`,
        `Watch and wait until he is 21 years old`,
        `Repeated capsule endoscopy to monitor the stricture`,
      ],
      correctAnswer: 1,
      explanation: `In localised, stricturing ileocaecal disease with growth failure despite optimal medical and nutritional therapy, a limited resection before epiphyseal fusion can relieve obstruction and allow catch-up growth. Long-term steroids worsen growth and bone density. A pouch operation treats colorectal disease, not ileal disease, and is contraindicated in Crohn's. Waiting until 21 would miss the growth window after the epiphyses fuse. Capsule endoscopy is contraindicated with a known stricture because the capsule may impact.`,
    },
  ],
};

export default article;
