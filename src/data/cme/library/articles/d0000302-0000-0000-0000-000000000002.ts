import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Acute Appendicitis: Diagnosis and Management',

  overview: `Acute appendicitis is the commonest acute surgical condition of the abdomen in most of the world, and appendicectomy is one of the first emergency operations a surgical trainee learns to perform. It is also a condition that continues to humble experienced surgeons. The classic story of central abdominal pain that moves to the right iliac fossa, with anorexia, vomiting and a low fever, is present in perhaps half of patients; the rest present with features altered by the position of the appendix, the age of the patient, pregnancy, prior antibiotics, immunosuppression or simply delay. The consequences of getting it wrong run in both directions: a missed or delayed diagnosis allows perforation, peritonitis, abscess and, in the frail, death; an over-eager diagnosis leads to a negative appendicectomy with its own morbidity and cost.

In Nigerian practice the picture has particular features. Many patients present late, after days of self-medication, patent medicine store antibiotics and analgesics, or visits to traditional healers. Perforation, appendiceal masses and generalised peritonitis therefore make up a larger share of the workload than in high-income settings. The differential diagnosis is also wider and more dangerous: typhoid ileal perforation, ruptured ectopic pregnancy, pelvic inflammatory disease, ileocaecal tuberculosis, amoebic disease, sickle cell abdominal crises and, in children, abdominal Burkitt lymphoma all enter the differential. Imaging may be limited to ultrasound, often performed out of hours by a non-specialist, and CT may be unavailable or unaffordable at night.

This lecture is written for the final-year student on Surgery 3 and for residents preparing for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It starts from definitions and anatomy, explains the pathophysiology that underpins every symptom and sign, and then works through clinical assessment, investigations and their interpretation, validated scoring systems, and a stepwise management algorithm. It covers the modern evidence on antibiotic-first treatment for uncomplicated appendicitis, the technique of open and laparoscopic appendicectomy, the management of the appendix mass, abscess and diffuse peritonitis, postoperative complications, and the special challenges of children, pregnant women, the elderly and the immunocompromised. It ends with practical guidance on practising safely where resources are limited. Tumours of the appendix and the general management of peritonitis are covered more fully in other library articles and are discussed here only as they relate to appendicitis.`,

  learningObjectives: [
    'Describe the surgical anatomy of the appendix, including its blood supply, positional variants and surface landmarks, and relate each position to its typical clinical presentation.',
    'Explain the pathophysiology of acute appendicitis from luminal obstruction to perforation, and use it to explain the pattern of visceral and somatic pain.',
    'Take a focused history and perform an examination that elicits and correctly interprets the key signs of appendicitis, including Rovsing, psoas and obturator signs and the rectal or pelvic examination.',
    'Construct and prioritise a differential diagnosis for right iliac fossa pain in men, women of reproductive age, children and the elderly in a West African setting.',
    'Select and interpret laboratory tests, urinalysis, pregnancy testing, ultrasound, CT and MRI appropriately, and apply the Alvarado, AIR, Adult Appendicitis and Paediatric Appendicitis scores to risk-stratify patients.',
    'Outline a stepwise management algorithm for uncomplicated and complicated appendicitis, including resuscitation, antibiotics, timing of surgery and the selection of patients for non-operative treatment.',
    'Describe the steps of open and laparoscopic appendicectomy, the choice of incision and the management of the stump and of unexpected findings, including a normal appendix or a tumour.',
    'Recognise and manage the complications of appendicitis and appendicectomy, including appendix mass and abscess, pelvic abscess, surgical site infection, faecal fistula and stump appendicitis.',
    'Discuss the specific diagnostic and management issues of appendicitis in children, pregnancy, the elderly and immunocompromised patients, and in resource-limited hospitals.'
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `**Acute appendicitis** is acute inflammation of the vermiform appendix, usually initiated by obstruction of its lumen and complicated by bacterial invasion of the wall. It is a clinical and pathological diagnosis: the surgeon makes the working diagnosis, and the pathologist confirms it by demonstrating transmural neutrophilic infiltration of the muscularis propria.

The terms used to describe its stages matter because they drive management decisions and are used in guidelines and trials.

| Term | Meaning | Practical importance |
|---|---|---|
| Uncomplicated (simple) appendicitis | Inflamed appendix without gangrene, perforation, abscess or appendicolith | Suitable for appendicectomy or, in selected adults, antibiotics alone |
| Complicated appendicitis | Gangrene, perforation, abscess, phlegmon or peritonitis | Needs source control and a longer antibiotic course |
| Gangrenous appendicitis | Transmural necrosis without a visible hole | Behaves like perforation; treat as complicated |
| Perforated appendicitis | Breach of the wall with spillage of pus or faecal material | Localised or generalised peritonitis |
| Appendix mass (phlegmon) | Inflamed appendix walled off by omentum, caecum and small bowel | Usually treated non-operatively first |
| Appendix abscess | Pus collection around the appendix within the mass | Drainage plus antibiotics |
| Negative appendicectomy | Removal of an appendix that is histologically normal | A quality indicator; rates vary by sex and age |

**Appendicolith (faecolith)** is a calcified concretion of inspissated faeces in the lumen. It is seen on imaging in a minority of patients but is associated with a higher risk of perforation and of failure of antibiotic treatment.

**Chronic or recurrent appendicitis** describes repeated episodes of right iliac fossa pain with histological evidence of chronic inflammation or fibrosis. It is a real but uncommon entity, and the label should not be used loosely for vague chronic abdominal pain.

**Interval appendicectomy** is the elective removal of the appendix weeks after a mass or abscess has settled with non-operative treatment.

**Stump appendicitis** is inflammation of a residual appendiceal stump left too long at a previous appendicectomy.`,
      subsections: [
        {
          title: 'Grading the severity of appendicitis',
          content: `Several grading systems describe severity in a standard way, so that units can audit outcomes and trials can be compared. The American Association for the Surgery of Trauma (AAST) emergency general surgery grading is widely used and is easy to apply at operation or on CT.

| AAST grade | Description |
|---|---|
| I | Acutely inflamed appendix, intact |
| II | Gangrenous appendix, intact |
| III | Perforated appendix with local contamination |
| IV | Perforated appendix with periappendiceal phlegmon or abscess |
| V | Perforated appendix with generalised peritonitis |

The laparoscopic grading of Gomes and colleagues, cited in the WSES guidelines, describes similar stages from a normal-looking appendix through oedema, fibrinous exudate, segmental or basal necrosis and abscess to diffuse peritonitis. For examinations, the practical point is the same in every system: grade I is uncomplicated disease; gangrene (grade II) is usually grouped with complicated disease in guidelines because it behaves like perforation; and perforation, abscess and peritonitis define complicated disease that needs therapeutic antibiotics and source control. Recording the grade in the operation note makes audit possible.`
        }
      ]
    },
    {
      title: 'Epidemiology',
      content: `Acute appendicitis affects all ages but is most common in the second and third decades of life. It is uncommon under the age of two years, partly because the infant appendix is funnel-shaped with a wide lumen and relatively little lymphoid tissue. The lifetime risk in Western populations is commonly quoted at about 7–8%, slightly higher in males than females, while the lifetime risk of appendicectomy is higher in females because of the larger number of negative explorations for gynaecological pain.

Perforation rates are highest at the extremes of age. Young children cannot localise pain or give a clear history, and their omentum is short and thin, so they perforate early and wall off poorly. Elderly patients present atypically and late, and their appendiceal blood supply is often compromised by atherosclerosis.`,
      subsections: [
        {
          title: 'The African and Nigerian picture',
          content: `Mid-twentieth-century surgeons working in sub-Saharan Africa described appendicitis as rare in rural Africans, and Burkitt and others linked this to a high-fibre diet producing bulky, rapidly transited stools. Whatever the true explanation, Nigerian hospital series over the following decades have shown appendicitis to be a common surgical emergency in urban teaching hospitals, consistent with dietary and lifestyle change that accompanies urbanisation.

The features that consistently distinguish Nigerian and wider West African series from high-income reports are qualitative rather than a single number:

- Delayed presentation, often several days after onset, after self-medication with antibiotics and analgesics.
- Higher proportions of perforation, appendix mass, abscess and generalised peritonitis.
- Consequently longer hospital stays, more surgical site infection and greater cost to families, most of whom pay out of pocket.
- Limited or no access to CT at night, so diagnosis rests heavily on clinical assessment and ultrasound.

The GlobalSurg collaborative studies of emergency abdominal surgery confirmed that patients in low-income countries present with more advanced disease and have worse outcomes after appendicectomy and other emergency laparotomy than patients in high-income countries. For the trainee, the lesson is simple: in our setting a surprising number of patients who walk into the emergency room with right iliac fossa pain already have complicated disease.`
        }
      ]
    },
    {
      title: 'Surgical Anatomy of the Appendix',
      content: `The vermiform appendix is a blind-ended diverticulum of the caecum, usually 6–10 cm long in adults, though it varies from a stub to over 20 cm. It arises from the posteromedial wall of the caecum about 2 cm below the ileocaecal junction. Its base lies at the point where the three taeniae coli converge, which is the most reliable way to find it at operation: follow the anterior taenia down the caecum and it leads to the base.

The surface marking of the base is **McBurney's point**, one-third of the way along a line from the anterior superior iliac spine to the umbilicus. The tip, however, may lie anywhere within a radius of several centimetres, and the tip position determines the clinical picture far more than the base.`,
      subsections: [
        {
          title: 'Positions of the appendix',
          content: `| Position | Approximate frequency | Typical clinical consequence |
|---|---|---|
| Retrocaecal or retrocolic | About two-thirds | Less anterior tenderness; flank or loin pain; positive psoas sign; may irritate the ureter causing haematuria |
| Pelvic | About one-quarter to one-third | Suprapubic pain, frequency, diarrhoea or tenesmus; tenderness mainly on rectal or vaginal examination; obturator sign |
| Subcaecal | Small minority | Classic right iliac fossa signs, slightly lower |
| Pre-ileal | Small minority | Classic signs; may mimic small bowel disease |
| Post-ileal | Small minority | Poorly localised pain, vomiting, diarrhoea; diagnosis often delayed |

Frequencies vary between cadaveric and operative series, so examiners accept approximate figures. What they want is the clinical correlation in the third column.

In pregnancy the gravid uterus displaces the caecum and appendix upwards and laterally as gestation advances, so pain may be felt in the right flank or even the right upper quadrant in the third trimester. The magnitude of this shift is less than older textbooks suggested, and right lower quadrant pain remains the commonest symptom at all stages of pregnancy. Malrotation and situs inversus are rare causes of left-sided appendicitis.`
        },
        {
          title: 'Blood supply, lymphatics and nerves',
          content: `The **appendicular artery** is a branch of the posterior caecal or inferior division of the ileocolic artery, itself a branch of the superior mesenteric artery. It runs behind the terminal ileum and then in the free edge of the mesoappendix. It is an end artery, which is why thrombosis of this vessel in the inflamed appendix leads quickly to gangrene, typically at the antimesenteric border and the tip where perfusion is poorest. An accessory appendicular artery is present in a proportion of people and may bleed if not secured.

Venous drainage is via the ileocolic vein to the superior mesenteric and portal veins. This explains the rare but serious complication of **portal pyaemia (pylephlebitis)** and liver abscess after perforated appendicitis.

Lymph drains to nodes in the mesoappendix and then to ileocolic nodes, which matters for the staging of appendiceal tumours.

Visceral afferent nerves travel with the sympathetic fibres to the T10 spinal segment, so early visceral pain is felt in the periumbilical region, the T10 dermatome. Once the inflamed appendix touches the parietal peritoneum, which has somatic innervation, pain becomes sharp and localised to the site of the appendix.`
        },
        {
          title: 'Structure and function',
          content: `The appendix has the same four layers as the colon, but its submucosa is rich in lymphoid follicles, which peak in number in adolescence and young adulthood and regress with age. This lymphoid hyperplasia parallels the age incidence of appendicitis. The appendix contributes to gut-associated lymphoid tissue and may act as a reservoir of commensal bacteria that can repopulate the colon after diarrhoeal illness, but its removal causes no recognised deficiency. In reconstructive surgery it can be used as a conduit, for example in the Mitrofanoff appendicovesicostomy or the Malone antegrade continence enema, a reason to leave a normal appendix alone during unrelated operations in children with neurological disability.`
        }
      ]
    },
    {
      title: 'Aetiology and Pathophysiology',
      content: `The traditional explanation of appendicitis is obstruction of the lumen. The causes of obstruction differ with age.

| Cause of obstruction | Typical age group | Comment |
|---|---|---|
| Lymphoid hyperplasia | Children and young adults | Often after viral illness, measles or gastroenteritis |
| Faecolith (appendicolith) | Adults and older children | Associated with gangrene, perforation and antibiotic failure |
| Parasites | Any age, common in endemic areas | Ascaris lumbricoides, Enterobius vermicularis, Schistosoma ova |
| Tumours | Older adults | Neuroendocrine tumour, mucinous neoplasm, caecal carcinoma at the base |
| Foreign bodies and seeds | Any age | Rare |
| Fibrous stricture | Adults | After previous inflammation |

Not every inflamed appendix shows obstruction, and some appendicitis may begin as primary mucosal infection. Modern thinking, supported by the observation that many patients settle with antibiotics, suggests that uncomplicated and perforating appendicitis may in part be different diseases rather than simply early and late stages of the same one. For examination purposes, however, the obstructive sequence remains the explanation that links pathology to clinical features.`,
      subsections: [
        {
          title: 'The obstructive sequence',
          content: `1. The lumen is obstructed while the mucosa continues to secrete mucus, and the small capacity of the appendix means pressure rises quickly.
2. Distension stimulates visceral stretch fibres, giving dull, poorly localised periumbilical pain, often with anorexia, nausea and one or two episodes of vomiting.
3. Rising pressure exceeds venous pressure, causing venous congestion and oedema of the wall; lymphatic drainage is impaired.
4. Bacteria multiply in the stagnant lumen and invade the ischaemic mucosa; the wall becomes infiltrated with neutrophils and a fibrinous exudate forms on the serosa.
5. The serosal exudate inflames the adjacent parietal peritoneum, so pain shifts to the right iliac fossa and becomes sharp, constant and worse on movement and coughing.
6. Arterial inflow is compromised, the end-arterial appendicular supply thromboses, and gangrene develops, usually at the antimesenteric border or the tip.
7. The gangrenous wall perforates. If the omentum and neighbouring loops have time to wall off the process, a mass or abscess forms; if not, pus and faeces spill into the peritoneal cavity, producing generalised peritonitis.

The risk of perforation rises with time from symptom onset, and much perforation has already occurred by the time patients reach hospital. Short in-hospital delays of a few hours, with antibiotics started, do not appear to increase perforation substantially in adults, but prolonged delays do, and in children perforation can occur quickly.`
        },
        {
          title: 'Microbiology',
          content: `The infection is polymicrobial, reflecting colonic flora. The predominant aerobes are Escherichia coli and other Enterobacterales, Streptococcus species and Enterococcus; the predominant anaerobe is Bacteroides fragilis. Pseudomonas is found in some perforated cases, especially in children. Antibiotic regimens must therefore cover Gram-negative aerobes and anaerobes. Routine culture of peritoneal fluid in community-acquired appendicitis rarely changes management, but it is valuable where antimicrobial resistance is common, after previous antibiotics, and in hospital-acquired or recurrent infection, which applies to many patients in Nigerian practice.`
        }
      ]
    },
    {
      title: 'Clinical Features',
      content: `The diagnosis of appendicitis remains predominantly clinical. A careful history and repeated examination by the same experienced clinician are more valuable than any single test.`,
      subsections: [
        {
          title: 'Symptoms',
          content: `- Abdominal pain is almost universal. It typically begins as vague periumbilical or epigastric discomfort and, over several hours, moves to the right iliac fossa where it becomes constant and sharp. The migration of pain is one of the most discriminating features in the history.
- Anorexia is very common; a patient who is genuinely hungry probably does not have appendicitis, though this is not absolute.
- Nausea and vomiting usually follow the onset of pain. Vomiting that precedes pain suggests gastroenteritis or another diagnosis.
- Change in bowel habit: constipation is common, but diarrhoea may occur with a pelvic appendix irritating the rectum or with a pelvic abscess.
- Urinary symptoms such as frequency and dysuria may occur when an inflamed appendix lies against the bladder or ureter, and microscopic haematuria or pyuria does not exclude appendicitis.
- Pain on walking, coughing or going over bumps in the road reflects peritoneal irritation; a patient who walks bent forward holding the right side is a familiar sight.

Always ask about the menstrual history, sexual history, contraception and vaginal discharge in women of reproductive age, and about previous similar episodes, recent antibiotic or analgesic use, fever pattern and contact with typhoid in the community.`
        },
        {
          title: 'General examination',
          content: `The patient often lies still, avoiding movement. The temperature is mildly raised, typically around 37.5–38.5 °C in uncomplicated disease; high fever with rigors suggests perforation, abscess, pylephlebitis or an alternative diagnosis such as pyelonephritis or malaria. Tachycardia is common. There may be a furred tongue and foetor oris. Signs of dehydration and sepsis, hypotension and confusion indicate complicated disease and the need for urgent resuscitation. Look for jaundice, pallor, a sickle cell phenotype, and signs of HIV disease, all of which change the differential diagnosis.`
        },
        {
          title: 'Abdominal signs',
          content: `- Localised tenderness maximal at or near McBurney's point is the most consistent sign.
- Guarding (involuntary muscle spasm) and rebound tenderness indicate parietal peritoneal involvement. Gentle percussion tenderness or pain on coughing gives the same information more kindly than deep palpation with sudden release.
- Rebound tenderness is also known as Blumberg's sign; the heel-drop (Markle) test, pain in the right iliac fossa when the patient drops from tiptoe onto the heels, is a gentler alternative.
- Rovsing's sign: pressure in the left iliac fossa produces pain in the right iliac fossa.
- Psoas sign: pain on passive extension of the right hip with the patient lying on the left side, or on flexing the hip against resistance, suggests a retrocaecal appendix lying on the psoas.
- Obturator sign: pain on passive internal rotation of the flexed right hip suggests a pelvic appendix in contact with obturator internus.
- Dunphy's sign: increased pain on coughing.
- A tender, ill-defined mass in the right iliac fossa after several days of symptoms suggests an appendix mass.
- Generalised tenderness, rigidity and absent bowel sounds indicate diffuse peritonitis.

Individual signs have modest sensitivity and specificity; their value comes from combination and from change over time. A retrocaecal or pelvic appendix may produce few anterior signs at all.`
        },
        {
          title: 'Rectal and pelvic examination',
          content: `Digital rectal examination adds little when the anterior abdominal signs are clear, and routine rectal examination in every child is no longer recommended. It remains valuable when the diagnosis is uncertain, when a pelvic appendix or pelvic abscess is suspected, and in the patient who has diarrhoea after appendicectomy. Right-sided rectal tenderness or a boggy, tender mass anterior to the rectum suggests pelvic appendicitis or abscess.

In women, a vaginal examination with a chaperone, assessing cervical excitation tenderness, adnexal tenderness or mass and discharge, is essential when pelvic inflammatory disease, ectopic pregnancy or an adnexal problem is a possibility. It should be performed by an appropriately trained clinician and documented.`
        },
        {
          title: 'Presentation by position and time',
          content: `| Situation | How it changes the picture |
|---|---|
| Retrocaecal appendix | Flank or back pain, mild anterior signs, psoas sign, possible haematuria |
| Pelvic appendix | Suprapubic pain, diarrhoea, frequency, tenderness on rectal examination, obturator sign |
| Post-ileal appendix | Vomiting and diarrhoea prominent, poorly localised pain |
| Prior antibiotics | Blunted fever and leucocytosis, delayed presentation with a mass |
| Perforation | Sudden worsening then transient relief, then spreading pain, high fever, tachycardia, generalised rigidity |
| Appendix mass | Symptoms for three to five days or more, tender palpable mass, systemic upset |`
        }
      ]
    },
    {
      title: 'Differential Diagnosis',
      content: `Right iliac fossa pain has a long differential, and the list must be tailored to the patient's age and sex. In our environment some of the most important alternatives are conditions that would rarely appear in a European textbook list.`,
      subsections: [
        {
          title: 'Differential by patient group',
          content: `| Group | Key alternatives to consider |
|---|---|
| Children | Mesenteric adenitis, gastroenteritis, intussusception, Meckel's diverticulitis, constipation, urinary tract infection, right lower lobe pneumonia, abdominal Burkitt lymphoma, sickle cell crisis, testicular torsion |
| Women of reproductive age | Ruptured ectopic pregnancy, pelvic inflammatory disease and tubo-ovarian abscess, ruptured or haemorrhagic ovarian cyst, ovarian torsion, mittelschmerz, endometriosis, urinary tract infection |
| Adults | Ureteric colic, pyelonephritis, perforated peptic ulcer, acute cholecystitis, Crohn's disease, typhoid enteritis or ileal perforation, ileocaecal tuberculosis, amoebic typhlitis, caecal diverticulitis, epiploic appendagitis |
| Elderly | Caecal carcinoma, diverticulitis (including redundant sigmoid lying on the right), mesenteric ischaemia, leaking aneurysm, obstructed hernia, perforated malignancy |
| Immunocompromised | Neutropenic enterocolitis, cytomegalovirus colitis, tuberculosis, lymphoma |
| Any patient | Diabetic ketoacidosis, herpes zoster before the rash, porphyria, malaria with abdominal pain, psoas abscess, rectus sheath haematoma |`
        },
        {
          title: 'Typhoid ileal perforation versus appendicitis',
          content: `Typhoid perforation is a common cause of peritonitis in Nigerian hospitals and is frequently mistaken for perforated appendicitis. The distinction matters because the operation is different: typhoid perforations are in the terminal ileum, often multiple, and need debridement and closure of each perforation, wedge excision or segmental ileal resection (with or without an ileostomy, depending on contamination and the patient's condition) rather than appendicectomy.

| Feature | Typhoid ileal perforation | Perforated appendicitis |
|---|---|---|
| Prodrome | One to three weeks of fever, headache, malaise, diarrhoea or constipation | Usually one to three days of abdominal pain |
| Pattern of pain | Sudden worsening of abdominal pain in an already febrile, ill patient | Migratory pain, then spreading peritonitis |
| Fever | High, often with relative bradycardia earlier in the illness | Moderate before perforation |
| Free gas on erect chest X-ray | Common | Uncommon |
| Operative finding | Antimesenteric ileal perforation(s) within 60 cm of the ileocaecal valve | Perforated appendix, often with faecolith |

At laparotomy for presumed perforated appendicitis, if the appendix looks only secondarily inflamed on its serosa, always run the terminal ileum.`
        },
        {
          title: 'Gynaecological mimics',
          content: `In women of reproductive age, gynaecological pathology is the commonest cause of a negative appendicectomy. A urine or serum pregnancy test is mandatory in every woman of reproductive age with abdominal pain. Ruptured ectopic pregnancy presents with amenorrhoea, lower abdominal pain, shoulder-tip pain, vaginal bleeding and signs of hypovolaemia; ultrasound shows an empty uterus with free fluid. Pelvic inflammatory disease tends to produce bilateral lower abdominal tenderness, cervical excitation, vaginal discharge and a higher fever, often starting near the end of menstruation. Ovarian torsion causes sudden severe pain with vomiting and a tender adnexal mass; ultrasound with Doppler helps but may be falsely reassuring. Joint assessment with the gynaecology team avoids both unnecessary appendicectomy and dangerous delays.`
        },
        {
          title: 'Mesenteric adenitis and other mimics in children',
          content: `Mesenteric adenitis typically follows an upper respiratory infection, produces a higher fever and more diffuse, shifting tenderness, and may be accompanied by cervical lymphadenopathy; ultrasound shows enlarged mesenteric nodes with a normal appendix. Intussusception in an infant presents with colicky pain, pallor, vomiting, red currant jelly stool and a sausage-shaped mass. Right lower lobe pneumonia causes referred abdominal pain; always auscultate the chest and count the respiratory rate. Abdominal Burkitt lymphoma in a West African child may present as a right iliac fossa mass or intussusception and must not be mistaken for an appendix mass.`
        }
      ]
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations support, rather than replace, clinical judgement. Their main roles are to increase or decrease the probability of appendicitis in equivocal cases, identify complicated disease, exclude alternative diagnoses and prepare the patient for surgery.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `- **Full blood count.** A white cell count above about 10 × 10⁹/L with neutrophilia is present in most patients with appendicitis but is non-specific; a normal count does not exclude it, especially early in the illness or in the elderly. Very high counts suggest perforation or abscess.
- **C-reactive protein.** CRP rises over the first 12–24 hours. A normal white cell count and normal CRP together, in a patient with symptoms for more than a day, make appendicitis unlikely. A markedly raised CRP is associated with complicated disease. In the first few hours both may be normal.
- **Urinalysis.** Needed to look for urinary tract infection and haematuria, but mild pyuria or haematuria occurs when the appendix irritates the ureter or bladder.
- **Pregnancy test.** Mandatory in women of reproductive age.
- **Electrolytes, urea and creatinine.** Essential in vomiting, dehydrated, septic and elderly patients.
- **Blood glucose.** Excludes diabetic ketoacidosis and is needed for perioperative management.
- **Malaria parasite test and blood culture.** Relevant when fever is prominent in an endemic area; blood culture also helps diagnose typhoid. The Widal test is unreliable and should not drive decisions.
- **Haemoglobin genotype, HIV screening and grouping with serum saved.** Valuable where results will change perioperative care.`
        },
        {
          title: 'Ultrasound',
          content: `Graded-compression ultrasound is the first-line imaging test in children, pregnant women and young slim adults, and the most widely available test in Nigerian hospitals. It has no radiation, can be repeated and can identify gynaecological and urological alternatives.

Features supporting appendicitis include:

- A blind-ending, non-compressible tubular structure arising from the caecum.
- An outer diameter greater than 6 mm.
- An appendicolith with acoustic shadowing.
- Increased echogenicity of the surrounding fat, periappendiceal fluid or collection.
- Increased wall vascularity on colour Doppler, or loss of the layered wall pattern in gangrene.

Its main limitations are operator dependence and the frequent failure to visualise the appendix, particularly in obese patients, retrocaecal positions and late pregnancy. A scan that does not see the appendix is a non-diagnostic scan, not a negative one. The report should say whether the appendix was seen; if it was not, rely on clinical reassessment, scoring and, where available, CT or MRI.`
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the most accurate test for appendicitis in adults, with sensitivity and specificity commonly reported above 90%. It identifies complicated disease (abscess, extraluminal gas, appendicolith), alternative diagnoses and, in the elderly, underlying tumours. Low-dose CT protocols give similar diagnostic performance with a fraction of the radiation and are preferred in young adults.

CT is not needed in every patient. In a young man with a typical history and signs, it adds cost and delay without changing management. It is most useful in adults with equivocal clinical findings or intermediate scores, in elderly patients, when complicated disease or a mass is suspected, when antibiotic-first treatment is being considered (because an appendicolith or abscess changes the advice), and when the diagnosis remains uncertain after ultrasound. Avoid CT in children where possible, using ultrasound and observation first.`
        },
        {
          title: 'MRI and plain radiographs',
          content: `MRI without gadolinium is the second-line test in pregnancy when ultrasound is non-diagnostic, and is increasingly used in children where available. It has high accuracy in experienced hands but is rarely accessible as an emergency test in our hospitals.

Plain abdominal radiographs have little role in suspected appendicitis. They may show an appendicolith, a right iliac fossa fluid level or loss of the psoas shadow, but these are neither sensitive nor specific. An erect chest radiograph is useful in patients with generalised peritonitis to look for free gas, which should prompt consideration of typhoid perforation, perforated peptic ulcer or colonic perforation rather than appendicitis, where free gas is uncommon.`
        }
      ]
    },
    {
      title: 'Clinical Scoring Systems and Risk Stratification',
      content: `Scoring systems formalise clinical assessment, help junior doctors decide who needs imaging, observation or surgery, and support communication with seniors. None is sufficiently specific to be used alone to send a patient to theatre, but low scores are useful for safely reducing imaging and admission, and the 2020 WSES Jerusalem guidelines recommend their use to stratify patients, favouring the AIR score and the Adult Appendicitis Score over the Alvarado score. The RIFT study of adults in the United Kingdom found that the best performing scores differed between men and women: the AIR score performed best in men and the Adult Appendicitis Score in women.`,
      subsections: [
        {
          title: 'The Alvarado score (MANTRELS)',
          content: `| Feature | Points |
|---|---|
| Migration of pain to the right iliac fossa | 1 |
| Anorexia | 1 |
| Nausea or vomiting | 1 |
| Tenderness in the right iliac fossa | 2 |
| Rebound tenderness | 1 |
| Elevated temperature (37.3 °C or more) | 1 |
| Leucocytosis (white cell count above 10 × 10⁹/L) | 2 |
| Shift to the left (neutrophilia) | 1 |
| Total | 10 |

Interpretation commonly used: a score of 1–4 makes appendicitis unlikely, 5–6 is equivocal, and 7–10 makes it probable. The Alvarado score is valuable mainly as a rule-out tool: a low score has a high negative predictive value. It overpredicts appendicitis in women and does not include CRP. Its great virtue in our setting is that it needs only a history, an examination and a full blood count.`
        },
        {
          title: 'The Appendicitis Inflammatory Response score',
          content: `The AIR score, described by Andersson and Andersson, adds CRP and grades peritoneal irritation.

| Feature | Points |
|---|---|
| Vomiting | 1 |
| Pain in the right iliac fossa | 1 |
| Rebound tenderness or guarding: light, medium or strong | 1, 2 or 3 |
| Temperature 38.5 °C or more | 1 |
| Neutrophils 70–84% or 85% and above | 1 or 2 |
| White cell count 10.0–14.9 or 15.0 × 10⁹/L and above | 1 or 2 |
| CRP 10–49 mg/L or 50 mg/L and above | 1 or 2 |
| Total | 12 |

Scores of 0–4 indicate low probability (outpatient follow-up if the patient is well), 5–8 indeterminate probability (observation, repeat assessment and imaging), and 9–12 high probability (surgical exploration). It outperforms the Alvarado score in discriminating complicated appendicitis.`
        },
        {
          title: 'Adult Appendicitis and Paediatric scores',
          content: `The **Adult Appendicitis Score** (Sammalkorpi and colleagues) weights pain in the right lower quadrant, pain relocation, tenderness, guarding, white cell count, neutrophil proportion and CRP, with CRP weighted differently according to symptom duration. It stratifies adults into low, intermediate and high probability groups and performed well in women in the RIFT study.

The **Paediatric Appendicitis Score** (Samuel) is designed for children:

| Feature | Points |
|---|---|
| Cough, percussion or hopping tenderness in the right lower quadrant | 2 |
| Right lower quadrant tenderness | 2 |
| Anorexia | 1 |
| Fever (38 °C or more) | 1 |
| Nausea or vomiting | 1 |
| Migration of pain | 1 |
| Leucocytosis (above 10 × 10⁹/L) | 1 |
| Neutrophilia (above 75%) | 1 |
| Total | 10 |

A low score makes appendicitis unlikely; a high score makes it likely, but because of the consequences of missed perforation in children, intermediate and high scores should prompt ultrasound and senior review rather than automatic surgery.`
        },
        {
          title: 'Using scores in practice',
          content: `1. Calculate a score at the first assessment and document it.
2. Low-risk patients who are well, tolerating oral intake and have reliable follow-up may be discharged with safety-net advice and a review appointment, or observed for a few hours.
3. Intermediate-risk patients need imaging (ultrasound first in children, women and slim adults; CT in other adults where available) and active observation with repeat examination every few hours.
4. High-risk patients, especially young men, can proceed to surgery after senior review. In women and the elderly, imaging before surgery is advisable even with high scores, to reduce negative appendicectomy and detect tumours.
5. Re-score after a period of observation; a rising score is a strong pointer to appendicitis.`
        }
      ]
    },
    {
      title: 'Management Algorithm and Antibiotic-First Treatment',
      content: `Management follows a simple logic: resuscitate, establish the diagnosis with the minimum necessary delay, classify the disease as uncomplicated or complicated, start antibiotics, and achieve source control appropriate to the stage of disease.`,
      subsections: [
        {
          title: 'Initial management in the emergency room',
          content: `1. Assess airway, breathing and circulation; look for sepsis and shock.
2. Insert an intravenous cannula, take blood for full blood count, CRP, electrolytes and urea, glucose, grouping and serum save, and blood culture if febrile.
3. Give intravenous crystalloid to correct dehydration; in septic patients follow sepsis resuscitation principles with fluid boluses and reassessment.
4. Give adequate analgesia. Intravenous paracetamol and titrated opioids do not mask the signs of appendicitis or reduce diagnostic accuracy, and withholding analgesia is unkind and unnecessary.
5. Give an antiemetic, keep the patient nil by mouth if surgery is likely, and insert a nasogastric tube only if there is persistent vomiting or ileus.
6. Perform a pregnancy test where relevant, calculate a risk score, and arrange imaging according to the algorithm above.
7. Inform the senior resident or consultant, and inform the anaesthetist early if surgery is likely.`
        },
        {
          title: 'Antibiotics',
          content: `Antibiotics must cover Enterobacterales and anaerobes. Local antibiograms and hospital policy should guide the choice, and regimens differ between guidelines.

| Situation | Common adult regimen | Duration |
|---|---|---|
| Uncomplicated appendicitis having appendicectomy | Single preoperative dose, for example cefuroxime 1.5 g IV plus metronidazole 500 mg IV, or amoxicillin–clavulanate 1.2 g IV | No postoperative antibiotics needed |
| Complicated appendicitis | Ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV 8-hourly, or amoxicillin–clavulanate 1.2 g IV 8-hourly | About 4 days after adequate source control in most adults, longer if sepsis persists |
| Severe sepsis, prior antibiotics or resistant organisms | Piperacillin–tazobactam 4.5 g IV 6–8-hourly, or a carbapenem, guided by culture | Guided by clinical response and culture |
| Antibiotic-first treatment of uncomplicated appendicitis | IV regimen as above for 1–3 days, then oral therapy (for example amoxicillin–clavulanate, or ciprofloxacin plus metronidazole) | Total of about 7–10 days in the trials |

In children, typical doses are ceftriaxone 50–80 mg/kg IV once daily (maximum 2 g) with metronidazole 7.5 mg/kg IV 8-hourly (maximum 500 mg per dose), adjusted to local policy and the national formulary. The STOP-IT trial showed that, after adequate source control of complicated intra-abdominal infection, a fixed course of about four days gave outcomes similar to longer courses guided by resolution of fever and leucocytosis. Long empirical courses add cost, adverse effects and resistance without benefit.`
        },
        {
          title: 'Timing of surgery',
          content: `Appendicectomy for uncomplicated appendicitis is an urgent operation, not an immediate one. Once antibiotics have started, a delay of up to about 24 hours from admission to surgery, for example to operate on the next morning's list rather than at three in the morning with tired staff, does not appear to increase perforation or complications in adults. Delay beyond this increases surgical site infection and complications.

Complicated appendicitis with generalised peritonitis or sepsis needs surgery as soon as resuscitation has been achieved, within a few hours. Children with suspected perforation should not wait overnight.`
        },
        {
          title: 'Antibiotic-first treatment: the evidence',
          content: `Several randomised trials have compared antibiotics with appendicectomy for uncomplicated appendicitis in adults.

- **APPAC (Finland)** randomised adults with CT-proven uncomplicated appendicitis without an appendicolith. About a quarter of the antibiotic group needed appendicectomy within the first year, and by five years the cumulative rate was about two in five. Most recurrences occurred within the first two years and none of the delayed appendicectomies were associated with serious harm.
- **CODA (United States)** included adults with and without appendicoliths and found antibiotics non-inferior to appendicectomy for health status at 30 days. About three in ten antibiotic patients had an appendicectomy by 90 days, and the rate was higher, around four in ten, in those with an appendicolith, who also had more complications.
- Meta-analyses agree that antibiotic treatment avoids surgery in most patients in the short term, but with a lower overall treatment efficacy, a meaningful recurrence rate and a small risk of missing a tumour.

The WSES guidelines accept antibiotics as a safe alternative to surgery in selected adults with imaging-confirmed (ideally CT) uncomplicated appendicitis without an appendicolith, who understand and accept the risk of recurrence, after shared decision-making. Surgery remains the standard treatment.`
        },
        {
          title: 'Antibiotic-first in our setting',
          content: `The trials were performed where CT confirmed the diagnosis, excluded appendicolith and abscess, and where patients could return quickly if symptoms recurred. Before offering antibiotic-first treatment in Nigerian practice, consider:

- Whether the diagnosis and the absence of complicated features have been confirmed by imaging good enough to see an appendicolith. Ultrasound alone is less reliable for this.
- Whether the patient can afford and reliably complete the course, and can return promptly. Many patients live far away and pay for each visit.
- Age: in patients over about 40, an underlying neoplasm is more likely, and follow-up imaging or colonoscopy should be planned.
- Patient preference after honest counselling about recurrence and the possible need for later surgery.

Antibiotic-first treatment is also a reasonable bridge when theatre is unavailable, for example during industrial action or when no anaesthetist is present, provided the patient is closely observed and moved to surgery if he fails to improve within 24–48 hours.`
        },
        {
          title: 'Summary algorithm',
          content: `1. Suspected appendicitis: resuscitate, analgesia, bloods, pregnancy test, risk score.
2. Low risk and well: observe or discharge with safety-net advice and early review.
3. Intermediate risk: imaging and repeated examination; re-score.
4. High risk or confirmed uncomplicated appendicitis: preoperative antibiotic dose and appendicectomy, laparoscopic where available, within about 24 hours; antibiotic-first only for selected adults.
5. Complicated appendicitis with localised or generalised peritonitis: resuscitate, therapeutic antibiotics and urgent surgery.
6. Appendix mass without abscess or peritonitis: non-operative treatment with antibiotics and observation.
7. Appendix abscess: antibiotics plus percutaneous drainage if large and accessible, or surgical drainage; early laparoscopic surgery in experienced hands.
8. All cases: histology of the specimen, and appropriate follow-up for older patients or unusual findings.`
        }
      ]
    },
    {
      title: 'Operative Management',
      content: `Appendicectomy may be performed open or laparoscopically. Both are safe. Laparoscopy offers less wound infection, less pain, shorter stay and quicker return to activity, and allows inspection of the whole abdomen and pelvis, which is particularly valuable in women and obese patients. It costs more in equipment and is not universally available out of hours in Nigerian hospitals. Open appendicectomy through a well-placed incision remains an excellent operation, and every surgical trainee must be competent in it.`,
      subsections: [
        {
          title: 'Preparation and consent',
          content: `Consent should cover the expected operation, the possibility of conversion from laparoscopic to open surgery or extension of the incision, the possibility of finding a normal appendix or another condition, and the specific risks: surgical site infection, intra-abdominal abscess, bleeding, injury to bowel or bladder, ileus, adhesions, hernia and the rare need for further surgery including bowel resection. Empty the bladder before laparoscopy or a low incision, either by asking the patient to void or by catheterisation. Give the antibiotic dose within 60 minutes before incision. Mark the side and confirm the plan at the WHO surgical safety checklist.`
        },
        {
          title: 'Incisions for open appendicectomy',
          content: `| Incision | Description | Use |
|---|---|---|
| Gridiron (McBurney) | Oblique incision through McBurney's point, perpendicular to the spinoumbilical line | Classic approach; muscle-splitting |
| Lanz | Transverse skin crease incision centred on the midclavicular–midinguinal line, about 2 cm below the umbilicus level | Better cosmesis; same muscle split |
| Extension (Rutherford Morison) | Lateral and upward division of the internal oblique and transversus | Retrocaecal or high appendix, difficult access |
| Lower midline | Vertical midline incision | Generalised peritonitis, uncertain diagnosis, elderly with possible malignancy |

The muscle-splitting approach separates the external oblique aponeurosis, internal oblique and transversus abdominis in the direction of their fibres, preserving nerves and giving a strong closure. Take care not to injure the iliohypogastric and ilioinguinal nerves, injury to which may predispose to a later right inguinal hernia.`
        },
        {
          title: 'Steps of open appendicectomy',
          content: `1. Incise the skin and subcutaneous fat, and divide the external oblique aponeurosis in the line of its fibres.
2. Split the internal oblique and transversus abdominis with scissors and retractors in the line of their fibres.
3. Pick up the peritoneum between clips, check that no bowel is caught, and open it. Send pus for culture.
4. Identify the caecum by its taeniae and follow the anterior taenia to the base of the appendix. Deliver the appendix gently with a finger, freeing any adhesions; a retrocaecal appendix may need division of the lateral peritoneal attachments of the caecum.
5. Divide the mesoappendix between artery forceps and ligate it, securing the appendicular artery.
6. Crush the base of the appendix, ligate it with an absorbable ligature, and divide the appendix distal to the ligature. Many surgeons no longer bury the stump with a purse-string suture; burying offers no proven advantage in uncomplicated cases but may be used when the base is oedematous.
7. Inspect the base for haemostasis and security. If the base is gangrenous or perforated, close the caecal wall at healthy tissue or, rarely, perform a limited caecal resection.
8. If the appendix looks normal, look for another cause: inspect the terminal ileum for at least 60 cm (Meckel's diverticulum, Crohn's disease, typhoid perforation), the mesentery for nodes, and the ovaries and tubes in women.
9. Aspirate pus and irrigate locally; routine drains are not recommended in most cases.
10. Close the peritoneum and muscle layers, and the external oblique aponeurosis with absorbable sutures. In heavily contaminated wounds, consider leaving the skin open for delayed primary closure.`
        },
        {
          title: 'Laparoscopic appendicectomy',
          content: `A common three-port technique places a 10–12 mm umbilical camera port and two 5 mm working ports, one suprapubic and one in the left iliac fossa, so that the surgeon works towards the right iliac fossa from the left. After a full survey of the abdomen and pelvis, the appendix is grasped and lifted, the mesoappendix is divided with diathermy, an energy device or clips, and the base is secured with two pre-tied endoloops or a linear stapler. The appendix is removed in a retrieval bag or through the port to reduce wound contamination. Pus is aspirated; routine peritoneal irrigation in perforated appendicitis has not been shown to reduce abscess formation compared with suction alone.

Laparoscopy is safe in pregnancy, in the obese and in children, and is the approach recommended by most guidelines where expertise and equipment allow. Conversion to open surgery is a sound decision, not a failure, when anatomy is unclear or bleeding cannot be controlled.`
        },
        {
          title: 'The normal-looking appendix',
          content: `When exploration for suspected appendicitis reveals a macroscopically normal appendix and no other pathology, practice varies. Some guidelines suggest removing it, because a proportion show histological inflammation and removal avoids future diagnostic confusion; others suggest leaving it when another cause, such as pelvic inflammatory disease, has clearly been found, to avoid the small risks of appendicectomy. Whatever is decided, the whole abdomen must be inspected and the findings clearly documented, and the patient told what was found. In children with conditions that may later need a Mitrofanoff or Malone procedure, discuss with seniors before removing a normal appendix.`
        },
        {
          title: 'Unexpected findings and histology',
          content: `Every appendix removed must be sent for histological examination. A neuroendocrine tumour (carcinoid) is the commonest incidental tumour; most are small, at the tip, and cured by appendicectomy. Larger tumours, those at the base, and those with adverse features need multidisciplinary discussion and may require right hemicolectomy. A mucinous neoplasm or an appendix distended with mucus (mucocele) should be removed intact without rupture, because spillage can cause pseudomyxoma peritonei. A caecal mass in an older adult should be treated as a cancer, with oncological resection if the patient is fit and the team is experienced, or a limited procedure with planned later definitive surgery. Details are covered in the library article on appendiceal tumours.`
        }
      ]
    },
    {
      title: 'Complicated Appendicitis',
      content: `Complicated appendicitis is common in our practice because of late presentation. Its management is tailored to whether the infection has been contained (mass or abscess) or has spread (diffuse peritonitis).`,
      subsections: [
        {
          title: 'Appendix mass',
          content: `A patient with symptoms for several days and a tender right iliac fossa mass, without generalised peritonitis, usually has an inflammatory phlegmon in which omentum and bowel have walled off the appendix. Early surgery in this situation can be difficult and dangerous, with a risk of damaging oedematous bowel, causing a faecal fistula or needing an ileocaecal resection.

The traditional non-operative approach, the **Ochsner–Sherren regimen**, consists of:

1. Admission, intravenous fluids and analgesia.
2. Intravenous antibiotics covering Gram-negative organisms and anaerobes.
3. Careful observation with a chart of temperature and pulse, and the outline of the mass marked on the skin.
4. Gradual reintroduction of oral intake as pain and fever settle.
5. Imaging (ultrasound or CT) to exclude an abscess.

Criteria for abandoning non-operative treatment include rising pulse, persisting or rising fever, increasing pain or size of the mass, spreading peritonitis, or development of intestinal obstruction. In these cases drainage or surgery is needed. In experienced hands, early laparoscopic appendicectomy for a phlegmon is an alternative supported by some guidelines and may shorten stay, but it requires skill and should not be undertaken by an unsupervised junior.

In older patients, and especially those over about 40, a mass may conceal a caecal or appendiceal tumour, so colonoscopy and CT are advised after resolution.`
        },
        {
          title: 'Appendix abscess',
          content: `An abscess is suspected when the patient with a mass remains septic, or when imaging shows a collection. Management options include:

- Antibiotics alone for small abscesses (under about 3 cm), with close monitoring.
- Image-guided percutaneous drainage plus antibiotics for larger accessible collections, which avoids an operation in a hostile field.
- Surgical drainage, through a small extraperitoneal approach over the mass or laparoscopically, where radiological drainage is not available, which is often the case in our hospitals. The appendix is removed at the same time only if it is easily accessible.

Pelvic abscesses can sometimes be drained through the rectum or posterior vaginal fornix when they point there.`
        },
        {
          title: 'Interval appendicectomy',
          content: `After successful non-operative treatment of a mass or abscess, the risk of recurrent appendicitis is relatively low, and the WSES guidelines advise against routine interval appendicectomy in young adults (under about 40) and children. It is reasonable for patients with recurrent symptoms, and some surgeons still offer it in children.

The more important follow-up step in adults over about 40 is to exclude a neoplasm with colonoscopy and interval CT, because the rate of underlying tumour in this group is higher than once thought. A Finnish randomised trial of periappendicular abscess (the Peri-Appendicitis Acuta trial) was stopped early because of an unexpectedly high rate of appendiceal neoplasm in the interval appendicectomy specimens, mostly in older patients. For this reason some surgeons now offer interval appendicectomy to patients over about 40 after an abscess, and this is an area where practice is still evolving; whatever is chosen, the patient must not simply be discharged without investigation.`
        },
        {
          title: 'Diffuse peritonitis',
          content: `Generalised peritonitis from a perforated appendix is a surgical emergency with significant mortality in our setting, particularly in children, the elderly and those who present late.

1. Resuscitate with intravenous fluids, monitor urine output with a catheter, correct electrolytes, and give therapeutic broad-spectrum antibiotics immediately.
2. Operate as soon as the patient is resuscitated. A lower midline laparotomy gives the best access for thorough cleansing when pus is widespread or the diagnosis is uncertain; experienced laparoscopic surgeons may manage many cases laparoscopically.
3. Remove the appendix, ensure a secure stump, and remove all pus and debris from the paracolic gutters, pelvis, subphrenic and subhepatic spaces and between bowel loops. Large-volume warm saline lavage is widely practised at open laparotomy for generalised peritonitis, although trials (mostly in children and at laparoscopy) have not shown it to be better than thorough suction; what matters is removing all pus and debris.
4. Check the terminal ileum for typhoid perforation.
5. Close the fascia carefully; consider leaving the skin open in gross contamination.
6. Continue antibiotics for about four days after source control, longer if sepsis persists, and watch closely for residual collections.

Deteriorating patients with persisting sepsis need a search for residual abscess or a missed perforation, and a low threshold for relaparotomy.`
        }
      ]
    },
    {
      title: 'Postoperative Care and Complications',
      content: `After uncomplicated appendicectomy, most patients resume oral intake within hours, mobilise the same day and go home within one or two days. Postoperative antibiotics are not needed. After complicated appendicitis, recovery is slower and complications are more frequent; daily assessment of temperature, pulse, abdominal findings, bowel function and the wound is essential.

Complications can be grouped by time and by site.

| Complication | Timing | Key features | Management |
|---|---|---|---|
| Surgical site infection | 3–7 days | Pain, erythema, discharge from wound | Open and drain, dressings; antibiotics if cellulitis or systemic features |
| Intra-abdominal or pelvic abscess | 5–10 days | Swinging fever, ileus, pain; diarrhoea and mucus with pelvic abscess | Ultrasound or CT; percutaneous, transrectal or surgical drainage plus antibiotics |
| Paralytic ileus | First days | Distension, vomiting, absent flatus | Drip and suck; look for an underlying collection |
| Haemorrhage | First 24 hours | Shock, falling haemoglobin, distension | Resuscitate; return to theatre to secure appendicular artery |
| Faecal fistula | About the first week | Faeculent wound discharge | Exclude distal obstruction, Crohn's, tuberculosis or tumour; most close with nutrition and skin care |
| Adhesive small bowel obstruction | Weeks to years | Colicky pain, vomiting, distension | Conservative trial; surgery if strangulation or failure |
| Portal pylephlebitis and liver abscess | Days to weeks | High fever, rigors, jaundice, tender liver | Prolonged antibiotics, drainage of abscess, consider anticoagulation |
| Stump appendicitis | Months to years | Recurrent right iliac fossa pain after appendicectomy | Imaging; completion appendicectomy |
| Incisional or right inguinal hernia | Months to years | Swelling at or near the scar | Elective repair |`,
      subsections: [
        {
          title: 'Surgical site infection',
          content: `Surgical site infection is the commonest complication of appendicectomy and is much more frequent after perforation. Risk is reduced by preoperative antibiotics within the hour before incision, careful handling of tissues, protection of the wound edge, removal of the specimen in a bag at laparoscopy, avoiding unnecessary drains and, in heavily contaminated open wounds, delayed primary closure of skin. A wound that becomes painful and red with a swinging fever should be opened, the pus drained and the cavity dressed; antibiotics alone are not adequate treatment for a wound abscess.`
        },
        {
          title: 'Pelvic abscess',
          content: `Pelvic abscess classically presents in the second week with a swinging temperature, malaise, diarrhoea with mucus, tenesmus and urinary frequency. Rectal examination reveals a tender, boggy mass in the rectovesical or rectouterine pouch. Ultrasound or CT confirms it. Many pelvic abscesses discharge spontaneously into the rectum; others need transrectal or transvaginal drainage, or image-guided drainage, together with antibiotics. Diarrhoea after appendicectomy should prompt a rectal examination, not just an antidiarrhoeal.`
        },
        {
          title: 'Faecal fistula',
          content: `An enterocutaneous or caecocutaneous fistula after appendicectomy may follow a slipped ligature, a necrotic caecal base, injury to bowel, or unrecognised disease such as Crohn's disease, tuberculosis, actinomycosis or carcinoma. Management follows the general principles of fistula care: correct fluid and electrolyte losses, treat sepsis by draining collections, protect the skin with stoma appliances or barrier creams, provide nutrition (enteral where possible), and define the anatomy with imaging. Most low-output appendiceal fistulae close spontaneously when there is no distal obstruction, foreign body, epithelialisation, malignancy or ongoing infection. Persistent fistulae need surgical closure or resection once the patient is well.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `Appendicitis behaves differently at the extremes of age, in pregnancy and in the immunocompromised. These groups carry the highest rates of misdiagnosis and perforation and are favourite examination topics.`,
      subsections: [
        {
          title: 'Children',
          content: `Children under five have the highest perforation rates. They cannot describe migration of pain; vomiting, fever, irritability, refusal to walk or a limp may be the main features. Their short omentum fails to wall off infection, so diffuse peritonitis develops quickly.

- Examine the child on the parent's lap first, observe before touching, and use distraction. Ask the child to hop or jump; a child who hops happily is unlikely to have peritonitis.
- Use the Paediatric Appendicitis Score and ultrasound as the main tools, minimising CT.
- Fluid deficits are proportionally larger; calculate maintenance and replacement fluids by weight and monitor urine output.
- Laparoscopic appendicectomy is safe and preferred where available.
- Non-operative antibiotic treatment has been studied in children with uncomplicated appendicitis and appears feasible, but appendicolith predicts failure; most surgeons in our setting still operate.
- In a West African child with a right iliac fossa mass, think of Burkitt lymphoma and intussusception as well as appendix mass.`
        },
        {
          title: 'Pregnancy',
          content: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy. Diagnosis is difficult because nausea, vomiting, mild leucocytosis and abdominal discomfort are normal in pregnancy, and the uterus displaces and shields the appendix. Perforation markedly increases the risk of fetal loss and preterm labour, so the threshold for investigation and intervention must be low.

1. Involve the obstetric team early and assess fetal wellbeing.
2. Take a careful history of pain migration; right lower quadrant pain remains the commonest symptom in all trimesters, with higher pain later in pregnancy.
3. Use graded-compression ultrasound first; if non-diagnostic, MRI without gadolinium is the preferred second test. CT can be used when MRI is unavailable and the diagnosis is critical, because the risk of a missed perforation outweighs the small radiation dose.
4. Operate promptly when the diagnosis is made. Laparoscopic appendicectomy is safe in all trimesters in experienced hands, with left lateral tilt, open entry or entry away from the uterus, and lower insufflation pressures. Open surgery uses an incision over the point of maximal tenderness.
5. Antibiotic-first treatment is not recommended as routine in pregnancy, because evidence is limited and failure with perforation is dangerous to the fetus.
6. Give thromboprophylaxis and monitor for preterm labour postoperatively.`
        },
        {
          title: 'The elderly',
          content: `Elderly patients present later, with less pain, little fever and often a normal white count; confusion, falls or a reduced appetite may be the only clues. Perforation rates and mortality are much higher than in young adults, and comorbidity complicates recovery. Underlying caecal or appendiceal malignancy, diverticulitis and mesenteric ischaemia enter the differential.

- Have a low threshold for CT imaging.
- Optimise comorbidities quickly but do not delay source control.
- Consider a midline incision if the diagnosis is uncertain or malignancy is suspected.
- After non-operative treatment of a mass, colonoscopy is essential.
- Plan early mobilisation, thromboprophylaxis, delirium prevention and nutritional support.`
        },
        {
          title: 'Immunocompromised patients',
          content: `Patients with advanced HIV disease, on chemotherapy or steroids, or with diabetes may have blunted signs and present with advanced disease. In people living with HIV, the differential includes cytomegalovirus colitis, tuberculosis, lymphoma and Kaposi sarcoma involving the appendix; in neutropenic patients, neutropenic enterocolitis (typhlitis) is an important mimic and is usually treated non-operatively unless there is perforation. Imaging is especially valuable, and the antibiotic choice must account for prior exposure and resistance. Outcomes after appendicectomy in well-controlled HIV infection appear similar to those in HIV-negative patients, whereas advanced disease with a low CD4 count carries more complications.`
        },
        {
          title: 'Sickle cell disease',
          content: `In a patient with sickle cell disease, abdominal pain may be a vaso-occlusive crisis, gallstone disease, splenic sequestration or infarction, or appendicitis. Vaso-occlusive abdominal crises usually resemble the patient's previous crises, have generalised rather than localised tenderness, and respond to hydration and analgesia. Localised right iliac fossa peritonism, a rising CRP and an abnormal ultrasound favour appendicitis. If surgery is needed, involve haematology, maintain hydration, warmth and oxygenation, and consider preoperative transfusion according to haemoglobin level and planned surgery.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings and Prognosis',
      content: `Most appendicitis in Nigeria is treated in hospitals without round-the-clock CT, with limited theatre time, intermittent electricity and patients who pay for every test and drug. Good outcomes are still achievable if a few principles are followed consistently.`,
      subsections: [
        {
          title: 'Practical principles',
          content: `- **Rely on structured clinical assessment.** A documented history, examination and Alvarado or AIR score, repeated by the same clinician after a few hours, is the most powerful tool available at no cost.
- **Use ultrasound intelligently.** Ask the sonographer to state whether the appendix was seen; treat a non-visualised appendix as non-diagnostic.
- **Treat every woman of reproductive age as possibly pregnant** until a pregnancy test is negative.
- **Do not delay antibiotics** in a septic patient while waiting for theatre; give them as soon as complicated disease is suspected.
- **Prioritise theatre slots by severity.** Peritonitis and sepsis go first; uncomplicated appendicitis on antibiotics can safely wait for the next list, within about a day.
- **Keep antibiotic courses short and targeted.** Avoid automatic postoperative courses after uncomplicated appendicectomy; it saves money for families and limits resistance.
- **Prevent surgical site infection** with proper skin preparation, wound protection and delayed primary closure where contamination is gross.
- **Send every specimen for histology** even when cost is a concern, and arrange follow-up for unusual results.
- **Educate the community.** Late presentation after self-medication is a major driver of complicated disease; public education and better referral pathways from primary care save lives.`
        },
        {
          title: 'Audit and quality indicators',
          content: `Useful indicators for a surgical unit include the negative appendicectomy rate (reported separately for men, women and children), the perforation rate, time from admission to theatre, surgical site infection rate, rate of postoperative abscess, length of stay and mortality. Regular audit of these figures, with discussion of individual cases at mortality and morbidity meetings, is one of the best ways for residents to learn and for units to improve. Numbers should be interpreted in context: a very low negative appendicectomy rate achieved at the cost of a high perforation rate is not good practice.`
        },
        {
          title: 'Prognosis',
          content: `The mortality of uncomplicated appendicitis treated promptly is very low. It rises substantially with perforation, generalised peritonitis, extremes of age and comorbidity, and with delayed presentation, which is why outcomes in low-income settings remain worse than in high-income countries. Long-term consequences are uncommon but include adhesive obstruction and incisional hernia. The association of perforated appendicitis in girls with later tubal infertility has been debated; the evidence is inconsistent, but prompt treatment of perforated appendicitis in young women is a sensible precaution. Most patients recover completely and resume normal activity within two to four weeks after uncomplicated surgery.`
        }
      ]
    }
  ],

  keyPoints: [
    'Acute appendicitis is the commonest acute abdominal surgical emergency, with peak incidence in the second and third decades and the highest perforation rates at the extremes of age.',
    'In Nigerian practice, late presentation after self-medication means perforation, appendix mass and generalised peritonitis are common at presentation.',
    'The base of the appendix lies at the convergence of the three taeniae coli; the tip position, most often retrocaecal or pelvic, determines the clinical picture.',
    'Early visceral pain is periumbilical (T10); pain moves to the right iliac fossa when the parietal peritoneum becomes inflamed. Migration of pain is a highly discriminating feature.',
    'The appendicular artery is an end artery, so thrombosis leads quickly to gangrene and perforation.',
    'A pregnancy test is mandatory in every woman of reproductive age with abdominal pain, and gynaecological disease is the commonest cause of negative appendicectomy.',
    'Typhoid ileal perforation is an important mimic in West Africa; always inspect the terminal ileum when the appendix looks only secondarily inflamed.',
    'Scoring systems (Alvarado, AIR, Adult Appendicitis Score, Paediatric Appendicitis Score) stratify risk and are most reliable for ruling appendicitis out.',
    'Ultrasound is first-line in children, pregnancy and slim adults; a non-visualised appendix is non-diagnostic. CT is the most accurate test in adults; MRI is second-line in pregnancy.',
    'Opioid analgesia does not mask the diagnosis and should not be withheld.',
    'Uncomplicated appendicitis needs only a preoperative antibiotic dose; complicated disease needs therapeutic antibiotics for about four days after source control.',
    'Antibiotic-first treatment is a safe option for selected adults with imaging-confirmed uncomplicated appendicitis without an appendicolith, accepting a significant recurrence rate.',
    'An appendix mass is usually managed non-operatively; abscesses need drainage; patients over about 40 need colonoscopy and CT after resolution to exclude neoplasm.',
    'Every appendix removed must be sent for histology.'
  ],

  examTips: [
    'When asked to describe the pathophysiology, link each stage of the obstructive sequence to a symptom or sign; examiners reward the connection between visceral and somatic pain and the T10 dermatome.',
    'Know one scoring system completely, item by item with points and interpretation. The Alvarado (MANTRELS) score is the most commonly examined, but mention that the AIR score adds CRP and performs better for complicated disease.',
    'In a female patient vignette, your first investigation is a pregnancy test; in a febrile patient with a long prodrome and free gas, think typhoid perforation.',
    'For the appendix mass, describe the Ochsner–Sherren regimen and list the criteria for abandoning it; then mention colonoscopy in patients over 40.',
    'In the clinical examination, demonstrate Rovsing, psoas and obturator signs correctly and explain the anatomical basis of each.',
    'In operative questions, describe how to find the appendix (follow the taenia), how to control the appendicular artery and what to do if the appendix is normal (look at the terminal ileum, mesentery and pelvic organs).',
    'Be ready to discuss the antibiotic-first trials (APPAC, CODA) and the selection criteria, and to argue how they apply in a Nigerian hospital.'
  ],

  clinicalPearls: [
    'A patient who is genuinely hungry and asks for food rarely has appendicitis.',
    'Pain that comes before vomiting suggests a surgical cause; vomiting that comes before pain suggests gastroenteritis.',
    'A child who can hop on the right leg without pain is unlikely to have peritonitis.',
    'Diarrhoea after appendicectomy is a pelvic abscess until a rectal examination says otherwise.',
    'Microscopic haematuria or pyuria does not exclude appendicitis; an inflamed appendix lying on the ureter or bladder can cause both.',
    'A normal white cell count and normal CRP after more than 24 hours of symptoms make appendicitis unlikely, but in the first few hours both may be normal.',
    'Repeated examination by the same clinician is one of the most sensitive diagnostic tools available and costs nothing.',
    'If the appendix looks only mildly inflamed on its serosal surface at laparotomy for peritonitis, the source is probably elsewhere: run the ileum and look at the pelvis.'
  ],

  commonMistakes: [
    'Withholding analgesia "so as not to mask the signs"; evidence shows opioids do not reduce diagnostic accuracy.',
    'Forgetting the pregnancy test in a woman of reproductive age, leading to a missed ectopic pregnancy or inappropriate imaging.',
    'Reporting or interpreting an ultrasound that did not visualise the appendix as negative for appendicitis.',
    'Rushing to operate on an established appendix mass in a stable patient, risking bowel injury and fistula, or conversely persisting with conservative treatment despite worsening signs.',
    'Prescribing routine postoperative antibiotic courses after uncomplicated appendicectomy, adding cost and resistance without benefit.',
    'Removing a normal appendix and closing without inspecting the terminal ileum, mesentery and pelvic organs, so missing typhoid perforation, Meckel\'s diverticulitis or gynaecological disease.',
    'Failing to send the specimen for histology or to arrange colonoscopy for an older patient treated for a mass, missing an underlying tumour.',
    'Treating diarrhoea after appendicectomy with antidiarrhoeals without a rectal examination to exclude pelvic abscess.'
  ],

  references: [
    'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery. 2020;15:27.',
    'Bhangu A, Søreide K, Di Saverio S, Assarsson JH, Drake FT. Acute appendicitis: modern understanding of pathogenesis, diagnosis, and management. Lancet. 2015;386:1278–1287.',
    'Salminen P, Paajanen H, Rautio T, et al. Antibiotic therapy vs appendectomy for treatment of uncomplicated acute appendicitis: the APPAC randomized clinical trial. JAMA. 2015;313(23):2340–2348.',
    'Salminen P, Tuominen R, Paajanen H, et al. Five-year follow-up of antibiotic therapy for uncomplicated acute appendicitis in the APPAC randomized clinical trial. JAMA. 2018;320(12):1259–1265.',
    'CODA Collaborative. A randomized trial comparing antibiotics with appendectomy for appendicitis. New England Journal of Medicine. 2020;383:1907–1919.',
    'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Annals of Emergency Medicine. 1986;15(5):557–564.',
    'Andersson M, Andersson RE. The appendicitis inflammatory response score: a tool for the diagnosis of acute appendicitis that outperforms the Alvarado score. World Journal of Surgery. 2008;32:1843–1849.',
    'Samuel M. Pediatric appendicitis score. Journal of Pediatric Surgery. 2002;37(6):877–881.',
    'RIFT Study Group on behalf of the West Midlands Research Collaborative. Evaluation of appendicitis risk prediction models in adults with suspected appendicitis. British Journal of Surgery. 2020;107(1):73–86.',
    'Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. New England Journal of Medicine. 2015;372:1996–2005.',
    'GlobalSurg Collaborative. Mortality of emergency abdominal surgery in high-, middle- and low-income countries. British Journal of Surgery. 2016;103(8):971–988.',
    'Gorter RR, Eker HH, Gorter-Stam MAW, et al. Diagnosis and management of acute appendicitis. EAES consensus development conference 2015. Surgical Endoscopy. 2016;30:4668–4690.',
    'O\'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love\'s Short Practice of Surgery, 28th edition. Boca Raton: CRC Press; 2023 (chapter on the vermiform appendix).',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery, 21st edition. Philadelphia: Elsevier; 2022 (chapter on the appendix).',
    'Addiss DG, Shaffer N, Fowler BS, Tauxe RV. The epidemiology of appendicitis and appendectomy in the United States. American Journal of Epidemiology. 1990;132(5):910–925.',
    'Mällinen J, Rautio T, Grönroos J, et al. Risk of appendiceal neoplasm in periappendicular abscess in patients treated with interval appendectomy vs follow-up with magnetic resonance imaging: 1-year outcomes of the Peri-Appendicitis Acuta randomized clinical trial. JAMA Surgery. 2019;154(3):200–207.'
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 22-year-old man presents with 18 hours of abdominal pain that began around the umbilicus and is now constant in the right iliac fossa. He has vomited once and has no appetite. Which mechanism best explains the initial periumbilical location of his pain?',
      options: [
        'Irritation of the parietal peritoneum by inflammatory exudate',
        'Distension of the appendix stimulating visceral afferents entering the cord at T10',
        'Referred pain along the ilioinguinal nerve',
        'Spasm of the terminal ileum against the ileocaecal valve',
        'Inflammation of the mesenteric lymph nodes at the root of the mesentery'
      ],
      correctAnswer: 1,
      explanation: 'Early appendicitis distends the obstructed appendix, stimulating visceral stretch afferents that travel with sympathetic fibres to the T10 segment, so pain is felt vaguely in the periumbilical T10 dermatome. Parietal peritoneal irritation explains the later, localised right iliac fossa pain, not the initial central pain. The ilioinguinal nerve supplies the groin and is not involved. Ileal spasm and mesenteric adenitis are not the mechanism of early appendiceal pain, although adenitis is a differential diagnosis in children.'
    },
    {
      id: 'q2',
      question: 'A 26-year-old woman presents with lower abdominal pain for one day, worse on the right. Her last menstrual period was six weeks ago. She is pale with a pulse of 112/min and blood pressure 96/60 mmHg. The right iliac fossa is tender with guarding. What is the most important next investigation?',
      options: [
        'Contrast-enhanced CT of the abdomen and pelvis',
        'Full blood count and C-reactive protein',
        'Erect chest radiograph',
        'Urine or serum pregnancy test',
        'Calculation of the Alvarado score'
      ],
      correctAnswer: 3,
      explanation: 'A woman of reproductive age with amenorrhoea, lower abdominal pain and signs of hypovolaemia has a ruptured ectopic pregnancy until proven otherwise, and a pregnancy test is the essential first investigation, followed by ultrasound and urgent gynaecological review. CT is inappropriate before pregnancy is excluded and would delay care in an unstable patient. Blood counts and CRP will not distinguish the diagnoses. A chest radiograph and the Alvarado score do not address the most dangerous possibility.'
    },
    {
      id: 'q3',
      question: 'A 19-year-old student has right iliac fossa pain. With the patient lying on his left side, passive extension of the right hip produces pain in the right iliac fossa, and anterior abdominal tenderness is mild. Where is his appendix most likely to lie?',
      options: [
        'Retrocaecal, in contact with the psoas muscle',
        'Pelvic, in contact with obturator internus',
        'Pre-ileal, in front of the terminal ileum',
        'Subcaecal, below the caecum',
        'Left-sided, because of malrotation'
      ],
      correctAnswer: 0,
      explanation: 'Pain on passive extension of the right hip is the psoas sign, which indicates an inflamed appendix lying on the psoas muscle, typically in the retrocaecal position. Retrocaecal appendicitis also produces less anterior tenderness because the caecum shields it. A pelvic appendix produces a positive obturator sign and tenderness on rectal examination. Pre-ileal and subcaecal positions produce classic anterior signs. Malrotation causing left-sided appendicitis is rare and would not produce this pattern.'
    },
    {
      id: 'q4',
      question: 'A 24-year-old man has right iliac fossa pain for 20 hours with migration from the umbilicus, anorexia, nausea, right iliac fossa tenderness and rebound, temperature 37.8 °C, white cell count 13 × 10⁹/L and neutrophilia. What is his Alvarado score?',
      options: [
        '6',
        '7',
        '8',
        '9',
        '10'
      ],
      correctAnswer: 4,
      explanation: 'He scores every Alvarado item: migration 1, anorexia 1, nausea or vomiting 1, right iliac fossa tenderness 2, rebound 1, elevated temperature 1, leucocytosis 2 and shift to the left 1, giving the maximum of 10. A score of 9 would result if one single-point item were absent, and 8 if a two-point item were missing. A score of 7 or more makes appendicitis probable, so this young man can proceed to appendicectomy after senior review without routine CT.'
    },
    {
      id: 'q5',
      question: 'A 30-year-old woman has right iliac fossa pain for 12 hours and a negative pregnancy test. Ultrasound reports: "Appendix not visualised. No free fluid. Normal ovaries." Her AIR score is 6. What is the most appropriate next step?',
      options: [
        'Discharge her, as ultrasound has excluded appendicitis',
        'Proceed directly to open appendicectomy',
        'Admit for observation with repeated examination and further imaging if available',
        'Start a ten-day course of oral antibiotics at home',
        'Perform a diagnostic laparotomy through a midline incision'
      ],
      correctAnswer: 2,
      explanation: 'An AIR score of 5–8 is indeterminate, and an ultrasound that does not see the appendix is non-diagnostic rather than negative. She needs admission, repeated examination by the same clinician, repeat scoring and further imaging such as CT or repeat ultrasound. Discharge falsely treats a non-diagnostic scan as negative. Immediate appendicectomy risks a negative operation, especially in a woman. Home antibiotics without a diagnosis is unsafe, and a midline laparotomy is excessive for an indeterminate presentation.'
    },
    {
      id: 'q6',
      question: 'A 28-year-old man is admitted at 23:00 with clinically certain uncomplicated appendicitis. He is stable and has received a preoperative antibiotic dose and analgesia. The next scheduled emergency list begins at 08:00. What is the most appropriate plan?',
      options: [
        'Keep him on antibiotics and perform appendicectomy on the morning list',
        'Wake the theatre team and operate immediately regardless of the circumstances',
        'Discharge him on oral antibiotics and review in a week',
        'Defer surgery for six weeks and perform an interval appendicectomy',
        'Request CT before any decision because surgery cannot proceed without it'
      ],
      correctAnswer: 0,
      explanation: 'For uncomplicated appendicitis in a stable adult who has started antibiotics, a short in-hospital delay of up to about 24 hours does not appear to increase perforation or complications, so surgery on the next morning list is appropriate and often safer than operating with tired staff overnight. Immediate surgery is not mandatory here. Discharge on antibiotics without imaging confirmation is not the standard antibiotic-first pathway. Interval appendicectomy is for resolved masses. CT is not required in a young man with a clear clinical diagnosis.'
    },
    {
      id: 'q7',
      question: 'A 34-year-old woman with CT-confirmed uncomplicated appendicitis wishes to avoid surgery. Which CT finding most strongly argues against antibiotic-first treatment?',
      options: [
        'Appendiceal diameter of 9 mm',
        'Periappendiceal fat stranding',
        'An appendicolith in the appendiceal lumen',
        'Mild wall enhancement',
        'Enlarged ileocolic lymph nodes under 1 cm'
      ],
      correctAnswer: 2,
      explanation: 'An appendicolith is associated with a higher rate of failure of antibiotic treatment, more complications and more appendicectomy; APPAC excluded such patients and CODA found worse results in them. Guidelines therefore reserve antibiotic-first treatment for uncomplicated appendicitis without an appendicolith. A diameter above 6 mm, fat stranding and wall enhancement are features that define appendicitis rather than complicated disease. Small reactive ileocolic nodes are common and do not predict failure.'
    },
    {
      id: 'q8',
      question: 'A 25-year-old man had an open appendicectomy for gangrenous appendicitis eight days ago. He now has a swinging fever, diarrhoea with mucus and urinary frequency. The wound looks healthy. What is the most useful next step in examination?',
      options: [
        'Auscultation of the chest for basal crepitations',
        'Examination of the calves for deep vein thrombosis',
        'Palpation of the liver edge for tenderness',
        'Examination of the scrotum for epididymo-orchitis',
        'Digital rectal examination for a tender anterior mass'
      ],
      correctAnswer: 4,
      explanation: 'Swinging fever with diarrhoea, mucus and urinary frequency in the second week after appendicectomy for complicated disease is the classic picture of a pelvic abscess. Rectal examination may reveal a tender, boggy mass anterior to the rectum, and ultrasound or CT confirms it. Chest infection and deep vein thrombosis cause fever but not mucus diarrhoea or urinary symptoms. Liver abscess from pylephlebitis causes rigors and right upper quadrant tenderness. Epididymo-orchitis would not explain the bowel symptoms.'
    },
    {
      id: 'q9',
      question: 'A 40-year-old man presents with five days of right iliac fossa pain. He is febrile at 38.0 °C, pulse 96/min, and has a tender, ill-defined right iliac fossa mass without generalised peritonism. Ultrasound shows an inflammatory mass with no drainable collection. What is the most appropriate initial management?',
      options: [
        'Immediate open appendicectomy through a gridiron incision',
        'Intravenous antibiotics, fluids, analgesia and close observation',
        'Urgent right hemicolectomy',
        'Discharge with oral antibiotics and review in two weeks',
        'Percutaneous drainage of the mass'
      ],
      correctAnswer: 1,
      explanation: 'A stable patient with an appendix mass and no abscess is best treated non-operatively with the Ochsner–Sherren regimen: intravenous antibiotics, fluids, analgesia and careful observation, abandoning it if signs worsen. Early open surgery in an inflamed phlegmon risks bowel injury, fistula and unnecessary resection. Right hemicolectomy is not indicated without evidence of malignancy. Discharge is unsafe in a febrile patient. Percutaneous drainage is only for an abscess, which ultrasound has not shown.'
    },
    {
      id: 'q10',
      question: 'A 52-year-old woman settles after non-operative treatment of an appendix mass. At follow-up six weeks later she is well. What is the most appropriate next step?',
      options: [
        'Interval appendicectomy without prior colonoscopy or imaging',
        'No further investigation or follow-up',
        'Barium meal and follow-through',
        'Colonoscopy and CT to exclude an underlying neoplasm',
        'Long-term prophylactic oral antibiotics'
      ],
      correctAnswer: 3,
      explanation: 'In patients over about 40 who are treated non-operatively for an appendix mass or abscess, the rate of underlying caecal or appendiceal neoplasm is higher than once believed, so colonoscopy and CT are recommended after resolution. Interval appendicectomy is optional and debated in this age group, but operating without first examining the colon could miss a caecal cancer needing a different operation. Doing nothing risks missing a tumour. A barium meal examines the stomach and small bowel, not the caecum well. Prophylactic antibiotics have no role.'
    },
    {
      id: 'q11',
      question: 'A 21-year-old man in a rural district presents with two weeks of fever, headache and malaise, followed by sudden severe abdominal pain. He has generalised peritonitis, and an erect chest radiograph shows free subdiaphragmatic gas. What is the most likely diagnosis?',
      options: [
        'Perforated acute appendicitis',
        'Perforated duodenal ulcer',
        'Typhoid ileal perforation',
        'Ruptured liver abscess',
        'Perforated sigmoid diverticulitis'
      ],
      correctAnswer: 2,
      explanation: 'A prodrome of one to three weeks of fever and malaise followed by sudden peritonitis with free gas in a young adult in West Africa strongly suggests typhoid ileal perforation. Free gas is uncommon in perforated appendicitis, which usually has a short history. Perforated duodenal ulcer gives free gas but lacks the febrile prodrome and usually has a dyspeptic history. A ruptured liver abscess does not cause free gas. Diverticulitis is uncommon in this age group.'
    },
    {
      id: 'q12',
      question: 'During laparoscopy for suspected appendicitis in a 23-year-old man, the appendix looks normal. Which step should be taken next before deciding what to do with the appendix?',
      options: [
        'Inspect the terminal ileum, mesentery and pelvis for another cause',
        'Close immediately and start intravenous antibiotics',
        'Convert to laparotomy to examine the whole bowel',
        'Perform a right hemicolectomy to be safe',
        'Biopsy the caecal wall and close'
      ],
      correctAnswer: 0,
      explanation: 'When the appendix looks normal, the surgeon must look for another cause: at least the terminal ileum (Meckel diverticulum, Crohn disease, typhoid perforation), the mesentery for nodes, and the pelvic organs, then decide whether to remove the appendix and document the findings. Closing without inspection misses treatable pathology. Laparoscopy allows this survey without conversion. Right hemicolectomy and caecal biopsy are inappropriate with no visible abnormality.'
    },
    {
      id: 'q13',
      question: 'A 6-year-old boy has 36 hours of abdominal pain, vomiting and fever of 38.7 °C. He is irritable and lies still, with generalised abdominal tenderness and guarding. Which feature best explains why perforation and diffuse peritonitis are particularly common at this age?',
      options: [
        'The appendix is funnel-shaped with a wide lumen',
        'Lymphoid follicles are absent in childhood',
        'The appendicular artery is duplicated in children',
        'A retrocaecal appendix is much more common in children than in adults',
        'The greater omentum is short and poorly developed, so containment is poor'
      ],
      correctAnswer: 4,
      explanation: 'In young children the greater omentum is short and thin and fails to wall off an inflamed or perforated appendix, so infection spreads into a diffuse peritonitis; children also give poor histories, delaying diagnosis. The funnel-shaped appendix with a wide lumen is a feature of infants that makes appendicitis rare, not more severe. Lymphoid follicles are abundant, not absent, in childhood. Arterial duplication is not age related, and the distribution of appendiceal positions does not change in a way that explains early perforation.'
    },
    {
      id: 'q14',
      question: 'A 27-year-old woman at 24 weeks of gestation has right-sided abdominal pain, nausea, tenderness and guarding. Graded-compression ultrasound fails to visualise the appendix. MRI is available. What is the best next step?',
      options: [
        'Repeat the ultrasound in one week',
        'Start antibiotics alone and avoid surgery until after delivery',
        'Contrast-enhanced CT as the preferred second test',
        'Non-contrast MRI of the abdomen and pelvis',
        'Induction of labour followed by appendicectomy'
      ],
      correctAnswer: 3,
      explanation: 'In pregnancy, ultrasound is first-line and, if non-diagnostic, MRI without gadolinium is the preferred second test because it has high accuracy without ionising radiation. Waiting a week risks perforation, which markedly increases fetal loss. Antibiotic-first treatment is not routine in pregnancy because failure with perforation is dangerous. CT is acceptable when MRI is unavailable, but here MRI is available. Inducing labour at 24 weeks is not indicated for appendicitis.'
    },
    {
      id: 'q15',
      question: 'A 31-year-old man has an uncomplicated laparoscopic appendicectomy for a non-perforated, non-gangrenous appendix. He received one dose of cefuroxime and metronidazole at induction. What postoperative antibiotic treatment is appropriate?',
      options: [
        'Five days of intravenous ceftriaxone and metronidazole',
        'No further antibiotics',
        'Seven days of oral amoxicillin–clavulanate',
        'Intravenous antibiotics until the white cell count normalises',
        'A single dose of oral ciprofloxacin at discharge'
      ],
      correctAnswer: 1,
      explanation: 'In uncomplicated appendicitis the preoperative prophylactic dose is sufficient and removal of the inflamed appendix is the source control, so postoperative antibiotics give no benefit and add cost, adverse effects and resistance. Five- or seven-day courses are only appropriate for complicated disease, and even then about four days after source control is usually adequate. Continuing until the white count normalises is not evidence-based. A single oral discharge dose has no rationale.'
    },
    {
      id: 'q16',
      question: 'A 38-year-old woman had laparoscopic appendicectomy for perforated appendicitis with localised pus, which was fully aspirated. She is now afebrile and eating. For how long should her therapeutic antibiotics usually continue after source control?',
      options: [
        'A single postoperative dose only',
        'Until the drain output stops',
        'Two weeks of oral therapy',
        'Six weeks, as for osteomyelitis',
        'About four days'
      ],
      correctAnswer: 4,
      explanation: 'The STOP-IT trial showed that, after adequate source control of complicated intra-abdominal infection, a fixed course of about four days produced outcomes similar to longer courses, and guidelines adopt this duration for most adults. A single dose is insufficient for perforated disease. Drains are not routinely used and drain output is not a guide to antibiotic duration. Two-week and six-week courses expose patients to unnecessary cost and resistance without benefit.'
    },
    {
      id: 'q17',
      question: 'A house officer refuses to give morphine to a 20-year-old man with suspected appendicitis "until the registrar has examined him". What does the evidence show about opioid analgesia in this setting?',
      options: [
        'It does not significantly reduce diagnostic accuracy and should be given',
        'It masks peritoneal signs and leads to more perforations',
        'It should be avoided until imaging is complete',
        'It is safe only in children, not adults',
        'It should be replaced by intramuscular diclofenac in all cases'
      ],
      correctAnswer: 0,
      explanation: 'Randomised trials and systematic reviews show that titrated opioid analgesia in acute abdominal pain does not significantly reduce diagnostic accuracy or delay treatment, while withholding analgesia causes needless suffering. The claim that opioids mask signs and cause perforations is not supported. There is no requirement to wait for imaging or senior review. Evidence applies to adults and children alike. NSAIDs may be used, but there is no reason to substitute them for opioids in every case.'
    },
    {
      id: 'q18',
      question: 'A 9-year-old girl presents with right iliac fossa pain after a week of sore throat and cough. Her temperature is 38.9 °C, tenderness shifts when she changes position, and there are enlarged cervical nodes. Ultrasound shows a normal 4 mm compressible appendix and several enlarged mesenteric nodes. What is the most likely diagnosis?',
      options: [
        'Acute retrocaecal appendicitis',
        'Meckel diverticulitis',
        'Mesenteric adenitis',
        'Intussusception',
        'Abdominal Burkitt lymphoma'
      ],
      correctAnswer: 2,
      explanation: 'Mesenteric adenitis typically follows an upper respiratory infection, produces higher fever and shifting, diffuse tenderness, often with cervical lymphadenopathy, and ultrasound shows enlarged mesenteric nodes with a normal appendix. A visualised compressible appendix under 6 mm argues against appendicitis. Meckel diverticulitis and intussusception would not produce this clear post-viral picture, and intussusception typically affects infants with colicky pain and red currant jelly stool. Burkitt lymphoma typically produces a rapidly growing abdominal mass, not a normal appendix with reactive nodes after a viral illness.'
    },
    {
      id: 'q19',
      question: 'During open appendicectomy through a gridiron incision, the junior surgeon cannot find the appendix in the wound. What is the most reliable way to locate its base?',
      options: [
        'Follow the terminal ileum proximally from the ileocaecal valve',
        'Follow the anterior taenia coli of the caecum to the point where the taeniae converge',
        'Look for the appendicular artery in the root of the small bowel mesentery',
        'Palpate along the right ureter at the pelvic brim',
        'Locate the right ovary and follow the infundibulopelvic ligament'
      ],
      correctAnswer: 1,
      explanation: 'The base of the appendix lies at the convergence of the three taeniae coli on the caecum, so following the anterior taenia down the caecum reliably leads to it, whatever the tip position. Following the ileum proximally leads away from the caecum. The appendicular artery runs in the mesoappendix, not the small bowel mesentery root. The ureter and the ovarian ligaments are not landmarks for the appendix and searching there risks injury.'
    },
    {
      id: 'q20',
      question: 'A 45-year-old man has persistent faeculent discharge from his wound ten days after appendicectomy for a gangrenous appendix with a necrotic base. He is afebrile, eating, and the output is about 150 mL per day. Which factor would most strongly suggest this fistula will NOT close spontaneously?',
      options: [
        'Output of about 150 mL per day',
        'Onset in the second postoperative week',
        'Absence of fever',
        'Distal obstruction or an underlying caecal tumour',
        'Fistula arising from the caecum rather than the ileum'
      ],
      correctAnswer: 3,
      explanation: 'Fistulae fail to close when there is distal obstruction, a foreign body, epithelialisation of the tract, malignancy, ongoing infection or specific disease such as Crohn disease or tuberculosis. Low-output caecal fistulae such as this commonly close with nutrition, skin protection and control of sepsis. Moderate output, timing in the second week and absence of fever do not predict failure; indeed the absence of sepsis is favourable. A colonic origin generally has a better closure rate than proximal small bowel.'
    },
    {
      id: 'q21',
      question: 'A 68-year-old man presents with three days of vague lower abdominal discomfort, mild confusion and a temperature of 37.4 °C. White cell count is 9.2 × 10⁹/L. There is tenderness in the right iliac fossa. What is the most appropriate next step?',
      options: [
        'CT of the abdomen and pelvis',
        'Reassure and discharge, as the normal white count excludes appendicitis',
        'Proceed directly to gridiron appendicectomy without imaging',
        'Barium enema',
        'Calculate the Paediatric Appendicitis Score'
      ],
      correctAnswer: 0,
      explanation: 'Elderly patients present atypically with little fever and often a normal white count, and have high rates of perforation and underlying malignancy; CT is the most accurate test and also identifies diverticulitis, tumours and other alternatives. A normal white count does not exclude appendicitis. Direct gridiron appendicectomy without imaging is inadvisable when malignancy is possible and the diagnosis uncertain. Barium enema is outdated and potentially harmful in suspected perforation. The Paediatric score is for children.'
    },
    {
      id: 'q22',
      question: 'Histology of an appendix removed for acute appendicitis in a 25-year-old woman shows a 6 mm well-differentiated neuroendocrine tumour at the tip with clear margins and no adverse features. What is the most appropriate management?',
      options: [
        'Right hemicolectomy',
        'Six cycles of adjuvant chemotherapy',
        'Somatostatin analogue therapy for life',
        'Completion caecectomy',
        'No further surgery; appendicectomy is sufficient, with documentation and appropriate follow-up'
      ],
      correctAnswer: 4,
      explanation: 'Small appendiceal neuroendocrine tumours under 1 cm at the tip with clear margins and no adverse features are cured by appendicectomy alone. Right hemicolectomy is reserved for larger tumours, generally over 2 cm, those at the base, or those with adverse histological features, after multidisciplinary discussion. Chemotherapy and somatostatin analogues are used for advanced or metastatic disease. Completion caecectomy is unnecessary with clear margins. The finding should be explained to the patient and recorded.'
    },
    {
      id: 'q23',
      question: 'A 35-year-old man with an appendix mass managed on the Ochsner–Sherren regimen is reviewed on the third day. His pulse has risen from 90 to 118/min, the temperature is 39.2 °C, the mass is larger and more tender, and ultrasound shows a 6 cm collection. What is the most appropriate management?',
      options: [
        'Continue the same antibiotics and review in 48 hours',
        'Change to oral antibiotics and discharge',
        'Drain the abscess, percutaneously if available or surgically, and continue antibiotics',
        'Perform right hemicolectomy',
        'Arrange interval appendicectomy in six weeks'
      ],
      correctAnswer: 2,
      explanation: 'Rising pulse and fever with an enlarging tender mass are criteria for abandoning conservative treatment, and a 6 cm collection is an abscess that needs drainage, percutaneously under imaging guidance where available or surgically through a limited approach, with continued antibiotics. Continuing the same regimen or discharging the patient ignores clear deterioration. Right hemicolectomy is not indicated without malignancy. Interval appendicectomy is for patients whose mass has resolved, not for an active abscess.'
    },
    {
      id: 'q24',
      question: 'A 29-year-old woman with sickle cell anaemia (HbSS) presents with abdominal pain. Which finding most favours acute appendicitis over a vaso-occlusive abdominal crisis?',
      options: [
        'Pain similar in character to her previous crises',
        'Localised right iliac fossa guarding with a rising CRP and an abnormal appendix on ultrasound',
        'Haemoglobin of 7.5 g/dL',
        'Mild jaundice with raised unconjugated bilirubin',
        'Generalised abdominal tenderness that improves with hydration and analgesia'
      ],
      correctAnswer: 1,
      explanation: 'Localised right iliac fossa peritonism with a rising inflammatory response and an abnormal appendix on ultrasound points to appendicitis. Vaso-occlusive crises usually resemble the patient\'s previous crises, produce more generalised tenderness and respond to hydration and analgesia. A haemoglobin of 7.5 g/dL and unconjugated hyperbilirubinaemia are common baseline features of HbSS from chronic haemolysis and do not help distinguish the two conditions.'
    },
    {
      id: 'q25',
      question: 'A 23-year-old man underwent appendicectomy for a perforated appendix with pus in the right iliac fossa. On the fifth day he has a painful, red, swollen wound with purulent discharge and a temperature of 38.3 °C. Abdominal examination is otherwise unremarkable. What is the best management?',
      options: [
        'Change to a broader intravenous antibiotic and leave the wound closed',
        'Immediate laparotomy',
        'Apply a topical antibiotic ointment only',
        'Open the wound to drain the pus, dress the cavity and send a swab',
        'Return to theatre for re-suturing of the skin'
      ],
      correctAnswer: 3,
      explanation: 'A superficial surgical site infection with pus is treated by opening the wound, draining the pus, sending a swab and dressing the cavity; systemic antibiotics are added only for spreading cellulitis or systemic sepsis. Antibiotics with the wound left closed do not treat a collection. Laparotomy is not indicated when the abdomen is otherwise unremarkable, although an intra-abdominal abscess must be considered if fever persists. Topical ointment alone is inadequate, and re-suturing an infected wound is wrong.'
    }
  ]
};

export default article;
