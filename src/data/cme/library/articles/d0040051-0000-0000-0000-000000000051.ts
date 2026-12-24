import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Diverticular Disease of the Colon: From Diverticulosis to Complicated Diverticulitis`,

  overview: `Diverticular disease of the colon is one of the commonest benign conditions of the large bowel in the world and one of the commonest reasons an older adult in an industrialised country is admitted to a general surgical ward. It spans a wide spectrum: from asymptomatic diverticulosis found by chance at colonoscopy or on a CT scan, through chronic symptomatic disease and uncomplicated acute diverticulitis, to abscess, free perforation with purulent or faecal peritonitis, fistula into the bladder or vagina, stricture with large bowel obstruction, and massive lower gastrointestinal haemorrhage. The same patient may pass through several of these stages, or present for the first time with the most dangerous of them.

For a long time diverticular disease was regarded as rare in sub-Saharan Africa. Burkitt and Painter, drawing in part on their experience in East Africa, used that rarity to build the fibre hypothesis: a diet rich in unrefined plant fibre produces bulky stools, low intracolonic pressures and therefore no diverticula. The picture is changing. In Nigerian teaching hospitals, including Enugu, diverticulosis is now seen regularly at colonoscopy and on barium studies in older urban patients, diverticular bleeding is a recognised cause of lower gastrointestinal haemorrhage in the elderly, and surgeons are increasingly asked to manage complicated diverticulitis. Because colonoscopy and CT are not always available, and because colorectal cancer, amoebic colitis, intestinal tuberculosis and sigmoid volvulus are common competing diagnoses in our setting, the Nigerian surgeon needs a sound grasp of both the modern evidence and the clinical judgement that replaces technology when technology is absent.

Management has changed more in the last fifteen years than in the preceding fifty. Randomised trials have shown that many patients with uncomplicated diverticulitis do not need antibiotics; the old rule that two attacks mandate sigmoid colectomy has been abandoned; percutaneous drainage has replaced laparotomy for most abscesses; and primary anastomosis, with or without a protecting ileostomy, now challenges Hartmann's procedure for perforated disease in stable patients. Yet Hartmann's procedure remains a life-saving operation for the septic, unstable patient with faecal peritonitis, and in many African hospitals it is still the safest choice.

This lecture works from definitions, epidemiology and applied anatomy through pathogenesis, classification systems (Hinchey, modified Hinchey and the CT-based WSES classification), clinical presentation and differential diagnosis, investigations and their interpretation, and then the step-by-step management of each clinical form: uncomplicated diverticulitis, abscess, perforation, fistula, stricture and bleeding. It describes the principles of elective and emergency sigmoid resection, postoperative complications, prognosis, special groups (young, immunocompromised, elderly, pregnant and right-sided disease) and practice in resource-limited settings. It closes with key points, examination guidance and 25 self-assessment questions pitched at final MBBS and fellowship Part II level.`,

  learningObjectives: [
    `Define diverticulum, diverticulosis, diverticular disease, symptomatic uncomplicated diverticular disease, and uncomplicated and complicated diverticulitis, and explain why colonic diverticula are false (pulsion) diverticula.`,
    `Describe the epidemiology of diverticular disease globally and in Nigeria, and the evidence for and against the fibre hypothesis and other risk factors such as obesity, smoking, NSAIDs, physical inactivity and genetics.`,
    `Relate the applied anatomy of the sigmoid colon (vasa recta, taeniae, blood supply, ureter and rectosigmoid junction) to the pathogenesis of diverticula and to the technique of sigmoid resection.`,
    `Classify acute diverticulitis using the Hinchey, modified Hinchey and WSES CT classifications, and use the classification to choose management.`,
    `Recognise the clinical features of each complication (abscess, perforation, fistula, stricture, bleeding) and construct a differential diagnosis appropriate to a Nigerian patient.`,
    `Select and interpret investigations, including CRP, CT with intravenous contrast, ultrasound and delayed colonoscopy, and know when colonoscopy and contrast enema are contraindicated.`,
    `Manage uncomplicated diverticulitis according to current guidelines, including the selective use of antibiotics and outpatient care.`,
    `Plan the management of diverticular abscess, purulent and faecal peritonitis, colovesical fistula, stricture and diverticular bleeding, including the choice between Hartmann's procedure, primary anastomosis with or without ileostomy, laparoscopic lavage and damage control surgery.`,
    `State the modern indications for elective sigmoid colectomy and the operative principles that reduce recurrence and complications.`,
    `Adapt diagnosis and management to resource-limited settings without CT, colonoscopy, interventional radiology or intensive care.`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Precise terminology matters because guidelines, trials and examiners use these terms in specific ways, and because the management of each entity is different.

| Term | Definition |
|---|---|
| Diverticulum | A sac-like protrusion of the wall of a hollow viscus |
| True diverticulum | Contains all layers of the bowel wall, e.g. Meckel's diverticulum, caecal solitary diverticulum |
| False (pulsion) diverticulum | Mucosa and submucosa herniate through the muscularis propria; colonic sigmoid diverticula are of this type |
| Diverticulosis | The presence of diverticula, without symptoms or inflammation |
| Diverticular disease | Diverticulosis that is clinically significant: symptoms, inflammation or complications |
| SUDD | Symptomatic uncomplicated diverticular disease: recurrent abdominal pain attributed to diverticula without overt inflammation |
| Acute diverticulitis | Inflammation, usually with micro or macroperforation, of a diverticulum and surrounding colon |
| Uncomplicated diverticulitis | Inflammation confined to the colon wall and pericolic fat, without abscess, free perforation, fistula, obstruction or bleeding |
| Complicated diverticulitis | Diverticulitis with abscess, perforation, fistula, obstruction or stricture |
| Diverticular bleeding | Haemorrhage from a vas rectum stretched over a diverticulum, usually without inflammation |
| SCAD | Segmental colitis associated with diverticulosis: chronic mucosal inflammation between diverticula, resembling IBD |

Two further terms appear in modern guidelines. **Smouldering or persistent diverticulitis** describes ongoing symptoms and inflammatory signs that never fully settle after an attack. **Recurrent diverticulitis** is a new attack after a symptom-free interval; definitions vary between studies, and many use an interval of about three months to separate a true recurrence from an attack that never settled.

It is worth emphasising that most people with diverticulosis never develop symptoms. Diverticulosis found incidentally at colonoscopy is not an indication for treatment beyond general dietary advice, and the patient should not be labelled as having a disease that requires follow-up.`,
      subsections: [
        {
          title: `Why colonic diverticula are false diverticula`,
          content: `The typical sigmoid diverticulum consists of mucosa and submucosa covered by serosa and a variable cuff of fat, without a muscular coat. It forms by herniation through the circular muscle at points of weakness where the vasa recta penetrate the wall to reach the submucosa. These are therefore pulsion diverticula, produced by raised intraluminal pressure pushing mucosa outwards through an anatomical gap. By contrast, the rare solitary caecal diverticulum and Meckel's diverticulum are true diverticula with all layers, and the pathology, natural history and treatment differ. In Asian populations right-sided colonic diverticula are often regarded as true, possibly congenital, and are frequently multiple, which partly explains the different epidemiology described below.`
        },
        {
          title: `Distinguishing the clinical entities`,
          content: `In practice the surgeon asks four questions of every patient with diverticula:

1. Are the diverticula causing any symptoms at all, or are they incidental?
2. If there is pain, is there objective evidence of inflammation (fever, raised CRP or white cell count, CT changes)?
3. If there is inflammation, is it uncomplicated or complicated by abscess, free perforation, fistula or obstruction?
4. Is the presentation bleeding rather than inflammation? The two rarely coexist, and their investigation and treatment are entirely different.

Answering these questions in order prevents the two classical errors: operating on incidental diverticulosis, and treating a perforated colon as if it were simple diverticulitis.`
        }
      ]
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Diverticulosis is strongly age-related. In Western populations it is uncommon before 40 years, affects roughly a third of people by the age of 60 and well over half of those in their eighties. Prevalence is similar in men and women overall, with a male predominance among younger patients and a female predominance in older ones. Left-sided, predominantly sigmoid disease accounts for about 90% of cases in Europe and North America. In East Asian countries such as Japan, Korea and Singapore, right-sided disease predominates and tends to affect younger patients.

The lifetime risk of an episode of acute diverticulitis in a person with diverticulosis was traditionally quoted as 10–25%. Longer-term cohort data using strict, CT-confirmed definitions suggest that it is considerably lower, in the order of 5% or less over a decade. Diverticular bleeding occurs in a similar small proportion. Although complications are infrequent per person, the very high prevalence of diverticulosis in ageing populations makes the absolute burden large, and admissions for diverticulitis have risen in many countries, especially among younger adults.`,
      subsections: [
        {
          title: `The African and Nigerian picture`,
          content: `Painter and Burkitt contrasted the high frequency of diverticular disease in Britain with its near absence in rural Africans who ate a high-fibre, largely unrefined diet. Their observations generated the fibre hypothesis and made Africa the classic example of a low-prevalence region.

Contemporary Nigerian experience is different. Colonoscopy and barium enema series from Nigerian teaching hospitals, including centres in the south-east and south-west, now report diverticulosis as a regular finding in older patients, with left-sided disease predominating as in the West, although right-sided and pancolonic diverticula are also described. Diverticular haemorrhage is reported among the commonest causes of lower gastrointestinal bleeding in elderly Nigerians undergoing colonoscopy. Reported frequencies vary widely between centres and are drawn from selected endoscopy populations, so they should not be quoted as population prevalence; reliable community data for Nigeria do not exist.

Several factors probably explain the apparent rise: urbanisation and a shift to refined, low-fibre diets with more meat; increasing obesity and physical inactivity; longer life expectancy; and, importantly, much wider access to colonoscopy and CT, which detect disease that was previously missed. The practical message is that diverticular disease can no longer be dismissed as a Western condition when an older Nigerian presents with left iliac fossa pain or rectal bleeding.`
        },
        {
          title: `Risk factors`,
          content: `| Factor | Direction and strength of association |
|---|---|
| Age | Strongest determinant of diverticulosis |
| Low dietary fibre | Classical hypothesis; prospective data link high fibre intake with lower risk of diverticulitis, but the link with diverticulosis itself is inconsistent |
| Red and processed meat | Higher risk of diverticulitis in prospective cohorts |
| Obesity, especially central | Higher risk of diverticulitis and of bleeding |
| Physical inactivity | Vigorous activity is associated with lower risk |
| Smoking | Higher risk of complicated disease and perforation |
| NSAIDs and aspirin | Higher risk of perforation and of bleeding |
| Corticosteroids and opioids | Higher risk of perforation; steroids also mask signs |
| Immunosuppression, transplantation | More severe and complicated disease, higher mortality |
| Connective tissue disorders | Ehlers–Danlos, Marfan, Williams syndromes and polycystic kidney disease predispose to early disease |
| Genetics | Twin studies suggest heritability in the order of 40–50% |
| Nuts, seeds, popcorn, corn | Not associated with increased risk; avoidance is no longer advised |

The last row deserves emphasis. A large prospective cohort study from the Health Professionals Follow-up Study found no increase in diverticulitis or diverticular bleeding with nut, corn or popcorn consumption, and an inverse association for nuts and popcorn. Patients should not be told to avoid seeds or groundnuts.`
        }
      ]
    },
    {
      title: `Applied Anatomy of the Sigmoid Colon`,
      content: `Knowing the anatomy of the sigmoid colon explains why diverticula form where they do, why inflammation spreads in particular directions, and how a safe resection is performed.

The colon wall has a complete inner circular muscle layer, but its outer longitudinal muscle is concentrated into three taeniae coli: the taenia mesocolica, taenia omentalis and taenia libera. The vasa recta, terminal branches of the marginal artery, pierce the circular muscle on each side of the mesenteric taenia and between the mesenteric and antimesenteric taeniae. These four rows of vascular entry points are the weak spots through which diverticula herniate, which is why diverticula usually lie in two to four rows between the taeniae and almost never on the antimesenteric border. Each diverticulum is draped over, or closely related to, its penetrating vas rectum, which explains diverticular bleeding.

At the rectosigmoid junction the taeniae spread out to form a continuous longitudinal muscle coat over the rectum. Diverticula almost never form in the rectum, and this has direct surgical consequences: the distal resection margin is placed on the upper rectum, where the taeniae have splayed, because anastomosis to residual distal sigmoid carries a higher risk of recurrence.`,
      subsections: [
        {
          title: `Blood supply and lymphatics`,
          content: `The sigmoid colon is supplied by two to four sigmoid branches of the inferior mesenteric artery (IMA), which arises from the aorta at about the level of the third lumbar vertebra. The IMA continues as the superior rectal artery. The marginal artery of Drummond connects the middle colic, left colic and sigmoid arteries along the mesenteric border, and the arc of Riolan, when present, links the middle colic and left colic systems more centrally. Venous drainage is to the inferior mesenteric vein, which runs lateral to the duodenojejunal flexure to join the splenic vein.

For benign disease there is no oncological need for a high tie of the IMA. Many surgeons divide the sigmoid vessels close to the bowel or preserve the IMA and superior rectal artery, which may protect the autonomic nerves and the blood supply to the rectal stump. A high tie may still be needed to obtain length for a tension-free anastomosis, and whenever cancer has not been excluded the resection should follow oncological principles.`
        },
        {
          title: `Relations that matter in surgery`,
          content: `- The left ureter crosses the pelvic brim over the bifurcation of the common iliac artery, directly beneath the root of the sigmoid mesocolon. Inflammation can draw it into the phlegmon, and it is the structure most at risk during sigmoid resection.
- The left gonadal vessels lie lateral and parallel to the ureter in the same plane.
- The bladder, uterus, vagina, small bowel loops and the lateral pelvic wall lie in contact with a redundant sigmoid loop, which explains the sites of fistula and abscess.
- The hypogastric nerves and the superior hypogastric plexus lie anterior to the aortic bifurcation and sacral promontory; injury causes ejaculatory and bladder dysfunction.
- The splenic flexure may need mobilisation to bring healthy descending colon down to the rectum without tension, especially after a long resection or in a patient with a short colon.`
        },
        {
          title: `Physiology of colonic pressure`,
          content: `The sigmoid is the narrowest segment of the colon and the site of the highest intraluminal pressures. During segmentation, contractions of the circular muscle at two points close off short chambers in which pressure can rise sharply. Laplace's law states that wall tension is proportional to pressure multiplied by radius; for a given tension, a narrow segment generates higher pressure. Small, hard stools from a low-fibre diet promote vigorous segmentation and high pressure in this narrow segment, which pushes mucosa through the weak points described above.`
        }
      ]
    },
    {
      title: `Pathogenesis and Pathology`,
      content: `Diverticula result from an interaction between raised intraluminal pressure, structural weakness of the colon wall, altered motility and, in diverticulitis, inflammation and the gut microbiome. No single mechanism explains all cases.`,
      subsections: [
        {
          title: `Structural and motility changes`,
          content: `The muscular wall in diverticular disease is characteristically thickened, with shortening of the taeniae and concertina-like folding of the circular muscle, an appearance called myochosis. This thickening is due to increased elastin deposition in the taeniae and altered collagen, not to true muscle hypertrophy. With age, collagen cross-linking increases and the wall loses tensile strength, while elastin deposition shortens the taeniae and narrows the lumen. Motility studies show increased segmental activity and an exaggerated pressure response to meals and to neostigmine. Enteric nervous system changes, including reduced interstitial cells of Cajal and altered cholinergic and nitrergic innervation, have been described, which may explain the visceral hypersensitivity seen in symptomatic uncomplicated disease.`
        },
        {
          title: `How diverticulitis develops`,
          content: `The traditional explanation was that a faecalith obstructs the narrow neck of a diverticulum, as in appendicitis, causing inflammation, ischaemia and microperforation. This probably applies in a minority. The modern view is that diverticulitis is primarily an inflammatory process, possibly triggered by changes in the microbiome and mucosal barrier, with erosion of the diverticular wall leading to micro or macroperforation. The resulting inflammation may be:

- contained within the pericolic fat as a phlegmon;
- walled off by mesentery, omentum, small bowel or pelvic organs as an abscess;
- discharged into an adjacent organ, producing a fistula;
- released into the free peritoneal cavity as purulent peritonitis (rupture of an abscess or inflamed diverticulum, without open communication with the lumen); or
- associated with a frank perforation in open communication with the lumen, producing faecal peritonitis.

Repeated inflammation leads to fibrosis and stricture. The thickened, fibrotic sigmoid may then obstruct or become indistinguishable from carcinoma.

This understanding of diverticulitis as an inflammatory rather than purely infective condition underlies the trials that showed antibiotics can be omitted in carefully selected uncomplicated cases.`
        },
        {
          title: `Pathogenesis of bleeding`,
          content: `As a diverticulum forms, the vas rectum is stretched over its dome and separated from the lumen only by mucosa. Asymmetric intimal thickening and medial thinning of the vessel on its luminal side, without inflammation, predispose to rupture into the lumen. Bleeding is therefore arterial, painless and often brisk, but usually stops spontaneously. Although most diverticula lie in the sigmoid, a disproportionate share of diverticular haemorrhage arises from the right colon, probably because right-sided diverticula have wider necks and domes that expose a longer length of vessel. Antiplatelet drugs, anticoagulants, NSAIDs, hypertension and obesity increase the risk.`
        }
      ]
    },
    {
      title: `Classification Systems`,
      content: `Classification is used to describe severity, to compare outcomes between studies and, most importantly, to choose treatment. The Hinchey classification was devised for operative findings in perforated disease before CT was routine; modified Hinchey and CT-based classifications such as the WSES system now guide decisions before any operation.`,
      subsections: [
        {
          title: `Hinchey and modified Hinchey classifications`,
          content: `| Stage | Original Hinchey | Modified Hinchey (Wasvary) |
|---|---|---|
| 0 | Not defined | Mild clinical diverticulitis |
| I | Pericolic or mesenteric abscess | Ia: confined pericolic inflammation or phlegmon; Ib: pericolic or mesocolic abscess |
| II | Pelvic, intra-abdominal or retroperitoneal abscess (distant from the colon) | Pelvic, distant intra-abdominal or retroperitoneal abscess |
| III | Generalised purulent peritonitis | Generalised purulent peritonitis |
| IV | Generalised faecal peritonitis | Generalised faecal peritonitis |

A Hinchey III perforation does not communicate freely with the bowel lumen; pus is present but there is no faecal soiling. In Hinchey IV there is a free communication and faeces in the peritoneal cavity, and mortality is several times higher. Distinguishing the two often requires laparoscopy or laparotomy; CT showing large-volume extraluminal gas or contrast suggests stage IV.`
        },
        {
          title: `WSES CT classification`,
          content: `The World Society of Emergency Surgery (WSES) classification is based on CT findings and is widely used in current guidelines.

| WSES stage | CT findings | Usual management |
|---|---|---|
| 0 | Diverticula, thickened wall, increased density of pericolic fat | Uncomplicated: outpatient, selective antibiotics |
| 1A | Pericolic air bubbles or small pericolic fluid without abscess, within 5 cm of the colon | Antibiotics, usually inpatient |
| 1B | Abscess 4 cm or less | Intravenous antibiotics |
| 2A | Abscess larger than 4 cm | Percutaneous drainage plus antibiotics |
| 2B | Distant gas, more than 5 cm from the inflamed segment | Antibiotics, close observation; low threshold for surgery |
| 3 | Diffuse fluid without distant free gas | Surgery (resection, lavage in selected cases) |
| 4 | Diffuse fluid with distant free gas | Emergency surgery |

Note that WSES uses 4 cm as the abscess size threshold, whereas many surgeons and the older literature use 3 cm. The exact number matters less than the principle: small abscesses usually resolve with antibiotics, larger ones usually need drainage.`
        },
        {
          title: `Other classifications you may meet`,
          content: `- **Ambrosetti CT classification**: divides diverticulitis into moderate (wall thickening and fat stranding) and severe (abscess, extraluminal air or contrast); an early CT-based system that predicted failure of conservative treatment.
- **Hansen–Stock classification**: a German clinical-radiological staging from stage 0 (diverticulosis) to stage III (chronic recurrent diverticulitis).
- **Classification of Diverticular Disease (CDD)**: the German guideline system, which incorporates asymptomatic, acute uncomplicated, acute complicated, chronic disease and bleeding.
- **Clinical descriptors used by ASCRS and NICE**: uncomplicated versus complicated; smouldering; recurrent; and diverticular bleeding.

For examinations, know the Hinchey and modified Hinchey stages by heart and be able to describe one CT classification.`
        }
      ]
    },
    {
      title: `Clinical Presentation and Differential Diagnosis`,
      content: `The clinical picture depends on the stage of disease. A careful history and examination remain the foundation of diagnosis, especially where CT is not immediately available.`,
      subsections: [
        {
          title: `Asymptomatic diverticulosis and SUDD`,
          content: `Most people with diverticula have no symptoms. Patients with symptomatic uncomplicated diverticular disease describe recurrent left lower abdominal pain, often worse after meals and relieved by defaecation or passage of flatus, with bloating and altered bowel habit. There is no fever, the white count and CRP are normal and CT shows no inflammation. The overlap with irritable bowel syndrome is considerable, and visceral hypersensitivity is thought to be common to both. The diagnosis requires exclusion of colorectal cancer, particularly in patients over 40–50 years or with alarm features such as weight loss, anaemia or rectal bleeding.`
        },
        {
          title: `Acute uncomplicated diverticulitis`,
          content: `The classical presentation is constant pain in the left iliac fossa, present for one to several days, often preceded by milder intermittent pain. It is sometimes called left-sided appendicitis. A redundant sigmoid loop lying across the midline can produce suprapubic or even right iliac fossa pain. Associated features include:

- low-grade fever and malaise;
- anorexia, nausea and occasionally vomiting;
- change in bowel habit, more often constipation than diarrhoea;
- urinary frequency or dysuria when the inflamed sigmoid lies against the bladder;
- localised tenderness and guarding in the left iliac fossa, sometimes with a tender palpable mass (phlegmon);
- tenderness on rectal or vaginal examination when the loop lies in the pelvis.

The classical triad of left lower quadrant pain, fever and leucocytosis is often incomplete, particularly in the elderly. Clinical diagnosis alone is wrong in a substantial proportion of patients in published series (figures of a third or more are commonly quoted), which is why imaging is recommended whenever available.`
        },
        {
          title: `Complicated diverticulitis`,
          content: `- **Abscess**: persistent or swinging fever, a tender mass in the left iliac fossa or pelvis, failure to improve after 48–72 hours of treatment, and rising inflammatory markers. A pelvic abscess may be felt as a tender boggy mass anteriorly on rectal examination, with mucous diarrhoea and tenesmus.
- **Free perforation and peritonitis**: sudden worsening of pain which becomes generalised, with tachycardia, hypotension, generalised guarding and rigidity, and absent bowel sounds. Elderly and immunosuppressed patients, and those on steroids, may show surprisingly few signs.
- **Fistula**: colovesical fistula, the commonest, presents with pneumaturia, faecaluria and recurrent or polymicrobial urinary tract infection; it is more common in men because the uterus lies between the sigmoid and bladder in women. Colovaginal fistula, usually after hysterectomy, presents with passage of flatus or faeculent discharge per vaginam. Colocutaneous, coloenteric and colouterine fistulas are rarer.
- **Stricture and obstruction**: progressive constipation, abdominal distension and colicky pain, sometimes presenting as acute large bowel obstruction. Small bowel obstruction can occur when a loop of ileum is adherent to the inflamed sigmoid.
- **Bleeding**: see below; it is usually painless and not associated with diverticulitis.`
        },
        {
          title: `Diverticular haemorrhage`,
          content: `The typical patient is elderly, often on aspirin, clopidogrel, an anticoagulant or an NSAID, and passes a large volume of bright or dark red blood, or maroon clots, per rectum without abdominal pain. There may be faintness or syncope. Bleeding stops spontaneously in roughly three-quarters of patients, but recurs in a substantial minority, and the risk of a further bleed increases after a second episode. Upper gastrointestinal bleeding must be excluded in any patient who is haemodynamically unstable, because a brisk bleed from a duodenal ulcer can present with red rectal bleeding.`
        },
        {
          title: `Differential diagnosis`,
          content: `In a Nigerian patient with left iliac fossa pain, a sigmoid mass or a lower gastrointestinal bleed, several common conditions must be considered alongside diverticular disease. The most important is carcinoma of the sigmoid colon, which can present identically and coexist with diverticula.

| Condition | Features that help distinguish it |
|---|---|
| Sigmoid carcinoma | Weight loss, anaemia, longer history, shouldered stricture with mucosal destruction on imaging; may perforate or form an abscess; requires colonoscopy and biopsy |
| Sigmoid volvulus | Common in Nigeria; sudden massive distension, absolute constipation, coffee-bean sign on plain film |
| Acute appendicitis | Right iliac fossa pain, younger age; a redundant sigmoid or right-sided diverticulitis can mimic it |
| Inflammatory bowel disease | Younger patient, bloody diarrhoea, extraintestinal features, longer segments, skip lesions or continuous mucosal disease on colonoscopy |
| Ischaemic colitis | Elderly with vascular disease, sudden pain followed by bloody diarrhoea, splenic flexure and sigmoid watershed areas |
| Amoebic colitis or amoeboma | Dysentery, travel or endemic exposure, flask-shaped ulcers, response to metronidazole; amoeboma can mimic carcinoma |
| Intestinal tuberculosis | Usually ileocaecal; weight loss, fever, ascites, HIV coinfection |
| Gynaecological conditions | Ectopic pregnancy, ovarian torsion or cyst, tubo-ovarian abscess, pelvic inflammatory disease; pregnancy test and pelvic ultrasound |
| Urological conditions | Ureteric colic, pyelonephritis, urinary retention; haematuria, loin pain |
| Irritable bowel syndrome | Chronic pain without objective inflammation; a diagnosis of exclusion |
| Other causes of rectal bleeding | Haemorrhoids, angiodysplasia, colitis, polyps and carcinoma, post-polypectomy bleeding, upper GI bleeding |

In women of reproductive age a pregnancy test is mandatory before any imaging. In older patients with a mass or stricture, cancer must be considered excluded only after histology or a complete colonoscopy.`
        },
        {
          title: `Diverticulitis or carcinoma?`,
          content: `This is the commonest diagnostic dilemma in elective and emergency colorectal practice, and it is particularly important in Nigeria, where colorectal cancer frequently presents late and in relatively young patients.

| Feature | Diverticular stricture | Carcinoma |
|---|---|---|
| Length of segment | Long (often more than 5 cm), tapered | Short (often less than 5 cm), abrupt |
| Mucosa on contrast study | Intact, saw-tooth pattern | Destroyed, irregular, apple-core |
| CT | Pericolic fat stranding disproportionate to wall thickening; diverticula in the segment | Shouldered mass, enlarged mesenteric nodes, liver metastases |
| Colonoscopy | Narrow, angulated but intact mucosa | Ulcerated mass, positive biopsy |
| Systemic features | Fever, pain | Weight loss, anaemia |

None of these features is absolute. When doubt persists, resection should be performed to oncological standards.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations aim to confirm the diagnosis, grade severity, exclude other conditions, prepare the patient for possible surgery and, later, exclude underlying malignancy.`,
      subsections: [
        {
          title: `Blood and urine tests`,
          content: `- **Full blood count**: leucocytosis supports inflammation, but a normal count does not exclude diverticulitis, particularly in the elderly. Anaemia should raise suspicion of carcinoma or bleeding.
- **C-reactive protein**: a raised CRP supports diverticulitis. Several studies have found that a CRP above about 150 mg/L at presentation is associated with complicated disease, and a low CRP (below about 50 mg/L) makes complicated disease less likely. CRP is useful for monitoring response.
- **Urea, electrolytes and creatinine**: dehydration and acute kidney injury are common; renal function also determines whether intravenous contrast can be given.
- **Blood glucose, liver function, coagulation and group and save or crossmatch** in sick patients and those who may need surgery.
- **Blood cultures and lactate** in patients with sepsis.
- **Urinalysis and urine culture**: pyuria can occur when the sigmoid lies against the bladder; polymicrobial growth with enteric organisms suggests colovesical fistula.
- **Pregnancy test** in all women of reproductive age.`
        },
        {
          title: `Imaging in the acute phase`,
          content: `**CT of the abdomen and pelvis with intravenous contrast** is the investigation of choice. Its sensitivity and specificity for acute diverticulitis are each well over 90%. It confirms the diagnosis, grades severity (WSES stage), identifies abscesses suitable for percutaneous drainage, detects free gas and fistulas, and suggests alternative diagnoses. Oral or rectal contrast may help define fistulas but are not essential.

Typical CT findings are:
- diverticula with segmental wall thickening (more than about 4 mm);
- pericolic fat stranding;
- the arrowhead sign (focal contrast or air at the orifice of an inflamed diverticulum);
- extraluminal air bubbles, abscess or free fluid in complicated disease;
- gas in the bladder (in the absence of catheterisation) in colovesical fistula.

**Ultrasound**, using graded compression by an experienced operator, has accuracy approaching that of CT in some studies and avoids radiation. It shows a thickened, non-compressible segment with an inflamed diverticulum and echogenic inflamed fat. It is operator-dependent and less reliable in obesity and for deep pelvic collections, but it is valuable where CT is not available, in pregnancy, and in young women.

**MRI** is accurate and avoids radiation, and is an alternative in pregnancy, but it is rarely available as an emergency in most Nigerian hospitals.

**Erect chest radiograph and plain abdominal film** detect free subdiaphragmatic air and obstruction, and remain important first-line tests where CT is unavailable. A normal erect chest film does not exclude perforation.`
        },
        {
          title: `Investigations to avoid in the acute phase`,
          content: `Colonoscopy, and barium or water-soluble contrast enemas under pressure, should be avoided during acute diverticulitis because insufflation and pressure may convert a contained perforation into a free one. They are also difficult and painful in this setting. A gentle water-soluble contrast enema was historically used when CT was not available, and is occasionally used in obstruction to distinguish a stricture from pseudo-obstruction, but it should not be the routine diagnostic test.`
        },
        {
          title: `Colonoscopy after the acute episode`,
          content: `Endoscopic evaluation of the colon is advised once the acute episode has settled, usually after 6–8 weeks, to exclude carcinoma and other differential diagnoses. A meta-analysis found an underlying colorectal cancer in roughly 1% of patients after CT-confirmed uncomplicated diverticulitis but in around one in ten after complicated diverticulitis.

Guidelines therefore differ in emphasis. ASCRS and the AGA recommend colonoscopy after complicated diverticulitis, and after uncomplicated diverticulitis if the patient has not had a recent high-quality colonoscopy, or if there are alarm features or atypical imaging. Some European guidelines suggest that routine colonoscopy after radiologically proven uncomplicated diverticulitis can be omitted in patients with a recent normal examination and no alarm features. In Nigeria, where screening colonoscopy is rare and colorectal cancer often presents late, colonoscopy after the first proven episode is a sensible default whenever it can be obtained. Where colonoscopy is unavailable, CT colonography or a double-contrast barium enema are alternatives.`
        },
        {
          title: `Investigation of fistula and bleeding`,
          content: `For a suspected colovesical fistula, CT is the most sensitive single test, showing air in the bladder, bladder wall thickening adjacent to the sigmoid and sometimes the track. Cystoscopy may show localised oedema or bullous change but rarely the opening; its main value is to exclude bladder carcinoma. A poppy seed test, in which ingested seeds are recovered in the urine, is a cheap and surprisingly sensitive confirmation. Colonoscopy is needed to exclude colonic carcinoma as the cause.

For lower gastrointestinal bleeding, see the section on diverticular haemorrhage: CT angiography, colonoscopy and mesenteric angiography all have a role depending on the rate of bleeding and local resources.`
        }
      ]
    },
    {
      title: `Management of Uncomplicated Diverticulitis`,
      content: `Most patients with diverticulitis have uncomplicated disease, and most recover without surgery. Treatment has become progressively less aggressive as trials have shown that antibiotics and admission are not always necessary.`,
      subsections: [
        {
          title: `Outpatient versus inpatient care`,
          content: `Patients can be managed as outpatients if they:

- have CT-confirmed (or confidently diagnosed) uncomplicated diverticulitis;
- are haemodynamically stable without signs of sepsis or peritonitis;
- can tolerate oral fluids and analgesia;
- are not immunocompromised and have no major comorbidity;
- have adequate home support and can return promptly if they worsen.

The Spanish DIVERTI trial of Biondo and colleagues (outpatient versus hospital treatment; not to be confused with the French DIVERTI trial of Hartmann's procedure versus primary anastomosis, discussed later), the DINAMO trial and earlier cohort studies support outpatient management for such patients. Admission is required for those who are septic, cannot tolerate oral intake, have uncontrolled pain, significant comorbidity, immunosuppression, poor social support, or complicated disease. In our setting, where transport is difficult and patients may live far from the hospital, a lower threshold for admission is reasonable.`
        },
        {
          title: `Do all patients need antibiotics?`,
          content: `Two landmark randomised trials challenged the routine use of antibiotics:

- The Swedish **AVOD** trial randomised patients with CT-verified uncomplicated left-sided diverticulitis to antibiotics or no antibiotics and found no difference in recovery, complications or recurrence.
- The Dutch **DIABOLO** trial compared observation with ten days of antibiotics in uncomplicated diverticulitis (modified Hinchey 1a and 1b) and found no difference in time to recovery, complications or recurrence, with shorter hospital stay in the observation group.
- The Spanish **DINAMO** trial later showed that outpatient management without antibiotics was safe in selected patients.

Current guidance reflects this evidence. NICE recommends a no-antibiotic strategy for patients with uncomplicated diverticulitis who are systemically well, with antibiotics for those who are systemically unwell, immunosuppressed or have significant comorbidity. ASCRS, AGA and WSES recommend selective rather than routine use of antibiotics in immunocompetent patients without sepsis, comorbidity or high-risk features.

Antibiotics remain appropriate for: patients with sepsis or systemic upset; immunocompromised patients; significant comorbidity or frailty; pregnancy; CT showing extensive inflammation, pericolic air or a small abscess; failure to improve on observation; and when CT is not available to confirm uncomplicated disease. In Nigerian practice, where the diagnosis is often clinical, most patients will still receive antibiotics, and this is reasonable when imaging has not excluded complicated disease.`
        },
        {
          title: `Antibiotic choice and duration`,
          content: `Antibiotics should cover Gram-negative aerobes and anaerobes. Choice should follow local resistance patterns and hospital policy.

| Setting | Example regimen (adult, normal renal function) |
|---|---|
| Oral, outpatient | Co-amoxiclav 500/125 mg orally 8-hourly; or ciprofloxacin 500 mg orally 12-hourly plus metronidazole 400 mg orally 8-hourly |
| Intravenous, inpatient | Ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV 8-hourly; or co-amoxiclav 1.2 g IV 8-hourly |
| Severe sepsis or hospital-acquired | Piperacillin–tazobactam 4.5 g IV 6–8-hourly, or a carbapenem, according to local microbiology |

NICE suggests 5 days of oral antibiotics when they are needed. For complicated intra-abdominal infection after adequate source control, the STOP-IT trial showed that about four days of antibiotics is as effective as longer courses guided by resolution of fever and leucocytosis. Fluoroquinolones carry warnings about tendon, aortic and neurological adverse effects and are best reserved for patients who cannot take beta-lactams.`
        },
        {
          title: `Supportive care and monitoring`,
          content: `- Clear fluids or a low-residue diet initially, progressing as tolerated; strict bowel rest is not necessary in most patients.
- Paracetamol is the preferred analgesic. Avoid NSAIDs, which are associated with perforation, and use opioids cautiously because they slow the colon and may also be associated with complications.
- Intravenous fluids and correction of electrolytes in admitted patients.
- Monitor temperature, pulse, abdominal signs and CRP. Expect improvement within 48–72 hours.
- Failure to improve, or deterioration, should prompt repeat imaging to look for an abscess or perforation.

After recovery, give advice on a high-fibre diet, regular physical activity, weight reduction and stopping smoking, and avoid unnecessary NSAIDs. Arrange colonoscopy as discussed above.`
        },
        {
          title: `Prevention of recurrence`,
          content: `Recurrence after a first attack of uncomplicated diverticulitis occurs in a minority of patients, and most recurrences are themselves uncomplicated. The risk of a subsequent free perforation is low; most perforations occur as the first presentation of diverticulitis rather than after a series of attacks.

Medical prevention has been disappointing. The PREVENT1 and PREVENT2 trials found that mesalazine did not reduce recurrence, and current guidelines do not recommend mesalazine, rifaximin or probiotics for this purpose. A high-fibre diet is advised, although evidence that it prevents recurrence is of low quality. Lifestyle measures (exercise, weight loss, stopping smoking, limiting red meat) are reasonable and low-risk.`
        },
        {
          title: `Managing SUDD and diverticular colitis (SCAD)`,
          content: `**Symptomatic uncomplicated diverticular disease** is managed medically once colorectal cancer has been excluded. The approach resembles that for irritable bowel syndrome:

- explain the benign nature of the condition and the low risk of complications;
- increase dietary fibre gradually, or add a bulk-forming agent such as ispaghula husk, with adequate fluid intake;
- give simple analgesia (paracetamol) and an antispasmodic for colicky pain; avoid NSAIDs and long-term opioids;
- mesalazine, rifaximin and probiotics have been studied, but the evidence is inconsistent and none is routinely recommended by NICE or the ASCRS;
- surgery is not indicated for SUDD alone, because pain often persists after resection when there has never been objective inflammation.

**Segmental colitis associated with diverticulosis** affects the mucosa between diverticula, usually in the sigmoid, and spares the rectum. It presents with rectal bleeding, diarrhoea and cramping pain in older patients. Biopsy shows chronic active colitis that can be indistinguishable from inflammatory bowel disease; the clue is that the inflammation is confined to the diverticular segment and the rectum is normal. Most patients respond to a short course of antibiotics or to mesalazine, and a minority progress to typical ulcerative colitis or Crohn's disease.`
        },
        {
          title: `Summary algorithm for acute left-sided diverticulitis`,
          content: `| Clinical and CT picture | Usual management |
|---|---|
| Well, immunocompetent, CT-confirmed uncomplicated (WSES 0, modified Hinchey Ia) | Outpatient care, analgesia, oral fluids, no routine antibiotics, safety-net advice |
| Uncomplicated but systemically unwell, immunosuppressed, frail or pregnant | Antibiotics, oral or intravenous; admit if not tolerating oral intake |
| Pericolic air or small abscess under 3–4 cm (WSES 1A, 1B) | Admit, intravenous antibiotics, re-image if no improvement in 48–72 hours |
| Abscess over 3–4 cm (WSES 2A, Hinchey Ib or II) | Percutaneous drainage plus antibiotics; surgery if no safe window or drainage fails |
| Distant free gas without diffuse fluid (WSES 2B) | Antibiotics and very close observation in selected stable patients; low threshold for surgery |
| Generalised purulent peritonitis (Hinchey III, WSES 3) | Resuscitation and emergency surgery: resection with anastomosis (with or without ileostomy) or Hartmann's procedure; lavage only in highly selected cases |
| Faecal peritonitis (Hinchey IV, WSES 4) | Resuscitation and emergency Hartmann's procedure; damage control if in septic shock with intensive care available |
| No CT available | Treat as possibly complicated: admit, antibiotics, ultrasound, serial examination, erect chest film |`
        }
      ]
    },
    {
      title: `Management of Complicated Diverticulitis`,
      content: `Complicated diverticulitis ranges from a small pericolic abscess that settles with antibiotics to faecal peritonitis with septic shock. The guiding principles are resuscitation, source control and avoidance of unnecessary or excessive surgery.

The management algorithm can be summarised as follows:

1. Resuscitate: airway, breathing, circulation, intravenous fluids, analgesia, urinary catheter, antibiotics, and sepsis bundle measures in septic patients.
2. Image with CT if the patient is stable enough; go straight to surgery if there are clear signs of generalised peritonitis with free air and CT is unavailable or would delay treatment.
3. Small abscess (less than 3–4 cm): intravenous antibiotics.
4. Larger abscess: percutaneous drainage plus antibiotics; surgery if drainage is impossible or fails.
5. Generalised purulent peritonitis: emergency surgery, with resection (with or without anastomosis) or, in selected cases, laparoscopic lavage.
6. Faecal peritonitis: emergency resection, usually Hartmann's procedure; damage control surgery if the patient is in septic shock.
7. Fistula, stricture or obstruction: usually elective or semi-elective resection after control of acute inflammation, unless obstruction is complete.`,
      subsections: [
        {
          title: `Diverticular abscess`,
          content: `Abscesses complicate a significant minority of acute diverticulitis admissions. Small pericolic abscesses, under about 3 cm (WSES uses 4 cm), usually resolve with intravenous antibiotics alone. Larger abscesses should be drained percutaneously under CT or ultrasound guidance when there is a safe window, with the drain left until output falls and imaging confirms resolution.

If percutaneous drainage is not possible (no safe window, multiloculated abscess, no interventional radiology) or fails, surgical drainage or resection is needed. Pelvic abscesses can sometimes be drained transrectally or transvaginally. Where interventional radiology is not available, as in many Nigerian hospitals, a pragmatic approach is antibiotics with close monitoring for small or moderate abscesses, and operation (drainage or resection) if the patient does not improve within 48–72 hours.

Whether elective sigmoid resection should follow successful non-operative treatment of an abscess is debated. Recurrence is more frequent after abscess, particularly pelvic abscess (Hinchey II), and many surgeons offer elective resection to fit patients. Current guidelines recommend individualised discussion rather than mandatory resection.`
        },
        {
          title: `Purulent peritonitis (Hinchey III)`,
          content: `Patients with generalised purulent peritonitis need emergency surgery after resuscitation. Options are:

- **Hartmann's procedure**: sigmoid resection, end colostomy and closure of the rectal stump. Safe and familiar, but many stomas are never reversed, and reversal is itself a major operation.
- **Sigmoid resection with primary anastomosis, with or without a diverting loop ileostomy**: the French DIVERTI trial and the LADIES (DIVA arm) trial, which enrolled haemodynamically stable patients with Hinchey III and some Hinchey IV disease, showed similar early mortality and morbidity to Hartmann's procedure, a higher rate of stoma reversal and better stoma-free survival, with fewer serious complications once the reversal operation is taken into account. Both trials were relatively small, so the evidence is encouraging rather than conclusive. This approach requires a stable patient, an experienced surgeon and good postoperative care.
- **Laparoscopic peritoneal lavage and drainage** without resection: the SCANDIV, LOLA and DILALA trials gave conflicting results. Lavage avoids a stoma in many patients but carries a higher risk of persistent sepsis and reintervention, and an underlying carcinoma may be missed. Guidelines allow it as an option only in carefully selected Hinchey III patients without faecal contamination, by experienced surgeons, with close monitoring.

The choice depends on the patient's physiology, comorbidity, the degree of contamination and the experience of the surgeon. In the unstable, elderly or immunocompromised patient, Hartmann's procedure remains the default.`
        },
        {
          title: `Faecal peritonitis (Hinchey IV)`,
          content: `Faecal peritonitis carries the highest mortality of any form of diverticular disease. The standard operation is Hartmann's procedure after thorough peritoneal lavage. Primary anastomosis with a diverting ileostomy may be considered in a stable, otherwise fit patient by an experienced surgeon, but most surgeons avoid an anastomosis in the presence of gross faecal contamination and septic shock. Laparoscopic lavage is contraindicated.

**Damage control surgery** is appropriate for patients in septic shock, with acidosis, coagulopathy or hypothermia: the perforated segment is resected with staplers, the bowel ends are left closed, the abdomen is lavaged and temporarily closed, and the patient is resuscitated in the intensive care unit. A planned second-look laparotomy at 24–48 hours allows restoration of continuity, formation of a stoma, or further washout, depending on the patient's condition. This approach depends on intensive care, which is limited in many Nigerian hospitals; where it is not available, a definitive Hartmann's procedure at the first operation is usually safer.`
        },
        {
          title: `Colovesical and other fistulas`,
          content: `Colovesical fistula is the commonest diverticular fistula. Once diagnosed, and after colorectal cancer and bladder cancer are excluded, treatment is elective resection of the diseased sigmoid with primary anastomosis, division of the fistula and, usually, simple closure or debridement of the bladder defect, which is often small and may not need suturing. The bladder is drained with a urethral catheter for 7–10 days; some surgeons obtain a cystogram before removing it. An omental pedicle may be interposed between the anastomosis and the bladder. Many fistulas can be managed laparoscopically by experienced surgeons. Patients unfit for surgery may be managed with suppressive antibiotics, although urinary sepsis can recur.

Colovaginal fistulas are managed similarly, with resection and anastomosis and repair of the vaginal vault. Coloenteric and colocutaneous fistulas also require resection of the diseased colon, with resection or repair of the involved segment.`
        },
        {
          title: `Stricture and obstruction`,
          content: `Chronic fibrosis can cause stricture of the sigmoid with subacute or acute large bowel obstruction. The key issue is excluding carcinoma, which may be impossible preoperatively. Partial obstruction can be managed with bowel rest and decompression, followed by investigation and elective resection. Complete obstruction requires emergency surgery: resection with Hartmann's procedure or, in selected patients, resection with anastomosis with or without proximal diversion. Colonic stenting, widely used for malignant obstruction, has a higher complication rate in benign diverticular strictures and is generally reserved as a bridge to surgery in selected cases. Small bowel obstruction from adherence of ileum to the inflamed sigmoid often resolves with conservative management, but may require resection.`
        }
      ]
    },
    {
      title: `Diverticular Haemorrhage`,
      content: `Diverticular bleeding is one of the commonest causes of acute lower gastrointestinal bleeding in older adults. Management follows the general principles for lower GI bleeding, set out in the British Society of Gastroenterology and American College of Gastroenterology guidelines.`,
      subsections: [
        {
          title: `Initial assessment and resuscitation`,
          content: `1. Assess haemodynamic status. A shock index (heart rate divided by systolic blood pressure) above 1 indicates significant bleeding.
2. Resuscitate with intravenous fluids and blood, using a restrictive transfusion threshold (haemoglobin 7 g/dL, or 8 g/dL in patients with cardiovascular disease).
3. Review and, where appropriate, stop or reverse anticoagulants and antiplatelet agents, balancing the bleeding risk against the thrombotic risk, ideally with cardiology input.
4. Exclude an upper GI source with an upper endoscopy in unstable patients or those with a raised urea.
5. Use a risk score such as the Oakland score to identify patients with minor, self-limiting bleeding who can be discharged for outpatient investigation.`
        },
        {
          title: `Localisation and treatment`,
          content: `- **Stable patients with minor bleeding**: outpatient or inpatient colonoscopy after adequate bowel preparation.
- **Stable patients with major bleeding**: early colonoscopy after rapid bowel preparation, ideally within 24 hours. Stigmata of recent haemorrhage (active bleeding, visible vessel, adherent clot) can be treated endoscopically with clips, adrenaline injection, thermal coagulation or band ligation.
- **Unstable patients, or bleeding that persists**: CT angiography first, which can localise active bleeding at rates as low as about 0.3–0.5 mL/min, followed by catheter mesenteric angiography and superselective embolisation of the bleeding vessel. The risk of bowel ischaemia after superselective embolisation is low.
- **Radionuclide scanning** (labelled red cell scan) is more sensitive to slow bleeding but localises less precisely; it is rarely available in Nigeria.

Surgery is indicated for ongoing haemorrhage not controlled by endoscopic or radiological means, recurrent significant bleeding from a localised source, or persistent haemodynamic instability despite transfusion. A segmental colectomy is appropriate when the bleeding point has been localised. Blind segmental resection without localisation carries an unacceptable rebleeding rate; if the source cannot be localised, subtotal colectomy with ileostomy or ileorectal anastomosis is performed, after on-table exclusion of an upper GI or small bowel source.`
        },
        {
          title: `Practical points in Nigerian hospitals`,
          content: `Where CT angiography and interventional radiology are not available, management relies on resuscitation, upper endoscopy to exclude an upper GI source, colonoscopy (often after bowel preparation, once the patient is stable), and, for persisting or recurrent bleeding, surgery. On-table colonoscopy with lavage through an appendicostomy or caecostomy can help localise the bleeding point at laparotomy. Blood supply is often the main constraint, so early mobilisation of donors and blood bank liaison are essential. Most bleeding stops spontaneously, so a period of careful observation with transfusion is appropriate before committing to subtotal colectomy.`
        }
      ]
    },
    {
      title: `Elective Surgery and Operative Principles`,
      content: `Indications for elective sigmoid colectomy have changed substantially. The old recommendation, to resect after two attacks of uncomplicated diverticulitis (or one in patients under 50), was based on the assumption that recurrent attacks increase the risk of perforation and stoma formation. Cohort studies show that this is not the case: most perforations occur in the first attack, recurrent attacks are usually milder, and elective surgery carries its own morbidity and a small risk of a stoma.`,
      subsections: [
        {
          title: `Current indications for elective resection`,
          content: `- Complicated disease: colovesical, colovaginal or other fistula; symptomatic stricture; recurrent obstruction.
- Persistent (smouldering) diverticulitis or frequent recurrent attacks that significantly affect quality of life. The Dutch DIRECT trial found that elective sigmoidectomy improved quality of life compared with conservative management in patients with recurrent or persistent symptoms.
- After successful non-operative treatment of an abscess, especially a pelvic abscess, in a fit patient, following individualised discussion.
- Immunocompromised patients (transplant recipients, those on long-term steroids or chemotherapy) after a first episode, on an individual basis, because subsequent attacks are more likely to be severe.
- Inability to exclude carcinoma.

The decision is individualised, considering the patient's age, comorbidities, the number, frequency and severity of attacks, and the patient's own preferences.`
        },
        {
          title: `Operative principles of sigmoid resection`,
          content: `1. Preoperative preparation includes optimisation of comorbidities, nutrition, mechanical bowel preparation with oral antibiotics where local practice supports it, stoma site marking, and thromboprophylaxis. Ureteric stents may help in complex cases with dense pelvic inflammation.
2. The laparoscopic approach is preferred where expertise exists. The Sigma trial showed lower major morbidity and shorter hospital stay with laparoscopic elective sigmoid resection compared with open surgery.
3. Identify the left ureter and gonadal vessels before dividing the mesentery.
4. The distal resection margin must be on the upper rectum, where the taeniae coalesce. Leaving distal sigmoid is the main technical cause of recurrence after resection.
5. The proximal margin should be in soft, pliable, non-thickened colon. It is not necessary to remove all diverticula in the proximal colon.
6. Mobilise the splenic flexure if needed to achieve a tension-free anastomosis with good blood supply.
7. Vessel ligation can be close to the bowel in benign disease, preserving the IMA and autonomic nerves, unless a high tie is needed for length or carcinoma cannot be excluded.
8. Perform a tension-free, well-vascularised colorectal anastomosis (stapled or hand-sewn) and test it with an air leak test or endoscopy.
9. Consider a defunctioning loop ileostomy in high-risk patients (immunosuppressed, malnourished, contaminated field, low anastomosis).`
        },
        {
          title: `Hartmann's procedure and its reversal`,
          content: `Hartmann's procedure consists of resection of the diseased sigmoid, closure of the rectal stump and formation of an end colostomy in the left iliac fossa. Key steps include a short stump closed with a stapler or sutures, marking the stump with non-absorbable sutures to aid later identification, and a well-sited, tension-free colostomy.

Reversal is usually considered after 3–6 months once the patient has recovered. It is a major operation with significant morbidity, including anastomotic leak, and a proportion of patients are never reversed because of age, comorbidity or patient choice. Preoperative assessment of the rectal stump and the remaining colon (by endoscopy or contrast study) is needed. Laparoscopic reversal reduces morbidity in experienced hands.`
        },
        {
          title: `Postoperative complications`,
          content: `| Complication | Notes |
|---|---|
| Anastomotic leak | Presents with fever, tachycardia, ileus, peritonitis around postoperative days 3–7; diagnose with CT; manage with drainage, diversion or takedown depending on severity |
| Ureteric injury | Recognise intraoperatively and repair; late presentation with urinoma or fistula |
| Surgical site infection | Common after emergency surgery; wound protectors and delayed primary closure in contaminated cases |
| Pelvic abscess | Percutaneous or transrectal drainage |
| Stoma complications | Retraction, necrosis, prolapse, stenosis, parastomal hernia, skin excoriation |
| Rectal stump leak | Usually contained; drainage and antibiotics |
| Incisional hernia | Particularly after emergency midline laparotomy |
| Recurrent diverticulitis | Uncommon if distal margin on upper rectum |
| Sexual and bladder dysfunction | Due to autonomic nerve injury |`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `Some patient groups present differently or need a different threshold for intervention.`,
      subsections: [
        {
          title: `Young patients`,
          content: `Patients under 50 were once thought to have more aggressive disease and were offered elective resection after a single attack. Current evidence suggests that the course is not more severe in younger patients, although they have more years at risk of recurrence. Decisions about elective surgery should be based on the same criteria as for older patients. In young Nigerian patients with a sigmoid mass or stricture, colorectal cancer, which often affects younger adults in our population, must be firmly excluded.`
        },
        {
          title: `Immunocompromised patients`,
          content: `Transplant recipients, patients on long-term corticosteroids or chemotherapy, and those with advanced HIV infection have a higher risk of complicated diverticulitis, free perforation and death. Signs are often masked. These patients should receive antibiotics, a low threshold for CT and early surgery, and elective resection may be considered after a first episode. The anastomosis should often be protected by a defunctioning ileostomy, or avoided in favour of Hartmann's procedure in emergency surgery.`
        },
        {
          title: `The elderly`,
          content: `Older patients often present atypically, with confusion, minimal abdominal signs and no fever. Comorbidity, frailty and polypharmacy (anticoagulants, antiplatelets, NSAIDs) influence both presentation and outcome. Emergency surgery carries high mortality in frail elderly patients, so careful assessment, frailty scoring and shared decision-making are important. Hartmann's procedure is often the safest option in this group.`
        },
        {
          title: `Pregnancy, children and right-sided disease`,
          content: `**Pregnancy**: diverticulitis is rare in pregnancy. Ultrasound and MRI are the preferred imaging methods. Antibiotics safe in pregnancy, such as a cephalosporin with metronidazole, are used; surgery, if needed, should be coordinated with obstetricians.

**Children**: colonic diverticular disease is extremely rare in children and usually indicates an underlying connective tissue disorder such as Ehlers–Danlos, Marfan or Williams syndrome. Meckel's diverticulum, a true diverticulum of the ileum, is the diverticulum relevant to paediatric practice and is discussed elsewhere.

**Right-sided diverticulitis**: commoner in Asian populations, it presents with right iliac fossa pain and is often misdiagnosed as appendicitis. CT usually makes the diagnosis. Most patients respond to antibiotics, and surgery, if needed, is usually a limited ileocaecal or right hemicolectomy. If found at appendicectomy for presumed appendicitis, uncomplicated right-sided diverticulitis can often be left alone with antibiotics.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence for modern management comes from high-income countries with ready access to CT, interventional radiology, colonoscopy and intensive care. In many Nigerian and West African hospitals one or more of these is absent, unaffordable or unavailable at night. The principles remain the same, but the methods must be adapted.`,
      subsections: [
        {
          title: `Diagnosis without CT`,
          content: `- Make a careful clinical diagnosis: history, examination including rectal and vaginal examination, and serial examination over the first 24–48 hours.
- Use ultrasound, which is widely available and inexpensive, to detect thickened bowel, abscess and free fluid, and to exclude gynaecological and urological causes.
- Obtain an erect chest radiograph to look for free air, and plain abdominal films for obstruction or volvulus.
- Use FBC and CRP (where available) to monitor progress.
- Assume complicated disease and give antibiotics when imaging cannot exclude it.
- Do not perform colonoscopy or a contrast enema during the acute attack.`
        },
        {
          title: `Surgical decisions without intensive care`,
          content: `Where intensive care, interventional radiology and an experienced colorectal surgeon are not available, simpler and safer options should be chosen:

- Treat abscesses with antibiotics and close monitoring; operate (drainage or resection) if there is no improvement.
- For peritonitis, after resuscitation, Hartmann's procedure is usually the safest operation. Primary anastomosis should be reserved for stable, well-nourished patients with limited contamination and an experienced surgeon.
- Damage control with a planned second look is of limited value without intensive care, and a single definitive operation is often preferable.
- Send all resected specimens for histology, because carcinoma is a common unexpected finding.
- Ensure stoma care: patient education, affordable appliances, and links to stoma care nurses or support groups. Poor access to appliances, and cultural and religious concerns about stomas, are important considerations when counselling patients.
- Plan colostomy reversal, and ensure follow-up so that patients are not lost with a permanent stoma.`
        },
        {
          title: `Health system and prevention`,
          content: `At the population level, encouraging traditional high-fibre diets (vegetables, legumes, whole grains, fruit), physical activity and healthy weight, and discouraging smoking and unnecessary NSAID use, may help prevent the rising incidence of diverticular disease associated with urbanisation. Improving access to colonoscopy, CT and interventional radiology, and training surgeons in laparoscopic colorectal surgery, will allow more Nigerian patients to benefit from modern, less invasive management.`
        }
      ]
    },
    {
      title: `Prognosis and Follow-Up`,
      content: `The prognosis of diverticular disease depends on its stage. Asymptomatic diverticulosis has an excellent prognosis, and most patients will never develop complications. Uncomplicated diverticulitis usually resolves with conservative management, and recurrence, when it occurs, is usually uncomplicated.

Mortality rises with severity. Purulent peritonitis carries a significant mortality, and faecal peritonitis a much higher one; mortality figures of around a third for faecal peritonitis were reported historically, although modern series report lower rates. Mortality is highest in the elderly, the immunocompromised, and patients with significant comorbidity, septic shock or delayed presentation, all of which are common in Nigerian practice.

Follow-up after an acute attack should include:

- confirmation of recovery and review of symptoms;
- colonoscopy (or alternative colonic imaging) after 6–8 weeks, as discussed;
- lifestyle advice on fibre, exercise, weight and smoking;
- review of medications such as NSAIDs and opioids;
- discussion of elective resection when indicated, using shared decision-making;
- for patients with stomas, plans for reversal and stoma care support.`
    }
  ],

  keyPoints: [
    `Colonic diverticula are false (pulsion) diverticula of mucosa and submucosa herniating through the circular muscle where the vasa recta penetrate; they rarely occur on the antimesenteric border or in the rectum.`,
    `Diverticulosis is common and age-related; most patients never develop symptoms, and incidental diverticulosis does not need treatment or follow-up.`,
    `Diverticular disease is increasingly recognised in Nigeria, especially in older urban patients, and diverticular bleeding is an important cause of lower GI haemorrhage in the elderly.`,
    `Risk factors include age, low fibre, obesity, physical inactivity, smoking, NSAIDs, steroids, opioids and immunosuppression; nuts, seeds and popcorn do not increase risk.`,
    `CT with intravenous contrast is the investigation of choice for suspected diverticulitis; ultrasound by an experienced operator is a valid alternative where CT is unavailable or in pregnancy.`,
    `Colonoscopy and pressure contrast enemas are avoided in the acute phase, but colonic evaluation is advised after 6–8 weeks, especially after complicated diverticulitis, to exclude carcinoma.`,
    `Selected immunocompetent patients with uncomplicated diverticulitis who are systemically well can be managed without antibiotics, as shown by the AVOD and DIABOLO trials; antibiotics remain indicated for sepsis, immunosuppression, comorbidity and complicated disease.`,
    `Small diverticular abscesses (under 3–4 cm) are treated with antibiotics; larger abscesses with percutaneous drainage.`,
    `Faecal peritonitis (Hinchey IV) requires emergency resection, usually Hartmann's procedure; purulent peritonitis may be treated with resection and primary anastomosis with or without ileostomy in stable patients, or Hartmann's procedure.`,
    `The number of previous attacks is no longer an indication for elective resection; elective surgery is for complicated disease, persistent or frequent symptoms affecting quality of life, and selected high-risk patients.`,
    `At elective sigmoid resection, the distal margin must be on the upper rectum to minimise recurrence.`,
    `Diverticular bleeding is painless, usually stops spontaneously, and is managed with resuscitation, localisation (colonoscopy or CT angiography) and targeted therapy; blind segmental resection should be avoided.`,
  ],

  examTips: [
    `Be able to draw and explain the anatomy of a sigmoid diverticulum, showing the vasa recta, taeniae and the false nature of the diverticulum.`,
    `Know the Hinchey and modified Hinchey classifications precisely, and be able to link each stage to its management.`,
    `When asked about uncomplicated diverticulitis, mention the AVOD and DIABOLO trials and the shift to selective antibiotic use.`,
    `In a viva on perforated diverticulitis, discuss the options (Hartmann's procedure, primary anastomosis with or without ileostomy, laparoscopic lavage, damage control) and the factors that determine the choice.`,
    `Always mention the need to exclude carcinoma, both in the differential diagnosis and in follow-up.`,
    `For colovesical fistula, describe the clinical features (pneumaturia, faecaluria, recurrent UTI) and explain why it is commoner in men.`,
    `In discussions of management in Nigeria, show awareness of resource limitations and how to adapt management safely.`,
  ],

  clinicalPearls: [
    `A redundant sigmoid loop can produce suprapubic or right iliac fossa pain, mimicking appendicitis or a urological condition.`,
    `Elderly and immunosuppressed patients, and those on steroids, can have perforated diverticulitis with few abdominal signs; maintain a low threshold for imaging.`,
    `Pneumaturia in a man without a catheter or recent instrumentation is a colovesical fistula until proved otherwise.`,
    `Massive painless rectal bleeding in an elderly patient on antiplatelet therapy is often diverticular, but a brisk upper GI bleed must be excluded first.`,
    `A CRP above about 150 mg/L at presentation should prompt suspicion of complicated diverticulitis.`,
    `At Hartmann's procedure, mark the rectal stump with long non-absorbable sutures to make reversal easier.`,
    `When a sigmoid stricture cannot be distinguished from cancer, resect it as if it were cancer.`,
    `Failure to improve within 48–72 hours of treatment for diverticulitis suggests an abscess or perforation; re-image.`,
  ],

  commonMistakes: [
    `Treating incidental diverticulosis found at colonoscopy as a disease requiring treatment or follow-up.`,
    `Performing colonoscopy or a barium enema during an acute attack of diverticulitis.`,
    `Advising patients to avoid nuts, seeds and popcorn.`,
    `Recommending elective sigmoid resection solely because of two previous uncomplicated attacks.`,
    `Leaving distal sigmoid colon at elective resection instead of anastomosing to the upper rectum, leading to recurrence.`,
    `Failing to exclude carcinoma after an episode of diverticulitis, especially after complicated disease.`,
    `Performing a blind segmental colectomy for diverticular bleeding without localising the source.`,
    `Attempting a primary anastomosis in an unstable patient with faecal peritonitis and septic shock.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the treatment of left-sided colonic diverticulitis. Dis Colon Rectum. 2020;63(6):728–747.`,
    `Sartelli M, Weber DG, Kluger Y, et al. 2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. World J Emerg Surg. 2020;15:32.`,
    `National Institute for Health and Care Excellence. Diverticular disease: diagnosis and management. NICE guideline NG147. London: NICE; 2019.`,
    `Schultz JK, Azhar N, Binda GA, et al. European Society of Coloproctology: guidelines for the management of diverticular disease of the colon. Colorectal Dis. 2020;22(Suppl 2):5–28.`,
    `Peery AF, Shaukat A, Strate LL. AGA clinical practice update on medical management of colonic diverticulitis: expert review. Gastroenterology. 2021;160(3):906–911.`,
    `Hinchey EJ, Schaal PG, Richards GK. Treatment of perforated diverticular disease of the colon. Adv Surg. 1978;12:85–109.`,
    `Wasvary H, Turfah F, Kadro O, Beauregard W. Same hospitalization resection for acute diverticulitis. Am Surg. 1999;65(7):632–635.`,
    `Chabok A, Påhlman L, Hjern F, et al. Randomized clinical trial of antibiotics in acute uncomplicated diverticulitis (AVOD). Br J Surg. 2012;99(4):532–539.`,
    `Daniels L, Ünlü Ç, de Korte N, et al. Randomized clinical trial of observational versus antibiotic treatment for a first episode of CT-proven uncomplicated acute diverticulitis (DIABOLO). Br J Surg. 2017;104(1):52–61.`,
    `Strate LL, Liu YL, Syngal S, Aldoori WH, Giovannucci EL. Nut, corn, and popcorn consumption and the incidence of diverticular disease. JAMA. 2008;300(8):907–914.`,
    `Sharma PV, Eglinton T, Hider P, Frizelle F. Systematic review and meta-analysis of the role of routine colonic evaluation after radiologically confirmed acute diverticulitis. Ann Surg. 2014;259(2):263–272.`,
    `Bridoux V, Regimbeau JM, Ouaissi M, et al. Hartmann's procedure or primary anastomosis for generalized peritonitis due to perforated diverticulitis: a prospective multicenter randomized trial (DIVERTI). J Am Coll Surg. 2017;225(6):798–805.`,
    `Lambrichts DPV, Vennix S, Musters GD, et al. Hartmann's procedure versus sigmoidectomy with primary anastomosis for perforated diverticulitis with purulent or faecal peritonitis (LADIES): a multicentre, parallel-group, randomised, open-label, superiority trial. Lancet Gastroenterol Hepatol. 2019;4(8):599–610.`,
    `Schultz JK, Yaqub S, Wallon C, et al. Laparoscopic lavage vs primary resection for acute perforated diverticulitis: the SCANDIV randomized clinical trial. JAMA. 2015;314(13):1364–1375.`,
    `van de Wall BJM, Stam MAW, Draaisma WA, et al. Surgery versus conservative management for recurrent and ongoing left-sided diverticulitis (DIRECT trial): an open-label, multicentre, randomised controlled trial. Lancet Gastroenterol Hepatol. 2017;2(1):13–22.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Painter NS, Burkitt DP. Diverticular disease of the colon: a deficiency disease of Western civilization. BMJ. 1971;2(5759):450–454.`,
    `Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776–789.`,
    `Biondo S, Golda T, Kreisler E, et al. Outpatient versus hospitalization management for uncomplicated diverticulitis: a prospective, multicenter randomized clinical trial (DIVERTI Study). Ann Surg. 2014;259(1):38–44.`,
    `Mora-López L, Ruiz-Edo N, Estrada-Ferrer O, et al. Efficacy and safety of nonantibiotic outpatient treatment in mild acute diverticulitis (DINAMO-study): a multicentre, randomised, open-label, noninferiority trial. Ann Surg. 2021;274(5).`,
    `Klarenbeek BR, Veenhof AA, Bergamaschi R, et al. Laparoscopic sigmoid resection for diverticulitis decreases major morbidity rates: a randomized control trial: short-term results of the Sigma Trial. Ann Surg. 2009;249(1):39–44.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man undergoes screening colonoscopy, which shows multiple diverticula in the sigmoid colon arranged in rows between the taeniae, with none on the antimesenteric border. Which feature of colonic anatomy best explains this distribution?`,
      options: [
        `The antimesenteric border has a thicker circular muscle coat`,
        `The taeniae coli are absent on the mesenteric aspect`,
        `The vasa recta penetrate the circular muscle at points between the taeniae, creating areas of weakness`,
        `Lymphatics drain preferentially along the mesenteric border`,
        `The appendices epiploicae protect the antimesenteric border`,
      ],
      correctAnswer: 2,
      explanation: `Colonic diverticula are false (pulsion) diverticula that herniate through the circular muscle at the points where the vasa recta penetrate the wall, on either side of the mesenteric taenia and between the mesenteric and antimesenteric taeniae. This explains their arrangement in rows and their rarity on the antimesenteric border. The antimesenteric circular muscle is not thicker. The taeniae are present around the circumference. Lymphatic drainage and appendices epiploicae do not determine where diverticula form.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old woman is admitted with 3 days of left iliac fossa pain. Temperature 38.1 °C, pulse 92/min, BP 130/80 mmHg. CT shows sigmoid wall thickening and pericolic fat stranding with a 6 cm pericolic abscess. She is on intravenous antibiotics. What is the most appropriate next step?`,
      options: [
        `Percutaneous CT-guided drainage of the abscess`,
        `Emergency Hartmann's procedure`,
        `Laparoscopic peritoneal lavage`,
        `Continue intravenous antibiotics alone and repeat CT in 2 weeks`,
        `Urgent colonoscopy to exclude carcinoma`,
      ],
      correctAnswer: 0,
      explanation: `This is a stable patient with a large (over 3–4 cm) diverticular abscess, Hinchey Ib or WSES 2A. Large abscesses are best treated with percutaneous drainage plus antibiotics, which often avoids emergency surgery. Emergency Hartmann's procedure is reserved for generalised peritonitis or failure of drainage. Laparoscopic lavage is an option only for purulent peritonitis. Antibiotics alone are appropriate for small abscesses. Colonoscopy is contraindicated during the acute phase.`,
    },
    {
      id: 'q3',
      question: `A 52-year-old man presents with left iliac fossa pain for 2 days. He is systemically well, temperature 37.6 °C, pulse 84/min, tolerating oral fluids, with no comorbidity. CT shows uncomplicated sigmoid diverticulitis. According to current NICE and ASCRS guidance, what is the most appropriate management?`,
      options: [
        `Admission for intravenous ceftriaxone and metronidazole`,
        `Admission for bowel rest and parenteral nutrition`,
        `Elective sigmoid colectomy after recovery`,
        `Oral mesalazine to prevent recurrence`,
        `Outpatient management with analgesia, without routine antibiotics, and safety-netting advice`,
      ],
      correctAnswer: 4,
      explanation: `Systemically well, immunocompetent patients with CT-confirmed uncomplicated diverticulitis can be managed as outpatients, and the AVOD and DIABOLO trials showed antibiotics do not improve recovery or reduce complications in this group. NICE and ASCRS therefore recommend selective antibiotic use. Admission for intravenous antibiotics is for septic or high-risk patients. Bowel rest and parenteral nutrition are unnecessary. A single uncomplicated attack does not justify colectomy. Mesalazine does not prevent recurrence.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old man is brought in with generalised abdominal pain, pulse 124/min, BP 85/50 mmHg despite 2 litres of crystalloid and lactate 5 mmol/L. CT shows sigmoid diverticula, large-volume free gas and faecal material in the peritoneal cavity. At laparotomy there is gross faecal contamination. What is the most appropriate procedure?`,
      options: [
        `Laparoscopic peritoneal lavage and drainage`,
        `Sigmoid resection with end colostomy (Hartmann's procedure)`,
        `Sigmoid resection with primary anastomosis without diversion`,
        `Defunctioning transverse loop colostomy with drainage`,
        `Oversewing of the perforation with omental patch`,
      ],
      correctAnswer: 1,
      explanation: `This is faecal peritonitis (Hinchey IV) in a patient in septic shock. The safest definitive operation is resection of the perforated segment with end colostomy (Hartmann's procedure), or damage control resection if intensive care is available. Laparoscopic lavage is contraindicated with faecal contamination. Primary anastomosis without diversion in septic shock carries an unacceptable leak risk. Proximal diversion and drainage, or oversewing, leave the septic source in place and have higher mortality.`,
    },
    {
      id: 'q5',
      question: `A 67-year-old man presents with recurrent urinary tract infections growing mixed enteric organisms and reports passing air in his urine. He has no history of urinary catheterisation. What is the most likely diagnosis?`,
      options: [
        `Emphysematous cystitis`,
        `Bladder carcinoma`,
        `Crohn's disease with enterovesical fistula`,
        `Colovesical fistula due to diverticular disease`,
        `Prostatic abscess`,
      ],
      correctAnswer: 3,
      explanation: `Pneumaturia with recurrent polymicrobial UTI in an older man without instrumentation is classic for a colovesical fistula, and diverticular disease is its commonest cause. It is commoner in men because the uterus lies between the sigmoid and bladder in women. Emphysematous cystitis occurs in diabetics and does not cause faecaluria. Bladder carcinoma and Crohn's disease are less common causes in this age group, though carcinoma must be excluded. Prostatic abscess does not cause pneumaturia.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old woman recovers from a CT-confirmed episode of uncomplicated sigmoid diverticulitis. It is her second episode in 3 years; the first also settled with oral treatment. She has no ongoing symptoms between attacks. She asks whether she needs an operation. What is the most appropriate advice?`,
      options: [
        `Elective sigmoid colectomy is not routinely indicated; decide individually based on symptoms and quality of life`,
        `Elective sigmoid colectomy is indicated because she has had two attacks`,
        `Elective sigmoid colectomy is indicated because she is under 50`,
        `Long-term rifaximin will prevent further attacks`,
        `She should avoid seeds and nuts to prevent recurrence`,
      ],
      correctAnswer: 0,
      explanation: `Current guidelines (ASCRS, ESCP, WSES) no longer recommend elective resection based on the number of attacks or young age. Most recurrences are uncomplicated, and the risk of perforation does not increase with recurrent attacks. Resection is considered for complicated disease or persistent or frequent symptoms affecting quality of life. Rifaximin and mesalazine are not recommended for prevention. Nuts and seeds do not increase risk.`,
    },
    {
      id: 'q7',
      question: `During elective laparoscopic sigmoid colectomy for recurrent diverticulitis, which technical step is most important for reducing the risk of recurrent diverticulitis?`,
      options: [
        `High ligation of the inferior mesenteric artery at its origin`,
        `Resection of all diverticula throughout the colon`,
        `Routine defunctioning loop ileostomy`,
        `Placing the distal resection margin on the upper rectum`,
        `Use of a hand-sewn rather than stapled anastomosis`,
      ],
      correctAnswer: 3,
      explanation: `The most important factor in preventing recurrence after sigmoid resection is ensuring the distal resection margin is in the upper rectum, where the taeniae splay out and diverticula do not form. Leaving residual distal sigmoid is associated with higher recurrence. High IMA ligation is not needed for benign disease. It is not necessary to remove all proximal diverticula. Routine ileostomy and the anastomotic technique do not affect recurrence.`,
    },
    {
      id: 'q8',
      question: `A 78-year-old woman on aspirin passes a large volume of maroon blood per rectum without pain. Pulse 110/min, BP 100/60 mmHg; after 1 unit of blood she stabilises. Urea is normal. Colonoscopy shows diverticula throughout the colon and fresh blood, but no active bleeding point is seen. Which statement about her condition is most accurate?`,
      options: [
        `Diverticular bleeding is usually associated with acute diverticulitis`,
        `Bleeding stops spontaneously in most patients, but recurrence is common`,
        `Immediate subtotal colectomy is indicated`,
        `Blind sigmoid colectomy is the treatment of choice`,
        `Bleeding usually originates from the left colon because most diverticula are there`,
      ],
      correctAnswer: 1,
      explanation: `Diverticular bleeding stops spontaneously in about three-quarters of patients, but recurs in a substantial minority. It occurs from rupture of a vas rectum without inflammation, so diverticulitis is usually absent. Subtotal colectomy is reserved for uncontrolled bleeding without localisation. Blind segmental resection has a high rebleeding rate. Although most diverticula are left-sided, a disproportionate share of bleeding arises from the right colon.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old Nigerian man recovers from an episode of acute sigmoid diverticulitis complicated by a pericolic abscess, treated with antibiotics. He has never had a colonoscopy. What is the most appropriate follow-up investigation?`,
      options: [
        `Repeat CT every 3 months for a year`,
        `Barium enema during the next admission`,
        `No further investigation if symptoms resolve`,
        `Colonoscopy before discharge`,
        `Colonoscopy 6–8 weeks after resolution of the acute episode`,
      ],
      correctAnswer: 4,
      explanation: `After complicated diverticulitis, colonoscopy is recommended to exclude colorectal cancer, which is found in about one in ten patients in pooled analyses. It is performed 6–8 weeks after resolution, when the risk of perforation from insufflation has passed. Colonoscopy during the acute admission is contraindicated. Repeated CT does not exclude mucosal cancer and adds radiation. A barium enema is less accurate. Omitting colonic evaluation is unsafe, especially after complicated disease.`,
    },
    {
      id: 'q10',
      question: `A 62-year-old man undergoes laparoscopy for generalised peritonitis. There is purulent fluid throughout the abdomen, an inflamed sigmoid colon, but no faecal contamination and no visible perforation. He is haemodynamically stable. Which description correctly classifies his condition?`,
      options: [
        `Modified Hinchey Ia`,
        `Hinchey II`,
        `Hinchey III`,
        `Hinchey IV`,
        `Modified Hinchey Ib`,
      ],
      correctAnswer: 2,
      explanation: `Generalised purulent peritonitis without faecal contamination or a free communication with the lumen is Hinchey III. Hinchey IV is faecal peritonitis with free communication. Hinchey II is a pelvic, distant intra-abdominal or retroperitoneal abscess. Modified Hinchey Ia is confined pericolic inflammation or phlegmon, and Ib is a pericolic abscess. The distinction matters: lavage is an option only in III, and primary anastomosis is used far more cautiously in IV.`,
    },
    {
      id: 'q11',
      question: `A 60-year-old woman is admitted with left iliac fossa pain and fever. CT confirms sigmoid diverticulitis with a 2 cm pericolic abscess. She is stable. What is the most appropriate initial management?`,
      options: [
        `Percutaneous drainage of the abscess`,
        `Intravenous antibiotics and close monitoring`,
        `Hartmann's procedure`,
        `Laparoscopic lavage`,
        `Colonoscopy to assess the extent of disease`,
      ],
      correctAnswer: 1,
      explanation: `Small diverticular abscesses (under 3–4 cm) usually resolve with intravenous antibiotics alone. Percutaneous drainage is reserved for larger abscesses that have a safe window. Hartmann's procedure and laparoscopic lavage are for generalised peritonitis or failure of non-operative treatment. Colonoscopy is contraindicated during acute diverticulitis because insufflation may cause free perforation.`,
    },
    {
      id: 'q12',
      question: `A 35-year-old woman, 24 weeks pregnant, presents with left iliac fossa pain, low-grade fever and raised CRP. Ultrasound is inconclusive. Which imaging investigation is most appropriate to confirm suspected diverticulitis?`,
      options: [
        `CT of the abdomen and pelvis with intravenous contrast`,
        `Barium enema`,
        `Colonoscopy`,
        `Plain abdominal radiograph`,
        `MRI of the abdomen and pelvis`,
      ],
      correctAnswer: 4,
      explanation: `In pregnancy, ultrasound is the first-line imaging, and MRI is the preferred second-line test because it avoids ionising radiation and has good accuracy for diverticulitis and other causes of abdominal pain. CT involves radiation and is avoided unless essential. Barium enema and colonoscopy are contraindicated in acute diverticulitis and carry radiation or perforation risks. A plain abdominal radiograph has little diagnostic value for diverticulitis.`,
    },
    {
      id: 'q13',
      question: `A 59-year-old man with known sigmoid diverticulosis presents with progressive constipation and abdominal distension over 3 months, with weight loss of 6 kg. CT shows a short, shouldered stricture of the sigmoid colon with enlarged mesenteric lymph nodes. What is the most likely diagnosis?`,
      options: [
        `Sigmoid carcinoma`,
        `Diverticular stricture`,
        `Sigmoid volvulus`,
        `Ischaemic colitis`,
        `Amoeboma`,
      ],
      correctAnswer: 0,
      explanation: `A short, shouldered stricture with enlarged mesenteric nodes and weight loss strongly suggests carcinoma, even in a patient with known diverticulosis. Diverticular strictures are typically longer, tapered, with intact mucosa and disproportionate fat stranding. Sigmoid volvulus presents with acute distension and a coffee-bean sign. Ischaemic colitis presents acutely with bloody diarrhoea. Amoeboma can mimic carcinoma, but nodes and weight loss favour malignancy. Colonoscopy and biopsy are needed.`,
    },
    {
      id: 'q14',
      question: `Which of the following is most strongly associated with an increased risk of perforated diverticulitis?`,
      options: [
        `High dietary fibre intake`,
        `Regular consumption of groundnuts and seeds`,
        `Long-term corticosteroid therapy`,
        `Regular vigorous physical activity`,
        `Statin therapy`,
      ],
      correctAnswer: 2,
      explanation: `Corticosteroids are strongly associated with perforated diverticulitis, and they mask signs of peritonitis. NSAIDs, opioids, smoking and immunosuppression are other recognised risk factors. High fibre intake and vigorous physical activity are associated with lower risk. Nuts and seeds are not associated with increased risk, and nut consumption had an inverse association in a large prospective cohort. Statins have not been shown to increase perforation risk.`,
    },
    {
      id: 'q15',
      question: `A 66-year-old man has a stable, CT-confirmed purulent peritonitis from perforated sigmoid diverticulitis. He is fit, with no comorbidity, and an experienced colorectal surgeon is available. Based on trials such as DIVERTI and LADIES, which operation offers the best balance of outcomes?`,
      options: [
        `Laparoscopic lavage without resection`,
        `Hartmann's procedure`,
        `Defunctioning loop colostomy and drainage`,
        `Sigmoid resection with primary anastomosis and diverting loop ileostomy`,
        `Total colectomy with ileorectal anastomosis`,
      ],
      correctAnswer: 3,
      explanation: `In haemodynamically stable patients with purulent peritonitis, trials such as DIVERTI and LADIES showed resection with primary anastomosis (often with a diverting ileostomy) had similar mortality to Hartmann's procedure but a higher rate of stoma reversal and lower overall morbidity. Laparoscopic lavage carries a higher reintervention rate. Hartmann's remains appropriate in unstable or high-risk patients. Diversion without resection leaves the septic source. Total colectomy is excessive.`,
    },
    {
      id: 'q16',
      question: `A 72-year-old woman presents with acute lower GI bleeding. After resuscitation she remains tachycardic with a systolic BP of 85 mmHg and continues to pass blood. Upper GI endoscopy is normal. CT angiography is available. What is the most appropriate next step?`,
      options: [
        `Emergency subtotal colectomy without localisation`,
        `Elective colonoscopy after full bowel preparation in 48 hours`,
        `Radionuclide red cell scan`,
        `Emergency blind left hemicolectomy`,
        `CT angiography to localise the bleeding, followed by targeted embolisation`,
      ],
      correctAnswer: 4,
      explanation: `In unstable patients with ongoing lower GI bleeding and normal upper endoscopy, CT angiography localises active bleeding quickly and guides superselective catheter embolisation, which controls most diverticular bleeds with low ischaemia risk. Subtotal colectomy is reserved for failure of localisation and control. Delayed colonoscopy is inappropriate for an unstable patient. Red cell scanning localises poorly. Blind segmental resection carries a high rebleeding rate.`,
    },
    {
      id: 'q17',
      question: `A 50-year-old man has a pericolic abscess drained percutaneously. His condition improves, but on day 4 the drain output remains purulent, he has a fever of 38.8 °C, and CRP is rising. Repeat CT shows the abscess persists with new multiloculated collections that have no safe percutaneous window. What is the most appropriate management?`,
      options: [
        `Continue antibiotics and observe for another week`,
        `Change antibiotics and remove the drain`,
        `Surgical intervention with sigmoid resection`,
        `Colonoscopy to assess the colon`,
        `Discharge home on oral antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `Failure of percutaneous drainage, shown by ongoing fever, rising CRP and persistent or new collections, is an indication for surgical intervention, usually sigmoid resection (with Hartmann's procedure or primary anastomosis depending on the patient's condition). Prolonged observation risks worsening sepsis. Changing antibiotics alone will not control the source. Colonoscopy is contraindicated during acute inflammation. Discharge is inappropriate in a deteriorating patient.`,
    },
    {
      id: 'q18',
      question: `A 63-year-old man with suspected acute diverticulitis is seen in a district hospital in Nigeria without CT. He has left iliac fossa tenderness and guarding, temperature 38.3 °C and a raised white cell count, without generalised peritonitis. Erect chest radiograph shows no free air. What is the most appropriate management?`,
      options: [
        `Admission, intravenous antibiotics, ultrasound and close clinical monitoring`,
        `Immediate laparotomy to confirm the diagnosis`,
        `Barium enema to confirm the diagnosis`,
        `Colonoscopy to confirm the diagnosis`,
        `Discharge with oral analgesia and no antibiotics`,
      ],
      correctAnswer: 0,
      explanation: `Without CT, complicated disease cannot be excluded, so he should be admitted, given intravenous antibiotics, assessed with ultrasound and monitored clinically. Laparotomy is reserved for generalised peritonitis, free air or deterioration. Barium enema and colonoscopy are contraindicated in the acute phase. Discharge without antibiotics is appropriate only for systemically well patients with imaging-confirmed uncomplicated disease, not a febrile patient without imaging.`,
    },
    {
      id: 'q19',
      question: `A 34-year-old man presents with right iliac fossa pain and fever. CT shows inflammation around a caecal diverticulum with a normal appendix. He is stable. What is the most appropriate management?`,
      options: [
        `Emergency right hemicolectomy`,
        `Appendicectomy`,
        `Laparoscopic lavage`,
        `Antibiotics and observation`,
        `Colonoscopy during the admission`,
      ],
      correctAnswer: 3,
      explanation: `Right-sided diverticulitis is commoner in Asian populations and is often misdiagnosed as appendicitis. When CT confirms uncomplicated disease, antibiotics and observation are usually successful. Emergency right hemicolectomy is reserved for complicated disease or failure of conservative treatment. Appendicectomy does not treat the problem when the appendix is normal. Lavage is for purulent peritonitis. Colonoscopy is avoided in the acute phase.`,
    },
    {
      id: 'q20',
      question: `A 68-year-old man with colovesical fistula due to sigmoid diverticular disease is fit for surgery. Colonoscopy and cystoscopy exclude malignancy. What is the most appropriate operation?`,
      options: [
        `Hartmann's procedure with partial cystectomy`,
        `Sigmoid resection with primary anastomosis and closure of the bladder defect`,
        `Defunctioning loop colostomy only`,
        `Radical cystectomy and sigmoid colectomy`,
        `Long-term antibiotic therapy alone`,
      ],
      correctAnswer: 1,
      explanation: `In a fit patient with benign colovesical fistula, elective sigmoid resection with primary anastomosis, division of the fistula and simple closure or debridement of the bladder defect, with catheter drainage for 7–10 days, is the standard operation. Hartmann's procedure and partial cystectomy are rarely needed electively. Defunctioning alone does not cure the fistula. Radical cystectomy is not indicated for benign disease. Antibiotics alone are reserved for unfit patients.`,
    },
    {
      id: 'q21',
      question: `A registrar wants to justify withholding antibiotics from a well patient with a first episode of CT-proven uncomplicated left-sided diverticulitis. Which randomised trial showed that observation without antibiotics did not prolong recovery compared with antibiotic treatment in this group?`,
      options: [
        `DIABOLO`,
        `LADIES`,
        `SCANDIV`,
        `DIRECT`,
        `STOP-IT`,
      ],
      correctAnswer: 0,
      explanation: `The Dutch DIABOLO trial randomised patients with a first episode of CT-proven uncomplicated diverticulitis to observation or antibiotics and found no difference in recovery, complications or recurrence. LADIES compared Hartmann's procedure with primary anastomosis for perforated diverticulitis. SCANDIV compared lavage with resection. DIRECT compared elective resection with conservative management for recurrent disease. STOP-IT examined antibiotic duration after source control.`,
    },
    {
      id: 'q22',
      question: `A 74-year-old man on long-term prednisolone for rheumatoid arthritis presents with vague lower abdominal discomfort. He is afebrile with mild tenderness and no guarding. CRP is 180 mg/L. What is the most appropriate next step?`,
      options: [
        `Discharge with oral analgesia`,
        `Increase the steroid dose`,
        `Urgent CT of the abdomen and pelvis`,
        `Colonoscopy`,
        `Barium enema`,
      ],
      correctAnswer: 2,
      explanation: `Steroids mask signs of peritonitis, and a raised CRP in an immunosuppressed patient warrants urgent CT to exclude complicated diverticulitis or perforation. Discharge is unsafe. The steroid dose may need adjustment (stress dosing), but this does not address the diagnosis. Colonoscopy and barium enema are contraindicated in suspected acute diverticulitis.`,
    },
    {
      id: 'q23',
      question: `A 65-year-old man underwent Hartmann's procedure for perforated diverticulitis 4 months ago. He is now fit and wishes to have his colostomy reversed. What is the most important investigation before reversal?`,
      options: [
        `Repeat CT of the chest`,
        `Barium meal and follow-through`,
        `Abdominal ultrasound`,
        `Cystoscopy`,
        `Endoscopic or contrast assessment of the rectal stump and remaining colon`,
      ],
      correctAnswer: 4,
      explanation: `Before reversal of Hartmann's procedure, the rectal stump and remaining colon must be assessed by endoscopy or contrast study to exclude carcinoma, residual diverticular disease, stump leak or stricture, and to plan the anastomosis. CT of the chest, barium meal, abdominal ultrasound and cystoscopy do not address these issues. A barium meal examines the upper gut and small bowel, not the colon, and ultrasound cannot assess the mucosa or the length and integrity of the stump.`,
    },
    {
      id: 'q24',
      question: `A 47-year-old man has had four episodes of CT-confirmed sigmoid diverticulitis in 18 months, with ongoing pain between attacks and frequent time off work. Colonoscopy has excluded cancer. What is the most appropriate management?`,
      options: [
        `Long-term mesalazine`,
        `Elective laparoscopic sigmoid colectomy`,
        `Rifaximin cyclical therapy`,
        `Probiotics`,
        `No intervention, as perforation risk does not increase with recurrent attacks`,
      ],
      correctAnswer: 1,
      explanation: `Persistent or frequent recurrent diverticulitis that affects quality of life is an indication for elective sigmoid resection. The DIRECT trial showed better quality of life after elective sigmoidectomy compared with conservative management in such patients. Mesalazine, rifaximin and probiotics are not recommended to prevent recurrence. Although perforation risk does not increase, his symptoms justify surgery.`,
    },
    {
      id: 'q25',
      question: `A 69-year-old man in septic shock from faecal peritonitis due to perforated sigmoid diverticulitis undergoes emergency laparotomy. He is acidotic, hypothermic and coagulopathic. The hospital has an intensive care unit. What is the most appropriate operative strategy?`,
      options: [
        `Sigmoid resection with primary anastomosis`,
        `Sigmoid resection with primary anastomosis and loop ileostomy`,
        `Laparoscopic lavage`,
        `Damage control resection with closed bowel ends and planned re-look`,
        `Defunctioning loop colostomy only`,
      ],
      correctAnswer: 3,
      explanation: `In septic shock with acidosis, hypothermia and coagulopathy, damage control surgery is appropriate: rapid resection of the perforated segment with stapled closure of the ends, lavage, temporary abdominal closure, intensive care resuscitation and a planned second look at 24–48 hours. Primary anastomosis, with or without ileostomy, is unsafe in this physiology. Lavage is contraindicated in faecal peritonitis. Diversion alone leaves the septic source.`,
    },
  ],
};

export default article;
