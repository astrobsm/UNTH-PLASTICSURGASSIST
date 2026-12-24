import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'The Acute Abdomen: Systematic Diagnosis and Management',
  overview: `The acute abdomen is one of the oldest problems in surgery and still one of the most common reasons a surgical resident is called to the emergency room. The term describes abdominal pain of recent onset, usually less than a week, that is severe enough to make the patient seek urgent care and that may need an urgent decision about operation. It is a syndrome, not a diagnosis. Behind the same complaint of "belly pain" lie conditions as different as a ruptured ectopic pregnancy that will kill within hours, a typhoid perforation of the terminal ileum that will kill within days, a sigmoid volvulus that can be untwisted with a tube, an attack of biliary colic that will settle with analgesia, and a diabetic ketoacidosis or sickle cell crisis that needs no operation at all.

The task of the surgeon is therefore not to name the disease at the first encounter but to answer three questions in order. First, is this patient physiologically unstable, and what must be done in the next few minutes to keep them alive? Second, does this patient need an operation or an intervention, and how urgently? Third, what is the most likely diagnosis, and which investigations will confirm it or change the plan? Answering these questions well depends on a careful history, a patient and complete examination, a small number of well-chosen investigations, and repeated reassessment by the same clinician. Imaging, particularly computed tomography, has transformed diagnostic accuracy, but it has not replaced clinical judgement, and in much of Nigeria it is not available at the hour when the decision must be made.

In West African practice the spectrum of disease differs from that in European and North American textbooks. Typhoid ileal perforation, obstructed and strangulated external hernias, sigmoid volvulus and ileosigmoid knotting, intussusception presenting late in infants, Ascaris worm bolus obstruction in children, abdominal tuberculosis, ruptured ectopic pregnancy and abdominal trauma account for a large share of emergency laparotomies. Patients often arrive late, after days of herbal remedies, enemas or purgatives, dehydrated and septic, and many cannot afford investigations before operation. These realities shape how we resuscitate, when we operate and what operation we choose.

This lecture covers definitions and epidemiology, the applied anatomy and physiology of abdominal pain, the main pathophysiological mechanisms, the history and examination, investigations and their interpretation, resuscitation and decision making, the important inflammatory, obstructive, perforative, ischaemic and haemorrhagic conditions, operative principles including damage control, complications and prognosis, special groups and practice in resource-limited settings. It is written for the junior resident preparing for the WACS and NPMCN Part I examinations, but it is meant equally for the night on call.`,
  learningObjectives: [
    `Define the acute abdomen and classify its causes by mechanism (inflammation, obstruction, perforation, ischaemia, haemorrhage) and by system, including important medical mimics`,
    `Explain the neuroanatomy of visceral, somatic and referred pain and use it to interpret the site, character and migration of abdominal pain`,
    `Take a focused history and perform a complete abdominal examination, including the hernial orifices, rectal and pelvic examination, and elicit and interpret peritoneal signs`,
    `Select and interpret laboratory tests and imaging (erect chest X-ray, plain abdominal film, ultrasound and CT) appropriately, and know their pitfalls`,
    `Resuscitate the shocked or septic patient with an acute abdomen and decide on the urgency and type of intervention using a structured algorithm`,
    `Describe the diagnosis, scoring systems and management of appendicitis, acute cholecystitis and cholangitis, acute pancreatitis, diverticulitis, typhoid perforation, perforated peptic ulcer, bowel obstruction, volvulus, mesenteric ischaemia and ruptured ectopic pregnancy`,
    `Apply the principles of source control, emergency laparotomy, damage control surgery and recognition of abdominal compartment syndrome`,
    `Recognise how presentation differs in children, the elderly, pregnant women and immunocompromised patients, and adapt management to resource-limited settings`
  ],
  sections: [
    {
      title: 'Definitions, Classification and Epidemiology',
      content: `The **acute abdomen** is abdominal pain of sudden or recent onset, usually less than seven days, often associated with signs of peritoneal irritation or systemic upset, in which the possibility of a condition requiring urgent surgical treatment must be considered. The term **surgical abdomen** is sometimes used loosely for patients who clearly need operation, but it is better avoided because it encourages premature closure. **Peritonitis** is inflammation of the peritoneum and may be localised or generalised, primary (spontaneous, without a breach of the gut), secondary (due to perforation, inflammation or ischaemia of an intra-abdominal organ, by far the commonest) or tertiary (persistent or recurrent infection after adequate treatment of secondary peritonitis, usually in critically ill patients).

The causes of the acute abdomen are best remembered by mechanism, because the mechanism determines both the clinical picture and the urgency.

| Mechanism | Typical examples | Usual tempo |
|---|---|---|
| Inflammation | Appendicitis, cholecystitis, pancreatitis, diverticulitis, pelvic inflammatory disease | Hours to days |
| Obstruction of a hollow viscus | Adhesive or hernial small bowel obstruction, volvulus, intussusception, biliary or ureteric colic | Hours to days |
| Perforation | Perforated peptic ulcer, typhoid perforation, perforated diverticulum or colonic cancer | Sudden, minutes |
| Ischaemia | Strangulated hernia, closed loop obstruction, acute mesenteric ischaemia, torsion of ovary or testis | Hours |
| Haemorrhage | Ruptured ectopic pregnancy, ruptured abdominal aortic aneurysm, splenic or hepatic rupture, bleeding into a tumour | Minutes to hours |
| Trauma | Blunt or penetrating injury to solid or hollow organs | Variable |
| Medical mimics | Diabetic ketoacidosis, sickle cell crisis, inferior myocardial infarction, lower lobe pneumonia, porphyria, herpes zoster | Variable |`,
      subsections: [
        {
          title: 'Global epidemiology',
          content: `Abdominal pain is one of the commonest reasons for attendance at emergency departments worldwide. A large proportion of patients, in many published series a third or more, are discharged with **non-specific abdominal pain**, meaning no cause is found and the pain settles. Among the surgical causes in high-income countries, acute appendicitis, acute cholecystitis, small bowel obstruction from adhesions, diverticulitis and perforated peptic ulcer predominate. Appendicitis is the commonest general surgical emergency in most countries and the lifetime risk is often quoted at around 7–8%. In ageing populations, mesenteric ischaemia, complicated diverticular disease, colorectal cancer presenting as obstruction and ruptured aortic aneurysm become more frequent, and the mortality of emergency laparotomy rises steeply with age and comorbidity. National audits such as the United Kingdom National Emergency Laparotomy Audit have shown that emergency laparotomy carries a substantially higher mortality than most elective major surgery, and that timely senior involvement, early antibiotics in sepsis and postoperative critical care improve outcomes.`
        },
        {
          title: 'The West African pattern',
          content: `Published series from Nigerian and other West African teaching hospitals describe a different mix. In adults, **obstructed and strangulated external hernias** have traditionally been a leading cause of intestinal obstruction, although adhesive obstruction is increasing as more abdominal operations are performed, including caesarean sections. **Sigmoid volvulus** is common across what has been called the African volvulus belt, and **ileosigmoid knotting**, rare elsewhere, is a recognised and lethal entity. **Typhoid ileal perforation** remains an important cause of generalised peritonitis in children and young adults, with high morbidity from wound infection, faecal fistula and re-operation. **Intussusception** in infants often presents late, with a high proportion requiring operation and bowel resection because enema reduction is not available or the child arrives with peritonitis. **Ascaris lumbricoides** can cause worm bolus obstruction, volvulus or biliary symptoms in children. **Abdominal tuberculosis** causes ileocaecal strictures, adhesions and peritonitis, and is more frequent among people living with HIV. **Ruptured ectopic pregnancy** is a common gynaecological emergency and an important cause of maternal death. Penetrating and blunt abdominal trauma from road traffic crashes and violence add a further load.

Late presentation is the common thread. Patients frequently arrive after days of self-medication, traditional treatment, purgatives or enemas, so the surgeon meets established peritonitis, gangrenous bowel and septic shock rather than early disease. Exact local incidence figures vary greatly between centres and periods, so the resident should read the recent series from their own hospital rather than rely on a single quoted number.`
        },
        {
          title: 'Medical, urological and gynaecological mimics',
          content: `Not every acute abdomen is surgical, and an unnecessary laparotomy in a patient with ketoacidosis or a sickle cell crisis carries real harm. Equally, some urgent conditions outside the gut present as abdominal pain and are missed because the examination stops at the umbilicus.

| Condition | Clues | Key test |
|---|---|---|
| Diabetic ketoacidosis | Polyuria, thirst, Kussmaul breathing, vomiting | Capillary glucose, ketones, blood gas |
| Inferior myocardial infarction | Epigastric pain, sweating, risk factors | Electrocardiogram, troponin |
| Lower lobe pneumonia | Cough, fever, tachypnoea, upper abdominal pain | Chest examination and X-ray |
| Sickle cell crisis | Known HbSS, pain at other sites, similar previous episodes | Haemoglobin genotype, response to treatment |
| Ureteric colic | Loin to groin colic, restlessness, haematuria | Urinalysis, ultrasound or non-contrast CT |
| Testicular torsion | Sudden scrotal or lower abdominal pain in a boy or young man | Clinical; immediate scrotal exploration |
| Ovarian torsion | Sudden unilateral pelvic pain, vomiting, adnexal mass | Ultrasound; early laparoscopy |
| Pelvic inflammatory disease | Bilateral lower pain, discharge, cervical excitation | Pregnancy test, swabs, ultrasound |
| Acute porphyria, lead poisoning, herpes zoster | Neuropsychiatric features, occupational exposure, dermatomal rash | Urine porphobilinogen, blood lead, inspection |

Testicular and ovarian torsion are surgical emergencies in their own right, with a short window before the gonad is lost, so suspicion should lead to exploration rather than repeated imaging.`
        }
      ]
    },
    {
      title: 'Applied Anatomy and the Physiology of Pain',
      content: `Understanding why abdominal pain behaves as it does is the key to interpreting the history. Pain from the abdomen travels by two different routes, and the transition from one to the other is the basis of many classic presentations.

**Visceral pain** arises from the walls of hollow organs and the capsules of solid organs. Its receptors respond to stretch, distension, forceful contraction, ischaemia and chemical inflammation, but not to cutting or burning; bowel can be divided without pain in an awake patient. Visceral afferents travel with the sympathetic nerves, enter the spinal cord at several segments on both sides, and are therefore poorly localised and felt in the midline. The pain is dull, deep, crampy or colicky, and is often accompanied by autonomic features: pallor, sweating, nausea, vomiting and restlessness. The site of visceral pain reflects the embryological origin of the organ.

| Embryological gut | Organs | Site of visceral pain | Spinal segments |
|---|---|---|---|
| Foregut | Stomach, first part of duodenum, liver, biliary tree, pancreas | Epigastrium | T5–T9 |
| Midgut | Second part of duodenum to the proximal two thirds of transverse colon, appendix | Periumbilical | T10–T11 |
| Hindgut | Distal transverse colon to upper anal canal, bladder | Suprapubic (hypogastric) | T11–L1 |

**Somatic (parietal) pain** arises from the parietal peritoneum, which is supplied by the same segmental somatic nerves as the overlying abdominal wall (the lower six thoracic nerves and the first lumbar nerve). It is sharp, constant, precisely localised to the site of irritation and made worse by movement, coughing and pressure. The patient with parietal pain lies still; the patient with colic writhes. This difference is one of the most useful observations at the bedside.`,
      subsections: [
        {
          title: 'Referred pain and shifting pain',
          content: `**Referred pain** is felt at a site distant from the diseased organ but supplied by the same spinal segment. Irritation of the central diaphragm, supplied by the phrenic nerve (C3–C5), is felt at the shoulder tip; this is Kehr's sign of blood under the left hemidiaphragm after splenic rupture, and shoulder tip pain is also seen with ruptured ectopic pregnancy and perforated ulcer. Biliary pain is commonly referred to the right scapula. Ureteric colic radiates from loin to groin and into the labium or testis along the genitofemoral and ilioinguinal territories. Pain from the hip or the spine can be referred to the abdomen, and lower lobe pneumonia or pleurisy can produce upper abdominal pain and even guarding through the lower intercostal nerves.

**Shifting pain** describes the change from visceral to somatic pain as an inflammatory process spreads from the organ to the parietal peritoneum. In appendicitis, obstruction and distension of the appendix produce periumbilical visceral pain; several hours later, inflammation reaches the parietal peritoneum in the right iliac fossa and the pain becomes sharp and localised there. A perforated duodenal ulcer may leak fluid down the right paracolic gutter and produce right iliac fossa pain, which is a recognised cause of a wrong diagnosis of appendicitis.`
        },
        {
          title: 'The peritoneum and its spaces',
          content: `The peritoneal cavity is divided by the transverse mesocolon into supracolic and infracolic compartments, and the paracolic gutters connect them with the pelvis. Fluid from an upper abdominal perforation tracks down the right paracolic gutter to the right iliac fossa and pelvis. The pelvis and the subphrenic and subhepatic spaces (including the hepatorenal pouch of Morison, the most dependent part of the supracolic compartment in the supine patient) are the common sites of residual abscesses after peritonitis. The greater omentum migrates towards and walls off inflamed areas, which explains the formation of an appendix mass; it is short and poorly developed in young children, which is one reason why appendicitis in children perforates and spreads more readily.

The peritoneum has a surface area roughly equal to that of the skin and acts as a large semipermeable membrane. When it is inflamed, large volumes of fluid shift into the peritoneal cavity and bowel wall, and bacteria and endotoxin are absorbed through the diaphragmatic lymphatics, which explains the rapid hypovolaemia and septic shock of generalised peritonitis.`
        }
      ]
    },
    {
      title: 'Pathophysiology of the Main Mechanisms',
      content: `Each mechanism produces a recognisable sequence of local and systemic events. Thinking in mechanisms helps the resident predict what will happen if treatment is delayed, and therefore how urgent the situation is.`,
      subsections: [
        {
          title: 'Inflammation and peritonitis',
          content: `Luminal obstruction of a blind-ending organ, such as the appendix by a faecolith or lymphoid hyperplasia, or the gallbladder by a stone in Hartmann's pouch, raises intraluminal pressure, impairs venous drainage and then arterial supply, allows bacterial overgrowth and invasion of the wall, and ends in gangrene and perforation if unrelieved. The local response produces fibrinous exudate, omental and bowel adhesion and, if contained, a phlegmon or abscess. If containment fails, generalised peritonitis follows. The systemic inflammatory response, driven by cytokines such as tumour necrosis factor and interleukins, produces fever, tachycardia, tachypnoea and leucocytosis, and in severe cases capillary leak, hypotension and organ dysfunction. **Sepsis** is now defined as life-threatening organ dysfunction caused by a dysregulated host response to infection, and **septic shock** as sepsis with vasopressor requirement to keep the mean arterial pressure at or above 65 mmHg and a serum lactate above 2 mmol/L despite adequate fluid resuscitation.`
        },
        {
          title: 'Obstruction and strangulation',
          content: `In mechanical bowel obstruction, the bowel above the obstruction dilates with swallowed air and with secretions that are no longer absorbed. Peristalsis initially increases, producing colic and hyperactive bowel sounds, then fatigues. Vomiting, sequestration of fluid in the lumen and bowel wall, and reduced intake produce dehydration, haemoconcentration, prerenal kidney injury and electrolyte disturbance. As the wall distends, the intramural pressure rises, mucosal perfusion falls and bacteria translocate.

**Strangulation** means compromise of the blood supply. It occurs when a loop is trapped in a hernial neck, twisted in a volvulus or trapped in a **closed loop** (a segment obstructed at both ends, as in volvulus, a loop through an adhesive band, or a large bowel obstruction with a competent ileocaecal valve). Venous return fails first, the loop becomes congested and oedematous, arterial inflow then fails, and the bowel becomes gangrenous and perforates. The clinical warning signs are continuous rather than colicky pain, tachycardia, fever, localised tenderness or peritonism, a tender irreducible hernia, leucocytosis and rising lactate. No single sign is reliable, and the absence of these signs does not exclude strangulation.`
        },
        {
          title: 'Perforation, ischaemia and haemorrhage',
          content: `**Perforation** of a hollow viscus releases gastric, biliary, small bowel or faecal content into the peritoneal cavity. Gastric and duodenal content is initially a chemical peritonitis with relatively few organisms because of gastric acidity; within hours it becomes bacterial. Colonic perforation releases a heavy mixed aerobic and anaerobic load and produces faecal peritonitis, which carries the highest mortality.

**Acute mesenteric ischaemia** results from arterial embolism (often from the heart in atrial fibrillation, typically lodging just beyond the origin of the middle colic artery in the superior mesenteric artery), arterial thrombosis on atherosclerosis, mesenteric venous thrombosis, or non-occlusive ischaemia in low-flow states. The mucosa is the most sensitive layer and dies first, so the early phase produces severe visceral pain with few abdominal signs; peritonism appears only when the full thickness of the wall is infarcted.

**Haemorrhage** into the peritoneal cavity or retroperitoneum produces hypovolaemic shock. Blood is an irritant, but a large haemoperitoneum may produce surprisingly little guarding, and the dominant findings are pallor, tachycardia, hypotension and abdominal distension or shoulder tip pain.`
        }
      ]
    },
    {
      title: 'Clinical Assessment: The History',
      content: `A good history in the acute abdomen is focused but complete. In the shocked patient, history taking happens in parallel with resuscitation, from the patient, relatives and the referring note. In the stable patient, take time: the history gives the diagnosis more often than any test.

The pain should be characterised systematically. A useful structure is site, onset, character, radiation, associated symptoms, timing, exacerbating and relieving factors, and severity.

| Feature | What to ask | What it suggests |
|---|---|---|
| Site at onset and now | Where did it start, where is it now | Visceral to somatic shift (appendicitis); site of organ |
| Onset | Sudden (seconds), rapid (minutes), gradual (hours) | Sudden: perforation, rupture, torsion, embolism |
| Character | Colicky, constant, burning, tearing | Colic: obstruction of a hollow tube; constant: inflammation or ischaemia |
| Radiation | Back, shoulder, groin, scapula | Back: pancreatitis, aneurysm; groin: ureteric colic |
| Associated features | Vomiting, bowel habit, urinary, menstrual, fever | Vomiting before pain suggests a medical cause or gastroenteritis |
| Severity relative to signs | Is pain out of proportion to tenderness | Mesenteric ischaemia, early strangulation |`,
      subsections: [
        {
          title: 'Associated symptoms and their meaning',
          content: `**Vomiting** that follows the onset of pain is typical of surgical conditions; vomiting that precedes pain suggests gastroenteritis or a medical cause. Early, frequent, bilious vomiting suggests a high small bowel obstruction; late, faeculent vomiting suggests distal obstruction. Bile-stained vomiting in a neonate is malrotation with volvulus until proven otherwise.

**Bowel habit**: absolute constipation (no faeces or flatus) indicates complete obstruction, but a patient with high small bowel obstruction may pass stool from the distal bowel in the early hours. Diarrhoea occurs in gastroenteritis but also in pelvic appendicitis, pelvic abscess, partial obstruction and mesenteric ischaemia. Red currant jelly stool in an infant suggests intussusception. A preceding history of fever, headache and malaise for one to three weeks, with a sudden worsening of abdominal pain, is the classic story of typhoid perforation.

**Urinary symptoms** occur in renal colic and pyelonephritis but also in appendicitis lying against the ureter or bladder. **Gynaecological history** is mandatory in every woman of reproductive age: last menstrual period, contraception, previous ectopic pregnancy or pelvic infection, vaginal bleeding or discharge. Assume pregnancy is possible until a test shows otherwise.`
        },
        {
          title: 'Background history that changes management',
          content: `Ask about previous abdominal operations (adhesions; previous appendicectomy or cholecystectomy removes those diagnoses), known hernias, previous similar episodes (biliary colic, recurrent volvulus), peptic ulcer disease and the use of non-steroidal anti-inflammatory drugs or aspirin (perforated ulcer), alcohol and gallstones (pancreatitis), atrial fibrillation, recent myocardial infarction or vascular disease (mesenteric ischaemia), sickle cell disease (abdominal crisis, gallstones, splenic sequestration in children), diabetes (ketoacidosis), HIV status and antiretroviral therapy (tuberculosis, cytomegalovirus colitis, lymphoma), anticoagulants (rectus sheath haematoma, retroperitoneal bleeding) and steroids (masked signs). Ask what treatment has already been given, including herbal remedies, enemas, purgatives and analgesics, because purgatives can precipitate perforation in obstruction and analgesics may blunt signs. Record weight loss and change in bowel habit, which raise the possibility of an obstructing colorectal cancer.`
        }
      ]
    },
    {
      title: 'Clinical Assessment: The Examination',
      content: `Begin with the whole patient before the abdomen. Note the general appearance: lying still with knees flexed (peritonitis), rolling about (colic), pale and sweaty (haemorrhage, shock), jaundiced (biliary obstruction, cholangitis, haemolysis), dehydrated (obstruction), wasted (malignancy, tuberculosis). Record the vital signs and calculate the shock index (heart rate divided by systolic blood pressure); a value above about 0.9–1.0 should prompt concern for significant hypovolaemia or sepsis. Measure the temperature, respiratory rate, capillary refill and urine output, and check blood glucose at the bedside. Examine the chest, because pneumonia and pleural effusion can mimic upper abdominal disease, and listen to the heart for atrial fibrillation.

Examine the abdomen with the patient lying flat, fully exposed from nipples to knees with dignity preserved, and in this order: inspection, palpation, percussion and auscultation. Always start palpation away from the point of maximal pain and watch the face rather than the hand. **Always examine the hernial orifices and the external genitalia**, because a small strangulated femoral hernia in an elderly woman, or a torted testis in a boy complaining of abdominal pain, is easily missed.`,
      subsections: [
        {
          title: 'Signs of peritoneal irritation',
          content: `- **Tenderness** is pain on palpation; it is local in localised disease and diffuse in generalised peritonitis.
- **Guarding** is reflex contraction of the abdominal wall muscles over an inflamed area. Voluntary guarding can be overcome by distraction; involuntary guarding cannot.
- **Rigidity** is constant, involuntary board-like contraction of the whole abdominal wall, classically seen with a perforated peptic ulcer releasing acid gastric content. It may be absent in the elderly, the obese, the immunosuppressed, patients on steroids and those with a lax abdominal wall after pregnancy.
- **Rebound tenderness** is pain on sudden release of pressure. Deep rebound testing is unkind and adds little to gentle percussion tenderness, which elicits the same information with less distress.
- **Cough tenderness** and pain on gently shaking the bed or asking the patient to hop (in children) are humane tests of peritoneal irritation.
- **Absent bowel sounds** suggest paralytic ileus from peritonitis; high-pitched, tinkling sounds suggest mechanical obstruction.`
        },
        {
          title: 'Special signs and what they mean',
          content: `| Sign | How it is elicited | Associated condition |
|---|---|---|
| Murphy's sign | Inspiratory arrest on palpation below the right costal margin | Acute cholecystitis |
| Rovsing's sign | Pressure in the left iliac fossa causes pain in the right iliac fossa | Appendicitis |
| Psoas sign | Pain on extension of the right hip | Retrocaecal appendicitis, psoas abscess |
| Obturator sign | Pain on internal rotation of the flexed right hip | Pelvic appendicitis, pelvic abscess |
| Cullen's sign | Periumbilical bruising | Haemorrhagic pancreatitis, ruptured ectopic pregnancy |
| Grey Turner's sign | Flank bruising | Retroperitoneal haemorrhage, severe pancreatitis |
| Kehr's sign | Left shoulder tip pain | Splenic rupture, blood under the diaphragm |
| Cervical excitation | Pain on moving the cervix | Pelvic inflammatory disease, ectopic pregnancy |
| Loss of liver dullness | Resonance over the liver on percussion | Free intraperitoneal gas |

Look for a **pulsatile expansile mass** above the umbilicus in an older patient with back pain (abdominal aortic aneurysm), a **sausage-shaped mass** in an infant (intussusception), an **appendix mass** in the right iliac fossa, and **visible peristalsis** and distension (obstruction). A **digital rectal examination** is indicated when its result will change management: it can reveal pelvic tenderness, a pelvic abscess, an empty rectum in obstruction, blood or mucus, a rectal tumour or the apex of an intussusception. A **pelvic and speculum examination** is part of the assessment of lower abdominal pain in women when appropriate consent and a chaperone are available.`
        },
        {
          title: 'Serial examination by the same clinician',
          content: `The single most powerful diagnostic tool in the equivocal acute abdomen is **active observation**: re-examination by the same clinician every few hours, with a clear record of the vital signs, the site and extent of tenderness, and the response to fluids and analgesia. Signs that are evolving, such as tenderness spreading from the right iliac fossa or a pulse that rises despite fluids, carry more weight than any single observation. Observation must be active, with a plan, a time for the next review and a threshold for imaging or operation. Passive admission "for observation" without a named reviewer is a common source of delayed diagnosis.`
        }
      ]
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations should answer specific questions that the clinical assessment has raised. They should never delay resuscitation or the operation in a patient who obviously needs one, such as a shocked patient with a ruptured ectopic pregnancy or a patient with generalised peritonitis and free gas.`,
      subsections: [
        {
          title: 'Laboratory tests',
          content: `| Test | Main use | Interpretation and pitfalls |
|---|---|---|
| Urine pregnancy test or serum beta-hCG | Every woman of reproductive age | Positive test with pain or bleeding is ectopic until proven otherwise |
| Full blood count | Infection, haemorrhage, haemolysis | Leucocytosis is non-specific; a normal count does not exclude appendicitis; the elderly and immunosuppressed may not mount a response |
| C-reactive protein | Inflammation | Rises after 12–24 hours; very high values favour complicated disease |
| Urea, creatinine, electrolytes | Dehydration, kidney injury | Raised urea out of proportion to creatinine suggests dehydration or upper gastrointestinal bleeding |
| Serum lipase or amylase | Pancreatitis | Above three times the upper limit supports pancreatitis; amylase can also rise in perforation, ischaemia and ectopic pregnancy |
| Liver function tests | Biliary disease | Raised bilirubin and alkaline phosphatase suggest common duct obstruction |
| Blood glucose | Diabetes, ketoacidosis | Ketoacidosis can mimic the acute abdomen |
| Arterial or venous blood gas and lactate | Perfusion, sepsis, ischaemia | Raised lactate is a marker of hypoperfusion; normal lactate does not exclude early ischaemia |
| Urinalysis | Urinary tract | Microscopic haematuria and pyuria occur in appendicitis next to the ureter or bladder |
| Group and save or crossmatch, clotting | Pre-operative | Mandatory before emergency surgery |
| Blood cultures | Sepsis | Take before antibiotics if this does not delay them |
| Widal test | Typhoid fever | Poor specificity in endemic areas; does not decide the need for laparotomy |
| Haemoglobin genotype, HIV test | Background disease | Shapes perioperative care |`
        },
        {
          title: 'Plain radiographs',
          content: `The **erect chest X-ray** remains a useful first test for **free intraperitoneal gas** under the diaphragm; the patient should sit upright for several minutes before the film to allow gas to rise. It also shows pneumonia, effusion and the baseline cardiopulmonary state. Its sensitivity for free gas is moderate, so a normal film does not exclude perforation; around a fifth to a third of perforated ulcers show no free gas on plain film in reported series. If the patient cannot sit, a **left lateral decubitus film** shows gas over the liver. Free gas is expected for several days after laparotomy or laparoscopy, and can follow peritoneal dialysis.

The **supine abdominal radiograph** has a limited but real role. It shows dilated small bowel (central, valvulae conniventes crossing the whole width) or large bowel (peripheral, haustra not crossing the width), the **coffee bean sign** of sigmoid volvulus, gas in the biliary tree (gallstone ileus or previous sphincterotomy), Rigler's sign (both sides of the bowel wall visible because of free gas), calcified gallstones or ureteric stones, and the soft tissue mass or absent caecal gas of intussusception. An erect abdominal film adds fluid levels but rarely changes management. Accepted upper limits for bowel diameter are often taught as the 3, 6, 9 rule: about 3 cm for small bowel, 6 cm for colon and 9 cm for caecum.`
        },
        {
          title: 'Ultrasound',
          content: `Ultrasound is widely available in Nigerian hospitals, cheap, portable and free of radiation, and is the first-line imaging test in several situations: suspected **gallbladder disease** (stones, wall thickening above about 3–4 mm, pericholecystic fluid, a sonographic Murphy's sign, common duct dilatation), **pregnancy and gynaecological pathology** (intrauterine or ectopic pregnancy, free fluid, ovarian cysts and torsion), **appendicitis in children and slim adults** (a non-compressible tubular structure over about 6 mm in diameter), **intussusception** (target or doughnut sign), **free fluid** after trauma (the focused assessment with sonography for trauma, FAST), **abdominal aortic aneurysm** and **hydronephrosis**. It is operator-dependent and limited by gas, obesity and pain. A normal scan reported as "no appendix seen" does not exclude appendicitis.`
        },
        {
          title: 'Computed tomography',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the most accurate single test for most adult acute abdominal conditions. It identifies free gas (more sensitively than plain film), the site of perforation, abscesses, appendicitis and its complications, diverticulitis and its Hinchey stage, the transition point, cause and signs of ischaemia in bowel obstruction, pancreatic necrosis, aneurysm rupture and mesenteric vascular occlusion. **CT angiography** with arterial and portal venous phases is the test of choice when mesenteric ischaemia is suspected, and it should not be delayed by fears about contrast nephropathy in a patient whose bowel is dying.

CT has limits. It exposes the patient to ionising radiation, which matters most in children and pregnancy; it can miss early appendicitis; and in Nigeria it is often unavailable out of hours, costly and requires transfer of a sick patient. A haemodynamically unstable patient should never be sent to the CT scanner; they need resuscitation and, if indicated, the operating theatre. **Diagnostic laparoscopy** is both a diagnostic and therapeutic tool when the diagnosis remains uncertain, and MRI without gadolinium is used in pregnancy where available.`
        }
      ]
    },
    {
      title: 'Resuscitation and Decision Making',
      content: `Every patient with an acute abdomen is assessed and resuscitated using an airway, breathing, circulation, disability and exposure approach before the diagnosis is refined. The first decision is not "what is it" but "how sick is this patient".

A practical sequence for the emergency room is:

1. Assess airway, breathing and circulation, give oxygen if saturation is low, and obtain two large-bore intravenous cannulae.
2. Take blood for full blood count, electrolytes, urea, creatinine, glucose, lactate, group and crossmatch, clotting, pregnancy test and cultures where sepsis is suspected.
3. Begin fluid resuscitation with a balanced crystalloid and reassess after each bolus.
4. Insert a urinary catheter in the shocked or septic patient and aim for a urine output of at least 0.5 mL/kg per hour in adults.
5. Pass a nasogastric tube in bowel obstruction or persistent vomiting.
6. Give analgesia early, titrated to effect.
7. Give broad-spectrum intravenous antibiotics without delay when intra-abdominal sepsis or peritonitis is likely.
8. Decide the urgency of intervention and inform the senior surgeon, anaesthetist and theatre.`,
      subsections: [
        {
          title: 'Fluids, sepsis and the bleeding patient',
          content: `For sepsis-induced hypoperfusion, the Surviving Sepsis Campaign 2021 guideline suggests at least 30 mL/kg of intravenous crystalloid within the first three hours, with balanced crystalloids preferred to normal saline, a target mean arterial pressure of 65 mmHg and noradrenaline as the first-line vasopressor. It recommends antimicrobials within one hour when septic shock is possible or sepsis is probable. Resuscitation should be guided by repeated assessment of pulse, blood pressure, capillary refill, urine output and lactate, and fluid should be given in boluses of about 250–500 mL with reassessment rather than as a fixed volume, especially in the elderly and in heart or kidney disease.

In the **haemorrhaging patient** (ruptured ectopic pregnancy, ruptured aneurysm, solid organ injury), the aim is control of bleeding, not normal blood pressure. Large volumes of crystalloid dilute clotting factors and raise pressure enough to dislodge clot; a strategy of **permissive hypotension**, accepting a systolic pressure around 80–90 mmHg (or a palpable radial pulse and preserved consciousness) until haemorrhage is controlled, with early blood and blood products, is widely practised. It is inappropriate in head injury. Tranexamic acid has proven benefit in trauma and postpartum haemorrhage when given early; its role in other causes of intra-abdominal bleeding is less well established.`
        },
        {
          title: 'Analgesia does not hide the diagnosis',
          content: `The old teaching that analgesia should be withheld until the surgeon has examined the patient is wrong. Systematic reviews, including a Cochrane review, have found that opioid analgesia relieves pain without significantly increasing diagnostic errors or delaying treatment, and a patient in less pain is easier to examine. Intravenous morphine titrated in small increments (for example 1–2 mg every few minutes in adults, or about 0.1 mg/kg in total as a guide, adjusted for age and frailty) and intravenous or oral paracetamol (1 g every 6 hours in adults over 50 kg) are standard. Non-steroidal drugs are effective in renal colic but should be avoided when there is hypovolaemia, kidney injury or suspected peptic ulcer perforation. Antiemetics should be given for nausea.`
        },
        {
          title: 'Empirical antibiotics for abdominal sepsis',
          content: `Empirical treatment must cover Gram-negative enteric bacilli and anaerobes, and in biliary sepsis also enterococci where local guidelines advise. Common regimens in Nigerian practice include intravenous ceftriaxone (1–2 g once daily) with metronidazole (500 mg every 8 hours), or a beta-lactam with beta-lactamase inhibitor such as piperacillin-tazobactam in severe or healthcare-associated infection. Local antibiograms should guide the choice because resistance among Gram-negative organisms, including extended-spectrum beta-lactamase producers, is common. Guidelines differ in detail, and the resident should follow the hospital's protocol.

After adequate **source control**, prolonged courses add little. The STOP-IT trial showed that a fixed course of about four days after source control gave outcomes similar to continuing antibiotics until the physiological abnormalities resolved. In uncomplicated appendicitis or cholecystitis treated by complete removal, a single prophylactic dose or a short course is sufficient.`
        },
        {
          title: 'Deciding who needs an operation',
          content: `The urgency of intervention follows the physiology and the mechanism. The following categories are a practical guide.

| Urgency | Typical situations | Action |
|---|---|---|
| Immediate (resuscitate in theatre) | Ruptured ectopic pregnancy with shock, ruptured aneurysm, uncontrolled intra-abdominal bleeding | Theatre within minutes |
| Urgent (within a few hours of resuscitation) | Generalised peritonitis, perforated viscus, strangulated hernia, closed loop obstruction, suspected gangrene, mesenteric ischaemia | Resuscitate, antibiotics, operate as soon as fit |
| Early (same admission, within 24–72 hours) | Acute appendicitis, acute cholecystitis, adhesive obstruction failing to settle, sigmoid volvulus after decompression | Planned list |
| Non-operative or delayed | Uncomplicated pancreatitis, appendix mass, uncomplicated diverticulitis, adhesive obstruction without strangulation | Active observation with defined review |

The common **indications for laparotomy** are generalised peritonitis, free gas with clinical peritonism, clinical or radiological signs of strangulation or ischaemia, uncontrolled haemorrhage, and failure of non-operative management. When the diagnosis is uncertain but the patient is deteriorating, it is safer to operate (by laparoscopy or laparotomy) than to wait for a diagnosis.`
        }
      ]
    },
    {
      title: 'Inflammatory Conditions',
      content: `Inflammatory causes usually develop over hours to days and begin with visceral pain that later localises. Most can be confirmed by a combination of clinical scoring and targeted imaging, and many can be treated by early operation or by a deliberate non-operative strategy.`,
      subsections: [
        {
          title: 'Acute appendicitis',
          content: `The classic story is periumbilical pain shifting to the right iliac fossa over 12–24 hours, with anorexia, nausea and low-grade fever, tenderness at McBurney's point and signs of local peritonism. The position of the appendix changes the presentation: a retrocaecal appendix may give flank pain and a positive psoas sign with little anterior tenderness; a pelvic appendix may give diarrhoea, urinary frequency, suprapubic pain and tenderness only on rectal examination.

Clinical scores combine features to stratify risk. The **Alvarado score** (MANTRELS) is the best known.

| Feature | Points |
|---|---|
| Migration of pain to the right iliac fossa | 1 |
| Anorexia | 1 |
| Nausea or vomiting | 1 |
| Tenderness in the right iliac fossa | 2 |
| Rebound tenderness | 1 |
| Elevated temperature (37.3 °C or more) | 1 |
| Leucocytosis (above 10 × 10⁹/L) | 2 |
| Shift of neutrophils to the left | 1 |

A score of 4 or less makes appendicitis unlikely, 5–6 is equivocal, and 7 or more makes it probable. The Alvarado score is better at ruling out than ruling in. The Appendicitis Inflammatory Response (AIR) score and the Adult Appendicitis Score, which include CRP, perform at least as well and are recommended in the WSES Jerusalem guidelines alongside imaging to reduce negative appendicectomy.

**Management**: appendicectomy, laparoscopic where expertise and equipment allow, remains the standard. Laparoscopy has advantages in women of reproductive age (it allows inspection of the pelvis), the obese and when the diagnosis is uncertain. Antibiotic-only treatment of CT-confirmed uncomplicated appendicitis is a recognised option in selected adults; the CODA trial found it non-inferior to appendicectomy for health status at 30 days, but about three in ten patients went on to appendicectomy within 90 days, and the risk of failure was higher when an appendicolith was present. It requires reliable imaging and follow-up, which limits its use in many Nigerian settings.

An **appendix mass** (an inflammatory phlegmon walled off by omentum) found days after onset is usually managed non-operatively with antibiotics and observation; an **appendix abscess** is drained, percutaneously where possible. Interval appendicectomy is debated; in adults over about 40 years an interval colonoscopy or CT is advised to exclude a caecal or appendiceal tumour.`
        },
        {
          title: 'Acute cholecystitis and cholangitis',
          content: `Acute calculous cholecystitis follows impaction of a stone in the gallbladder neck or cystic duct. Pain begins as biliary colic in the epigastrium or right upper quadrant but, unlike colic, persists beyond about six hours and is accompanied by fever, right upper quadrant tenderness and Murphy's sign. The **Tokyo Guidelines 2018** (TG18) diagnose cholecystitis from local signs (Murphy's sign, right upper quadrant mass, pain or tenderness), systemic signs (fever, raised CRP, raised white cell count) and characteristic imaging.

| TG18 grade | Defining features | Usual approach |
|---|---|---|
| Grade I (mild) | No organ dysfunction, mild local inflammation | Early laparoscopic cholecystectomy |
| Grade II (moderate) | White cell count above 18 × 10⁹/L, palpable tender mass, symptoms over 72 hours, or marked local inflammation (gangrene, abscess, emphysematous change) | Early cholecystectomy in experienced hands, otherwise drainage |
| Grade III (severe) | Organ dysfunction (cardiovascular, neurological, respiratory, renal, hepatic or haematological) | Organ support, antibiotics, gallbladder drainage; surgery when fit in selected patients |

Early laparoscopic cholecystectomy, ideally within 72 hours of symptom onset and in any case within about a week of diagnosis (TG18 supports early surgery even beyond 72 hours in experienced hands), reduces total hospital stay and recurrent attacks compared with delayed surgery. Percutaneous cholecystostomy is used for high-risk patients who do not respond to antibiotics.

**Acute cholangitis** is infection of an obstructed biliary tree. **Charcot's triad** is fever with rigors, jaundice and right upper quadrant pain; **Reynolds' pentad** adds confusion and hypotension and indicates severe disease. Treatment is resuscitation, antibiotics and urgent biliary decompression, preferably by endoscopic retrograde cholangiopancreatography, otherwise by percutaneous transhepatic drainage or, where neither is available, by surgical exploration and T-tube drainage of the common bile duct. Severe cholangitis kills when drainage is delayed.`
        },
        {
          title: 'Acute pancreatitis',
          content: `Gallstones and alcohol are the main causes worldwide; others include hypertriglyceridaemia, hypercalcaemia, drugs, trauma, ERCP, infections such as mumps, and ascariasis of the pancreatic duct. The **revised Atlanta classification** (2012) requires two of three criteria for diagnosis: typical upper abdominal pain often radiating to the back, serum lipase or amylase at least three times the upper limit of normal, and characteristic imaging findings.

| Revised Atlanta severity | Definition |
|---|---|
| Mild | No organ failure and no local or systemic complications |
| Moderately severe | Transient organ failure resolving within 48 hours, and/or local complications, or exacerbation of comorbid disease |
| Severe | Persistent organ failure lasting more than 48 hours |

Organ failure is assessed with the modified Marshall score (respiratory, renal and cardiovascular systems). Older scores such as the **Glasgow–Imrie criteria**, assessed over the first 48 hours, remain popular in examinations: PaO2 below 8 kPa, age over 55 years, white cells above 15 × 10⁹/L, calcium below 2 mmol/L, urea above 16 mmol/L, LDH above 600 IU/L or AST above 200 IU/L, albumin below 32 g/L and glucose above 10 mmol/L; three or more positive criteria predict severe disease.

Management is supportive: goal-directed fluid resuscitation (avoiding over-aggressive fluids, which recent evidence associates with fluid overload without benefit), analgesia, early oral or enteral feeding as tolerated rather than prolonged starvation, and treatment of organ failure. Prophylactic antibiotics are not recommended in sterile necrosis. Patients with gallstone pancreatitis and cholangitis need urgent ERCP; those with mild gallstone pancreatitis should have cholecystectomy during the same admission. Infected necrosis is managed by a step-up approach (antibiotics, then percutaneous or endoscopic drainage, then minimally invasive necrosectomy if needed), with intervention delayed where possible to about four weeks when the necrosis has become walled off. Early open necrosectomy carries high mortality. CT is not needed for diagnosis in a typical case and is most useful after 72 hours when the patient is not improving.`
        },
        {
          title: 'Diverticulitis and other inflammatory causes',
          content: `Colonic diverticular disease is less common in West Africa than in Western populations, but it is increasingly reported. Diverticulitis typically presents with left iliac fossa pain, fever and tenderness; right-sided disease is more frequent in Asian populations. The **Hinchey classification** (with the Wasvary modification, which splits stage I into Ia phlegmon and Ib abscess and adds stage 0 for mild clinical disease) guides management; CT-based classifications such as the WSES 2020 system are increasingly used.

| Hinchey stage | Description | Typical management |
|---|---|---|
| I | Pericolic phlegmon (Ia) or pericolic abscess (Ib) | Antibiotics; drain a larger abscess (over about 4 cm) percutaneously |
| II | Pelvic, intra-abdominal or retroperitoneal abscess | Percutaneous drainage plus antibiotics |
| III | Generalised purulent peritonitis | Resection with or without anastomosis; laparoscopic lavage only in selected stable patients (trial results are mixed) |
| IV | Generalised faecal peritonitis | Resection, often Hartmann's procedure |

Uncomplicated diverticulitis in an immunocompetent patient may be managed without antibiotics in selected cases according to recent European guidelines, but most clinicians still give them. Colonoscopy after recovery excludes a carcinoma.

Other inflammatory causes include **Meckel's diverticulitis**, **pelvic inflammatory disease and tubo-ovarian abscess**, **ileocaecal tuberculosis**, **amoebic colitis and amoebic liver abscess** (which may rupture into the peritoneum), **mesenteric adenitis** in children and **spontaneous bacterial peritonitis** in cirrhotic ascites, which is treated medically and must not be operated on.`
        },
        {
          title: 'Typhoid ileal perforation',
          content: `Infection with **Salmonella enterica serovar Typhi** causes hyperplasia and then necrosis of the Peyer's patches of the terminal ileum. Perforation usually occurs in the second or third week of illness, on the antimesenteric border, and most often within about 60 cm of the ileocaecal valve; perforations may be single or multiple. The patient, often a child or young adult, gives a history of fever, headache, malaise and abdominal discomfort for one to several weeks, then a sudden increase in pain with distension and generalised peritonism. Because the patient is already ill and may be on steroids or analgesics, signs can be subtle, and a rising pulse and distension may be the main clues.

Diagnosis is clinical. Free gas on erect chest X-ray supports it but is absent in many cases. The Widal test is unreliable in endemic areas and must not delay operation; blood culture is the most useful microbiological test but is often negative after antibiotic exposure.

Management is resuscitation, broad-spectrum antibiotics active against Salmonella Typhi (ceftriaxone is widely used; fluoroquinolone resistance is common, and azithromycin is an option for uncomplicated enteric fever), and early laparotomy. Operative choices depend on the number of perforations, the state of the bowel and the patient: debridement and two-layer or single-layer closure of a single perforation; segmental resection with anastomosis for multiple perforations close together or friable bowel; and an ileostomy (or exteriorisation) when the patient is very unstable, contamination is heavy or the bowel is grossly unhealthy. The whole small bowel must be inspected, because a second impending perforation is easily missed. Thorough peritoneal lavage is performed, and many surgeons leave the skin open or use delayed primary closure because wound infection is very common. Complications include wound infection and dehiscence, faecal fistula, residual abscess, re-perforation and death, and Nigerian series consistently report high morbidity.`
        }
      ]
    },
    {
      title: 'Intestinal Obstruction',
      content: `The four cardinal features of intestinal obstruction are colicky abdominal pain, vomiting, distension and absolute constipation. Their relative prominence indicates the level: high small bowel obstruction produces early profuse vomiting with little distension; distal small bowel obstruction produces more distension and later vomiting that may become faeculent; large bowel obstruction produces marked distension, early absolute constipation and late vomiting.

| Cause | Small bowel | Large bowel |
|---|---|---|
| In the lumen | Gallstone ileus, food bolus, Ascaris worm bolus, bezoar | Faecal impaction |
| In the wall | Crohn's disease, tuberculous stricture, tumour, intussusception | Carcinoma, diverticular stricture |
| Outside the wall | Adhesions, external hernias, internal hernia, volvulus, malrotation | Sigmoid or caecal volvulus, ileosigmoid knotting, pelvic tumours |

The first questions at the bedside are whether the obstruction is mechanical or functional (ileus or pseudo-obstruction), whether it is small or large bowel, whether it is complete, and above all **whether the bowel is strangulated**. An obstructed patient with fever, tachycardia, continuous pain, localised tenderness, peritonism, leucocytosis or acidosis is assumed to have strangulation and goes to theatre after resuscitation.`,
      subsections: [
        {
          title: 'Hernias and adhesive obstruction',
          content: `**Obstructed and strangulated external hernias** (inguinal, femoral, umbilical, incisional) must be sought in every patient with obstruction. A femoral hernia below and lateral to the pubic tubercle in a thin elderly woman can be very small and easily missed. A tender, tense, irreducible hernia with obstruction needs urgent operation; forceful reduction (taxis) risks reducing gangrenous bowel or reducing the hernia "en masse" with the constriction intact. At operation, the sac is opened and the bowel examined; a loop that regains colour, sheen, peristalsis and mesenteric pulsation after release and warm packs is viable, while black, flaccid, foul-smelling or perforated bowel is resected. Richter's hernia (only part of the circumference trapped) may strangulate without obstruction.

**Adhesive small bowel obstruction** (ASBO) is the commonest cause in patients with previous abdominal surgery. In the absence of strangulation, peritonitis or a closed loop, initial non-operative management is appropriate: nil by mouth or limited intake, nasogastric decompression, intravenous fluids and electrolyte correction, and close monitoring. The Bologna guidelines support oral **water-soluble contrast** (for example 100 mL of diatrizoate) with an abdominal film at about 24 hours; contrast reaching the colon predicts resolution, and the contrast may also shorten the time to resolution. Operation is indicated if strangulation develops or if the obstruction has not resolved, generally after about 72 hours. A patient with a "virgin abdomen" (no previous surgery) and small bowel obstruction needs a cause found, often an external or internal hernia, a tumour or tuberculosis, and usually needs operation.`
        },
        {
          title: 'Sigmoid volvulus and ileosigmoid knotting',
          content: `**Sigmoid volvulus** occurs when a long, redundant sigmoid loop on a narrow mesenteric base twists around its mesentery. It is common in Africa and typically affects adult men, often with a history of chronic constipation or a high-fibre diet. The presentation is massive abdominal distension, colicky pain and absolute constipation, with vomiting late. The plain film shows a hugely dilated inverted U loop rising from the pelvis toward the right upper quadrant, the **coffee bean sign**.

If there are no signs of gangrene or peritonitis, the first step is **endoscopic decompression**: sigmoidoscopy (rigid or flexible) with passage of a well-lubricated flatus tube, which produces a rush of gas and liquid stool and is left in place for one to two days. Because recurrence after decompression alone is high, an **elective sigmoid colectomy** in the same admission is recommended once the patient is optimised. Signs of gangrene (peritonism, bloody effluent, dark or ulcerated mucosa at endoscopy, shock) or failed decompression require emergency laparotomy; gangrenous bowel is resected, and a Hartmann's procedure is the safe option in an unstable or heavily contaminated patient, while primary anastomosis is used in selected stable patients with viable bowel.

**Ileosigmoid knotting** (compound volvulus) occurs when a loop of ileum wraps around the base of the sigmoid colon, producing a double closed loop that rapidly becomes gangrenous. It presents with rapid onset severe pain, early shock and a picture that mixes small and large bowel obstruction. A flatus tube does not help and may be dangerous; it is a surgical emergency requiring resuscitation and laparotomy, usually with resection of the gangrenous segments.`
        },
        {
          title: 'Large bowel obstruction and pseudo-obstruction',
          content: `Colorectal carcinoma is the commonest cause of large bowel obstruction in older adults worldwide, and in Nigeria it increasingly presents in younger adults and as an emergency. When the ileocaecal valve is competent, the colon becomes a closed loop and the **caecum**, the widest part with the thinnest wall, is at risk of ischaemia and perforation (by Laplace's law); caecal tenderness or a caecal diameter beyond about 9–12 cm is an indication for urgent decompression. Options are resection with primary anastomosis (with or without on-table lavage) in selected patients, resection with end colostomy (Hartmann's), a defunctioning stoma as a bridge, or a colonic stent where available.

**Acute colonic pseudo-obstruction** (Ogilvie syndrome) produces massive colonic dilatation without a mechanical cause, usually in elderly patients after surgery, trauma, childbirth or severe medical illness. A mechanical cause must be excluded by contrast enema or CT. Management is correction of electrolytes, stopping opioids and anticholinergics, mobilisation and decompression; neostigmine under cardiac monitoring or colonoscopic decompression is used when conservative treatment fails.`
        }
      ]
    },
    {
      title: 'Perforation, Ischaemia and Haemorrhage',
      content: `These conditions share a short window between onset and irreversible harm. They require early recognition, aggressive resuscitation and, in most cases, operation as soon as the patient is fit.`,
      subsections: [
        {
          title: 'Perforated peptic ulcer',
          content: `The patient, often with a history of dyspepsia, NSAID use or smoking, develops sudden, severe epigastric pain that becomes generalised, with a board-like abdomen, shallow breathing and reluctance to move. After a few hours the initial chemical peritonitis may seem to improve (the phase of "illusion"), before bacterial peritonitis and septic shock develop. Free gas is seen on the erect chest X-ray in most but not all cases; CT is more sensitive when the diagnosis is uncertain.

The **Boey score** assigns one point each for major medical illness, pre-operative shock (systolic pressure below 100 mmHg) and duration of perforation over 24 hours; mortality rises steeply with each additional point. The **Peptic Ulcer Perforation (PULP) score** is a more detailed alternative.

Treatment is resuscitation, nasogastric decompression, intravenous proton pump inhibitor and antibiotics, and operation. The standard operation is closure of the perforation with an **omental patch** (Graham or modified Cellan-Jones repair), by laparoscopy or laparotomy, with thorough peritoneal lavage. A biopsy of a gastric ulcer edge is taken to exclude carcinoma. Definitive acid-reducing surgery is rarely needed now because **Helicobacter pylori** eradication and proton pump inhibitors prevent recurrence; patients should be tested and treated for H. pylori and advised to avoid NSAIDs. Non-operative management (the Taylor method) is reserved for carefully selected stable patients with a sealed perforation on contrast study and is rarely appropriate in late presenters.`
        },
        {
          title: 'Acute mesenteric ischaemia',
          content: `The hallmark is **severe abdominal pain out of proportion to the physical findings** in an elderly patient with atrial fibrillation, recent myocardial infarction, heart failure or vascular disease. Vomiting and diarrhoea, sometimes bloody, may occur. Leucocytosis, metabolic acidosis and raised lactate are common but appear late and are not specific. **CT angiography** is the diagnostic test of choice.

Management follows the European Society for Vascular Surgery and WSES guidance: resuscitation, systemic heparin anticoagulation unless contraindicated, broad-spectrum antibiotics, and urgent revascularisation (embolectomy, endovascular thrombectomy or stenting, or bypass) with resection of non-viable bowel. A **planned second look** laparotomy at 24–48 hours is commonly used because the extent of viable bowel is difficult to judge at the first operation. Mesenteric venous thrombosis is treated mainly with anticoagulation unless there is peritonism or infarction. Mortality remains high, and early diagnosis before transmural infarction is the main determinant of survival.`
        },
        {
          title: 'Ruptured ectopic pregnancy',
          content: `Any woman of reproductive age with abdominal pain, collapse or vaginal bleeding has an ectopic pregnancy until a pregnancy test proves otherwise. Risk factors include previous pelvic inflammatory disease, previous ectopic pregnancy, tubal surgery, an intrauterine device and assisted conception, but many patients have none. Rupture produces sudden lower abdominal pain, shoulder tip pain, fainting, pallor, tachycardia, abdominal distension and tenderness with cervical excitation.

A positive pregnancy test with an empty uterus and free fluid on ultrasound in a shocked woman is an indication for immediate laparotomy, usually salpingectomy, with simultaneous resuscitation and blood transfusion; she should not wait for further tests. In a stable woman, transvaginal ultrasound and serial serum beta-hCG distinguish an early intrauterine pregnancy, a pregnancy of unknown location and an unruptured ectopic, the last of which may be treated with methotrexate or laparoscopic surgery according to defined criteria. The beta-hCG level above which an intrauterine pregnancy should be visible (the discriminatory zone) varies between guidelines and units, so local protocols apply. Rhesus negative women require anti-D immunoglobulin according to national guidance.`
        },
        {
          title: 'Ruptured abdominal aortic aneurysm',
          content: `Abdominal aortic aneurysm is less common in Nigerian practice than in older, predominantly white populations, but it occurs and is easily mistaken for renal colic. The classic triad is abdominal or back pain, a pulsatile abdominal mass and hypotension, though all three are present in only about half of patients or fewer. An older hypertensive smoker with "renal colic" for the first time should have the aorta examined and scanned. Management of a suspected rupture is immediate transfer to a vascular surgical team, permissive hypotension, blood products and either open repair or endovascular aneurysm repair where the anatomy and facilities allow. Bedside ultrasound confirms an aneurysm but cannot reliably show rupture; CT is performed only if the patient is stable.`
        }
      ]
    },
    {
      title: 'Operative Principles in the Acute Abdomen',
      content: `The operation for the acute abdomen has four goals: to establish the diagnosis, to control the source of contamination or bleeding, to clean the peritoneal cavity, and to leave the patient in a state from which they can recover. It is preceded by consent that explains the possibility of bowel resection, a stoma, a second operation and admission to intensive care, and by a World Health Organization surgical safety checklist.`,
      subsections: [
        {
          title: 'The emergency laparotomy',
          content: `A **midline incision** gives access to the whole abdomen and is the standard when the diagnosis is uncertain or contamination is generalised; it can be extended in either direction. Transverse incisions are used for specific conditions, such as a right iliac fossa incision for appendicitis or a lower transverse incision in children. Lower midline or Pfannenstiel incisions are used for gynaecological emergencies.

On entering the abdomen, note the nature of any fluid (blood, bile, pus, gastric content or faeces) and send a sample for culture. In haemorrhage, pack all four quadrants and control the bleeding source. In contamination, find and control the source, then **systematically inspect the entire gut** from the gastro-oesophageal junction to the rectum, including the lesser sac when indicated, because a second pathology or a second perforation is a classic cause of failure. Wash the peritoneal cavity with warm saline until the effluent is clear. Drains do not prevent collections in generalised peritonitis and are used selectively, for example for a localised abscess cavity or a doubtful closure.

The abdominal wall is closed with a continuous mass closure using a slowly absorbable monofilament suture, with a suture length to wound length ratio of at least 4:1 and small tissue bites (the small bites technique), which reduces incisional hernia. In heavily contaminated wounds the skin may be left open for delayed primary closure.`
        },
        {
          title: 'Anastomosis or stoma',
          content: `Whether to restore continuity after a bowel resection is one of the commonest judgements in emergency surgery. Anastomotic leak is more likely when the patient is shocked, on vasopressors, malnourished (low albumin), immunosuppressed, or when there is heavy faecal contamination, gross bowel oedema or doubtful blood supply. In these circumstances an end stoma (ileostomy or colostomy, such as a Hartmann's procedure) or exteriorisation is safer. A stable, well-resuscitated patient with healthy bowel and limited contamination can usually have a primary anastomosis. Stoma sites should be marked before surgery whenever possible, and the patient must be counselled, because a stoma has major social and economic implications in Nigeria where appliances can be scarce and costly.`
        },
        {
          title: 'Laparoscopy in emergency surgery',
          content: `Laparoscopy is the standard approach for appendicectomy and cholecystectomy in many centres, and is increasingly used for perforated peptic ulcer, adhesive obstruction with a single band, diagnostic assessment of uncertain lower abdominal pain in women, and selected trauma. It offers less pain, fewer wound infections, faster recovery and a view of the whole abdomen through small incisions. Relative contraindications include haemodynamic instability, massive bowel distension, multiple dense adhesions and lack of experience. Pneumoperitoneum reduces venous return and raises carbon dioxide levels, which matters in shocked or cardiopulmonary-compromised patients. Conversion to open surgery is a sound judgement, not a failure.`
        },
        {
          title: 'Damage control surgery',
          content: `Some patients are so physiologically deranged that a long definitive operation will kill them. The **lethal triad** of hypothermia, acidosis and coagulopathy (some add hypocalcaemia as a fourth element) indicates the need for **damage control**. The principle is an abbreviated first operation, usually under about 60–90 minutes, to control haemorrhage (packing, ligation, shunting) and contamination (stapling off or tying the bowel ends without anastomosis), followed by temporary abdominal closure. The patient is then resuscitated in intensive care, warmed, with correction of coagulopathy and acidosis, and returned to theatre at about 24–48 hours for definitive repair, anastomosis or stoma formation, and closure.

Damage control is used in severe trauma and increasingly in septic shock from peritonitis (damage control laparotomy for sepsis). It requires critical care support; in hospitals without it, the benefit is uncertain, and the surgeon must weigh the risks of a prolonged first operation against those of an open abdomen without intensive care.`
        },
        {
          title: 'Abdominal compartment syndrome',
          content: `Intra-abdominal pressure (IAP) is measured through the bladder catheter with 25 mL of saline instilled, at end expiration, in the supine patient, with the transducer zeroed at the mid-axillary line. The World Society of the Abdominal Compartment Syndrome (WSACS) 2013 consensus defines **intra-abdominal hypertension** as a sustained IAP of 12 mmHg or more, graded as follows.

| Grade | Intra-abdominal pressure |
|---|---|
| I | 12–15 mmHg |
| II | 16–20 mmHg |
| III | 21–25 mmHg |
| IV | Above 25 mmHg |

**Abdominal compartment syndrome** is a sustained IAP above 20 mmHg with new organ dysfunction or failure. It follows massive fluid resuscitation, tight closure of a distended abdomen, severe pancreatitis, haemoperitoneum or bowel oedema, and presents with a tense abdomen, rising ventilatory pressures, falling urine output and hypotension. Treatment includes sedation, nasogastric and rectal decompression, avoiding excessive fluid, drainage of ascites and, if these fail, **decompressive laparotomy** with temporary abdominal closure. Where IAP monitoring is not available, the surgeon should avoid closing a tense abdomen under tension and leave it open with a temporary cover.`
        }
      ]
    },
    {
      title: 'Complications and Prognosis',
      content: `Complications after emergency abdominal surgery are common and must be anticipated. Mortality is determined mainly by age, physiological derangement at presentation, the delay before source control, the type of contamination (faecal worse than gastric) and comorbidity. Risk prediction tools such as P-POSSUM, the NELA risk calculator and the Mannheim Peritonitis Index help discussion with patients and families and guide the level of postoperative care, though most have been validated mainly outside Africa.`,
      subsections: [
        {
          title: 'Early complications',
          content: `| Complication | Typical timing | Recognition and management |
|---|---|---|
| Haemorrhage | First 24 hours | Falling haemoglobin, tachycardia, blood in drains; resuscitate and re-explore if ongoing |
| Surgical site infection | Days 3–7 | Erythema, discharge; open the wound, drain and dress; antibiotics if cellulitis or sepsis |
| Intra-abdominal abscess | Days 5–10 | Swinging fever, ileus, tenderness; ultrasound or CT; percutaneous or open drainage |
| Anastomotic leak | Commonly days 3–7 | Peritonitis, sepsis, enteric content in drain; resuscitate, CT, re-laparotomy and usually a stoma |
| Fascial dehiscence (burst abdomen) | Days 5–10 | Serosanguinous discharge followed by evisceration; cover with moist sterile packs and return to theatre |
| Enterocutaneous fistula | After the first week | Enteric output through wound; control sepsis and protect the skin, restore nutrition, define the anatomy and plan the procedure (SNAP) |
| Prolonged ileus | First week | Exclude electrolyte disturbance, collection or obstruction |
| Venous thromboembolism | Any time | Prevent with early mobilisation, mechanical and pharmacological prophylaxis |
| Respiratory and kidney complications | First days | Physiotherapy, fluid balance, avoid nephrotoxins |

A patient who is not progressing as expected after an emergency laparotomy has a complication until proven otherwise, and the threshold for imaging or re-look surgery should be low. Tachycardia, new confusion, rising CRP after the third day and failure of the ileus to resolve are early warnings.`
        },
        {
          title: 'Late complications and outcome',
          content: `Late complications include incisional hernia, adhesive small bowel obstruction (a lifelong risk after any laparotomy), stoma complications such as retraction, prolapse, parastomal hernia and skin excoriation, short bowel syndrome after extensive resection, and chronic pain. For patients with a temporary stoma, a plan and date for reversal should be agreed, because many patients in our setting never return for reversal for financial reasons.

Prognosis varies widely by condition. Uncomplicated appendicitis and cholecystitis carry a very low mortality. Generalised faecal peritonitis, mesenteric ischaemia, ileosigmoid knotting with gangrene, perforated ulcer with a high Boey score, and typhoid perforation with late presentation carry substantial mortality, and in Nigerian series late presentation and pre-operative shock are repeatedly identified as the main modifiable factors. Every death and major complication should be discussed openly at a morbidity and mortality meeting so that the system, not only the individual, learns.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `The same disease presents differently at the extremes of age, in pregnancy and in the immunocompromised. These groups account for a disproportionate share of missed diagnoses and avoidable deaths.`,
      subsections: [
        {
          title: 'Children',
          content: `Children cannot always describe pain, and the history often comes from a parent. The differential diagnosis changes with age.

| Age group | Important surgical causes | Important non-surgical causes |
|---|---|---|
| Neonate | Malrotation with midgut volvulus, necrotising enterocolitis, atresias, Hirschsprung disease, incarcerated inguinal hernia | Sepsis, feeding problems |
| Infant (to 2 years) | Intussusception, incarcerated inguinal hernia, malrotation | Gastroenteritis, urinary tract infection |
| Child (2–12 years) | Appendicitis, typhoid perforation, Ascaris obstruction, Meckel's diverticulum, testicular torsion, trauma | Mesenteric adenitis, lower lobe pneumonia, sickle cell crisis, diabetic ketoacidosis, constipation |
| Adolescent | Appendicitis, ovarian torsion, ectopic pregnancy, testicular torsion | Pelvic inflammatory disease, dysmenorrhoea |

**Intussusception** typically affects infants, most commonly between about 3 months and 3 years, with a peak in the second half of the first year. The classic picture is episodic inconsolable crying with drawing up of the legs, pallor and lethargy between episodes, vomiting and red currant jelly stool, with a sausage-shaped mass; the full triad is often absent. Ultrasound shows a target sign. In a stable child without peritonitis, perforation or shock, **hydrostatic or pneumatic enema reduction** under imaging guidance is the first-line treatment where available. Operation is required for failed reduction, peritonitis, perforation or a pathological lead point, and is often needed in our setting because of late presentation.

**Appendicitis** in young children perforates more often because the omentum is poorly developed and diagnosis is delayed. Children dehydrate quickly; fluid boluses of 10–20 mL/kg of isotonic crystalloid with reassessment are standard, and maintenance fluids must be isotonic to avoid hyponatraemia. Bilious vomiting in a neonate is a surgical emergency: malrotation with volvulus can infarct the whole midgut within hours.`
        },
        {
          title: 'The elderly',
          content: `Elderly patients present later, with less pain, less fever, less leucocytosis and less guarding, and are more likely to have serious pathology: mesenteric ischaemia, perforated diverticulitis, obstructing colorectal cancer, strangulated femoral hernia, ruptured aneurysm and complicated biliary disease. Delirium may be the only sign of sepsis. Comorbidities, polypharmacy (beta blockers mask tachycardia; steroids mask peritonism; anticoagulants complicate surgery) and frailty increase operative risk. Early senior review, a low threshold for CT, early discussion of goals of care with the patient and family, and involvement of geriatric or medical colleagues improve outcomes. Assessment of frailty helps realistic decision making, including the decision not to operate when operation cannot achieve what matters to the patient.`
        },
        {
          title: 'Pregnancy',
          content: `Acute appendicitis is the commonest non-obstetric surgical emergency in pregnancy, followed by biliary disease. Physiological changes confound assessment: the white cell count rises normally, heart rate rises and blood pressure falls, nausea is common, and the enlarging uterus displaces the appendix upwards and laterally, so pain may be in the right flank or upper quadrant later in pregnancy. The uterus also separates the inflamed organ from the anterior abdominal wall, reducing peritoneal signs.

Obstetric causes must be considered alongside surgical ones: miscarriage, ectopic pregnancy, placental abruption, uterine rupture, red degeneration of a fibroid, ovarian torsion, pre-eclampsia with HELLP syndrome and acute fatty liver of pregnancy. Ultrasound is the first-line imaging test; MRI without gadolinium is preferred next where available; CT is used when necessary, as the dose from a single study is well below thresholds associated with fetal harm, and a mother's life must not be put at risk to avoid it.

Delay is more dangerous than operation: perforated appendicitis in pregnancy carries a markedly higher risk of fetal loss than early appendicectomy. Laparoscopic surgery can be performed safely in any trimester by experienced surgeons according to SAGES guidance, with open entry or entry above the uterus, low insufflation pressures and left lateral tilt to avoid aortocaval compression. The obstetric team is involved from the start, and fetal monitoring is planned according to gestation.`
        },
        {
          title: 'Immunocompromise, HIV and sickle cell disease',
          content: `Patients with HIV, especially with low CD4 counts, those on steroids or chemotherapy, and transplant recipients may have few signs despite serious disease. In HIV, consider **abdominal tuberculosis** (ileocaecal disease, strictures, perforation, peritoneal disease), **cytomegalovirus colitis** with perforation, **lymphoma** causing obstruction or intussusception, Kaposi sarcoma of the gut, and opportunistic infections. Antiretroviral therapy should be continued perioperatively where possible, and drug interactions considered.

In **sickle cell disease**, a vaso-occlusive abdominal crisis can mimic peritonitis. Features that favour a crisis include a history of similar previous episodes, other sites of pain, preserved bowel sounds and response to hydration, oxygen and analgesia within 24–48 hours. Features that favour surgical pathology include localised peritonism, free gas, pain unlike previous crises and failure to improve. Patients with sickle cell disease also develop pigment gallstones and cholecystitis, and children may develop acute splenic sequestration with sudden pallor, a rapidly enlarging spleen and shock, which needs urgent transfusion. Perioperative care includes hydration, oxygenation, warmth, analgesia and, for major surgery, pre-operative transfusion guided by haematology advice.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most of the world's emergency abdominal surgery is done in hospitals with limited imaging, laboratory support, blood, critical care and specialist staff. Good outcomes in these settings depend on clinical skill, sound systems and honest decisions rather than on technology.`,
      subsections: [
        {
          title: 'Diagnosis without CT',
          content: `When CT is unavailable or unaffordable, the clinician relies on a careful history, examination, serial review, a pregnancy test, a full blood count, an erect chest X-ray, a plain abdominal film and bedside ultrasound. Clinical scores such as Alvarado or AIR help structure decisions about appendicitis. Point-of-care ultrasound in the hands of trained surgeons and emergency physicians can identify free fluid, gallbladder disease, hydronephrosis, intussusception, aortic aneurysm and ectopic pregnancy. Diagnostic laparoscopy, where available, or a limited laparotomy through a well-chosen incision may be the most efficient diagnostic step in a deteriorating patient. The cost of investigations falls on families in many Nigerian hospitals, so tests that will not change management should not be ordered.`
        },
        {
          title: 'Systems that save lives',
          content: `- **Triage and early escalation**: a shocked patient with an acute abdomen should be seen by the most senior surgeon available without waiting for a morning ward round.
- **Emergency theatre access**: delays in obtaining theatre space, anaesthesia, blood and consumables are a major cause of avoidable death; pre-packed emergency laparotomy kits and a dedicated emergency list help.
- **Payment barriers**: financial delays before surgery are common; hospitals that start lifesaving treatment before payment, or have emergency funds or insurance schemes, reduce mortality.
- **Blood**: a functioning blood bank and a culture of family and voluntary donation are essential for ectopic pregnancy, trauma and aneurysm.
- **Postoperative care**: where intensive care beds are few, a high-dependency area on the surgical ward with regular observations, early warning scores, oxygen and nursing ratios that allow close monitoring improves outcomes.
- **Antibiotic stewardship**: use local antibiograms, short courses after source control and culture of peritoneal fluid to guide therapy.
- **Community education**: earlier presentation, discouraging purgatives and enemas for abdominal pain, and engagement with traditional healers can reduce the burden of advanced disease.`
        },
        {
          title: 'Adapting operations to the setting',
          content: `The safest operation is the one that the available team can perform and the available ward can look after. In a septic, late-presenting patient without critical care, a quicker procedure with a stoma may be safer than an anastomosis. Simple, reliable techniques such as omental patch repair, closure or resection of typhoid perforations, Hartmann's procedure and delayed primary skin closure remain the mainstay. Stoma care requires planning for supplies; locally improvised appliances are sometimes used, but patients and families need training and follow-up. Referral to a higher centre is appropriate when it can be done safely and quickly, but a patient with generalised peritonitis or haemorrhage should not be transferred unresuscitated over long distances when the local team can perform a lifesaving operation.`
        }
      ]
    }
  ],
  keyPoints: [
    `The acute abdomen is a syndrome, not a diagnosis; the first questions are how sick the patient is and whether an operation is needed, before the exact diagnosis`,
    `Visceral pain is dull, midline and poorly localised by embryological segment; somatic pain is sharp, localised and worse with movement; the shift from one to the other underlies the migration of pain in appendicitis`,
    `Every woman of reproductive age with abdominal pain needs a pregnancy test; a positive test with shock is ruptured ectopic pregnancy until proven otherwise`,
    `Examine the hernial orifices and external genitalia in every patient; small femoral hernias and testicular torsion are easily missed`,
    `Early analgesia does not mask the diagnosis and should not be withheld`,
    `Resuscitation with balanced crystalloid, early antibiotics in sepsis and early source control are the main determinants of survival in peritonitis`,
    `A normal white cell count, a normal erect chest X-ray or a normal lactate does not exclude serious pathology`,
    `Signs of strangulation (continuous pain, tachycardia, fever, peritonism, leucocytosis, acidosis) mandate urgent operation in bowel obstruction`,
    `Uncomplicated adhesive obstruction can be managed non-operatively with water-soluble contrast as a diagnostic and therapeutic aid, with operation if it fails to settle`,
    `Sigmoid volvulus without gangrene is decompressed endoscopically and followed by sigmoid colectomy in the same admission; ileosigmoid knotting needs laparotomy`,
    `Typhoid perforation is a clinical diagnosis; the Widal test must not delay laparotomy, and the whole small bowel must be inspected`,
    `Pain out of proportion to the signs in an elderly patient with atrial fibrillation is acute mesenteric ischaemia until proven otherwise; CT angiography is the test of choice`,
    `Damage control surgery is indicated when the lethal triad of hypothermia, acidosis and coagulopathy makes definitive surgery unsafe`,
    `Antibiotics for about four days after adequate source control are usually sufficient in complicated intra-abdominal infection`
  ],
  examTips: [
    `Be able to draw the table of foregut, midgut and hindgut pain sites with their spinal segments, and explain referred shoulder tip pain via the phrenic nerve (C3–C5)`,
    `Learn the scoring and classification systems as tables: Alvarado, Tokyo Guidelines 2018 grades, revised Atlanta severity, Glasgow–Imrie criteria, Hinchey stages, Boey score and the WSACS grades of intra-abdominal hypertension`,
    `In viva questions on any acute abdomen, start with resuscitation (airway, breathing, circulation) before discussing the diagnosis; examiners look for this order`,
    `Know the causes of free gas under the diaphragm other than perforation, such as recent laparotomy or laparoscopy and peritoneal dialysis, and the causes of perforation without free gas`,
    `Be ready to discuss West African conditions in detail: typhoid perforation, sigmoid volvulus, ileosigmoid knotting, intussusception presenting late and obstructed hernias`,
    `For clinical vignettes, recognise the decisive feature: shock with a positive pregnancy test, pain out of proportion to signs, a coffee bean on the film, or a board-like abdomen after sudden epigastric pain`,
    `Know the definitions of sepsis and septic shock (Sepsis-3) and the key Surviving Sepsis Campaign targets: 30 mL/kg crystalloid, MAP 65 mmHg, antibiotics within one hour`
  ],
  clinicalPearls: [
    `The patient with peritonitis lies still; the patient with colic rolls about. Watching before touching often gives the diagnosis`,
    `Vomiting before pain suggests a medical cause; pain before vomiting suggests a surgical one`,
    `Gentle percussion tenderness and cough tenderness give the same information as deep rebound testing, without the cruelty`,
    `A rising pulse rate despite fluids is one of the most reliable early signs of a deteriorating abdomen, and is often noticed by nurses before doctors`,
    `In the elderly, steroid users and people with advanced HIV, peritonism may be minimal; trust the physiology and image early`,
    `A perforated duodenal ulcer can track down the right paracolic gutter and mimic appendicitis; if the appendix looks normal at operation, look further`,
    `If the appendix is normal at appendicectomy, examine the terminal ileum for a Meckel's diverticulum or Crohn's disease and, in women, the pelvic organs`,
    `In a sickle cell patient with abdominal pain, failure to improve with hydration, oxygen and analgesia within 24–48 hours, or any localised peritonism, points to a surgical cause`,
    `Never send a shocked patient to the CT scanner; the operating theatre is the place to resuscitate uncontrolled intra-abdominal bleeding`
  ],
  commonMistakes: [
    `Failing to perform a pregnancy test in a woman of reproductive age, or accepting a history of "no chance of pregnancy" without a test`,
    `Missing a strangulated femoral or inguinal hernia, or testicular torsion, by not examining the groins and genitalia`,
    `Withholding analgesia until the surgeon arrives, leaving the patient in pain without improving diagnostic accuracy`,
    `Delaying antibiotics and source control in septic patients while waiting for imaging or payment for investigations`,
    `Relying on a normal white cell count, normal temperature or absent free gas to exclude surgical pathology`,
    `Passing a flatus tube in suspected ileosigmoid knotting or when there are signs of gangrene in sigmoid volvulus`,
    `Waiting for a Widal result before operating on suspected typhoid perforation`,
    `Persisting with non-operative management of bowel obstruction despite signs of strangulation, or beyond about 72 hours without resolution`,
    `Performing a long definitive operation with anastomosis in a cold, acidotic, coagulopathic patient instead of damage control`,
    `Closing a tense, oedematous abdomen under tension after prolonged resuscitation, risking abdominal compartment syndrome`
  ],
  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Silen W. Cope's Early Diagnosis of the Acute Abdomen. 22nd ed. New York: Oxford University Press; 2010.`,
    `Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15:27.`,
    `Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.`,
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `CODA Collaborative. A randomized trial comparing antibiotics with appendectomy for appendicitis. N Engl J Med. 2020;383(20):1907–1919.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.`,
    `Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev. 2011;(1):CD005660.`,
    `Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557–564.`,
    `Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Ann Surg. 1987;205(1):22–26.`,
    `Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines for management of intra-abdominal infections. World J Emerg Surg. 2017;12:29.`
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old woman presents with 6 hours of lower abdominal pain and one fainting episode at home. Pulse is 124 per minute, blood pressure 84/50 mmHg, and she has diffuse lower abdominal tenderness with shoulder tip pain. Her last menstrual period was seven weeks ago. A urine pregnancy test is positive. What is the most appropriate next step?`,
      options: [
        `Arrange transvaginal ultrasound and serial serum beta-hCG at 48 hours`,
        `Resuscitate and take her to theatre immediately for laparotomy`,
        `Give intramuscular methotrexate and observe on the ward`,
        `Request CT of the abdomen and pelvis to locate the pregnancy`,
        `Give 2 litres of crystalloid and reassess before deciding`
      ],
      correctAnswer: 1,
      explanation: `A shocked woman with a positive pregnancy test and peritoneal signs has a ruptured ectopic pregnancy. She needs resuscitation with blood alongside immediate laparotomy to control bleeding; surgery is part of resuscitation. Serial beta-hCG and ultrasound are for stable patients with a pregnancy of unknown location. Methotrexate is contraindicated in rupture or instability. CT wastes time and is unsafe in shock. Large crystalloid volumes before control of bleeding dilute clotting factors and delay definitive treatment.`
    },
    {
      id: 'q2',
      question: `A 19-year-old man has had periumbilical pain for 10 hours that has now moved to the right iliac fossa. He is anorexic and nauseated. Temperature is 37.6 °C, there is tenderness and rebound in the right iliac fossa, and the white cell count is 13.5 × 10⁹/L with neutrophilia. Which neural mechanism best explains the change in the site of his pain?`,
      options: [
        `Referred pain from the phrenic nerve to the right iliac fossa`,
        `Irritation of the genitofemoral nerve by the inflamed appendix`,
        `Sympathetic afferents carrying pain from the right colon to T12`,
        `Visceral pain from the midgut at T10 replaced by somatic pain from the parietal peritoneum`,
        `Central sensitisation of the dorsal horn at the L1 segment`
      ],
      correctAnswer: 3,
      explanation: `The appendix is a midgut structure, so early distension produces poorly localised visceral pain at the umbilicus (T10). When inflammation reaches the parietal peritoneum, which is supplied by segmental somatic nerves, pain becomes sharp and localised in the right iliac fossa. Phrenic nerve irritation produces shoulder tip pain. Genitofemoral irritation causes groin or testicular pain, as in ureteric colic. Sympathetic afferents carry visceral pain but do not explain localisation, and central sensitisation does not explain this classic migration.`
    },
    {
      id: 'q3',
      question: `A 58-year-old man with a long history of NSAID use for knee osteoarthritis developed sudden severe epigastric pain 4 hours ago. He is lying still, breathing shallowly, and the abdomen is rigid and silent. The erect chest X-ray shows no free gas. Blood pressure is 118/76 mmHg. What is the best next step?`,
      options: [
        `Resuscitate, give antibiotics and a proton pump inhibitor, and obtain CT if the diagnosis remains uncertain`,
        `Discharge with oral omeprazole because there is no free gas`,
        `Perform urgent upper gastrointestinal endoscopy to locate the ulcer`,
        `Treat as acute pancreatitis with fluids and analgesia without further imaging`,
        `Give a barium meal to demonstrate the perforation`
      ],
      correctAnswer: 0,
      explanation: `The history and board-like abdomen strongly suggest a perforated peptic ulcer, and a normal erect chest film does not exclude it because a significant minority show no free gas. He needs resuscitation, nasogastric decompression, antibiotics and a proton pump inhibitor, with CT to confirm if needed and then operation. Discharge would be dangerous. Endoscopy insufflates air and can worsen a perforation. Pancreatitis needs lipase confirmation, and sudden board-like rigidity after NSAID use favours perforation. Barium leaking into the peritoneum causes severe peritonitis and is contraindicated.`
    },
    {
      id: 'q4',
      question: `A 72-year-old woman with atrial fibrillation not on anticoagulation develops sudden severe central abdominal pain and has vomited twice. She is distressed and asking for more morphine, but the abdomen is soft with only mild tenderness. Lactate is 3.1 mmol/L. Which investigation is most appropriate?`,
      options: [
        `Plain supine abdominal radiograph`,
        `Abdominal ultrasound`,
        `Serum amylase repeated in 6 hours`,
        `Upper gastrointestinal endoscopy`,
        `CT angiography of the abdomen`
      ],
      correctAnswer: 4,
      explanation: `Pain out of proportion to the signs in an elderly patient with atrial fibrillation suggests embolic acute mesenteric ischaemia. CT angiography with arterial and portal venous phases is the investigation of choice and should not be delayed by concern about contrast. Plain films are usually normal early and only show late signs such as pneumatosis. Ultrasound is limited by gas and cannot reliably assess mesenteric flow in this setting. Amylase is non-specific and may rise in ischaemia. Endoscopy does not assess the small bowel or vessels.`
    },
    {
      id: 'q5',
      question: `A 64-year-old farmer presents with 3 days of gross abdominal distension, colicky pain and absolute constipation, with vomiting only today. He is not peritonitic, pulse is 92 per minute, and the plain film shows a massively dilated inverted U loop arising from the pelvis. What is the most appropriate initial treatment?`,
      options: [
        `Immediate laparotomy and sigmoid colectomy with primary anastomosis`,
        `Barium enema to reduce the twist`,
        `Sigmoidoscopic decompression with a flatus tube, then elective sigmoid colectomy in the same admission`,
        `Oral laxatives and a phosphate enema`,
        `Nasogastric decompression only and review in 72 hours`
      ],
      correctAnswer: 2,
      explanation: `This is sigmoid volvulus (coffee bean sign) without features of gangrene. Endoscopic decompression with a flatus tube is the first step, followed by elective sigmoid colectomy during the same admission because recurrence after decompression alone is high. Emergency laparotomy is for gangrene, peritonitis or failed decompression. Contrast enema is sometimes diagnostic but is not the standard therapeutic step. Laxatives and enemas are ineffective and risky. Nasogastric decompression alone does not relieve a colonic closed loop and risks ischaemia.`
    },
    {
      id: 'q6',
      question: `A 45-year-old man presents with 12 hours of rapidly worsening abdominal pain, early hypotension and distension. The plain film shows features of both small and large bowel dilatation. At sigmoidoscopy the flatus tube cannot be passed. Which diagnosis best explains this picture, and what is the correct management?`,
      options: [
        `Ileosigmoid knotting requiring resuscitation and urgent laparotomy`,
        `Simple sigmoid volvulus requiring repeated attempts at tube decompression`,
        `Caecal volvulus requiring colonoscopic decompression`,
        `Acute colonic pseudo-obstruction requiring intravenous neostigmine`,
        `Adhesive small bowel obstruction requiring water-soluble contrast`
      ],
      correctAnswer: 0,
      explanation: `Rapid onset, early shock, a mixed small and large bowel pattern and failure of tube decompression are typical of ileosigmoid knotting, a double closed loop recognised in Africa that quickly becomes gangrenous. It needs resuscitation and laparotomy, usually with resection. Repeated tube attempts waste time and risk perforation. Caecal volvulus is rarely decompressed successfully by colonoscopy and needs surgery. Pseudo-obstruction has no mechanical cause and does not cause early shock. Water-soluble contrast is for uncomplicated adhesive obstruction.`
    },
    {
      id: 'q7',
      question: `A 13-year-old boy has had fever, headache and malaise for two weeks. He was treated at a chemist with antimalarials. This morning his abdominal pain worsened suddenly. He has a pulse of 128 per minute, a distended, diffusely tender abdomen and absent bowel sounds. Free gas is not visible on the chest film. A Widal test is pending. What should be done?`,
      options: [
        `Wait for the Widal result before deciding on surgery`,
        `Start oral ciprofloxacin and observe for 48 hours`,
        `Arrange CT of the abdomen before any decision`,
        `Resuscitate, give antibiotics and perform an early laparotomy`,
        `Perform a diagnostic peritoneal tap and operate only if pus is aspirated`
      ],
      correctAnswer: 3,
      explanation: `The history of prolonged fever followed by sudden abdominal pain and generalised peritonitis is typical of typhoid ileal perforation. The diagnosis is clinical, free gas is often absent, and the Widal test is unreliable in endemic areas, so it must not delay surgery. He needs resuscitation, broad-spectrum antibiotics active against Salmonella Typhi and early laparotomy. Observation on oral antibiotics risks death from peritonitis. CT is unnecessary when the clinical signs are clear. A peritoneal tap adds little and a negative result would falsely reassure.`
    },
    {
      id: 'q8',
      question: `At laparotomy for typhoid perforation in a stable 17-year-old, a single 5 mm perforation is found on the antimesenteric border of the ileum 25 cm from the ileocaecal valve. The surrounding bowel is healthy and contamination is moderate. Which is the most appropriate procedure?`,
      options: [
        `Right hemicolectomy with ileocolic anastomosis`,
        `Debridement of the edges and closure of the perforation, with inspection of the whole small bowel and peritoneal lavage`,
        `Loop ileostomy through the perforation without closure`,
        `Primary closure only, without inspecting the rest of the bowel`,
        `Placement of a drain at the perforation without repair`
      ],
      correctAnswer: 1,
      explanation: `A single perforation in healthy bowel of a stable patient is best managed by debriding the edges and closing the defect, followed by inspection of the entire small bowel for further or impending perforations and thorough lavage. Right hemicolectomy is excessive for one small perforation. Ileostomy is reserved for unstable patients, heavy contamination or grossly unhealthy bowel. Failing to inspect the rest of the bowel risks missing a second perforation, a classic cause of failure. Drainage without repair leaves an open enteric leak.`
    },
    {
      id: 'q9',
      question: `A 48-year-old woman with known gallstones has had right upper quadrant pain for 3 days with fever. She is now jaundiced, confused, and her blood pressure is 82/50 mmHg. Ultrasound shows a dilated common bile duct. Which is the most important definitive step after resuscitation and antibiotics?`,
      options: [
        `Emergency laparoscopic cholecystectomy`,
        `Percutaneous cholecystostomy`,
        `Magnetic resonance cholangiopancreatography`,
        `Oral ursodeoxycholic acid`,
        `Urgent biliary decompression, preferably by ERCP`
      ],
      correctAnswer: 4,
      explanation: `Fever, jaundice and right upper quadrant pain with confusion and hypotension form Reynolds' pentad of severe acute cholangitis. After resuscitation and antibiotics, urgent biliary decompression is lifesaving, preferably by ERCP with stone extraction or stenting, otherwise percutaneous transhepatic drainage or surgical duct drainage. Cholecystectomy does not drain the common duct and is unsafe in septic shock. Cholecystostomy drains the gallbladder, not an obstructed common duct. MRCP delays treatment when the diagnosis is clear, and ursodeoxycholic acid has no place in acute obstruction.`
    },
    {
      id: 'q10',
      question: `A 40-year-old man with epigastric pain radiating to the back has a serum lipase five times the upper limit of normal. He develops hypoxia requiring oxygen and a rising creatinine that both persist on day four despite treatment. CT shows no necrosis. How is his pancreatitis classified under the revised Atlanta classification?`,
      options: [
        `Mild acute pancreatitis`,
        `Moderately severe acute pancreatitis`,
        `Severe acute pancreatitis`,
        `Necrotising pancreatitis with infected necrosis`,
        `Interstitial pancreatitis with transient organ failure`
      ],
      correctAnswer: 2,
      explanation: `In the revised Atlanta classification, severity depends on organ failure and complications. Persistent organ failure lasting more than 48 hours defines severe acute pancreatitis, regardless of the CT appearance. Moderately severe disease has transient organ failure resolving within 48 hours or local complications without persistent organ failure. Mild disease has no organ failure or complications. There is no necrosis on CT, so necrotising pancreatitis and infected necrosis are wrong, and the organ failure here is persistent, not transient.`
    },
    {
      id: 'q11',
      question: `A 62-year-old man has had colicky central abdominal pain, bilious vomiting and distension for 24 hours. He had a laparotomy for a stab wound 10 years ago. He is afebrile, pulse 88 per minute, the abdomen is soft with mild diffuse tenderness and no peritonism, and lactate is normal. CT shows small bowel obstruction with a transition point and no features of ischaemia. What is the best initial management?`,
      options: [
        `Immediate laparotomy and adhesiolysis`,
        `Colonoscopy to exclude a distal colonic cause`,
        `Discharge with oral laxatives`,
        `Nasogastric decompression, intravenous fluids and oral water-soluble contrast with a follow-up film`,
        `Intravenous neostigmine to stimulate peristalsis`
      ],
      correctAnswer: 3,
      explanation: `This is adhesive small bowel obstruction without strangulation. Initial non-operative management with nasogastric decompression and intravenous fluids is appropriate, and oral water-soluble contrast with a film at about 24 hours predicts resolution and may hasten it, as recommended by the Bologna guidelines. Immediate surgery is for strangulation, peritonitis or a closed loop. Colonoscopy is irrelevant when CT shows a small bowel transition point. Laxatives are inappropriate, and neostigmine is used for colonic pseudo-obstruction, not mechanical obstruction.`
    },
    {
      id: 'q12',
      question: `A 70-year-old thin woman presents with 2 days of vomiting and colicky abdominal pain. She has never had surgery. The abdomen is distended, and there is a small, tender, firm lump below and lateral to the left pubic tubercle. Which is the most likely cause of her obstruction?`,
      options: [
        `Strangulated femoral hernia`,
        `Obstructed indirect inguinal hernia`,
        `Adhesive band obstruction`,
        `Gallstone ileus`,
        `Obstructing sigmoid carcinoma`
      ],
      correctAnswer: 0,
      explanation: `A small, tender, firm lump below and lateral to the pubic tubercle in a thin elderly woman with small bowel obstruction is a strangulated femoral hernia. Femoral hernias have a narrow, rigid neck and a high risk of strangulation, and they are easily missed if the groins are not examined. An inguinal hernia lies above and medial to the tubercle. Adhesions are unlikely with no previous surgery. Gallstone ileus causes obstruction but not a groin lump. Sigmoid carcinoma causes large bowel obstruction without a groin mass.`
    },
    {
      id: 'q13',
      question: `A 9-month-old boy has had episodes of screaming with drawing up of the legs for 18 hours, separated by periods of lethargy, and has passed a stool containing blood and mucus. He is alert, well perfused and not peritonitic. Ultrasound shows a target sign in the right upper quadrant. What is the most appropriate treatment?`,
      options: [
        `Immediate laparotomy and right hemicolectomy`,
        `Intravenous antibiotics and observation for spontaneous reduction`,
        `Image-guided hydrostatic or pneumatic enema reduction`,
        `Barium meal and follow-through`,
        `Oral rehydration and discharge with review in 24 hours`
      ],
      correctAnswer: 2,
      explanation: `This is ileocolic intussusception in a stable infant without peritonitis, perforation or shock, so image-guided enema reduction (hydrostatic or pneumatic) is first-line where available. Laparotomy is reserved for failed reduction, peritonitis, perforation or a suspected pathological lead point, and resection is only needed for non-viable bowel. Observation risks progression to gangrene. A barium meal does not treat the condition and delays reduction. Discharge would be dangerous because intussusception can rapidly progress to ischaemia.`
    },
    {
      id: 'q14',
      question: `A 4-day-old neonate who had been feeding well starts vomiting bright green fluid. The abdomen is not distended and the baby is otherwise well. What is the most important immediate management principle?`,
      options: [
        `Change to a lactose-free formula and observe`,
        `Treat as gastro-oesophageal reflux with thickened feeds`,
        `Start intravenous antibiotics for presumed sepsis and observe for 48 hours`,
        `Arrange elective outpatient barium swallow`,
        `Treat as malrotation with volvulus until proven otherwise and obtain urgent surgical assessment and contrast study`
      ],
      correctAnswer: 4,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise, even when the abdomen is soft and the baby looks well, because the whole midgut can infarct within hours. The baby needs nasogastric decompression, intravenous fluids, urgent surgical review and an urgent upper gastrointestinal contrast study or operation. Formula changes and reflux treatment address non-bilious vomiting. Sepsis can cause vomiting but bilious vomiting must not be attributed to it without excluding volvulus. An elective outpatient study is a dangerous delay.`
    },
    {
      id: 'q15',
      question: `A 28-year-old woman at 26 weeks' gestation has 18 hours of right-sided abdominal pain, now worst in the right flank above the iliac crest, with nausea and low-grade fever. Ultrasound is inconclusive. Which is the most appropriate next step?`,
      options: [
        `Observe for 72 hours because appendicitis is rare in pregnancy`,
        `MRI of the abdomen without gadolinium, or proceed to surgery if MRI is unavailable and suspicion is high`,
        `Avoid all imaging and treat with antibiotics alone until delivery`,
        `Plain abdominal radiograph to look for a faecolith`,
        `Defer any intervention until after a caesarean section at 37 weeks`
      ],
      correctAnswer: 1,
      explanation: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, and the enlarged uterus displaces the appendix upwards so pain may be in the flank. After inconclusive ultrasound, MRI without gadolinium is preferred; if unavailable and suspicion is high, operation should not be delayed because perforation greatly increases fetal loss. Prolonged observation and antibiotics alone risk perforation. Plain films add little and expose the fetus. Deferring treatment to term is unsafe. CT may be used when necessary if MRI is unavailable.`
    },
    {
      id: 'q16',
      question: `A 17-year-old girl with sickle cell anaemia (HbSS) presents with generalised abdominal pain and pain in both thighs similar to previous crises. Temperature is 37.8 °C, bowel sounds are present, and tenderness is diffuse without guarding. Which management approach is most appropriate?`,
      options: [
        `Immediate laparotomy because abdominal pain in sickle cell disease is usually surgical`,
        `Discharge home with oral analgesia`,
        `Hydration, oxygen if hypoxic, analgesia and close serial review, with reassessment for surgical causes if she fails to improve`,
        `Exchange transfusion followed by laparoscopy`,
        `CT of the abdomen before any analgesia is given`
      ],
      correctAnswer: 2,
      explanation: `Pain similar to previous crises, other sites of pain, preserved bowel sounds and diffuse tenderness without peritonism suggest a vaso-occlusive abdominal crisis. Management is hydration, oxygen if hypoxic, adequate analgesia and active serial review; failure to improve within 24–48 hours or localised peritonism should prompt a search for surgical pathology such as cholecystitis or perforation. Immediate laparotomy is not indicated. Discharge is unsafe with fever and generalised pain. Exchange transfusion and laparoscopy are unnecessary, and analgesia should never be withheld for imaging.`
    },
    {
      id: 'q17',
      question: `A 55-year-old man undergoes emergency laparotomy for faecal peritonitis from a perforated sigmoid colon. After 90 minutes his temperature is 34.6 °C, pH 7.12, and the field is oozing diffusely despite packing. The perforated segment has been resected. What should the surgeon do next?`,
      options: [
        `Perform a primary colorectal anastomosis and close the abdomen`,
        `Perform a Hartmann's procedure and close the fascia tightly`,
        `Continue operating until all oozing has stopped, then close`,
        `Construct a defunctioning loop ileostomy and primary anastomosis`,
        `Leave the bowel ends stapled off, place a temporary abdominal closure and transfer to intensive care for resuscitation`
      ],
      correctAnswer: 4,
      explanation: `Hypothermia, acidosis and coagulopathy form the lethal triad and indicate damage control. After controlling contamination, the bowel ends are left closed in discontinuity, a temporary abdominal closure is applied and the patient is resuscitated in intensive care before planned re-look at 24–48 hours. Anastomosis in this physiology risks leak and prolongs surgery. Tight fascial closure of an oedematous abdomen risks compartment syndrome. Continuing to operate worsens the triad. Even with a protecting ileostomy, an anastomosis is unsafe here.`
    },
    {
      id: 'q18',
      question: `A ventilated patient two days after damage control laparotomy for trauma has rising airway pressures, urine output of 10 mL per hour and a tense abdomen. Bladder pressure is 27 mmHg. What is the most appropriate management?`,
      options: [
        `Decompressive laparotomy with temporary abdominal closure`,
        `Increase intravenous fluid rate to improve kidney perfusion`,
        `Give intravenous furosemide and repeat pressure in 12 hours`,
        `Increase positive end-expiratory pressure and observe`,
        `Insert a nasogastric tube and wait 24 hours`
      ],
      correctAnswer: 0,
      explanation: `A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria and respiratory compromise) is abdominal compartment syndrome; 27 mmHg is grade IV intra-abdominal hypertension. When this is present and medical measures are insufficient, decompressive laparotomy with temporary abdominal closure is required. More fluid worsens bowel oedema and pressure. Diuretics do not relieve the compartment. Increasing PEEP does not address the cause. A nasogastric tube is a useful adjunct but waiting 24 hours with organ failure is dangerous.`
    },
    {
      id: 'q19',
      question: `A 67-year-old man presents with a perforated duodenal ulcer of 30 hours' duration. He has ischaemic heart disease with heart failure, and his systolic blood pressure on arrival is 86 mmHg. What is his Boey score, and what does it imply?`,
      options: [
        `Score 1, indicating low risk suitable for non-operative management`,
        `Score 2, indicating that definitive acid-reducing surgery is mandatory`,
        `Score 0, because the duration is measured from admission`,
        `Score 3, indicating the highest risk of death`,
        `Score 2, indicating that surgery should be avoided altogether`
      ],
      correctAnswer: 3,
      explanation: `The Boey score gives one point each for major medical illness, pre-operative shock (systolic pressure below 100 mmHg) and perforation longer than 24 hours. This man has all three, giving the maximum score of 3, which predicts the highest mortality and indicates the need for aggressive resuscitation, prompt source control and critical care. Duration is measured from onset of symptoms, not admission. A high score does not mean surgery should be avoided, nor does it mandate definitive acid-reducing surgery, which is rarely needed now.`
    },
    {
      id: 'q20',
      question: `A 30-year-old woman undergoing laparoscopy for suspected appendicitis is found to have a macroscopically normal appendix. There is a small amount of free fluid in the pelvis. Which further step is most important before ending the operation?`,
      options: [
        `Close immediately because the diagnosis was wrong`,
        `Systematically inspect the terminal ileum for a Meckel's diverticulum or Crohn's disease and examine the ovaries, tubes and upper abdomen`,
        `Convert to a midline laparotomy to examine the whole bowel by hand`,
        `Perform a right hemicolectomy for presumed occult malignancy`,
        `Take a peritoneal biopsy only`
      ],
      correctAnswer: 1,
      explanation: `When the appendix is normal, a systematic search for another cause is essential: the terminal ileum for Meckel's diverticulitis or Crohn's disease, the pelvic organs for ovarian torsion, cysts, ectopic pregnancy or pelvic inflammatory disease, and the upper abdomen for a perforated ulcer or cholecystitis. Laparoscopy allows this without a large incision. Closing without inspection risks missing the real pathology. Conversion to laparotomy is unnecessary without a specific indication. Hemicolectomy is unjustified, and a biopsy alone is incomplete assessment.`
    },
    {
      id: 'q21',
      question: `A 35-year-old woman has 2 days of right upper quadrant pain with fever and a positive Murphy's sign. Ultrasound shows gallstones, a thickened gallbladder wall and pericholecystic fluid. White cell count is 13 × 10⁹/L, and she has no organ dysfunction. She is otherwise fit. What is the best treatment?`,
      options: [
        `Antibiotics now and interval cholecystectomy after 6–8 weeks as the only acceptable approach`,
        `Percutaneous cholecystostomy`,
        `ERCP and sphincterotomy`,
        `Oral dissolution therapy`,
        `Early laparoscopic cholecystectomy during the same admission`
      ],
      correctAnswer: 4,
      explanation: `This is mild (Tokyo Guidelines 2018 grade I) acute calculous cholecystitis in a fit patient. Early laparoscopic cholecystectomy, ideally within 72 hours of onset and within a week of diagnosis, reduces total hospital stay and recurrent attacks compared with delayed surgery. Interval cholecystectomy is acceptable when early surgery is not possible but is not the only option. Percutaneous cholecystostomy is for high-risk or severe cases failing to respond to antibiotics. ERCP is for common duct stones or cholangitis. Dissolution therapy has no role in acute cholecystitis.`
    },
    {
      id: 'q22',
      question: `A 50-year-old man is admitted with generalised peritonitis and a heart rate of 120 per minute, blood pressure 86/50 mmHg and lactate 4.6 mmol/L. Which initial resuscitation plan is most consistent with the Surviving Sepsis Campaign 2021 guidance?`,
      options: [
        `Withhold antibiotics until peritoneal fluid has been cultured at operation`,
        `Give 5% dextrose at maintenance rate and start dopamine`,
        `Give about 30 mL/kg of balanced crystalloid in the first 3 hours, antibiotics within 1 hour, and noradrenaline if MAP stays below 65 mmHg`,
        `Give a single 250 mL bolus of colloid and await laparotomy`,
        `Delay fluids until a central venous line is inserted`
      ],
      correctAnswer: 2,
      explanation: `This patient has septic shock from peritonitis. The guideline suggests at least 30 mL/kg of intravenous crystalloid in the first three hours, preferring balanced crystalloids, antimicrobials within one hour, a mean arterial pressure target of 65 mmHg and noradrenaline as the first-line vasopressor, followed by urgent source control. Withholding antibiotics increases mortality. Dextrose is not a resuscitation fluid and dopamine is no longer first-line. One small colloid bolus is inadequate, and fluids must not wait for central access.`
    },
    {
      id: 'q23',
      question: `A 66-year-old man presents with severe left loin pain radiating to the groin. He is a hypertensive smoker who has never had renal colic before. Blood pressure is 96/60 mmHg and pulse 110 per minute. Which is the most important next step?`,
      options: [
        `Intramuscular diclofenac and a CT urogram the next morning`,
        `Examine the abdomen for a pulsatile mass and perform bedside ultrasound of the aorta`,
        `Urinalysis and discharge with analgesia if blood is present`,
        `Plain kidney, ureter and bladder radiograph`,
        `Intravenous fluids to restore a normal blood pressure before any further assessment`
      ],
      correctAnswer: 1,
      explanation: `A first episode of apparent renal colic in an older hypertensive smoker with hypotension and tachycardia is a ruptured abdominal aortic aneurysm until proven otherwise. Examining for a pulsatile mass and bedside ultrasound of the aorta are quick and decisive, and lead to immediate vascular referral. NSAIDs and delayed imaging risk death. Haematuria can occur with aneurysm rupture and does not exclude it. A plain film is unhelpful. Aggressive fluid to normal pressure may worsen bleeding; permissive hypotension is preferred until control.`
    },
    {
      id: 'q24',
      question: `A 70-year-old woman with an obstructing carcinoma of the descending colon has a competent ileocaecal valve on CT. The caecum measures 13 cm and is tender. What is the main concern and appropriate action?`,
      options: [
        `Small bowel volvulus; give water-soluble contrast`,
        `Paralytic ileus; continue nasogastric decompression for 72 hours`,
        `Ogilvie syndrome; give intravenous neostigmine`,
        `Impending caecal perforation in a closed loop obstruction; urgent decompression by surgery or stenting`,
        `Faecal impaction; give a phosphate enema`
      ],
      correctAnswer: 3,
      explanation: `With a competent ileocaecal valve, an obstructing colonic tumour creates a closed loop. By Laplace's law the caecum, with the largest diameter, has the highest wall tension and is the usual site of ischaemic perforation; tenderness and a diameter beyond about 9–12 cm are warning signs. Urgent decompression by resection, stoma or stent is needed. Water-soluble contrast is for adhesive small bowel obstruction. Continued observation risks perforation. Neostigmine is contraindicated in mechanical obstruction, and an enema will not relieve an obstructing tumour.`
    },
    {
      id: 'q25',
      question: `A patient makes a good recovery after laparotomy and peritoneal source control for a perforated appendix with generalised purulent peritonitis. Fever and tachycardia settled within 48 hours. How long should intravenous or oral antibiotics generally continue after source control?`,
      options: [
        `About four days after adequate source control`,
        `Until the white cell count is completely normal, however long that takes`,
        `A fixed 14-day course for all generalised peritonitis`,
        `Six weeks to prevent residual abscess`,
        `No antibiotics at all after source control`
      ],
      correctAnswer: 0,
      explanation: `The STOP-IT trial showed that, after adequate source control of complicated intra-abdominal infection, a fixed course of about four days gave outcomes similar to longer courses guided by resolution of physiological abnormalities, with less antibiotic exposure. Continuing until every parameter normalises, or giving 14 days or six weeks routinely, increases resistance, Clostridioides difficile infection and cost without benefit. Stopping all antibiotics immediately is inappropriate for generalised purulent peritonitis, which requires a short therapeutic course rather than only prophylaxis.`
    }
  ]
};

export default article;
