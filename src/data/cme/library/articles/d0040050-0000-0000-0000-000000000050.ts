import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Acute Appendicitis: Diagnosis, Risk Stratification and Surgical Management`,

  overview: `Acute appendicitis is the commonest acute surgical condition of the abdomen in most parts of the world, and appendicectomy is one of the first emergency operations that a surgical trainee learns to perform independently. Every house officer on a surgical firm at the University of Nigeria Teaching Hospital will clerk patients with right iliac fossa pain on almost every call, and the decisions made in the first few hours (whether the pain is appendicitis, whether imaging is needed, whether to operate now or observe, and which operation to do) determine whether the patient goes home in two days or spends three weeks fighting a pelvic abscess.

Despite its familiarity, appendicitis remains a diagnostic challenge. The classical story of central abdominal pain that moves to the right iliac fossa, with anorexia and low-grade fever, is present in only about half of patients. The diagnosis is hardest exactly where errors are most dangerous: in small children, in the elderly, in pregnant women and in women of reproductive age, in whom gynaecological conditions mimic it closely. In our own setting, typhoid ileal perforation, pelvic inflammatory disease, ectopic pregnancy, amoebiasis, ileocaecal tuberculosis and sickle cell crisis join the classical list of differential diagnoses.

The management of appendicitis has also changed considerably over the last two decades. Clinical scoring systems such as the Alvarado score, the Appendicitis Inflammatory Response (AIR) score, the Adult Appendicitis Score and the Paediatric Appendicitis Score allow structured risk stratification. Ultrasound performed by radiologists or surgeons, low-dose computed tomography (CT) and magnetic resonance imaging (MRI) have reduced negative appendicectomy rates where they are available. Laparoscopic appendicectomy has become the standard in well-resourced centres, while open appendicectomy remains a safe and entirely acceptable operation and is still the most frequently performed approach in many Nigerian hospitals. Randomised trials (APPAC in Finland and CODA in the United States) have shown that many patients with uncomplicated appendicitis can be treated with antibiotics alone, although a proportion will later need surgery. The traditional view that appendicitis is a progressive disease that must always end in perforation unless operated upon is now regarded as an oversimplification: there are probably at least two clinical courses, one that resolves and one that progresses.

This lecture covers the definition, epidemiology, surgical anatomy and pathophysiology of acute appendicitis, its clinical features and signs, the scoring systems and investigations with their interpretation, and a step-by-step approach to management of uncomplicated and complicated disease. It describes the principles and steps of open and laparoscopic appendicectomy, the management of the appendix mass and abscess, postoperative complications, special groups (children, the elderly, pregnancy and the immunocompromised), incidental appendiceal tumours, and the realities of practice in resource-limited settings. The core is pitched at the final MBBS examination; the subsections on grading systems, trial evidence, operative judgement and controversies are aimed at residents preparing for the Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Describe the surgical anatomy of the appendix, including its blood supply and the common positions, and explain how anatomy shapes the clinical presentation`,
    `Explain the pathophysiology of acute appendicitis, from luminal obstruction to gangrene and perforation, and relate it to the evolution of visceral and somatic pain`,
    `Elicit and interpret the symptoms and signs of acute appendicitis, including atypical presentations in children, the elderly, pregnant women and retrocaecal or pelvic appendicitis`,
    `Apply the Alvarado, AIR, Adult Appendicitis and Paediatric Appendicitis scores to stratify risk and choose between discharge, observation, imaging and surgery`,
    `Interpret laboratory tests, ultrasound, CT and MRI findings in suspected appendicitis, and select the right imaging for children, adults and pregnant women`,
    `Construct a differential diagnosis of right iliac fossa pain appropriate to West African practice, including typhoid perforation, gynaecological causes and ileocaecal tuberculosis`,
    `Plan the management of uncomplicated appendicitis, including the place of non-operative antibiotic treatment and the timing of surgery`,
    `Describe the steps of open and laparoscopic appendicectomy and the intraoperative decisions when the appendix is normal, gangrenous at the base, or associated with a mass`,
    `Manage complicated appendicitis: generalised peritonitis, appendiceal abscess and appendix mass, including antibiotic duration and the debate on interval appendicectomy`,
    `Recognise and treat postoperative complications such as surgical site infection, intra-abdominal abscess, faecal fistula and stump appendicitis, and adapt care to resource-limited settings`,
  ],

  sections: [
    {
      title: `Definition, History and Epidemiology`,
      content: `**Acute appendicitis** is acute inflammation of the vermiform appendix, usually initiated by obstruction of its lumen and complicated by bacterial invasion of the wall. It ranges from mucosal and submucosal inflammation (catarrhal or early appendicitis) through suppurative (phlegmonous) appendicitis to gangrene and perforation.

The term "appendicitis" was introduced by Reginald Fitz of Boston in his 1886 paper, which showed that the condition then called "perityphlitis" or "typhlitis" (inflammation around the caecum) actually began in the appendix, and he recommended early surgical removal. Charles McBurney described the point of maximal tenderness and later the muscle-splitting incision that bear his name, and the Lanz transverse skin crease incision followed. Kurt Semm, a gynaecologist in Kiel, performed the first laparoscopic appendicectomy in 1980 and published it in 1983, initially to considerable scepticism. More recently, a century of practice built on the dictum "when in doubt, take it out" has been tempered by randomised trials of antibiotic treatment and by the recognition that the negative appendicectomy carries its own morbidity.`,
      subsections: [
        {
          title: `Key Definitions Used in This Lecture`,
          content: `- **Uncomplicated (simple) appendicitis**: an inflamed appendix without gangrene, perforation, abscess or phlegmon.
- **Complicated appendicitis**: appendicitis with gangrene, perforation, periappendiceal abscess, phlegmon (mass) or generalised peritonitis.
- **Appendix mass (phlegmon)**: an inflammatory mass formed by the inflamed appendix wrapped in omentum, caecum and loops of ileum, usually palpable after three to five days of symptoms.
- **Appendiceal abscess**: a collection of pus around the appendix, usually after a contained perforation.
- **Negative appendicectomy**: removal of an appendix that is histologically normal.
- **Interval appendicectomy**: elective appendicectomy performed weeks after successful non-operative treatment of an appendix mass or abscess.
- **Stump appendicitis**: inflammation of a residual appendiceal stump left after previous appendicectomy.`,
        },
        {
          title: `Global Epidemiology`,
          content: `Appendicitis occurs at all ages but is uncommon below the age of two years; incidence rises through childhood, peaks in the second and third decades, and declines thereafter. The lifetime risk in Western populations has traditionally been quoted as about 7–8%, slightly higher in males than in females, although females have a higher lifetime risk of appendicectomy because of diagnostic uncertainty. Population-based studies show that incidence in many high-income countries rose sharply in the early twentieth century, then fell and has stabilised, while incidence in newly industrialised countries of Asia, South America and the Middle East has been rising.

The perforation rate is highest at the extremes of age. In children under five years and in adults over about sixty, more than half of patients may have a perforated appendix at operation, because the history is unreliable, the signs are subtle and presentation is delayed.`,
        },
        {
          title: `Appendicitis in Nigeria and West Africa`,
          content: `Appendicitis was once considered rare in rural Africa. Denis Burkitt and others attributed this to a high-fibre diet, short intestinal transit time and soft stools, which reduce the formation of faecoliths. This dietary hypothesis remains plausible but has never been proven. Whatever the cause, appendicitis is now one of the commonest indications for emergency abdominal surgery in Nigerian teaching hospitals, especially in urban centres, and single-centre Nigerian series consistently report it among the leading causes of the acute abdomen alongside intestinal obstruction, typhoid perforation and trauma.

The pattern of disease in our setting differs from that in high-income countries in ways that matter more than the raw incidence:

- **Late presentation** is common. Patients often first consult a patent medicine vendor, take analgesics and antibiotics bought without prescription, or see traditional healers, and reach hospital after several days with an appendix mass, an abscess or generalised peritonitis.
- **Partial antibiotic treatment** masks signs and produces a smouldering illness that is easily mistaken for something else.
- **Perforation rates at presentation** are reported to be higher than in high-income settings, with a correspondingly higher rate of wound infection, intra-abdominal abscess and prolonged hospital stay.
- **Competing diagnoses** that are rare elsewhere (typhoid ileal perforation, amoebic typhlitis, ileocaecal tuberculosis, schistosomal and helminthic appendicitis) are part of daily practice.
- **Access** to CT and to laparoscopy is limited and often paid for out of pocket, so clinical diagnosis, scoring systems and ultrasound carry more weight.

Local figures vary widely between hospitals and studies, so residents should know the general pattern rather than quote single percentages.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Appendix`,
      content: `The vermiform appendix is a blind-ending tube arising from the posteromedial wall of the caecum about 2–2.5 cm below the ileocaecal valve. Its length varies from about 2–20 cm, with an average of 6–9 cm in adults. Its base is constant: the three taeniae coli of the caecum converge on it, so following the anterior taenia down the caecum always leads the surgeon to the base, however difficult the tip is to find.

The appendix has a mesentery, the **mesoappendix**, a triangular fold derived from the posterior leaf of the mesentery of the terminal ileum. It contains the **appendicular artery**, a branch of the ileocolic artery (usually through its posterior caecal or ileal branch), which runs behind the terminal ileum and along the free border of the mesoappendix. The appendicular artery is an **end artery**. Thrombosis of this vessel in an inflamed, distended appendix leads to gangrene, typically along the antimesenteric border where perfusion is poorest, and this is where perforation usually occurs. An accessory appendicular artery may arise from the posterior caecal artery and is a source of bleeding at operation if missed. Venous drainage is via the ileocolic vein to the superior mesenteric and portal veins, which explains portal pyaemia (pylephlebitis) and liver abscess as rare complications. Lymph drains to ileocolic nodes.`,
      subsections: [
        {
          title: `Positions of the Appendix`,
          content: `While the base is fixed, the tip can lie in many positions, and this explains much of the variation in symptoms and signs. In classical cadaveric series the retrocaecal position was the commonest, accounting for about two-thirds of cases, and the pelvic position for most of the remainder.

| Position | Approximate frequency | Clinical consequence |
|---|---|---|
| Retrocaecal or retrocolic | Commonest, about two-thirds | Little anterior tenderness; flank or loin pain; positive psoas sign; may irritate ureter (haematuria, pyuria) |
| Pelvic (descending) | About one-third | Suprapubic pain, diarrhoea, urinary frequency; tenderness on rectal or vaginal examination; positive obturator sign |
| Subcaecal | Uncommon | Classical right iliac fossa tenderness |
| Pre-ileal and post-ileal | Uncommon | Vomiting and diarrhoea from ileal irritation; may mimic gastroenteritis; post-ileal is notoriously difficult to diagnose |
| Paracaecal | Uncommon | Lateral right iliac fossa tenderness |

The caecum itself may be malpositioned. In pregnancy the gravid uterus displaces the caecum and appendix, classically upwards and laterally, although MRI studies suggest the displacement is less than the classical teaching implied. Rarely, malrotation or situs inversus places the appendix in the left abdomen.`,
        },
        {
          title: `Surface Anatomy and Histology`,
          content: `**McBurney's point** lies one-third of the way along a line from the right anterior superior iliac spine to the umbilicus. It corresponds roughly to the base of the appendix and is the classical site of maximal tenderness, although the point of maximal tenderness reflects where the inflamed appendix touches the parietal peritoneum, which is more variable.

Histologically, the appendix has the four layers of the colon, but its submucosa contains abundant **lymphoid follicles**. These are few at birth, increase to a peak in adolescence and early adulthood, and atrophy with age. Lymphoid hyperplasia as a cause of obstruction explains the peak incidence in the young, while the narrow, fibrosed lumen of the elderly appendix and poor blood supply contribute to rapid gangrene and perforation in older patients. The thin wall and small omentum of the young child, which cannot wall off infection, explain early diffuse peritonitis in children under five years.`,
        },
      ],
    },
    {
      title: `Aetiology and Pathophysiology`,
      content: `The traditional model of appendicitis is obstruction of the lumen followed by infection. Obstruction may be caused by:

- **Lymphoid hyperplasia**, often after viral infections, commonest in children and young adults
- **Faecolith (appendicolith)**, inspissated faecal material, sometimes calcified, commoner in adults and associated with gangrene and perforation
- **Foreign bodies and parasites**, including Enterobius vermicularis, Ascaris lumbricoides and schistosome ova
- **Tumours**, especially neuroendocrine (carcinoid) tumours in the young and adenocarcinoma of the caecum or appendix in older adults
- **Strictures and kinks**, including fibrosis from previous inflammation

Not every inflamed appendix is obstructed, and in many specimens no obstruction is found. Infection of the wall by enteric organisms, perhaps following mucosal ulceration, is a recognised alternative mechanism.`,
      subsections: [
        {
          title: `Sequence from Obstruction to Perforation`,
          content: `1. The obstructed appendix continues to secrete mucus. Because its lumen is small, intraluminal pressure rises quickly.
2. Distension stimulates visceral afferent nerves, which enter the spinal cord at the tenth thoracic segment, producing poorly localised periumbilical pain together with nausea and anorexia.
3. Rising pressure first obstructs lymphatic and venous drainage, causing oedema and congestion of the wall.
4. Bacteria multiply in the stagnant lumen and invade the ischaemic mucosa and wall; the appendix becomes suppurative, with fibrinous exudate on its serosa.
5. When the inflamed serosa touches the parietal peritoneum, which has somatic innervation, pain shifts to the right iliac fossa and becomes sharp, localised and worsened by movement and coughing.
6. Arterial inflow is compromised and the appendicular end artery thromboses, producing gangrene, usually on the antimesenteric border.
7. The gangrenous wall perforates. If the omentum and adjacent bowel have had time to wall it off, a phlegmon or abscess forms; if not, as in young children or when perforation is rapid, generalised peritonitis results.

This sequence classically unfolds over 24–72 hours, and perforation risk rises with the duration of symptoms. However, epidemiological studies show that rates of non-perforated appendicitis have fallen without a corresponding change in perforated disease, and some patients with uncomplicated appendicitis recover without treatment. This supports the concept of two partly separate diseases: an uncomplicated form that may resolve, and a complicated form that often perforates early, sometimes before the patient reaches hospital.`,
        },
        {
          title: `Microbiology`,
          content: `The infection is polymicrobial, reflecting colonic flora. The organisms most often isolated are **Escherichia coli** and other Enterobacterales, **Bacteroides fragilis** and other anaerobes, the **Streptococcus anginosus (milleri) group**, enterococci and, less often, Pseudomonas aeruginosa. Anaerobes predominate in gangrenous and perforated appendicitis. Empirical antibiotics must therefore cover Gram-negative aerobes and anaerobes. Routine culture of peritoneal fluid is not needed in community-acquired appendicitis in healthy patients, but it is useful in severe disease, in patients who have already received antibiotics, in hospital-acquired infection and where local resistance patterns, including extended-spectrum beta-lactamase producing organisms, are a concern.`,
        },
      ],
    },
    {
      title: `Classification and Grading`,
      content: `A common language for severity allows meaningful audit, comparison between centres and choice of treatment. Grading can be pathological, operative or radiological.

| Pathological stage | Findings |
|---|---|
| Early (catarrhal) | Mucosal and submucosal inflammation, oedema; serosa may look nearly normal |
| Suppurative (phlegmonous) | Transmural neutrophil infiltration, fibrinous serosal exudate, turbid fluid |
| Gangrenous | Necrosis of the wall, often patchy and black or green, without a hole |
| Perforated | A defect in the wall with local pus, abscess or generalised peritonitis |`,
      subsections: [
        {
          title: `AAST Grading of Acute Appendicitis`,
          content: `The American Association for the Surgery of Trauma (AAST) proposed a grading system for emergency general surgery conditions in which appendicitis is graded from I to V. It can be applied using clinical, imaging, operative or pathological findings.

| AAST grade | Description |
|---|---|
| I | Acutely inflamed appendix, intact |
| II | Gangrenous appendix, intact |
| III | Perforated appendix with local contamination |
| IV | Perforated appendix with periappendiceal phlegmon or abscess |
| V | Perforated appendix with generalised peritonitis |

Higher grades are associated with longer hospital stay, more complications and the need for postoperative antibiotics.`,
        },
        {
          title: `Laparoscopic Grading (WSES)`,
          content: `The World Society of Emergency Surgery (WSES) Jerusalem guidelines use a grading based on laparoscopic appearance, adapted from the work of Gomes and colleagues. It is practical because it describes what the surgeon actually sees and guides decisions such as how to secure the base.

| Grade | Laparoscopic appearance |
|---|---|
| 0 | Normal-looking appendix |
| 1 | Inflamed appendix (hyperaemia, oedema, with or without fibrin, no pericolic fluid) |
| 2 | Necrosis: segmental (2A) or of the base (2B) |
| 3 | Inflammatory tumour: phlegmon (3A), abscess under 5 cm (3B) or abscess over 5 cm (3C), without free air |
| 4 | Perforated, diffuse peritonitis, with or without free air |

Base necrosis changes the operation: a simple ligature or endoloop may cut through, so a stapler, a caecal stapled resection or, rarely, an ileocaecal resection may be needed.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The history and examination remain the foundation of diagnosis. A careful, repeated assessment by the same experienced clinician is one of the most powerful diagnostic tools available, particularly where imaging is limited.`,
      subsections: [
        {
          title: `Symptoms`,
          content: `- **Abdominal pain** typically begins as a vague, colicky central (periumbilical or epigastric) discomfort, then over 6–24 hours migrates to the right iliac fossa and becomes constant and sharp. Patients often notice that walking, coughing or going over bumps in a vehicle worsens it. Migration of pain is one of the most discriminating features in the history.
- **Anorexia** is almost universal; a hungry patient is unlikely to have appendicitis, although this is not absolute in children.
- **Nausea and vomiting** usually follow the onset of pain. Vomiting that precedes the pain should prompt consideration of gastroenteritis or obstruction.
- **Fever** is usually low grade (37.5–38.5 °C). High fever early in the illness suggests another cause or perforation.
- **Bowel habit**: constipation is common; diarrhoea occurs with pelvic or post-ileal appendicitis or a pelvic abscess irritating the rectum.
- **Urinary symptoms**: frequency and dysuria can occur when an inflamed pelvic appendix lies against the bladder, or a retrocaecal one near the ureter.

Always ask about the menstrual history, vaginal discharge, sexual activity and contraception in women; previous similar episodes; sickle cell disease; recent fever with headache and abdominal discomfort (typhoid); weight loss, night sweats and change in bowel habit (tuberculosis, malignancy); and drugs already taken, particularly antibiotics and analgesics.`,
        },
        {
          title: `General Examination`,
          content: `The patient with established appendicitis lies still, because movement hurts, and may flex the right hip to relax the psoas. There is a low-grade fever and mild tachycardia. A **fetor oris** and a furred tongue are classically described. Signs of sepsis (tachycardia above 100 per minute, hypotension, tachypnoea, confusion, reduced urine output) suggest perforation and peritonitis and demand urgent resuscitation. Dehydration is common in children and in late presenters.`,
        },
        {
          title: `Abdominal Signs`,
          content: `- **Tenderness at McBurney's point** with **guarding** is the cardinal sign. Begin palpation away from the pain and examine gently.
- **Rebound tenderness** (Blumberg's sign) indicates peritoneal irritation, but deep palpation and sudden release is painful and unnecessary. **Percussion tenderness** and pain on coughing (Dunphy's sign) give the same information kindly.
- **Rovsing's sign**: pressure in the left iliac fossa produces pain in the right iliac fossa, because gas is displaced towards the caecum and because the peritoneum is stretched.
- **Psoas sign**: pain on extension of the right hip (with the patient lying on the left side), indicating an inflamed retrocaecal appendix lying on the psoas.
- **Obturator sign**: pain on passive internal rotation of the flexed right hip, indicating a pelvic appendix in contact with obturator internus.
- **Hopping or heel-drop test** in children: pain on hopping or when the heels are dropped from tiptoe, a sign of peritoneal irritation.
- **A tender mass** in the right iliac fossa after several days suggests an appendix mass.
- **Generalised tenderness, guarding and rigidity** with absent bowel sounds indicate generalised peritonitis.

Rectal examination is no longer routine, because it adds little in classical cases. It remains useful when pelvic appendicitis or a pelvic abscess is suspected, where it may reveal right-sided tenderness or a boggy, tender mass. Vaginal examination is indicated in women when gynaecological pathology is a possibility, and cervical excitation tenderness points to pelvic inflammatory disease or ectopic pregnancy.`,
        },
        {
          title: `Atypical Presentations by Position`,
          content: `- **Retrocaecal**: pain may be in the flank or loin, anterior tenderness is slight, and the psoas sign is often the best clue. Pyuria or microscopic haematuria from ureteric irritation can lead to a mistaken diagnosis of pyelonephritis or ureteric colic.
- **Pelvic**: suprapubic pain, frequency, diarrhoea and tenesmus with minimal abdominal signs; tenderness is found on rectal examination. It is frequently misdiagnosed as urinary tract infection or gastroenteritis.
- **Post-ileal**: vomiting and diarrhoea predominate and signs are vague; this is among the hardest forms to diagnose.
- **Left-sided** appendicitis in situs inversus or malrotation, and high (subhepatic) appendicitis in pregnancy or an undescended caecum, mimic other conditions.`,
        },
        {
          title: `Unusual Forms Favoured by Examiners`,
          content: `- **Amyand's hernia**: the appendix lies within an inguinal hernia sac, inflamed or not. It is usually found unexpectedly at herniorrhaphy, often in children or presenting as a tender irreducible groin swelling. An inflamed appendix is removed through the hernia incision (or a separate incision if contamination is heavy), and a prosthetic mesh is generally avoided in a contaminated field.
- **De Garengeot hernia**: the appendix lies within a femoral hernia sac, more often in older women, and presents as a tender irreducible femoral swelling that is easily mistaken for a strangulated femoral hernia containing small bowel.
- **Kocher's sign**: the migration of pain from the epigastrium or umbilicus to the right iliac fossa, the classical history in another name.
- **Recurrent and chronic appendicitis**: some patients describe previous milder self-limiting episodes of similar pain, and the resected appendix shows chronic inflammation and fibrosis. These entities are real but over-diagnosed; a patient with long-standing vague right iliac fossa pain needs a careful search for other causes (ileocaecal tuberculosis, Crohn's disease, gynaecological disease, constipation) before appendicectomy is offered for "chronic appendicitis".
- **Schistosomal and parasitic appendicitis**: schistosome ova, Enterobius and Ascaris are found in a proportion of specimens in endemic areas; specific antiparasitic treatment should follow the histology report.`,
        },
        {
          title: `Differential Diagnosis of RIF Pain`,
          content: `The differential diagnosis is wide and depends heavily on age and sex. In women of reproductive age a pregnancy test is mandatory before any further decision. In Nigerian practice typhoid perforation and gynaecological infection must always be considered.

| Group | Condition | Distinguishing features |
|---|---|---|
| Gastrointestinal | Mesenteric adenitis | Child or adolescent, recent upper respiratory infection, higher fever, shifting or poorly localised tenderness, enlarged nodes on ultrasound |
| Gastrointestinal | Gastroenteritis | Vomiting and diarrhoea precede or accompany pain, no localised peritonism, often others affected |
| Gastrointestinal | Typhoid ileal perforation | Fever for one to two weeks before pain, relative bradycardia, sudden generalised peritonitis, free gas, perforation on the antimesenteric terminal ileum |
| Gastrointestinal | Meckel's diverticulitis | Clinically indistinguishable; found at operation about 60 cm from the ileocaecal valve |
| Gastrointestinal | Crohn's disease and ileocaecal tuberculosis | Longer history, weight loss, diarrhoea, mass, thickened terminal ileum on imaging |
| Gastrointestinal | Caecal carcinoma | Older patient, anaemia, weight loss, mass; may present as appendicitis from obstruction |
| Gastrointestinal | Amoebic typhlitis | Bloody diarrhoea, tender caecum, risk of perforation; trophozoites in stool |
| Gastrointestinal | Perforated peptic ulcer | Sudden severe epigastric pain; leaking fluid tracks down the right paracolic gutter; free gas |
| Gastrointestinal | Acute cholecystitis | Right upper quadrant pain, Murphy's sign; confusion with a high appendix in pregnancy |
| Gynaecological | Ectopic pregnancy | Amenorrhoea, vaginal bleeding, positive pregnancy test, shock, adnexal mass or free fluid |
| Gynaecological | Pelvic inflammatory disease | Bilateral lower abdominal pain, vaginal discharge, cervical excitation, higher fever |
| Gynaecological | Ruptured or torted ovarian cyst | Sudden onset, mid-cycle (ruptured follicle) or intermittent severe pain (torsion), adnexal mass on ultrasound |
| Urological | Ureteric colic | Severe colicky loin-to-groin pain, restlessness, haematuria, stone on imaging |
| Urological | Pyelonephritis | High fever, rigors, loin tenderness, significant pyuria and bacteriuria |
| Urological | Testicular torsion | Testicular pain may be referred to the iliac fossa; always examine the scrotum in boys |
| Medical | Sickle cell crisis | Known sickle cell disease, generalised bone pain, jaundice; peritonism usually less marked |
| Medical | Right lower lobe pneumonia | Cough, tachypnoea, chest signs; common in children |
| Medical | Diabetic ketoacidosis | Abdominal pain with hyperglycaemia, ketonuria and acidosis |
| Medical | Herpes zoster (pre-eruptive) | Burning dermatomal pain, hyperaesthesia, rash appears later |
| Musculoskeletal | Rectus sheath haematoma, psoas abscess | Anticoagulation or trauma; mass in the abdominal wall; flexed hip and spinal pathology |

A useful habit is to ask, in every patient with right iliac fossa pain, three questions: could she be pregnant, could this be typhoid, and could this be in the chest, testis or urinary tract rather than the abdomen.`,
        },
      ],
    },
    {
      title: `Clinical Scoring Systems`,
      content: `Scoring systems structure the clinical assessment, reduce variation between doctors and help decide who needs imaging, who can be observed and who needs surgery. None is accurate enough on its own to confirm appendicitis, but low scores are good at identifying patients who are unlikely to have it. The WSES guidelines recommend using a clinical score to exclude appendicitis and identify intermediate-risk patients who need imaging, rather than to make the diagnosis alone.`,
      subsections: [
        {
          title: `The Alvarado Score (MANTRELS)`,
          content: `Described by Alvarado in 1986, this is the best known score and is easy to use at the bedside, requiring only a white cell count and a differential count.

| Feature | Points |
|---|---|
| Migration of pain to the right iliac fossa | 1 |
| Anorexia | 1 |
| Nausea or vomiting | 1 |
| Tenderness in the right iliac fossa | 2 |
| Rebound tenderness | 1 |
| Elevated temperature (37.3 °C or above) | 1 |
| Leucocytosis (white cell count above 10 ×10⁹/L) | 2 |
| Shift to the left (neutrophils above 75%) | 1 |
| **Total** | **10** |

A score of 1–4 makes appendicitis unlikely, 5–6 is equivocal, 7–8 probable and 9–10 very probable. The Alvarado score is sensitive at a cut-off of 5 or more, and therefore useful for ruling out, but it overestimates the probability of appendicitis in women and is less reliable in children.`,
        },
        {
          title: `The AIR and Adult Appendicitis Scores`,
          content: `The **Appendicitis Inflammatory Response (AIR) score**, developed by Andersson and Andersson, adds C-reactive protein (CRP) and grades rebound tenderness, and performs better than the Alvarado score in comparative studies.

| Feature | Points |
|---|---|
| Vomiting | 1 |
| Pain in the right iliac fossa | 1 |
| Rebound tenderness or muscular defence: light, medium or strong | 1, 2 or 3 |
| Temperature 38.5 °C or above | 1 |
| Neutrophils 70–84% or 85% and above | 1 or 2 |
| White cell count 10.0–14.9 or 15.0 ×10⁹/L and above | 1 or 2 |
| CRP 10–49 or 50 mg/L and above | 1 or 2 |
| **Total** | **12** |

A score of 0–4 is low probability (outpatient follow-up if the general condition is unaffected), 5–8 indeterminate (observation, repeat scoring and imaging) and 9–12 high probability (surgical exploration).

The **Adult Appendicitis Score (AAS)** of Sammalkorpi and colleagues uses pain, tenderness, guarding, white cell count, neutrophil proportion and CRP, with different weights for women of reproductive age. The RIFT study, a large multicentre prospective cohort in the United Kingdom and Ireland, compared risk prediction models and found the AAS performed best in women and the AIR score in men for identifying low-risk patients. Residents should know that the choice of score matters less than using one consistently and acting on it.`,
        },
        {
          title: `The Paediatric Appendicitis Score`,
          content: `Samuel's **Paediatric Appendicitis Score (PAS)** is designed for children and replaces rebound tenderness with the more humane cough, percussion or hopping tenderness.

| Feature | Points |
|---|---|
| Cough, percussion or hopping tenderness in the right iliac fossa | 2 |
| Anorexia | 1 |
| Fever (38 °C or above) | 1 |
| Nausea or vomiting | 1 |
| Tenderness over the right iliac fossa | 2 |
| Leucocytosis (above 10 ×10⁹/L) | 1 |
| Neutrophilia (absolute neutrophil count above 7.5 ×10⁹/L) | 1 |
| Migration of pain | 1 |
| **Total** | **10** |

A score of 3 or below makes appendicitis unlikely, while a high score (commonly 7 or more, though cut-offs vary between studies) indicates a high probability. Intermediate scores should lead to ultrasound and senior review rather than immediate surgery.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations support, but do not replace, clinical judgement. Their main roles are to exclude alternative diagnoses, to stratify risk and to define complicated disease.`,
      subsections: [
        {
          title: `Laboratory Tests`,
          content: `- **Full blood count**: leucocytosis with neutrophilia is present in most patients but is non-specific. A normal white cell count does not exclude appendicitis, particularly early in the illness or in the elderly.
- **C-reactive protein**: rises after about 12 hours. The combination of a normal white cell count and a normal CRP after more than 24 hours of symptoms makes appendicitis unlikely. Very high values suggest complicated disease or an abscess.
- **Urinalysis**: performed in all patients. A few white or red cells are common in appendicitis because of ureteric or bladder irritation, so mild pyuria should not lead to a diagnosis of urinary tract infection without a culture and the clinical picture to match. Nitrites and heavy pyuria favour infection.
- **Pregnancy test** (urine or serum beta-hCG): mandatory in every woman of reproductive age.
- **Electrolytes, urea and creatinine**: in vomiting, dehydrated, septic or elderly patients.
- **Blood glucose**: to exclude diabetic ketoacidosis and in known diabetics.
- **Others as indicated**: haemoglobin genotype if unknown, malaria parasites in febrile patients in endemic areas, serum lactate and blood cultures in sepsis, group and save before surgery. The Widal test is unreliable for typhoid and should not be used to decide on surgery.
- **Bilirubin**: mild hyperbilirubinaemia has been associated with perforation in several studies; it is a supportive, not decisive, finding.`,
        },
        {
          title: `Ultrasound`,
          content: `Graded-compression ultrasound is the first-line imaging test in children, in pregnant women and in young, slim adults, and is widely available in Nigeria. It avoids radiation and also assesses the ovaries, uterus, gallbladder and kidneys. Its accuracy depends greatly on the operator and on body habitus.

Findings that support appendicitis:

- A **non-compressible, blind-ending tubular structure** arising from the caecum
- **Outer diameter greater than 6 mm**
- Wall thickness of 3 mm or more and a target appearance in cross-section
- An **appendicolith** with acoustic shadowing
- Increased echogenicity of the surrounding fat, hyperaemia on colour Doppler and periappendiceal fluid
- A complex mass or collection in complicated disease

A positive scan in a patient with a compatible clinical picture is highly reliable. A non-visualised appendix is common and **does not exclude appendicitis**; the patient should be reassessed clinically and imaged further if doubt remains. Surgeon-performed point-of-care ultrasound is increasingly used and is a valuable skill for residents in resource-limited hospitals.`,
        },
        {
          title: `Computed Tomography`,
          content: `Contrast-enhanced CT of the abdomen and pelvis is the most accurate imaging test in adults, with sensitivity and specificity above 90% in most series. It shows an enlarged appendix (over 6 mm), wall enhancement, periappendiceal fat stranding, appendicolith, abscess, phlegmon and free gas, and it identifies alternative diagnoses such as diverticulitis, tumours and ureteric stones. Low-dose CT protocols have been shown in randomised trials to be non-inferior to standard-dose CT in young adults.

CT is particularly valuable in older patients (in whom alternative diagnoses and underlying malignancy are more common), in obese patients, in intermediate-risk patients, and in suspected complicated disease, where it guides percutaneous drainage. The disadvantages are radiation (especially in children and young women), cost, availability and delay. In many Nigerian hospitals CT is not available out of hours, and the cost to the patient is a real consideration; it should be requested when it will change management.`,
        },
        {
          title: `MRI and Plain Radiographs`,
          content: `**MRI** without gadolinium is the preferred second-line test in pregnancy when ultrasound is non-diagnostic. It has high accuracy for appendicitis, involves no ionising radiation, and also shows the ovaries and other causes of pain. Its use is limited by availability and by the time needed.

**Plain radiographs** have little role in diagnosing appendicitis. An erect chest film is useful when perforated peptic ulcer or typhoid perforation is in the differential (free subdiaphragmatic gas is uncommon even in perforated appendicitis), and a calcified appendicolith may occasionally be seen. Diagnostic laparoscopy is itself an investigation, useful in women of reproductive age with an uncertain diagnosis, because it allows both diagnosis and treatment.`,
        },
        {
          title: `Choosing Imaging by Patient Group`,
          content: `| Patient group | First-line | If first test is inconclusive |
|---|---|---|
| Children | Ultrasound | Repeat clinical assessment and ultrasound; MRI or low-dose CT where available |
| Pregnant women | Ultrasound | MRI without contrast; low-dose CT if MRI unavailable and benefit outweighs risk |
| Young adults, low risk | Often none; discharge with safety-netting | Ultrasound or reassessment |
| Young adults, intermediate risk | Ultrasound | Low-dose or standard CT |
| Young men, high risk | Imaging optional (WSES allows surgery without it) | Not applicable |
| Adults over 40–50 years | CT | Colonoscopy later if a mass or suspicion of malignancy |`,
        },
      ],
    },
    {
      title: `Management of Uncomplicated Appendicitis`,
      content: `The initial management of any patient with suspected appendicitis is the same: assessment, analgesia, resuscitation where needed, and a clear plan. Analgesia, including opioids, does not mask the signs of appendicitis in a way that harms diagnosis, and withholding it is no longer acceptable.`,
      subsections: [
        {
          title: `Initial Assessment and Resuscitation`,
          content: `1. Take a focused history and examine fully, including chest, hernial orifices and, in boys, the scrotum.
2. Measure vital signs and look for sepsis.
3. Give adequate analgesia, for example paracetamol 1 g orally or intravenously six-hourly in adults over 50 kg (15 mg/kg six-hourly in children and lighter adults), with an opioid such as morphine titrated intravenously for severe pain.
4. Keep the patient nil by mouth if surgery is likely, and give intravenous fluids, especially in children, the vomiting and the septic.
5. Send blood for full blood count and CRP, test the urine, and do a pregnancy test in women of reproductive age.
6. Calculate a risk score and document it.
7. Decide on imaging according to the risk category and patient group.
8. Inform the senior resident or consultant, especially for children, pregnant women, the elderly and the septic.`,
        },
        {
          title: `A Risk-Stratified Pathway`,
          content: `| Risk category | Typical findings | Action |
|---|---|---|
| Low | Low Alvarado or AIR score, well, normal or near-normal inflammatory markers | Discharge with clear advice to return if pain worsens, or short observation; consider ultrasound if not improving |
| Intermediate | Moderate score, equivocal signs | Admit, observe with repeated examination by the same clinician every 4–6 hours, imaging (ultrasound, CT or MRI as appropriate) |
| High | High score, localised peritonism, raised markers | Surgery; imaging optional in young men, advisable in women of reproductive age and older adults |
| Complicated or septic | Generalised peritonitis, sepsis, mass or abscess | Resuscitation, antibiotics and urgent definitive treatment (see complicated appendicitis) |

Active observation is a legitimate and valuable tool. Repeated examination over a few hours often clarifies the diagnosis: true appendicitis declares itself, while mesenteric adenitis and gastroenteritis settle. Observation should be active, with documented reviews, not a passive wait in a corner of the ward.`,
        },
        {
          title: `Timing of Surgery`,
          content: `Traditionally appendicitis was treated as an emergency to be operated upon at any hour. Cohort studies and meta-analyses suggest that, for uncomplicated appendicitis in adults, a short in-hospital delay of up to about 24 hours with antibiotics started does not increase the rate of perforation or complications. This allows operations to be done in the daytime by a senior surgeon, which is safer. However, delay should be minimised and not used as a routine; patients with features of complicated disease, sepsis or worsening signs should go to theatre without delay. Prolonged delays (beyond 48 hours from admission) are associated with more surgical site infection and adverse events.

**Antibiotic prophylaxis** is given to every patient undergoing appendicectomy, as a single intravenous dose within 60 minutes before incision. A common regimen is a second- or third-generation cephalosporin (for example cefuroxime 1.5 g intravenously or ceftriaxone 1 g intravenously) plus metronidazole 500 mg intravenously, or co-amoxiclav 1.2 g intravenously. In uncomplicated appendicitis no antibiotics are needed after the operation.`,
        },
        {
          title: `Non-operative Antibiotic Treatment`,
          content: `Several randomised trials have compared antibiotics alone with appendicectomy for uncomplicated appendicitis confirmed on CT:

- The **APPAC** trial in Finland randomised adults with CT-confirmed uncomplicated appendicitis to ertapenem followed by oral levofloxacin and metronidazole, or to open appendicectomy. About a quarter of the antibiotic group needed appendicectomy within one year, and long-term follow-up showed that roughly 60% avoided surgery at five years. Antibiotic treatment failed to meet the trial's prespecified non-inferiority margin, but most patients were spared an operation.
- The **CODA** trial in the United States (2020) found antibiotics non-inferior to appendicectomy on a health status measure at 30 days. About three in ten antibiotic-treated patients had an appendicectomy by 90 days, and the risk of failure was higher in patients with an **appendicolith**, who also had more complications.

Key points for practice:

- Non-operative treatment is a reasonable option for selected, fully informed adults with imaging-confirmed uncomplicated appendicitis and **no appendicolith**, after shared decision-making.
- It requires imaging to exclude complicated disease and a reliable means of follow-up and readmission, which is not always available in our setting.
- Patients must understand the risk of recurrence and that an underlying tumour may be missed, particularly in older patients, in whom follow-up imaging or colonoscopy is advisable.
- Appendicectomy remains the standard of care and the most definitive treatment. Guidelines (WSES 2020, EAES) accept antibiotics as a safe alternative in selected patients, while acknowledging the recurrence rate.
- In children, non-operative treatment is being studied and used in some centres for selected cases, but practice varies and should follow senior and institutional policy.`,
        },
      ],
    },
    {
      title: `Appendicectomy: Operative Principles and Technique`,
      content: `Appendicectomy may be open or laparoscopic. Both are safe. A Cochrane review comparing them found that laparoscopic appendicectomy is associated with fewer wound infections, less pain, shorter hospital stay and quicker return to work, at the cost of a small increase in intra-abdominal abscesses in early studies (less evident in modern series), longer operating time and higher equipment costs. Laparoscopy also allows inspection of the whole abdomen, an advantage in women and obese patients and when the diagnosis is uncertain. Where laparoscopy is unavailable, open appendicectomy performed well is entirely appropriate.`,
      subsections: [
        {
          title: `Preparation`,
          content: `- Obtain informed consent, including the possibility of finding a normal appendix or another diagnosis, conversion to open surgery or a larger incision, and the risks of wound infection, abscess and bleeding.
- Mark the side only if it is part of the institutional checklist; complete the WHO Surgical Safety Checklist.
- Ensure the patient has passed urine (or catheterise) so the bladder is empty, especially for laparoscopy and lower midline approaches.
- Give prophylactic antibiotics within the hour before incision.
- Anaesthesia is usually general with intubation. For open appendicectomy in adults, spinal anaesthesia is a safe and commonly used alternative in many Nigerian hospitals.
- Examine the abdomen again under anaesthesia: a mass previously masked by guarding may now be felt, which can change the plan or the incision.`,
        },
        {
          title: `Open Appendicectomy: Incisions`,
          content: `- **Lanz incision**: a transverse skin-crease incision centred on the midclavicular line, about 2 cm below and medial to the anterior superior iliac spine. It gives a better cosmetic result and is preferred by most surgeons.
- **Gridiron (McBurney) incision**: an oblique incision at right angles to the spinoumbilical line through McBurney's point.
- Both are **muscle-splitting**: the external oblique aponeurosis is incised in the line of its fibres, the internal oblique and transversus abdominis are split along their fibres, and the peritoneum is opened. Splitting rather than cutting preserves strength and nerve supply, and the incision can be extended laterally (Rutherford Morison extension, cutting the internal oblique and transversus) if needed.
- A **lower midline laparotomy** is preferred for generalised peritonitis, when the diagnosis is uncertain in an older patient, or when another pathology is likely, such as typhoid perforation.

Care should be taken to avoid the ilioinguinal and iliohypogastric nerves, injury to which may contribute to a later right inguinal hernia and chronic pain.`,
        },
        {
          title: `Open Appendicectomy: Steps`,
          content: `1. Open the peritoneum carefully between clips, noting the character of any fluid; send a swab for culture if it is purulent.
2. Identify the caecum by its taeniae and bluish-grey colour, and deliver it into the wound with a moist swab.
3. Follow the anterior taenia to the base of the appendix. Free the appendix with gentle finger dissection if adherent, delivering the tip last.
4. Divide the mesoappendix between artery forceps in one or more bites and ligate with absorbable ligatures, securing the appendicular artery.
5. Crush the base of the appendix, then ligate it in the crushed groove with an absorbable ligature (for example 2/0 polyglactin).
6. Divide the appendix distal to the ligature and remove it in a dish to avoid contamination.
7. Burial of the stump with a purse-string or Z-suture is optional; trials show no advantage of routine inversion and it can deform the caecum.
8. If the base is difficult to reach or the tip is stuck in a retrocaecal position, perform a **retrograde appendicectomy**: divide the base first, then work up the mesoappendix towards the tip.
9. Aspirate local pus and fluid, and check for bleeding from the mesoappendix.
10. Close the peritoneum (optional) and the muscle layers with absorbable sutures, and close the external oblique aponeurosis carefully.
11. Close the skin. In grossly contaminated wounds, options include delayed primary closure or a loose closure; practice and evidence vary, and local surgical site infection rates should guide policy.`,
        },
        {
          title: `Laparoscopic Appendicectomy`,
          content: `1. Establish pneumoperitoneum, usually with an open (Hasson) umbilical port, at a pressure of 12–14 mmHg in adults.
2. Place two working ports, commonly in the suprapubic region and left iliac fossa, so the instruments triangulate on the right iliac fossa.
3. Tilt the patient head-down and left side down to move the small bowel away.
4. Perform a full diagnostic laparoscopy: inspect the appendix, the terminal ileum, the pelvis and adnexa, the gallbladder and the upper abdomen.
5. Lift the appendix and create a window in the mesoappendix at its base.
6. Divide the mesoappendix with diathermy, clips, an energy device or a stapler.
7. Secure the base with two pre-tied endoloops on the stump (the side that stays with the caecum) and a third on the specimen side, or with a linear stapler, which is preferred when the base is necrotic or severely inflamed. Clips and other closure devices are also used; WSES regards endoloops and staplers as equivalent for an ordinary base.
8. Divide the appendix and remove it in a retrieval bag or through a port, to prevent wound contamination.
9. Aspirate pus and fluid. In perforated appendicitis, **suction alone** is preferred to extensive irrigation, which has not been shown to reduce abscess rates and may spread contamination.
10. Remove ports under vision and close the fascia of ports 10 mm or larger.

Conversion to open surgery is not a failure; it is good judgement when anatomy is unclear, bleeding cannot be controlled or the caecum is involved.`,
        },
        {
          title: `Intraoperative Decisions`,
          content: `- **The appendix looks normal**: search systematically for another cause. Examine the terminal ileum for about 60 cm for Meckel's diverticulum, Crohn's disease or typhoid ulceration; look for enlarged mesenteric nodes; inspect the ovaries, tubes and uterus; and examine the caecum, sigmoid colon, gallbladder and duodenum. If no other pathology is found, the WSES guidelines suggest removing the normal-looking appendix, because macroscopic appearance is unreliable and early appendicitis may be visible only histologically, and because future diagnostic confusion is avoided. If another cause is found, the decision to remove a normal appendix is individualised.
- **Base necrosis or caecal involvement**: use a stapler across healthy caecum; if the caecal wall is extensively involved, a limited ileocaecal resection may be needed.
- **Unexpected mass**: a caecal or appendiceal tumour or Crohn's disease may be found. In an unprepared patient, the decision between appendicectomy, limited resection and right hemicolectomy depends on certainty of diagnosis, contamination and the patient's condition; in doubt, take biopsies, do the minimum safe operation and plan definitive surgery later.
- **Abscess cavity**: drain the abscess, remove the appendix if it can be done safely, and do not damage the caecum or ileum attempting to find it.
- **Drains**: routine drainage after appendicectomy for perforated appendicitis in adults has not been shown to reduce abscess rates and may increase complications and stay; WSES recommends against routine drains.
- **Send every appendix for histology**: unexpected tumours, tuberculosis, schistosomiasis and parasites are found in a small but important number of specimens.`,
        },
      ],
    },
    {
      title: `Complicated Appendicitis: Perforation, Abscess and Mass`,
      content: `Complicated appendicitis accounts for a large share of the work in our hospitals because of late presentation. Management is guided by the patient's physiology and by the anatomical form of the complication.`,
      subsections: [
        {
          title: `Perforation with Generalised Peritonitis`,
          content: `1. Resuscitate urgently: oxygen, two large-bore cannulae, crystalloid boluses guided by pulse, blood pressure and urine output, a urinary catheter, and a nasogastric tube if vomiting or distended.
2. Start broad-spectrum intravenous antibiotics as soon as sepsis is recognised, for example ceftriaxone 1–2 g intravenously daily (children 50–80 mg/kg daily) plus metronidazole 500 mg intravenously eight-hourly (children 7.5 mg/kg eight-hourly), or co-amoxiclav, or piperacillin–tazobactam in severe or healthcare-associated infection. Follow local antibiograms.
3. Operate as soon as the patient is adequately resuscitated, aiming for source control within a few hours.
4. A lower midline laparotomy is usually needed in open surgery; experienced laparoscopic surgeons may manage many cases laparoscopically.
5. Remove the appendix and aspirate all pus from the pelvis, paracolic gutters and subphrenic spaces. Lavage with warm saline is widely practised at laparotomy for diffuse purulent contamination, although trials (mostly laparoscopic) have not shown that irrigation reduces abscess formation compared with thorough suction alone.
6. Close the abdomen with mass closure; consider delayed primary closure of the skin.
7. Continue antibiotics after operation for a short defined course. The STOP-IT trial showed that about four days of antibiotics after adequate source control was as effective as longer courses in complicated intra-abdominal infection, and WSES suggests 3–5 days in adults. Longer courses are reserved for ongoing sepsis, and a persisting fever beyond the course should prompt a search for a collection rather than more antibiotics.`,
        },
        {
          title: `Appendix Mass (Phlegmon)`,
          content: `A patient who presents after several days with a tender mass in the right iliac fossa and who is clinically stable usually has a phlegmon. Operating on a phlegmon is technically difficult, risks injury to the inflamed caecum and ileum, and may end in an ileocaecal resection or a faecal fistula. The standard approach is therefore **conservative management** (the Ochsner–Sherren regimen):

- Admit, give intravenous fluids, analgesia and intravenous antibiotics, and allow oral intake as tolerated.
- Mark the edges of the mass on the skin and chart temperature, pulse and the size of the mass.
- Image with ultrasound or CT to exclude an abscess that can be drained.
- Most patients settle within 48–72 hours, after which antibiotics are switched to oral to complete the course.

Indications to abandon conservative treatment and intervene include increasing pain or tenderness, spreading peritonitis, enlarging mass, persisting fever and tachycardia, or signs of sepsis, which suggest an abscess or perforation that needs drainage or surgery.

Recent trials suggest that in experienced hands early laparoscopic surgery for appendix mass can be safe and avoids readmission, but this requires skill and equipment that are not universally available; conservative treatment remains the default for most surgeons.`,
        },
        {
          title: `Appendiceal Abscess`,
          content: `- **Small abscesses** (under about 3–5 cm) often resolve with antibiotics alone.
- **Larger abscesses** should be drained, preferably **percutaneously under ultrasound or CT guidance**, combined with antibiotics.
- Where image-guided drainage is unavailable, open extraperitoneal drainage through a lateral incision over the mass is a time-honoured approach, entering the abscess without opening the general peritoneal cavity.
- A **pelvic abscess** may present with diarrhoea, tenesmus and a boggy mass on rectal examination; it can be drained transrectally or transvaginally once it is pointing, or percutaneously.
- Surgery (appendicectomy with drainage) is required for abscesses that fail drainage or are associated with generalised peritonitis.`,
        },
        {
          title: `The Interval Appendicectomy Debate`,
          content: `After successful conservative treatment of an appendix mass or abscess, the traditional practice was interval appendicectomy after about 6–8 weeks to prevent recurrence. Current evidence shows that the recurrence rate after conservative treatment is relatively low (roughly one in ten in pooled analyses, with wide variation between series), so routine interval appendicectomy is no longer mandatory in young patients, provided the patient understands the risk.

However, **appendiceal neoplasms** are found more frequently in adults who present with an appendix mass or abscess than in uncomplicated appendicitis, and the rate rises with age. A Finnish randomised trial (the Peri-Appendicitis Acuta, or PEDAMA, trial), comparing interval appendicectomy with MRI follow-up after periappendicular abscess, was stopped early because of an unexpectedly high rate of neoplasms, all of them in patients over 40 years. For this reason:

- In adults over about 40 years treated non-operatively for a mass or abscess, **follow-up imaging (CT) and colonoscopy** are recommended to exclude caecal or appendiceal tumours, and interval appendicectomy should be strongly considered.
- Interval appendicectomy is indicated for recurrent symptoms or any suspicious imaging findings.
- In children, practice varies; many paediatric surgeons now offer interval appendicectomy selectively.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `After an uncomplicated appendicectomy, patients can eat and drink once awake, mobilise early, and are usually discharged within 24–48 hours with oral analgesia. After complicated appendicitis, recovery is slower and complications are more frequent. Early warning signs to watch for are persisting or recurring fever, tachycardia, ileus beyond three to four days, increasing wound pain and diarrhoea.`,
      subsections: [
        {
          title: `Early Complications`,
          content: `| Complication | Clues | Management |
|---|---|---|
| Surgical site infection | Pain, redness and discharge from the wound, usually on days three to five; commonest after perforated disease | Open the wound, drain pus, culture, dressings; antibiotics only if cellulitis or systemic features |
| Intra-abdominal or pelvic abscess | Swinging fever, ileus, diarrhoea or tenesmus, tender mass on rectal examination, around the end of the first week | Ultrasound or CT; percutaneous or transrectal drainage; antibiotics; relaparotomy if drainage fails |
| Haemorrhage | Shock or falling haemoglobin soon after operation; slipped mesoappendix ligature | Resuscitate; early re-exploration |
| Paralytic ileus | Distension and vomiting, usually after peritonitis | Nasogastric drainage, fluids and electrolytes; exclude abscess if prolonged |
| Faecal fistula | Faecal discharge from the wound or drain site | Usually from a slipped stump ligature, caecal injury, Crohn's disease or tumour; most close with conservative care if there is no distal obstruction, tuberculosis, malignancy or foreign body |
| Pylephlebitis and liver abscess | High swinging fever, rigors, jaundice, tender liver after perforated appendicitis | CT; prolonged intravenous antibiotics; drainage of abscess; anticoagulation is debated |
| Venous thromboembolism | Calf swelling, chest pain, breathlessness | Prophylaxis in higher risk patients; treat if confirmed |

Most surgical site infections after appendicectomy in our setting are related to contamination from perforated disease. Measures that reduce them include timely prophylactic antibiotics, wound protection, removing the appendix in a bag at laparoscopy, careful handling of tissue, and delayed primary closure of heavily contaminated wounds when indicated.`,
        },
        {
          title: `Late Complications`,
          content: `- **Adhesive small bowel obstruction**: more likely after open surgery and after perforated appendicitis; may occur years later.
- **Incisional hernia**: uncommon after muscle-splitting incisions but more frequent after midline laparotomy for peritonitis, especially after wound infection.
- **Right inguinal hernia**: associated in some studies with open appendicectomy, possibly from injury to the ilioinguinal nerve.
- **Stump appendicitis**: inflammation in a residual stump left too long (classically over 5 mm in length), presenting months or years later with symptoms of appendicitis in a patient who "has already had the appendix removed". Leaving a short stump at the first operation prevents it.
- **Tubal infertility in women**: an association with perforated appendicitis in childhood was suggested in older studies; more recent population studies have not confirmed a large effect, but careful pelvic toilet remains good practice.`,
        },
        {
          title: `Mortality and Prognosis`,
          content: `The mortality of uncomplicated appendicitis treated promptly is very low, well under one per thousand in high-income settings. Mortality rises substantially with perforation, generalised peritonitis, delayed presentation, extremes of age and comorbidity. In low- and middle-income countries, international cohort studies such as those of the GlobalSurg Collaborative have shown higher complication and mortality rates after emergency abdominal surgery, including appendicectomy, than in high-income countries, largely related to late presentation and limited perioperative resources. The single most effective way to improve outcomes in our setting is earlier presentation and earlier, decisive treatment, together with careful resuscitation and source control.

The negative appendicectomy rate is an audit measure of diagnostic accuracy. Historically, rates of 15–20% were accepted, higher in young women. With scoring systems and imaging, modern rates in high-income centres are often under 10%. A negative appendicectomy is not harmless: it carries wound, anaesthetic and adhesion risks, so the aim is to minimise it without increasing perforation by excessive delay.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The groups in whom appendicitis is hardest to diagnose are the ones in whom delay is most dangerous. Senior involvement should be early.`,
      subsections: [
        {
          title: `Children`,
          content: `- Appendicitis is the commonest surgical emergency of childhood. In children under five years the history is poor, symptoms are non-specific (irritability, vomiting, fever, refusal to walk), the omentum is short and thin, and perforation rates are high.
- Examine a frightened child gently, often on the parent's lap; watch the child walk, hop or climb onto the bed. Distraction helps distinguish true tenderness.
- Always examine the chest (lower lobe pneumonia), the throat and ears, the hernial orifices and the testes, and test the urine.
- Mesenteric adenitis, gastroenteritis, constipation, urinary tract infection, intussusception (in infants and toddlers) and, in Nigerian practice, typhoid and sickle cell crisis are important differentials.
- Ultrasound is the first-line imaging and the Paediatric Appendicitis Score or AIR score helps stratify risk.
- Fluid resuscitation must be weight-based and careful, and drug doses are calculated per kilogram.
- Laparoscopic and open appendicectomy are both appropriate; the choice depends on skills and equipment.`,
        },
        {
          title: `The Elderly`,
          content: `- Older patients present later, with less pain, little or no fever and sometimes a normal white cell count. Confusion, distension and features of obstruction may dominate.
- Perforation rates are high, partly because of atherosclerosis of the appendicular vessels and delayed presentation.
- The differential includes caecal carcinoma, diverticulitis (including right-sided diverticulitis and sigmoid diverticulitis lying in the right iliac fossa), mesenteric ischaemia, perforated ulcer and leaking aortic aneurysm.
- **CT should be used liberally** to establish the diagnosis and look for malignancy.
- Comorbidities (cardiac, respiratory, renal, diabetes, anticoagulants) must be optimised rapidly without delaying source control.
- After non-operative treatment of a mass or abscess, colonoscopy and interval imaging are essential.`,
        },
        {
          title: `Pregnancy`,
          content: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy. It can occur in any trimester; most series report it most often in the second.

- **Diagnosis is difficult**: nausea, vomiting and abdominal discomfort are common in normal pregnancy; leucocytosis is physiological; the enlarging uterus displaces the appendix and lifts the abdominal wall away from it, so localised peritonism may be absent; pain may be in the right flank or right upper quadrant in late pregnancy.
- Differential diagnosis includes pyelonephritis, ovarian torsion, red degeneration of a fibroid, placental abruption, preterm labour, cholecystitis, and pre-eclampsia with liver involvement.
- **Imaging**: graded-compression ultrasound first; if inconclusive, **MRI without gadolinium**. Low-dose CT may be used if MRI is unavailable and the diagnosis is uncertain, because the radiation risk to the fetus from a single study is small compared with the risk of perforation.
- **Perforation is dangerous for the fetus**: fetal loss is substantially higher with perforated appendicitis than with uncomplicated disease, which is why prompt surgery is favoured over prolonged observation.
- **Surgery**: laparoscopic appendicectomy can be performed safely in all trimesters by experienced surgeons (open entry, insufflation pressures of about 10–15 mmHg as in the SAGES guidance, port positions adjusted to the fundal height, left lateral tilt to avoid aortocaval compression). Open appendicectomy uses an incision over the point of maximal tenderness.
- Involve the obstetric team early, monitor the fetus before and after operation according to gestational age, and consider thromboprophylaxis.
- Non-operative antibiotic treatment is not standard in pregnancy because of the consequences of failure.`,
        },
        {
          title: `Immunocompromised Patients`,
          content: `- In people living with HIV, appendicitis presents in the usual way in most, but signs may be blunted in advanced disease. Opportunistic causes of right iliac fossa pain include cytomegalovirus colitis or appendicitis, tuberculosis, lymphoma and Kaposi sarcoma.
- In patients on chemotherapy or steroids, inflammatory signs are minimal. **Neutropenic enterocolitis (typhlitis)** involves the caecum and is usually managed non-operatively unless there is perforation.
- In diabetics, presentation may be late and complicated disease more common.
- Imaging (CT where available) should be used more freely, and the threshold for senior review lower.`,
        },
      ],
    },
    {
      title: `Appendiceal Tumours Found at Appendicectomy`,
      content: `A small proportion of appendicectomy specimens (generally quoted as about 0.5–1%, rising with age) contain an unexpected neoplasm. Every specimen must therefore go for histology and the result must be reviewed and acted upon. This topic overlaps with tumour surgery, so only the essentials relevant to appendicitis are summarised here.

| Tumour | Key features | Usual management principle |
|---|---|---|
| Neuroendocrine tumour (carcinoid) | Commonest; often at the tip; young patients | Under 1 cm at the tip with no adverse features: appendicectomy is enough. Over 2 cm, at the base, or with adverse histology: right hemicolectomy is generally advised. 1–2 cm: individualised with multidisciplinary review |
| Low-grade appendiceal mucinous neoplasm (LAMN) and mucocele | Distended, mucus-filled appendix; may be seen on imaging | Remove intact without rupture, to avoid pseudomyxoma peritonei; specialist referral |
| Adenocarcinoma | Older patients; may present as appendicitis or mass | Right hemicolectomy and staging, with oncology input |
| Goblet cell adenocarcinoma | Aggressive variant | Right hemicolectomy usually advised |

Management after an incidental finding should be discussed in a multidisciplinary meeting, and the patient must be told the result and followed up.`,
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on appendicitis comes from high-income settings where CT is easily available, patients present early and laparoscopy is standard. The principles are universal, but their application in a Nigerian teaching hospital or district hospital needs adaptation.`,
      subsections: [
        {
          title: `Diagnosis Without CT`,
          content: `- A careful history, a full examination and **repeated examination by the same clinician** remain the strongest diagnostic tools.
- Use a scoring system routinely. The Alvarado score needs only a full blood count; the AIR score is better when CRP is available.
- Use ultrasound as the main imaging test, ideally performed or reviewed by someone experienced in looking for the appendix. Surgeon-performed ultrasound is a skill worth acquiring.
- Request a pregnancy test in every woman of reproductive age, and consider a chest radiograph when typhoid perforation or a perforated ulcer is possible.
- Do not let lack of imaging cause dangerous delay; in a patient with clear clinical appendicitis, operate.`,
        },
        {
          title: `Treatment Choices With Limited Resources`,
          content: `- **Open appendicectomy** under spinal or general anaesthesia, well performed, has excellent results and is the appropriate operation where laparoscopy is not available or not affordable.
- **Antibiotic choice** should be guided by local availability, cost and antibiograms. Ceftriaxone with metronidazole is widely used; avoid prolonged, unnecessary courses, which add cost and drive resistance.
- **Non-operative treatment** of uncomplicated appendicitis is attractive where theatre access is limited, but it was tested in trials with CT confirmation and reliable follow-up. Without imaging to exclude complicated disease and appendicolith, and without assured access for readmission, its safety is less certain; decisions should be individual, informed and senior.
- **Appendix mass** management by the conservative regimen is particularly suitable where image-guided drainage is unavailable; the surgeon should be ready to perform open extraperitoneal drainage of an abscess.
- **Wound management**: where contamination is heavy and surgical site infection rates are high, delayed primary closure or secondary closure of the skin is reasonable.
- **Financial barriers**: pre-operative deposits and the cost of drugs and consumables delay surgery. Clear communication with families, early involvement of social welfare units and use of health insurance schemes where available reduce dangerous delays.`,
        },
        {
          title: `Reducing Late Presentation`,
          content: `- Public education on the danger of abdominal pain with vomiting and fever that does not settle within a day.
- Engagement with patent medicine vendors and primary health care workers, encouraging early referral rather than repeated analgesics and antibiotics.
- Clear referral pathways from primary and secondary facilities to hospitals with surgical capacity.
- Departmental audit of time from onset to hospital, time from admission to theatre, perforation rate, negative appendicectomy rate and surgical site infection rate, with feedback to staff.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Acute appendicitis is the commonest acute surgical abdominal condition worldwide and a leading cause of emergency abdominal surgery in Nigerian teaching hospitals, where late presentation and perforation are common.`,
    `The base of the appendix lies where the three taeniae coli converge; the appendicular artery, a branch of the ileocolic artery, is an end artery, which explains gangrene and antimesenteric perforation.`,
    `Pain begins periumbilically (visceral, T10) and migrates to the right iliac fossa when the parietal peritoneum becomes involved; migration, anorexia and localised tenderness are the most useful features.`,
    `Retrocaecal and pelvic appendicitis present atypically, with flank pain and a psoas sign, or with urinary and rectal symptoms and few abdominal signs.`,
    `A pregnancy test is mandatory in every woman of reproductive age with right iliac fossa pain.`,
    `Scoring systems (Alvarado, AIR, Adult Appendicitis Score, Paediatric Appendicitis Score) are best used to identify low-risk patients and to select intermediate-risk patients for imaging.`,
    `Ultrasound is first-line in children and pregnancy; CT is the most accurate test in adults and should be used liberally in older patients; MRI is second-line in pregnancy. A non-visualised appendix on ultrasound does not exclude appendicitis.`,
    `Appendicectomy, open or laparoscopic, is the standard treatment; antibiotics alone are an option for selected, informed adults with imaging-confirmed uncomplicated appendicitis without an appendicolith.`,
    `Give a single prophylactic dose of antibiotics before every appendicectomy; no postoperative antibiotics are needed for uncomplicated disease, and 3–5 days usually suffice after source control of complicated disease.`,
    `An appendix mass is usually treated conservatively; an abscess is drained, ideally percutaneously; adults over about 40 need colonoscopy and imaging afterwards to exclude neoplasm.`,
    `Every appendix should be sent for histology, because neuroendocrine tumours, mucinous neoplasms, adenocarcinoma, tuberculosis and parasites are found unexpectedly.`,
    `Fever and ileus persisting around the end of the first postoperative week after perforated appendicitis suggest a pelvic or intra-abdominal abscess until proven otherwise.`,
  ],

  examTips: [
    `In the long or short case, always state the patient's age and sex first and give a differential diagnosis tailored to them, including pregnancy-related causes in women and typhoid perforation in febrile patients.`,
    `Know the Alvarado (MANTRELS) score by heart, including which items score two points (right iliac fossa tenderness and leucocytosis), and be able to state the limitations of scoring systems.`,
    `Be ready to describe the steps of open appendicectomy, including the layers of a muscle-splitting incision, how to find the base by following the taeniae, and how to perform a retrograde appendicectomy.`,
    `Part II candidates should be able to discuss the APPAC and CODA trials critically: what population was studied, what proportion avoided surgery, and why an appendicolith predicts failure.`,
    `Distinguish clearly between appendix mass, appendiceal abscess and generalised peritonitis, because examiners test whether you will operate on the first, drain the second and resuscitate then operate on the third.`,
    `When asked what to do with a normal appendix at operation, describe the systematic search (terminal ileum for Meckel's diverticulum, mesenteric nodes, pelvic organs, gallbladder, duodenum) before deciding about the appendix.`,
    `Be able to outline the management of appendicitis in pregnancy, including imaging choice and the effect of perforation on fetal outcome.`,
  ],

  clinicalPearls: [
    `A hungry patient rarely has appendicitis; true anorexia is one of the most consistent symptoms, although children can surprise you.`,
    `Vomiting before pain suggests gastroenteritis or obstruction; in appendicitis, pain almost always comes first.`,
    `Ask the patient to cough, or tap gently over the right iliac fossa: percussion and cough tenderness tell you about peritonism without the cruelty of deep rebound testing.`,
    `If the tip of a retrocaecal appendix cannot be found, follow the taeniae to the base, divide the base first and work retrograde up the mesoappendix.`,
    `Mild pyuria is common in appendicitis because the inflamed appendix lies near the ureter or bladder; do not discharge a patient with peritonism as "urinary tract infection" on dipstick alone.`,
    `A patient who received antibiotics from a patent medicine store may arrive with a smouldering appendix mass rather than classical signs; feel carefully for a mass and image it.`,
    `Fever, diarrhoea and tenesmus a week after appendicectomy for perforation point to a pelvic abscess; a rectal examination may find it before any scan.`,
    `In an older patient with "appendicitis", think of caecal carcinoma; get a CT and, after recovery from a mass or abscess, a colonoscopy.`,
  ],

  commonMistakes: [
    `Failing to do a pregnancy test in a woman of reproductive age, and so missing an ectopic pregnancy or exposing a fetus to inappropriate imaging or drugs.`,
    `Treating a negative or non-visualised ultrasound as proof that the patient does not have appendicitis, rather than reassessing clinically and imaging further.`,
    `Withholding analgesia "so as not to mask the signs"; adequate analgesia does not impair diagnostic accuracy and is a basic duty of care.`,
    `Operating on a stable appendix mass early without the necessary skill, leading to caecal injury, ileocaecal resection or faecal fistula.`,
    `Continuing antibiotics for a week or more after appendicectomy for uncomplicated disease, or for complicated disease after adequate source control, instead of investigating persistent fever for a collection.`,
    `Missing typhoid ileal perforation in a febrile patient with right-sided peritonitis, and performing a gridiron incision when a midline laparotomy was needed.`,
    `Not sending the appendix for histology, or not reviewing the result, and so missing a neuroendocrine tumour or mucinous neoplasm that needs further treatment.`,
    `Leaving a long appendiceal stump, which predisposes to stump appendicitis years later.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the vermiform appendix.`,
    `Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15:27.`,
    `Bhangu A, Søreide K, Di Saverio S, Assarsson JH, Drake FT. Acute appendicitis: modern understanding of pathogenesis, diagnosis, and management. Lancet. 2015;386(10000):1278–1287.`,
    `Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557–564.`,
    `Andersson M, Andersson RE. The appendicitis inflammatory response score: a tool for the diagnosis of acute appendicitis that outperforms the Alvarado score. World J Surg. 2008;32(8):1843–1849.`,
    `Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877–881.`,
    `RIFT Study Group on behalf of the West Midlands Research Collaborative. Evaluation of appendicitis risk prediction models in adults with suspected appendicitis. Br J Surg. 2020;107(1):73–86.`,
    `Salminen P, Paajanen H, Rautio T, et al. Antibiotic therapy vs appendectomy for treatment of uncomplicated acute appendicitis: the APPAC randomized clinical trial. JAMA. 2015;313(23):2340–2348.`,
    `Salminen P, Tuominen R, Paajanen H, et al. Five-year follow-up of antibiotic therapy for uncomplicated acute appendicitis in the APPAC randomized clinical trial. JAMA. 2018;320(12):1259–1265.`,
    `CODA Collaborative. A randomized trial comparing antibiotics with appendectomy for appendicitis. N Engl J Med. 2020;383(20):1907–1919.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Jaschinski T, Mosch CG, Eikermann M, Neugebauer EA, Sauerland S. Laparoscopic versus open surgery for suspected appendicitis. Cochrane Database Syst Rev. 2018;11:CD001546.`,
    `Gorter RR, Eker HH, Gorter-Stam MA, et al. Diagnosis and management of acute appendicitis. EAES consensus development conference 2015. Surg Endosc. 2016;30(11):4668–4690.`,
    `Ferris M, Quan S, Kaplan BS, et al. The global incidence of appendicitis: a systematic review of population-based studies. Ann Surg. 2017;266(2):237–241.`,
    `GlobalSurg Collaborative. Mortality of emergency abdominal surgery in high-, middle- and low-income countries. Br J Surg. 2016;103(8):971–988.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 22-year-old man presents with 18 hours of periumbilical pain that has moved to the right iliac fossa, with anorexia and one episode of vomiting. Temperature is 37.8 °C. He has tenderness and guarding at McBurney's point and percussion tenderness. White cell count is 14 ×10⁹/L with 82% neutrophils. What is the most appropriate next step?`,
      options: [
        `Discharge with oral antibiotics and review in 48 hours`,
        `Request contrast-enhanced CT before any decision is made`,
        `Proceed to appendicectomy after prophylactic antibiotics`,
        `Admit for 48 hours of observation without antibiotics`,
        `Arrange colonoscopy to exclude a caecal tumour`,
      ],
      correctAnswer: 2,
      explanation: `This young man has an Alvarado score of 10 (migration, anorexia, vomiting, right iliac fossa tenderness, rebound equivalent, fever, leucocytosis and left shift), placing him at high risk. The WSES guidelines accept proceeding to surgery without imaging in young men at high risk. CT would be reasonable where easily available, but it is not required before any decision and may delay treatment. Discharge with oral antibiotics is unsafe without confirmed uncomplicated disease and follow-up. Passive observation without antibiotics risks perforation. Colonoscopy has no role in a young man with acute appendicitis.`,
    },
    {
      id: 'q2',
      question: `A 26-year-old woman presents with lower abdominal pain, more on the right, for one day. She has nausea and a temperature of 37.6 °C. Her last menstrual period was seven weeks ago. She has right iliac fossa tenderness. What is the most important initial investigation?`,
      options: [
        `Urine or serum pregnancy test`,
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `Widal test`,
        `Erect chest radiograph`,
        `Serum amylase`,
      ],
      correctAnswer: 0,
      explanation: `A pregnancy test is mandatory in every woman of reproductive age with abdominal pain, and seven weeks of amenorrhoea makes ectopic pregnancy a life-threatening possibility. The result determines the differential diagnosis, the safety of imaging and the choice of drugs. CT should not be performed before pregnancy has been excluded. The Widal test is unreliable and does not help here. An erect chest film looks for free gas, which is not the priority. Amylase is relevant to pancreatitis, which does not fit this picture.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old man has right flank pain and fever for two days. Anterior abdominal tenderness is slight, but he lies with the right hip flexed and has pain on extension of the right hip while lying on his left side. Urinalysis shows 10–15 white cells per high-power field and no nitrites. What is the most likely position of the inflamed appendix?`,
      options: [
        `Pelvic`,
        `Pre-ileal`,
        `Subcaecal`,
        `Retrocaecal`,
        `Paracaecal`,
      ],
      correctAnswer: 3,
      explanation: `A positive psoas sign (pain on hip extension) with flank pain and little anterior tenderness indicates a retrocaecal appendix lying on the psoas muscle. Mild pyuria without nitrites is typical of ureteric irritation by an adjacent inflamed appendix, not infection. A pelvic appendix gives suprapubic pain, urinary or rectal symptoms and a positive obturator sign. A subcaecal appendix gives classical anterior right iliac fossa tenderness. Pre-ileal appendicitis tends to cause vomiting and diarrhoea, and paracaecal disease gives lateral anterior tenderness.`,
    },
    {
      id: 'q4',
      question: `An 8-year-old girl has had abdominal pain for one day. She is haemodynamically stable, with a Paediatric Appendicitis Score of 6 points. Which is the most appropriate imaging investigation?`,
      options: [
        `Contrast-enhanced CT of the abdomen`,
        `Graded-compression abdominal ultrasound`,
        `Plain abdominal radiograph`,
        `MRI of the abdomen with gadolinium`,
        `Barium enema`,
      ],
      correctAnswer: 1,
      explanation: `In children with an intermediate score, ultrasound is the first-line imaging test because it avoids ionising radiation, is widely available and also assesses the ovaries and mesenteric nodes. CT is accurate but carries a radiation burden that is particularly undesirable in children, and should be reserved for inconclusive cases. A plain radiograph rarely contributes. MRI is a second-line option, and gadolinium is unnecessary for appendicitis. Barium enema is an obsolete test for appendicitis and could be dangerous if the appendix has perforated.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old woman is 24 weeks pregnant and has right-sided abdominal pain, vomiting and a temperature of 38 °C. Ultrasound does not visualise the appendix and shows no obstetric cause. She remains tender in the right flank. What is the best next investigation?`,
      options: [
        `Standard-dose contrast-enhanced CT`,
        `Repeat ultrasound in one week`,
        `Diagnostic peritoneal lavage`,
        `Plain abdominal radiograph`,
        `MRI of the abdomen without gadolinium`,
      ],
      correctAnswer: 4,
      explanation: `When ultrasound is inconclusive in pregnancy, MRI without gadolinium is the recommended second-line test: it is accurate and involves no ionising radiation. Low-dose CT may be used when MRI is unavailable, but standard-dose CT is not first choice in pregnancy. Waiting a week is dangerous because perforation markedly increases fetal loss. Diagnostic peritoneal lavage has no place here. A plain radiograph exposes the fetus to radiation and gives almost no information about the appendix.`,
    },
    {
      id: 'q6',
      question: `A 28-year-old man has imaging-confirmed uncomplicated appendicitis on CT with an appendicolith of 7 mm. He asks to be treated with antibiotics alone to avoid an operation. What is the most appropriate advice?`,
      options: [
        `Antibiotics alone carry a higher risk of failure and complications with an appendicolith, so appendicectomy is advised`,
        `Antibiotics alone are equally effective whether or not an appendicolith is present`,
        `An appendicolith is a contraindication to any surgery and should be treated with antibiotics`,
        `He should have percutaneous drainage of the appendix followed by antibiotics`,
        `He should have an interval appendicectomy after eight weeks of oral antibiotics`,
      ],
      correctAnswer: 0,
      explanation: `In the CODA trial, patients with an appendicolith treated with antibiotics had a higher rate of later appendicectomy and more complications. Guidelines therefore recommend appendicectomy for these patients, although an informed adult may still choose otherwise. It is incorrect that antibiotics are equally effective regardless of appendicolith. An appendicolith is not a contraindication to surgery; it is a reason to favour it. Percutaneous drainage applies to abscesses, not uncomplicated disease. Interval appendicectomy follows treatment of a mass or abscess, not uncomplicated appendicitis.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man presents on the fifth day of right iliac fossa pain after taking antibiotics bought from a patent medicine store. He is febrile at 37.9 °C, pulse 92 per minute, and has a tender, well-defined 6 cm mass in the right iliac fossa without generalised peritonitis. Ultrasound shows an inflammatory mass without a drainable collection. What is the best initial management?`,
      options: [
        `Immediate laparotomy and right hemicolectomy`,
        `Immediate open appendicectomy through a gridiron incision`,
        `Intravenous antibiotics, fluids and close monitoring of the mass`,
        `Percutaneous drainage of the mass`,
        `Discharge on oral analgesics with outpatient review`,
      ],
      correctAnswer: 2,
      explanation: `This is an appendix mass (phlegmon) in a stable patient, best managed conservatively with intravenous antibiotics, fluids, analgesia and monitoring of the size of the mass, temperature and pulse. Early surgery in inexperienced hands risks caecal injury, an unnecessary right hemicolectomy and faecal fistula. Percutaneous drainage requires a drainable collection, which is absent. Discharging him is unsafe while he is febrile with an active inflammatory mass. Because he is 40, colonoscopy and imaging should follow recovery to exclude neoplasm.`,
    },
    {
      id: 'q8',
      question: `A 19-year-old man has open appendicectomy for a perforated appendix with local pus. On the seventh postoperative day he has a swinging fever, diarrhoea and tenesmus. The wound looks healthy. What is the most likely diagnosis?`,
      options: [
        `Clostridioides difficile colitis`,
        `Stump appendicitis`,
        `Adhesive small bowel obstruction`,
        `Urinary tract infection`,
        `Pelvic abscess`,
      ],
      correctAnswer: 4,
      explanation: `Swinging fever about a week after surgery for perforated appendicitis, with diarrhoea and tenesmus from rectal irritation, is the classical presentation of a pelvic abscess. Rectal examination may reveal a tender, boggy mass, and ultrasound or CT confirms it. Clostridioides difficile colitis can cause fever and diarrhoea after antibiotics but does not usually cause tenesmus with a swinging fever pattern, and should be tested for if the scan is negative. Stump appendicitis occurs months to years later. Obstruction causes vomiting and distension, not diarrhoea.`,
    },
    {
      id: 'q9',
      question: `During open appendicectomy for suspected appendicitis in a 20-year-old man, the appendix looks normal. What is the most appropriate next step?`,
      options: [
        `Close the abdomen immediately and observe`,
        `Inspect about 60 cm of terminal ileum, the mesentery and the pelvic organs for another cause`,
        `Perform a right hemicolectomy`,
        `Convert to a full midline laparotomy in every case`,
        `Leave a drain in the pelvis and close`,
      ],
      correctAnswer: 1,
      explanation: `When the appendix looks normal, the surgeon must search systematically for another cause: Meckel's diverticulum, terminal ileitis or typhoid ulceration in the ileum, mesenteric adenitis, and pelvic pathology. If nothing else is found, removing the appendix is generally recommended. Closing without looking may miss treatable disease. A right hemicolectomy is a major unindicated operation. A midline laparotomy is required only if findings suggest pathology that cannot be dealt with through the incision. A drain is not needed and does not answer the diagnostic question.`,
    },
    {
      id: 'q10',
      question: `A 17-year-old male student presents with ten days of fever and headache, followed by sudden generalised abdominal pain. Pulse is 96 per minute despite a temperature of 39.4 °C. The abdomen is rigid with generalised tenderness. Erect chest radiograph shows free gas under the diaphragm. What is the most likely diagnosis?`,
      options: [
        `Perforated appendicitis`,
        `Mesenteric adenitis`,
        `Perforated duodenal ulcer`,
        `Typhoid ileal perforation`,
        `Ruptured ectopic pregnancy`,
      ],
      correctAnswer: 3,
      explanation: `A prolonged febrile illness with headache followed by sudden peritonitis, relative bradycardia and free gas is typical of typhoid ileal perforation, a common surgical emergency in Nigeria. Treatment is resuscitation and laparotomy through a midline incision. Perforated appendicitis usually has a shorter history, and free gas is uncommon. A perforated duodenal ulcer causes sudden epigastric pain without a prolonged febrile prodrome. Mesenteric adenitis does not cause generalised peritonitis or free gas. Ectopic pregnancy is impossible in a male patient.`,
    },
    {
      id: 'q11',
      question: `A 25-year-old man has an Alvarado score of 4 after 12 hours of mild right iliac fossa pain. He is well, afebrile and eating, with mild tenderness and no peritonism. His white cell count and CRP are normal. What is the most appropriate management?`,
      options: [
        `Immediate diagnostic laparoscopy`,
        `Discharge with clear advice to return if the pain worsens, or short observation`,
        `Contrast-enhanced CT before discharge`,
        `Start intravenous antibiotics and admit for five days`,
        `Open appendicectomy the next morning`,
      ],
      correctAnswer: 1,
      explanation: `A low score with normal inflammatory markers places this patient at low risk, and scoring systems are most useful precisely for safely identifying such patients. He can be discharged with clear safety-netting advice or observed briefly. Immediate laparoscopy or appendicectomy would likely be negative and carries avoidable morbidity. CT in every low-risk young patient adds radiation and cost without benefit. Admitting for intravenous antibiotics treats a disease that probably is not present and may mask a later diagnosis.`,
    },
    {
      id: 'q12',
      question: `A 23-year-old woman undergoes appendicectomy for uncomplicated acute appendicitis. At operation the appendix is inflamed but not gangrenous or perforated. Which antibiotic plan is most appropriate?`,
      options: [
        `Intravenous ceftriaxone and metronidazole for five days after surgery`,
        `Oral ciprofloxacin and metronidazole for seven days after discharge`,
        `No antibiotics before or after surgery`,
        `Intravenous antibiotics until the white cell count normalises`,
        `A single prophylactic dose before incision and no postoperative antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `In uncomplicated appendicitis, a single prophylactic dose given within 60 minutes before incision reduces surgical site infection, and further antibiotics after operation provide no additional benefit. A five-day intravenous or seven-day oral course is unnecessary, adds cost and promotes resistance. Omitting prophylaxis increases wound infection. Continuing antibiotics until the white cell count normalises has no evidence base and prolongs hospital stay needlessly. Postoperative courses are reserved for complicated disease, typically 3–5 days after source control.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old woman is successfully treated non-operatively for a 4 cm periappendiceal abscess with percutaneous drainage and antibiotics. She is now well. What is the most important next step in her follow-up?`,
      options: [
        `Colonoscopy and follow-up CT to exclude neoplasm`,
        `No further follow-up is needed`,
        `Immediate right hemicolectomy`,
        `Long-term prophylactic oral antibiotics`,
        `Repeat ultrasound every month for a year`,
      ],
      correctAnswer: 0,
      explanation: `Appendiceal and caecal neoplasms are found more often in adults presenting with a periappendiceal abscess, and the risk rises with age; the PEDAMA trial was stopped early because of a high neoplasm rate. Colonoscopy and interval CT are therefore essential, and interval appendicectomy should be considered. Omitting follow-up risks missing a cancer. An immediate hemicolectomy without a diagnosis is excessive. Prophylactic antibiotics have no role. Monthly ultrasound neither excludes neoplasm reliably nor prevents recurrence.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old boy has had fever, vomiting and irritability for three days and now has a distended, diffusely tender abdomen. His mother says he has refused to walk since yesterday. What best explains why perforation and generalised peritonitis are more common in this age group?`,
      options: [
        `The appendix has more lymphoid tissue than in adolescents`,
        `Faecoliths are much more common in young children`,
        `The omentum is short and thin and the history is unreliable, so diagnosis is late and infection is not walled off`,
        `The appendicular artery has more collateral branches in children`,
        `The appendix is usually in the pelvic position in children`,
      ],
      correctAnswer: 2,
      explanation: `In children under five, the short, thin omentum cannot wall off a perforation, and non-specific symptoms with an unreliable history delay diagnosis, so generalised peritonitis is common. Lymphoid tissue actually peaks in adolescence, not early childhood. Faecoliths are commoner in adults. The appendicular artery is an end artery at all ages, which favours gangrene rather than protects against it. There is no consistent predominance of the pelvic position in young children that would explain the high perforation rate.`,
    },
    {
      id: 'q15',
      question: `During laparoscopic appendicectomy in a 32-year-old man, the base of the appendix is found to be necrotic, but the surrounding caecal wall is healthy. What is the best way to secure the base?`,
      options: [
        `Two endoloops placed on the necrotic base`,
        `Leave the base open and place a drain`,
        `Immediate conversion to right hemicolectomy`,
        `A linear stapler across healthy caecum just beyond the base`,
        `Diathermy coagulation of the base without ligation`,
      ],
      correctAnswer: 3,
      explanation: `With base necrosis (WSES laparoscopic grade 2B), endoloops may cut through friable tissue and lead to stump leak and faecal fistula. A linear stapler fired across healthy caecum just beyond the base gives a secure closure. Leaving the base open is dangerous. Right hemicolectomy is excessive when the caecum is healthy; limited resection is reserved for extensive caecal involvement. Diathermy alone does not seal the lumen and risks leak and thermal injury to the caecum.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old man has emergency laparotomy for perforated appendicitis with generalised purulent peritonitis. The appendix is removed, the peritoneum is lavaged and source control is complete. He is improving. What is the most appropriate duration of postoperative antibiotics?`,
      options: [
        `A single dose only`,
        `Until the drains stop draining`,
        `Fourteen days of intravenous therapy`,
        `Until the patient is discharged, however long that takes`,
        `About four days, then stop if he is clinically well`,
      ],
      correctAnswer: 4,
      explanation: `The STOP-IT trial showed that about four days of antibiotics after adequate source control in complicated intra-abdominal infection gave outcomes similar to longer courses, and WSES suggests 3–5 days in adults. A single dose is insufficient for established peritonitis. Linking antibiotic duration to drain output or discharge has no evidence base and prolongs exposure. Fourteen days of intravenous treatment adds cost, line complications and resistance. Persistent fever after the course should prompt imaging for a collection.`,
    },
    {
      id: 'q17',
      question: `A 29-year-old woman presents with bilateral lower abdominal pain for three days, a temperature of 38.6 °C and a purulent vaginal discharge. Pregnancy test is negative. There is bilateral lower abdominal tenderness and cervical excitation tenderness on vaginal examination. What is the most likely diagnosis?`,
      options: [
        `Acute appendicitis`,
        `Pelvic inflammatory disease`,
        `Ruptured ectopic pregnancy`,
        `Torsion of a right ovarian cyst`,
        `Right ureteric colic`,
      ],
      correctAnswer: 1,
      explanation: `Bilateral lower abdominal pain, higher fever, purulent vaginal discharge and cervical excitation tenderness with a negative pregnancy test point to pelvic inflammatory disease, which is treated with antibiotics rather than surgery. Appendicitis is usually unilateral, with lower fever, and without discharge, although a pelvic appendix can cause some cervical tenderness. Ectopic pregnancy is excluded by the negative test. Ovarian torsion causes sudden severe unilateral pain. Ureteric colic causes loin-to-groin pain and haematuria.`,
    },
    {
      id: 'q18',
      question: `A 34-year-old man presents with fever, rigors and jaundice on the sixth day after appendicectomy for gangrenous, perforated appendicitis. The liver is tender. CT shows thrombus in the superior mesenteric vein extending into the portal vein, with small liver abscesses. What is the diagnosis?`,
      options: [
        `Pylephlebitis (septic thrombophlebitis of the portal system)`,
        `Acute viral hepatitis`,
        `Acute cholecystitis`,
        `Drug-induced cholestasis`,
        `Subphrenic abscess alone`,
      ],
      correctAnswer: 0,
      explanation: `The appendix drains through the ileocolic and superior mesenteric veins to the portal vein, so infection can spread as septic portal vein thrombophlebitis (pylephlebitis), producing fever, rigors, jaundice and liver abscesses. It requires prolonged intravenous antibiotics and drainage of significant abscesses. Viral hepatitis does not cause portal thrombosis. Acute cholecystitis gives right upper quadrant pain and gallbladder findings. Drug-induced cholestasis is not associated with rigors or portal thrombus. A subphrenic abscess alone would not explain the venous thrombus.`,
    },
    {
      id: 'q19',
      question: `Histology after appendicectomy in a 21-year-old woman shows a 0.8 cm well-differentiated neuroendocrine tumour at the tip of the appendix with clear margins and no lymphovascular or mesoappendiceal invasion. What is the most appropriate further management?`,
      options: [
        `Right hemicolectomy`,
        `Chemotherapy`,
        `Radiotherapy to the right iliac fossa`,
        `No further surgery; inform the patient and arrange appropriate follow-up`,
        `Total colectomy`,
      ],
      correctAnswer: 3,
      explanation: `A neuroendocrine tumour under 1 cm at the tip, completely excised without adverse histological features, is adequately treated by appendicectomy, and the risk of metastasis is very low. The patient must be told and followed up according to multidisciplinary advice. Right hemicolectomy is generally reserved for tumours over 2 cm, at the base or with adverse features. Chemotherapy and radiotherapy have no role for this small, completely excised tumour. Total colectomy is grossly excessive.`,
    },
    {
      id: 'q20',
      question: `A 70-year-old man presents with three days of vague lower abdominal pain, mild distension and a temperature of 37.4 °C. White cell count is 9 ×10⁹/L. He has tenderness and a vague fullness in the right iliac fossa. What is the most appropriate investigation?`,
      options: [
        `Plain abdominal radiograph`,
        `Discharge and outpatient ultrasound`,
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `Barium enema`,
        `Diagnostic peritoneal lavage`,
      ],
      correctAnswer: 2,
      explanation: `Elderly patients present atypically, with minimal fever and often a normal white cell count, and have high rates of perforation and underlying malignancy. CT is recommended to confirm appendicitis, detect complicated disease and look for alternative diagnoses such as caecal carcinoma or diverticulitis. A plain radiograph is rarely helpful. Discharging him risks missing a perforation. Barium enema is outdated and contraindicated in suspected perforation. Diagnostic peritoneal lavage is a trauma tool and does not identify the cause.`,
    },
    {
      id: 'q21',
      question: `You are performing open appendicectomy through a Lanz incision on a 27-year-old man. The caecum is delivered, but the appendix is retrocaecal and its tip is densely adherent and cannot be seen. What is the most appropriate technique?`,
      options: [
        `Follow the taeniae to the base, divide and ligate the base first, then divide the mesoappendix towards the tip (retrograde appendicectomy)`,
        `Pull firmly on the caecum until the tip is avulsed free`,
        `Abandon the procedure and treat with antibiotics`,
        `Perform a right hemicolectomy`,
        `Leave the appendix in situ and place a drain`,
      ],
      correctAnswer: 0,
      explanation: `The base is found reliably by following the taeniae, and when the tip is inaccessible a retrograde appendicectomy (dividing the base first and working up the mesoappendix) allows safe removal. The incision can also be extended laterally if needed. Forceful traction risks tearing the appendix or caecum and bleeding from the mesoappendix. Abandoning the procedure leaves an inflamed appendix in place. Right hemicolectomy is unnecessary for a technically difficult benign appendix. Leaving the appendix with a drain risks ongoing sepsis.`,
    },
    {
      id: 'q22',
      question: `A 31-year-old woman has had two days of right iliac fossa pain. Pregnancy test is negative. Graded-compression ultrasound shows normal ovaries but does not visualise the appendix. Her Alvarado score is 6 and CRP is 45 mg/L. She still has localised tenderness. What is the most appropriate next step?`,
      options: [
        `Discharge because ultrasound has excluded appendicitis`,
        `Start oral antibiotics and discharge`,
        `Perform an urgent right hemicolectomy`,
        `Arrange barium follow-through`,
        `Admit for active observation and request CT or diagnostic laparoscopy if signs persist`,
      ],
      correctAnswer: 4,
      explanation: `A non-visualised appendix on ultrasound does not exclude appendicitis. With an intermediate score, raised CRP and persisting localised tenderness, she needs admission, repeated clinical assessment, and further imaging with CT or, especially in a woman of reproductive age with diagnostic uncertainty, diagnostic laparoscopy. Discharging her on the basis of the scan is a common and dangerous error. Oral antibiotics without a diagnosis may mask evolving disease. Hemicolectomy is unjustified. Barium studies have no role in acute appendicitis.`,
    },
    {
      id: 'q23',
      question: `Three years after an appendicectomy, a 38-year-old man presents with migratory right iliac fossa pain, fever and leucocytosis. CT shows an inflamed tubular structure about 1.5 cm long arising from the caecum. What is the most likely diagnosis?`,
      options: [
        `Meckel's diverticulitis`,
        `Caecal diverticulitis`,
        `Mesenteric adenitis`,
        `Stump appendicitis`,
        `Crohn's disease of the terminal ileum`,
      ],
      correctAnswer: 3,
      explanation: `Stump appendicitis is inflammation of a residual appendiceal stump left too long at the previous operation, and presents like ordinary appendicitis, often with delay because the history of appendicectomy misleads the clinician. CT showing an inflamed tubular structure at the caecal base confirms it; treatment is completion appendicectomy. Meckel's diverticulum arises from the ileum, not the caecum. Caecal diverticulitis is an outpouching of the caecal wall rather than a tubular stump. Mesenteric adenitis and Crohn's disease do not produce this appearance.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old woman, 18 weeks pregnant, has a confirmed diagnosis of acute appendicitis on ultrasound. She is haemodynamically stable. What is the most appropriate management?`,
      options: [
        `Antibiotics alone, with surgery postponed until after delivery`,
        `Prompt appendicectomy, laparoscopic or open, with obstetric involvement`,
        `Observation without antibiotics until the second trimester ends`,
        `Termination of pregnancy followed by appendicectomy`,
        `Percutaneous drainage of the appendix`,
      ],
      correctAnswer: 1,
      explanation: `Appendicitis in pregnancy should be treated promptly with appendicectomy, because perforation greatly increases fetal loss. Laparoscopic appendicectomy is safe in all trimesters in experienced hands, with open entry, adjusted port positions and left lateral tilt; open surgery is an alternative. Antibiotics alone are not standard in pregnancy because failure carries serious consequences. Observation without treatment risks perforation. Termination of pregnancy is not indicated. Percutaneous drainage is for abscesses, not uncomplicated appendicitis.`,
    },
    {
      id: 'q25',
      question: `A 24-year-old man presents with four days of abdominal pain. He is confused, pulse 128 per minute, blood pressure 88/50 mmHg, with generalised guarding and rigidity. The working diagnosis is perforated appendicitis with generalised peritonitis. What should be done first?`,
      options: [
        `Immediate appendicectomy through a gridiron incision`,
        `Contrast-enhanced CT to confirm the diagnosis before any treatment`,
        `Resuscitation with intravenous fluids, oxygen, urinary catheter and broad-spectrum intravenous antibiotics, then early laparotomy`,
        `Conservative treatment with antibiotics alone for 48 hours`,
        `Percutaneous drainage of the peritoneal cavity`,
      ],
      correctAnswer: 2,
      explanation: `This patient is in septic shock from generalised peritonitis. The priority is immediate resuscitation (oxygen, fluid boluses, urinary catheter, blood tests including lactate) and early broad-spectrum antibiotics, followed by laparotomy for source control as soon as he is adequately resuscitated. Operating before resuscitation increases anaesthetic and surgical risk, and a gridiron incision is inadequate for generalised contamination. Sending an unstable patient to CT delays treatment. Antibiotics alone cannot control generalised peritonitis, and percutaneous drainage is for localised abscesses.`,
    },
  ],
};

export default article;
