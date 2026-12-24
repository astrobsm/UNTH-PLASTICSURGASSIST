import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Acute Appendicitis: Diagnosis and Management',

  overview: `Acute appendicitis is the commonest surgical emergency of the abdomen in most of the world, and it is the condition on which every surgical trainee learns the craft of emergency general surgery. It is where you first learn to take a history that follows the evolution of pain, to examine an abdomen gently and systematically, to weigh a clinical picture against a scoring system and an ultrasound report, to consent a frightened patient at night, and to perform, or assist at, your first laparotomy-type operation. It is also a condition in which delay kills: a young adult with an inflamed appendix who is sent home with "gastritis" or "typhoid" may return two days later with generalised peritonitis, septic shock and a long stay in hospital.

The classic presentation (central abdominal pain that moves to the right iliac fossa, followed by anorexia, nausea and low-grade fever) is seen in only about half of patients. The rest present atypically because of the position of the appendix, the age of the patient, pregnancy, immunosuppression, or prior self-medication with analgesics and antibiotics, which is very common in our setting. The diagnosis therefore remains primarily clinical, supported by simple blood tests, validated scores and targeted imaging, and it must always be held against a long list of differential diagnoses, particularly in women of reproductive age and in children.

Management has changed considerably in the last two decades. Laparoscopic appendicectomy has become the standard in well-resourced centres; randomised trials have shown that antibiotics alone can treat selected uncomplicated cases; postoperative antibiotics for complicated appendicitis can be short; and imaging has reduced negative appendicectomy rates. In much of Nigeria and West Africa, however, open appendicectomy through a gridiron or Lanz incision remains the workhorse operation, imaging may be operator-dependent or unavailable at night, and many patients present late with perforation, abscess or an appendix mass. A competent surgeon must therefore know both the evidence-based ideal and the safe practical pathway.

This lecture follows the patient from presentation to discharge. It covers definitions and epidemiology, surgical anatomy, pathophysiology and microbiology, classification, clinical features, differential diagnosis, scoring systems, investigations and their interpretation, a step-by-step management algorithm, non-operative treatment, operative technique (open and laparoscopic), the management of complicated appendicitis (mass, abscess and peritonitis), postoperative complications, special groups (children, the elderly, pregnancy and the immunocompromised), appendiceal neoplasms found at appendicectomy, and practice in resource-limited settings. Neighbouring subjects such as the general approach to the acute abdomen, peritonitis and intestinal obstruction have their own articles in this library and are discussed here only as they relate to the appendix.`,

  learningObjectives: [
    `Describe the surgical anatomy of the appendix, including its positions, blood supply and surface marking, and explain how position alters the clinical picture.`,
    `Explain the pathophysiology of acute appendicitis from luminal obstruction to perforation, and the basis of visceral and somatic pain.`,
    `Take a focused history and perform a systematic examination, eliciting and interpreting the classic signs (Rovsing, psoas, obturator, cough and percussion tenderness).`,
    `Construct a differential diagnosis for right iliac fossa pain in men, women of reproductive age, children and the elderly.`,
    `Apply the Alvarado, Appendicitis Inflammatory Response (AIR) and Paediatric Appendicitis scores to stratify risk and choose investigations.`,
    `Select and interpret investigations, including full blood count, C-reactive protein, urinalysis, pregnancy test, ultrasound, CT and MRI.`,
    `Outline a management algorithm for uncomplicated and complicated appendicitis, including resuscitation, antibiotics, timing of surgery and the place of non-operative treatment.`,
    `Describe the steps of open and laparoscopic appendicectomy and the management of the difficult appendix and the appendix mass or abscess.`,
    `Recognise and manage postoperative complications, especially surgical site infection, intra-abdominal abscess, stump leak and adhesive obstruction.`,
    `Adapt diagnosis and management to children, pregnant women, the elderly, people living with HIV and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and Epidemiology',
      content: `**Acute appendicitis** is acute inflammation of the vermiform appendix, usually initiated by obstruction of its lumen and complicated by bacterial invasion of the wall. It is a clinical and pathological diagnosis: the surgeon diagnoses it at the bedside and confirms it at operation, and the pathologist confirms it by finding transmural neutrophil infiltration of the muscularis propria.

**Appendicectomy** (British usage; appendectomy in American usage) is surgical removal of the appendix. A **negative appendicectomy** is one in which the removed appendix is histologically normal. An **interval appendicectomy** is an elective operation performed weeks after a mass or abscess has been treated non-operatively. **Incidental appendicectomy** is removal of a normal appendix during another operation.`,
      subsections: [
        {
          title: 'Global burden',
          content: `Appendicitis is the commonest indication for emergency abdominal surgery in many countries. In classic North American data the lifetime risk was roughly 8.6% in males and 6.7% in females, while the lifetime risk of appendicectomy was higher in females, reflecting more negative operations in young women. The peak incidence is in the second and third decades; it is uncommon under the age of two years, when the appendix is funnel-shaped and its lumen relatively wide.

Incidence rose in industrialised countries during the twentieth century and has since plateaued or fallen, while it is rising in newly industrialised countries. The reasons are not fully understood. A low-fibre diet, changes in hygiene and gut flora, and genetic factors have all been proposed.

Mortality for uncomplicated appendicitis is well under 1% in modern series but rises considerably with perforation and with age, reaching several per cent in the elderly with perforated disease. Perforation rates are highest at the extremes of age, because diagnosis is delayed in young children who cannot describe their symptoms and in the elderly whose presentation is muted.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `Appendicitis was once said to be rare in Africans, an observation linked by Burkitt and others to high-fibre diets. That view is outdated: in Nigerian teaching hospitals, including our own, acute appendicitis is now among the commonest emergency general surgical operations in adults and children, alongside typhoid perforation, strangulated hernia and trauma.

Published Nigerian and West African series consistently describe features that differ from Western practice, and you should expect them at UNTH:

- Late presentation, often after days of self-medication, visits to patent medicine stores, herbal remedies or treatment for presumed malaria or typhoid.
- A higher proportion of complicated disease (perforation, appendix mass, abscess and generalised peritonitis) at the time of surgery.
- Reliance on clinical diagnosis and ultrasound; CT is available but cost and access limit its routine use.
- Open appendicectomy remains the commonest approach, although laparoscopic appendicectomy is increasingly performed in teaching hospitals.
- Typhoid ileal perforation and amoebic or tuberculous ileocaecal disease are important local differentials that are rarely seen in Western textbooks.

Exact local incidence figures are not reliably known because there are no population-based registers. Do not quote a precise Nigerian incidence in an examination; describe the pattern instead.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Appendix',
      content: `The vermiform appendix is a blind-ended muscular tube arising from the posteromedial wall of the caecum, about 2 cm below the ileocaecal junction, at the point where the three taeniae coli converge. This convergence is the most reliable way to find the base of the appendix at operation: follow the anterior taenia down the caecum and it leads to the base. The appendix is on average 6–10 cm long, though it ranges from under 2 cm to over 20 cm, and its diameter is usually under 6 mm.

Its wall has the four layers of the large bowel (mucosa, submucosa, muscularis propria and serosa), but the longitudinal muscle is a complete layer rather than three taeniae. The submucosa contains abundant lymphoid follicles, which peak in number in adolescence and young adulthood and regress with age. This lymphoid tissue explains the age distribution of the disease.`,
      subsections: [
        {
          title: 'Positions of the appendix',
          content: `The base is constant, but the tip may lie in any position around the caecum, like the hand of a clock. Reported frequencies vary between cadaveric and operative series, so learn the order rather than exact figures.

| Position | Approximate frequency | Clinical consequence |
|---|---|---|
| Retrocaecal | Commonest (about two thirds) | Less anterior tenderness and guarding; flank or loin pain; positive psoas sign; may irritate the ureter and cause haematuria |
| Pelvic | Second commonest (about one quarter to one third) | Suprapubic pain, frequency, dysuria, diarrhoea or tenesmus; tenderness on rectal or vaginal examination; positive obturator sign |
| Subcaecal | Uncommon | Tenderness lower than McBurney point |
| Pre-ileal | Uncommon | Central pain, vomiting, may mimic small bowel obstruction |
| Post-ileal | Uncommon | Pain poorly localised; diagnosis often delayed |
| Paracolic or subhepatic | Rare | Right upper quadrant pain; seen in malrotation and in late pregnancy |

**McBurney point** lies at the junction of the lateral and middle thirds of a line from the right anterior superior iliac spine to the umbilicus. It approximates the base of the appendix, not its tip, which is why tenderness may be maximal elsewhere.`,
        },
        {
          title: 'Blood supply, lymphatics and nerves',
          content: `The **appendicular artery** is usually a branch of the inferior (ileal) division of the ileocolic artery, itself a branch of the superior mesenteric artery. It runs behind the terminal ileum and in the free edge of the mesoappendix to the tip. It is an **end artery**: thrombosis from inflammation causes gangrene of the tip or antimesenteric border first, which is why perforation commonly occurs there. An accessory appendicular artery is sometimes present and may bleed if missed.

Venous drainage is via the ileocolic vein to the superior mesenteric and portal veins. This is why septic thrombophlebitis of the portal vein (**pylephlebitis**) and liver abscess are rare but recognised complications of neglected appendicitis.

Lymph drains to nodes in the mesoappendix and along the ileocolic artery. This matters when a carcinoid or adenocarcinoma is found, because a right hemicolectomy clears these nodes.

Visceral afferent fibres travel with sympathetic nerves to the tenth thoracic segment of the spinal cord. This explains the initial **periumbilical** visceral pain, because the umbilicus lies in the T10 dermatome.`,
        },
        {
          title: 'Embryology and anomalies',
          content: `The appendix and caecum develop from the caecal bud of the midgut. In fetal life the appendix is the apex of a conical caecum; unequal growth of the lateral caecal wall later displaces the base medially and posteriorly.

Anomalies are rare but important: agenesis, duplication, and positional variants due to **malrotation** (a left-sided appendix in situs inversus or non-rotation) or an **undescended caecum** (subhepatic appendix). In the left-sided case, appendicitis presents with left iliac fossa pain and is easily mistaken for diverticulitis or ovarian pathology.`,
        },
      ],
    },
    {
      title: 'Pathophysiology and Microbiology',
      content: `The central event in most cases is **obstruction of the appendiceal lumen**, followed by distension, ischaemia and bacterial invasion. Not every case begins with demonstrable obstruction, and some appendicitis may be primarily infective or ulcerative, but the obstruction model explains the clinical course well and is the model examiners expect.`,
      subsections: [
        {
          title: 'Causes of luminal obstruction',
          content: `| Cause | Typical patient | Comment |
|---|---|---|
| Lymphoid hyperplasia | Children and young adults | Often follows viral illness; the commonest cause in the young |
| Faecolith (appendicolith) | Older children and adults | Inspissated faeces with calcium; associated with gangrene, perforation and failure of antibiotic treatment |
| Parasites | All ages, endemic areas | Ascaris lumbricoides, Enterobius vermicularis, schistosomiasis; relevant in Nigeria |
| Foreign bodies | Uncommon | Seeds, pins, barium |
| Tumours | Usually over 40 years | Carcinoid (neuroendocrine) tumour, adenocarcinoma, mucinous neoplasm, caecal carcinoma at the base |
| Fibrous stricture | Older adults | From previous episodes of inflammation |`,
        },
        {
          title: 'Sequence from obstruction to perforation',
          content: `1. The lumen is obstructed while the mucosa continues to secrete mucus. Because the appendix has a small capacity (about 0.1–0.2 mL), intraluminal pressure rises quickly.
2. Distension stimulates visceral stretch fibres, producing vague, poorly localised periumbilical or epigastric pain, often colicky, with nausea and anorexia.
3. Rising pressure exceeds venous pressure, causing venous congestion and oedema of the wall, then impaired arterial inflow and mucosal ischaemia.
4. Bacteria multiply in the stagnant lumen and invade the ischaemic wall, producing transmural suppurative inflammation. The serosa becomes inflamed and fibrinous exudate forms.
5. The inflamed serosa contacts the parietal peritoneum, producing sharp, well-localised somatic pain in the right iliac fossa, with tenderness and guarding.
6. Arterial thrombosis leads to gangrene, usually at the antimesenteric border or the tip, and then to perforation.
7. After perforation, pus and faeces escape. If omentum and adjacent bowel wall off the area, a phlegmonous **appendix mass** or a localised **abscess** forms. If not, **generalised peritonitis** follows.

The time from onset to perforation varies widely. Perforation becomes increasingly likely after about 36–48 hours of symptoms, but it can occur earlier, especially in young children and when a faecolith is present. A temporary relief of pain may occur at the moment of perforation as luminal tension falls, and must not be mistaken for resolution.

There is good evidence that uncomplicated and complicated appendicitis are partly different diseases rather than simply early and late stages of one disease. Many uncomplicated cases would resolve spontaneously or with antibiotics, whereas perforating cases may progress quickly. This explains why antibiotic treatment works for selected patients and why delay does not inevitably cause perforation.`,
        },
        {
          title: 'Microbiology',
          content: `Appendicitis is a polymicrobial infection with the normal colonic flora. The organisms most often isolated are aerobic Gram-negative bacilli, especially **Escherichia coli**, together with anaerobes, especially **Bacteroides fragilis**. Streptococci (including the Streptococcus anginosus group), Pseudomonas and Klebsiella are also found.

Antibiotic choice must therefore cover Gram-negative aerobes and anaerobes. Routine culture of peritoneal fluid in community-acquired appendicitis rarely changes treatment, but it is useful in complicated cases, in patients previously treated with antibiotics, and where local resistance (including extended-spectrum beta-lactamase producing organisms, which are increasingly reported in Nigerian hospitals) is a concern.`,
        },
      ],
    },
    {
      title: 'Classification of Acute Appendicitis',
      content: `Classification matters because it determines treatment: uncomplicated appendicitis may be treated with antibiotics or a simple appendicectomy with a single dose of prophylaxis, whereas complicated appendicitis requires source control and a short course of therapeutic antibiotics.`,
      subsections: [
        {
          title: 'Clinical and operative classification',
          content: `| Category | Description | Usual management |
|---|---|---|
| Uncomplicated (simple) | Inflamed, oedematous or suppurative appendix without gangrene, perforation or abscess | Appendicectomy with single-dose prophylaxis, or antibiotics alone in selected patients |
| Gangrenous | Necrotic wall without visible perforation | Appendicectomy; treat as complicated for antibiotics in most guidelines |
| Perforated with local contamination | Perforation with pus confined to the right iliac fossa or pelvis | Appendicectomy, suction and lavage of the area, short antibiotic course |
| Appendix mass (phlegmon) | Inflamed appendix wrapped by omentum and bowel, without a drainable collection | Usually non-operative first; selective interval appendicectomy |
| Appendix abscess | Walled-off collection of pus | Antibiotics with percutaneous or open drainage; selective interval appendicectomy |
| Generalised peritonitis | Free perforation with pus throughout the peritoneal cavity | Resuscitation, laparotomy or laparoscopy, appendicectomy and thorough lavage |`,
        },
        {
          title: 'Grading systems',
          content: `Two formal systems are commonly cited.

The **American Association for the Surgery of Trauma (AAST) Emergency General Surgery grade** for appendicitis runs from Grade I (inflamed appendix, intact) through Grade II (gangrenous, intact), Grade III (perforated with local contamination), Grade IV (perforated with abscess or phlegmon in the right lower quadrant) to Grade V (perforated with generalised peritonitis). It correlates with complications and length of stay.

The **World Society of Emergency Surgery (WSES) 2015 grading**, proposed by WSES and referred to in the 2020 Jerusalem guidelines, separates uncomplicated appendicitis from complicated grades based on CT and laparoscopic findings: phlegmon, abscess of different sizes and location, and diffuse peritonitis.

Histologically, the pathologist may report acute appendicitis (transmural neutrophils), gangrenous or perforated appendicitis, periappendicitis (serosal inflammation alone, usually secondary to another pelvic or abdominal cause), or a normal appendix. **Inflammation confined to the mucosa** is of uncertain significance and does not establish the diagnosis on its own.`,
        },
      ],
    },
    {
      title: 'Clinical Features',
      content: `The diagnosis is made by a careful history and examination, repeated over time when the picture is unclear. Active observation by the same clinician, with re-examination every few hours, is one of the most powerful diagnostic tools available and costs nothing.`,
      subsections: [
        {
          title: 'History',
          content: `The **classic sequence** described by Murphy is:

1. Vague central abdominal pain, periumbilical or epigastric, sometimes colicky.
2. Anorexia, nausea and usually one or two episodes of vomiting, which follow rather than precede the pain.
3. Migration of the pain to the right iliac fossa over 4–24 hours, where it becomes constant, sharp and worse on movement, coughing or walking.
4. Low-grade fever developing as the inflammation progresses.

**Anorexia** is so common that its absence should make you reconsider the diagnosis, though it does not exclude it. **Vomiting that precedes the pain**, profuse vomiting, or vomiting with diarrhoea from the start suggests gastroenteritis rather than appendicitis.

Ask specifically about:

- Duration of symptoms, which predicts the risk of perforation.
- Urinary symptoms (pelvic or retrocaecal appendix near the bladder or ureter, or urinary tract infection as the alternative).
- Bowel habit: constipation is common, but diarrhoea or tenesmus suggests a pelvic appendix or pelvic abscess.
- In women: last menstrual period, contraception, vaginal discharge, dyspareunia, previous pelvic infection, and mid-cycle timing (mittelschmerz).
- Previous similar episodes (recurrent appendicitis, Crohn disease, ovarian cysts).
- Drugs already taken: analgesics and antibiotics from a pharmacy or patent medicine store blunt signs and delay diagnosis.
- Fever pattern, headache and travel or contact history suggesting typhoid or malaria.
- Comorbidities and HIV status.`,
        },
        {
          title: 'General examination',
          content: `The patient often lies still, with the right hip slightly flexed, and is reluctant to move because movement hurts the inflamed peritoneum. Note:

- Temperature: usually mildly raised (37.5–38.5 °C). A high fever above 38.5 °C suggests perforation or an alternative diagnosis such as pyelonephritis, salpingitis or typhoid.
- Pulse: mild tachycardia; a rising pulse on serial observation is an important sign of progression.
- Foetor oris and a furred tongue are classic but non-specific.
- Signs of sepsis or shock: hypotension, cold peripheries, confusion, reduced urine output.
- Hydration status, pallor and jaundice (jaundice suggests pylephlebitis or another diagnosis).`,
        },
        {
          title: 'Abdominal examination',
          content: `Examine gently, beginning away from the painful area, and watch the face rather than the abdomen.

- **Tenderness in the right iliac fossa**, maximal at or near McBurney point, is the most consistent sign.
- **Guarding** (voluntary, then involuntary) indicates parietal peritoneal irritation; generalised rigidity suggests diffuse peritonitis.
- **Percussion tenderness** and **cough tenderness** (pain in the right iliac fossa on coughing) are gentler and more humane tests of peritonism than deep rebound, and are just as informative.
- **Rebound tenderness** (Blumberg sign) indicates peritonitis but is painful and adds little to percussion tenderness.
- **Rovsing sign**: pressure in the left iliac fossa causes pain in the right iliac fossa.
- **Psoas sign**: pain on extension of the right hip (patient lying on the left side), suggesting a retrocaecal appendix lying on the psoas.
- **Obturator sign**: pain on internal rotation of the flexed right hip, suggesting a pelvic appendix lying against obturator internus.
- **Dunphy sign**: increased pain on coughing.
- **Hyperaesthesia** in Sherren triangle is classically described but rarely useful.
- A **tender mass** in the right iliac fossa suggests an appendix mass or abscess, usually after three or more days of symptoms.

Examine the hernial orifices and the external genitalia in every male: a torsion of the testis can present with lower abdominal pain, especially in adolescents.

**Rectal examination** may show right-sided pelvic tenderness or a boggy pelvic abscess; it is most useful when a pelvic appendix or abscess is suspected. **Pelvic (vaginal) examination**, with a chaperone and consent, helps in sexually active women: cervical excitation and bilateral adnexal tenderness favour pelvic inflammatory disease.

No single sign is diagnostic. The combination of migration of pain, right iliac fossa tenderness with peritonism, and raised inflammatory markers is far more powerful than any eponymous sign.`,
        },
        {
          title: 'Unusual presentations examiners like',
          content: `- **Amyand hernia**: the appendix lies within an inguinal hernia sac. When inflamed it presents as a tender, irreducible right groin swelling and is usually mistaken for a strangulated hernia; it is found at operation. An inflamed appendix is removed, and many surgeons then avoid placing mesh in the contaminated field.
- **De Garengeot hernia**: the appendix lies within a femoral hernia sac, usually in older women, and presents as an incarcerated femoral hernia.
- **Left-sided appendicitis**: in situs inversus or malrotation, the classic features appear in the left iliac fossa.
- **Recurrent or chronic appendicitis**: repeated episodes of milder right iliac fossa pain, with histological evidence of chronic inflammation or fibrosis. It is a genuine but uncommon entity; do not use it as a label for every patient with vague abdominal pain.
- **Appendiceal mucocele**: a cystic, mucus-filled appendix seen on ultrasound or CT, sometimes presenting like appendicitis. It may harbour a mucinous neoplasm, so it should be removed intact without rupture, ideally by a surgeon prepared to deal with a neoplasm.
- **Appendicitis with intestinal obstruction**: a pelvic or pre-ileal appendix, or an appendix mass, can obstruct the small bowel and present as obstruction rather than appendicitis.`,
        },
      ],
    },
    {
      title: 'Differential Diagnosis',
      content: `Right iliac fossa pain has a long differential, and the likely alternatives depend on the patient's age and sex. Your task is not to list everything, but to rule out the dangerous alternatives (ectopic pregnancy, ovarian torsion, testicular torsion, perforated viscus, typhoid perforation, ruptured abdominal aortic aneurysm in the elderly) and to recognise the common mimics.`,
      subsections: [
        {
          title: 'Differential by patient group',
          content: `| Group | Important differentials |
|---|---|
| Young children | Mesenteric adenitis, gastroenteritis, intussusception, Meckel diverticulitis, lower lobe pneumonia, urinary tract infection, constipation, sickle cell crisis, diabetic ketoacidosis |
| Adolescent and adult men | Mesenteric adenitis, ureteric colic, Crohn ileitis, testicular torsion, perforated peptic ulcer with fluid tracking down the right paracolic gutter, typhoid enteritis or perforation |
| Women of reproductive age | Ectopic pregnancy, ruptured or haemorrhagic ovarian cyst, ovarian torsion, pelvic inflammatory disease or tubo-ovarian abscess, mittelschmerz, endometriosis, urinary tract infection |
| Pregnant women | Pyelonephritis, round ligament pain, red degeneration of a fibroid, placental abruption, cholecystitis, preterm labour |
| Elderly | Caecal or right colonic carcinoma, diverticulitis (including caecal diverticulitis or a redundant sigmoid), mesenteric ischaemia, ruptured abdominal aortic aneurysm, incarcerated femoral hernia, intestinal obstruction |
| Any age in Nigeria | Typhoid enteric fever and ileal perforation, amoebic typhlitis, ileocaecal tuberculosis, Ascaris obstruction, sickle cell crisis, malaria with abdominal pain |
| Medical causes at any age | Right lower lobe pneumonia, diabetic ketoacidosis, herpes zoster before the rash, porphyria, inferior myocardial infarction |`,
        },
        {
          title: 'Distinguishing the commonest mimics',
          content: `| Feature | Appendicitis | Mesenteric adenitis | Pelvic inflammatory disease | Ectopic pregnancy |
|---|---|---|---|---|
| Age and sex | Any; peak 10–30 years | Children, adolescents | Sexually active women | Women of reproductive age |
| Preceding illness | Not usual | Upper respiratory infection, sore throat | Vaginal discharge, previous infection | Missed period, spotting |
| Fever | Low grade | Often higher, 38–39 °C | Often high | Usually absent |
| Pain migration | Characteristic | Less typical | Bilateral lower abdominal | Unilateral, sometimes shoulder tip |
| Tenderness | Localised right iliac fossa with peritonism | Shifts with position; less guarding | Bilateral, cervical excitation | Adnexal; signs of haemoperitoneum |
| Key test | Ultrasound or CT | Ultrasound shows enlarged nodes | Swabs, ultrasound | Urine or serum beta-hCG, transvaginal ultrasound |

**Typhoid enteritis** deserves special mention. Patients with enteric fever may have right iliac fossa tenderness from terminal ileitis. Features favouring typhoid include a longer prodrome of fever (often over a week), headache, relative bradycardia, splenomegaly, and diarrhoea or constipation. Typhoid perforation produces generalised peritonitis, usually in the second or third week of illness, and is managed by laparotomy with repair or resection of the ileum, not by appendicectomy.

**A pregnancy test is mandatory in every woman of reproductive age** with abdominal pain, whatever she reports about sexual activity or contraception.`,
        },
      ],
    },
    {
      title: 'Clinical Scoring Systems',
      content: `Scores combine history, examination and simple laboratory tests to stratify risk. They do not replace clinical judgement, but they standardise decisions, help junior doctors decide who needs imaging, observation or surgery, and reduce both missed diagnoses and negative appendicectomies. The WSES Jerusalem guidelines recommend using a score, preferably the AIR or Adult Appendicitis Score, to exclude appendicitis and to identify intermediate-risk patients who need imaging.`,
      subsections: [
        {
          title: 'The Alvarado score (MANTRELS)',
          content: `The Alvarado score, published in 1986, is the best known and easiest to remember. The mnemonic is MANTRELS.

| Component | Points |
|---|---|
| Migration of pain to the right iliac fossa | 1 |
| Anorexia (or acetone in urine) | 1 |
| Nausea or vomiting | 1 |
| Tenderness in the right iliac fossa | 2 |
| Rebound tenderness | 1 |
| Elevated temperature (37.3 °C or more) | 1 |
| Leucocytosis (white cell count over 10 × 10⁹/L) | 2 |
| Shift to the left (neutrophils over 75%) | 1 |
| Total | 10 |

Interpretation used in most teaching: a score of 1–4 makes appendicitis unlikely; 5–6 is equivocal and calls for observation or imaging; 7–8 is probable; 9–10 is very probable.

The Alvarado score is **good at ruling out** appendicitis at low scores (high sensitivity at a cut-off of 5) but is **less reliable at ruling in**, and it over-predicts appendicitis in women. It needs only a full blood count, so it is practical in resource-limited hospitals.`,
        },
        {
          title: 'The AIR score and Adult Appendicitis Score',
          content: `The **Appendicitis Inflammatory Response (AIR) score** (Andersson and Andersson, 2008) adds C-reactive protein (CRP) and grades the strength of peritoneal signs and the inflammatory response. Its components are vomiting, right iliac fossa pain, rebound tenderness or muscular defence graded light, medium or strong, temperature of 38.5 °C or more, white cell count, proportion of neutrophils, and CRP. Scores of 0–4 indicate low probability, 5–8 indeterminate, and 9–12 high probability. In comparative studies it outperforms the Alvarado score, particularly for advanced appendicitis.

The **Adult Appendicitis Score (AAS)**, developed in Finland, includes age and sex-specific weightings and identifies a large low-risk group of adults who can safely avoid imaging.

Whichever score you use, the logic of the pathway is the same: low-risk patients without another cause can usually be discharged with safety-net advice or observed; intermediate-risk patients need imaging or active observation; high-risk patients, especially young men, may proceed to surgery, with imaging used selectively.`,
        },
        {
          title: 'Paediatric scores',
          content: `The **Paediatric Appendicitis Score (PAS)** (Samuel, 2002) is designed for children and includes cough, percussion or hopping tenderness in the right iliac fossa (2 points), right iliac fossa tenderness (2 points), and one point each for anorexia, fever, nausea or vomiting, migration of pain, leucocytosis over 10 × 10⁹/L and neutrophilia, for a maximum of ten points. Low scores make appendicitis unlikely; high scores suggest it strongly; intermediate scores call for ultrasound and observation.

The **pediatric Appendicitis Risk Calculator (pARC)** and the AIR score have also been validated in children. In all paediatric scoring, remember that young children cannot describe migration or anorexia reliably, so the score is only as good as the history obtained from the parent.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations are chosen to support the diagnosis, exclude alternatives and assess fitness for anaesthesia. No single test is diagnostic. Order them with a purpose, and know how each result changes your plan.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `| Test | Typical finding in appendicitis | Interpretation |
|---|---|---|
| White cell count | Moderate leucocytosis (11–15 × 10⁹/L) with neutrophilia | Normal count does not exclude early appendicitis; very high counts suggest perforation or another cause |
| C-reactive protein | Raised, rising with duration | Normal CRP and normal white count together, after over 24 hours of pain, make appendicitis unlikely; very high CRP suggests complicated disease |
| Urinalysis | May show a few red or white cells | Inflamed appendix next to the ureter or bladder causes sterile pyuria; heavy pyuria with nitrites suggests urinary infection |
| Urine or serum beta-hCG | Negative | Mandatory in women of reproductive age; positive result changes the whole pathway |
| Electrolytes, urea, creatinine | Usually normal | Abnormal in vomiting, sepsis and the elderly |
| Serum bilirubin | Usually normal | Mild hyperbilirubinaemia has been associated with perforation |
| Blood cultures, lactate | Normal in simple cases | Obtain in sepsis or peritonitis |
| Malaria test, Widal test, blood culture for Salmonella | Negative | The Widal test is unreliable in endemic areas; blood culture is the preferred test for typhoid |
| Haemoglobin genotype, HIV screen | As relevant | Sickle cell crisis mimics appendicitis; HIV affects differential and healing |
| Group and save | Not usually needed for simple cases | Request for complicated disease, anaemia or pregnancy |`,
        },
        {
          title: 'Ultrasound',
          content: `Graded compression ultrasound is the first-line imaging test in children, pregnant women and young women, and is widely available in Nigeria. It avoids radiation and also assesses the ovaries, uterus and kidneys.

Features of appendicitis on ultrasound:

- A non-compressible, blind-ending tubular structure arising from the caecum.
- Outer diameter over 6 mm.
- Wall thickening of 3 mm or more and a target appearance in cross-section.
- An appendicolith with acoustic shadowing.
- Increased wall vascularity on colour Doppler (absent in gangrene).
- Inflamed, hyperechoic surrounding fat, periappendiceal fluid or an abscess.

Ultrasound is highly specific when the appendix is seen and abnormal. Its main weakness is a **non-visualised appendix**, which is common in obese patients, with a retrocaecal appendix, with bowel gas and with inexperienced operators. A non-visualised appendix does not exclude appendicitis; it means the result is indeterminate, and clinical reassessment, repeat ultrasound or CT or MRI is needed.`,
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis has the highest diagnostic accuracy for appendicitis in adults, with sensitivity and specificity well above 90% in most series. Low-dose protocols are now recommended for young adults to reduce radiation exposure.

CT findings include a dilated appendix over 6 mm with wall enhancement, periappendiceal fat stranding, appendicolith, and, in complicated disease, extraluminal gas, abscess, phlegmon or a defect in the enhancing wall.

CT is particularly useful:

- In older adults, in whom caecal carcinoma, diverticulitis and other diagnoses are common.
- When the diagnosis is uncertain after clinical assessment and ultrasound.
- Before choosing non-operative treatment, because an appendicolith, abscess or suspected tumour argues against antibiotics alone.
- When an appendix mass or abscess is suspected, to plan drainage.

CT should not delay surgery in a young man with a classic presentation and high score, and it should be avoided where possible in pregnancy and childhood.`,
        },
        {
          title: 'MRI and other imaging',
          content: `**MRI without gadolinium** is the preferred second-line test in pregnancy when ultrasound is inconclusive, and it is increasingly used in children. Its availability out of hours is limited in most Nigerian hospitals.

**Plain abdominal radiographs** have little role in diagnosing appendicitis. They may show a calcified appendicolith, a right iliac fossa fluid level or a soft tissue mass, but they are mainly useful when perforated peptic ulcer (an erect chest radiograph showing free gas under the diaphragm) or obstruction is suspected. Free intraperitoneal gas is unusual in perforated appendicitis.

**Diagnostic laparoscopy** is both a diagnostic and therapeutic tool when the diagnosis remains uncertain, especially in women of reproductive age, because it allows inspection of the appendix, ovaries and tubes and treatment of the cause found.`,
        },
      ],
    },
    {
      title: 'Management Algorithm',
      content: `The following pathway is suitable for an adult or child presenting to a Nigerian teaching hospital emergency department. Adapt it to the resources available, but never skip the safety steps.`,
      subsections: [
        {
          title: 'Step-by-step pathway',
          content: `1. Assess airway, breathing and circulation; identify sepsis or shock and resuscitate first.
2. Take a focused history and examine the abdomen, hernial orifices, external genitalia and, where indicated, the rectum or pelvis.
3. Send full blood count, CRP where available, urinalysis, urine pregnancy test in every woman of reproductive age, electrolytes and urea, and other tests as the history suggests.
4. Calculate a score (Alvarado, AIR or PAS) and record it in the notes.
5. For a **low-risk** patient with another clear diagnosis, treat that diagnosis. For a low-risk patient without one, observe or discharge with clear advice to return, and arrange review within 24 hours.
6. For an **intermediate-risk** patient, perform ultrasound (CT in adults over about 40 years or when ultrasound is inconclusive; MRI in pregnancy if available), and re-examine every 4–6 hours.
7. For a **high-risk** patient, or when imaging confirms appendicitis, keep the patient nil by mouth, give intravenous fluids and analgesia, start antibiotics, obtain consent and book theatre.
8. If the patient has **generalised peritonitis or septic shock**, resuscitate with fluids, start broad-spectrum antibiotics within the first hour, insert a urinary catheter, pass a nasogastric tube if vomiting, and proceed to emergency source control as soon as resuscitation allows.
9. If there is an **appendix mass** without peritonitis, admit for intravenous antibiotics and observation, and image to look for an abscess.
10. If there is an **abscess**, drain it (percutaneously if possible, otherwise surgically) and give antibiotics.
11. After surgery, give antibiotics according to the operative findings, mobilise early, feed early and plan follow-up of histology.`,
        },
        {
          title: 'Analgesia, fluids and preparation',
          content: `**Analgesia must never be withheld** in the belief that it masks the diagnosis. Randomised trials and systematic reviews have shown that opioid analgesia does not reduce diagnostic accuracy and that withholding pain relief is inhumane. A patient in less pain is often easier to examine.

Standard adult options include paracetamol 1 g orally or intravenously six-hourly (maximum 4 g in 24 hours, less in low body weight or liver disease), and intravenous morphine titrated in small increments (for example 2 mg every few minutes) to effect with monitoring. Non-steroidal anti-inflammatory drugs are useful but should be avoided in dehydration, renal impairment and late pregnancy.

Give intravenous crystalloid (Hartmann solution or 0.9% sodium chloride) to correct dehydration, and monitor urine output. Keep the patient nil by mouth once surgery is likely. Obtain informed consent that includes the possibility of conversion from laparoscopic to open surgery, a normal appendix, finding another condition, and complications.`,
        },
        {
          title: 'Antibiotics',
          content: `Antibiotics must cover Gram-negative aerobes and anaerobes. Choice should follow local antibiograms and your hospital policy; the regimens below are examples widely used in Nigeria and internationally.

| Situation | Adult example | Duration |
|---|---|---|
| Prophylaxis for uncomplicated appendicectomy | Single dose of ceftriaxone 1 g IV (or cefuroxime 1.5 g IV) plus metronidazole 500 mg IV, or co-amoxiclav 1.2 g IV, within 60 minutes before incision | No postoperative doses needed |
| Complicated appendicitis (perforation, gangrene, abscess, peritonitis) | Ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV eight-hourly, or co-amoxiclav 1.2 g IV eight-hourly; piperacillin–tazobactam or a carbapenem for severe sepsis or resistant organisms | About 3–5 days after adequate source control; stop when clinically improved |
| Non-operative treatment of uncomplicated appendicitis | Intravenous antibiotics as above for 1–3 days, then oral (for example co-amoxiclav or ciprofloxacin with metronidazole) | Total course about 7–10 days in most trials |

In children, typical doses are ceftriaxone 50–80 mg/kg IV once daily (maximum 2 g) and metronidazole 7.5 mg/kg IV eight-hourly (maximum 500 mg per dose); check the local paediatric formulary.

The STOP-IT trial showed that about four days of antibiotics after adequate source control in complicated intra-abdominal infection gave outcomes similar to longer courses. Guidelines differ in the exact duration for paediatric perforated appendicitis, so follow your unit protocol.`,
        },
        {
          title: 'Timing of surgery',
          content: `Uncomplicated appendicitis does not require surgery in the middle of the night if the patient is stable, has started antibiotics and can be operated on within about 24 hours of admission. Observational studies and meta-analyses suggest that a short in-hospital delay of under 24 hours on antibiotics does not significantly increase perforation in adults. This allows surgery on a daytime emergency list with senior supervision, which is safer.

Delay is **not** acceptable in suspected perforation, peritonitis, sepsis, a gangrenous appendix on imaging, immunosuppression or pregnancy, or when the patient is deteriorating. Long delays (over 24–48 hours) are associated with more complications. The safest rule for a junior doctor is: start antibiotics as soon as the diagnosis is made, and escalate to a senior so that the timing decision is made deliberately, not by default.`,
        },
        {
          title: 'Antibiotics alone: the evidence',
          content: `Appendicectomy has been the standard treatment for over a century, but randomised trials have shown that antibiotics alone can successfully treat many patients with CT-confirmed uncomplicated appendicitis.

The **APPAC trial** in Finland (Salminen and colleagues, JAMA 2015) randomised adults with CT-confirmed uncomplicated appendicitis to appendicectomy or antibiotics (ertapenem followed by oral levofloxacin and metronidazole). About 73% of the antibiotic group did not need appendicectomy within one year, and long-term follow-up showed that the majority still had not needed surgery at five years.

The **CODA trial** in the United States (CODA Collaborative, NEJM 2020) found that antibiotics were non-inferior to appendicectomy for health status at 30 days. About three in ten patients in the antibiotic group had had an appendicectomy by 90 days, and the risk of failure was higher when an **appendicolith** was present, with more complications in that subgroup.

Trials in children show similar success with selected uncomplicated disease, though paediatric practice varies.`,
        },
        {
          title: 'Antibiotics alone: selection and practice',
          content: `Non-operative treatment is reasonable when all the following apply:

- Uncomplicated appendicitis confirmed on imaging, ideally CT in adults.
- No appendicolith, abscess, perforation or suspected tumour.
- No generalised peritonitis or sepsis.
- Not pregnant and not immunocompromised.
- The patient understands the recurrence risk and can return quickly if symptoms recur.

Explain that around one in four to one in three patients will need appendicectomy within a year or later, that failure can result in a complicated operation, and that a small tumour (especially in patients over 40 years) could be missed without histology. Patients over about 40 treated non-operatively should be considered for follow-up colonoscopy and imaging, because neoplasms are found behind some appendiceal inflammation in this age group.

In a Nigerian context, where patients often present late, imaging confirmation may be unavailable, and a patient may live far from the hospital, careful selection is essential. Non-operative treatment is an option to discuss, not a default. Surgery remains the standard treatment in most UNTH patients, and antibiotics alone without imaging-confirmed uncomplicated disease is not safe practice.`,
        },
      ],
    },
    {
      title: 'Operative Management: Appendicectomy',
      content: `Both open and laparoscopic appendicectomy are safe and effective. The choice depends on equipment, the surgeon's skill, the patient and the diagnostic uncertainty. The WSES and EAES guidelines prefer laparoscopy where expertise and equipment are available, because it reduces wound infection, pain and length of stay and allows inspection of the whole abdomen.`,
      subsections: [
        {
          title: 'Open versus laparoscopic approach',
          content: `| Feature | Open appendicectomy | Laparoscopic appendicectomy |
|---|---|---|
| Equipment | Basic instruments | Laparoscopic stack, CO₂, trained team, often disposable items |
| Wound infection | Higher | Lower |
| Intra-abdominal abscess | Similar or slightly lower in older studies | Similar or slightly higher in older studies, now largely equalised |
| Postoperative pain and stay | More pain, longer stay | Less pain, shorter stay, quicker return to work |
| Diagnostic value | Limited view through small incision | Inspects pelvis, ovaries, small bowel and upper abdomen |
| Obesity | Larger incision needed | Advantageous |
| Cost in Nigeria | Lower | Higher, though falling |
| Best use | Resource-limited settings, children where laparoscopy unavailable, large mass | Women of reproductive age, obese patients, diagnostic uncertainty |`,
        },
        {
          title: 'Open appendicectomy: incisions',
          content: `**Gridiron (McBurney) incision**: an oblique incision through McBurney point, perpendicular to the spinoumbilical line, splitting the external oblique, internal oblique and transversus abdominis in the line of their fibres. It is a muscle-splitting incision, so the wound is strong.

**Lanz incision**: a more transverse, cosmetic incision in a skin crease about 2 cm below the umbilicus, centred on the midclavicular–midinguinal line. The muscle layers are split in the same way. It is now the commonest open incision.

**Extending a gridiron or Lanz incision**: when access is poor, the incision can be extended upwards and laterally by cutting the oblique muscles (the **Rutherford Morison** incision), which helps with a high retrocaecal or subhepatic appendix, or medially by dividing the anterior rectus sheath and retracting the rectus muscle.

**Lower midline laparotomy**: for generalised peritonitis, diagnostic uncertainty in an older patient (possible colonic carcinoma), or when a right iliac fossa incision cannot give adequate access.`,
        },
        {
          title: 'Open appendicectomy: operative steps',
          content: `1. Under general anaesthesia, examine the abdomen again: a mass may now be palpable and change the plan.
2. Make the incision, split the muscles, and open the peritoneum carefully, lifting it between forceps to avoid the bowel underneath. Send pus for culture.
3. Identify the caecum by its taeniae, its colour and its position, and deliver it into the wound. Follow the taeniae to the base of the appendix.
4. Deliver the appendix by gentle finger mobilisation; a retrocaecal appendix may require division of the lateral peritoneal attachments of the caecum, or retrograde removal (dividing the base first).
5. Divide the mesoappendix between clamps and ligate it with absorbable ligatures, ensuring the appendicular artery is secured.
6. Crush the base, ligate it with absorbable ligature (for example polyglactin), and divide the appendix distal to the ligature. Burying the stump with a purse-string suture is optional and has not been shown to improve outcomes; it is not required.
7. If no appendicitis is found, look for an alternative: inspect the terminal ileum for at least 60 cm for Meckel diverticulum or ileitis, examine the ovaries and tubes, look for turbid fluid or bile suggesting a higher cause, and consider extending the incision or converting to a midline laparotomy.
8. Suck out pus locally. Routine abdominal lavage is not recommended for localised contamination. Drains are generally not needed and may increase complications, though a drain into an abscess cavity may be used selectively.
9. Close the peritoneum and muscle layers with absorbable sutures. In contaminated cases the skin may be left open for delayed primary closure, or closed loosely, according to unit practice.
10. Send the appendix for histology in every case.`,
        },
        {
          title: 'Laparoscopic appendicectomy',
          content: `The patient is supine with arms tucked, the bladder emptied (catheter or void before theatre), and the surgeon and camera on the patient's left. A common port arrangement is a 10–12 mm umbilical camera port (open Hasson entry) with two 5 mm working ports, for example suprapubic and left iliac fossa.

1. Perform a full diagnostic laparoscopy: pelvis, both ovaries and tubes, terminal ileum, gallbladder, stomach and the rest of the abdomen.
2. Tilt the patient head-down and left-side-down to move the small bowel away.
3. Grasp the appendix tip, display the mesoappendix, and divide it with bipolar energy, clips or ultrasonic shears.
4. Secure the base with two pre-tied loop ligatures (Endoloops) proximally and one distally, or with a stapler for an inflamed base, and divide between.
5. Remove the appendix in a retrieval bag through the umbilical port to prevent wound contamination.
6. Suction pus and debris from the pelvis and paracolic gutter; routine irrigation is not recommended.
7. Close the fascia at the 10–12 mm port site.

**Convert to open surgery** when anatomy cannot be defined safely, the base is necrotic and cannot be secured, bleeding cannot be controlled, or there is an unexpected finding such as a tumour. Conversion is good judgement, not failure.`,
        },
        {
          title: 'The difficult appendix',
          content: `- **Retrocaecal appendix**: mobilise the caecum by dividing the lateral peritoneal fold, or perform a retrograde appendicectomy.
- **Gangrenous or perforated base**: if the base is necrotic, do not ligate tissue that will not hold. Place sutures in healthy caecal wall around the base or, rarely, perform a limited ileocaecal resection or caecal stapling.
- **Appendix mass found at operation**: gently separate adhesions; if the appendix can be removed safely, do so. If not, drain the area and plan interval treatment rather than forcing dissection into oedematous bowel and risking a faecal fistula.
- **Appendix with a tumour at the base or a hard caecal mass**: send for histology, consider right hemicolectomy (if expertise and patient condition allow), or remove the appendix only and stage later.
- **Normal appendix**: in most current guidance, a normal-looking appendix may be removed when no other cause is found, to avoid future diagnostic confusion, but practice differs. Record the decision and the reason.`,
        },
      ],
    },
    {
      title: 'Complicated Appendicitis: Mass, Abscess and Peritonitis',
      content: `Complicated appendicitis is common in our practice because of late presentation. The principles are resuscitation, antibiotics and **source control**: removing the appendix, draining pus, or both.`,
      subsections: [
        {
          title: 'Appendix mass',
          content: `An appendix mass is a tender, ill-defined mass in the right iliac fossa formed by the inflamed appendix, omentum and adherent bowel. It typically develops after 3–5 days of symptoms, and the patient is often less acutely ill than expected.

Management in most centres is the **Ochsner–Sherren regimen** of conservative treatment:

1. Admit, give intravenous fluids, analgesia and broad-spectrum antibiotics.
2. Mark the edges of the mass on the skin and monitor pulse, temperature, white count and the size of the mass.
3. Allow oral fluids and diet as tolerated.
4. Image (ultrasound or CT) to exclude an abscess or a tumour.

Stop conservative treatment and operate if the patient develops increasing pain, a rising pulse, spreading peritonism, signs of sepsis, or an enlarging mass. Children are more likely to need early surgery, and many paediatric surgeons operate early on a phlegmon if expertise allows.

Recent guidelines and trials suggest that early laparoscopic surgery for a phlegmon in experienced hands is safe and may shorten overall treatment, but conservative management remains the standard approach for most surgeons, particularly in open surgery where dissection of an inflammatory mass risks injury to the bowel.`,
        },
        {
          title: 'Appendix abscess',
          content: `An abscess is suspected by a swinging fever, a tender fluctuant mass, failure of a mass to settle, or rectal tenderness and a boggy swelling on rectal examination (pelvic abscess). Ultrasound or CT confirms it.

- Small abscesses (under about 3–4 cm) may resolve with antibiotics alone.
- Larger abscesses are drained percutaneously under ultrasound or CT guidance where available.
- Where image-guided drainage is unavailable, as in many Nigerian hospitals, drain surgically through an extraperitoneal approach over the mass, or by laparotomy or laparoscopy if the abscess is intraperitoneal. Remove the appendix if it is easily found; do not hunt for it in a dense inflammatory mass.
- A pelvic abscess pointing into the rectum or vagina may be drained transrectally or transvaginally.`,
        },
        {
          title: 'Interval appendicectomy',
          content: `Interval appendicectomy, traditionally performed about 6–12 weeks after a mass or abscess has settled, is now **selective** rather than routine. The risk of recurrence after successful conservative treatment is relatively low (most series report recurrence in a minority of patients), and the operation has its own complications.

However, the rate of appendiceal neoplasm found in patients treated non-operatively for a mass or abscess, especially in adults over 40 years, is higher than in simple appendicitis. Current recommendations are therefore:

- Adults over about 40 years treated non-operatively for complicated appendicitis should have colonoscopy and follow-up imaging (and consideration of interval appendicectomy) to exclude caecal or appendiceal neoplasm.
- Interval appendicectomy is reasonable for recurrent symptoms, persistent abnormality on imaging, an appendicolith, or patient preference.
- In children, practice varies; many surgeons offer interval appendicectomy because of recurrence over a long life span.`,
        },
        {
          title: 'Perforation with generalised peritonitis',
          content: `This is a surgical emergency with a significant mortality, especially in the elderly and in those presenting late with septic shock.

1. Resuscitate in the emergency room or high-dependency unit: oxygen, two large-bore cannulas, crystalloid bolus (30 mL/kg in septic hypotension, reassessing after each bolus), urinary catheter and hourly urine output, nasogastric tube if vomiting or distended.
2. Take blood cultures and give broad-spectrum antibiotics within one hour of recognition of sepsis.
3. Correct electrolytes and consider vasopressors and critical care involvement if hypotension persists.
4. Operate as soon as the patient is adequately resuscitated, usually within a few hours. Do not wait for complete normalisation; source control is part of resuscitation.
5. Use a lower midline laparotomy in most adults (or laparoscopy in experienced hands), remove the appendix, take pus for culture, and remove all pus, fibrin and debris from every quadrant, including the pelvis, both paracolic gutters and the subphrenic spaces. At open laparotomy for diffuse purulent peritonitis this is traditionally done with warm saline lavage until the fluid returns clear. For laparoscopic surgery in complicated appendicitis, the WSES 2020 guidelines found no advantage of irrigation over careful suction alone, so the essential step is complete removal of pus, by whichever method.
6. Leave the skin open or close loosely in heavy contamination.
7. Continue antibiotics for about 3–5 days after source control, monitor for residual abscess, and start enteral feeding as soon as possible.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Complications',
      content: `After uncomplicated appendicectomy, most patients eat on the same day or next morning, mobilise early and go home within 24–48 hours (often the same day after laparoscopy). After complicated disease, the stay is longer and complications are more frequent. Classify complications by timing and by the Clavien–Dindo grade in audit.`,
      subsections: [
        {
          title: 'Early and late complications',
          content: `| Complication | Typical timing | Features | Management |
|---|---|---|---|
| Surgical site infection | 3–7 days | Pain, erythema, discharge, fever | Open the wound, drain pus, dressings; antibiotics if cellulitis or systemic signs |
| Intra-abdominal or pelvic abscess | 5–10 days | Swinging fever, ileus, pain, diarrhoea or tenesmus with pelvic abscess | Ultrasound or CT; antibiotics; percutaneous or transrectal drainage; relaparotomy if needed |
| Haemorrhage | First 24 hours | Tachycardia, falling haemoglobin, distension | Resuscitation; return to theatre to ligate the appendicular artery |
| Stump leak or faecal fistula | 3–10 days | Peritonitis or faecal discharge from wound | Peritonitis requires relaparotomy; a controlled low-output fistula often closes with nutrition and skin care if there is no distal obstruction, tumour, tuberculosis or Crohn disease |
| Paralytic ileus | First few days | Distension, vomiting, absent flatus | Nasogastric decompression, fluids, correct potassium; look for abscess if prolonged |
| Adhesive small bowel obstruction | Weeks to years | Colicky pain, vomiting, distension | Conservative first; surgery if strangulation or failure |
| Incisional hernia | Months | Bulge in scar | Elective repair; rare after gridiron incision |
| Stump appendicitis | Months to years | Recurrent right iliac fossa pain after appendicectomy | Avoid by leaving a stump under about 5 mm; treat as appendicitis |
| Pylephlebitis and liver abscess | Rare | Rigors, jaundice, hepatomegaly | Antibiotics, imaging, drainage of abscess; anticoagulation is debated |
| Tubal infertility in women | Long term | After perforation with pelvic sepsis | Reports conflict; counselling and early treatment of pelvic sepsis |
| Venous thromboembolism | Any time | Leg swelling, breathlessness | Risk-assess; thromboprophylaxis according to policy |`,
        },
        {
          title: 'Preventing surgical site infection',
          content: `Surgical site infection is the commonest complication of appendicectomy, especially after open surgery for perforated disease. Evidence-based measures include:

- A single dose of prophylactic antibiotic given within 60 minutes before incision; repeat for long operations.
- Hair removal only if necessary, by clipping, not shaving.
- Alcohol-based chlorhexidine skin preparation.
- Wound protection and changing gloves after handling the appendix.
- Retrieval bag for laparoscopic specimens.
- Delayed primary closure or loose closure for heavily contaminated wounds.
- Maintaining normothermia and good glucose control.

These measures are drawn from WHO surgical site infection guidance and are achievable in most Nigerian hospitals.`,
        },
        {
          title: 'Histology and follow-up',
          content: `Every appendix must be sent for histology, and someone must read the report. Ensure the patient's discharge summary states who is responsible.

Important unexpected findings include:

- **Neuroendocrine (carcinoid) tumour**: commonest appendiceal tumour, usually at the tip. Tumours under 1 cm are usually cured by appendicectomy. Tumours over 2 cm, at the base, with mesoappendiceal invasion or lymphovascular invasion, usually require right hemicolectomy; tumours of 1–2 cm are discussed at a multidisciplinary meeting.
- **Mucinous neoplasms** (low-grade appendiceal mucinous neoplasm and mucinous adenocarcinoma): risk of pseudomyxoma peritonei; refer to a specialist centre.
- **Adenocarcinoma**: right hemicolectomy and oncological staging.
- **Enterobius vermicularis**, schistosomiasis or amoebiasis: treat with the appropriate antiparasitic drug.
- **Tuberculosis** or Crohn disease: requires medical treatment and follow-up.`,
        },
        {
          title: 'Prognosis and audit standards',
          content: `The outlook after appendicectomy for uncomplicated appendicitis is excellent: most patients return to normal activity within one to two weeks of open surgery, often sooner after laparoscopy, and mortality is very low. Prognosis worsens with perforation, generalised peritonitis, septic shock, advanced age, frailty and comorbidity, and in our setting the main modifiable driver of a poor outcome is delay before source control.

Units should audit a small set of measures and compare them over time rather than against imported targets:

| Measure | Why it matters |
|---|---|
| Negative appendicectomy rate | Reflects diagnostic accuracy; highest in young women; scores, ultrasound and laparoscopy reduce it |
| Perforation rate at operation | Reflects delay before and after arrival in hospital |
| Time from decision to theatre | Identifies delays within the hospital that you can change |
| Surgical site infection | Commonest complication; sensitive to antibiotic timing and wound care |
| Intra-abdominal abscess and readmission | Reflects adequacy of source control and antibiotic duration |
| Histology follow-up | Every report read and acted on, especially unexpected tumours |

Recording these at UNTH, with the AAST grade of each case, allows meaningful comparison and gives trainees ready material for audit and research.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The diagnosis is most often missed, and the outcome is worst, in patients at the extremes of age, in pregnancy and in the immunocompromised.`,
      subsections: [
        {
          title: 'Children',
          content: `Appendicitis is the commonest surgical emergency in children. Under five years, perforation rates are high because children cannot describe pain, the omentum is short and thin and walls off infection poorly, and the illness is often attributed to gastroenteritis, malaria or constipation.

Clues in young children include vomiting with abdominal pain, fever, lethargy, refusal to walk or a limp, pain on hopping or on going over bumps in the car, and diarrhoea from a pelvic appendix or abscess.

Practical points:

- Examine the child on the parent's lap; distract with conversation; watch the face.
- Ultrasound is the first imaging test; CT is a second-line test.
- Use the Paediatric Appendicitis Score or AIR score.
- Calculate fluids and drug doses by weight.
- Mesenteric adenitis, intussusception, lower lobe pneumonia and urinary infection are common mimics.
- In the neonate, appendicitis is rare and should prompt consideration of Hirschsprung disease or necrotising enterocolitis.`,
        },
        {
          title: 'The elderly',
          content: `Older patients present later, with less pain, less fever and fewer peritoneal signs, partly due to altered pain perception, comorbidity and medication (for example beta-blockers blunt tachycardia; steroids blunt peritonism). Perforation rates and mortality are higher.

Key points:

- Have a low threshold for CT, which also identifies caecal carcinoma, diverticulitis, mesenteric ischaemia and aortic aneurysm.
- Remember that a right colonic carcinoma can cause appendicitis by obstructing the appendiceal orifice.
- Optimise comorbidities quickly but do not allow optimisation to delay source control.
- Assess frailty and involve the family in decisions.
- Arrange colonoscopy after non-operative management of a mass or abscess.`,
        },
        {
          title: 'Pregnancy',
          content: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, occurring in roughly 1 in 1,000–1,500 pregnancies, with similar frequency in each trimester. Diagnosis is difficult because nausea, vomiting, abdominal discomfort and leucocytosis are normal in pregnancy, and the gravid uterus displaces the appendix and separates it from the anterior abdominal wall.

Classical teaching is that the appendix moves upward as pregnancy progresses, so pain may be felt in the right flank or right upper quadrant in the third trimester. Imaging studies suggest the displacement is less consistent than once thought, but you must still examine the whole right side of the abdomen.

Fetal loss is markedly higher after perforation than after uncomplicated appendicitis, so the threshold for operating is lower than in the non-pregnant patient. A negative appendicectomy is an accepted price, though not a harmless one, because any laparotomy in pregnancy carries some risk of miscarriage or preterm labour; careful imaging reduces it.

Practical points:

- Ultrasound first; MRI without gadolinium if ultrasound is inconclusive and MRI is available; low-dose CT if MRI is unavailable and the diagnosis is uncertain, because the radiation risk is small compared with the risk of perforation.
- Involve the obstetric team early; monitor fetal heart and uterine activity; give corticosteroids if preterm delivery is anticipated, as decided with obstetricians.
- Place the patient with left lateral tilt after about 20 weeks to avoid aortocaval compression.
- Laparoscopy is safe in all trimesters in experienced hands, with open entry, the lowest insufflation pressure that gives an adequate view (10–15 mmHg is generally accepted), maternal end-tidal CO₂ monitoring, and port positions adjusted to the fundal height. Open appendicectomy uses an incision over the point of maximal tenderness.
- Antibiotics such as cephalosporins, penicillins and metronidazole are considered safe; avoid tetracyclines and fluoroquinolones.
- Non-operative antibiotic treatment is not recommended in pregnancy.`,
        },
        {
          title: 'People living with HIV and the immunocompromised',
          content: `Patients with HIV, diabetes, malignancy, organ transplants or those on steroids or chemotherapy may have blunted fever, white count and peritoneal signs. HIV-positive patients with low CD4 counts have a wider differential: cytomegalovirus colitis, mycobacterial infection, lymphoma and Kaposi sarcoma of the bowel.

Have a low threshold for imaging and early surgery, do not choose non-operative treatment, and ensure adequate antibiotic cover. Universal precautions apply to every operation, and patients should continue antiretroviral therapy perioperatively.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most appendicitis in Nigeria is treated in hospitals where CT may be unavailable at night, laparoscopic equipment limited and theatre time contested. Good outcomes still depend mainly on prompt clinical diagnosis, early antibiotics and timely surgery, all of which are achievable anywhere.`,
      subsections: [
        {
          title: 'Practical pathway in our setting',
          content: `- **Diagnose clinically** and use a score that needs only a full blood count (Alvarado) when CRP is unavailable.
- **Use active observation**: admit equivocal cases, re-examine every 4–6 hours, and record findings so that the next doctor can see the trend.
- **Use ultrasound selectively**, particularly in women and children; know that a non-visualised appendix is not a normal result.
- **Always do a pregnancy test** in women of reproductive age; a urine test costs very little.
- **Think about typhoid** in a patient with prolonged fever and a less localised abdomen, and about sickle cell crisis in a known HbSS patient.
- **Start antibiotics early** once appendicitis is likely, especially when theatre is delayed.
- **Open appendicectomy through a Lanz or gridiron incision** is safe and appropriate when laparoscopy is unavailable.
- **Do not fight an appendix mass** at open surgery: drain and plan interval assessment.
- **Send every specimen for histology** even when cost is an issue; explain to the family why it matters.
- **Audit outcomes**: negative appendicectomy rate, perforation rate, surgical site infection and readmission.`,
        },
        {
          title: 'Reducing late presentation',
          content: `Delay before reaching hospital is the main driver of complicated disease in our patients. Contributing factors include self-medication, belief in traditional remedies, the cost of care, distance, and misdiagnosis at first contact as malaria, typhoid or ulcer.

Every clinician can help: educate patients and community health workers that persistent abdominal pain with anorexia and vomiting needs a doctor's assessment; avoid prescribing antibiotics for undifferentiated abdominal pain without a diagnosis; give clear safety-net advice to every patient discharged from the emergency department; and refer early from primary and secondary centres when a surgeon is not available. Enrolment in the National Health Insurance Authority scheme or state health insurance reduces cost barriers for some patients.`,
        },
        {
          title: 'Documentation and handover',
          content: `Clinical notes should record the time of onset of symptoms, migration, the score used and its value, the examination findings including peritonism, the result of the pregnancy test, imaging results, the decision made, and the time antibiotics were given.

At handover, state clearly whether a patient is under observation for possible appendicitis, when they are due for review, and what findings should trigger surgery. An unclear handover is a common pathway to a missed or delayed diagnosis.

The operation note should record the incision, findings (including the classification of appendicitis and the amount and site of pus), how the base and mesoappendix were secured, whether lavage or drainage was used, the closure, the antibiotic plan and the follow-up of histology.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Acute appendicitis is the commonest abdominal surgical emergency; peak incidence is in the second and third decades, and perforation is commonest at the extremes of age.`,
    `Luminal obstruction (lymphoid hyperplasia in the young, faecolith in adults) leads to distension, ischaemia, bacterial invasion, gangrene and perforation.`,
    `Visceral pain referred to the T10 dermatome causes the early periumbilical pain; somatic pain from the parietal peritoneum localises it to the right iliac fossa.`,
    `The appendicular artery is an end artery, so gangrene and perforation commonly start at the tip or antimesenteric border.`,
    `The position of the appendix changes the presentation: retrocaecal gives flank pain and a psoas sign; pelvic gives urinary or rectal symptoms and an obturator sign.`,
    `Every woman of reproductive age with abdominal pain needs a pregnancy test.`,
    `Scores (Alvarado, AIR, PAS) stratify risk: low-risk patients can be observed or discharged with safety-netting, intermediate-risk patients need imaging, high-risk patients need surgical review.`,
    `Ultrasound is first-line in children, pregnant women and young women; CT has the highest accuracy in adults; a non-visualised appendix on ultrasound is an indeterminate result.`,
    `Analgesia, including opioids, does not mask the diagnosis and should never be withheld.`,
    `Uncomplicated appendicectomy needs only a single prophylactic dose of antibiotics; complicated disease needs about 3–5 days after source control.`,
    `Antibiotics alone can treat selected imaging-confirmed uncomplicated appendicitis, but failure is more likely with an appendicolith, and it is not recommended in pregnancy.`,
    `An appendix mass is usually treated conservatively; an abscess is drained; generalised peritonitis needs resuscitation and urgent source control with complete removal of pus from the peritoneal cavity.`,
    `Every appendix must go for histology; adults over 40 treated non-operatively for a mass or abscess need colonoscopy and imaging to exclude neoplasm.`,
  ],

  examTips: [
    `When asked to discuss the management of acute appendicitis, structure your answer as resuscitation, confirmation of diagnosis, antibiotics, definitive treatment and follow-up of histology; examiners reward structure.`,
    `Know the Alvarado (MANTRELS) score by heart, including which components score two points (tenderness and leucocytosis), and be able to state its weakness in women.`,
    `In a clinical case of a young woman with right iliac fossa pain, say "pregnancy test" before you say "ultrasound"; missing ectopic pregnancy is the classic examination failure.`,
    `Be ready to describe the steps of open appendicectomy, including how to find the appendix (follow the taeniae) and what to do if the appendix is normal.`,
    `For the appendix mass, describe the Ochsner–Sherren regimen and the indications to abandon it, then explain why interval appendicectomy is now selective and why colonoscopy is needed in patients over 40.`,
    `Quote the landmark trials accurately and modestly: APPAC and CODA for antibiotics alone, STOP-IT for short antibiotic courses after source control.`,
    `Mention local realities in Part I vivas: late presentation, typhoid perforation as a differential, and safe open surgery when laparoscopy is unavailable.`,
  ],

  clinicalPearls: [
    `Anorexia is almost universal in appendicitis; a patient who is hungry and eating should make you think again.`,
    `Ask the patient to cough or to hop: pain in the right iliac fossa on these simple manoeuvres tells you about peritonism without the cruelty of deep rebound testing.`,
    `A normal white count and a normal CRP after more than 24 hours of pain make appendicitis unlikely, but either alone does not exclude it.`,
    `A few white cells in the urine do not mean urinary tract infection when the appendix lies on the ureter or bladder; do not let a urine dipstick send a patient with appendicitis home.`,
    `Sudden relief of pain after a day or two of worsening symptoms may mean perforation, not recovery; check the pulse and abdomen again.`,
    `At open surgery, if you cannot find the appendix, follow the anterior taenia down the caecum: it always leads to the base.`,
    `In a pregnant woman, the risk of fetal loss from a perforated appendix is far greater than the risk of a negative appendicectomy or of a low-dose CT.`,
    `In an older patient with appendicitis, ask yourself whether a caecal carcinoma caused it; arrange colonoscopy if the appendix was not removed.`,
  ],

  commonMistakes: [
    `Labelling right iliac fossa pain as "typhoid" or "malaria" and giving antibiotics without a diagnosis, which delays surgery and partially masks progression.`,
    `Forgetting the pregnancy test in a young woman, or accepting her statement that she cannot be pregnant.`,
    `Withholding analgesia until the surgeon arrives, in the false belief that it will mask the signs.`,
    `Treating a normal or non-visualised appendix on ultrasound as proof that appendicitis is absent.`,
    `Discharging an equivocal patient from the emergency room without a planned review and clear advice to return.`,
    `Forcing dissection of an appendix mass at open surgery, causing bowel injury or a faecal fistula, instead of draining and planning interval assessment.`,
    `Continuing antibiotics for many days after uncomplicated appendicectomy, which adds cost, side effects and resistance without benefit.`,
    `Not following up the histology report, so that a carcinoid tumour or mucinous neoplasm goes unmanaged.`,
    `Failing to examine the testes in a boy with lower abdominal pain, missing testicular torsion.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the vermiform appendix.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill Education; 2019.`,
    `Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15:27.`,
    `Gorter RR, Eker HH, Gorter-Stam MA, et al. Diagnosis and management of acute appendicitis. EAES consensus development conference 2015. Surg Endosc. 2016;30(11):4668–4690.`,
    `Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557–564.`,
    `Andersson M, Andersson RE. The appendicitis inflammatory response score: a tool for the diagnosis of acute appendicitis that outperforms the Alvarado score. World J Surg. 2008;32(8):1843–1849.`,
    `Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877–881.`,
    `Salminen P, Paajanen H, Rautio T, et al. Antibiotic therapy vs appendectomy for treatment of uncomplicated acute appendicitis: the APPAC randomized clinical trial. JAMA. 2015;313(23):2340–2348.`,
    `CODA Collaborative. A randomized trial comparing antibiotics with appendectomy for appendicitis. N Engl J Med. 2020;383(20):1907–1919.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Addiss DG, Shaffer N, Fowler BS, Tauxe RV. The epidemiology of appendicitis and appendectomy in the United States. Am J Epidemiol. 1990;132(5):910–925.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 19-year-old male student presents with 18 hours of pain that began around the umbilicus and has moved to the right iliac fossa. He has anorexia and vomited once. Temperature is 37.8 °C, pulse 96/min. He has tenderness and guarding at McBurney point and cough tenderness. White cell count is 14 × 10⁹/L with 82% neutrophils. What is the most appropriate next step?`,
      options: [
        `Discharge with oral antibiotics and review in clinic in one week`,
        `Request a CT scan of the abdomen before any further decision`,
        `Admit, give analgesia, fluids and antibiotics, and arrange appendicectomy`,
        `Observe without analgesia so that the signs are not masked`,
        `Perform a colonoscopy to exclude Crohn disease`,
      ],
      correctAnswer: 2,
      explanation: `His Alvarado score is at least 9 (migration, anorexia, vomiting, right iliac fossa tenderness, fever, leucocytosis and left shift), and 10 if his cough tenderness is counted as rebound, so appendicitis is very probable. A young man with a classic picture needs surgical treatment without imaging delay; CT is used selectively in adults with diagnostic uncertainty. Withholding analgesia is wrong because it does not improve diagnostic accuracy. Discharge on oral antibiotics without confirmation is unsafe, and colonoscopy has no role in acute presentation.`,
    },
    {
      id: 'q2',
      question: `A 24-year-old woman presents with right iliac fossa pain for 12 hours. Her last menstrual period was six weeks ago, but she says she uses condoms. Pulse is 110/min and blood pressure 100/60 mmHg. She has right iliac fossa tenderness and shoulder tip pain. What is the most important first investigation?`,
      options: [
        `Urine or serum beta-hCG pregnancy test`,
        `Abdominal ultrasound scan for the appendix`,
        `C-reactive protein`,
        `Urine microscopy and culture`,
        `Contrast-enhanced CT of the abdomen`,
      ],
      correctAnswer: 0,
      explanation: `Amenorrhoea, tachycardia, borderline hypotension and shoulder tip pain suggest a ruptured ectopic pregnancy with haemoperitoneum. A pregnancy test is mandatory in every woman of reproductive age with abdominal pain, regardless of reported contraception, and a positive result changes the pathway completely. Ultrasound will be needed but its interpretation depends on the hCG result. CRP and urine tests do not address the life-threatening differential, and CT exposes a possible pregnancy to radiation before the key fact is known.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old man presents with right loin and flank pain, mild fever and anorexia. Anterior abdominal tenderness is mild with no guarding. Extension of the right hip with the patient lying on his left side causes pain. Urinalysis shows a few red cells. Which position of the appendix best explains these findings?`,
      options: [
        `Pelvic`,
        `Pre-ileal`,
        `Subcaecal`,
        `Post-ileal`,
        `Retrocaecal`,
      ],
      correctAnswer: 4,
      explanation: `A retrocaecal appendix lies behind the caecum on the psoas muscle, so anterior signs are mild, pain is felt in the flank or loin, extension of the hip stretches the inflamed psoas (positive psoas sign), and irritation of the nearby ureter may cause haematuria. A pelvic appendix gives suprapubic pain, urinary frequency, rectal tenderness and a positive obturator sign. Pre-ileal and post-ileal appendices tend to give central pain and features of small bowel irritation. A subcaecal appendix produces tenderness below McBurney point.`,
    },
    {
      id: 'q4',
      question: `A 22-year-old man with clinically suspected appendicitis is in severe pain in the emergency room. The house officer asks whether intravenous morphine can be given before the surgical registrar examines him in 30 minutes. What is the best advice?`,
      options: [
        `Withhold all analgesia until the registrar has examined him`,
        `Give titrated intravenous morphine now, as it does not reduce diagnostic accuracy`,
        `Give only intramuscular pethidine because morphine causes sphincter spasm`,
        `Give a non-steroidal anti-inflammatory drug only, to avoid masking signs`,
        `Give analgesia only after an ultrasound has confirmed the diagnosis`,
      ],
      correctAnswer: 1,
      explanation: `Randomised trials and systematic reviews show that opioid analgesia does not reduce the accuracy of diagnosis of appendicitis or the acute abdomen, and withholding pain relief is inhumane. Titrated intravenous morphine with monitoring is appropriate and may make examination easier. Delaying analgesia until examination or imaging has no benefit. The sphincter-spasm concern about morphine relates to biliary pain and is of little clinical significance. NSAIDs are useful but there is no reason to avoid opioids for fear of masking signs.`,
    },
    {
      id: 'q5',
      question: `A 26-year-old man has an Alvarado score of 6. Ultrasound by the on-call resident reports that the appendix was not visualised because of bowel gas, with no free fluid. He still has right iliac fossa tenderness. What is the most appropriate interpretation and action?`,
      options: [
        `Appendicitis has been excluded and he can be discharged`,
        `He should proceed directly to laparotomy through a midline incision`,
        `The ultrasound proves mesenteric adenitis and he needs no follow-up`,
        `The result is indeterminate; admit for active observation and further imaging such as CT`,
        `He should be started on antimalarial treatment and reviewed in a week`,
      ],
      correctAnswer: 3,
      explanation: `A non-visualised appendix on ultrasound is an indeterminate result, not a normal one. With an equivocal score and persistent tenderness, the patient needs active observation with repeated examination and, in an adult, CT if available. Discharge risks a missed diagnosis. Laparotomy through a midline incision is excessive for suspected uncomplicated appendicitis. Ultrasound has not shown enlarged nodes, so mesenteric adenitis is not proven, and treating presumed malaria without evidence delays diagnosis.`,
    },
    {
      id: 'q6',
      question: `A 28-year-old woman has CT-confirmed uncomplicated appendicitis with an appendix of 9 mm and an appendicolith at its base. She asks about treatment with antibiotics alone because she wants to avoid surgery. What is the most accurate counselling?`,
      options: [
        `Antibiotics alone succeed in nearly all patients with an appendicolith`,
        `An appendicolith increases the risk that antibiotic treatment will fail and complications occur, so surgery is preferred`,
        `Antibiotics alone are contraindicated in all patients with appendicitis`,
        `The appendicolith will dissolve with antibiotics, preventing recurrence`,
        `An appendicolith is a reason to delay surgery for six weeks`,
      ],
      correctAnswer: 1,
      explanation: `In the CODA trial and other studies, an appendicolith was associated with a higher failure rate of antibiotic treatment and more complications, so most guidelines advise appendicectomy in this group. Antibiotics alone are a valid option for selected patients with imaging-confirmed uncomplicated disease without an appendicolith, so they are not contraindicated in all patients. Faecoliths do not dissolve with antibiotics. Delaying surgery for six weeks describes interval appendicectomy, which applies to a settled mass or abscess, not acute uncomplicated disease.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old man presents with five days of right iliac fossa pain. He is febrile at 38.2 °C, pulse 98/min, and has a tender, ill-defined 6 cm mass in the right iliac fossa without generalised peritonitis. Ultrasound shows an inflammatory mass with no drainable collection. What is the most appropriate initial management?`,
      options: [
        `Immediate open appendicectomy through a gridiron incision`,
        `Immediate right hemicolectomy`,
        `Discharge on oral antibiotics with interval appendicectomy in six weeks`,
        `Admission for intravenous antibiotics, fluids, analgesia and close observation of the mass`,
        `Percutaneous drainage of the mass`,
      ],
      correctAnswer: 3,
      explanation: `This is an appendix mass (phlegmon) without an abscess or peritonitis. Standard management is the conservative Ochsner–Sherren regimen: admit, intravenous antibiotics and fluids, analgesia, and monitoring of clinical state and mass size, with surgery if he deteriorates. Immediate open surgery risks bowel injury and faecal fistula in oedematous tissue. Right hemicolectomy is not indicated without evidence of malignancy. Discharge is unsafe at this stage, and there is no collection to drain percutaneously.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old man was treated successfully with antibiotics and percutaneous drainage for a perforated appendicitis with abscess. He is now well six weeks later. What is the most important next step in his follow-up?`,
      options: [
        `Colonoscopy and follow-up imaging to exclude caecal or appendiceal neoplasm`,
        `Routine interval appendicectomy for all patients in this situation`,
        `Discharge with no further follow-up because he is asymptomatic`,
        `Long-term prophylactic oral antibiotics`,
        `Barium meal and follow-through`,
      ],
      correctAnswer: 0,
      explanation: `Adults over about 40 years treated non-operatively for complicated appendicitis have a higher rate of underlying appendiceal or caecal neoplasm, so guidelines recommend colonoscopy and follow-up imaging, with consideration of interval appendicectomy. Routine interval appendicectomy for everyone is no longer standard because recurrence is relatively uncommon. Discharge without follow-up risks missing a tumour. Prophylactic antibiotics have no role, and a barium meal examines the upper gut and small bowel rather than the caecum and colonic mucosa.`,
    },
    {
      id: 'q9',
      question: `During open appendicectomy in a 20-year-old man for an uncomplicated, inflamed appendix, the surgeon asks the house officer about postoperative antibiotics. A single prophylactic dose of ceftriaxone and metronidazole was given before incision. What is the most appropriate plan?`,
      options: [
        `Continue intravenous antibiotics for seven days`,
        `Change to oral antibiotics for five days`,
        `No further antibiotics are needed after the single prophylactic dose`,
        `Continue antibiotics until the wound sutures are removed`,
        `Give three further doses of metronidazole alone`,
      ],
      correctAnswer: 2,
      explanation: `For uncomplicated appendicitis without gangrene or perforation, a single preoperative prophylactic dose is enough; additional postoperative antibiotics do not reduce surgical site infection or abscess and add cost, side effects and antimicrobial resistance. A course of several days is reserved for complicated disease after source control. Continuing until suture removal has no evidence base, and a few extra doses of metronidazole alone add nothing useful.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old woman underwent laparotomy for perforated appendicitis with generalised peritonitis, with appendicectomy and thorough lavage. She is improving on the second postoperative day. What duration of antibiotic therapy after adequate source control is best supported by evidence?`,
      options: [
        `A single dose only`,
        `Fourteen days of intravenous therapy`,
        `Until the white cell count is completely normal, however long this takes`,
        `Six weeks of oral therapy`,
        `About four days, stopping when she is clinically improved`,
      ],
      correctAnswer: 4,
      explanation: `The STOP-IT trial showed that around four days of antibiotics after adequate source control for complicated intra-abdominal infection gave outcomes similar to longer, physiology-guided courses. Guidelines therefore recommend about 3–5 days in complicated appendicitis. A single dose is enough only for uncomplicated appendicitis. Fourteen days or six weeks is excessive and promotes resistance and Clostridioides difficile infection. Waiting for a completely normal white count prolongs therapy without benefit.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old woman at 30 weeks of gestation presents with right-sided abdominal pain, nausea and fever of 38.0 °C. Tenderness is maximal in the right flank above the iliac crest. Ultrasound cannot visualise the appendix. MRI is available. What is the most appropriate next step?`,
      options: [
        `Treat with oral antibiotics alone and review in a week`,
        `Wait for spontaneous resolution because surgery is contraindicated in the third trimester`,
        `Arrange immediate induction of labour`,
        `Perform contrast-enhanced CT as the preferred test`,
        `Perform MRI without gadolinium and involve the obstetric team`,
      ],
      correctAnswer: 4,
      explanation: `In pregnancy, ultrasound is first-line and MRI without gadolinium is the preferred second-line test when ultrasound is inconclusive. Early obstetric involvement is essential. Surgery is safe in any trimester, and the threshold to operate is low because perforation markedly increases fetal loss. Antibiotics alone are not recommended in pregnancy. Induction of labour does not treat appendicitis. CT involves fetal radiation and is reserved for when MRI is unavailable, and gadolinium is avoided in pregnancy.`,
    },
    {
      id: 'q12',
      question: `A 6-year-old boy has 24 hours of abdominal pain and vomiting. He refuses to hop and walks with a stoop. He has right iliac fossa tenderness, temperature 38.0 °C and white cell count 15 × 10⁹/L. Which scoring system is designed specifically for this patient group?`,
      options: [
        `Alvarado score`,
        `Adult Appendicitis Score`,
        `Paediatric Appendicitis Score`,
        `Glasgow–Blatchford score`,
        `Ranson criteria`,
      ],
      correctAnswer: 2,
      explanation: `The Paediatric Appendicitis Score (Samuel, 2002) was designed for children and gives two points for cough, percussion or hopping tenderness and two for right iliac fossa tenderness. The Alvarado score was developed in a mixed population and performs less well in children. The Adult Appendicitis Score is for adults. The Glasgow–Blatchford score stratifies upper gastrointestinal bleeding, and the Ranson criteria predict severity in acute pancreatitis.`,
    },
    {
      id: 'q13',
      question: `A 20-year-old man had an open appendicectomy for perforated appendicitis seven days ago. He now has a swinging fever, diarrhoea, tenesmus and lower abdominal discomfort. The wound is clean. What is the most likely diagnosis?`,
      options: [
        `Surgical site infection`,
        `Pelvic abscess`,
        `Adhesive small bowel obstruction`,
        `Clostridioides difficile colitis`,
        `Stump appendicitis`,
      ],
      correctAnswer: 1,
      explanation: `A swinging fever with diarrhoea, tenesmus and lower abdominal discomfort about a week after surgery for perforated appendicitis is classic for pelvic abscess, which irritates the rectum. Rectal examination may reveal a tender boggy mass and ultrasound or CT confirms it. Surgical site infection would affect the wound, which is clean. Adhesive obstruction causes colicky pain, vomiting and distension. Clostridioides difficile colitis causes diarrhoea but not usually a swinging fever with tenesmus and a pelvic mass, though stool testing is reasonable if doubt remains. Stump appendicitis occurs months to years later.`,
    },
    {
      id: 'q14',
      question: `At open appendicectomy in a 23-year-old woman with suspected appendicitis, the appendix looks normal. There is no pus. What is the most important next step?`,
      options: [
        `Close the wound immediately and tell the patient nothing was found`,
        `Perform a right hemicolectomy`,
        `Close the wound and start antimalarials`,
        `Inspect the terminal ileum for Meckel diverticulum or ileitis and examine the ovaries and tubes`,
        `Leave a drain in the pelvis and close`,
      ],
      correctAnswer: 3,
      explanation: `When the appendix is normal, the surgeon must look for another cause: inspect at least 60 cm of terminal ileum for Meckel diverticulum or Crohn ileitis, examine the ovaries and tubes for cysts, torsion or salpingitis, and look for turbid or bile-stained fluid suggesting a higher cause. Closing without looking may miss treatable disease. Right hemicolectomy is not indicated without a tumour. Antimalarials and a pelvic drain do not address the unexplained findings.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old man undergoes appendicectomy. Histology shows a 2.5 cm well-differentiated neuroendocrine (carcinoid) tumour at the base of the appendix with mesoappendiceal invasion. What is the most appropriate management?`,
      options: [
        `Right hemicolectomy after staging and multidisciplinary discussion`,
        `No further treatment because appendicectomy is curative`,
        `Repeat appendicectomy to widen the margin`,
        `Radiotherapy to the right iliac fossa`,
        `Annual abdominal ultrasound only`,
      ],
      correctAnswer: 0,
      explanation: `Appendiceal neuroendocrine tumours over 2 cm, at the base, or with mesoappendiceal or lymphovascular invasion carry a risk of nodal spread, so right hemicolectomy to clear the ileocolic nodes is recommended after staging and multidisciplinary review. Appendicectomy alone is usually curative only for tumours under 1 cm at the tip without adverse features. A repeat appendicectomy is not possible. Radiotherapy has no role, and ultrasound surveillance alone would leave involved nodes untreated.`,
    },
    {
      id: 'q16',
      question: `A 23-year-old man has been ill with fever and headache for 12 days, treated at a patent medicine store for malaria. He now has sudden worsening generalised abdominal pain, guarding and rigidity throughout the abdomen. Pulse is 120/min. Which diagnosis must be considered alongside perforated appendicitis?`,
      options: [
        `Mesenteric adenitis`,
        `Acute cholecystitis`,
        `Ureteric colic`,
        `Typhoid ileal perforation`,
        `Testicular torsion`,
      ],
      correctAnswer: 3,
      explanation: `A prolonged febrile illness with headache, followed in the second or third week by generalised peritonitis, is typical of typhoid ileal perforation, which is common in Nigeria. It requires resuscitation and laparotomy with repair or resection of the ileum rather than appendicectomy. Mesenteric adenitis does not cause generalised peritonitis. Cholecystitis gives right upper quadrant pain. Ureteric colic produces loin-to-groin colicky pain without peritonism, and testicular torsion presents with scrotal pain and swelling.`,
    },
    {
      id: 'q17',
      question: `A 72-year-old woman presents with three days of vague lower abdominal pain, low-grade fever and anorexia. She has mild right iliac fossa tenderness without guarding. White count is 11 × 10⁹/L and CRP is raised. Which imaging test is most appropriate?`,
      options: [
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `Plain abdominal radiograph`,
        `Barium enema`,
        `MRI of the lumbar spine`,
        `No imaging; proceed directly to laparoscopic appendicectomy`,
      ],
      correctAnswer: 0,
      explanation: `Older patients present atypically, have higher perforation rates, and have important alternative diagnoses such as caecal carcinoma, diverticulitis, mesenteric ischaemia and aortic aneurysm. Contrast-enhanced CT has the highest accuracy in adults and identifies these alternatives, so it is the investigation of choice. Plain films rarely help. Barium enema is contraindicated in suspected perforation and is outdated for this purpose. Lumbar spine MRI is irrelevant, and operating without imaging is inappropriate when the differential is wide.`,
    },
    {
      id: 'q18',
      question: `During open appendicectomy through a Lanz incision, the house officer cannot find the appendix. The caecum has been delivered into the wound. What is the most reliable way to locate the base of the appendix?`,
      options: [
        `Follow the terminal ileum proximally`,
        `Follow the ascending colon up to the hepatic flexure`,
        `Follow the taeniae coli of the caecum to where they converge`,
        `Palpate for the ileocolic artery at the root of the mesentery`,
        `Extend the incision to a full midline laparotomy at once`,
      ],
      correctAnswer: 2,
      explanation: `The three taeniae coli converge at the base of the appendix, so following the anterior taenia down the caecum is the most reliable way to find it, whatever the position of the tip. Following the ileum proximally leads away from the caecum. The hepatic flexure is in the wrong direction. Palpating the ileocolic artery does not localise the base. Extending the incision may sometimes be needed, but it should not be the first manoeuvre when the caecum is already in view.`,
    },
    {
      id: 'q19',
      question: `A 25-year-old man is found at laparoscopy to have a perforated appendix with generalised purulent peritonitis. His blood pressure was 85/50 mmHg on arrival and improved to 110/70 mmHg after fluid resuscitation. Which component of the operation is most important in addition to appendicectomy?`,
      options: [
        `Routine placement of multiple drains for 2 weeks`,
        `Formation of a defunctioning ileostomy`,
        `Right hemicolectomy`,
        `Primary skin closure with a non-absorbable suture`,
        `Removal of all pus and debris from every quadrant of the peritoneal cavity, with samples sent for culture`,
      ],
      correctAnswer: 4,
      explanation: `In generalised purulent peritonitis, source control means removing the appendix and clearing pus from the whole peritoneal cavity, with cultures taken. Whether this is done by suction alone or with saline lavage matters less than its completeness; WSES 2020 found no advantage of irrigation over suction at laparoscopy. Routine prolonged drainage does not improve outcomes. A defunctioning ileostomy and right hemicolectomy are not needed for perforated appendicitis without a tumour or caecal necrosis. In heavy contamination the skin is often left open or closed loosely rather than closed primarily.`,
    },
    {
      id: 'q20',
      question: `Which statement about the blood supply of the appendix best explains why gangrene and perforation usually begin at the tip or antimesenteric border?`,
      options: [
        `The appendix receives a dual supply from the right colic and middle colic arteries`,
        `The appendicular artery is an end artery that runs in the free edge of the mesoappendix`,
        `The appendicular artery arises directly from the aorta`,
        `The appendix drains into the systemic veins, causing early venous congestion`,
        `The appendix has no lymphatic drainage`,
      ],
      correctAnswer: 1,
      explanation: `The appendicular artery, usually from the inferior division of the ileocolic artery, is an end artery running in the free edge of the mesoappendix. When it thromboses in inflammation, there is no collateral supply, so the parts most distant from the supply (the tip and antimesenteric border) become gangrenous and perforate first. The appendix does not have a dual colic supply or an aortic origin, it drains to the portal system, and it has lymphatic drainage to ileocolic nodes.`,
    },
    {
      id: 'q21',
      question: `A 4-year-old girl presents with three days of fever, vomiting and diarrhoea, now with abdominal distension and diffuse tenderness. Her parents thought she had gastroenteritis. Why are perforation rates highest in children of this age?`,
      options: [
        `Delayed diagnosis together with a small, thin omentum that walls off infection poorly`,
        `The appendix is longest in this age group`,
        `Faecoliths are present in nearly all young children`,
        `Children produce fewer white cells in response to infection`,
        `Lymphoid tissue in the appendix is absent before five years`,
      ],
      correctAnswer: 0,
      explanation: `Young children cannot describe their symptoms, the illness is often attributed to gastroenteritis, malaria or constipation, and the omentum is short and thin, so it cannot wall off the inflamed appendix. These factors produce high perforation rates under five years. The appendix is not longest at this age, faecoliths are not universal, white cell responses are usually normal or brisk, and lymphoid hyperplasia is in fact a common cause of obstruction in childhood.`,
    },
    {
      id: 'q22',
      question: `A 34-year-old woman undergoes laparoscopic appendicectomy. Which technique best reduces the risk of surgical site infection at the umbilical port site?`,
      options: [
        `Routine shaving of the abdomen the night before surgery`,
        `Giving prophylactic antibiotics only after the operation`,
        `Routine irrigation of the whole abdomen with antibiotic solution`,
        `Leaving a drain through the umbilical port`,
        `Removing the appendix in a retrieval bag`,
      ],
      correctAnswer: 4,
      explanation: `Extracting the appendix in a retrieval bag prevents the infected specimen from contaminating the port-site wound and is a key reason laparoscopy has lower surgical site infection rates. Shaving the night before increases infection; if hair removal is needed, clip immediately before surgery. Prophylaxis must be given before incision, not afterwards. Routine irrigation does not reduce infection in localised disease, and a drain through the port adds a route for infection.`,
    },
    {
      id: 'q23',
      question: `A 17-year-old girl has right iliac fossa pain with fever of 39 °C, vaginal discharge and bilateral lower abdominal tenderness. Vaginal examination shows cervical excitation and bilateral adnexal tenderness. Pregnancy test is negative. What is the most likely diagnosis?`,
      options: [
        `Acute appendicitis`,
        `Ruptured ectopic pregnancy`,
        `Mittelschmerz`,
        `Pelvic inflammatory disease`,
        `Ovarian torsion`,
      ],
      correctAnswer: 3,
      explanation: `High fever, vaginal discharge, bilateral lower abdominal tenderness, cervical excitation and bilateral adnexal tenderness point to pelvic inflammatory disease. Appendicitis usually gives unilateral right-sided tenderness and lower fever. Ectopic pregnancy is excluded by the negative pregnancy test. Mittelschmerz is mid-cycle pain without high fever or discharge. Ovarian torsion causes sudden severe unilateral pain with vomiting, usually without fever or cervical excitation.`,
    },
    {
      id: 'q24',
      question: `An open appendicectomy was performed for a gangrenous appendix. On the fifth postoperative day, faeculent material drains from the wound. The patient is afebrile, eating, and has no peritonism. Output is about 100 mL per day. What is the most appropriate management?`,
      options: [
        `Immediate laparotomy and right hemicolectomy`,
        `Conservative management with skin protection, nutrition and treatment of sepsis, looking for factors that prevent closure`,
        `Discharge home without follow-up`,
        `Immediate oral contrast enema under pressure to seal the fistula`,
        `Start total parenteral nutrition and wait twelve months`,
      ],
      correctAnswer: 1,
      explanation: `A low-output, controlled faecal fistula after appendicectomy in a well patient without peritonitis often closes with conservative care: skin protection and stoma appliance, nutrition, fluid and electrolyte balance, and treatment of any sepsis. Persisting fistulae prompt a search for distal obstruction, foreign body, tuberculosis, Crohn disease or malignancy. Immediate laparotomy is needed only with peritonitis. Discharge without follow-up is unsafe. Pressurised contrast does not seal fistulae, and routine parenteral nutrition is unnecessary when the patient is eating.`,
    },
    {
      id: 'q25',
      question: `A 21-year-old man has had mild periumbilical discomfort and nausea for six hours. He is not anorexic, his temperature is normal, there is no right iliac fossa tenderness, and the white count and neutrophil percentage are normal. His Alvarado score is 1. He wants to go home. What is the most appropriate management?`,
      options: [
        `Admit for urgent appendicectomy`,
        `Request emergency CT of the abdomen`,
        `Discharge with clear safety-net advice to return if pain localises, worsens or he develops vomiting or fever`,
        `Start intravenous antibiotics and observe for 48 hours`,
        `Arrange a diagnostic laparoscopy on the next list`,
      ],
      correctAnswer: 2,
      explanation: `A low Alvarado score with no localising signs and normal inflammatory markers makes appendicitis unlikely. He can be discharged with explicit advice on warning symptoms and how to return, or offered review within 24 hours. Surgery, diagnostic laparoscopy or empirical antibiotics are not justified at this risk level and may cause harm. Emergency CT exposes a young man to radiation when the pretest probability is low; imaging is reserved for intermediate-risk patients.`,
    },
  ],
};

export default article;
