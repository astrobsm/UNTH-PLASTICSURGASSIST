import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Acute Abdomen: Clinical Assessment and Emergency Surgical Management",
  overview: `The acute abdomen is abdominal pain of recent onset, usually less than a week and often only hours old, that is severe enough to bring the patient to hospital and that may need urgent surgical treatment. It is not a diagnosis but a clinical syndrome, and the surgeon's task is to answer three questions in the right order: is this patient physiologically unwell and in need of resuscitation now; does this patient need an operation, and how soon; and what, as precisely as can be established without harmful delay, is the underlying cause. Experienced surgeons answer the first two questions long before the third is fully settled, because the decision to operate on a patient with generalised peritonitis does not depend on knowing whether the perforation is in the duodenum or the ileum.

Acute abdominal pain is one of the commonest reasons for emergency attendance worldwide, and abdominal emergencies make up a large share of the work of every general surgical unit in Nigeria. At the University of Nigeria Teaching Hospital, Enugu, as in other West African centres, the surgical registrar on call will see acute appendicitis, obstructed and strangulated hernias, adhesive and volvulus obstruction, perforated peptic ulcer, typhoid ileal perforation, abdominal trauma and gynaecological emergencies week after week. Many patients arrive late, after self-medication, consultation with traditional healers or referral through several facilities, and they therefore present with advanced peritonitis, dehydration, sepsis and malnutrition. Mortality after emergency abdominal surgery is consistently higher in low- and middle-income countries than in high-income countries, and much of that gap is attributed to delay and to deficits in perioperative care rather than to the operation itself.

This lecture is written for final-year medical students on the Surgery 3 posting and for junior and senior registrars preparing for the WACS and NPMCN Part I and Part II examinations. It begins with the anatomy and neurophysiology that explain why abdominal pain behaves the way it does, then describes the five pathological mechanisms behind almost every acute abdomen (inflammation, perforation, obstruction, ischaemia and haemorrhage). It sets out a structured history and examination, the differential diagnosis by site and the medical conditions that mimic a surgical abdomen, and the investigations with their interpretation. The second half deals with management: resuscitation and the first hour, the decision to operate and its timing, the specific emergencies that every surgeon must manage, the conduct of an emergency laparotomy including damage control, postoperative care and complications, special groups (children, the elderly, pregnant women and the immunocompromised) and practice in resource-limited settings. Detailed accounts of appendicitis, intestinal obstruction, peritonitis and abdominal trauma are found in separate library articles; here the emphasis is on the common approach that unites them.`,
  learningObjectives: [
    "Define the acute abdomen and explain, using the anatomy of visceral, somatic and referred pain, how the site and character of pain evolve as a disease progresses.",
    "Classify the causes of acute abdomen by pathological mechanism and by site, and list the medical and extra-abdominal conditions that mimic a surgical abdomen.",
    "Take a focused history and perform a systematic examination that identifies peritonitis, obstruction, ischaemia and haemorrhage, including the hernial orifices, rectal and pelvic examination.",
    "Select and interpret laboratory tests and imaging (erect chest radiograph, abdominal radiograph, ultrasound, CT) appropriately, and recognise when imaging should not delay surgery.",
    "Resuscitate a patient with an acute abdomen and sepsis within the first hour, including fluids, analgesia, antibiotics, gastric decompression and monitoring.",
    "Decide whether, and how urgently, a patient needs an operation, using clinical indications, risk scores and active observation.",
    "Describe the principles of emergency laparotomy, source control, damage control surgery and temporary abdominal closure.",
    "Recognise and manage the major postoperative complications, and adapt assessment and management for children, older adults, pregnant women and resource-limited settings."
  ],
  sections: [
    {
      title: "Definitions, Scope and Epidemiology",
      content: `The term **acute abdomen** describes sudden, severe abdominal pain, usually of less than seven days' duration, with or without systemic features, in which an intra-abdominal cause that may require urgent intervention must be considered. A related term, **surgical abdomen**, is used when the clinical picture already indicates that operation is needed, for example generalised peritonitis or strangulated obstruction. The phrase **non-specific abdominal pain** is applied, after appropriate assessment and observation, to patients in whom no cause is found and the pain settles; it is a diagnosis of exclusion and should never be written on the first assessment of a patient with abnormal physiology.

It is useful to separate patients into three groups at first contact, because they need very different speeds of response:

- **Group 1, immediately life threatening:** haemodynamic instability or septic shock (ruptured abdominal aortic aneurysm, ruptured ectopic pregnancy, solid organ injury, perforation with generalised peritonitis, mesenteric infarction).
- **Group 2, urgent:** a surgical cause is likely and the patient is physiologically compensated (appendicitis, cholecystitis, strangulated hernia, obstruction, localised perforation).
- **Group 3, potentially non-surgical:** pain with a probable medical, gynaecological or urological explanation, or no clear cause, needing assessment, observation and reassessment.`,
      subsections: [
        {
          title: "Global burden",
          content: `Abdominal pain accounts for a substantial proportion of all emergency department visits in high-income countries, and in most published series the commonest final diagnoses are non-specific abdominal pain, acute appendicitis, biliary disease, urinary tract disorders, gynaecological conditions and intestinal obstruction. The relative frequency changes with age: appendicitis dominates in children and young adults, whereas biliary disease, obstruction from adhesions and cancer, diverticular disease, mesenteric ischaemia and vascular catastrophes become prominent after the age of sixty. Emergency laparotomy carries a high mortality in every health system; large national audits in the United Kingdom have reported thirty-day mortality of roughly one in ten to one in seven, rising steeply with age and frailty. The GlobalSurg collaborative showed that mortality after emergency abdominal surgery is several times higher in low-income countries than in high-income countries, even after adjustment for patient factors.`
        },
        {
          title: "The Nigerian and West African picture",
          content: `Hospital-based series from Nigeria and neighbouring countries consistently report acute appendicitis as the leading cause of acute abdomen requiring surgery, followed by intestinal obstruction and perforations. The pattern differs from high-income settings in several important ways:

- **Obstructed and strangulated external hernias** remain a leading cause of intestinal obstruction, reflecting large untreated inguinal hernias in adult men and limited access to elective repair.
- **Sigmoid volvulus** is a common cause of large bowel obstruction in parts of Africa, including Nigeria, often in middle-aged and older men.
- **Typhoid (enteric fever) ileal perforation** is endemic and affects children and young adults, with high reported morbidity and mortality.
- **Perforated peptic ulcer** is frequent, and non-steroidal anti-inflammatory drug use, often unsupervised, is a recognised contributor.
- **Abdominal trauma** from road traffic crashes, assault and gunshot wounds adds a large burden of haemoperitoneum and hollow viscus injury.
- **Late presentation** is the rule rather than the exception, and is a major driver of morbidity and mortality.

Precise national incidence figures are not available, and published proportions vary widely between centres, so students should learn the pattern rather than quote single-centre percentages as national truths.`
        }
      ]
    },
    {
      title: "Applied Anatomy and the Physiology of Abdominal Pain",
      content: `Understanding why abdominal pain is felt where it is, and why it moves, is the single most useful piece of physiology for the surgeon assessing an acute abdomen. Pain arises from two separate innervations: the viscera and visceral peritoneum, supplied by autonomic afferents, and the parietal peritoneum and abdominal wall, supplied by somatic segmental nerves.`,
      subsections: [
        {
          title: "Visceral pain",
          content: `Visceral afferent fibres travel with the sympathetic nerves to the spinal cord, are few in number and enter the cord bilaterally over several segments. Visceral pain is therefore dull, poorly localised, felt in the midline and often accompanied by autonomic features such as nausea, vomiting, sweating and pallor. The stimuli are stretch, distension, spasm, ischaemia and inflammation; cutting or burning a viscus causes no pain. The site of visceral pain follows the embryological origin of the organ:

| Embryological gut | Organs | Site of visceral pain |
|---|---|---|
| Foregut | Stomach, first and second parts of duodenum, liver, biliary tree, pancreas, spleen | Epigastrium |
| Midgut | Rest of duodenum, jejunum, ileum, appendix, ascending colon, proximal two-thirds of transverse colon | Periumbilical region |
| Hindgut | Distal transverse colon, descending and sigmoid colon, rectum | Hypogastrium (suprapubic) |

Colic is visceral pain from a hollow muscular tube contracting against obstruction; it comes in waves with pain-free intervals in small bowel obstruction, although biliary and renal "colic" are usually constant pain with fluctuating intensity.`
        },
        {
          title: "Somatic (parietal) pain",
          content: `The parietal peritoneum is innervated by the lower six thoracic and the first lumbar spinal nerves, which also supply the overlying muscles and skin. Inflammation that reaches the parietal peritoneum therefore produces sharp, well-localised pain directly over the affected organ, made worse by movement, coughing and palpation, together with tenderness and involuntary muscle guarding in the same dermatomes. The classic migration of appendicular pain from the umbilicus to the right iliac fossa is the transition from visceral pain (distension of the inflamed appendix) to somatic pain (inflammation reaching the parietal peritoneum). The patient with peritonitis lies still because any movement of the inflamed peritoneum hurts, in contrast to the patient with colic who writhes and cannot find a comfortable position.`
        },
        {
          title: "Referred pain and its patterns",
          content: `Referred pain is felt at a site distant from its origin because afferents from both areas converge on the same spinal segment. Recognising the common patterns prevents misdiagnosis:

| Source | Site of referred pain | Mechanism |
|---|---|---|
| Diaphragmatic irritation (blood, pus, bile, air) | Shoulder tip (Kehr sign on the left with splenic rupture) | Phrenic nerve, C3–C5 |
| Biliary tract | Right subscapular region | T6–T9 visceral afferents |
| Pancreas, posterior duodenal ulcer, aortic aneurysm | Back | Retroperitoneal irritation |
| Ureter | Loin to groin, testis or labium | T11–L2 |
| Hip joint, psoas irritation | Medial thigh or knee | Obturator and femoral nerves |
| Lower lobe pneumonia, myocardial infarction | Upper abdomen | Shared thoracic segments |`
        },
        {
          title: "The peritoneum and its spaces",
          content: `The peritoneal cavity is divided by the transverse mesocolon into supracolic and infracolic compartments, and by the small bowel mesentery into right and left infracolic spaces. Fluid tracks predictably: from a perforated duodenal ulcer down the right paracolic gutter to the right iliac fossa (which explains why perforation can mimic appendicitis), and into the pelvis, the most dependent part of the cavity in the upright patient. The hepatorenal pouch (Morison pouch) is the most dependent part of the supracolic compartment in the supine patient and is the first place to look for free fluid on ultrasound. The greater omentum and adjacent bowel loops wall off inflammation, producing a localised mass or abscess rather than generalised peritonitis; this defence is weaker in young children, whose omentum is short, and in immunosuppressed patients.`
        }
      ]
    },
    {
      title: "Pathological Mechanisms and Classification",
      content: `Almost every acute abdomen arises from one, or a combination, of five mechanisms. Thinking mechanistically guides both the clinical examination and the management, because each mechanism produces a recognisable pattern and has its own threat to life.

| Mechanism | Typical examples | Dominant clinical pattern | Main threat |
|---|---|---|---|
| Inflammation and infection | Appendicitis, cholecystitis, diverticulitis, pancreatitis, pelvic inflammatory disease | Gradual onset, localised somatic pain, fever, tenderness, guarding | Abscess, perforation, sepsis |
| Perforation | Peptic ulcer, typhoid ileum, diverticulum, colon cancer, trauma | Sudden severe pain, then generalised peritonitis, board-like rigidity | Chemical then bacterial peritonitis, septic shock |
| Obstruction | Hernia, adhesions, volvulus, intussusception, tumour | Colic, vomiting, distension, absolute constipation | Dehydration, strangulation, perforation |
| Ischaemia | Mesenteric embolus or thrombosis, strangulation, volvulus | Severe pain out of proportion to signs, then peritonitis | Infarction, acidosis, multiorgan failure |
| Haemorrhage | Ruptured ectopic pregnancy, ruptured aneurysm, splenic or hepatic injury, ruptured tumour | Pain with pallor, tachycardia, hypotension, distension | Hypovolaemic shock, death within hours |`,
      subsections: [
        {
          title: "Peritonitis: primary, secondary, tertiary",
          content: `Peritonitis is inflammation of the peritoneum and is classified by its source, which determines treatment:

| Type | Definition | Examples | Management principle |
|---|---|---|---|
| Primary | Infection without a breach of the gastrointestinal tract | Spontaneous bacterial peritonitis in cirrhotic ascites, nephrotic syndrome in children, peritoneal dialysis peritonitis | Antibiotics; surgery not indicated |
| Secondary | Infection from a breach of a hollow viscus or an intra-abdominal source | Perforated ulcer, appendix, typhoid perforation, anastomotic leak | Source control (usually operative) plus antibiotics |
| Tertiary | Persistent or recurrent peritonitis after apparently adequate treatment of secondary peritonitis | Critically ill patients, often with resistant organisms or fungi | Repeat imaging and drainage, targeted antimicrobials, critical care |

Peritonitis may also be **localised** (confined by omentum and adjacent bowel) or **generalised**, and **chemical** (gastric acid, bile, blood, urine) or **bacterial**. Chemical peritonitis from a perforated duodenal ulcer becomes bacterial peritonitis within hours, which is why delay to operation increases mortality.`
        },
        {
          title: "Systemic response: SIRS, sepsis and shock",
          content: `The modern definition (Sepsis-3) describes **sepsis** as life-threatening organ dysfunction caused by a dysregulated host response to infection, operationally identified by an acute rise of two or more points in the SOFA score. **Septic shock** is sepsis with persisting hypotension requiring vasopressors to maintain a mean arterial pressure of 65 mmHg or more and a serum lactate above 2 mmol/L despite adequate fluid resuscitation. At the bedside, the quick SOFA (qSOFA) criteria (respiratory rate of 22 per minute or more, altered mentation and systolic blood pressure of 100 mmHg or less) identify patients at higher risk of death, but a negative qSOFA does not exclude sepsis and the Surviving Sepsis Campaign advises against using it alone as a screening tool. In the acute abdomen, tachycardia, tachypnoea, oliguria, confusion and a rising lactate are the warning signs that the patient is moving from a local surgical problem to a systemic one.`
        }
      ]
    },
    {
      title: "History Taking in the Acute Abdomen",
      content: `A careful history is the most powerful diagnostic tool available and costs nothing. It should be taken even while resuscitation is under way, from relatives or the referring health worker if the patient is too ill to speak. The structure below covers what examiners expect and what the bedside requires.`,
      subsections: [
        {
          title: "Characterising the pain",
          content: `Use the SOCRATES framework (site, onset, character, radiation, associated symptoms, timing, exacerbating and relieving factors, severity) and interpret each element against the anatomy above:

- **Site and shift:** where did it start and where is it now? Periumbilical pain moving to the right iliac fossa suggests appendicitis; epigastric pain becoming generalised suggests perforation.
- **Onset:** sudden onset (within seconds to minutes) suggests perforation, rupture, torsion or vascular occlusion; gradual onset over hours suggests inflammation.
- **Character:** colicky pain suggests obstruction of a hollow viscus; constant sharp pain suggests peritoneal irritation; tearing pain radiating to the back suggests aortic catastrophe.
- **Radiation:** to the back (pancreatitis, aneurysm, posterior ulcer), shoulder (diaphragmatic irritation), groin (ureteric colic).
- **Exacerbating factors:** pain worsened by movement and coughing indicates peritonism; the patient may describe the car journey to hospital over a rough road as agony.
- **Severity out of proportion to signs:** the hallmark of acute mesenteric ischaemia.`
        },
        {
          title: "Associated symptoms",
          content: `- **Vomiting:** its timing relative to pain matters; in surgical conditions pain usually precedes vomiting, whereas in gastroenteritis vomiting often comes first. Bilious vomiting suggests obstruction distal to the ampulla; faeculent vomiting indicates established distal small bowel or colonic obstruction. Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise.
- **Bowel habit:** absolute constipation (no flatus or faeces) indicates complete obstruction; diarrhoea may occur with pelvic appendicitis or pelvic abscess, as well as in gastroenteritis and early mesenteric ischaemia; blood per rectum suggests ischaemic colitis, intussusception (redcurrant jelly stool in infants) or inflammatory disease.
- **Anorexia:** almost universal in appendicitis; a hungry patient rarely has appendicitis.
- **Fever and rigors:** cholangitis, abscess, pyelonephritis; fever for one to two weeks before sudden pain suggests typhoid perforation.
- **Urinary symptoms:** dysuria, frequency and haematuria point towards the urinary tract but are also seen when an inflamed appendix lies against the bladder or ureter.
- **Gynaecological history:** last menstrual period, contraception, vaginal bleeding or discharge, previous ectopic pregnancy or pelvic infection. Every woman of reproductive age has a pregnancy test.`
        },
        {
          title: "Background history",
          content: `- **Past surgical history:** previous laparotomy raises the probability of adhesive obstruction; previous hernia repair or a known hernia directs attention to the groin.
- **Medical history:** atrial fibrillation, recent myocardial infarction or valvular disease (mesenteric embolus); diabetes (diabetic ketoacidosis mimics an acute abdomen, and diabetics may have blunted signs); sickle cell disease (vaso-occlusive crises mimic peritonitis, and biliary disease and splenic sequestration are common); HIV infection; cirrhosis (spontaneous bacterial peritonitis).
- **Drugs:** non-steroidal anti-inflammatory drugs and corticosteroids (perforation, and steroids mask signs), anticoagulants (rectus sheath haematoma, haemorrhage), beta blockers (mask tachycardia), opioids and herbal preparations.
- **Alcohol:** pancreatitis, peptic ulcer disease.
- **Recent illness:** febrile illness treated as "malaria and typhoid" before the pain began.
- **Prehospital course:** duration since onset, previous treatment, traditional abdominal massage or enemas, and the referral pathway. These details explain late presentation and influence prognosis.`
        }
      ]
    },
    {
      title: "Physical Examination",
      content: `Examination begins with the general state of the patient and the vital signs, because physiology decides urgency. A patient who is tachycardic, hypotensive, tachypnoeic or confused needs resuscitation to start at once, while the examination continues.`,
      subsections: [
        {
          title: "General inspection and vital signs",
          content: `- **Posture:** lying still with knees flexed (peritonitis); rolling and restless (colic); leaning forward (pancreatitis).
- **Appearance:** pallor (haemorrhage), jaundice (biliary obstruction, cholangitis), sunken eyes and dry mucosa (dehydration), the anxious, grey, sweating face of advanced peritonitis.
- **Vital signs:** pulse, blood pressure, respiratory rate, temperature, oxygen saturation, level of consciousness and, once catheterised, urine output. Tachycardia is the earliest sign of hypovolaemia and sepsis; hypotension is a late sign, especially in the young.
- **Hydration and perfusion:** capillary refill time, skin temperature, jugular venous pressure.
- **Chest and heart:** irregular pulse (embolic source), basal crepitations or consolidation (pneumonia mimicking upper abdominal pain).`
        },
        {
          title: "Abdominal examination technique",
          content: `Expose from the nipples to the knees with appropriate privacy and a chaperone. Ask the patient to point with one finger to where the pain is worst, and examine that area last.

1. Inspection: distension, visible peristalsis (obstruction), scars, hernias, bruising (Cullen periumbilical and Grey Turner flank signs of retroperitoneal haemorrhage, seen in severe pancreatitis), movement with respiration (absent in generalised peritonitis).
2. Ask the patient to cough: pain localised to one point on coughing is a gentle and reliable sign of peritoneal irritation, and it spares the patient deep palpation.
3. Light palpation: begin away from the pain, watching the face. Assess tenderness, voluntary and involuntary guarding and rigidity. Board-like rigidity is classic of perforated peptic ulcer.
4. Percussion tenderness: a gentle, more humane alternative to eliciting rebound tenderness, with the same meaning. Percussion also detects tympany (distension with gas), loss of liver dullness (free gas) and shifting dullness (free fluid).
5. Deep palpation: masses (appendix mass, distended gallbladder, pulsatile expansile aneurysm), organomegaly.
6. Hernial orifices: inguinal, femoral, umbilical and incisional; a small femoral hernia in an obese woman is the one most easily missed.
7. External genitalia in males: testicular torsion presents as lower abdominal pain in adolescents.
8. Auscultation: high-pitched tinkling sounds in mechanical obstruction; a silent abdomen in generalised peritonitis, ileus or late obstruction.
9. Digital rectal examination: tenderness in pelvic appendicitis or pelvic abscess, a mass, blood, an empty ballooned rectum, or the apex of an intussusception.
10. Pelvic examination where indicated: cervical excitation tenderness, adnexal masses and vaginal bleeding, performed with appropriate expertise and consent.`
        },
        {
          title: "Named signs and their meaning",
          content: `| Sign | How elicited | Significance |
|---|---|---|
| Rovsing | Pressure in the left iliac fossa produces pain in the right iliac fossa | Appendicitis |
| Psoas | Pain on extension of the right hip | Retrocaecal appendix, psoas abscess |
| Obturator | Pain on internal rotation of the flexed right hip | Pelvic appendix, pelvic abscess |
| Murphy | Arrest of inspiration on palpation of the right upper quadrant, absent on the left | Acute cholecystitis |
| Blumberg (rebound) | Pain on sudden release of pressure | Peritoneal irritation |
| Kehr | Left shoulder tip pain | Splenic injury, diaphragmatic irritation |
| Cullen and Grey Turner | Periumbilical or flank bruising | Retroperitoneal haemorrhage, severe pancreatitis |
| Dance | Empty right iliac fossa with a sausage-shaped mass | Intussusception in infants |

Named signs support but do not make a diagnosis. Examiners value a clear description of tenderness, guarding and its distribution far more than the recitation of eponyms.`
        },
        {
          title: "Serial examination",
          content: `The acute abdomen is a moving picture. A single examination captures one frame; repeated examination by the same clinician, ideally every two to four hours in a patient under observation, reveals the trend. Increasing tenderness, spreading guarding, rising pulse, falling urine output or new fever all indicate progression and usually an operation. Analgesia does not abolish these trends and should never be withheld to preserve signs.`
        }
      ]
    },
    {
      title: "Differential Diagnosis by Site and Medical Mimics",
      content: `A site-based differential helps organise thinking, but remember that early pain is often central and that the site of maximal tenderness at the time of examination is more informative than the site at onset.

| Region | Surgical causes | Non-surgical and extra-abdominal causes |
|---|---|---|
| Right upper quadrant | Acute cholecystitis, biliary colic, cholangitis, perforated duodenal ulcer, liver abscess, high retrocaecal appendicitis | Hepatitis, right lower lobe pneumonia, pyelonephritis, congestive hepatomegaly, Fitz-Hugh–Curtis syndrome |
| Epigastrium | Perforated peptic ulcer, pancreatitis, early appendicitis, ruptured aneurysm | Myocardial infarction, peptic ulcer disease, gastritis, diabetic ketoacidosis |
| Left upper quadrant | Splenic rupture or infarction, perforated gastric ulcer | Left lower lobe pneumonia, pyelonephritis |
| Periumbilical | Early appendicitis, small bowel obstruction, mesenteric ischaemia, ruptured aneurysm | Gastroenteritis, sickle cell crisis |
| Right iliac fossa | Appendicitis, Meckel diverticulitis, terminal ileal (typhoid) perforation, caecal volvulus or tumour, Crohn disease, ectopic pregnancy, ovarian torsion | Mesenteric adenitis, ureteric colic, pelvic inflammatory disease, ruptured ovarian cyst, ileocaecal tuberculosis |
| Left iliac fossa | Sigmoid volvulus, diverticulitis, colonic cancer with perforation or obstruction, ectopic pregnancy, ovarian torsion | Ureteric colic, pelvic inflammatory disease, constipation |
| Suprapubic | Acute urinary retention, pelvic abscess, perforated bladder | Cystitis, pelvic inflammatory disease, threatened abortion |
| Diffuse | Generalised peritonitis, mesenteric infarction, obstruction | Diabetic ketoacidosis, sickle cell crisis, gastroenteritis, uraemia |`,
      subsections: [
        {
          title: "Medical conditions that mimic surgery",
          content: `A laparotomy for a medical condition is harmful and sometimes fatal, so actively exclude the following:

- **Diabetic ketoacidosis:** abdominal pain, vomiting and tenderness; check capillary glucose and ketones in every patient. Pain from ketoacidosis resolves with treatment, but ketoacidosis can also be triggered by a genuine surgical cause.
- **Sickle cell vaso-occlusive crisis:** common in Nigeria; diffuse pain and tenderness, sometimes guarding. Look for a history of similar crises, jaundice, other sites of pain, and a soft abdomen between examinations. Remember that sickle cell patients also get cholecystitis from pigment stones and splenic sequestration.
- **Myocardial infarction and pericarditis:** epigastric pain in older or diabetic patients; perform an ECG.
- **Lower lobe pneumonia and pleurisy:** upper abdominal pain, especially in children; examine the chest and obtain a chest radiograph.
- **Gastroenteritis and enteric fever without perforation:** vomiting and diarrhoea with diffuse mild tenderness and no peritonism.
- **Urinary tract infection, pyelonephritis and ureteric colic.**
- **Herpes zoster** before the rash appears, and spinal causes of radicular pain.
- **Rarer metabolic and toxic causes:** acute intermittent porphyria, lead poisoning, hypercalcaemia, Addisonian crisis, uraemia.
- **Haematological and vascular:** retroperitoneal or rectus sheath haematoma in anticoagulated patients.
- **Malaria:** can cause abdominal pain and splenic complications, and coexists with surgical disease; a positive malaria test does not exclude appendicitis.`
        },
        {
          title: "Gynaecological and urological causes",
          content: `In women of reproductive age, ectopic pregnancy, ovarian torsion, ruptured or haemorrhagic ovarian cyst, pelvic inflammatory disease and tubo-ovarian abscess are frequent and are easily confused with appendicitis. A urine or serum beta human chorionic gonadotrophin test, pelvic ultrasound and early involvement of the gynaecology team are essential. In men, testicular torsion presenting with lower abdominal pain must be excluded by examination of the scrotum in every boy and young man. Acute urinary retention produces a tender, dull, suprapubic mass that resolves with catheterisation.`
        }
      ]
    },
    {
      title: "Investigations and Their Interpretation",
      content: `Investigations should answer specific questions: How sick is the patient? Is there a surgical cause? Which one? Are there comorbidities that change management? In an unstable patient with obvious peritonitis or haemorrhage, the minimum necessary tests are taken during resuscitation and imaging must not delay transfer to theatre.`,
      subsections: [
        {
          title: "Bedside and laboratory tests",
          content: `| Test | What to look for | Interpretation and caveats |
|---|---|---|
| Urine pregnancy test | Positive beta hCG | Mandatory in women of reproductive age; positive test with pain and shock suggests ruptured ectopic |
| Capillary glucose and ketones | Hyperglycaemia, ketonaemia | Diabetic ketoacidosis mimic or complication |
| Urinalysis | Blood, leucocytes, nitrites | Supports urinary cause; pyuria and microscopic haematuria also occur in appendicitis |
| Full blood count | Leucocytosis, neutrophilia, haemoglobin, platelets | Leucocytosis is non-specific; leucopenia may indicate overwhelming sepsis; initial haemoglobin may be normal in acute haemorrhage |
| Urea, creatinine, electrolytes | Dehydration, acute kidney injury, hypokalaemia | Guides fluid and electrolyte replacement, especially in obstruction |
| Serum amylase or lipase | Greater than three times upper limit | Supports pancreatitis; moderate rises occur in perforation, mesenteric ischaemia and obstruction |
| Liver function tests | Bilirubin, alkaline phosphatase, transaminases | Biliary obstruction, cholangitis, hepatitis |
| C-reactive protein | Raised | Supports inflammation; a normal value with normal white count makes appendicitis less likely but does not exclude it early |
| Arterial or venous blood gas with lactate | Metabolic acidosis, raised lactate | Hypoperfusion, sepsis, bowel ischaemia; a normal lactate does not exclude early ischaemia |
| Clotting screen, group and crossmatch | Coagulopathy, blood availability | Before any operation; urgent in haemorrhage and sepsis |
| Blood cultures | Before antibiotics where it does not delay them | Guides later therapy |
| Serology and other | HIV test with consent, sickle cell status, malaria test, Widal is not reliable | Typhoid diagnosis rests on clinical features and blood culture; the Widal test has poor accuracy |`
        },
        {
          title: "Plain radiographs",
          content: `- **Erect chest radiograph:** ask for it in every patient with suspected perforation. The patient should sit upright for several minutes beforehand. Free gas under the diaphragm confirms pneumoperitoneum, but its absence does not exclude perforation; a substantial minority of perforated ulcers show no free gas on plain film. The chest film also detects pneumonia, effusions and an elevated hemidiaphragm. Remember that free gas is normal for some days after laparotomy or laparoscopy.
- **Lateral decubitus film:** an alternative for patients who cannot sit up; free gas collects under the uppermost flank.
- **Supine abdominal radiograph:** useful mainly for obstruction. Small bowel is central with valvulae conniventes crossing the full width; large bowel is peripheral with haustra that do not cross the full width. Dilatation thresholds often quoted are 3 cm for small bowel, 6 cm for colon and 9 cm for caecum (the 3–6–9 rule). Sigmoid volvulus produces the large "coffee bean" loop arising from the pelvis. Rigler sign (gas on both sides of the bowel wall) indicates pneumoperitoneum on a supine film.`
        },
        {
          title: "Ultrasound",
          content: `Ultrasound is portable, cheap, free of radiation and widely available in Nigerian hospitals, which makes it the first-line imaging test in many settings. It is the investigation of choice for biliary disease (gallstones, wall thickening, pericholecystic fluid, sonographic Murphy sign), for gynaecological causes and in pregnancy and children. It identifies free fluid (in trauma, as the focused assessment with sonography for trauma, FAST), abscesses, hydronephrosis, abdominal aortic aneurysm and intussusception (target sign), and an inflamed non-compressible appendix wider than about 6 mm. Its limitations are operator dependence, obesity, overlying bowel gas and the fact that a non-visualised appendix does not exclude appendicitis. Point-of-care ultrasound by the surgical team is increasingly used and is a valuable skill for residents.`
        },
        {
          title: "Computed tomography",
          content: `Contrast-enhanced CT of the abdomen and pelvis is the most accurate single test for undifferentiated acute abdominal pain in adults. A large Dutch diagnostic study (OPTIMA) found that CT had the highest sensitivity, and that a strategy of ultrasound first with CT reserved for inconclusive or negative ultrasound gave the best balance of sensitivity and radiation exposure. CT detects small volumes of free gas and fluid, localises the site of perforation, characterises obstruction (transition point, closed loop, signs of strangulation such as reduced wall enhancement, mesenteric oedema and a whirl sign), shows pancreatitis and its complications, and, as CT angiography, is the imaging test of choice for acute mesenteric ischaemia and ruptured aneurysm. Limitations are availability, cost, transfer of a sick patient away from the resuscitation area, contrast nephropathy concerns and radiation in the young and pregnant. CT must never delay surgery in a patient with clear indications for laparotomy, and an unstable patient should not go to the CT scanner.`
        },
        {
          title: "Diagnostic laparoscopy and other tests",
          content: `Diagnostic laparoscopy is both a diagnostic and a therapeutic tool. It is particularly valuable in young women with right iliac fossa pain, where it distinguishes appendicitis from gynaecological causes, and in selected patients in whom imaging is unavailable or inconclusive. Diagnostic peritoneal aspiration or lavage has largely been replaced by ultrasound and CT but retains a place where imaging is unavailable, for example to detect blood or enteric content in trauma or in a ventilated patient. An ECG is required in all older patients and anyone with epigastric pain.`
        }
      ]
    },
    {
      title: "Resuscitation and the First Hour",
      content: `The first hour determines outcome in many patients with an acute abdomen. Resuscitation runs in parallel with assessment and does not wait for a diagnosis. The structured ABCDE approach applies.

1. Airway and breathing: high-flow oxygen if hypoxic, aiming for saturations of 94–98% (88–92% in patients at risk of hypercapnia); protect the airway in obtunded or vomiting patients.
2. Circulation: two large-bore intravenous cannulae, blood samples (including group and crossmatch, lactate and cultures), and fluid resuscitation with a balanced crystalloid such as Ringer lactate (Hartmann solution) or 0.9% saline.
3. Disability: level of consciousness, glucose.
4. Exposure: full examination, temperature, prevention of hypothermia.`,
      subsections: [
        {
          title: "Fluids and haemodynamic targets",
          content: `For patients with sepsis-induced hypoperfusion or septic shock, the Surviving Sepsis Campaign 2021 guideline suggests at least 30 mL/kg of intravenous crystalloid within the first three hours, given as boluses of 250–500 mL with reassessment after each, and suggests balanced crystalloids in preference to 0.9% saline. Both are weak recommendations, and the 30 mL/kg figure is a starting point rather than a fixed prescription. Older patients, those with cardiac or renal failure and the malnourished need smaller boluses and closer review. Targets are a mean arterial pressure of 65 mmHg or more, urine output of at least 0.5 mL/kg/h, falling heart rate, improving capillary refill and mentation, and a falling lactate. If hypotension persists after adequate fluid, start noradrenaline (peripheral infusion through a large vein is acceptable for a short period while central access is secured) and involve the critical care team.

In haemorrhage (ruptured ectopic pregnancy, ruptured aneurysm, trauma) the priority is to stop the bleeding. Use blood and blood products early, avoid large volumes of crystalloid, give tranexamic acid in trauma within three hours of injury (1 g intravenously over ten minutes followed by 1 g over eight hours), and accept permissive hypotension in ruptured aneurysm and penetrating trauma until haemorrhage is controlled. Do not delay transfer to theatre to "stabilise" a patient who is bleeding; the operation is the resuscitation.`
        },
        {
          title: "Analgesia",
          content: `Early, adequate analgesia is humane and safe. Randomised trials and systematic reviews have shown that opioid analgesia does not reduce diagnostic accuracy or lead to harmful delay in the acute abdomen, and the old teaching that analgesia masks signs is obsolete. Titrate intravenous morphine in small increments (for example 1–2 mg every few minutes in adults, or about 0.1 mg/kg in total titrated to effect) with an antiemetic, and add intravenous paracetamol 1 g six-hourly in adults of normal weight (15 mg/kg in those under 50 kg). Avoid non-steroidal anti-inflammatory drugs in patients who are hypovolaemic, have acute kidney injury or possible peptic perforation or bleeding.`
        },
        {
          title: "Antibiotics and source control",
          content: `Give broad-spectrum intravenous antibiotics as soon as possible, and within one hour in patients with septic shock or a high likelihood of sepsis, after taking blood cultures if this causes no delay. Regimens should cover Enterobacterales and anaerobes, and in hospital-acquired infection Pseudomonas and enterococci. Choice depends on local resistance patterns and availability; commonly used regimens include:

| Setting | Example regimen (adult doses) |
|---|---|
| Community-acquired, mild to moderate | Ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV eight-hourly; or amoxicillin-clavulanate 1.2 g IV eight-hourly |
| Community-acquired, severe or septic shock | Piperacillin-tazobactam 4.5 g IV six- to eight-hourly; or a carbapenem where resistance is likely |
| Healthcare-associated or postoperative | Piperacillin-tazobactam or a carbapenem, guided by local antibiogram, with antifungal therapy considered in tertiary peritonitis |
| Suspected typhoid perforation | Ceftriaxone plus metronidazole; fluoroquinolone resistance in Salmonella Typhi is widespread, so ciprofloxacin alone is unreliable; extensively drug-resistant (ceftriaxone-resistant) strains have emerged in South Asia, so follow blood culture sensitivities |

Antibiotics are an adjunct, not a substitute, for source control. The WSES guidelines emphasise that early and adequate source control is the key determinant of outcome in intra-abdominal sepsis. After adequate source control, a short fixed course (about four days) was as effective as longer treatment in the STOP-IT trial; prolonged courses add resistance and Clostridioides difficile risk without benefit.`
        },
        {
          title: "Tubes, monitoring and preparation",
          content: `- **Nasogastric tube** on free drainage for persistent vomiting, obstruction, ileus and perforation; it decompresses the stomach, reduces aspiration risk and allows measurement of losses, which are replaced with crystalloid and potassium.
- **Urinary catheter** with hourly urine output measurement in all seriously ill patients.
- **Fluid balance chart, early warning score chart** and documented reassessment at defined intervals.
- **Correction of electrolytes**, particularly potassium, and of coagulopathy before surgery where time allows.
- **Venous thromboembolism prophylaxis** once bleeding risk is assessed.
- **Informed consent**, including the possibility of a stoma, of re-operation and of admission to intensive care, and early communication with relatives.
- **Early senior involvement**: the consultant surgeon and the anaesthetist should be informed of any patient who may need emergency laparotomy, and high-risk patients should have consultant surgeon and anaesthetist presence in theatre.`
        }
      ]
    },
    {
      title: "The Decision to Operate and Its Timing",
      content: `The central judgement in the acute abdomen is whether the patient needs an operation, and when. Delay in source control increases mortality, particularly in septic shock, but an unnecessary laparotomy also carries morbidity. Decision-making rests on clinical findings supported by investigations, and it should be made and documented by a senior surgeon.`,
      subsections: [
        {
          title: "An integrated bedside algorithm",
          content: `The following sequence unites the preceding sections and is a useful framework for the viva and the night on call:

1. Assess physiology first (ABCDE, early warning score, lactate). If the patient is shocked, start resuscitation at once and call the senior surgeon and anaesthetist.
2. Ask whether the patient is bleeding. Haemorrhagic shock with a likely abdominal source (positive pregnancy test, pulsatile mass, trauma, free fluid on FAST) goes straight to theatre with blood; imaging must not intervene.
3. Ask whether there is generalised peritonitis or strangulation. If yes, give antibiotics within the hour, continue resuscitation and book theatre as an urgent case; imaging is optional and must not delay source control.
4. Exclude the mimics in every patient: pregnancy test, capillary glucose and ketones, ECG where relevant, chest examination and radiograph, and sickle cell status.
5. In the stable patient with localised signs or an unclear picture, use targeted imaging (erect chest film, ultrasound, CT where available) to reach a diagnosis and plan definitive treatment.
6. If the diagnosis is still uncertain and the patient is stable, admit for active observation with analgesia, a named reviewer and explicit triggers for operation or diagnostic laparoscopy.
7. Document the decision, the urgency category, the risk assessment and the conversation with the patient and family.`
        },
        {
          title: "Indications for urgent laparotomy",
          content: `- Generalised peritonitis (diffuse tenderness, guarding or rigidity) with a clinical picture of perforation or ischaemia.
- Pneumoperitoneum with peritonitis, other than in the immediate postoperative period or selected contained perforations.
- Haemoperitoneum with haemodynamic instability (ruptured ectopic, solid organ injury, ruptured aneurysm, which goes directly to theatre or endovascular suite).
- Intestinal obstruction with signs of strangulation: continuous pain, fever, tachycardia, localised tenderness or peritonism, rising lactate, leucocytosis or CT signs of ischaemia.
- Closed loop obstruction and complete large bowel obstruction with a competent ileocaecal valve and a caecum at risk.
- Obstructed or strangulated external hernia.
- Acute mesenteric ischaemia with suspected bowel infarction.
- Failure of non-operative management (for example, adhesive obstruction that does not resolve) or clinical deterioration during observation.`
        },
        {
          title: "Timing by urgency",
          content: `Classification of emergency surgery by urgency (as in the NCEPOD categories) helps theatre prioritisation:

| Category | Description | Acute abdomen examples |
|---|---|---|
| Immediate | Life-, limb- or organ-saving intervention, resuscitation simultaneous with surgery, usually within minutes | Ruptured aneurysm, ruptured ectopic with shock, exsanguinating trauma |
| Urgent | Acute onset or deterioration of a condition threatening life, usually within hours | Perforated viscus, strangulated obstruction, mesenteric ischaemia, septic shock from an abdominal source |
| Expedited | Stable patient needing early intervention, usually within days | Appendicitis without sepsis in many centres, acute cholecystitis for index admission surgery, obstruction under observation |
| Elective | Planned surgery | Interval appendicectomy, hernia repair after reduction |

For patients with septic shock from an abdominal source, source control should be achieved as rapidly as possible, with resuscitation continuing in theatre. The Surviving Sepsis Campaign gives no fixed hour; many surgical guidelines and audits aim for well within 6–12 hours of diagnosis, and sooner in septic shock. Excessive "optimisation" in the ward while the source continues to contaminate the peritoneum is a classic error.`
        },
        {
          title: "Scores and risk prediction",
          content: `- **Alvarado score (MANTRELS):** migration of pain (1), anorexia (1), nausea or vomiting (1), right iliac fossa tenderness (2), rebound tenderness (1), elevated temperature of 37.3 °C or above (1), leucocytosis (2), shift to the left (1); a maximum of ten. A low score (below four or five) makes appendicitis unlikely, whereas higher scores increase probability but are not specific enough to replace clinical judgement or imaging. The Appendicitis Inflammatory Response (AIR) and Adult Appendicitis Score perform at least as well and incorporate C-reactive protein.
- **Boey score for perforated peptic ulcer:** one point each for major medical illness, preoperative shock (systolic pressure below 90 mmHg) and duration of perforation greater than 24 hours; mortality rises with each point.
- **Mortality prediction for emergency laparotomy:** P-POSSUM and the NELA risk calculator estimate risk and support decisions about consultant presence, critical care admission and discussions about the ceilings of care. They are calibrated on high-income populations and should be interpreted cautiously elsewhere.
- **Frailty assessment** (for example the Clinical Frailty Scale) in older patients predicts outcome independently of age.`
        },
        {
          title: "Active observation",
          content: `Where the diagnosis is uncertain and the patient is physiologically stable, active observation is safe and reduces negative laparotomy and appendicectomy rates. It is not passive waiting. It requires admission under the surgical team, regular vital signs, nil by mouth or clear fluids as appropriate, intravenous fluids, analgesia, a named clinician who re-examines every few hours, repeat blood tests and imaging as indicated, and a clear plan stating what change would prompt operation. Antibiotics should not be started blindly in an undiagnosed abdomen under observation, because they can mask progression and partially treat an abscess.`
        }
      ]
    },
    {
      title: "Specific Emergencies Every Surgeon Must Manage",
      content: `Each of the following conditions is covered in detail elsewhere, but the core diagnostic and management principles are summarised here because they come up repeatedly in the assessment of the acute abdomen and in examinations.`,
      subsections: [
        {
          title: "Perforated peptic ulcer",
          content: `Typically, a patient with a history of dyspepsia or analgesic use develops sudden severe epigastric pain that becomes generalised, with board-like rigidity, shallow breathing and early shock. Free gas is seen on erect chest radiograph in most, but not all, cases. Management is resuscitation, nasogastric decompression, intravenous proton pump inhibitor and antibiotics, followed by laparotomy or laparoscopy with peritoneal lavage and closure of the perforation, usually with an omental patch (the Graham or Cellan-Jones technique). Gastric ulcers should be biopsied or excised because of the risk of malignancy. Postoperatively, test for and eradicate Helicobacter pylori and stop non-steroidal drugs. Non-operative management (the Taylor method) is reserved for selected stable patients with a sealed perforation confirmed by water-soluble contrast study, under close observation, and it is not appropriate for most late presentations seen in Nigeria.`
        },
        {
          title: "Typhoid ileal perforation",
          content: `Typhoid perforation usually occurs in the second or third week of enteric fever, through necrosis of hypertrophied Peyer patches on the antimesenteric border of the terminal ileum, most often within about 60 cm of the ileocaecal valve. The patient has had a prolonged febrile illness, often treated as malaria and typhoid, then develops worsening abdominal pain, distension and peritonitis; the toxic state of typhoid may blunt the signs. After resuscitation, laparotomy is performed. Options include debridement of the edges and primary two-layer or single-layer closure for a single perforation in a reasonably healthy bowel, segmental resection with anastomosis for multiple perforations close together, and ileostomy (loop or end) in the patient with gross contamination, late presentation, multiple perforations or severe physiological derangement. Thorough lavage and inspection of the whole bowel for further perforations is essential. Surgical site infection, wound dehiscence, enterocutaneous fistula and re-perforation are common; mortality in published African series remains high. Prevention through safe water, sanitation and typhoid conjugate vaccination is the long-term answer.`
        },
        {
          title: "Intestinal obstruction",
          content: `The four cardinal features are colicky abdominal pain, vomiting, distension and absolute constipation; their prominence depends on the level. High small bowel obstruction produces early profuse vomiting and little distension; low small bowel and colonic obstruction produce marked distension with later, possibly faeculent, vomiting. The key questions are the level, the cause and whether there is strangulation.

| Feature | Simple obstruction | Strangulation |
|---|---|---|
| Pain | Colicky with pain-free intervals | Continuous, severe, localised |
| Pulse and temperature | Normal or mildly raised | Tachycardia, fever |
| Tenderness | Mild, diffuse | Localised tenderness, guarding, peritonism |
| Laboratory | Normal or haemoconcentration | Leucocytosis, metabolic acidosis, raised lactate |
| CT | Transition point, dilated loops | Reduced wall enhancement, mesenteric oedema, free fluid, closed loop, whirl sign, pneumatosis |

Adhesive small bowel obstruction without strangulation can be managed non-operatively with "drip and suck" (intravenous fluids and nasogastric decompression); the Bologna guidelines recommend a water-soluble contrast challenge, with contrast reaching the colon within about 24 hours predicting resolution, and surgery if obstruction has not resolved after about 72 hours of non-operative management or if strangulation or peritonitis develops at any time. An obstructed hernia, a "virgin abdomen" without a hernia or previous surgery, and any sign of strangulation are indications for operation. Uncomplicated sigmoid volvulus may be decompressed with a rigid or flexible sigmoidoscope and flatus tube, followed by elective sigmoid colectomy during the same admission because recurrence is common; gangrenous or perforated sigmoid volvulus requires resection, usually as a Hartmann procedure.`
        },
        {
          title: "Acute mesenteric ischaemia",
          content: `Causes are arterial embolus (often from atrial fibrillation, usually lodging in the superior mesenteric artery distal to the middle colic origin), arterial thrombosis on atherosclerosis, mesenteric venous thrombosis (in hypercoagulable states) and non-occlusive ischaemia (low-flow states, vasopressors). The classic clue is severe pain out of proportion to physical signs in an older patient with cardiovascular disease. Lactate and white count rise, but normal values do not exclude early ischaemia. CT angiography is the investigation of choice. Management, as set out in the European Society for Vascular Surgery guideline, comprises resuscitation, systemic heparin, urgent revascularisation (embolectomy, endovascular thrombectomy or stenting, or bypass), resection of non-viable bowel and a planned second-look laparotomy at 24–48 hours. Venous thrombosis is treated primarily with anticoagulation, with surgery for infarction. Mortality remains high and is closely related to delay in diagnosis.`
        },
        {
          title: "Haemorrhagic emergencies",
          content: `- **Ruptured ectopic pregnancy:** a woman of reproductive age with abdominal pain, amenorrhoea or vaginal bleeding, shock and peritonism; positive pregnancy test and free fluid on ultrasound. The treatment is immediate laparotomy (or laparoscopy if expertise and stability allow) with salpingectomy, alongside blood transfusion; anti-D is given to rhesus-negative women.
- **Ruptured abdominal aortic aneurysm:** an older man with sudden abdominal or back pain, collapse and a pulsatile mass, sometimes misdiagnosed as renal colic. Permissive hypotension, immediate vascular surgical involvement and endovascular or open repair; CT angiography only if the patient is stable enough.
- **Splenic and hepatic rupture:** usually traumatic; spontaneous splenic rupture occurs in malaria and infectious mononucleosis, and hepatic adenoma or hepatocellular carcinoma may bleed spontaneously. Stable patients may be managed non-operatively where monitoring and theatre are immediately available; unstable patients need operation.`
        },
        {
          title: "Inflammatory emergencies in brief",
          content: `Acute appendicitis is the commonest surgical cause and is managed by appendicectomy, open or laparoscopic; antibiotic-first treatment of selected uncomplicated cases is supported by trials but carries a recurrence rate and requires reliable follow-up, which limits its use in many settings. Acute cholecystitis is treated with antibiotics and early laparoscopic cholecystectomy within the index admission where possible; cholangitis (Charcot triad of fever, jaundice and right upper quadrant pain) requires antibiotics and urgent biliary drainage. Acute pancreatitis is diagnosed by two of three criteria (typical pain, lipase or amylase above three times normal, characteristic imaging) and graded by the revised Atlanta classification as mild, moderately severe or severe; it is managed medically, and early laparotomy is harmful unless there is another surgical diagnosis or abdominal compartment syndrome. Diverticulitis is less common in African populations than in Western ones but is increasingly reported.`
        }
      ]
    },
    {
      title: "Conduct of the Emergency Laparotomy",
      content: `An emergency laparotomy is a high-risk operation on a physiologically unstable patient. It should be performed or directly supervised by a senior surgeon, with a senior anaesthetist, and with critical care planned in advance for high-risk patients. The WHO Surgical Safety Checklist applies in emergencies as it does in elective surgery.`,
      subsections: [
        {
          title: "Preparation in theatre",
          content: `- Confirm consent, blood availability, antibiotic administration (redose if the operation is long or blood loss is large), and venous thromboembolism precautions.
- Rapid sequence induction is used because of the risk of aspiration; the nasogastric tube is aspirated before induction.
- Warm the patient (warmed fluids, forced-air warming, warm theatre) because hypothermia worsens coagulopathy and infection.
- Position supine, or in Lloyd-Davies position if access to the rectum or a colorectal procedure may be needed.
- Skin preparation from nipples to mid-thigh, allowing extension of the incision and stoma siting. Mark potential stoma sites before surgery where possible.`
        },
        {
          title: "Incision, exploration and source control",
          content: `A midline incision gives rapid access to every quadrant and can be extended in either direction; it is the standard for the undiagnosed abdomen and for peritonitis. Targeted incisions (gridiron or Lanz for appendicitis, groin incisions for hernias) are appropriate when the diagnosis is certain.

1. On entering, note and sample the peritoneal fluid for culture, and note its character (bile, faeculent, purulent, blood, chyle).
2. In haemorrhage, pack all four quadrants, allow the anaesthetist to catch up, and then remove packs sequentially to identify and control the source.
3. Perform a systematic exploration: stomach and duodenum, liver and gallbladder, spleen, pancreas through the lesser sac when indicated, the whole small bowel from duodenojejunal flexure to ileocaecal valve, appendix, colon and rectum, pelvic organs, hernial orifices from within, and retroperitoneum.
4. Achieve source control: close, exclude or resect the source of contamination.
5. Assess bowel viability: colour, peristalsis, mesenteric pulsation and bleeding from the cut edge; warm packs and time help in doubtful segments, and a second look is planned if viability remains uncertain.
6. Decide on anastomosis or stoma, considering contamination, physiology, nutrition, steroid use and the site.
7. Perform thorough peritoneal lavage with warm saline until the effluent is clear.
8. Consider drains selectively; they do not prevent collections in generalised peritonitis and should not replace adequate source control.`
        },
        {
          title: "Anastomosis or stoma",
          content: `Primary anastomosis is reasonable in a stable patient with limited contamination, viable well-perfused bowel and adequate nutrition. A stoma is safer when there is faecal peritonitis, haemodynamic instability or vasopressor requirement, severe malnutrition (low albumin is a marker), immunosuppression or doubtful bowel viability. Common choices include the Hartmann procedure for perforated or gangrenous sigmoid colon, end or loop ileostomy for multiple typhoid perforations or late presentation, and resection with deferred anastomosis in damage control. Stomas in African patients carry practical burdens (cost and availability of appliances, skin complications, social stigma), so careful siting, counselling and planning for reversal are part of the operation.`
        },
        {
          title: "Damage control surgery",
          content: `Damage control surgery recognises that a patient in physiological extremis will die from the "lethal triad" of hypothermia, acidosis and coagulopathy before they die from incomplete anatomy. Commonly quoted triggers include pH below about 7.2, core temperature below about 35 °C, clinical coagulopathy, massive transfusion requirement, rising lactate, prolonged operating time and the need for vasopressors. It proceeds in stages:

1. Abbreviated laparotomy: control haemorrhage (packing, ligation, shunting) and contamination (stapled or tied-off bowel ends without anastomosis), and leave the abdomen open with a temporary closure.
2. Resuscitation in intensive care: rewarming, correction of acidosis and coagulopathy with blood products, ventilation and organ support.
3. Planned re-look and definitive surgery, usually at 24–48 hours, with anastomosis or stoma formation and, when possible, fascial closure.

Damage control principles, first developed for trauma, are now applied to severe intra-abdominal sepsis and mesenteric ischaemia.`
        },
        {
          title: "Abdominal closure and the open abdomen",
          content: `The fascia of a midline laparotomy is best closed with a continuous slowly absorbable monofilament suture using the small bites technique (bites about 5 mm from the edge and 5 mm apart) and a suture-to-wound length ratio of at least four to one, which reduces incisional hernia. In heavily contaminated wounds the skin may be left open for delayed primary closure. The abdomen is left open when fascia cannot be closed without tension, in damage control, when abdominal compartment syndrome is threatened or for planned re-look. Temporary abdominal closure uses negative pressure systems where available, or improvised alternatives such as the Bogota bag (a sterile intravenous fluid bag sutured to the skin or fascia) and vacuum packs made from sterile drapes, gauze and suction drains, which are widely used in resource-limited settings. Early fascial closure, within about a week, reduces the risk of enteroatmospheric fistula and frozen abdomen.`
        }
      ]
    },
    {
      title: "Postoperative Care and Complications",
      content: `Outcome after emergency abdominal surgery depends as much on postoperative care as on the operation. High-risk patients should be admitted to a high dependency or intensive care unit; where beds are scarce, a high-dependency area on the surgical ward with frequent observations, fluid balance and early warning scores is the minimum standard.`,
      subsections: [
        {
          title: "Routine postoperative care",
          content: `- Monitoring of vital signs, urine output and an early warning score, with clear escalation thresholds.
- Goal-directed fluid therapy avoiding both under-resuscitation and fluid overload, which causes bowel oedema, anastomotic problems and respiratory compromise.
- Multimodal analgesia (paracetamol, opioids, regional techniques such as epidural or wound catheters where available).
- Early mobilisation, chest physiotherapy and venous thromboembolism prophylaxis.
- Early enteral nutrition when the gut allows; nutritional support is essential for malnourished patients and those with stomas or fistulas.
- Review of culture results and de-escalation or stopping of antibiotics after a short course following adequate source control.
- Stoma care and education.`
        },
        {
          title: "Major complications",
          content: `| Complication | Typical timing | Clues | Management |
|---|---|---|---|
| Surgical site infection | Days 3–7 | Erythema, discharge, fever | Open the wound, drain, dress; antibiotics only if cellulitis or systemic features |
| Intra-abdominal abscess | Days 5–10 | Swinging fever, ileus, rising white count or CRP | Ultrasound or CT; percutaneous drainage if accessible, otherwise relaparotomy |
| Anastomotic leak | Days 3–10 | Tachycardia, peritonitis, sepsis, feculent drain output | Resuscitation, antibiotics, usually relaparotomy with exteriorisation |
| Burst abdomen (fascial dehiscence) | Days 5–10 | Serosanguineous ("pink") discharge followed by evisceration | Cover with moist sterile packs, reassure, return to theatre for closure |
| Enterocutaneous fistula | After the first week | Enteric content from the wound or drain | Sepsis control, nutrition, skin protection, define anatomy; surgery delayed for months |
| Prolonged ileus | First week | Distension, vomiting, no flatus | Exclude obstruction and sepsis, correct electrolytes, decompress |
| Abdominal compartment syndrome | First 24–72 hours | Tense abdomen, rising airway pressure, oliguria | Measure bladder pressure, medical measures, decompressive laparotomy |
| Respiratory complications and VTE | Any time | Hypoxia, tachypnoea | Physiotherapy, imaging, treatment |

The management of sepsis from a failed source follows a simple rule: a patient who is not improving by the third or fourth postoperative day, or who deteriorates, has an intra-abdominal problem until proven otherwise and should be imaged or re-explored rather than given another antibiotic.`
        },
        {
          title: "Intra-abdominal hypertension and compartment syndrome",
          content: `The World Society of the Abdominal Compartment Syndrome defines intra-abdominal hypertension as a sustained intra-abdominal pressure of 12 mmHg or more, and abdominal compartment syndrome as a sustained pressure above 20 mmHg associated with new organ dysfunction. Pressure is measured through the urinary catheter with the patient supine, the transducer zeroed at the mid-axillary line, after instillation of no more than 25 mL of sterile saline, at end-expiration. Risk factors include massive fluid resuscitation, damage control surgery, tight fascial closure, severe pancreatitis and ileus. Management includes nasogastric and rectal decompression, sedation and analgesia, avoidance of fluid overload, drainage of ascites and, when organ dysfunction persists, decompressive laparotomy with open abdomen.`
        }
      ]
    },
    {
      title: "Special Groups",
      content: `The classical picture of the acute abdomen is described in young, otherwise healthy adults. Children, older adults, pregnant women and the immunocompromised present differently and are the groups in which diagnosis is most often delayed.`,
      subsections: [
        {
          title: "Children",
          content: `The causes vary with age. Neonates present with malrotation and midgut volvulus, necrotising enterocolitis, intestinal atresias and Hirschsprung enterocolitis; infants with intussusception and incarcerated inguinal hernia; older children with appendicitis, mesenteric adenitis, constipation, pneumonia, urinary infection, Henoch–Schönlein purpura and, in Nigeria, typhoid perforation and abdominal complications of sickle cell disease. Young children cannot describe pain, localise poorly and perforate early because the appendix wall is thin and the omentum underdeveloped, so perforation rates in under-fives are high. Examination is best done with the child on the parent's lap, distracting the child, and watching the face during palpation. Fluid resuscitation uses boluses of 10–20 mL/kg of balanced crystalloid with reassessment after each, and maintenance fluids are calculated by weight (Holliday–Segar). Give smaller boluses with closer review to children with severe acute malnutrition or anaemia, in whom rapid large boluses can precipitate heart failure. Bilious vomiting in a neonate demands an urgent upper gastrointestinal contrast study or laparotomy for malrotation. Intussusception presents with paroxysmal crying, drawing up of the legs, vomiting, a sausage-shaped mass and redcurrant jelly stool; ultrasound confirms the target sign, and air or hydrostatic reduction is first-line where available, with laparotomy for failed reduction, peritonitis or shock.`
        },
        {
          title: "Older adults",
          content: `Older patients present later, with less pain, less fever, less leucocytosis and less guarding, and are more likely to be confused. They have a higher incidence of serious causes (mesenteric ischaemia, ruptured aneurysm, perforated diverticular disease and cancer, volvulus, biliary sepsis) and of medical mimics such as myocardial infarction. Comorbidity, polypharmacy (anticoagulants, beta blockers that blunt tachycardia, steroids) and frailty increase operative risk. Mortality after emergency laparotomy increases steeply with age and frailty. Management should include early senior input, low threshold for CT, risk assessment, involvement of geriatric or medical colleagues where available, and honest discussion with the patient and family about goals of care, including when an operation is unlikely to help.`
        },
        {
          title: "Pregnancy",
          content: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, followed by biliary disease and adnexal torsion. The enlarging uterus displaces the appendix upwards and laterally in later pregnancy, so pain and tenderness may be in the right flank or right upper quadrant; physiological leucocytosis and the lax abdominal wall reduce the value of laboratory tests and signs. Obstetric causes must be considered (ectopic pregnancy, miscarriage, placental abruption, uterine rupture, HELLP syndrome and pre-eclampsia, chorioamnionitis, red degeneration of fibroids). Ultrasound is first-line; MRI without gadolinium is the preferred second-line test; CT is used when necessary, as the radiation dose of a single abdominal CT is below the threshold associated with fetal harm and the risk of a missed perforation is far greater. Fetal loss is closely associated with perforation, so delay is more dangerous than surgery. Laparoscopy is considered safe in any trimester by SAGES guidance, with open entry or adjusted port placement and low insufflation pressures. Manage with left lateral tilt after mid-pregnancy, obstetric and fetal monitoring, thromboprophylaxis and anti-D where indicated.`
        },
        {
          title: "Immunocompromised patients",
          content: `People living with HIV, transplant recipients, patients on corticosteroids or chemotherapy and those with poorly controlled diabetes may have minimal signs despite severe disease. Additional causes include cytomegalovirus colitis with perforation, abdominal tuberculosis (which may present with obstruction, perforation or ascites and is common in Nigeria), lymphoma, Kaposi sarcoma and neutropenic enterocolitis. A low threshold for imaging, early surgical review and careful attention to wound healing and stoma decisions are required. Patients on long-term steroids need perioperative steroid cover.`
        }
      ]
    },
    {
      title: "Practice in Resource-Limited Settings and Prognosis",
      content: `Most surgeons in West Africa work with intermittent access to CT, limited intensive care beds, shortages of blood and patients who pay out of pocket. Good outcomes are still possible if care is organised around reliable clinical assessment, prompt resuscitation, timely surgery and attentive postoperative observation. The Lancet Commission on Global Surgery identified emergency laparotomy as one of the "Bellwether" procedures (with caesarean section and open fracture treatment) whose availability indicates a functioning surgical system.`,
      subsections: [
        {
          title: "Adapting the approach",
          content: `- **Rely on clinical skill:** a careful history, examination, serial review, erect chest radiograph and ultrasound will establish the need for operation in most patients without CT.
- **Use point-of-care tests:** pregnancy test, glucose, haemoglobin, urinalysis and, where available, lactate meters.
- **Start antibiotics, fluids and analgesia early,** including at the referring facility; a referral note with timing of drugs and fluids saves time.
- **Plan blood:** liaise early with the blood bank and family donors; use tranexamic acid in trauma and consider cell salvage of uncontaminated haemoperitoneum (for example ruptured ectopic) where equipment and protocols exist.
- **Adapt techniques:** Bogota bag and improvised vacuum dressings for temporary abdominal closure; stomas rather than risky anastomoses in late, malnourished patients; delayed primary skin closure in contaminated wounds.
- **Improve the postoperative ward:** early warning charts, fluid balance, nursing ratios, and a culture of escalation when observations deteriorate are as important as the operation.
- **Audit outcomes:** local audit of time to theatre, mortality and complications, as promoted by national emergency laparotomy audits and the GlobalSurg collaborative, identifies avoidable delays.`
        },
        {
          title: "Delays and how to reduce them",
          content: `The "three delays" framework, borrowed from maternal health, describes delay in seeking care (cost, belief, distance, self-medication), delay in reaching care (transport, referral between facilities) and delay in receiving care once in hospital (diagnosis, payment before treatment, theatre availability, blood). Surgeons influence all three: through community education about early presentation with abdominal pain and typhoid prevention, through referral networks and outreach to primary and secondary facilities, and, most directly, by ensuring that no patient with peritonitis waits in the emergency room because of administrative or financial barriers. Emergency treatment before payment policies, where they exist, should be used actively.`
        },
        {
          title: "Prognosis",
          content: `Prognosis depends on the underlying cause, the patient's physiological reserve and the delay to source control. Uncomplicated appendicitis and simple obstruction carry low mortality, whereas generalised faecal peritonitis, typhoid perforation with late presentation, acute mesenteric infarction and ruptured aneurysm carry high mortality. Recognised predictors of death after emergency laparotomy include advanced age, frailty, septic shock, delay to surgery, high American Society of Anesthesiologists grade, malnutrition and the need for reoperation. Survivors may face prolonged recovery, stomas, incisional hernias and adhesive obstruction, so discharge planning should include follow-up for stoma reversal, wound care and nutrition.`
        }
      ]
    }
  ],
  keyPoints: [
    "The acute abdomen is a syndrome, not a diagnosis; the first questions are how sick the patient is and whether an operation is needed, not the exact cause.",
    "Visceral pain is midline and poorly localised according to embryological origin; somatic pain is localised and indicates parietal peritoneal involvement.",
    "Five mechanisms explain almost every acute abdomen: inflammation, perforation, obstruction, ischaemia and haemorrhage.",
    "Every woman of reproductive age with abdominal pain needs a pregnancy test, and every patient needs a capillary glucose.",
    "Examine the hernial orifices, external genitalia and rectum in every patient with an acute abdomen.",
    "Early opioid analgesia does not mask the diagnosis and should never be withheld.",
    "Absence of free gas on an erect chest radiograph does not exclude perforation.",
    "Pain out of proportion to physical signs in an older patient with atrial fibrillation is acute mesenteric ischaemia until proven otherwise; CT angiography is the test of choice.",
    "Septic patients need fluids, antibiotics within the first hour and rapid source control; antibiotics never replace source control.",
    "Continuous pain, fever, tachycardia, localised tenderness and acidosis in obstruction indicate strangulation and the need for urgent operation.",
    "Damage control surgery interrupts the lethal triad of hypothermia, acidosis and coagulopathy by staging the operation.",
    "Children, older adults, pregnant women and the immunocompromised present atypically and are the groups most often diagnosed late.",
    "In Nigeria, obstructed hernias, sigmoid volvulus, typhoid perforation and late presentation shape the pattern and outcome of the acute abdomen."
  ],
  examTips: [
    "Structure every long case or viva on the acute abdomen as resuscitation, assessment, investigations, decision to operate and definitive management; examiners penalise candidates who jump to the CT scan before resuscitating.",
    "When asked to list causes, organise them by mechanism or by site, and always mention medical mimics (diabetic ketoacidosis, sickle cell crisis, myocardial infarction, pneumonia).",
    "Be ready to explain the anatomical basis of migratory appendicular pain and of referred shoulder tip pain; these are favourite Part I questions.",
    "Know the clinical and radiological features that distinguish simple from strangulated obstruction, and the indications for surgery in adhesive obstruction.",
    "For typhoid perforation, be able to describe the pathology, the operative options and the reasons a stoma may be chosen; this is a common Nigerian examination topic.",
    "In damage control questions, name the lethal triad, the three stages and the triggers, and describe at least one method of temporary abdominal closure usable in a resource-limited hospital.",
    "State the Sepsis-3 definitions accurately and the bladder pressure thresholds for intra-abdominal hypertension and abdominal compartment syndrome."
  ],
  clinicalPearls: [
    "Ask the patient to cough before you touch the abdomen: pain localised to one point on coughing is a reliable and humane sign of peritonism.",
    "A patient who lies still has peritonitis; a patient who writhes has colic.",
    "Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise, and it is a surgical emergency.",
    "An obstructed femoral hernia in an obese elderly woman is easily missed; feel below and lateral to the pubic tubercle in every case of small bowel obstruction.",
    "The toxic, apathetic patient with typhoid may have few abdominal signs despite perforation; a distending, silent abdomen after two weeks of fever is perforation until proven otherwise.",
    "A normal lactate does not exclude early mesenteric ischaemia; if clinical suspicion is high, obtain CT angiography or operate.",
    "Tachycardia that does not settle after resuscitation and adequate analgesia is a sign of ongoing intra-abdominal pathology, not anxiety.",
    "Beta blockers mask tachycardia and steroids mask peritonism; read the drug chart before trusting the signs."
  ],
  commonMistakes: [
    "Withholding analgesia to preserve signs, which is unkind and does not improve diagnosis.",
    "Failing to perform a pregnancy test in a woman of reproductive age, leading to missed ectopic pregnancy.",
    "Taking an unstable patient with peritonitis or haemorrhage to the CT scanner instead of to theatre.",
    "Delaying source control in septic shock while prolonged ward \"optimisation\" continues.",
    "Starting antibiotics in an undiagnosed patient under observation, masking progression of appendicitis or an abscess.",
    "Missing a medical mimic, especially diabetic ketoacidosis, sickle cell crisis or myocardial infarction, and performing an unnecessary laparotomy.",
    "Omitting examination of the hernial orifices, genitalia and rectum.",
    "Performing a primary anastomosis in a shocked, malnourished patient with faecal peritonitis instead of a stoma.",
    "Continuing to change antibiotics in a patient who is not improving after surgery instead of looking for a collection or leak."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Ann Surg. 1987;205(1):22–26.",
    "Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.",
    "Silen W. Cope's Early Diagnosis of the Acute Abdomen. 22nd ed. New York: Oxford University Press; 2010.",
    "Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines for management of intra-abdominal infections. World J Emerg Surg. 2017;12:29.",
    "Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.",
    "Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.",
    "Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15:27.",
    "Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.",
    "Björck M, Koelemay M, Acosta S, et al. Management of the diseases of mesenteric arteries and veins: clinical practice guidelines of the European Society of Vascular Surgery (ESVS). Eur J Vasc Endovasc Surg. 2017;53(4):460–510.",
    "Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.",
    "Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.",
    "Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection (STOP-IT). N Engl J Med. 2015;372(21):1996–2005.",
    "Lameris W, van Randen A, van Es HW, et al. Imaging strategies for detection of urgent conditions in patients with acute abdominal pain: diagnostic accuracy study. BMJ. 2009;338:b2431.",
    "GlobalSurg Collaborative. Mortality of emergency abdominal surgery in high-, middle- and low-income countries. Br J Surg. 2016;103(8):971–988.",
    "Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.",
    "Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557–564.",
    "Saunders DI, Murray D, Pichel AC, et al. Variations in mortality after emergency laparotomy: the first report of the UK Emergency Laparotomy Network. Br J Anaesth. 2012;109(3):368–375."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 19-year-old student presents with 18 hours of abdominal pain that began around the umbilicus and is now constant in the right iliac fossa, with anorexia and one episode of vomiting. Which mechanism best explains the change in the site of his pain?",
      options: [
        "Spread of pus along the right paracolic gutter to the iliac fossa",
        "Progression from visceral pain to somatic pain as inflammation reaches the parietal peritoneum",
        "Referred pain from irritation of the right ureter by the inflamed appendix",
        "Colic from obstruction of the appendix lumen spreading to the caecum",
        "Irritation of the right phrenic nerve by inflammatory exudate"
      ],
      correctAnswer: 1,
      explanation: "The appendix is a midgut structure, so distension of the inflamed organ produces poorly localised visceral pain referred to the periumbilical region. When inflammation reaches the parietal peritoneum, innervated by segmental somatic nerves, the pain becomes sharp and localised to the right iliac fossa. Spread of pus along the gutter explains right iliac fossa pain from a perforated duodenal ulcer, not this sequence. Ureteric irritation may cause urinary symptoms but does not explain migration. Phrenic irritation produces shoulder tip pain."
    },
    {
      id: "q2",
      question: "A 45-year-old trader with a long history of using diclofenac for back pain presents six hours after sudden severe epigastric pain that is now generalised. He has board-like rigidity, pulse 118/min and blood pressure 100/60 mmHg. An erect chest radiograph shows no free gas under the diaphragm. What is the most appropriate next step?",
      options: [
        "Discharge with a proton pump inhibitor because perforation has been excluded",
        "Admit for 24 hours of observation and repeat the chest radiograph the next day",
        "Arrange an urgent upper gastrointestinal endoscopy to look for an ulcer",
        "Resuscitate and proceed to laparotomy, or CT if diagnosis remains genuinely uncertain and he stabilises",
        "Start oral antacids and review the serum amylase result before any decision"
      ],
      correctAnswer: 3,
      explanation: "The history and signs are classic for perforated peptic ulcer with generalised peritonitis. Free gas is absent on plain film in a substantial minority of perforations, so a normal film does not exclude it. The patient needs resuscitation, antibiotics and urgent laparotomy; CT is reasonable only if the diagnosis is truly uncertain and he is stable. Discharge and prolonged observation risk death from progressing peritonitis. Endoscopy insufflates air and may worsen contamination. Amylase can be mildly raised in perforation and should not delay surgery."
    },
    {
      id: "q3",
      question: "A 72-year-old woman with atrial fibrillation, not anticoagulated, presents with four hours of severe periumbilical pain. She is writhing and asking for repeated analgesia, yet her abdomen is soft with only mild tenderness. Lactate is 2.1 mmol/L. Which investigation is most appropriate next?",
      options: [
        "CT angiography of the abdomen",
        "Plain supine abdominal radiograph",
        "Abdominal ultrasound scan",
        "Repeat lactate in six hours before further imaging",
        "Upper gastrointestinal endoscopy"
      ],
      correctAnswer: 0,
      explanation: "Severe pain out of proportion to signs in an older patient with atrial fibrillation strongly suggests acute mesenteric ischaemia from superior mesenteric artery embolism. CT angiography is the investigation of choice because it shows the occlusion and bowel changes and guides revascularisation. Plain films are usually normal early and only show late signs. Ultrasound is limited by bowel gas and cannot reliably assess mesenteric vessels in this setting. A near-normal lactate does not exclude early ischaemia, and waiting six hours allows infarction to progress."
    },
    {
      id: "q4",
      question: "A 24-year-old woman presents with sudden lower abdominal pain, dizziness and shoulder tip pain. Pulse is 128/min, blood pressure 80/50 mmHg, and the abdomen is distended and tender. Her last menstrual period was seven weeks ago. Which is the most appropriate immediate management?",
      options: [
        "Contrast-enhanced CT of the abdomen and pelvis to define the bleeding source",
        "Serial serum beta hCG measurements 48 hours apart",
        "Intramuscular methotrexate and observation",
        "Transfer to the ward for crystalloid resuscitation until blood pressure normalises",
        "Urgent resuscitation with blood and immediate laparotomy for suspected ruptured ectopic pregnancy"
      ],
      correctAnswer: 4,
      explanation: "Amenorrhoea, lower abdominal pain, shoulder tip pain (diaphragmatic irritation by blood) and shock indicate ruptured ectopic pregnancy with haemoperitoneum. A urine pregnancy test and bedside ultrasound can be done during resuscitation, but the treatment is immediate surgery with blood transfusion; the operation is the resuscitation. CT would take an unstable patient away from theatre. Serial hCG and methotrexate are for stable, unruptured ectopics. Waiting for crystalloid to normalise blood pressure delays haemorrhage control and dilutes clotting factors."
    },
    {
      id: "q5",
      question: "A 14-year-old boy from a rural community had two weeks of fever treated as malaria and typhoid. Over the past two days he has developed worsening abdominal pain and distension. He is apathetic, febrile and has a tender, silent abdomen. Which site is the most likely location of the underlying lesion?",
      options: [
        "First part of the duodenum, anterior wall",
        "Sigmoid colon at the apex of a volvulus",
        "Antimesenteric border of the terminal ileum",
        "Mesenteric border of the proximal jejunum",
        "Tip of a retrocaecal appendix"
      ],
      correctAnswer: 2,
      explanation: "Prolonged fever followed by peritonitis in an apathetic child in an endemic area is typical of typhoid ileal perforation. Perforation results from necrosis of hypertrophied Peyer patches, which lie on the antimesenteric border of the terminal ileum, usually within about 60 cm of the ileocaecal valve. Duodenal perforation follows peptic ulceration and usually presents suddenly without a prodromal fever. Sigmoid volvulus affects older adults with obstruction. Jejunal lesions and appendicitis do not fit the two-week febrile prodrome."
    },
    {
      id: "q6",
      question: "At laparotomy for typhoid perforation, a 30-year-old man who presented five days after onset is found to have four perforations within 40 cm of the ileocaecal valve, gross faecal contamination and friable oedematous bowel. He needed noradrenaline during induction. What is the most appropriate operative option?",
      options: [
        "Resection of the affected segment with exteriorisation as an ileostomy, after thorough lavage",
        "Primary two-layer closure of each perforation and closure of the abdomen",
        "Resection and primary ileocolic anastomosis with a drain",
        "Simple peritoneal lavage and drainage without addressing the perforations",
        "Right hemicolectomy with primary anastomosis"
      ],
      correctAnswer: 0,
      explanation: "Multiple perforations in friable bowel, late presentation, gross contamination and vasopressor requirement are all strong reasons to avoid a suture line. Resecting the diseased segment and bringing out an ileostomy achieves source control with the lowest risk of leak and re-perforation. Primary closure of four perforations in oedematous bowel and a primary anastomosis both carry a high leak risk in a shocked patient. Drainage alone leaves the source uncontrolled. Right hemicolectomy with anastomosis is more extensive than needed and still relies on an anastomosis."
    },
    {
      id: "q7",
      question: "A 58-year-old man with a previous laparotomy for trauma presents with 24 hours of colicky abdominal pain, bilious vomiting and distension. Pulse is 88/min, temperature 36.9 °C, the abdomen is distended but non-tender, lactate is normal and CT shows a transition point without signs of ischaemia. Which is the most appropriate management?",
      options: [
        "Immediate laparotomy and adhesiolysis",
        "Laparotomy only if the white count exceeds 15 x 10^9/L",
        "Discharge with oral laxatives and review in clinic",
        "Nasogastric decompression, intravenous fluids and a water-soluble contrast challenge",
        "Colonoscopic decompression"
      ],
      correctAnswer: 3,
      explanation: "This is adhesive small bowel obstruction without features of strangulation. The Bologna guidelines recommend initial non-operative management with decompression, fluid and electrolyte correction, and a water-soluble contrast challenge, which is both diagnostic and possibly therapeutic. Immediate laparotomy is reserved for strangulation, peritonitis or failure to resolve. A single white count threshold is not a reliable indication on its own. Laxatives and discharge are dangerous in complete obstruction. Colonoscopic decompression treats colonic pseudo-obstruction or volvulus, not small bowel adhesions."
    },
    {
      id: "q8",
      question: "Two days into non-operative management of adhesive small bowel obstruction, a 50-year-old woman develops continuous pain, a pulse of 116/min, temperature of 38.2 °C and localised tenderness in the left lower abdomen. Lactate has risen to 3.8 mmol/L. What is the most appropriate step?",
      options: [
        "Increase nasogastric suction and continue observation for 24 hours",
        "Urgent resuscitation and laparotomy for suspected strangulation",
        "Give a second water-soluble contrast challenge",
        "Start intravenous antibiotics and repeat the lactate after 12 hours",
        "Give an enema to stimulate bowel movement"
      ],
      correctAnswer: 1,
      explanation: "The change from colic to continuous pain with fever, tachycardia, localised tenderness and rising lactate indicates strangulation, which is an indication for urgent laparotomy after brief resuscitation. Continuing observation or repeating contrast delays surgery while bowel infarcts and risks perforation. Antibiotics may modify fever but do not treat ischaemic bowel. Enemas have no role in strangulated small bowel obstruction. Non-operative management is safe only while there are no signs of strangulation, and it must be abandoned promptly when they appear."
    },
    {
      id: "q9",
      question: "A 66-year-old man presents with three days of abdominal distension and absolute constipation. The abdomen is grossly distended and tympanitic but non-tender, he is haemodynamically stable, and the radiograph shows a large inverted U-shaped loop arising from the pelvis. What is the most appropriate initial treatment?",
      options: [
        "Emergency Hartmann procedure",
        "Oral polyethylene glycol bowel preparation",
        "Conservative treatment with nil by mouth only",
        "Right hemicolectomy with primary anastomosis",
        "Endoscopic decompression with a flatus tube, followed by sigmoid colectomy during the same admission"
      ],
      correctAnswer: 4,
      explanation: "The coffee bean loop arising from the pelvis is sigmoid volvulus. In a stable patient without signs of gangrene or peritonitis, endoscopic (sigmoidoscopic) decompression with placement of a flatus tube is first-line. Because recurrence after decompression alone is common, elective sigmoid colectomy during the same admission is recommended. An emergency Hartmann procedure is reserved for gangrene, perforation or failed decompression. Oral laxatives are contraindicated in obstruction. Conservative treatment alone will not untwist the bowel, and right hemicolectomy addresses the wrong segment."
    },
    {
      id: "q10",
      question: "A 32-year-old man with sickle cell anaemia presents with diffuse abdominal pain, chest and back pain, and fever of 37.8 °C. He has generalised mild tenderness with voluntary guarding that varies between examinations. Bowel sounds are present and the erect chest radiograph shows no free gas. Which is the most appropriate approach?",
      options: [
        "Immediate laparotomy for generalised peritonitis",
        "Diagnostic peritoneal lavage",
        "Admit for analgesia, hydration, oxygen and serial surgical review alongside haematology",
        "Discharge with oral analgesia",
        "Exploratory laparoscopy within two hours"
      ],
      correctAnswer: 2,
      explanation: "A vaso-occlusive crisis commonly mimics an acute abdomen, and pain at multiple sites, preserved bowel sounds and variable voluntary guarding favour crisis over a surgical cause. The correct approach is analgesia, hydration and oxygen with haematology input, plus serial surgical examination to detect a true surgical problem such as cholecystitis or perforation. Immediate laparotomy or laparoscopy risks an unnecessary operation in a high-risk patient. Lavage is obsolete in this context. Discharge ignores fever and the possibility of evolving surgical disease."
    },
    {
      id: "q11",
      question: "A 40-year-old woman with generalised peritonitis from a perforated duodenal ulcer arrives with blood pressure 82/48 mmHg, pulse 130/min and lactate 4.6 mmol/L. Which statement best describes the optimal sequence of care?",
      options: [
        "Obtain CT to confirm the site of perforation, then start antibiotics",
        "Correct blood pressure fully over 24 hours on the ward before considering surgery",
        "Begin fluid boluses and broad-spectrum antibiotics within the first hour and proceed to source control as soon as possible while resuscitation continues",
        "Give antibiotics alone, because surgery is contraindicated in septic shock",
        "Insert a nasogastric tube and manage non-operatively with the Taylor method"
      ],
      correctAnswer: 2,
      explanation: "This is septic shock from an abdominal source. Guidelines recommend fluid resuscitation and broad-spectrum antibiotics within the first hour, with source control as soon as possible, continuing resuscitation in theatre. Prolonged ward optimisation lets contamination continue and increases mortality. CT is unnecessary when the diagnosis is clinically clear and would take an unstable patient away from care. Antibiotics alone cannot control a perforation. The Taylor non-operative method is reserved for stable patients with a sealed perforation, not shock with generalised peritonitis."
    },
    {
      id: "q12",
      question: "During laparotomy for a gunshot wound to the abdomen, a 27-year-old man has received 12 units of blood. His core temperature is 34.2 °C, arterial pH 7.08, and the field is oozing diffusely. Multiple small bowel injuries and a liver laceration are present. What is the best operative strategy?",
      options: [
        "Pack the liver, staple off the bowel injuries without anastomosis, apply temporary abdominal closure and transfer to intensive care",
        "Complete all bowel resections with primary anastomoses before closing the fascia",
        "Perform formal hepatic lobectomy to secure the bleeding definitively",
        "Close the fascia tightly to tamponade bleeding and return to the ward",
        "Pause the operation for two hours in theatre to rewarm before continuing definitive repair"
      ],
      correctAnswer: 0,
      explanation: "Hypothermia, acidosis and coagulopathy after massive transfusion form the lethal triad, so damage control surgery is indicated. The aims are rapid control of haemorrhage (packing) and contamination (stapling off bowel ends), temporary abdominal closure, then rewarming and correction in intensive care before planned definitive surgery. Anastomoses and formal hepatic resection prolong surgery and worsen the triad. Tight fascial closure risks abdominal compartment syndrome. Leaving an open, unpacked abdomen in theatre for two hours does not correct physiology as effectively as intensive care."
    },
    {
      id: "q13",
      question: "Thirty hours after damage control laparotomy with massive resuscitation, a ventilated patient has a tense abdomen, rising peak airway pressures and urine output of 10 mL/h. Bladder pressure is 26 mmHg. What is the most likely diagnosis and appropriate action?",
      options: [
        "Prerenal acute kidney injury; give a further 2 L of crystalloid",
        "Intra-abdominal hypertension grade I; observe and repeat in 12 hours",
        "Paralytic ileus; insert a rectal tube and continue current care",
        "Acute respiratory distress syndrome; increase PEEP",
        "Abdominal compartment syndrome; perform decompressive laparotomy with temporary abdominal closure"
      ],
      correctAnswer: 4,
      explanation: "A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria and rising airway pressure) defines abdominal compartment syndrome. When medical measures fail or dysfunction is severe, decompressive laparotomy with an open abdomen is required. More crystalloid would worsen bowel oedema and pressure. Grade I intra-abdominal hypertension is 12–15 mmHg, far below this value. Rectal decompression is a useful adjunct but insufficient here. Raising PEEP addresses lung mechanics but ignores the cause and may further impair venous return."
    },
    {
      id: "q14",
      question: "A 22-year-old man with suspected appendicitis is in severe pain in the emergency room. The surgical house officer suggests waiting for the registrar to examine him before giving any analgesia. What is the evidence-based response?",
      options: [
        "Agree, because opioids mask peritonism and increase negative appendicectomy rates",
        "Give titrated intravenous opioid analgesia now; it does not reduce diagnostic accuracy",
        "Give only intramuscular diclofenac to avoid masking signs",
        "Give a sedative rather than an analgesic",
        "Withhold analgesia until imaging has been reported"
      ],
      correctAnswer: 1,
      explanation: "Randomised trials and systematic reviews show that early opioid analgesia in acute abdominal pain does not impair diagnostic accuracy or cause harmful delay in surgery, so titrated intravenous opioid should be given promptly. The traditional teaching of withholding analgesia is obsolete and inhumane. Non-steroidal drugs are less suitable in patients who may be hypovolaemic or have a perforation or bleeding, and intramuscular injections are less predictable. Sedatives do not relieve pain and can obscure mental state. Delaying analgesia for imaging has no benefit."
    },
    {
      id: "q15",
      question: "A 26-year-old woman with right iliac fossa pain for 24 hours is stable, afebrile and has mild localised tenderness without guarding. White count and CRP are mildly raised, pregnancy test is negative and ultrasound fails to visualise the appendix. CT is not available tonight. What is the most appropriate plan?",
      options: [
        "Discharge with a diagnosis of non-specific abdominal pain",
        "Start intravenous antibiotics and discharge on oral antibiotics in the morning",
        "Immediate open appendicectomy through a midline incision",
        "Admit for active observation with analgesia, serial examination and repeat bloods, with diagnostic laparoscopy if signs progress",
        "Arrange outpatient colonoscopy"
      ],
      correctAnswer: 3,
      explanation: "The diagnosis is uncertain in a stable young woman, in whom gynaecological causes compete with appendicitis. Active observation with regular re-examination and repeat inflammatory markers is safe and reduces negative operations; diagnostic laparoscopy is ideal if signs progress because it distinguishes appendicitis from gynaecological pathology. Discharge risks missing evolving appendicitis. Blind antibiotics mask progression in an undiagnosed abdomen. An immediate midline laparotomy is excessive for localised mild signs. Colonoscopy has no role in acute right iliac fossa pain."
    },
    {
      id: "q16",
      question: "A 7-month-old boy has 12 hours of episodic inconsolable crying during which he draws up his legs, with vomiting and one stool of blood-stained mucus. A sausage-shaped mass is palpable in the right upper quadrant. He is well perfused and the abdomen is not peritonitic. What is the most appropriate next step?",
      options: [
        "Immediate laparotomy and manual reduction",
        "Upper gastrointestinal contrast study for malrotation",
        "Barium meal and follow-through",
        "Ultrasound confirmation followed by air or hydrostatic enema reduction",
        "Discharge with oral rehydration for gastroenteritis"
      ],
      correctAnswer: 3,
      explanation: "Paroxysmal crying with drawing up of the legs, vomiting, redcurrant jelly stool and a sausage-shaped mass are classic of intussusception. In a stable child without peritonitis, ultrasound confirms the diagnosis (target sign) and radiological air or hydrostatic reduction is first-line where available. Laparotomy is reserved for failed reduction, peritonitis, perforation or shock. An upper contrast study is the investigation for suspected malrotation, typically with bilious vomiting in a neonate. Barium follow-through is not appropriate. Gastroenteritis does not explain the mass."
    },
    {
      id: "q17",
      question: "A 79-year-old woman on bisoprolol and prednisolone for chronic lung disease presents confused with two days of abdominal discomfort. Pulse is 84/min, temperature 37.1 °C, and the abdomen is mildly distended with minimal tenderness. Which statement best guides your assessment?",
      options: [
        "The normal pulse and temperature make serious intra-abdominal pathology unlikely",
        "Her drugs and age can mask tachycardia and peritonism, so a low threshold for CT and senior review is needed",
        "Confusion indicates a primary neurological cause and the abdomen can be ignored",
        "Minimal tenderness excludes perforation in older adults",
        "She should be observed at home for 48 hours before investigation"
      ],
      correctAnswer: 1,
      explanation: "Older patients present atypically with less pain, fever, leucocytosis and guarding. Beta blockers blunt tachycardia and corticosteroids suppress peritoneal signs and fever, while confusion may be the only sign of sepsis. These factors call for a low threshold for blood tests including lactate, CT and early senior review. Relying on normal vital signs or minimal tenderness is a classic route to missed perforation or ischaemia. Confusion in an older adult with abdominal symptoms is often due to sepsis, and home observation is unsafe."
    },
    {
      id: "q18",
      question: "A woman at 30 weeks' gestation presents with 24 hours of right-sided abdominal pain, nausea and low-grade fever. Tenderness is maximal in the right flank above the iliac crest. Ultrasound is inconclusive. Which is the most appropriate next investigation?",
      options: [
        "MRI of the abdomen and pelvis without gadolinium",
        "Plain abdominal radiograph",
        "Delay imaging until after delivery",
        "Diagnostic peritoneal lavage",
        "Serum amylase alone"
      ],
      correctAnswer: 0,
      explanation: "Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, and the gravid uterus displaces the appendix upwards so pain may be in the right flank. When ultrasound is inconclusive, MRI without gadolinium is the preferred next test because it avoids ionising radiation and visualises the appendix well; CT may be used if MRI is unavailable. Plain radiographs add radiation with little diagnostic value. Delaying imaging risks perforation, which is strongly associated with fetal loss. Peritoneal lavage and amylase alone do not answer the question."
    },
    {
      id: "q19",
      question: "A 60-year-old man presents with small bowel obstruction. He has never had abdominal surgery, and the abdominal examination shows no obvious hernia. What is the most important next step in clinical examination?",
      options: [
        "Auscultation for high-pitched bowel sounds",
        "Percussion for shifting dullness",
        "Measurement of abdominal girth",
        "Palpation for an epigastric mass",
        "Careful examination of all hernial orifices, including the femoral canals, and a rectal examination"
      ],
      correctAnswer: 4,
      explanation: "In a patient with a virgin abdomen, an external hernia is a leading cause of small bowel obstruction, and a small femoral or Richter hernia is easily missed, particularly in obesity. Careful examination of the inguinal and femoral regions, umbilicus and any scars, plus rectal examination for a mass, is essential and changes management. Bowel sounds, shifting dullness and girth help describe obstruction but rarely identify its cause. An epigastric mass is possible but far less likely than an overlooked hernia in this scenario."
    },
    {
      id: "q20",
      question: "A 34-year-old woman with type 1 diabetes presents with diffuse abdominal pain, vomiting and tachypnoea. She has diffuse tenderness without rigidity. Capillary glucose is 28 mmol/L and blood ketones 5.2 mmol/L. What is the most appropriate approach?",
      options: [
        "Immediate laparotomy because of diffuse tenderness",
        "Discharge once glucose falls below 15 mmol/L",
        "Treat the diabetic ketoacidosis and reassess the abdomen; investigate further if pain persists after metabolic correction",
        "CT before any insulin is given",
        "Treat as gastroenteritis with oral fluids only"
      ],
      correctAnswer: 2,
      explanation: "Diabetic ketoacidosis commonly causes abdominal pain, vomiting and tenderness that resolve as the metabolic state is corrected. The correct approach is to treat the ketoacidosis with fluids, insulin and potassium while reassessing the abdomen, because a surgical cause such as appendicitis can also precipitate ketoacidosis. Persisting pain or signs after correction should prompt imaging and surgical review. Immediate laparotomy risks an unnecessary operation in an unstable metabolic state. Delaying insulin for CT is wrong, and discharge or oral fluids alone are unsafe."
    },
    {
      id: "q21",
      question: "Five days after laparotomy and primary anastomosis for small bowel resection, a patient develops tachycardia of 120/min, fever and increasing abdominal pain. Feculent fluid is seen in the drain. What is the most appropriate management?",
      options: [
        "Change to a carbapenem and continue observation",
        "Start parenteral nutrition and wait for spontaneous closure",
        "Remove the drain and apply a stoma bag over the drain site",
        "Insert a second drain at the bedside",
        "Resuscitate and perform relaparotomy, usually exteriorising the bowel as a stoma"
      ],
      correctAnswer: 4,
      explanation: "Tachycardia, fever, peritonitis and feculent drain output five days after anastomosis indicate an anastomotic leak with sepsis. This requires resuscitation, antibiotics and urgent relaparotomy, with lavage and usually exteriorisation of the bowel ends because repair in a septic field often fails. Changing antibiotics without source control is a common fatal error. Conservative management with nutrition is appropriate only for a controlled fistula without peritonitis or sepsis. Removing or adding drains does not control a free leak into the peritoneal cavity."
    },
    {
      id: "q22",
      question: "A 68-year-old man with known hypertension collapses with sudden abdominal and back pain. Blood pressure is 78/40 mmHg and a tender pulsatile mass is palpable above the umbilicus. What is the most appropriate management?",
      options: [
        "Permissive hypotension, immediate vascular surgical involvement and transfer for emergency repair",
        "Rapid infusion of several litres of crystalloid to restore normal blood pressure before decisions",
        "Admit to the medical ward for analgesia and renal colic investigation",
        "Elective outpatient CT angiography",
        "Laparoscopy to define the diagnosis"
      ],
      correctAnswer: 0,
      explanation: "Sudden abdominal and back pain with shock and a pulsatile mass indicates ruptured abdominal aortic aneurysm. Management is permissive hypotension (enough pressure to maintain cerebration), blood products and immediate transfer for open or endovascular repair; CT angiography is obtained only if the patient is stable enough. Aggressive crystalloid raises pressure, dilutes clotting factors and can disrupt a contained haematoma. Renal colic is a dangerous misdiagnosis in older men. Elective imaging and laparoscopy are inappropriate in an exsanguinating patient."
    },
    {
      id: "q23",
      question: "A 25-year-old man had an emergency laparotomy for generalised peritonitis from a perforated appendix, with adequate source control and lavage. He is improving on postoperative day 2. How long should his intravenous antibiotics generally continue?",
      options: [
        "Six weeks of oral antibiotics to prevent abscess",
        "At least 14 days of intravenous therapy",
        "A short fixed course of about four days after source control, unless he fails to improve",
        "Until all drains are removed, whatever the duration",
        "Antibiotics are unnecessary after any appendicectomy"
      ],
      correctAnswer: 2,
      explanation: "The STOP-IT trial showed that, after adequate source control of complicated intra-abdominal infection, a fixed course of about four days produced outcomes similar to longer courses guided by resolution of fever and leucocytosis. Prolonged courses increase resistance, cost and Clostridioides difficile infection without benefit. Failure to improve should prompt a search for a collection or leak rather than more antibiotics. Drain presence is not an indication for antibiotics. Antibiotics are needed after surgery for complicated appendicitis with peritonitis, though not routinely for simple appendicitis."
    },
    {
      id: "q24",
      question: "A 55-year-old man presents 36 hours after a perforated duodenal ulcer. He has chronic kidney disease requiring regular follow-up, and his systolic blood pressure on arrival was 84 mmHg. What is his Boey score and its implication?",
      options: [
        "1, indicating low operative risk",
        "3, indicating the highest risk group with markedly increased mortality",
        "2, indicating moderate risk only",
        "0, as the Boey score applies only to gastric ulcers",
        "Not applicable, because the score is used only after surgery"
      ],
      correctAnswer: 1,
      explanation: "The Boey score gives one point each for major medical illness, preoperative shock (systolic pressure below 90 mmHg) and perforation present for more than 24 hours. This man has all three, giving a score of three, the highest risk category, in which reported mortality is substantially higher. The score is applied preoperatively to perforated peptic ulcer, both gastric and duodenal, to stratify risk and guide counselling and critical care planning. Scores of one or two underestimate his risk, and the score is not restricted to gastric ulcers."
    },
    {
      id: "q25",
      question: "At emergency laparotomy for faecal peritonitis from a perforated sigmoid colon cancer, a 70-year-old malnourished woman is on noradrenaline. Which operative strategy is most appropriate?",
      options: [
        "Sigmoid resection with primary colorectal anastomosis and no stoma",
        "Simple suture of the perforation and closure",
        "Peritoneal lavage alone without resection",
        "Sigmoid resection with end colostomy and closure of the rectal stump (Hartmann procedure)",
        "Subtotal colectomy with ileorectal anastomosis"
      ],
      correctAnswer: 3,
      explanation: "Faecal peritonitis, vasopressor dependence, malnutrition and advanced age all strongly favour avoiding an anastomosis. A Hartmann procedure removes the perforated tumour (source control and oncological resection) and avoids the risk of a leak in a hostile field. Primary anastomosis, and particularly subtotal colectomy with ileorectal anastomosis, carry high leak risk in this setting. Simple suture of a perforated cancer fails and leaves the tumour. Lavage alone is inadequate for a faecal perforation and leaves the source untreated."
    }
  ]
};

export default article;
