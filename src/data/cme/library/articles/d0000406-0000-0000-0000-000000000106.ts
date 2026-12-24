import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Diverticular Disease: From Diverticulosis to Complicated Diverticulitis",
  overview: `Diverticular disease of the colon is a spectrum. At one end lies diverticulosis, the mere presence of small outpouchings of the colonic mucosa through the muscular wall, which is usually discovered by chance and causes no symptoms at all. At the other end lie the complications that bring patients to the surgeon: acute diverticulitis, pericolic and pelvic abscess, purulent and faecal peritonitis, fistula into the bladder or vagina, stricture with large bowel obstruction, and massive lower gastrointestinal haemorrhage. Between the two sit patients with chronic or recurrent left iliac fossa pain whose symptoms overlap with irritable bowel syndrome. A surgeon who understands where a patient sits on this spectrum, and who can classify the severity of an acute episode accurately, will make sound decisions about who needs antibiotics, who needs drainage, who needs an operation, and what operation is safest.

The management of diverticular disease has changed more in the last fifteen years than almost any other area of emergency general surgery. Randomised trials have shown that many patients with uncomplicated diverticulitis recover without antibiotics, that most can be treated as outpatients, that elective sigmoid colectomy should no longer be offered simply because a patient has had two attacks or is young, and that primary anastomosis, with or without a covering ileostomy, is a reasonable alternative to Hartmann's procedure in selected patients with perforation. Older teaching, which is still repeated in some textbooks and examination answers, recommended routine antibiotics, routine bowel rest and routine resection after the second attack. Residents preparing for the WACS and NPMCN examinations must know both the classical framework and the modern evidence, and must be able to explain why practice has moved.

Diverticular disease was long described as rare in sub-Saharan Africa, and the contrast between Africa and the industrialised world was the foundation of the dietary fibre hypothesis advanced by Painter and Burkitt. That contrast is narrowing. Colonoscopy and barium studies from Nigerian teaching hospitals, including centres in the South East, now report diverticulosis regularly in older adults, and complicated diverticulitis, although still uncommon compared with sigmoid volvulus, colorectal carcinoma and typhoid perforation, is seen on the emergency take. Because it is uncommon, it is often missed or mislabelled: a perforated sigmoid diverticulitis may be found unexpectedly at laparotomy for "peritonitis of unknown cause", and a diverticular stricture may be resected as presumed carcinoma. True population prevalence in Nigeria is not known, and no figure should be quoted as if it were.

This lecture covers definitions, epidemiology, anatomy and pathophysiology, the classification systems (Hinchey, modified Hinchey and the WSES CT classification), the clinical presentation of each complication, investigations and their interpretation, step-by-step management of uncomplicated and complicated diverticulitis, operative principles of sigmoid resection and Hartmann's procedure, diverticular bleeding, fistula and stricture, elective surgery, special groups, and practice in resource-limited settings such as ours.`,
  learningObjectives: [
    "Define diverticulosis, diverticular disease, symptomatic uncomplicated diverticular disease, acute diverticulitis and complicated diverticulitis, and distinguish false from true diverticula.",
    "Explain the pathophysiology of colonic diverticula with reference to colonic wall anatomy, the vasa recta, segmentation, Laplace's law and dietary fibre.",
    "Classify acute diverticulitis using the Hinchey, modified Hinchey and WSES CT classifications and use the stage to choose treatment.",
    "Plan the investigation of suspected diverticulitis, interpreting CT, ultrasound, inflammatory markers and plain radiographs, and know when colonoscopy is required after recovery.",
    "Outline evidence-based management of uncomplicated diverticulitis, including selective antibiotic use and outpatient care, and of abscess, purulent peritonitis and faecal peritonitis.",
    "Describe the operative principles of sigmoid colectomy, Hartmann's procedure, primary anastomosis with or without diverting ileostomy, and laparoscopic lavage, with their trial evidence.",
    "Manage diverticular haemorrhage using a stepwise approach of resuscitation, risk stratification, localisation and endoscopic, radiological or surgical haemostasis.",
    "Recognise and manage colovesical and colovaginal fistula and diverticular stricture, and distinguish them from colorectal carcinoma.",
    "State current indications for elective sigmoid resection and explain why counting attacks and age-based rules have been abandoned.",
    "Adapt the management of diverticular disease to settings with limited CT, interventional radiology and stoma support."
  ],
  sections: [
    {
      title: "Definitions, Terminology and Epidemiology",
      content: `Precise language matters in diverticular disease, because each term implies a different prognosis and treatment. Examiners often begin a viva by asking the candidate to define the terms, and a confused answer at this stage colours the rest of the discussion.

| Term | Meaning |
|---|---|
| Diverticulum | A sac or pouch protruding from the wall of a hollow viscus |
| True diverticulum | Contains all layers of the bowel wall (for example Meckel's diverticulum, caecal solitary diverticulum) |
| False (pseudo) diverticulum | Mucosa and submucosa herniate through the muscularis propria; typical colonic diverticulum |
| Diverticulosis | Presence of diverticula, without regard to symptoms; usually asymptomatic |
| Diverticular disease | Diverticulosis that is clinically significant and symptomatic |
| SUDD | Symptomatic uncomplicated diverticular disease: recurrent pain without overt inflammation |
| Acute diverticulitis | Inflammation of a diverticulum and the adjacent colon, usually with microperforation |
| Uncomplicated diverticulitis | Inflammation confined to the colonic wall and pericolic fat, without abscess, perforation, fistula, obstruction or bleeding |
| Complicated diverticulitis | Diverticulitis with abscess, free perforation, fistula, stricture or obstruction |
| SCAD | Segmental colitis associated with diverticulosis: mucosal inflammation between diverticula in the sigmoid |

Colonic diverticula are acquired pulsion diverticula. They are false diverticula because the muscularis propria is absent from the wall of the sac. By contrast, the rare solitary caecal diverticulum is usually a congenital true diverticulum, and Meckel's diverticulum of the ileum is the classical true diverticulum of the small bowel. These distinctions are a frequent single best answer question.

The term "diverticular disease" is sometimes used loosely to cover everything from incidental diverticulosis to perforation. In this lecture "diverticular disease" means the clinical condition, and complications are named specifically.`,
      subsections: [
        {
          title: "Smouldering and chronic diverticulitis",
          content: `Some patients have persistent symptoms and inflammatory signs after an acute episode that never fully resolve, with ongoing tenderness, low-grade fever or a persistently raised CRP over weeks. This is called smouldering or ongoing diverticulitis. Others have recurrent attacks separated by symptom-free intervals. A third group have chronic pain in the left iliac fossa without objective evidence of inflammation; this is SUDD, and it overlaps substantially with irritable bowel syndrome and visceral hypersensitivity. Distinguishing these groups matters because elective resection helps the first group and some of the second, but often fails to relieve pain in patients whose symptoms are functional.`
        },
        {
          title: "Right-sided and Asian pattern disease",
          content: `In Western Europe and North America, diverticula are predominantly left-sided and the sigmoid colon is involved in the large majority of patients. In East and South East Asia, right-sided diverticula of the caecum and ascending colon predominate, are often fewer in number, and tend to present in younger patients. Right-sided diverticulitis mimics acute appendicitis closely and is usually managed conservatively. Nigerian endoscopic series have mostly described left-sided or pancolonic disease in older adults, but the numbers are small and the pattern is not firmly established for our population.`
        },
        {
          title: "Age, sex and incidence",
          content: `Diverticulosis is an age-related condition. In Western populations it is uncommon before the age of forty, and its prevalence rises steadily thereafter, so that around half of people in their sixties and a majority of people in their eighties have diverticula on imaging or colonoscopy. Men and women are affected roughly equally overall, but younger patients with diverticulitis are more often men and older patients more often women.

The proportion of people with diverticulosis who ever develop diverticulitis was traditionally quoted as 10–25%. That figure came from older series with selected patients. More recent cohort data with endoscopically confirmed diverticulosis suggest a much lower lifetime risk, in the order of a few per cent. Students should know both figures and understand why they differ: the modern figure reflects incidental diverticulosis in an unselected population, whereas older figures were drawn from patients who had already come to medical attention.

The incidence of hospital admission for diverticulitis has risen in high-income countries over recent decades, particularly among people under fifty. Whether this reflects true increased incidence, better diagnosis with CT, or changes in admission practice is debated.`
        },
        {
          title: "Recognised risk factors",
          content: `| Factor | Comment |
|---|---|
| Increasing age | The strongest determinant of diverticulosis |
| Low dietary fibre | Basis of the Painter and Burkitt hypothesis; association with diverticulitis supported by cohort studies, causal role for diverticulosis less certain |
| Obesity, especially central | Associated with diverticulitis and diverticular bleeding |
| Physical inactivity | Vigorous activity associated with lower risk of complications |
| Smoking | Associated with complicated disease and perforation |
| Red meat consumption | Associated with diverticulitis in cohort data |
| NSAIDs and aspirin | Associated with perforation and bleeding |
| Corticosteroids and opioids | Associated with perforation; steroids mask signs |
| Immunosuppression | Transplant recipients, chemotherapy, chronic steroids: more severe disease, higher mortality |
| Connective tissue disorders | Ehlers–Danlos, Marfan and Williams syndromes: early-onset disease |
| Polycystic kidney disease | Associated with diverticulosis, especially with renal failure |
| Genetic factors | Twin studies suggest heritability of a substantial share of risk |

Nuts, seeds, corn and popcorn were once thought to lodge in diverticula and cause inflammation, and patients were told to avoid them. A large prospective cohort study found no increased risk of diverticulitis or bleeding with these foods, and the advice to avoid them has no evidence base. This is a favourite examination point.`
        },
        {
          title: "Africa and the fibre hypothesis",
          content: `In 1971 Painter and Burkitt described diverticular disease as a deficiency disease of Western civilisation. They contrasted its frequency in Britain with its rarity in rural Africa, where diets were high in unrefined carbohydrate and fibre, stool weights were large and intestinal transit times short. They argued that a low-residue diet produced small, hard stools, requiring high segmental pressures for propulsion, and that these pressures drove mucosa out through the weak points in the colonic wall.

The observation was influential, and fibre remains the cornerstone of dietary advice. However, the hypothesis has been questioned: cross-sectional colonoscopy studies have not consistently shown that low fibre intake is associated with diverticulosis itself, although it is associated with symptomatic disease and diverticulitis. In Nigeria and elsewhere in West Africa, urbanisation, refined diets, rising obesity and an ageing population are expected to increase the burden. Local hospital series report diverticulosis more often than older teaching implied, especially in patients over fifty undergoing colonoscopy for other indications, but there are no reliable community prevalence figures.`
        }
      ]
    },
    {
      title: "Anatomy and Pathophysiology",
      content: `The colonic wall consists of mucosa, submucosa, an inner circular muscle layer and an outer longitudinal layer gathered into three taeniae coli, then serosa. The taeniae run from the base of the appendix to the rectosigmoid junction, where they spread out to form a continuous longitudinal muscle coat over the rectum. The rectum has a complete longitudinal muscle layer and is almost never the site of diverticula.

The vasa recta, terminal branches of the marginal artery, pierce the circular muscle on each side of the colon, usually between the mesenteric taenia and the two antimesenteric taeniae. Where each vessel passes through the muscle there is a point of relative weakness. Diverticula form at these points, so they lie in two to four rows along the colon, and each diverticulum is draped over its vas rectum. This intimate relation of the diverticular neck and dome to a penetrating artery explains why diverticula can bleed briskly: the vessel is separated from the lumen only by thin mucosa at the dome.`,
      subsections: [
        {
          title: "Why the sigmoid colon",
          content: `The sigmoid colon is the narrowest segment of the colon and generates the highest intraluminal pressures. Laplace's law relates wall tension (T) to pressure (P) and radius (r): for a cylinder, T is proportional to P multiplied by r. Rearranged, the pressure a segment can generate for a given wall tension is inversely proportional to its radius, so the narrow sigmoid can develop high pressures. During segmentation, contraction of the circular muscle at two points isolates a short segment, which then behaves as a closed chamber in which pressure rises sharply. Painter showed that these high-pressure segments are associated with diverticula. Repeated pulsion at points of weakness, combined with age-related loss of wall strength, produces herniation.`
        },
        {
          title: "Changes in the bowel wall",
          content: `The muscle of the diverticular sigmoid is thickened, with a concertina or "saw-tooth" appearance on barium enema, and the lumen is narrowed. This thickening, called myochosis, is due to elastin deposition in the taeniae and increased collagen cross-linking rather than true muscular hypertrophy. The taeniae shorten, so the circular muscle bunches up into folds, further narrowing the lumen. With age, collagen in the wall becomes more cross-linked and less compliant, and the resistance of the wall to herniation falls.

Changes in the enteric nervous system and its neurotransmitters have also been described, including reduced inhibitory neurons and altered cholinergic responsiveness, which may increase motility and contribute to pain. Low-grade chronic inflammation and changes in the gut microbiome are being investigated as contributors to both SUDD and recurrent diverticulitis.`
        },
        {
          title: "From diverticulum to diverticulitis",
          content: `The classical explanation was that a faecolith obstructs the neck of a diverticulum, analogous to appendicitis, leading to inflammation and perforation. This is now thought to be the mechanism in a minority. Current understanding is that acute diverticulitis begins with erosion of the diverticular wall by raised intraluminal pressure or inspissated faeces, causing micro- or macroperforation. The resulting inflammation is usually contained by pericolic fat and mesentery, producing a phlegmon. If the leak is larger, a pericolic abscess forms; if this extends, it may track to the pelvis or retroperitoneum. Rupture of an abscess into the peritoneal cavity produces purulent peritonitis, and a non-contained free perforation with continued leakage of faeces produces faecal peritonitis.

Inflammation may also erode into an adjacent organ, forming a fistula, or heal by fibrosis, producing a stricture. Bleeding is a separate process: it is not usually associated with diverticulitis, and arises from asymmetric thinning and rupture of the vas rectum at the dome or neck of a non-inflamed diverticulum.`
        }
      ]
    },
    {
      title: "Classification of Acute Diverticulitis",
      content: `Classification serves three purposes: it standardises communication between clinicians, it predicts outcome, and it guides treatment. The original Hinchey classification was a surgical description of findings at operation, published by Hinchey and colleagues in 1978 and still used worldwide. As CT replaced laparotomy as the main means of staging, modified classifications were developed that include CT-detected states such as phlegmon and small pericolic air bubbles that were never seen at operation.`,
      subsections: [
        {
          title: "Hinchey and modified Hinchey",
          content: `| Stage | Original Hinchey (1978) | Modified Hinchey (Wasvary) |
|---|---|---|
| 0 | Not defined | Mild clinical diverticulitis |
| I | Pericolic or mesenteric abscess | Ia: confined pericolic inflammation or phlegmon; Ib: pericolic or mesocolic abscess |
| II | Pelvic, intra-abdominal or retroperitoneal abscess | Distant abscess (pelvic, retroperitoneal, intra-abdominal) |
| III | Generalised purulent peritonitis | Generalised purulent peritonitis |
| IV | Generalised faecal peritonitis | Generalised faecal peritonitis |

The key distinction between stages III and IV is whether the perforation communicates freely with the bowel lumen. In purulent peritonitis the perforation has usually sealed and the peritoneum is soiled with pus from a ruptured abscess. In faecal peritonitis there is an open communication with continued faecal contamination. Mortality rises steeply from stage III to stage IV.`
        },
        {
          title: "WSES CT-based classification",
          content: `The World Society of Emergency Surgery (WSES) uses a CT-based classification that divides diverticulitis into uncomplicated and complicated and stages the complicated forms. It is now widely used in emergency departments and in examinations.

| WSES stage | CT findings | Usual management |
|---|---|---|
| 0 | Uncomplicated: diverticula, wall thickening, increased density of pericolic fat | Outpatient or ward care; antibiotics selectively |
| 1A | Pericolic air or small fluid collection without abscess, within 5 cm of the inflamed segment | Antibiotics |
| 1B | Abscess 4 cm or smaller | Intravenous antibiotics |
| 2A | Abscess larger than 4 cm | Percutaneous drainage plus antibiotics |
| 2B | Distant gas more than 5 cm from the inflamed segment | Antibiotics; surgery if failure or deterioration |
| 3 | Diffuse fluid without distant free gas (purulent peritonitis) | Emergency surgery |
| 4 | Diffuse fluid with distant free gas (faecal peritonitis) | Emergency surgery |

The size threshold for drainage varies between guidelines, from about 3 cm to 5 cm. Many surgeons treat abscesses up to about 3–4 cm with antibiotics alone, and drain larger collections when a safe window exists.`
        },
        {
          title: "Other classifications to recognise",
          content: `The Hansen and Stock classification, used in German-speaking countries, includes diverticulosis, uncomplicated acute diverticulitis, complicated diverticulitis (phlegmon, abscess, perforation) and recurrent chronic diverticulitis. The German Classification of Diverticular Disease (CDD) extends this to include asymptomatic diverticulosis, SUDD and bleeding. The Ambrosetti CT criteria divide diverticulitis into moderate (localised wall thickening and fat stranding) and severe (abscess, extraluminal gas or contrast). Candidates are not expected to reproduce all of these in detail, but should know that they exist and that modern systems are built on CT rather than operative findings.`
        }
      ]
    },
    {
      title: "Clinical Features",
      content: `The classical patient with acute sigmoid diverticulitis is an older adult with constant left iliac fossa pain, often described as "left-sided appendicitis", developing over one to two days, with fever, anorexia and a change in bowel habit, either constipation or diarrhoea. Nausea is common; vomiting is less so unless there is obstruction or peritonitis. Urinary frequency, dysuria or suprapubic pain suggest a sigmoid loop lying against the bladder and may herald fistula.

On examination there is tenderness, guarding and sometimes a tender mass in the left iliac fossa. A redundant sigmoid loop may lie across the midline, so the pain and tenderness are sometimes suprapubic or even in the right iliac fossa, which causes confusion with appendicitis. Rectal or vaginal examination may reveal a tender pelvic mass. Generalised peritonitis with board-like rigidity, absent bowel sounds and signs of sepsis indicates free perforation.`,
      subsections: [
        {
          title: "Features by stage",
          content: `| Presentation | Typical findings |
|---|---|
| Uncomplicated diverticulitis | Localised left iliac fossa tenderness, low-grade fever, mild leucocytosis, tolerating oral intake |
| Phlegmon or small abscess | More marked tenderness, tender mass, higher fever and CRP |
| Pelvic abscess | Swinging fever, tender mass on rectal or vaginal examination, diarrhoea or tenesmus |
| Purulent peritonitis | Generalised tenderness and guarding, tachycardia, fever, often several days' history |
| Faecal peritonitis | Sudden severe pain, rapidly progressive septic shock, rigidity |
| Colovesical fistula | Pneumaturia, faecaluria, recurrent urinary infection with mixed organisms |
| Colovaginal fistula | Passage of gas or faeces per vagina, offensive discharge |
| Stricture | Progressive constipation, distension, colicky pain; may present as acute large bowel obstruction |
| Haemorrhage | Painless, sudden passage of a large volume of maroon or bright red blood |

Elderly patients, those on steroids or immunosuppressants and diabetic patients may present with few signs despite advanced disease. Confusion, falls, hypotension or a rising creatinine may be the only clues.`
        },
        {
          title: "Differential diagnosis",
          content: `The differential diagnosis of left iliac fossa pain and of a left-sided inflammatory mass is broad, and in the Nigerian setting colorectal carcinoma, sigmoid volvulus and infective colitis must always be considered.

| Condition | Distinguishing features |
|---|---|
| Colorectal carcinoma | Weight loss, anaemia, longer history, shouldering stricture on imaging; may perforate and mimic diverticulitis |
| Sigmoid volvulus | Gross distension, absolute constipation, coffee-bean sign on plain film; common in Nigeria |
| Acute appendicitis | Right iliac fossa pain, younger patient; consider if sigmoid lies on the right |
| Ischaemic colitis | Elderly with vascular disease, pain then bloody diarrhoea, splenic flexure and sigmoid |
| Infective colitis (amoebic, Shigella, Campylobacter) | Bloody diarrhoea, travel or contact history, stool microscopy |
| Inflammatory bowel disease | Younger, chronic diarrhoea, extracolonic features |
| Abdominal tuberculosis | Weight loss, fevers, ileocaecal more than sigmoid, ascites |
| Gynaecological disease (PID, ovarian torsion, ectopic pregnancy) | Pregnancy test, pelvic ultrasound, cervical excitation |
| Ureteric colic or pyelonephritis | Loin to groin pain, haematuria |
| Irritable bowel syndrome | Chronic, no fever, normal inflammatory markers |
| Epiploic appendagitis | Focal pain, well patient, characteristic CT ring sign |

The most important differential is carcinoma, because perforated carcinoma and diverticulitis can be indistinguishable clinically and on CT, and because both are increasing among Nigerian patients. Every patient who recovers from diverticulitis managed without resection must have the colon evaluated once the inflammation has settled, unless it has been examined recently.`
        }
      ]
    },
    {
      title: "Investigations and Their Interpretation",
      content: `Investigations aim to confirm the diagnosis, stage the severity, exclude differentials, and assess fitness for treatment. Clinical diagnosis alone is inaccurate: in studies of patients with suspected diverticulitis, a substantial proportion turn out to have a different condition. Imaging is therefore recommended before treatment is committed, unless the patient needs immediate surgery for peritonitis.`,
      subsections: [
        {
          title: "Blood and urine tests",
          content: `- Full blood count: leucocytosis supports inflammation but is absent in a substantial minority, particularly the elderly.
- C-reactive protein (CRP): a normal CRP makes acute diverticulitis less likely. A CRP above about 150 mg/L at presentation is associated with complicated disease and should prompt CT if not already done.
- Urea, electrolytes and creatinine: dehydration and acute kidney injury are common; creatinine also matters before iodinated contrast.
- Lactate and blood cultures in septic patients.
- Urinalysis: pyuria or mixed growth may indicate colovesical fistula or adjacent inflammation; haematuria raises ureteric stone as a differential.
- Pregnancy test in every woman of reproductive age.
- Group and save or crossmatch before surgery, and in bleeding.
- Blood glucose and HIV status where relevant, because diabetes and immunosuppression alter risk.`
        },
        {
          title: "Computed tomography",
          content: `Contrast-enhanced CT of the abdomen and pelvis is the investigation of choice. It has high sensitivity and specificity for diverticulitis, stages the disease, identifies abscesses suitable for percutaneous drainage, and detects alternative diagnoses. Intravenous contrast is used; oral or rectal contrast can improve the detection of leaks and fistula but is not essential.

Findings of diverticulitis include diverticula, bowel wall thickening (usually over 4 mm), stranding of pericolic fat, and fluid at the root of the sigmoid mesentery. Complicated disease shows extraluminal gas, abscess, free fluid, or gas in the bladder. Features that favour carcinoma include a short segment with shouldered margins, luminal mass, enlarged regional lymph nodes and absence of diverticula in the affected segment, but the overlap is considerable.

Low-dose CT protocols reduce radiation exposure and are reasonable in younger patients.`
        },
        {
          title: "Ultrasound and plain radiographs",
          content: `Graded compression ultrasound in experienced hands has accuracy approaching CT for diagnosing diverticulitis, and avoids radiation and contrast. It shows thickened, non-compressible colonic wall, inflamed diverticula as hyperechoic foci, hyperechoic inflamed fat and abscesses. It is operator dependent, less reliable in obese patients and for deep pelvic collections, and less good at excluding free gas. In settings without ready access to CT it is a valuable first-line test, and a step-up strategy (ultrasound first, then CT if inconclusive or complicated) is supported by evidence.

An erect chest radiograph and plain abdominal film detect free subdiaphragmatic gas and large bowel obstruction, and exclude sigmoid volvulus. They are insensitive for diverticulitis itself, but in a peritonitic patient where CT is unavailable, free gas plus the clinical picture is sufficient to justify laparotomy.`
        },
        {
          title: "Endoscopy and contrast studies",
          content: `Colonoscopy and flexible sigmoidoscopy should be avoided during an acute attack because insufflation can convert a sealed microperforation into a free perforation. The exception is acute bleeding, where colonoscopy after bowel preparation is diagnostic and therapeutic.

After recovery, the colon should be evaluated by colonoscopy, or by CT colonography where colonoscopy is incomplete or not tolerated, to exclude carcinoma. Guidelines agree that this is indicated after complicated diverticulitis, because the rate of underlying carcinoma is several-fold higher than after uncomplicated attacks. After CT-confirmed uncomplicated diverticulitis, the ASCRS and WSES guidelines recommend colonoscopy selectively, for example if the patient has not had a recent high-quality colonoscopy, has alarm features, or has atypical CT findings. The usual timing is about six to eight weeks after the attack.

Water-soluble contrast enema shows strictures and fistulas and was the traditional investigation before CT. Barium is contraindicated in suspected perforation. Cystoscopy and examination under anaesthesia help assess fistula, although they often fail to show the opening itself.`
        }
      ]
    },
    {
      title: "Management of Uncomplicated Diverticulitis",
      content: `Uncomplicated diverticulitis (modified Hinchey 0 or Ia, WSES stage 0) settles in the large majority of patients with conservative treatment. The modern approach is to treat it as a self-limiting inflammatory condition in immunocompetent patients, reserving antibiotics and admission for those at higher risk.`,
      subsections: [
        {
          title: "Antibiotics: the trial evidence",
          content: `Two randomised trials have changed practice. The Swedish AVOD trial randomised patients with CT-confirmed uncomplicated left-sided diverticulitis to antibiotics or no antibiotics, and found no difference in recovery time, complications or recurrence at one year. The Dutch DIABOLO trial compared observation with a course of intravenous then oral antibiotics, and found no difference in time to recovery, complicated diverticulitis, recurrence or sigmoid resection, with a shorter hospital stay in the observation group. Longer-term follow-up of both trials has not shown harm from omitting antibiotics.

As a result, the ASCRS, WSES, NICE and several European guidelines support selective rather than routine use of antibiotics in uncomplicated diverticulitis in immunocompetent patients. The guidelines differ in emphasis: some recommend observation as the default, others recommend antibiotics if there are systemic features. Antibiotics remain indicated when the patient has signs of sepsis, is immunosuppressed, frail or has significant comorbidity, has a raised CRP or white cell count suggesting more severe disease, cannot tolerate oral intake, or fails to improve. CT confirmation of uncomplicated disease is assumed in these trials; without imaging, the clinician cannot be sure that the disease is uncomplicated, and that changes the risk calculation.`
        },
        {
          title: "Outpatient versus inpatient care",
          content: `Most patients with uncomplicated diverticulitis can be treated as outpatients. The Spanish DIVERTICULAR trial randomised patients to hospital or outpatient treatment after initial emergency department care and found outpatient treatment safe and less costly. The DINAMO trial showed that outpatient care without antibiotics was not inferior to outpatient care with antibiotics in selected patients.

Criteria for outpatient care:
- CT-confirmed uncomplicated disease (or a confident diagnosis with ultrasound)
- Able to tolerate oral fluids and medication
- Pain controlled with oral analgesia
- No sepsis, no significant comorbidity, not immunosuppressed
- Adequate social support and the ability to return if worse

Admission is indicated for patients who fail these criteria, the frail elderly, and those with uncertain diagnosis. In our setting, where patients may travel long distances and follow-up is less reliable, the threshold for short admission is reasonably lower.`
        },
        {
          title: "Practical regimen",
          content: `1. Analgesia: paracetamol 1 g orally 6-hourly (maximum 4 g per day, reduced in low body weight or liver disease), with a short course of an opioid if needed. NSAIDs are best avoided because they are associated with perforation and bleeding.
2. Diet: a clear liquid diet for the first day or two is traditional, but there is no strong evidence that bowel rest is needed; patients may advance their diet as tolerated.
3. Antibiotics when indicated: oral amoxicillin with clavulanic acid 625 mg 8-hourly, or ciprofloxacin 500 mg 12-hourly plus metronidazole 400–500 mg 8-hourly in penicillin allergy, for about 5–7 days. Local antibiograms should guide choice; regimens differ between guidelines.
4. Review within two to three days in clinic or by telephone, and sooner if pain worsens, fever develops or oral intake fails.
5. Arrange colonic evaluation after recovery if indicated.

Patients who do not improve within two to three days, or who deteriorate, should have repeat imaging to look for an abscess or perforation.`
        },
        {
          title: "Prevention of recurrence",
          content: `After a first attack of uncomplicated diverticulitis the risk of recurrence over the following years is in the order of one in five, and most recurrences are themselves uncomplicated. Recurrent attacks are not more likely to be complicated than first attacks: the risk of perforation is highest at the first presentation, which is why first presentations dominate emergency surgical series.

A high-fibre diet, regular physical activity, weight reduction in obese patients and smoking cessation are reasonable advice with supportive cohort evidence. Mesalazine was studied in large randomised trials (PREVENT1 and PREVENT2) and did not reduce recurrence; it is not recommended. Rifaximin and probiotics lack robust evidence. There is no need to avoid nuts, seeds or popcorn.`
        }
      ]
    },
    {
      title: "Management of Diverticular Abscess",
      content: `Abscess complicates a minority of episodes of acute diverticulitis and is the commonest form of complicated disease. Management depends on size, location, the physiological state of the patient and the availability of interventional radiology.

The general algorithm is:
1. Resuscitate with intravenous fluids, analgesia and intravenous broad-spectrum antibiotics covering Gram-negative aerobes and anaerobes.
2. Small abscess (up to about 3–4 cm): continue antibiotics alone; most resolve.
3. Larger abscess (over about 4 cm) with a safe percutaneous window: CT- or ultrasound-guided percutaneous drainage plus antibiotics.
4. Abscess not accessible or drainage unavailable: continue antibiotics with close review; operate if no improvement, or drain surgically (laparoscopic or open drainage, or transrectal or transvaginal drainage of a pelvic abscess pointing into the rectovesical or rectouterine pouch).
5. Failure to improve within 48–72 hours, generalised peritonitis or deterioration: operate.

Suitable intravenous regimens include amoxicillin with clavulanic acid 1.2 g 8-hourly; or ceftriaxone 1–2 g once daily plus metronidazole 500 mg 8-hourly; or piperacillin with tazobactam 4.5 g 6–8-hourly in severe sepsis or healthcare-associated infection. Switch to oral therapy when the patient is eating, afebrile and improving. After adequate source control, around four days of antibiotics is sufficient for most intra-abdominal infections, as shown by the STOP-IT trial; patients managed without drainage need longer courses guided by clinical and CRP response.`,
      subsections: [
        {
          title: "After the abscess settles",
          content: `Historically, elective sigmoid resection was recommended for all patients after a diverticular abscess because of a high risk of recurrence. Current guidelines recommend that elective resection be discussed rather than routinely performed: the risk of recurrent complicated disease is higher after an abscess, particularly a large or pelvic one, than after uncomplicated disease, and many surgeons offer resection after a pelvic abscess in fit patients. The decision depends on the size and site of the abscess, persistent symptoms, comorbidity, immune status and patient preference. Colonoscopy is mandatory before any elective operation to exclude carcinoma and synchronous lesions.`
        },
        {
          title: "Pelvic abscess in practice",
          content: `A pelvic abscess may point into the rectum or posterior vaginal fornix and can be felt on digital examination as a tender, boggy mass. Where CT guidance is not available, transrectal or transvaginal drainage under anaesthesia, guided by examination or transrectal ultrasound, is a useful option. A drain is placed, and the cavity irrigated. Percutaneous transgluteal drainage requires CT and is a specialist technique. Abscesses that contain air and faeces in continuity with the bowel indicate a persisting perforation and are less likely to settle with drainage alone.`
        }
      ]
    },
    {
      title: "Perforated Diverticulitis With Peritonitis",
      content: `Generalised peritonitis from perforated diverticulitis (Hinchey III and IV) is a surgical emergency with substantial mortality, particularly in faecal peritonitis, the elderly and the immunosuppressed. The principles are those of any perforated viscus: resuscitation, early antibiotics, source control and organ support.`,
      subsections: [
        {
          title: "Resuscitation and preparation",
          content: `- Recognise sepsis and septic shock early, take lactate and blood cultures, and give intravenous antibiotics within the first hour.
- Restore circulating volume with balanced crystalloid, guided by response; start vasopressors if hypotension persists despite fluid.
- Insert a urinary catheter and monitor hourly urine output; insert a nasogastric tube if vomiting or distended.
- Correct electrolytes, glucose and coagulopathy; give stress-dose steroids to patients on long-term corticosteroids.
- Obtain consent that includes the possibility of a stoma, and mark a stoma site preoperatively wherever possible, ideally with the help of a stoma nurse.
- Plan for postoperative high-dependency or intensive care.

Resuscitation should not delay source control: the operation is part of resuscitation in a patient with ongoing faecal soiling.`
        },
        {
          title: "Operative options",
          content: `| Procedure | Description | Main advantages | Main disadvantages |
|---|---|---|---|
| Hartmann's procedure | Sigmoid resection, end colostomy, closed rectal stump | Removes source, no anastomosis at risk; safest in the unstable patient | Many stomas never reversed; reversal is major surgery |
| Primary anastomosis without stoma | Resection with colorectal anastomosis | Single operation | Leak risk; selected stable patients only |
| Primary anastomosis with diverting ileostomy | Resection, anastomosis, loop ileostomy | Higher stoma reversal rate, easier reversal than Hartmann's | Two operations; ileostomy complications (high output, dehydration) |
| Laparoscopic lavage | Washout and drainage without resection | Avoids resection and stoma | Higher rate of persisting sepsis and reoperation; contraindicated in faecal peritonitis |
| Damage control laparotomy | Resection of perforated segment, bowel left in discontinuity, temporary abdominal closure, relook at 24–48 hours | Shortens operation in shock | Requires critical care; second look needed |

Hartmann's procedure, first described for rectal cancer, became the standard emergency operation for perforated diverticulitis because it avoids an anastomosis in a contaminated, oedematous field in a septic patient. However, a large proportion of patients, particularly the elderly and frail, never have their colostomy reversed, and reversal carries its own morbidity.`
        },
        {
          title: "What the trials show",
          content: `The LADIES trial in the Netherlands and Belgium had two arms. The LOLA arm compared laparoscopic lavage with sigmoidectomy for purulent peritonitis; it was stopped early for safety because of a higher early adverse event rate in the lavage group, and lavage was not superior to sigmoidectomy for major morbidity and mortality at one year. The Scandinavian SCANDIV trial found that lavage did not reduce severe complications compared with resection and was associated with more reoperations and missed carcinomas. The Swedish DILALA trial found fewer reoperations with lavage at one year. Taken together, lavage avoids a stoma in many patients with purulent peritonitis but at the cost of higher rates of persisting sepsis and reintervention, and of missing carcinoma. Most guidelines now say lavage may be considered in carefully selected patients with Hinchey III disease by experienced teams, and is not appropriate for faecal peritonitis.

The DIVA arm of LADIES compared Hartmann's procedure with sigmoidectomy plus primary anastomosis and diverting ileostomy in Hinchey III and IV disease. Short-term morbidity and mortality were similar, but stoma-free survival at one year was significantly better in the primary anastomosis group, and reversal was easier and safer. The French DIVERTI trial found similar results. Guidelines therefore support primary anastomosis, with or without a diverting stoma, in haemodynamically stable, immunocompetent patients without major comorbidity, operated on by experienced surgeons. Hartmann's procedure remains preferable in patients with septic shock, severe comorbidity, immunosuppression, or poor tissue quality, and when the surgeon lacks colorectal experience.`
        },
        {
          title: "Choosing the operation",
          content: `| Patient factor | Favours Hartmann's procedure | Favours primary anastomosis |
|---|---|---|
| Physiology | Septic shock, vasopressors, lactate high | Stable after resuscitation |
| Contamination | Faecal peritonitis, delayed presentation | Purulent or localised contamination |
| Host | Immunosuppression, malnutrition, low albumin, steroids | Fit, well-nourished |
| Bowel | Oedematous, poorly vascularised ends | Healthy, well-perfused ends |
| Team and setting | Junior surgeon, no critical care | Experienced colorectal surgeon, ICU available |
| Follow-up | Uncertain access to reversal surgery | Able to return for ileostomy closure |

In much of Nigeria, patients with perforated diverticulitis present late, often after days of symptoms and treatment elsewhere, and many have faecal peritonitis, hypoalbuminaemia and established organ dysfunction. In such patients Hartmann's procedure remains the safer operation, even though the trial evidence from high-income centres favours anastomosis in selected stable patients.`
        }
      ]
    },
    {
      title: "Operative Principles of Sigmoid Resection",
      content: `Whether elective or emergency, open or laparoscopic, sigmoid resection for diverticular disease follows a set of principles that differ in important ways from cancer surgery.

1. Position the patient in the modified Lloyd-Davies position, with the legs in stirrups, to allow access to the anus for a stapled anastomosis and rectal washout.
2. Enter through a midline incision, or by laparoscopy where expertise exists; the laparoscopic approach is preferred electively.
3. Identify the left ureter and gonadal vessels before dividing any tissue, because inflammation may draw the ureter into the sigmoid mesentery. Preoperative ureteric stents help in elective cases with dense inflammation or fistula, but do not prevent injury; they aid recognition.
4. Mobilise the sigmoid along the white line of Toldt, pinching rather than cutting through inflamed tissue planes, and separate the colon from adjacent organs such as bladder, uterus, small bowel and abdominal wall.
5. Divide the mesentery close to the bowel; high ligation of the inferior mesenteric artery is not needed for benign disease, although it may be done to gain length. Preserving the superior rectal artery may improve perfusion of the rectal stump.
6. The distal resection margin must be on the upper rectum, where the taeniae have splayed out. Anastomosis to the distal sigmoid is associated with a higher recurrence rate.
7. The proximal margin is placed on soft, pliable, non-thickened colon. It is not necessary to remove all diverticula in the descending colon.
8. Mobilise the splenic flexure if needed to achieve a tension-free anastomosis.
9. Construct the anastomosis with a circular stapler or hand-sewn technique; check for air leak by insufflating the rectum under saline; consider a diverting ileostomy if there are risk factors.
10. In a Hartmann's procedure, close the rectal stump with a stapler or sutures, mark it with long non-absorbable sutures to aid future identification, and bring out an end colostomy from the descending colon through a trephine in the left iliac fossa, sutured flush or slightly raised to the skin (spouting by eversion is a feature of ileostomy, not colostomy).`,
      subsections: [
        {
          title: "Reversal of Hartmann's procedure",
          content: `Reversal is usually performed after three to six months, once the patient has recovered and inflammation has settled. Preoperative assessment includes evaluation of the remaining colon and the rectal stump by endoscopy or contrast study. The operation involves adhesiolysis, mobilisation of the colostomy and descending colon, often splenic flexure mobilisation, identification of the rectal stump (helped by a rectal bougie or sigmoidoscope) and a colorectal anastomosis. It is a major operation, with risks of anastomotic leak, ureteric injury and incisional hernia, and many elderly patients with significant comorbidity are never offered it. This is one of the strongest arguments for primary anastomosis with ileostomy in suitable patients.`
        },
        {
          title: "Laparoscopic elective surgery",
          content: `The Dutch Sigma trial found that laparoscopic elective sigmoid resection for diverticular disease reduced major complications, pain and length of stay compared with open surgery. Laparoscopic resection is the standard for elective cases in centres with expertise. In Nigerian teaching hospitals, laparoscopic colorectal surgery is developing, and open resection remains acceptable and safe where laparoscopic expertise or equipment is limited.`
        }
      ]
    },
    {
      title: "Diverticular Haemorrhage",
      content: `Diverticular bleeding is one of the commonest causes of significant lower gastrointestinal bleeding in older adults in high-income countries. It occurs from rupture of the vas rectum at the neck or dome of a diverticulum, without inflammation. Although diverticula are mostly left-sided, a large share of significant diverticular bleeds arise from the right colon, probably because right-sided diverticula have wider necks and domes that expose more of the vessel.

The typical presentation is sudden, painless passage of a large volume of maroon or bright red blood, sometimes with clots, in an elderly patient, often on aspirin, NSAIDs, anticoagulants or antiplatelet agents. Bleeding stops spontaneously in most patients, but recurs in a substantial minority. Bleeding and diverticulitis rarely coexist; abdominal pain with bleeding should prompt consideration of ischaemic colitis, infective colitis or inflammatory bowel disease.`,
      subsections: [
        {
          title: "Stepwise management",
          content: `1. Resuscitate: two large-bore cannulae, crystalloid, blood for haemoglobin, crossmatch, coagulation and renal function. Use a restrictive transfusion threshold (haemoglobin 70 g/L, or 80 g/L with cardiovascular disease), as recommended by the British Society of Gastroenterology.
2. Assess severity: the shock index (heart rate divided by systolic blood pressure) above 1 indicates instability. In stable patients the Oakland score helps identify those with minor bleeding who may be discharged for outpatient investigation.
3. Exclude an upper gastrointestinal source: brisk upper bleeding can present as haematochezia, particularly when the patient is shocked and urea is raised. Upper endoscopy is indicated when an upper source is suspected, especially in an unstable patient or when CT angiography shows no colonic source.
4. Localise: in unstable patients, CT angiography is the first investigation, followed by catheter angiography and embolisation if a blush is seen. In stable patients with major bleeding, colonoscopy after bowel preparation, ideally within 24 hours, localises and treats the source.
5. Treat endoscopically: adrenaline injection combined with clips, endoscopic band ligation, or thermal therapy, applied to a visible vessel, adherent clot or active bleeding.
6. Embolise: superselective embolisation of the vas rectum has a high success rate and a low risk of bowel ischaemia with modern microcatheters.
7. Operate: reserved for continued bleeding after these measures, or where they are unavailable. A localised source is treated by segmental colectomy. Blind segmental resection without localisation carries a high rebleeding rate and is condemned; if the source cannot be localised, subtotal colectomy with ileorectal anastomosis or end ileostomy is required.
8. Review medication: stop NSAIDs; restart aspirin for secondary prevention once haemostasis is achieved, after weighing cardiovascular and bleeding risk with the cardiologist; manage anticoagulants according to guidelines.`
        },
        {
          title: "Localisation tests compared",
          content: `| Test | Approximate detectable bleeding rate | Strengths | Limitations |
|---|---|---|---|
| CT angiography | About 0.3–0.5 mL per minute | Fast, widely available, guides embolisation | Contrast load, radiation, no therapy |
| Catheter angiography | About 0.5–1 mL per minute | Diagnostic and therapeutic (embolisation) | Invasive, needs active bleeding, specialist skill |
| Technetium-labelled red cell scan | About 0.1 mL per minute | Very sensitive, detects intermittent bleeding | Poor anatomical precision, slow, rarely available |
| Colonoscopy | Not rate dependent | Diagnostic and therapeutic, finds other pathology | Needs preparation, views obscured by blood |

In centres without interventional radiology, which includes many Nigerian hospitals, the practical pathway is resuscitation, upper endoscopy to exclude a proximal source, then colonoscopy after rapid bowel preparation once the patient is stable. Persistent unstable bleeding without localisation may require laparotomy with on-table endoscopy, and if the source still cannot be found, subtotal colectomy.`
        }
      ]
    },
    {
      title: "Fistula, Stricture and Obstruction",
      content: `Chronic complications of diverticulitis result from inflammation eroding into adjacent structures or healing by fibrosis. They are often seen months or years after an episode that the patient may not recall, and they must always be distinguished from carcinoma.`,
      subsections: [
        {
          title: "Colovesical fistula",
          content: `Diverticular disease is the commonest cause of colovesical fistula, followed by colorectal carcinoma, Crohn's disease and radiation injury. Colovesical fistula is more common in men because in women the uterus lies between the sigmoid colon and the bladder; it is more common in women who have had a hysterectomy.

Symptoms are usually urinary: pneumaturia (gas in the urine), faecaluria, recurrent urinary infections with mixed enteric organisms, and dysuria. Diagnosis is clinical in many cases. CT is the most sensitive test, showing gas in the bladder without prior instrumentation, bladder wall thickening adjacent to thickened sigmoid, and sometimes the tract. Cystoscopy shows localised inflammation (cystitis), and helps to exclude bladder cancer; colonoscopy excludes colonic carcinoma. The poppy seed test, in which seeds taken orally are sought in the urine, is simple and sensitive.

Treatment is elective sigmoid resection with primary anastomosis, with division of the fistula and repair or simple drainage of the bladder defect. The bladder opening is often small and closes with catheter drainage alone; a urinary catheter is left for about a week, and a cystogram may be done before removal if a large defect was repaired. Interposition of omentum between the anastomosis and the bladder is commonly used.`
        },
        {
          title: "Other fistulas",
          content: `Colovaginal fistula usually occurs in women who have had a hysterectomy, presenting with passage of gas or faeces per vagina. Coloenteric, colocutaneous and colouterine fistulas are less common. Colocutaneous fistula may follow percutaneous drainage or surgery. The principles of treatment are the same: control sepsis, define the anatomy, exclude carcinoma and Crohn's disease, optimise nutrition, then resect the diseased colon with primary anastomosis and repair or close the other organ.`
        },
        {
          title: "Stricture and large bowel obstruction",
          content: `Repeated inflammation can lead to fibrotic stricture of the sigmoid. Presentation ranges from progressive constipation and distension to acute large bowel obstruction. A diverticular stricture cannot reliably be distinguished from carcinoma on imaging or endoscopy, and biopsies may be falsely negative. Resection is usually required. In acute obstruction, options include Hartmann's procedure, resection with primary anastomosis with or without proximal diversion, or a defunctioning stoma as a bridge to elective resection. Colonic stents are less effective and carry a higher perforation risk in diverticular strictures than in malignant obstruction, and are not generally recommended. Small bowel obstruction may also occur when a loop of ileum becomes adherent to an inflammatory mass.

In Nigeria, a patient with sigmoid large bowel obstruction is more likely to have sigmoid volvulus or carcinoma than diverticular stricture, but the diagnosis must be kept in mind, especially if the resected specimen shows diverticula and fibrosis without tumour.`
        }
      ]
    },
    {
      title: "Elective Surgery, Follow-Up and Prognosis",
      content: `For decades, elective sigmoid colectomy was recommended after two attacks of diverticulitis, after one attack in patients under fifty, and after any complicated attack. These rules were based on the belief that recurrent attacks become progressively more likely to perforate and that younger patients have more aggressive disease. Neither belief is supported by modern evidence. Most perforations occur at the first presentation, recurrent attacks are usually uncomplicated, and younger patients do not have more virulent disease, although they have more years in which to have recurrences.

Current guidelines from the ASCRS, WSES and NICE recommend an individualised decision on elective resection, based on the frequency and severity of attacks, their effect on quality of life, persisting symptoms, comorbidity, immune status and patient preference, rather than the number of attacks or age alone.`,
      subsections: [
        {
          title: "Evidence for elective resection",
          content: `The Dutch DIRECT trial randomised patients with recurrent (three or more attacks within two years) or persistent symptoms after an attack to elective sigmoidectomy or conservative treatment. Quality of life at six months was significantly better after surgery, though at the cost of surgical complications, including anastomotic leakage and reoperation in a minority of operated patients. The Finnish LASER trial similarly found that laparoscopic sigmoid resection reduced pain and recurrence in patients with recurrent or persistent symptoms. These trials justify elective resection in patients whose quality of life is impaired by recurrent or smouldering disease, but they do not justify routine resection after any specified number of attacks.

Elective resection is generally recommended for:
- Colovesical, colovaginal and other fistulas
- Stricture, especially when carcinoma cannot be excluded
- Recurrent or persistent symptoms impairing quality of life despite conservative care
- Selected patients after complicated disease, particularly a pelvic abscess
- Immunosuppressed patients, such as transplant recipients, after an attack, because a later perforation carries a high mortality
- Suspicion of carcinoma`
        },
        {
          title: "Timing and preparation for elective resection",
          content: `Elective resection is usually delayed until the acute inflammation has fully settled, commonly at least six to eight weeks after the last attack, so that tissue planes are less oedematous and the risk of conversion, ureteric injury and stoma is lower. Before operation:
- Evaluate the whole colon by colonoscopy, or CT colonography if colonoscopy is incomplete, to exclude carcinoma and synchronous lesions.
- Review CT to define the extent of disease, any fistula and the relation of the sigmoid to the ureter and bladder.
- Optimise nutrition, glycaemic control, anaemia and smoking status, and review steroids and anticoagulants.
- Use an enhanced recovery pathway: counselling, carbohydrate loading where available, avoidance of prolonged fasting, early feeding and early mobilisation.
- Give bowel preparation according to local protocol; the ASCRS recommends combined mechanical preparation with oral antibiotics before elective colectomy, but practice varies between units and countries.
- Give intravenous antibiotic prophylaxis at induction and thromboprophylaxis.
- Counsel about the possibility of a temporary stoma and mark a site in fistula, inflamed or high-risk cases.`
        },
        {
          title: "Complications after emergency surgery",
          content: `Residents must anticipate and recognise the complications that follow emergency colonic surgery for diverticulitis:
- Surgical site infection and wound dehiscence, common after faecal peritonitis; consider delayed primary closure of the skin.
- Residual or recurrent intra-abdominal and pelvic abscess, investigated by CT or ultrasound and drained.
- Rectal stump leak after Hartmann's procedure, which usually presents as a pelvic collection and is managed by drainage and antibiotics.
- Anastomotic leak after primary anastomosis, signalled by fever, tachycardia, ileus, rising CRP or peritonitis in the first postoperative week.
- Stoma complications: ischaemia, retraction, parastomal hernia, prolapse and skin problems; high output and acute kidney injury after loop ileostomy.
- Ureteric injury, recognised late by urinoma, fistula or rising creatinine.
- Cardiorespiratory complications, venous thromboembolism and delirium, especially in the elderly.`
        },
        {
          title: "Long-term follow-up",
          content: `Patients managed conservatively should be advised about diet, weight, exercise and smoking, and told to seek medical attention promptly for recurrent symptoms. They should have colonic evaluation after the first episode if indicated. Patients with persistent pain but normal inflammatory markers and imaging may have SUDD or irritable bowel syndrome and should be counselled that resection may not relieve their symptoms. Patients with a stoma after Hartmann's procedure should be offered timely assessment for reversal, together with stoma care, appliances and support, which are often significant costs for families in our setting.`
        },
        {
          title: "Prognosis and outcomes",
          content: `The prognosis of diverticular disease depends on its stage. Most people with diverticulosis never have symptoms. Uncomplicated diverticulitis resolves with conservative treatment in the great majority, and a minority have recurrences, mostly also uncomplicated. Abscesses usually resolve with antibiotics with or without drainage, although recurrence is more frequent than after uncomplicated attacks.

Mortality from perforated diverticulitis remains substantial. Purulent peritonitis carries a lower mortality than faecal peritonitis, and in faecal peritonitis mortality is high, particularly in elderly, immunosuppressed and late-presenting patients. Predictors of poor outcome include age, ASA grade, immunosuppression, faecal contamination, septic shock, renal failure and delay to surgery.

After Hartmann's procedure, a substantial proportion of patients never have the colostomy reversed, particularly the elderly and those with comorbidity. Primary anastomosis with diverting ileostomy offers higher rates of restored bowel continuity. After elective resection, recurrence of diverticulitis is uncommon if the distal margin is placed on the rectum, but persistent abdominal pain can remain in patients with a functional component.

Diverticular bleeding stops spontaneously in most patients. Rebleeding occurs in a significant minority, and the risk increases with each episode; after a second bleed, elective resection of a localised source may be considered.`
        }
      ]
    },
    {
      title: "Special Groups",
      content: `Diverticular disease behaves differently in some groups of patients, and examiners often ask about these variations.`,
      subsections: [
        {
          title: "Immunosuppressed patients",
          content: `Patients on long-term corticosteroids, chemotherapy, transplant immunosuppressants or with uncontrolled diabetes or advanced HIV are more likely to present with complicated disease and perforation and have higher mortality. Their signs are often masked. They should have early CT, a low threshold for admission and intravenous antibiotics, and should not be managed with observation alone. Elective resection after recovery is considered more readily. Transplant candidates may need assessment before transplantation.`
        },
        {
          title: "Younger patients",
          content: `Diverticulitis in patients under fifty is increasingly common. The old teaching that young patients have more aggressive disease and should have resection after the first attack has been abandoned. They should be treated in the same way as older patients, with the recognition that a longer life expectancy means more opportunity for recurrence, which may influence the shared decision about elective surgery. Young patients presenting with left iliac fossa pain also need careful exclusion of gynaecological disease, inflammatory bowel disease and early-onset colorectal carcinoma, which is notably frequent in Nigerian series.`
        },
        {
          title: "Elderly and frail patients",
          content: `Elderly patients present with fewer classical signs and more often with confusion, falls and sepsis. They have more comorbidity, higher operative mortality and lower rates of stoma reversal. Decisions about emergency surgery should involve frank discussion of goals and ceilings of care with the patient and family. Where surgery is indicated, the operation must match physiology; Hartmann's procedure or damage control is often the safest choice. Polypharmacy, including NSAIDs and anticoagulants, should be reviewed.`
        },
        {
          title: "Children and pregnancy",
          content: `Colonic diverticulitis is very rare in children and should prompt consideration of connective tissue disorders such as Ehlers–Danlos syndrome, Williams syndrome or Marfan syndrome. In a child with lower abdominal pain, appendicitis and Meckel's diverticulitis, a true diverticulum of the ileum, are far more likely.

Diverticulitis in pregnancy is uncommon because most pregnant women are young. When it occurs, ultrasound and MRI are preferred to CT to limit radiation exposure, and antibiotics safe in pregnancy are used, such as amoxicillin with clavulanic acid or a cephalosporin with metronidazole; fluoroquinolones are avoided. Management should involve obstetricians, and surgery is undertaken when clearly indicated, as maternal sepsis is the greater danger to the fetus.`
        }
      ]
    },
    {
      title: "Practice in Resource-Limited Settings",
      content: `Most of the evidence in this lecture comes from high-income countries with universal access to CT, interventional radiology, critical care and stoma nurses. The principles remain valid in Nigeria, but their application must be adapted to what is available, affordable and timely.`,
      subsections: [
        {
          title: "Diagnosis without ready CT",
          content: `CT may be unavailable at night, expensive, or delayed in many Nigerian hospitals. A practical approach is:
- Use clinical assessment, CRP and white cell count to estimate severity.
- Use ultrasound as the first imaging test, with an experienced sonographer; look for thickened sigmoid wall, inflamed fat, abscess and free fluid.
- Obtain an erect chest radiograph and plain abdominal film to look for free gas, obstruction and volvulus.
- Reserve CT for patients with suspected complicated disease, uncertain diagnosis, failure to improve, or suspected carcinoma.
- Treat patients without imaging confirmation with antibiotics, because uncomplicated disease cannot be assumed, and observe them as inpatients.`
        },
        {
          title: "Abscess and peritonitis without radiology",
          content: `Where percutaneous drainage is not available, small and medium abscesses are treated with intravenous antibiotics and close review; pelvic abscesses can be drained transrectally or transvaginally; larger abscesses that fail to settle need laparoscopic or open drainage, usually with resection if the patient is stable. Patients with generalised peritonitis need laparotomy after rapid resuscitation, and in late presenters with faecal peritonitis Hartmann's procedure is usually the safest operation. When the operating surgeon is not experienced with colorectal anastomosis in contaminated fields, the safer operation is the one the surgeon can do well.`
        },
        {
          title: "Stomas and follow-up",
          content: `The decision to create a stoma must consider the social realities of stoma care: the cost and availability of appliances, access to stoma nurses, stigma and religious concerns, and the patient's ability to return for reversal. Preoperative counselling, stoma site marking and early involvement of family improve acceptance. Where follow-up and reversal surgery are uncertain, a diverting loop ileostomy carries risks of dehydration and acute kidney injury from high output, and an end colostomy may be easier to manage. Institutional pathways for timely reversal reduce the number of patients who live permanently with stomas they were told were temporary.`
        },
        {
          title: "Pathology, audit and the local picture",
          content: `Every resected specimen should be sent for histology, because unexpected carcinoma is found in a proportion of specimens resected for presumed diverticular disease. Departments should record cases of diverticular disease in their audit databases, because reliable local data on presentation, stage and outcome are lacking. Such data would help define the true burden of diverticular disease in South East Nigeria, guide resource planning and provide material for residents' dissertations.`
        }
      ]
    }
  ],
  keyPoints: [
    "Colonic diverticula are acquired false (pulsion) diverticula of mucosa and submucosa through the circular muscle at the points where the vasa recta penetrate.",
    "The sigmoid colon is involved in most Western patients because it is narrow and generates high segmental pressures (Laplace's law); right-sided disease predominates in Asia.",
    "Most people with diverticulosis never develop diverticulitis; modern estimates of lifetime risk are far lower than the traditional 10–25%.",
    "Classify acute diverticulitis using the modified Hinchey or WSES CT classifications; stage determines treatment.",
    "Contrast-enhanced CT is the investigation of choice; ultrasound in experienced hands is a valid first-line alternative where CT is limited.",
    "Avoid colonoscopy during acute diverticulitis; evaluate the colon after recovery, mandatory after complicated disease, to exclude carcinoma.",
    "Antibiotics are not routinely required for CT-confirmed uncomplicated diverticulitis in immunocompetent patients (AVOD, DIABOLO), and most can be managed as outpatients.",
    "Small abscesses respond to antibiotics; larger ones (over about 4 cm) need percutaneous drainage when feasible.",
    "Generalised peritonitis needs resuscitation and surgery; Hartmann's procedure is safest in unstable patients, while primary anastomosis with diverting ileostomy is an option in stable patients.",
    "Laparoscopic lavage is not suitable for faecal peritonitis and carries more reintervention than resection in purulent peritonitis.",
    "In sigmoid resection, the distal margin must be on the upper rectum to reduce recurrence; it is not necessary to resect all proximal diverticula.",
    "Diverticular bleeding is painless, often right-sided, usually stops spontaneously, and is localised by CT angiography (unstable) or colonoscopy (stable) before any targeted resection.",
    "Colovesical fistula is the commonest diverticular fistula and is more common in men and in women after hysterectomy.",
    "Elective resection is individualised; the old rules of two attacks or age under fifty are no longer used."
  ],
  examTips: [
    "Begin any answer on diverticular disease by defining diverticulosis, diverticular disease and diverticulitis, and stating that colonic diverticula are false diverticula.",
    "Draw the cross-section of the colon showing the taeniae, the vasa recta and diverticula emerging between them; examiners appreciate a clear diagram.",
    "Be able to reproduce the Hinchey classification and the modified Hinchey with its 0, Ia and Ib categories, and state how management differs between stages.",
    "Name the landmark trials (AVOD, DIABOLO, LADIES, SCANDIV, DIRECT) and state their conclusions in one sentence each; avoid inventing numbers you are unsure of.",
    "When discussing emergency surgery, always mention resuscitation, sepsis bundles, stoma counselling and siting, and the patient factors that determine the choice between Hartmann's and anastomosis.",
    "In a Nigerian viva, always include colorectal carcinoma and sigmoid volvulus in the differential diagnosis, and discuss how you would manage without CT or interventional radiology.",
    "For diverticular bleeding, set out a stepwise plan from resuscitation to surgery and explain why blind segmental colectomy is wrong."
  ],
  clinicalPearls: [
    "A redundant sigmoid loop can lie in the right iliac fossa, so sigmoid diverticulitis can masquerade as appendicitis.",
    "Pneumaturia without urinary instrumentation is almost diagnostic of a colovesical fistula; think of diverticular disease, carcinoma and Crohn's disease.",
    "A normal CRP makes acute diverticulitis less likely; a CRP above about 150 mg/L at presentation suggests complicated disease.",
    "Elderly and immunosuppressed patients may have few abdominal signs despite perforation; a low threshold for CT saves lives.",
    "The left ureter is at risk in sigmoid resection; identify it before dividing the mesentery, and consider stents in difficult elective cases.",
    "Diverticular bleeding and diverticulitis rarely coexist; pain with bloody stool suggests ischaemic or infective colitis.",
    "Mark the rectal stump with long non-absorbable sutures at Hartmann's procedure; it makes the reversal much easier.",
    "Always send the resected colon for histology: carcinoma hidden in an inflammatory mass is a well-recognised surprise."
  ],
  commonMistakes: [
    "Performing colonoscopy during an acute attack of diverticulitis, risking free perforation.",
    "Recommending elective sigmoid colectomy routinely after two attacks, or after a first attack in a young patient, without individual assessment.",
    "Giving routine antibiotics for every case of CT-confirmed uncomplicated diverticulitis in immunocompetent patients, or withholding antibiotics in patients without imaging confirmation.",
    "Placing the distal anastomosis on the sigmoid rather than the upper rectum, leading to recurrence.",
    "Performing blind segmental colectomy for unlocalised lower gastrointestinal bleeding.",
    "Failing to exclude an upper gastrointestinal source in a shocked patient with haematochezia.",
    "Attributing a sigmoid stricture or mass to diverticular disease without excluding carcinoma.",
    "Performing laparoscopic lavage for faecal peritonitis.",
    "Advising patients to avoid nuts, seeds and popcorn, which is not supported by evidence."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the treatment of left-sided colonic diverticulitis. Dis Colon Rectum. 2020;63(6):728–747.",
    "Sartelli M, Weber DG, Kluger Y, et al. 2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. World J Emerg Surg. 2020;15:32.",
    "National Institute for Health and Care Excellence. Diverticular disease: diagnosis and management. NICE guideline NG147. London: NICE; 2019.",
    "Hinchey EJ, Schaal PG, Richards GK. Treatment of perforated diverticular disease of the colon. Adv Surg. 1978;12:85–109.",
    "Painter NS, Burkitt DP. Diverticular disease of the colon: a deficiency disease of Western civilization. Br Med J. 1971;2(5759):450–454.",
    "Chabok A, Påhlman L, Hjern F, Haapaniemi S, Smedh K; AVOD Study Group. Randomized clinical trial of antibiotics in acute uncomplicated diverticulitis. Br J Surg. 2012;99(4):532–539.",
    "Daniels L, Ünlü Ç, de Korte N, et al. Randomized clinical trial of observational versus antibiotic treatment for a first episode of CT-proven uncomplicated acute diverticulitis. Br J Surg. 2017;104(1):52–61.",
    "Vennix S, Musters GD, Mulder IM, et al. Laparoscopic peritoneal lavage or sigmoidectomy for perforated diverticulitis with purulent peritonitis: a multicentre, parallel-group, randomised, open-label trial. Lancet. 2015;386(10000):1269–1277.",
    "Schultz JK, Yaqub S, Wallon C, et al. Laparoscopic lavage vs primary resection for acute perforated diverticulitis: the SCANDIV randomized clinical trial. JAMA. 2015;314(13):1364–1375.",
    "Lambrichts DPV, Vennix S, Musters GD, et al. Hartmann's procedure versus sigmoidectomy with primary anastomosis for perforated diverticulitis with purulent or faecal peritonitis (LADIES): a multicentre, parallel-group, randomised, open-label, superiority trial. Lancet Gastroenterol Hepatol. 2019;4(8):599–610.",
    "Bridoux V, Regimbeau JM, Ouaissi M, et al. Hartmann's procedure or primary anastomosis for generalized peritonitis due to perforated diverticulitis: a prospective multicenter randomized trial (DIVERTI). J Am Coll Surg. 2017;225(6):798–805.",
    "van de Wall BJM, Stam MAW, Draaisma WA, et al. Surgery versus conservative management for recurrent and ongoing left-sided diverticulitis (DIRECT trial): an open-label, multicentre, randomised controlled trial. Lancet Gastroenterol Hepatol. 2017;2(1):13–22.",
    "Strate LL, Liu YL, Syngal S, Aldoori WH, Giovannucci EL. Nut, corn, and popcorn consumption and the incidence of diverticular disease. JAMA. 2008;300(8):907–914.",
    "Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776–789.",
    "Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 68-year-old woman has a colonoscopy for iron deficiency anaemia. Multiple sigmoid diverticula are seen, and histology of a resected specimen later confirms that the sacs contain mucosa and submucosa but no muscularis propria. Which statement best describes the mechanism of formation of these sacs?",
      options: [
        "Congenital failure of fusion of the longitudinal muscle layer",
        "Herniation of mucosa through circular muscle at points where the vasa recta penetrate",
        "Traction from adherent inflamed lymph nodes in the mesocolon",
        "Ischaemic necrosis of the taeniae coli with secondary outpouching",
        "Persistence of a vitellointestinal remnant on the antimesenteric border"
      ],
      correctAnswer: 1,
      explanation: "Colonic diverticula are acquired pulsion false diverticula: raised segmental pressure pushes mucosa and submucosa through the circular muscle at points of weakness where the vasa recta pierce the wall. They are not congenital, and traction diverticula from adherent nodes are a feature of the oesophagus, not the colon. Ischaemic necrosis of the taeniae is not a recognised mechanism. A vitellointestinal remnant gives rise to Meckel's diverticulum, a true diverticulum of the ileum on the antimesenteric border."
    },
    {
      id: "q2",
      question: "A 59-year-old man presents with two days of left iliac fossa pain and fever. CT shows a thickened sigmoid colon with fat stranding and a 6 cm pericolic abscess with an accessible percutaneous window. There is no free gas or diffuse fluid. He is haemodynamically stable. What is the most appropriate management?",
      options: [
        "Oral antibiotics and outpatient review in 48 hours",
        "Laparoscopic peritoneal lavage",
        "Emergency Hartmann's procedure",
        "Intravenous antibiotics with percutaneous image-guided drainage",
        "Urgent colonoscopy to exclude carcinoma"
      ],
      correctAnswer: 3,
      explanation: "This is a pericolic abscess (Hinchey I, WSES 2A) larger than 4 cm in a stable patient. The recommended treatment is intravenous antibiotics with percutaneous drainage, which avoids emergency surgery in most patients. Oral outpatient treatment is inadequate for a large abscess. Lavage and Hartmann's procedure are for generalised peritonitis or failed non-operative management. Colonoscopy during an acute attack risks perforation; it is done after recovery."
    },
    {
      id: "q3",
      question: "A 46-year-old immunocompetent woman has CT-confirmed uncomplicated sigmoid diverticulitis. She is afebrile, tolerating oral fluids, has pain controlled by oral analgesia, and lives with her family near the hospital. According to current evidence, which is the most appropriate plan?",
      options: [
        "Outpatient care with analgesia and early review, with antibiotics only if she fails to improve",
        "Admission for intravenous antibiotics and nil by mouth for five days",
        "Admission for urgent elective sigmoid colectomy during the same admission",
        "Outpatient care with mesalazine to prevent recurrence",
        "Admission for flexible sigmoidoscopy within 24 hours"
      ],
      correctAnswer: 0,
      explanation: "The AVOD and DIABOLO trials found that antibiotics did not speed recovery or prevent complications in CT-confirmed uncomplicated diverticulitis in immunocompetent patients, and DIVERTICULAR and DINAMO support outpatient care for well patients who tolerate oral intake. Routine admission with intravenous antibiotics and bowel rest is unnecessary. Resection is not indicated for a first uncomplicated attack. Mesalazine did not reduce recurrence in the PREVENT trials. Endoscopy should be deferred until inflammation has settled."
    },
    {
      id: "q4",
      question: "At laparotomy for generalised peritonitis, a 72-year-old man is found to have a perforated sigmoid diverticulum with an open hole and solid faeces throughout the peritoneal cavity. What is the Hinchey stage?",
      options: [
        "Stage Ia",
        "Stage Ib",
        "Stage II",
        "Stage III",
        "Stage IV"
      ],
      correctAnswer: 4,
      explanation: "Hinchey stage IV is generalised faecal peritonitis from a free perforation that communicates with the bowel lumen. Stage III is generalised purulent peritonitis, usually from a ruptured abscess with the perforation sealed, without faecal contamination. Stages Ia and Ib in the modified classification describe phlegmon and pericolic abscess, and stage II describes distant pelvic or retroperitoneal abscess. Faecal peritonitis carries the highest mortality and contraindicates laparoscopic lavage."
    },
    {
      id: "q5",
      question: "A 63-year-old man complains of passing bubbles in his urine and has had three urinary tract infections in six months, each growing mixed enteric organisms. He had an episode of left iliac fossa pain treated with antibiotics a year ago. Which investigation is most sensitive for confirming the likely diagnosis?",
      options: [
        "Intravenous urography",
        "Barium enema",
        "Contrast-enhanced CT of the abdomen and pelvis",
        "Cystoscopy",
        "Mid-stream urine culture"
      ],
      correctAnswer: 2,
      explanation: "Pneumaturia and recurrent mixed infections suggest a colovesical fistula, most commonly from diverticular disease. CT is the most sensitive test, showing gas in the bladder without instrumentation and thickening of adjacent bladder and sigmoid. Cystoscopy shows localised cystitis and excludes bladder cancer but often fails to see the opening. Barium enema demonstrates the tract less often. Urine culture supports but does not confirm a fistula. Intravenous urography has little role."
    },
    {
      id: "q6",
      question: "A 77-year-old woman on aspirin presents with painless passage of a large volume of maroon blood. Her pulse is 124 per minute and blood pressure 86/50 mmHg after two litres of crystalloid. Upper endoscopy is normal. What is the most appropriate next investigation?",
      options: [
        "Colonoscopy after four litres of oral bowel preparation",
        "Technetium-labelled red cell scan",
        "CT angiography",
        "Barium enema",
        "Exploratory laparotomy with blind left hemicolectomy"
      ],
      correctAnswer: 2,
      explanation: "In haemodynamically unstable lower gastrointestinal bleeding, once an upper source is excluded, CT angiography is the first investigation: it is quick, localises active bleeding and guides embolisation. Colonoscopy requires preparation and stability. A red cell scan is sensitive but slow and imprecise. Barium enema has no role and interferes with later tests. Blind segmental colectomy is condemned because of high rebleeding rates; if unlocalised, subtotal colectomy is required."
    },
    {
      id: "q7",
      question: "During elective sigmoid colectomy for recurrent diverticulitis, the surgeon must decide where to place the distal resection margin. Which choice is most important in reducing recurrence?",
      options: [
        "Placing the distal margin on the upper rectum where the taeniae splay out",
        "Placing the distal margin at the mid-sigmoid to preserve length",
        "Resecting all diverticula in the descending and transverse colon",
        "Performing high ligation of the inferior mesenteric artery at its origin",
        "Using a hand-sewn rather than a stapled anastomosis"
      ],
      correctAnswer: 0,
      explanation: "Recurrence after sigmoid colectomy is higher when the anastomosis is to the distal sigmoid rather than the rectum; the distal margin should be on the upper rectum, where the taeniae have spread out. The proximal margin goes on soft pliable colon, and it is unnecessary to remove all proximal diverticula. High ligation of the inferior mesenteric artery is a cancer principle and optional in benign disease. The anastomotic technique does not determine recurrence."
    },
    {
      id: "q8",
      question: "A 55-year-old man presents with acute left iliac fossa pain. The medical officer suggests flexible sigmoidoscopy the next morning to confirm the diagnosis. Why should this be avoided during the acute attack?",
      options: [
        "The diverticula cannot be seen when the colon is inflamed",
        "Sedation causes ileus in diverticulitis",
        "Bowel preparation causes colovesical fistula",
        "Biopsy of inflamed diverticula causes haemorrhage in most patients",
        "Insufflation can convert a sealed microperforation into a free perforation"
      ],
      correctAnswer: 4,
      explanation: "Acute diverticulitis usually involves a micro- or macroperforation sealed by pericolic tissue. Air insufflation during endoscopy raises intraluminal pressure and can disrupt the seal, causing free perforation and peritonitis. Colonoscopy is therefore deferred until about six to eight weeks after recovery. Inflamed diverticula may be difficult to see, but this is not the principal reason. Sedation, bowel preparation and biopsy are not recognised causes of ileus, fistula or bleeding in this context."
    },
    {
      id: "q9",
      question: "A 66-year-old man underwent Hartmann's procedure for faecal peritonitis. Six months later he asks about reversal. What is the most important preoperative step before reversal?",
      options: [
        "Routine ureteric stenting in every patient",
        "Evaluation of the remaining colon and rectal stump by endoscopy or contrast study",
        "Mechanical bowel preparation alone without further assessment",
        "Barium meal and follow-through",
        "Measurement of carcinoembryonic antigen in all patients"
      ],
      correctAnswer: 1,
      explanation: "Before reversal, the colon proximal to the stoma and the rectal stump should be evaluated, by colonoscopy and rectal stump endoscopy or contrast study, to exclude carcinoma, polyps and residual disease and to assess stump length. Ureteric stents may help in difficult cases but are not routine. Bowel preparation is part of preparation, not a substitute for assessment. Barium meal assesses the upper gut. CEA is not a routine requirement for benign disease."
    },
    {
      id: "q10",
      question: "A 52-year-old man has had five attacks of CT-confirmed uncomplicated diverticulitis in two years, each treated in the community. He has missed work repeatedly and is distressed by the symptoms. Which trial best supports offering him elective sigmoidectomy?",
      options: [
        "AVOD",
        "DIABOLO",
        "SCANDIV",
        "DIRECT",
        "DILALA"
      ],
      correctAnswer: 3,
      explanation: "The DIRECT trial randomised patients with recurrent or persistent diverticulitis to elective sigmoidectomy or conservative management and found better quality of life after surgery. AVOD and DIABOLO tested antibiotics versus no antibiotics in uncomplicated diverticulitis. SCANDIV and DILALA compared laparoscopic lavage with resection for perforated diverticulitis. Elective resection is offered to patients whose quality of life is impaired by recurrent attacks, not because of the number of attacks alone."
    },
    {
      id: "q11",
      question: "A 61-year-old woman has generalised peritonitis from perforated sigmoid diverticulitis. She is in septic shock requiring noradrenaline despite resuscitation, has diabetes and a serum albumin of 22 g/L, and has had symptoms for four days. Which operation is most appropriate?",
      options: [
        "Sigmoid colectomy with primary anastomosis and no stoma",
        "Laparoscopic lavage and drainage",
        "Sigmoid colectomy with primary anastomosis and loop ileostomy",
        "Hartmann's procedure",
        "Transverse loop colostomy and drainage without resection"
      ],
      correctAnswer: 3,
      explanation: "Septic shock on vasopressors, hypoalbuminaemia, diabetes and late presentation all favour Hartmann's procedure, which removes the source without risking an anastomosis in a hostile field. Primary anastomosis with or without ileostomy is reserved for stable, fit patients. Lavage is unsuitable in a shocked patient and in possible faecal contamination. Defunctioning without resection leaves the septic source and has higher mortality than resection."
    },
    {
      id: "q12",
      question: "A 58-year-old man presents with lower abdominal pain and fever. Plain chest radiograph shows no free gas. CT is not available tonight. Ultrasound by an experienced radiologist shows a thickened, non-compressible sigmoid wall with inflamed surrounding fat and no collection. What is the most appropriate interpretation?",
      options: [
        "Ultrasound cannot diagnose diverticulitis and the result should be disregarded",
        "Graded compression ultrasound has high accuracy for diverticulitis in experienced hands",
        "The findings are diagnostic of sigmoid carcinoma",
        "The findings indicate sigmoid volvulus",
        "Ultrasound is reliable for excluding free gas and no further imaging is ever needed"
      ],
      correctAnswer: 1,
      explanation: "Graded compression ultrasound performed by an experienced operator has diagnostic accuracy approaching CT for diverticulitis, and supports a step-up approach with CT reserved for inconclusive or complicated cases. The findings described are typical of diverticulitis, although carcinoma must be excluded later. Volvulus produces gross distension and a coffee-bean sign on plain film. Ultrasound is poor at excluding free gas, so CT remains important when complications are suspected."
    },
    {
      id: "q13",
      question: "A 74-year-old woman has painless bright red rectal bleeding. Colonoscopy after bowel preparation shows a diverticulum in the ascending colon with a visible vessel and adherent clot. Her observations are stable. What is the most appropriate treatment?",
      options: [
        "Right hemicolectomy during the same admission",
        "Subtotal colectomy",
        "Observation only, as all diverticular bleeding stops spontaneously",
        "Oral tranexamic acid and discharge",
        "Endoscopic haemostasis with adrenaline injection combined with clips or band ligation"
      ],
      correctAnswer: 4,
      explanation: "Stigmata of recent haemorrhage, such as a visible vessel or adherent clot, should be treated endoscopically, with adrenaline injection combined with mechanical therapy such as clips or band ligation. This reduces rebleeding and the need for surgery. Surgery is reserved for failure of endoscopic and radiological therapy. Although most diverticular bleeding stops, a visible vessel carries a high rebleeding risk, so observation is inappropriate. Tranexamic acid has not been shown to improve outcomes in gastrointestinal bleeding."
    },
    {
      id: "q14",
      question: "A 48-year-old man recovers from his first episode of CT-confirmed uncomplicated diverticulitis. He asks how to reduce the risk of further attacks. Which advice is best supported by evidence?",
      options: [
        "Increase dietary fibre, exercise regularly, lose weight and stop smoking",
        "Avoid nuts, seeds and popcorn",
        "Take mesalazine daily for at least two years",
        "Have an elective sigmoid colectomy because he is under fifty",
        "Take prophylactic oral ciprofloxacin one week in every month"
      ],
      correctAnswer: 0,
      explanation: "Cohort data associate fibre, physical activity, weight control and non-smoking with lower risk of diverticulitis and complications, making this the best advice. A large cohort study showed no increased risk with nuts, seeds or popcorn. Mesalazine did not reduce recurrence in randomised trials. Age under fifty is no longer an indication for resection. Cyclical prophylactic antibiotics are not recommended and encourage resistance."
    },
    {
      id: "q15",
      question: "A 79-year-old woman underwent hysterectomy 15 years ago. She now reports passing flatus and faecal material per vagina. She had treatment for 'abdominal infection' last year. What is the most likely diagnosis?",
      options: [
        "Rectovaginal fistula from obstetric injury",
        "Vesicovaginal fistula",
        "Colovaginal fistula from diverticular disease",
        "Ureterovaginal fistula",
        "Vaginal vault prolapse"
      ],
      correctAnswer: 2,
      explanation: "Colovaginal fistula from sigmoid diverticular disease typically occurs in women who have had a hysterectomy, because the uterus no longer separates the sigmoid from the vaginal vault. The passage of flatus and faeces after a probable episode of diverticulitis supports this. Obstetric rectovaginal fistula presents after childbirth. Vesicovaginal and ureterovaginal fistulas leak urine, not faeces or gas. Vault prolapse does not cause faecal discharge."
    },
    {
      id: "q16",
      question: "A 50-year-old renal transplant recipient on tacrolimus and prednisolone presents with mild left iliac fossa pain. CT shows uncomplicated sigmoid diverticulitis. He is stable. What is the most appropriate management?",
      options: [
        "Admission for intravenous antibiotics with close monitoring",
        "Outpatient observation without antibiotics",
        "Emergency Hartmann's procedure",
        "Laparoscopic lavage",
        "Immediate cessation of all immunosuppression"
      ],
      correctAnswer: 0,
      explanation: "Immunosuppressed patients were excluded from the trials supporting observation without antibiotics. They are more likely to develop complicated disease and perforation, with high mortality, and their signs are masked. Admission with intravenous antibiotics and close monitoring is appropriate. Emergency surgery or lavage is not indicated for uncomplicated disease. Immunosuppression should be reviewed with the transplant team, not stopped abruptly, because of the risk of graft rejection."
    },
    {
      id: "q17",
      question: "A 62-year-old woman recovers from an episode of diverticulitis complicated by a 5 cm pelvic abscess treated with percutaneous drainage. She has no further symptoms. Which follow-up investigation is required?",
      options: [
        "No follow-up is needed once the abscess has resolved",
        "Repeat CT every three months for two years",
        "Colonoscopy about six to eight weeks after recovery",
        "Barium meal and follow-through",
        "Serum CEA alone"
      ],
      correctAnswer: 2,
      explanation: "After complicated diverticulitis, the risk of an underlying carcinoma is several-fold higher than after uncomplicated disease, so colonoscopy (or CT colonography if colonoscopy is incomplete) is recommended once inflammation has settled, usually at six to eight weeks. Repeated CT is unnecessary radiation. Barium meal studies the upper gut. CEA is not a screening tool. The discussion about elective resection after a pelvic abscess can take place at the same time."
    },
    {
      id: "q18",
      question: "A 70-year-old man presents with three weeks of increasing constipation and abdominal distension. Colonoscopy shows a tight sigmoid stricture in a segment containing diverticula; biopsies show inflammation only. What is the most appropriate management?",
      options: [
        "Reassure him that the biopsies exclude malignancy and discharge",
        "Endoscopic colonic stenting as definitive treatment",
        "High-fibre diet and laxatives with review in a year",
        "Sigmoid resection, because carcinoma cannot be excluded reliably",
        "Course of oral antibiotics and repeat colonoscopy in three months"
      ],
      correctAnswer: 3,
      explanation: "A diverticular stricture cannot be reliably distinguished from carcinoma by imaging or endoscopy, and biopsies may be falsely negative because the tumour can be submucosal or hidden beneath inflammation. Symptomatic strictures should therefore be resected. Stents are less effective and riskier in benign diverticular strictures. Fibre and laxatives worsen obstructive symptoms. Antibiotics do not treat a fibrotic stricture, and delaying resection risks missing a carcinoma or progression to obstruction."
    },
    {
      id: "q19",
      question: "A 56-year-old man has Hinchey III purulent peritonitis from perforated diverticulitis. After resuscitation he is stable, fit and has no comorbidity, and an experienced colorectal surgeon is operating. Which option does the best current evidence support?",
      options: [
        "Laparoscopic lavage as the routine procedure for all such patients",
        "Sigmoidectomy with primary anastomosis and diverting ileostomy",
        "Transverse loop colostomy alone",
        "Non-operative management with antibiotics",
        "Total colectomy with ileorectal anastomosis"
      ],
      correctAnswer: 1,
      explanation: "In stable, fit patients with purulent or faecal peritonitis, the DIVA arm of LADIES and the DIVERTI trial found similar morbidity and mortality to Hartmann's procedure, with better stoma-free survival after primary anastomosis with diverting ileostomy. Lavage had more reinterventions and persisting sepsis in LOLA and SCANDIV and is used only selectively. Defunctioning without resection and non-operative management leave the septic source. Total colectomy is excessive for sigmoid disease."
    },
    {
      id: "q20",
      question: "An 82-year-old man has massive haematochezia with shock. CT angiography shows no active bleeding, and colonoscopy is impossible because of torrential bleeding. Interventional radiology is unavailable. At laparotomy, the source cannot be localised despite on-table endoscopy. What is the most appropriate operation?",
      options: [
        "Left hemicolectomy, because most diverticula are in the sigmoid",
        "Right hemicolectomy, because most diverticular bleeds are right-sided",
        "Sigmoid colectomy with end colostomy",
        "Closure of the abdomen and continued transfusion",
        "Subtotal colectomy"
      ],
      correctAnswer: 4,
      explanation: "When a life-threatening colonic bleed cannot be localised, subtotal colectomy with ileorectal anastomosis or end ileostomy is the recommended operation, because blind segmental resection carries a high rebleeding rate and mortality. Although a large share of diverticular bleeds are right-sided, this is not reliable enough to guide blind right or left resection. Closing the abdomen while the patient continues to bleed despite transfusion is not appropriate in an operable patient."
    },
    {
      id: "q21",
      question: "Which statement about the anatomy of colonic diverticula best explains why diverticular bleeding can be brisk?",
      options: [
        "Diverticula arise from the rectum where the venous plexus is richest",
        "Diverticula form in the longitudinal muscle of the taeniae coli",
        "Diverticula contain all layers of the bowel wall including muscle",
        "Diverticula arise only on the antimesenteric border away from vessels",
        "The vas rectum is draped over the dome of the diverticulum, covered only by thin mucosa"
      ],
      correctAnswer: 4,
      explanation: "Each diverticulum forms where a vas rectum penetrates the circular muscle, so the vessel becomes stretched over the dome or neck, separated from the lumen by thin mucosa. Asymmetric thinning and rupture of the vessel produce arterial bleeding. Diverticula do not arise in the rectum, which has a complete longitudinal layer. They form between, not within, the taeniae. They are false diverticula lacking muscle. They lie near the mesenteric side where vessels enter, not away from them."
    },
    {
      id: "q22",
      question: "A 34-year-old woman presents with left iliac fossa pain, fever and tenderness. She is sexually active and her last menstrual period was seven weeks ago. Which is the most important first investigation?",
      options: [
        "Contrast-enhanced CT of the abdomen and pelvis",
        "Flexible sigmoidoscopy",
        "Barium enema",
        "Urinary or serum pregnancy test",
        "Serum CEA"
      ],
      correctAnswer: 3,
      explanation: "In any woman of reproductive age with lower abdominal pain, a pregnancy test is mandatory first: ectopic pregnancy must be excluded, and pregnancy changes the choice of imaging (ultrasound or MRI rather than CT) and antibiotics. CT may follow if she is not pregnant. Endoscopy and barium enema are inappropriate in an acute inflammatory presentation. CEA is a cancer marker with no role in acute diagnosis."
    },
    {
      id: "q23",
      question: "A 65-year-old man is admitted with diverticulitis and a 2.5 cm pericolic abscess on CT. He is stable with localised tenderness. What is the most appropriate initial management?",
      options: [
        "Emergency laparotomy and Hartmann's procedure",
        "Percutaneous drainage of the abscess under CT guidance",
        "Intravenous antibiotics alone with clinical and CRP review",
        "Discharge without antibiotics",
        "Laparoscopic lavage"
      ],
      correctAnswer: 2,
      explanation: "Small pericolic abscesses, generally under about 3–4 cm, usually resolve with intravenous antibiotics alone, and are often too small to drain safely. Percutaneous drainage is reserved for larger collections. Emergency surgery and lavage are for generalised peritonitis or failure of non-operative treatment. Discharge without antibiotics is appropriate only for uncomplicated disease in immunocompetent patients, not for an abscess. Failure to improve within 48–72 hours should prompt repeat imaging."
    },
    {
      id: "q24",
      question: "A 64-year-old woman with pain-predominant symptoms in the left iliac fossa for two years has normal inflammatory markers during episodes and CT shows sigmoid diverticula without inflammation. She requests elective sigmoid resection. What is the most appropriate response?",
      options: [
        "Explain that her symptoms may be functional and that resection may not relieve them, and manage conservatively",
        "Proceed with laparoscopic sigmoid colectomy because she has diverticula",
        "Perform Hartmann's procedure electively to rest the colon",
        "Prescribe long-term metronidazole",
        "Offer extended left hemicolectomy to remove all diverticula"
      ],
      correctAnswer: 0,
      explanation: "Recurrent pain with normal inflammatory markers and no CT evidence of inflammation suggests symptomatic uncomplicated diverticular disease, which overlaps with irritable bowel syndrome. Resection often fails to relieve such pain. Conservative management with dietary advice, analgesia and attention to functional symptoms is appropriate. Resection is offered when there is objective recurrent or smouldering inflammation impairing quality of life. Elective Hartmann's, long-term antibiotics and extended resection are not indicated."
    },
    {
      id: "q25",
      question: "A 60-year-old man is being prepared for emergency laparotomy for perforated sigmoid diverticulitis. Which preoperative step most improves his long-term quality of life if a stoma is formed?",
      options: [
        "Insertion of a central venous catheter",
        "Counselling and marking of the stoma site before surgery",
        "Routine mechanical bowel preparation",
        "Insertion of bilateral ureteric stents",
        "Administration of oral neomycin"
      ],
      correctAnswer: 1,
      explanation: "Preoperative counselling and stoma site marking, ideally with a stoma nurse, reduce stoma complications such as leakage and skin problems and improve adjustment, which matters greatly in a setting where appliances are costly. Central lines support resuscitation but do not affect stoma outcomes. Bowel preparation is not feasible or useful in an emergency with peritonitis. Ureteric stents may aid elective dissection but delay emergency surgery. Oral neomycin has no role in emergency surgery."
    }
  ]
};

export default article;
