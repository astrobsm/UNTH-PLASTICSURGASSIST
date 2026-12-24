import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Acute Abdomen: Assessment, Resuscitation and Initial Management`,

  overview: `The acute abdomen is abdominal pain of recent onset, usually less than a week and often only hours, that is severe enough to bring the patient to hospital and that may represent a condition needing urgent surgical, gynaecological or medical treatment. It is not a diagnosis. It is a clinical situation in which the doctor must decide, often within an hour or two and with incomplete information, whether the patient is dangerously ill, what the most likely causes are, which investigations will change management, and whether a surgeon needs to see the patient now. Some patients have a self-limiting condition and go home. Others have a perforated viscus, strangulated bowel, a ruptured ectopic pregnancy or acute mesenteric ischaemia, conditions in which every hour of delay increases the risk of death.

The house officer is very often the first doctor to see these patients, in the emergency department, on the surgical admissions unit, or when called to a ward patient who has developed new pain after an operation. The intern does not have to make the final diagnosis or decide on the operation. The intern must do four things well: recognise the sick patient and start resuscitation immediately; take a focused but complete history and examination, including the hernial orifices, the rectum and, in women, the pregnancy question; request the investigations that matter and interpret them correctly; and escalate early and clearly to the senior surgeon, documenting a plan and a time for reassessment. Most avoidable deaths from acute abdominal conditions arise not from technical failure in theatre but from delay at the front door: delayed recognition of sepsis, delayed fluids, delayed antibiotics, delayed imaging and delayed senior review.

In Nigeria and across West Africa the pattern of disease differs in important ways from that in textbooks written in Europe or North America. Patients frequently present late, after days of self-medication, visits to patent medicine stores or traditional healers, and sometimes after an abdominal massage or herbal enema. Typhoid ileal perforation, obstructed and strangulated external hernias, sigmoid volvulus, late intussusception in infants, abdominal tuberculosis, ruptured ectopic pregnancy and penetrating trauma are all common, while the out-of-hours availability of CT, laboratory tests and blood may be limited. This lecture is written with that reality in mind. It covers the definitions and causes of the acute abdomen, the anatomy and physiology that explain why abdominal pain behaves as it does, a structured clinical assessment, investigation and its interpretation, a step-by-step resuscitation and management algorithm, the major surgical syndromes, the decision to operate, complications and prognosis, special groups, and practical management when resources are scarce.`,

  learningObjectives: [
    `Define the acute abdomen and classify its causes by mechanism, anatomical site and urgency, including the important medical and gynaecological mimics`,
    `Explain visceral, somatic and referred pain and use this to interpret how abdominal pain begins, moves and changes over time`,
    `Take a focused history and perform a complete examination, including vital signs, peritoneal signs, hernial orifices, digital rectal examination and pregnancy status`,
    `Request and interpret appropriate bedside, laboratory and imaging investigations, including the erect chest radiograph, abdominal radiograph, ultrasound, CT and serum lactate`,
    `Recognise sepsis and shock from an abdominal source and begin resuscitation, analgesia, antibiotics and organ support without delay`,
    `Distinguish the major syndromes of the acute abdomen (peritonitis, obstruction, ischaemia, localised inflammation and haemorrhage) and state the indications for urgent surgery`,
    `Prepare a patient for emergency laparotomy, including consent, blood, risk assessment and communication with theatre and anaesthesia`,
    `Adapt assessment and management to children, older adults, pregnant women, immunocompromised patients and practice in resource-limited settings`
  ],

  sections: [
    {
      title: `Definitions, Scope and the House Officer's Role`,
      content: `The term acute abdomen describes sudden, severe abdominal pain of less than about seven days' duration in a patient whose condition may need urgent intervention. Several related terms are useful.

- **Surgical acute abdomen**: a cause that is likely to need an operation or an interventional procedure, such as perforated peptic ulcer, appendicitis, strangulated hernia, volvulus or ruptured ectopic pregnancy.
- **Non-surgical acute abdomen**: a cause that is usually managed medically, such as acute pancreatitis (in most cases), pyelonephritis, gastroenteritis, diabetic ketoacidosis or sickle cell vaso-occlusive crisis.
- **Non-specific abdominal pain (NSAP)**: pain for which no cause is found after appropriate assessment. In many published series it is the single largest diagnostic group among patients admitted with abdominal pain, but it is a diagnosis of exclusion and should be written only after serious causes have been actively considered.
- **Peritonitis**: inflammation of the peritoneum, localised or generalised, usually from infection or chemical irritation.
- **Sepsis and septic shock**: in the Sepsis-3 definitions, sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection; septic shock is sepsis needing vasopressors to keep the mean arterial pressure at 65 mmHg or more, with a lactate above 2 mmol/L despite adequate fluid resuscitation.
- **Surgical sepsis**: sepsis whose source requires surgical or radiological source control.

The house officer's responsibilities can be summarised as recognise, resuscitate, reason, request and refer. Recognise the patient who is shocked, septic or peritonitic. Resuscitate at once rather than after investigations return. Reason through a differential diagnosis built from the history and signs. Request the tests that will alter management. Refer early to the senior surgeon, and to obstetrics and gynaecology, urology or medicine where the clinical picture points that way. Throughout, the intern also repeatedly reassesses, because the acute abdomen is a moving picture and the patient who looked well at midnight may be peritonitic by morning.`,
      subsections: [
        {
          title: `Why speed matters`,
          content: `Three time-critical processes run in the background of every acute abdomen. The first is hypovolaemia: fluid is lost through vomiting, into obstructed bowel lumen, into the inflamed peritoneal cavity and through fever and tachypnoea, and the patient may be several litres depleted before blood pressure falls. The second is sepsis: bacterial contamination of the peritoneum leads to a systemic inflammatory response, organ dysfunction and septic shock, and outcomes worsen with each hour that antibiotics and source control are delayed. The third is tissue death: strangulated or ischaemic bowel becomes gangrenous within hours, after which resection rather than simple release is needed and perforation follows. The intern who starts fluids, analgesia and antibiotics and who calls the registrar early slows all three processes.`
        },
        {
          title: `Escalation: when to call the senior now`,
          content: `Call the senior surgeon immediately, rather than after investigations, when any of the following is present.

- Systolic blood pressure below 90 mmHg, heart rate persistently above 120 per minute, or reduced consciousness
- Generalised peritonitis: board-like rigidity, generalised guarding or rebound
- Suspected ruptured abdominal aortic aneurysm or ruptured ectopic pregnancy
- Signs of strangulation: an irreducible tender hernia, constant pain in obstruction, fever, tachycardia or peritonism
- Pain out of proportion to the abdominal signs, especially with atrial fibrillation or a raised lactate
- Free gas under the diaphragm on an erect chest radiograph
- A post-operative patient with new severe pain, tachycardia or deterioration

Use a structured handover such as SBAR (situation, background, assessment, recommendation) and say clearly what you think and what you need: "I am worried this man has a perforated viscus and is in septic shock; I have started fluids and antibiotics and I need you to see him now."`
        }
      ]
    },
    {
      title: `Epidemiology: Global and West African Patterns`,
      content: `Abdominal pain is one of the commonest reasons for attendance at emergency departments worldwide and one of the commonest reasons for emergency surgical admission. In high-income countries the frequent diagnoses among admitted adults include non-specific abdominal pain, appendicitis, biliary disease, small bowel obstruction from adhesions, diverticulitis, pancreatitis and urological causes such as renal colic. Emergency laparotomy in these settings carries a substantial mortality, particularly in older adults, and national audits such as the UK National Emergency Laparotomy Audit have shown how much outcome depends on timely senior input, early antibiotics, risk assessment and post-operative critical care.

In Nigeria and much of sub-Saharan Africa the spectrum differs. Published series from Nigerian teaching hospitals have repeatedly listed acute appendicitis, intestinal obstruction and peritonitis among the leading causes of emergency abdominal surgery. Intestinal obstruction in adults is more often caused by obstructed external hernias and, in some regions, by sigmoid volvulus than by adhesions, although adhesive obstruction is increasing as more abdominal operations are performed. West Africa lies within the region where sigmoid volvulus is relatively common, and it is a recognised cause of large bowel obstruction in adult men. Typhoid fever remains endemic, and typhoid ileal perforation is a characteristic and often lethal cause of generalised peritonitis in children and young adults. Abdominal tuberculosis, amoebic liver abscess, pyomyositis of the abdominal wall and complications of sickle cell disease enter the differential diagnosis more often than in temperate countries.

Gynaecological and obstetric causes are important in women of reproductive age. Ruptured ectopic pregnancy is a leading cause of early pregnancy death, and pelvic inflammatory disease and complications of unsafe abortion, including uterine and bowel perforation, still present as acute abdomens in Nigerian hospitals. Trauma, both blunt from road traffic crashes and penetrating from assault and gunshot wounds, adds a further load. Children present with intussusception, often later than in high-income settings and therefore more often needing operation rather than radiological reduction, and with appendicitis that has frequently perforated by the time of arrival.

A recurring theme in African series is late presentation. Patients commonly arrive days after the onset of symptoms, having taken antibiotics, analgesics and herbal remedies, and with established peritonitis, gangrenous bowel or septic shock. Late presentation, limited access to intensive care and financial barriers to investigation and surgery contribute to higher mortality than in high-income settings. The intern cannot change where the patient has been, but can make certain that no further delay occurs after arrival.`,
      subsections: [
        {
          title: `What we do and do not know locally`,
          content: `Much of the West African data comes from single-centre retrospective series, and the relative frequency of each cause varies with the hospital, the region, the age group studied and the season. It is therefore wiser to know the broad pattern (hernias, appendicitis, typhoid perforation, volvulus, ectopic pregnancy, trauma and late presentation) than to quote precise percentages. When you need a figure for teaching or audit, use your own hospital's admission register and theatre records; local audit is the most relevant evidence you will have.`
        }
      ]
    },
    {
      title: `Applied Anatomy and the Physiology of Abdominal Pain`,
      content: `Understanding how abdominal pain is generated explains most of the classic clinical patterns and is the key to interpreting the history. Pain from the abdomen arises in two broadly different ways, through visceral afferents and through somatic afferents, and the interaction between them produces referred and migratory pain.

The abdominal viscera develop from the embryonic gut, which is divided into foregut, midgut and hindgut. Each division has its own arterial supply and its own segmental sensory innervation, and visceral pain from each division is felt in the midline over a characteristic region.

| Embryonic division | Arterial supply | Organs | Site of visceral pain |
| --- | --- | --- | --- |
| Foregut | Coeliac trunk | Oesophagus (lower), stomach, first and second parts of duodenum, liver, gallbladder, pancreas (part), spleen (vascular) | Epigastrium |
| Midgut | Superior mesenteric artery | Distal duodenum, jejunum, ileum, appendix, caecum, ascending colon, proximal two thirds of transverse colon | Periumbilical region |
| Hindgut | Inferior mesenteric artery | Distal third of transverse colon, descending and sigmoid colon, rectum (upper) | Hypogastrium (suprapubic) |

The parietal peritoneum, the abdominal wall and the diaphragm receive somatic innervation from the lower thoracic and first lumbar spinal nerves and, for the central diaphragm, from the phrenic nerve (C3–C5). Somatic pain is sharp, well localised and made worse by movement, coughing and pressure.`,
      subsections: [
        {
          title: `Visceral pain`,
          content: `Visceral afferents respond to stretch, distension, forceful contraction, ischaemia and inflammation, not to cutting or burning. Because the innervation is bilateral and diffuse, visceral pain is dull, poorly localised and felt in the midline. It is often accompanied by autonomic features: nausea, vomiting, sweating, pallor and restlessness. Colic is a form of visceral pain caused by the rhythmic contraction of smooth muscle against an obstruction; the patient writhes and cannot get comfortable. Strictly, biliary "colic" is usually a constant pain that builds to a plateau over minutes to hours rather than a truly intermittent one, which is a useful point to remember when taking the history.`
        },
        {
          title: `Somatic pain and peritonism`,
          content: `When inflammation reaches the parietal peritoneum, the pain becomes sharp, constant and localised to the overlying area, and it is worsened by any movement that moves the peritoneum. The patient with peritonitis lies still, breathes shallowly, keeps the knees flexed and dislikes the bed being knocked. This explains the classic migration of appendicitis pain: initially periumbilical (visceral midgut pain from a distended, inflamed appendix), then shifting to the right iliac fossa when the inflamed appendix contacts the parietal peritoneum. A retrocaecal or pelvic appendix may never produce typical right iliac fossa signs because it does not touch the anterior parietal peritoneum.`
        },
        {
          title: `Referred pain`,
          content: `Referred pain is felt at a site distant from the diseased organ but supplied by the same spinal segments. Diaphragmatic irritation by blood, pus or bile is referred to the shoulder tip through the phrenic nerve (Kehr's sign with splenic rupture, and shoulder tip pain with ruptured ectopic pregnancy or perforated ulcer). Biliary pain may be referred to the right scapula. Ureteric colic radiates from loin to groin and into the labium or testis along the genitofemoral and ilioinguinal distribution. Pancreatic and posterior duodenal pain radiates through to the back. The reverse also occurs: lower lobe pneumonia, inferior myocardial infarction, herpes zoster and spinal disease can all present as abdominal pain.`
        },
        {
          title: `Pathophysiological mechanisms`,
          content: `Almost every surgical acute abdomen can be understood as one or more of five mechanisms, and thinking in these terms helps to predict physiology and urgency.

1. Inflammation and infection, as in appendicitis, cholecystitis, diverticulitis and pancreatitis, producing localised pain that may progress to abscess or generalised peritonitis.
2. Perforation of a hollow viscus, releasing acid, bile or faeces into the peritoneum and causing chemical then bacterial peritonitis.
3. Obstruction of a hollow tube (bowel, bile duct, ureter), producing colic, proximal distension and fluid loss, with the risk of strangulation.
4. Ischaemia from arterial embolism or thrombosis, venous thrombosis, low flow states or strangulation, causing mucosal then full-thickness necrosis, lactic acidosis and sepsis.
5. Haemorrhage into the peritoneum or retroperitoneum, as in ruptured ectopic pregnancy, ruptured aneurysm, splenic or hepatic injury and ruptured tumours, causing hypovolaemic shock.

In obstruction, fluid is secreted into the distended bowel and lost by vomiting; bacteria multiply in the stagnant lumen; rising intraluminal pressure impairs venous return from the bowel wall, then arterial inflow, and strangulation follows. In peritonitis, the peritoneum, whose surface area is similar to that of the skin, becomes oedematous and exudes large volumes of protein-rich fluid. These are the reasons why a patient with an acute abdomen is often far more fluid depleted than the blood pressure suggests.`
        }
      ]
    },
    {
      title: `Classification of the Acute Abdomen`,
      content: `No single classification is perfect, but combining two approaches (by mechanism and by anatomical site) gives a practical differential diagnosis at the bedside. Always add the extra-abdominal and medical causes, because missing them leads either to a needless laparotomy or to a missed diagnosis such as myocardial infarction or diabetic ketoacidosis.

| Mechanism | Typical examples | Key clinical clues |
| --- | --- | --- |
| Inflammation | Appendicitis, cholecystitis, diverticulitis, pancreatitis, pelvic inflammatory disease | Gradual onset, fever, localised tenderness |
| Perforation | Perforated peptic ulcer, typhoid ileal perforation, perforated appendix or diverticulum | Sudden severe pain, generalised rigidity, free gas |
| Obstruction | Obstructed hernia, adhesions, sigmoid volvulus, intussusception, tumour | Colic, vomiting, distension, absolute constipation |
| Ischaemia | Acute mesenteric ischaemia, strangulated bowel, ischaemic colitis | Pain out of proportion to signs, raised lactate, atrial fibrillation |
| Haemorrhage | Ruptured ectopic pregnancy, ruptured aneurysm, splenic or liver injury | Shock, pallor, shoulder tip pain, distension |
| Torsion | Ovarian torsion, testicular torsion presenting as lower abdominal pain | Sudden onset, vomiting, adnexal or testicular tenderness |`,
      subsections: [
        {
          title: `Differential diagnosis by quadrant`,
          content: `Site of maximal pain and tenderness narrows the differential, although pain from a single organ can be felt in several regions and pain often moves.

| Region | Surgical causes | Other causes to consider |
| --- | --- | --- |
| Right upper quadrant | Cholecystitis, biliary colic, cholangitis, perforated duodenal ulcer, liver abscess | Hepatitis, right lower lobe pneumonia, pyelonephritis, congestive hepatomegaly |
| Epigastrium | Perforated peptic ulcer, pancreatitis, early appendicitis | Myocardial infarction, gastritis, aortic dissection |
| Left upper quadrant | Splenic injury or infarct, perforated gastric ulcer | Sickle cell splenic sequestration, pneumonia, pyelonephritis |
| Periumbilical | Early appendicitis, small bowel obstruction, mesenteric ischaemia, aortic aneurysm | Gastroenteritis, diabetic ketoacidosis |
| Right iliac fossa | Appendicitis, Meckel's diverticulitis, terminal ileitis (typhoid, tuberculosis, Crohn's), caecal perforation | Ectopic pregnancy, ovarian cyst accident, salpingitis, ureteric colic, mesenteric adenitis |
| Left iliac fossa | Diverticulitis, sigmoid volvulus, colonic tumour | Ectopic pregnancy, ovarian pathology, ureteric colic |
| Suprapubic | Pelvic appendicitis, pelvic abscess | Urinary retention, cystitis, pelvic inflammatory disease, threatened miscarriage |
| Loin | Ruptured aneurysm, retrocaecal appendicitis | Renal colic, pyelonephritis, perinephric abscess |`
        },
        {
          title: `Medical and extra-abdominal mimics`,
          content: `These conditions can produce severe abdominal pain, tenderness and even guarding. Each has a simple bedside or laboratory test that should be part of the routine assessment.

| Condition | Clue | Test |
| --- | --- | --- |
| Inferior myocardial infarction | Epigastric pain, risk factors, sweating | 12-lead ECG, troponin |
| Lower lobe pneumonia | Cough, fever, tachypnoea, crackles | Chest examination and radiograph |
| Diabetic ketoacidosis | Polyuria, thirst, Kussmaul breathing | Capillary glucose, ketones, blood gas |
| Sickle cell crisis | Known HbSS, previous similar crises, bone pain | Haemoglobin, reticulocytes, history |
| Acute porphyria | Recurrent attacks, neuropsychiatric features | Urine porphobilinogen |
| Herpes zoster | Dermatomal burning pain before rash | Inspect skin, wait and re-examine |
| Malaria and typhoid fever | Fever, travel or endemic exposure, splenomegaly | Malaria film or rapid test, blood culture |
| Addisonian crisis | Hypotension, hyponatraemia, hyperkalaemia | Electrolytes, cortisol |
| Hypercalcaemia | Constipation, confusion, polyuria | Serum calcium |
| Lead poisoning and drugs | Occupational history, opioid withdrawal | History, blood film (basophilic stippling), blood lead level |`
        },
        {
          title: `Classification by urgency`,
          content: `For practical management and theatre booking, many hospitals classify emergency surgery by urgency, broadly following the National Confidential Enquiry into Patient Outcome and Death (NCEPOD) categories. Immediate surgery (within minutes) is needed for life-threatening haemorrhage such as ruptured aneurysm or ruptured ectopic pregnancy with shock. Urgent surgery (within hours) is needed for perforation with peritonitis, strangulation and ischaemic bowel. Expedited surgery (within days) applies to conditions that are stable but need an operation on the same admission. Elective timing applies to conditions that can safely wait. Knowing these categories helps the intern communicate urgency to theatre and anaesthetic staff in a shared language.`
        }
      ]
    },
    {
      title: `History: Building the Differential Diagnosis`,
      content: `A careful history gives the diagnosis or narrows the differential in a large proportion of patients. Take it even when the patient is sick, but do it while the cannula is going in and the fluids are running, not instead of resuscitation. When the patient cannot give a history, obtain it from relatives, the referral letter or the ward staff.

Start with the pain, using a structured framework such as SOCRATES: site, onset, character, radiation, associated symptoms, timing, exacerbating and relieving factors, and severity. Then ask about the systems that generate abdominal pain: gastrointestinal, urinary, gynaecological and cardiorespiratory.`,
      subsections: [
        {
          title: `The pain in detail`,
          content: `- **Onset**: sudden pain, reaching maximum intensity within seconds or minutes, suggests perforation, rupture (ectopic pregnancy, aneurysm), torsion or vascular occlusion. Gradual onset over hours suggests inflammation or simple obstruction.
- **Site at onset and now**: pain that starts centrally and moves to the right iliac fossa is typical of appendicitis. Pain that starts localised and becomes generalised suggests perforation or spreading peritonitis.
- **Character**: colicky pain with pain-free intervals suggests hollow viscus obstruction; constant pain suggests inflammation, ischaemia or strangulation. A change from colicky to constant pain in bowel obstruction is a warning sign of strangulation.
- **Radiation**: to the back in pancreatitis, aortic aneurysm and posterior duodenal ulcer; loin to groin in ureteric colic; to the right shoulder or scapula in biliary disease; to the shoulder tip with diaphragmatic irritation.
- **Exacerbating and relieving factors**: peritonitic pain is worse with movement and coughing; pancreatitic pain may be eased by sitting forward; colic makes the patient restless.
- **Severity and its relation to signs**: severe pain with few abdominal signs is the hallmark of acute mesenteric ischaemia and must never be dismissed.`
        },
        {
          title: `Associated symptoms`,
          content: `- **Vomiting**: early and profuse vomiting suggests high small bowel obstruction or pancreatitis; late, faeculent vomiting suggests distal obstruction. In appendicitis, pain usually precedes vomiting; vomiting before pain points more towards gastroenteritis.
- **Bowel habit**: absolute constipation (no stool and no flatus) indicates complete obstruction. Diarrhoea occurs in gastroenteritis but also in pelvic appendicitis, pelvic abscess and early mesenteric ischaemia. Blood per rectum suggests ischaemic colitis, intussusception (redcurrant jelly stool in infants) or inflammatory bowel disease.
- **Fever and rigors**: inflammation, abscess and cholangitis. Rigors with jaundice and right upper quadrant pain (Charcot's triad) suggest ascending cholangitis.
- **Urinary symptoms**: dysuria, frequency and haematuria suggest urinary infection or stones, but an inflamed pelvic appendix lying against the bladder can also cause dysuria and pyuria.
- **Jaundice, dark urine and pale stools**: biliary obstruction.
- **Prodromal illness**: a week or more of fever, headache and malaise before sudden abdominal pain suggests typhoid perforation.`
        },
        {
          title: `Gynaecological and obstetric history`,
          content: `In every woman between menarche and menopause, record the date of the last menstrual period, the regularity of cycles, contraception, sexual history, vaginal bleeding or discharge, and any recent pregnancy, miscarriage, abortion or procedure. A pregnancy test is mandatory regardless of the history, because patients may not know, may not say, or may be unaware that an irregular bleed was not a period. Ask specifically about any attempted termination, because complications of unsafe abortion, including uterine perforation and bowel injury, are still seen and may not be volunteered.`
        },
        {
          title: `Past history, drugs and social history`,
          content: `- Previous abdominal operations (adhesions, incisional hernia, anastomotic problems) and previous similar episodes
- Known peptic ulcer disease, gallstones, sickle cell disease, diabetes, HIV, tuberculosis or malignancy
- Cardiovascular disease and atrial fibrillation (embolic mesenteric ischaemia), and known aortic aneurysm
- Drugs: NSAIDs and corticosteroids (perforated ulcer, masked signs), anticoagulants and antiplatelets (bleeding, implications for surgery), opioids (constipation, pseudo-obstruction), herbal remedies and any recent antibiotics
- Alcohol intake (pancreatitis), smoking, and the timing of the last meal and drink (relevant for anaesthesia)
- Functional status, who lives with the patient and what the patient would want if critically ill: these matter when an emergency laparotomy in a frail older person is being considered`
        }
      ]
    },
    {
      title: `Examination: General, Abdominal and Beyond`,
      content: `The examination begins at the end of the bed. Look at the patient's posture and behaviour: lying still with shallow breathing suggests peritonitis; rolling and writhing suggests colic; sitting forward suggests pancreatitis. Note pallor, jaundice, sweating, confusion and the smell of ketones or faeces.

Record a full set of observations: heart rate, blood pressure, respiratory rate, oxygen saturation, temperature, level of consciousness and capillary glucose. Use the hospital's early warning score where one exists. The respiratory rate is the most frequently omitted and one of the most important; tachypnoea is an early sign of sepsis and metabolic acidosis. Tachycardia is often the first sign of hypovolaemia or sepsis, but it may be absent in patients on beta blockers and in older adults. Hypotension is a late sign that indicates major fluid loss or septic shock. Look for signs of dehydration: dry mucous membranes, reduced skin turgor, cool peripheries, prolonged capillary refill and a low urine output.

Examine the chest and heart before the abdomen. Pneumonia, pleural effusion, atrial fibrillation and cardiac failure all change the differential diagnosis and the risk of surgery.`,
      subsections: [
        {
          title: `Abdominal examination technique`,
          content: `Expose the abdomen from the nipples to the knees while preserving dignity, with the patient lying flat and the arms by the sides. Kneel or sit so that your eyes are at the level of the abdomen.

1. Inspect for distension, scars, visible peristalsis, asymmetry, hernias, bruising (Cullen's periumbilical and Grey Turner's flank bruising in severe pancreatitis or retroperitoneal haemorrhage) and whether the abdomen moves with respiration.
2. Ask the patient to cough and to point with one finger to the worst pain; a peritonitic patient winces on coughing.
3. Palpate gently, starting as far from the pain as possible, watching the face rather than the hand. Assess tenderness, guarding and rigidity, then palpate for masses, organomegaly and a pulsatile mass.
4. Percuss lightly; percussion tenderness is a gentler and more reliable sign of peritonism than deep rebound. Percussion also distinguishes gaseous distension (tympanic) from fluid (shifting dullness) and identifies a palpable bladder.
5. Auscultate for bowel sounds: high-pitched tinkling sounds suggest obstruction; a silent abdomen suggests ileus or generalised peritonitis, but bowel sounds are a weak sign and are never sufficient alone to make or exclude a diagnosis.`
        },
        {
          title: `Peritoneal signs: what they mean`,
          content: `- **Voluntary guarding**: contraction of the abdominal muscles when palpated, which the patient can partly suppress; it is common and non-specific.
- **Involuntary guarding and rigidity**: reflex, persistent contraction that the patient cannot relax. Generalised board-like rigidity strongly suggests generalised peritonitis, classically from a perforated peptic ulcer.
- **Rebound tenderness**: pain on sudden release of pressure. It indicates peritoneal irritation but is painful and adds little to gentle percussion tenderness or pain on coughing; many surgeons avoid deliberately eliciting it.
- **Localised peritonism**: tenderness and guarding confined to one area, as in appendicitis or cholecystitis.

Peritoneal signs may be absent or blunted in the elderly, the immunosuppressed, patients on corticosteroids, patients with spinal cord injury, the obese, patients who are intoxicated or have a reduced level of consciousness, and when the inflamed organ lies away from the anterior abdominal wall (retrocaecal or pelvic appendix, posterior perforation into the lesser sac).`
        },
        {
          title: `Hernial orifices, rectal and pelvic examination`,
          content: `Always examine the inguinal, femoral, umbilical and incisional hernial sites, in both sexes, in every acute abdomen and particularly in bowel obstruction. A small strangulated femoral hernia in an older woman is easily missed under a skin fold and may be the entire diagnosis. In men, examine the scrotum and testes; testicular torsion can present with lower abdominal pain and vomiting.

Digital rectal examination, with a chaperone and consent, assesses for tenderness in the pelvis (pelvic appendicitis or abscess), a mass, an empty rectum in obstruction, blood or melaena, and prostatic or cervical tenderness. Its findings should be documented, and it should not be repeated unnecessarily by every member of the team. Vaginal examination and speculum examination are normally performed by or with the gynaecology team when gynaecological pathology is suspected; cervical excitation tenderness suggests pelvic inflammatory disease or ectopic pregnancy.`
        },
        {
          title: `Eponymous and special signs`,
          content: `| Sign | Method | Suggests |
| --- | --- | --- |
| Rovsing's sign | Pressure in left iliac fossa causes right iliac fossa pain | Appendicitis |
| Psoas sign | Pain on extension of the right hip | Retrocaecal appendix or psoas inflammation |
| Obturator sign | Pain on internal rotation of the flexed right hip | Pelvic appendix or pelvic abscess |
| Murphy's sign | Arrest of inspiration on palpation below the right costal margin | Acute cholecystitis |
| Cullen's sign | Periumbilical bruising | Retroperitoneal haemorrhage, severe pancreatitis, ruptured ectopic |
| Grey Turner's sign | Flank bruising | Retroperitoneal haemorrhage, severe pancreatitis |
| Kehr's sign | Left shoulder tip pain | Splenic rupture or blood under the diaphragm |
| Carnett's sign | Tenderness persists or increases when the abdominal wall is tensed | Abdominal wall rather than intra-abdominal source |

These signs are supportive, not diagnostic. None has high enough sensitivity to exclude disease when absent.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations should answer specific questions: is the patient septic or shocked, is there organ dysfunction, is this pregnancy related, is there free gas, obstruction, a collection or ischaemia, and is the patient fit for theatre. Request tests that will change management, and never let waiting for a result delay resuscitation or senior review in a patient who is clearly peritonitic or shocked.`,
      subsections: [
        {
          title: `Bedside tests`,
          content: `- **Urine pregnancy test** (or serum beta-hCG) in every woman of reproductive age. A positive test with abdominal pain is an ectopic pregnancy until proven otherwise.
- **Urinalysis**: blood suggests stones but is also seen in appendicitis adjacent to the ureter or bladder; leucocytes and nitrites suggest infection; glucose and ketones suggest diabetic ketoacidosis.
- **Capillary glucose and ketones** in every patient, and particularly in known diabetics and children.
- **12-lead ECG** in adults with upper abdominal pain, cardiovascular risk factors or atrial fibrillation.
- **Arterial or venous blood gas** with lactate in any unwell patient: metabolic acidosis and raised lactate indicate hypoperfusion, sepsis or ischaemia.`
        },
        {
          title: `Blood tests`,
          content: `| Test | What to look for | Interpretation and caveats |
| --- | --- | --- |
| Full blood count | Leucocytosis, anaemia, platelets | Leucocytosis supports inflammation but is non-specific; a very low white count can occur in overwhelming sepsis and typhoid |
| Urea, creatinine, electrolytes | Acute kidney injury, hypokalaemia | Raised urea relative to creatinine suggests dehydration or upper GI bleeding; hypokalaemia worsens ileus |
| Liver function tests | Bilirubin, ALP, transaminases | Obstructive pattern in choledocholithiasis and cholangitis |
| Amylase or lipase | More than three times upper limit | Supports acute pancreatitis; moderate rises occur in perforation, ischaemia and ectopic pregnancy |
| C-reactive protein | Rising level | Useful trend; may be normal in the first hours of illness |
| Lactate | Above 2 mmol/L | Hypoperfusion, sepsis or ischaemia; a normal lactate does not exclude early mesenteric ischaemia |
| Clotting screen | INR, platelets | Anticoagulation, sepsis-related coagulopathy, liver disease |
| Group and save or crossmatch | Blood availability | Request early if surgery or bleeding is likely |
| Blood cultures | Before antibiotics where possible | Essential in suspected typhoid, cholangitis and sepsis |
| Malaria test, sickle status | Where clinically relevant | Common mimics and comorbidities in West Africa |`
        },
        {
          title: `Plain radiographs`,
          content: `An **erect chest radiograph** is quick, cheap and widely available. Free subdiaphragmatic gas confirms a perforated hollow viscus in most cases, but its absence does not exclude perforation: a substantial minority of perforated ulcers show no free gas on an erect film. The patient should ideally sit upright for several minutes before the film to allow gas to rise. If the patient cannot sit up, a left lateral decubitus abdominal film can show free gas over the liver. The chest film also shows pneumonia, effusions and the heart size, which matter for anaesthesia.

A **supine abdominal radiograph** has a limited role. It is useful in suspected bowel obstruction (dilated loops: small bowel centrally with valvulae conniventes crossing the whole width; large bowel peripherally with haustra that do not cross the whole width), sigmoid volvulus (the "coffee bean" or bent inner tube sign arising from the pelvis), and for radio-opaque stones or a foreign body. It is not useful in non-specific pain, and it exposes the patient to radiation without benefit if requested routinely. A useful rule of thumb for dilatation is the 3, 6, 9 rule: small bowel above 3 cm, colon above 6 cm and caecum above 9 cm are considered dilated.`
        },
        {
          title: `Ultrasound and CT`,
          content: `**Ultrasound** is portable, free of radiation and widely available, which makes it particularly valuable in Nigeria. It is the first choice for biliary disease (gallstones, wall thickening, pericholecystic fluid, duct dilatation), gynaecological pathology (ectopic pregnancy, ovarian masses, free fluid in the pouch of Douglas), urological obstruction (hydronephrosis), appendicitis in children, young women and pregnancy, intussusception in children (target sign), aortic aneurysm and free intraperitoneal fluid. The extended focused assessment with sonography for trauma (eFAST) identifies free fluid in trauma. Its weakness is operator dependence and reduced accuracy in obese or gaseous abdomens.

**CT of the abdomen and pelvis with intravenous contrast** is the most accurate single investigation for most acute abdominal conditions in adults where it is available. It confirms or excludes perforation, obstruction and its cause, ischaemia, abscess, pancreatitis complications, diverticulitis and aneurysm rupture, and it changes management in a large proportion of patients. CT angiography is the investigation of choice for suspected acute mesenteric ischaemia. Do not delay CT out of concern about renal function in a patient in whom ischaemia or perforation is suspected; the risk of a missed diagnosis outweighs the risk of contrast-associated kidney injury, and guidance on this varies between radiology bodies. A patient who is haemodynamically unstable should not go to the scanner; they need resuscitation and a senior decision, often directly to theatre.`
        },
        {
          title: `Clinical scores`,
          content: `Scores support, but never replace, clinical judgement.

| Score | Use | Notes |
| --- | --- | --- |
| Alvarado (MANTRELS) | Appendicitis risk | Migration, anorexia, nausea or vomiting, right iliac fossa tenderness, rebound, fever, leucocytosis, left shift; low scores help rule out |
| Appendicitis Inflammatory Response (AIR) and Adult Appendicitis Score | Appendicitis risk stratification | Recommended in the WSES Jerusalem guidelines over Alvarado for stratification |
| Paediatric Appendicitis Score | Children | Supports decisions on imaging and observation |
| qSOFA | Prompt for sepsis | Respiratory rate of 22 or more, altered mentation, systolic pressure of 100 mmHg or less; two or more suggests higher risk. Surviving Sepsis 2021 advises against qSOFA as a single screening tool, so a low score never excludes sepsis |
| Glasgow (Imrie) and APACHE II | Pancreatitis severity | Persistent organ failure defines severe pancreatitis in the revised Atlanta classification |
| Boey score | Perforated peptic ulcer | Shock on admission, delayed presentation beyond 24 hours, major comorbidity |
| P-POSSUM, NELA risk calculator | Risk of death after emergency laparotomy | Guides consent and critical care planning |`
        }
      ]
    },
    {
      title: `Resuscitation and Initial Management`,
      content: `Initial management follows the same sequence regardless of the eventual diagnosis. Use an ABCDE approach, treat what you find as you find it, and reassess repeatedly. The algorithm below is what the house officer should be able to complete within the first hour.

1. Airway and breathing: give oxygen to keep saturation 94–98% (88–92% in patients at risk of hypercapnia); note respiratory rate; consider aspiration risk in the vomiting, obtunded patient.
2. Circulation: insert two large-bore cannulae; draw bloods including blood gas, lactate, cultures and group and save; start fluid resuscitation if there is hypotension, tachycardia, poor perfusion or raised lactate.
3. Disability: check consciousness level and capillary glucose; treat hypoglycaemia.
4. Exposure: examine fully, including hernial orifices and back; record temperature.
5. Give analgesia early, titrated to effect.
6. Give antiemetic, keep the patient nil by mouth if surgery is possible, and insert a nasogastric tube if vomiting or obstructed.
7. Insert a urinary catheter in the shocked or septic patient and monitor hourly urine output, aiming for at least 0.5 mL/kg/hour in adults.
8. Give intravenous antibiotics within one hour if sepsis or peritonitis is suspected.
9. Request targeted imaging and call the senior.
10. Document the findings, the differential diagnosis, the plan and the time of the next review.`,
      subsections: [
        {
          title: `Fluid resuscitation`,
          content: `Use a balanced crystalloid such as Ringer's lactate (Hartmann's solution) or, if unavailable, 0.9% sodium chloride. In adults, give boluses of 250–500 mL over 15 minutes, reassessing heart rate, blood pressure, capillary refill, mental state and urine output after each. The Surviving Sepsis Campaign 2021 guideline suggests at least 30 mL/kg of intravenous crystalloid within the first three hours for sepsis-induced hypoperfusion, while emphasising frequent reassessment; be more cautious in older patients and those with cardiac or renal failure. Persistent hypotension despite adequate fluid needs a senior, critical care review and vasopressors (noradrenaline is first line), and it is an indication for urgent source control.

Replace ongoing losses from vomiting and nasogastric drainage with a balanced crystalloid, and add potassium once urine output is established and the potassium is known. Correct hypokalaemia, which prolongs ileus. In haemorrhagic shock, as in ruptured ectopic pregnancy or trauma, minimise crystalloid, give blood early, activate the hospital's major haemorrhage protocol where one exists, and get the patient to theatre: the operation is the resuscitation.`
        },
        {
          title: `Analgesia does not mask the diagnosis`,
          content: `Withholding analgesia "until the surgeon has seen the patient" is an outdated and unkind practice. Systematic reviews, including a Cochrane review of opioid analgesia in acute abdominal pain, have found that adequate analgesia does not significantly increase diagnostic error or delay the decision to operate. A patient in less pain is easier to examine and often localises tenderness more clearly.

- Paracetamol 1 g IV every 6 hours in adults (15 mg/kg in patients under 50 kg), maximum 4 g per day, reduced in liver disease and low body weight.
- Morphine, titrated intravenously in increments of 1–2 mg every 5 minutes (about 0.1 mg/kg total as an initial guide in adults), with monitoring of sedation and respiratory rate and naloxone available. Reduce doses in older adults and in renal impairment.
- NSAIDs such as diclofenac are effective in renal colic but should be avoided when perforated ulcer, bleeding, dehydration or acute kidney injury is possible, and in late pregnancy.
- Give an antiemetic such as ondansetron 4 mg IV or cyclizine 50 mg IV; avoid metoclopramide in complete mechanical bowel obstruction.

Document the pain score and the examination findings before and after analgesia.`
        },
        {
          title: `Antibiotics`,
          content: `Start intravenous broad-spectrum antibiotics within one hour of recognising sepsis or septic shock, after taking blood cultures if this does not cause delay. For community-acquired intra-abdominal infection, the regimen should cover Gram-negative enteric bacteria and anaerobes. Common choices in Nigerian practice include ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV every 8 hours, or amoxicillin–clavulanate 1.2 g IV every 8 hours; in severe sepsis, healthcare-associated infection or known resistance, piperacillin–tazobactam or a carbapenem may be needed. In suspected typhoid perforation, choose a regimen with activity against Salmonella Typhi, such as ceftriaxone, and consider local resistance data. Always follow your hospital's antibiogram and guideline, because resistance patterns differ widely between institutions.

Antibiotics are not a substitute for source control. A perforation, abscess or gangrenous bowel will not resolve with antibiotics alone, and continuing antibiotics in place of surgery is a common reason for late deaths.

Once adequate source control has been achieved, prolonged courses add little. The STOP-IT randomised trial found that a fixed course of about four days after source control gave outcomes similar to longer courses guided by resolution of fever and leucocytosis, and the WSES guidelines support short courses in this setting. Persistent fever or a rising white count after a short course should prompt a search for an undrained collection rather than an automatic change of antibiotic. Uncomplicated appendicitis or cholecystitis removed early often needs no post-operative antibiotics at all; follow the senior's plan and the local guideline.`
        },
        {
          title: `Nasogastric tube, catheter and other measures`,
          content: `- **Nasogastric tube**: insert a wide-bore tube (for example 16 Fr in adults) in bowel obstruction, persistent vomiting, generalised peritonitis and before emergency laparotomy. It decompresses the stomach, reduces aspiration risk and allows measurement of losses. Confirm position by aspirate pH or radiograph according to local policy.
- **Urinary catheter**: allows hourly urine output measurement in shocked or septic patients and before laparotomy; it is the cheapest and most widely available measure of organ perfusion.
- **Nil by mouth**: appropriate when surgery is likely; avoid prolonged unnecessary fasting in patients who will not need an operation.
- **Venous thromboembolism prophylaxis**: assess risk; use mechanical prophylaxis and low molecular weight heparin unless there is bleeding or imminent surgery requiring it to be timed with anaesthesia.
- **Glycaemic control, electrolytes and regular observations** with a clear escalation threshold.`
        }
      ]
    },
    {
      title: `The Major Syndromes of the Acute Abdomen`,
      content: `Once the patient is being resuscitated, the next task is to place the clinical picture into one of the recognisable syndromes. This determines the investigations needed and the urgency of surgery. The syndromes overlap: an obstructed hernia may strangulate and perforate, and appendicitis may progress to generalised peritonitis. The table summarises the patterns.

| Syndrome | Typical picture | First investigations | Usual direction |
| --- | --- | --- | --- |
| Generalised peritonitis | Severe constant pain, lying still, rigidity, tachycardia | Erect chest radiograph, lactate, CT if stable | Resuscitate and operate |
| Bowel obstruction | Colic, vomiting, distension, constipation | Abdominal radiograph, electrolytes, CT | Drip and suck, or operate if strangulation or hernia |
| Mesenteric ischaemia | Pain out of proportion, atrial fibrillation, acidosis | Lactate, CT angiography | Urgent revascularisation or resection |
| Localised inflammation | Gradual pain, fever, localised tenderness | Ultrasound or CT, inflammatory markers | Antibiotics, timely surgery or drainage |
| Intra-abdominal haemorrhage | Shock, pallor, distension, shoulder tip pain | Pregnancy test, ultrasound or eFAST, crossmatch | Blood and immediate surgery |`,
      subsections: [
        {
          title: `Generalised peritonitis and perforation`,
          content: `Perforated peptic ulcer classically presents with sudden severe epigastric pain that rapidly becomes generalised, a rigid abdomen and free gas on the erect chest radiograph. There may be a history of dyspepsia or NSAID use, but often there is none. Typhoid ileal perforation typically follows one to three weeks of fever, headache, malaise and sometimes diarrhoea, with sudden worsening of abdominal pain and distension; the patient is frequently a child or young adult who is severely septic, and free gas may be absent. Other causes include perforated appendicitis, perforated diverticulitis, perforated colonic cancer, ischaemic bowel, trauma and iatrogenic perforation after unsafe abortion or endoscopy.

Management is resuscitation, antibiotics, nasogastric decompression and urgent laparotomy (or laparoscopy where expertise exists) for source control and peritoneal lavage. Non-operative management of a sealed perforated ulcer is used in carefully selected stable patients in some centres, but this is a senior decision and requires close monitoring. The intern's role is to recognise the picture early and make sure that the patient reaches theatre resuscitated, consented and with blood available.`
        },
        {
          title: `Bowel obstruction`,
          content: `The four cardinal features are colicky abdominal pain, vomiting, abdominal distension and absolute constipation. High small bowel obstruction produces early vomiting and little distension; distal and large bowel obstruction produce marked distension and late or faeculent vomiting. In adults in West Africa, obstructed external hernias, adhesions and sigmoid volvulus are leading causes; colorectal cancer is an important cause in older adults; intussusception is the classic cause in infants.

Look for features of strangulation, which mandate urgent surgery: constant rather than colicky pain, fever, tachycardia, localised tenderness or peritonism, a tender irreducible hernia, raised lactate and leucocytosis. No single feature is reliable, and CT signs of reduced bowel wall enhancement, mesenteric oedema or closed-loop obstruction are important where CT is available.

Adhesive small bowel obstruction without signs of strangulation can usually be managed non-operatively with "drip and suck": intravenous fluids, nasogastric decompression and electrolyte correction. The Bologna guidelines support a water-soluble contrast challenge (such as Gastrografin) to predict which patients will settle; contrast reaching the colon within 24 hours predicts resolution. Failure to improve within about 72 hours, or any sign of strangulation, is an indication for surgery. An obstructed hernia, by contrast, needs urgent operation and must not be managed conservatively. Forceful manual reduction (taxis) of a tender irreducible hernia is dangerous: it can return gangrenous bowel to the abdomen or produce reduction en masse, in which the sac and its constricted contents are pushed back together and the obstruction persists unseen. Sigmoid volvulus without peritonitis or gangrene is usually decompressed first by rigid or flexible sigmoidoscopy and flatus tube, followed by planned resection because recurrence is common; gangrene or peritonitis require laparotomy.`
        },
        {
          title: `Acute mesenteric ischaemia`,
          content: `This is the condition most often missed, and it carries a high mortality. Causes include arterial embolism (classically from atrial fibrillation), arterial thrombosis on atherosclerotic disease, non-occlusive ischaemia in low flow states such as cardiogenic shock, and mesenteric venous thrombosis in hypercoagulable states. The classic presentation is severe, constant central abdominal pain that is out of proportion to the abdominal findings, often with vomiting or diarrhoea. Peritonism appears only when full-thickness infarction has occurred.

Rising lactate and metabolic acidosis are supportive, but early in the disease they may be normal. CT angiography is the investigation of choice. Management involves resuscitation, heparin anticoagulation unless contraindicated, broad-spectrum antibiotics and urgent senior surgical, and where available vascular or interventional radiology, involvement for revascularisation and resection of non-viable bowel, often with a planned second-look laparotomy. Any older patient with atrial fibrillation and severe abdominal pain with few signs should prompt immediate senior review.`
        },
        {
          title: `Localised inflammatory conditions`,
          content: `- **Acute appendicitis**: periumbilical pain migrating to the right iliac fossa, anorexia, nausea, low-grade fever and localised tenderness. Diagnosis is clinical, supported by scores and imaging. Appendicectomy remains standard treatment; antibiotic-first management for uncomplicated appendicitis is supported by trials and guidelines for selected patients, but recurrence occurs in a proportion and the decision is a senior one. Perforation is commoner in children, older adults and late presenters.
- **Acute cholecystitis**: constant right upper quadrant pain for more than a few hours, fever, Murphy's sign and ultrasound evidence. Treat with fluids, analgesia and antibiotics; early laparoscopic cholecystectomy is preferred where available. Jaundice, fever and rigors suggest cholangitis, which needs urgent biliary drainage.
- **Acute pancreatitis**: severe epigastric pain radiating to the back, vomiting, amylase or lipase above three times normal. Gallstones and alcohol are the commonest causes. The 2012 revised Atlanta classification grades severity as mild (no organ failure), moderately severe (transient organ failure under 48 hours or local complications) and severe (persistent organ failure beyond 48 hours). Management is supportive: goal-directed fluids, analgesia, early enteral feeding and avoidance of prophylactic antibiotics unless infection is proven. Surgery is not the initial treatment.
- **Diverticulitis**: left iliac fossa pain and fever in older adults; less common in West Africa than in Western populations. Uncomplicated cases are treated medically; abscesses may be drained and perforation with generalised peritonitis needs surgery.
- **Pelvic inflammatory disease and tubo-ovarian abscess**: bilateral lower abdominal pain, fever, discharge and cervical excitation; managed with the gynaecology team.`
        },
        {
          title: `Intra-abdominal haemorrhage`,
          content: `Ruptured ectopic pregnancy presents with lower abdominal pain, amenorrhoea or abnormal bleeding, shoulder tip pain, fainting and signs of shock in a woman of reproductive age with a positive pregnancy test. It requires immediate resuscitation, blood and laparotomy or laparoscopy by the gynaecology team; never send a shocked patient to a distant scan room. Ruptured abdominal aortic aneurysm presents with abdominal or back pain, collapse and a pulsatile mass in an older adult; permissive hypotension (avoiding overzealous fluid while maintaining consciousness) and immediate transfer for repair are needed. Splenic and hepatic injury follow trauma, which may be minor in patients with an enlarged spleen from malaria or haemoglobinopathy. Spontaneous bleeding from hepatocellular carcinoma, which is common in West Africa, can present as an acute abdomen with shock in a patient with chronic liver disease.`
        }
      ]
    },
    {
      title: `The Decision to Operate and Preparing for Theatre`,
      content: `The decision to operate is a senior one, but the intern should understand it and prepare the patient so that no time is lost once it is made. Broadly, surgery is indicated when there is a source of contamination or bleeding that must be controlled, bowel that is or may be non-viable, or a condition known to need an operation.

- Generalised peritonitis, or free gas with a clinical picture of perforation
- Bowel obstruction with signs of strangulation, a closed loop, an obstructed hernia, or failure of non-operative management
- Suspected or confirmed acute mesenteric ischaemia
- Intra-abdominal haemorrhage with instability, including ruptured ectopic pregnancy and ruptured aneurysm
- Appendicitis in most patients, and complicated cholecystitis or cholangitis not controlled by other means
- Abdominal trauma with peritonitis, evisceration, haemodynamic instability or most gunshot wounds
- An unexplained deteriorating abdomen with sepsis, after imaging if the patient is stable enough

When the diagnosis is uncertain but the patient is stable, a period of active observation with repeated examination by the same clinician, or imaging, is reasonable. When the patient is unstable with peritonitis, imaging should not delay surgery.`,
      subsections: [
        {
          title: `Preparing the patient for emergency laparotomy`,
          content: `1. Continue resuscitation; aim for adequate perfusion before induction, but do not delay source control in the hope of achieving normal physiology in a patient with ongoing sepsis or bleeding.
2. Ensure blood is grouped and crossmatched, with units available according to the expected procedure and haemoglobin.
3. Correct coagulopathy where possible and hold anticoagulants, following senior and haematology advice.
4. Confirm nasogastric tube, urinary catheter and the latest observations, fluid balance and results.
5. Complete a risk assessment such as P-POSSUM or the NELA calculator if available, and document the predicted risk.
6. Inform the anaesthetist and theatre team early, giving the urgency category and relevant comorbidities, including the time of the last oral intake.
7. Request a critical care bed for high-risk patients; UK emergency laparotomy standards recommend consultant surgeon and anaesthetist presence and post-operative critical care when predicted mortality is 5% or more, although local thresholds depend on bed availability.
8. Give the first dose of antibiotics if not already given, and plan timing of further doses during prolonged surgery.
9. Mark the side where relevant (for example, a hernia), complete the surgical safety checklist and ensure the consent form is valid.`
        },
        {
          title: `Consent and communication`,
          content: `Consent for emergency abdominal surgery should be taken by someone competent to perform the procedure or with adequate training, usually the registrar or consultant. The intern can help by explaining the situation to the family, documenting what was discussed and ensuring an interpreter is present when needed. The discussion should include the likely findings, the possibility of a stoma, the risk of death and serious complications, the possibility of needing intensive care and further operations, and the alternatives, including non-operative and palliative approaches in frail patients with very high predicted mortality. In Nigeria, many families need time to raise funds for surgery and blood; escalate early to the senior and the hospital's social welfare unit where available, so that financial processes run in parallel with resuscitation rather than delaying surgery.`
        },
        {
          title: `Operative principles every intern should know`,
          content: `- **Incision**: midline laparotomy gives access to the whole abdomen when the diagnosis is uncertain; targeted incisions (gridiron or Lanz for appendicitis, right subcostal for gallbladder) are used when the diagnosis is clear. Laparoscopy is increasingly used for appendicitis, perforated ulcer and diagnostic uncertainty where expertise and equipment exist.
- **Source control**: closing the perforation (for example, omental patch repair of a duodenal ulcer, primary closure or resection for typhoid perforation), resecting non-viable bowel, reducing and repairing a hernia, or draining an abscess.
- **Peritoneal lavage** with warm saline to remove contamination.
- **Assessing bowel viability**: colour, peristalsis, mesenteric pulsation and bleeding from cut edges; doubtful bowel may be wrapped in warm packs and reassessed, or left for a planned second look.
- **Anastomosis or stoma**: in the presence of shock, gross faecal contamination, malnutrition or late presentation, a stoma or exteriorisation is often safer than a primary anastomosis.
- **Damage control surgery**: in the physiologically exhausted patient (acidosis, hypothermia and coagulopathy, the so-called lethal triad), the surgeon controls bleeding and contamination quickly, leaves the abdomen temporarily closed or open, and returns after resuscitation in intensive care.`
        }
      ]
    },
    {
      title: `Complications and Their Management`,
      content: `Complications arise from the disease itself, from delay and from surgery. The intern on the ward is usually the first to notice them, so knowing the expected course and the warning signs is part of safe practice.

| Complication | Typical timing | Warning signs | First actions |
| --- | --- | --- | --- |
| Septic shock and multiorgan failure | Presentation or early post-operative | Hypotension, oliguria, confusion, rising lactate | Fluids, cultures, antibiotics review, critical care, look for a source |
| Acute kidney injury | First 48 hours | Falling urine output, rising creatinine | Fluid assessment, stop nephrotoxins, catheter, monitor potassium |
| Post-operative ileus | Days 1–5 | Distension, vomiting, no flatus | NG tube, correct potassium and magnesium, reduce opioids, exclude obstruction |
| Wound infection | Days 4–10 | Erythema, discharge, fever | Open and drain, swab, antibiotics if cellulitis |
| Intra-abdominal abscess | Days 5–14 | Swinging fever, ileus, diarrhoea, pain | Ultrasound or CT, drainage, antibiotics |
| Anastomotic leak or enterocutaneous fistula | Days 3–10 | Tachycardia, peritonism, faeculent drain fluid | Senior review urgently, resuscitation, imaging, often reoperation |
| Wound dehiscence or burst abdomen | Days 5–10 | Serosanguineous wound discharge, then evisceration | Cover with warm saline swabs, fluids, call senior, theatre |
| Venous thromboembolism | Any time | Leg swelling, chest pain, hypoxia | Imaging and anticoagulation per protocol |
| Hospital-acquired pneumonia | Days 2–5 | Fever, cough, hypoxia | Physiotherapy, sputum culture, antibiotics |
| Abdominal compartment syndrome | First 72 hours | Tense abdomen, rising airway pressure, oliguria | Measure bladder pressure, decompress, senior and critical care |`,
      subsections: [
        {
          title: `Recognising the deteriorating patient`,
          content: `Persistent or new tachycardia is the most consistent early sign of an intra-abdominal complication such as a leak or abscess. A patient who is not progressing as expected, whose pain is increasing rather than decreasing, who develops new confusion or oliguria, or whose inflammatory markers rise again after an initial fall must be reviewed by the senior and usually imaged. Do not attribute tachycardia to pain or anxiety without excluding sepsis and bleeding. Early warning scores, regular fluid balance charts and a low threshold for escalation are the practical safeguards.`
        },
        {
          title: `Intra-abdominal hypertension`,
          content: `Massive fluid resuscitation, bowel oedema, ileus and abdominal closure under tension can raise intra-abdominal pressure. Sustained pressure of 12 mmHg or more defines intra-abdominal hypertension, and sustained pressure above 20 mmHg with new organ dysfunction defines abdominal compartment syndrome in the World Society of the Abdominal Compartment Syndrome consensus definitions. Pressure is measured through the urinary catheter with a transducer zeroed at the mid-axillary line, after instilling no more than 25 mL of sterile saline into the bladder, with the patient supine and the reading taken at end-expiration. Where no transducer is available, a simple saline manometer column connected to the catheter tubing gives a usable estimate (1 mmHg is about 1.36 cmH2O). Management includes nasogastric and rectal decompression, sedation, avoiding excess fluid and, if organ dysfunction persists, surgical decompression.`
        },
        {
          title: `Prognosis`,
          content: `Prognosis depends on the underlying cause, the patient's age and comorbidity, the delay before treatment and the physiological state at operation. Uncomplicated appendicitis and cholecystitis have very low mortality. Generalised faecal peritonitis, typhoid perforation with delayed presentation, acute mesenteric ischaemia and ruptured aneurysm carry high mortality, and outcomes in sub-Saharan African series are generally worse than in high-income settings because of late presentation and limited critical care. The factors that most consistently predict death are shock at presentation, delay to surgery, advanced age, organ failure and malnutrition. The modifiable ones are those under our control at the front door: time to antibiotics, time to resuscitation and time to source control.`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `The general principles apply to every patient, but certain groups present atypically, deteriorate faster or need different investigations and drug choices. Missing a diagnosis is most likely in these groups.`,
      subsections: [
        {
          title: `Children`,
          content: `Children often cannot describe their pain, and signs may be difficult to elicit in a frightened child. Watch the child play, walk or hop; a child who will happily jump on the spot is unlikely to have peritonitis. Examine with a parent present and distract the child. Common causes vary with age.

| Age group | Important surgical causes | Important non-surgical causes |
| --- | --- | --- |
| Neonates | Malrotation with volvulus (bilious vomiting), necrotising enterocolitis, Hirschsprung's disease, atresias | Sepsis |
| Infants | Intussusception, incarcerated inguinal hernia, pyloric stenosis (non-bilious projectile vomiting) | Gastroenteritis, urinary infection |
| Older children | Appendicitis, typhoid perforation, Meckel's diverticulum, testicular and ovarian torsion | Mesenteric adenitis, constipation, pneumonia, sickle cell crisis, diabetic ketoacidosis |

**Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise** and needs immediate surgical referral. Intussusception classically presents with episodic inconsolable crying with drawing up of the legs, vomiting, pallor between episodes and redcurrant jelly stool, but the full triad is often absent; ultrasound shows a target lesion. Children dehydrate quickly: calculate fluid volumes by weight. For shock, many guidelines now use boluses of 10 mL/kg of balanced crystalloid with reassessment, although some older guidance recommends 20 mL/kg; follow your local paediatric protocol, and be cautious in malnourished children. Analgesia and antibiotic doses are weight-based, and a paediatric team should be involved early.`
        },
        {
          title: `Older adults`,
          content: `Older people present later, with less pain, less fever, a lower white count and fewer peritoneal signs, yet have more serious disease and higher mortality. Confusion, falls, reduced mobility or "off legs" may be the only presenting features. Mesenteric ischaemia, ruptured aneurysm, perforated diverticulitis, colorectal cancer, strangulated femoral hernia, sigmoid volvulus and myocardial infarction are all more likely. Medications such as beta blockers blunt the tachycardic response, and corticosteroids and NSAIDs mask signs. Use a lower threshold for imaging and senior review, check the ECG and lactate, and assess frailty, because frailty predicts outcome after emergency laparotomy independently of age. Discuss goals of care honestly and early, including whether surgery is in the patient's interest.`
        },
        {
          title: `Pregnancy`,
          content: `Abdominal pain in pregnancy needs to be considered in two groups of causes: those related to the pregnancy (ectopic pregnancy, miscarriage, placental abruption, uterine rupture, chorioamnionitis, severe pre-eclampsia with liver involvement) and those unrelated to it (appendicitis, cholecystitis, pancreatitis, obstruction, pyelonephritis, ovarian torsion). Appendicitis is the commonest non-obstetric surgical emergency in pregnancy. The enlarging uterus is traditionally taught to displace the appendix upwards and laterally, so pain and tenderness may be in the right flank or upper quadrant in later pregnancy (although right lower quadrant pain remains the commonest presentation in most series), and physiological leucocytosis makes blood counts less reliable.

Involve the obstetric team early. Position the patient in left lateral tilt after about 20 weeks' gestation to avoid aortocaval compression. Ultrasound is the first imaging test; MRI without gadolinium is preferred where available if ultrasound is inconclusive; and a necessary CT or plain radiograph should not be withheld because of fear of radiation when the mother's life is at risk, since the fetal dose from a single study is usually well below thresholds associated with harm. Delay in diagnosing appendicitis in pregnancy increases the risk of perforation, which is associated with fetal loss. Avoid NSAIDs in late pregnancy, and give anti-D immunoglobulin to rhesus-negative women where indicated.`
        },
        {
          title: `Immunocompromised and sickle cell patients`,
          content: `Patients with advanced HIV disease, those on chemotherapy, transplant recipients and those on long-term corticosteroids may have minimal signs despite perforation or abscess. Consider opportunistic causes such as cytomegalovirus colitis, tuberculosis, lymphoma and neutropenic enterocolitis. Image early.

In sickle cell disease, vaso-occlusive abdominal crises are common and can closely mimic a surgical abdomen. Clues to a crisis include a known diagnosis, a similar previous episode, accompanying bone pain and response to analgesia and hydration. However, patients with sickle cell disease also develop genuine surgical conditions, including gallstone disease from chronic haemolysis, splenic sequestration or infarction, and appendicitis. Persistent localised signs, peritonism, fever or failure to settle with standard crisis management require surgical review and imaging, and the haematology team should be involved before any operation.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals, and particularly general and secondary hospitals, have intermittent access to CT, limited laboratory services at night, scarce blood and few critical care beds. Good clinical practice adapts to these constraints rather than abandoning standards.

- **Clinical assessment and repeated examination** remain the most powerful diagnostic tools. Re-examine at defined intervals, ideally by the same clinician, and record findings each time.
- **Bedside ultrasound** by trained clinicians can identify free fluid, gallstones, hydronephrosis, intussusception, ectopic pregnancy and aortic aneurysm without a radiologist.
- **The erect chest radiograph and plain abdominal film** answer the most important questions about perforation and obstruction when CT is not available.
- **Basic laboratory tests** (haemoglobin, packed cell volume, urine pregnancy test, urinalysis, glucose, electrolytes where available, malaria test) are often sufficient to start management.
- **Blood conservation**: identify donors early through family, use group-specific blood where crossmatched blood is delayed according to local policy, and avoid unnecessary transfusion.
- **Antibiotic stewardship**: use the hospital's guideline, start appropriate empirical cover quickly, send cultures where possible, and stop or narrow therapy once source control is achieved.
- **Referral**: when a patient needs care that the hospital cannot provide, refer early, resuscitate before and during transfer, send a written summary and investigations with the patient, and communicate directly with the receiving team.`,
      subsections: [
        {
          title: `Late presentation and its consequences`,
          content: `A patient who arrives several days into an illness may already be severely dehydrated, hypokalaemic, malnourished and septic. Resuscitation is likely to need more fluid, more careful electrolyte replacement and earlier critical care input. Operative findings are more likely to include gangrenous bowel, multiple perforations (typical of typhoid) and gross contamination, and a stoma or staged surgery is often safer. Counsel the family realistically about the risk of complications and death. Ask without judgement about herbal remedies, abdominal massage and enemas, which may have caused additional harm, and record them.`
        },
        {
          title: `Financial and system barriers`,
          content: `Out-of-pocket payment remains common, and families may have to buy drugs, fluids, catheters and blood before treatment can proceed. Delay at this stage is a recognised contributor to poor outcomes. The intern can help by writing complete prescriptions and requests at once rather than piecemeal, by alerting the senior and the hospital's emergency or welfare mechanisms where they exist, and by ensuring that life-saving resuscitation is never delayed while payment is arranged. Hospitals with emergency drug packs or deferred payment schemes for emergencies should use them for exactly these patients.`
        }
      ]
    },
    {
      title: `Putting It Together: Reassessment, Documentation and Handover`,
      content: `The acute abdomen is managed by cycles of assessment, intervention and reassessment. A patient whose diagnosis is uncertain at admission is often clearer after six hours of fluids, analgesia and observation, and the commonest path to disaster is a patient admitted with "abdominal pain for observation" who is not actually observed.

A good admission note for an acute abdomen includes the time seen, the history of the pain and associated symptoms, the menstrual history and pregnancy test result, a full set of observations and early warning score, the findings on chest, abdominal, hernial and rectal examination, the results available, a ranked differential diagnosis, the treatment started with times (fluids, antibiotics, analgesia), the investigations requested, the senior informed and their advice, and a clear plan with a time for the next review. Fluid balance charts, observation charts and nasogastric drainage should be started at the same time.

At handover, highlight every patient with an undiagnosed acute abdomen, every patient awaiting theatre, and every patient whose condition could change overnight. State what would trigger escalation, such as a rise in heart rate above a given threshold, a fall in urine output, new peritonism or a lactate result. The night team should know exactly who they are worried about and why.`,
      subsections: [
        {
          title: `A practical first-hour checklist`,
          content: `1. Observations and early warning score recorded; oxygen if needed.
2. Two cannulae; bloods including gas, lactate, cultures, group and save.
3. Fluids started and response reassessed.
4. Analgesia and antiemetic given and their effect documented.
5. Pregnancy test in every woman of reproductive age.
6. Chest, abdomen, hernial orifices, genitalia and rectum examined.
7. ECG and glucose checked where indicated.
8. Antibiotics given if sepsis or peritonitis suspected.
9. NG tube and catheter if obstructed, septic or theatre likely.
10. Imaging requested appropriately and senior informed, with a time for reassessment.`
        }
      ]
    }
  ],

  keyPoints: [
    `The acute abdomen is a clinical situation, not a diagnosis; the first priorities are to recognise the sick patient and start resuscitation, before the diagnosis is known`,
    `Visceral pain is dull and midline; somatic pain from parietal peritoneum is sharp and localised; this explains migration of appendicitis pain and referred shoulder tip pain`,
    `Think in mechanisms: inflammation, perforation, obstruction, ischaemia and haemorrhage, and always add medical mimics such as myocardial infarction, diabetic ketoacidosis, pneumonia and sickle cell crisis`,
    `Every woman of reproductive age needs a pregnancy test; a positive test with abdominal pain is an ectopic pregnancy until proven otherwise`,
    `Examine the hernial orifices in every patient with an acute abdomen, especially in bowel obstruction, and examine the testes in males with lower abdominal pain`,
    `Adequate analgesia, including titrated intravenous morphine, does not mask the diagnosis or delay the decision to operate`,
    `Give broad-spectrum intravenous antibiotics within one hour of recognising sepsis, but remember that antibiotics never replace source control`,
    `An erect chest radiograph detects free gas in most perforations, but a normal film does not exclude perforation; CT is the most accurate single test in stable adults`,
    `Pain out of proportion to the signs, especially with atrial fibrillation, is acute mesenteric ischaemia until proven otherwise; a normal lactate does not exclude it`,
    `Bowel obstruction with constant pain, fever, tachycardia, peritonism or an irreducible hernia suggests strangulation and needs urgent surgery`,
    `Older adults, children, pregnant women and immunocompromised patients present atypically and have a higher risk of missed diagnoses`,
    `In West Africa, late presentation, typhoid perforation, obstructed hernias, sigmoid volvulus and ruptured ectopic pregnancy shape the case mix; the intern's job is to prevent any further delay after arrival`
  ],

  examTips: [
    `Be able to explain the embryological basis of visceral pain (foregut epigastric, midgut periumbilical, hindgut suprapubic) and use it to explain the migration of appendicitis pain`,
    `Know the radiological rules: free gas under the diaphragm on an erect chest film, the 3, 6, 9 rule for bowel dilatation, and the coffee bean sign of sigmoid volvulus`,
    `Learn the features of strangulation in bowel obstruction and the indications for urgent laparotomy; examiners frequently ask why an obstructed hernia must not be managed conservatively`,
    `Know the revised Atlanta classification of acute pancreatitis severity and why surgery is not the initial treatment`,
    `In OSCEs, always mention the pregnancy test, hernial orifices, rectal examination with a chaperone, early analgesia and early senior escalation; these are the commonly marked omissions`,
    `Be ready to describe the clinical course of typhoid ileal perforation and its operative management, because it is a characteristic West African examination topic`,
    `Know at least two scoring systems relevant to the acute abdomen, such as Alvarado or AIR for appendicitis and qSOFA for sepsis, and their limitations`
  ],

  clinicalPearls: [
    `A patient lying perfectly still is peritonitic; a patient who cannot stop moving has colic. Watch before you touch`,
    `Ask the patient to cough before you palpate: pain on coughing is a gentle, reliable sign of peritonism and spares the patient deep rebound testing`,
    `Severe pain with a soft abdomen is not reassuring; in an older patient with atrial fibrillation it is mesenteric ischaemia until proven otherwise`,
    `A small femoral hernia hides in the groin crease of older women; look and feel below and lateral to the pubic tubercle in every case of small bowel obstruction`,
    `Persistent tachycardia after abdominal surgery is a leak, abscess or bleed until proven otherwise; do not blame pain or anxiety`,
    `Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise and needs immediate surgical review`,
    `A week of fever and headache before sudden abdominal pain in a young Nigerian patient should make you think of typhoid perforation even when free gas is absent`,
    `Re-examine the uncertain abdomen yourself at a stated time; the second examination is often more informative than the first and is the cheapest test available`
  ],

  commonMistakes: [
    `Delaying fluids, antibiotics or senior review while waiting for blood results or imaging in a patient who is clearly septic or peritonitic`,
    `Withholding analgesia until the surgeon has seen the patient, which is unkind and makes examination harder without improving diagnostic accuracy`,
    `Forgetting the pregnancy test, or accepting a negative history of pregnancy instead of testing`,
    `Failing to examine the hernial orifices, genitalia and rectum, and missing a strangulated hernia or testicular torsion`,
    `Treating a normal erect chest radiograph, a normal white count or a normal lactate as excluding perforation, sepsis or ischaemia`,
    `Labelling pain as non-specific abdominal pain, gastritis or a sickle cell crisis without actively excluding surgical causes and arranging reassessment`,
    `Sending a haemodynamically unstable patient to a distant CT scanner or ultrasound room instead of resuscitating and calling the senior for theatre`,
    `Continuing antibiotics in place of source control for perforation, abscess or gangrenous bowel`
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Silen W. Cope's Early Diagnosis of the Acute Abdomen. 22nd ed. New York: Oxford University Press; 2010.`,
    `Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery. 2020;15:27.`,
    `Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines for management of intra-abdominal infections. World Journal of Emergency Surgery. 2017;12:29.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Critical Care Medicine. 2021;49(11):e1063–e1143.`,
    `Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World Journal of Emergency Surgery. 2018;13:24.`,
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database of Systematic Reviews. 2011;(1):CD005660.`,
    `Gans SL, Pols MA, Stoker J, Boermeester MA. Guideline for the diagnostic pathway in patients with acute abdominal pain. Digestive Surgery. 2015;32(1):23–31.`,
    `Alvarado A. A practical score for the early diagnosis of acute appendicitis. Annals of Emergency Medicine. 1986;15(5):557–564.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Medicine. 2013;39(7):1190–1206.`,
    `Peden CJ, Aggarwal G, Aitken RJ, et al. Guidelines for perioperative care for emergency laparotomy: Enhanced Recovery After Surgery (ERAS) Society recommendations. Part 1: preoperative: diagnosis, rapid assessment and optimization. World Journal of Surgery. 2021;45(5):1272–1290.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. New England Journal of Medicine. 2015;372(21):1996–2005.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `National Institute for Health and Care Excellence. Ectopic pregnancy and miscarriage: diagnosis and initial management (NICE guideline NG126). London: NICE; 2019, updated 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 32-year-old man presents with sudden severe epigastric pain that began three hours ago and is now generalised. He lies still, his pulse is 118 per minute, blood pressure 100/64 mmHg, and his abdomen is rigid. He takes diclofenac for back pain. What is the most appropriate immediate step?`,
      options: [
        `Arrange an abdominal ultrasound and review him after the result`,
        `Withhold analgesia until the surgical registrar has examined him`,
        `Start oxygen, IV access with bloods, fluid boluses, analgesia, IV antibiotics and an erect chest radiograph, and call the senior surgeon now`,
        `Give a proton pump inhibitor and observe on the ward overnight`,
        `Request a CT scan and keep him nil by mouth without further treatment until it is reported`
      ],
      correctAnswer: 2,
      explanation: `Sudden generalised pain, rigidity and tachycardia in an NSAID user strongly suggest a perforated peptic ulcer with early shock. Resuscitation, analgesia, antibiotics, an erect chest film and immediate senior review should proceed together. Waiting for ultrasound or CT before treatment delays resuscitation and source control. Withholding analgesia is unnecessary and unkind. A proton pump inhibitor with ward observation ignores generalised peritonitis, which needs surgery.`
    },
    {
      id: 'q2',
      question: `A 26-year-old woman has lower abdominal pain, dizziness and right shoulder tip pain. Her last menstrual period was seven weeks ago. Pulse is 124 per minute, blood pressure 82/50 mmHg, and she is pale with a tender, distended lower abdomen. What is the most likely diagnosis?`,
      options: [
        `Ruptured ectopic pregnancy`,
        `Acute appendicitis`,
        `Pelvic inflammatory disease`,
        `Torsion of an ovarian cyst`,
        `Acute pyelonephritis`
      ],
      correctAnswer: 0,
      explanation: `Amenorrhoea, lower abdominal pain, shoulder tip pain from blood irritating the diaphragm, and haemorrhagic shock in a woman of reproductive age indicate a ruptured ectopic pregnancy. She needs immediate resuscitation with blood and urgent surgery by gynaecology. Appendicitis and pelvic inflammatory disease cause fever and localised pain rather than profound shock. Ovarian torsion causes sudden pain and vomiting but rarely haemorrhagic shock. Pyelonephritis causes loin pain and fever.`
    },
    {
      id: 'q3',
      question: `A 74-year-old woman presents with two days of colicky central abdominal pain, vomiting and distension. She has never had an abdominal operation. On examination there is a small, tender, irreducible lump below and lateral to the left pubic tubercle. What is the most appropriate management?`,
      options: [
        `Nasogastric decompression and IV fluids for 72 hours before deciding on surgery`,
        `Water-soluble contrast challenge to predict resolution`,
        `Attempt forceful reduction of the lump in the emergency department and discharge`,
        `Resuscitate and arrange urgent surgery for an obstructed femoral hernia`,
        `Colonoscopy to exclude a colonic tumour`
      ],
      correctAnswer: 3,
      explanation: `A tender irreducible lump below and lateral to the pubic tubercle in an older woman with small bowel obstruction is an obstructed femoral hernia, which carries a high risk of strangulation and needs urgent surgery after resuscitation. Conservative drip and suck and contrast challenges are used for adhesive obstruction, not obstructed hernias. Forceful reduction risks reducing gangrenous bowel. Colonoscopy is irrelevant to small bowel obstruction caused by a hernia.`
    },
    {
      id: 'q4',
      question: `A 68-year-old man with atrial fibrillation, not anticoagulated, has six hours of severe central abdominal pain. He is distressed and needs repeated morphine, but his abdomen is soft with only mild tenderness. Lactate is 1.8 mmol/L. What is the most appropriate next step?`,
      options: [
        `Reassure him that the normal lactate excludes serious pathology and treat as gastroenteritis`,
        `Urgent senior review and CT angiography for suspected acute mesenteric ischaemia`,
        `Supine abdominal radiograph and review in the morning`,
        `Upper gastrointestinal endoscopy the next day`,
        `Discharge with oral analgesia and follow-up in clinic`
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion to abdominal signs in a patient with atrial fibrillation is acute mesenteric ischaemia until proven otherwise. CT angiography and urgent senior review are needed because delay leads to bowel infarction. Lactate may be normal early in ischaemia, so it cannot be used to exclude the diagnosis. A plain film is insensitive and waiting until morning loses viable bowel. Endoscopy or discharge would miss a lethal condition.`
    },
    {
      id: 'q5',
      question: `A house officer is asked to see a 40-year-old man with acute abdominal pain who is screaming in distress. The nurse suggests waiting for the surgeon to examine him before giving any analgesia so that signs are not masked. What is the best response?`,
      options: [
        `Agree, because opioids abolish peritoneal signs and cause missed diagnoses`,
        `Give only oral paracetamol until a diagnosis is reached`,
        `Give intramuscular pethidine as a single dose after the surgeon's review`,
        `Give an NSAID only, since opioids are contraindicated in the acute abdomen`,
        `Give titrated intravenous opioid analgesia now, documenting examination findings before and after`
      ],
      correctAnswer: 4,
      explanation: `Systematic reviews show that adequate analgesia, including intravenous opioids, does not significantly increase diagnostic error or delay the decision to operate, and a comfortable patient is easier to examine. Titrated intravenous morphine with documentation is correct. Withholding analgesia or delaying it until review is unkind and outdated. Oral paracetamol alone is inadequate for severe pain. NSAIDs can be harmful in perforation, bleeding or acute kidney injury, and opioids are not contraindicated.`
    },
    {
      id: 'q6',
      question: `A 19-year-old student had fever, headache and malaise for ten days and was treated at a chemist for malaria. Today he developed sudden worsening abdominal pain and distension. Pulse is 130 per minute, temperature 39.2 °C and the abdomen is diffusely tender and rigid. The erect chest radiograph shows no free gas. What is the most likely diagnosis?`,
      options: [
        `Severe malaria with splenomegaly`,
        `Typhoid ileal perforation with generalised peritonitis`,
        `Acute pancreatitis`,
        `Uncomplicated acute gastroenteritis`,
        `Mesenteric adenitis`
      ],
      correctAnswer: 1,
      explanation: `A prodrome of fever, headache and malaise for over a week followed by sudden abdominal pain, rigidity and sepsis in a young West African patient is typical of typhoid ileal perforation. Free gas is frequently absent and does not exclude perforation. He needs resuscitation, antibiotics active against Salmonella Typhi and urgent laparotomy. Malaria does not cause rigidity. Pancreatitis rarely follows a febrile prodrome like this. Gastroenteritis and mesenteric adenitis do not produce generalised peritonitis.`
    },
    {
      id: 'q7',
      question: `A 45-year-old man has two previous laparotomies and presents with colicky pain, vomiting and distension. He is afebrile, pulse 88 per minute, with a soft, mildly tender abdomen and no hernias. Radiographs show dilated small bowel loops. Lactate and white count are normal. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy`,
        `Oral laxatives and a high-fibre diet`,
        `Colonoscopic decompression`,
        `IV fluids, nasogastric decompression, electrolyte correction and a water-soluble contrast challenge, with regular senior review`,
        `Discharge with analgesia because he has no peritonism`
      ],
      correctAnswer: 3,
      explanation: `This is likely adhesive small bowel obstruction without signs of strangulation. The Bologna guidelines support initial non-operative management with fluids, nasogastric decompression and electrolyte correction, and a water-soluble contrast challenge helps predict resolution. Immediate laparotomy is for strangulation or failed conservative management. Laxatives are inappropriate in mechanical obstruction. Colonoscopic decompression treats colonic pseudo-obstruction or volvulus, not small bowel obstruction. Discharge ignores an obstructed patient.`
    },
    {
      id: 'q8',
      question: `A 67-year-old man presents with three days of marked abdominal distension, colicky pain and absolute constipation. He is not peritonitic and observations are stable. The abdominal radiograph shows a hugely dilated loop of bowel arising from the pelvis in a "coffee bean" shape. What is the most appropriate initial treatment?`,
      options: [
        `Endoscopic decompression with a flatus tube, followed by planned resection`,
        `Immediate right hemicolectomy`,
        `Gastrografin enema as definitive treatment with discharge`,
        `Conservative management with oral laxatives`,
        `Urgent ERCP`
      ],
      correctAnswer: 0,
      explanation: `The coffee bean sign arising from the pelvis indicates sigmoid volvulus. In a stable patient without peritonitis or gangrene, endoscopic decompression with placement of a flatus tube is the usual first step, followed by planned sigmoid resection because recurrence is common. A right hemicolectomy addresses the wrong segment. Contrast enema is not definitive treatment. Laxatives are inappropriate for mechanical obstruction. ERCP treats biliary obstruction and has no role here.`
    },
    {
      id: 'q9',
      question: `A 50-year-old woman has epigastric pain radiating to the back, vomiting and a serum lipase five times the upper limit of normal. She develops hypotension and acute kidney injury that persist despite resuscitation for more than 48 hours. According to the revised Atlanta classification, how is her pancreatitis graded?`,
      options: [
        `Mild acute pancreatitis`,
        `Moderately severe acute pancreatitis`,
        `Interstitial oedematous pancreatitis without severity grading`,
        `Chronic pancreatitis with acute exacerbation`,
        `Severe acute pancreatitis`
      ],
      correctAnswer: 4,
      explanation: `The revised Atlanta classification defines severe acute pancreatitis by persistent organ failure lasting more than 48 hours; this patient has persistent cardiovascular and renal failure. Mild pancreatitis has no organ failure or local complications. Moderately severe pancreatitis involves transient organ failure that resolves within 48 hours, or local or systemic complications without persistent organ failure. Interstitial oedematous pancreatitis is a morphological type, not a severity grade. Nothing suggests chronic pancreatitis.`
    },
    {
      id: 'q10',
      question: `A 22-year-old woman presents with right iliac fossa pain. She says she cannot be pregnant because she had a period three weeks ago. The surgical registrar asks what must be done before any imaging or theatre booking. What is the most important test?`,
      options: [
        `Serum amylase`,
        `Supine abdominal radiograph`,
        `Urine or serum pregnancy test`,
        `Liver function tests`,
        `Stool microscopy`
      ],
      correctAnswer: 2,
      explanation: `Every woman of reproductive age with abdominal pain needs a pregnancy test regardless of the history, because an abnormal bleed can be mistaken for a period and ectopic pregnancy can mimic appendicitis. The result also alters imaging, drug choices and anaesthesia. Amylase and liver tests are useful in upper abdominal pain but do not address this risk. A supine radiograph adds little in right iliac fossa pain. Stool microscopy is irrelevant here.`
    },
    {
      id: 'q11',
      question: `A 9-month-old infant has had episodes of inconsolable crying with drawing up of the legs, vomiting and pallor between episodes for 36 hours. The mother reports a stool that looked like redcurrant jelly. A sausage-shaped mass is felt in the right upper abdomen. What is the most appropriate investigation?`,
      options: [
        `Abdominal ultrasound looking for a target sign`,
        `Barium meal and follow-through`,
        `Upper gastrointestinal endoscopy`,
        `Diagnostic peritoneal lavage`,
        `Serum lipase`
      ],
      correctAnswer: 0,
      explanation: `This is classic intussusception. Ultrasound is the investigation of choice, showing a target or doughnut sign, and is quick, radiation-free and widely available. A barium meal from above is slow and inappropriate in obstruction. Endoscopy has no role. Diagnostic peritoneal lavage is used in trauma, not suspected intussusception. Lipase does not help. After ultrasound confirmation, the infant needs resuscitation and reduction, which is often operative in late presentations.`
    },
    {
      id: 'q12',
      question: `A 35-year-old man with sudden severe abdominal pain has a rigid abdomen. His erect chest radiograph, taken after sitting upright for ten minutes, shows no free subdiaphragmatic gas. How should this result be interpreted?`,
      options: [
        `Perforation is excluded and he can be treated for gastritis`,
        `The film is diagnostic of acute pancreatitis`,
        `A normal film does not exclude perforation; clinical findings and, if stable, CT should guide management`,
        `Free gas is only visible on a supine abdominal radiograph`,
        `The absence of free gas means surgery is contraindicated`
      ],
      correctAnswer: 2,
      explanation: `An erect chest radiograph detects free gas in most but not all perforations; a substantial minority show none, especially sealed or posterior perforations. Generalised rigidity is a strong clinical sign of peritonitis, so senior review and CT if he is stable are appropriate. Treating as gastritis risks a missed perforation. The film cannot diagnose pancreatitis. Free gas is better seen on erect films than supine films. Absence of gas does not contraindicate surgery.`
    },
    {
      id: 'q13',
      question: `A 16-year-old boy presents with sudden lower abdominal pain and vomiting starting two hours ago. His abdomen is soft with mild lower abdominal tenderness. Which part of the examination is most important not to omit?`,
      options: [
        `Murphy's sign`,
        `Shifting dullness`,
        `Auscultation for bowel sounds for three minutes`,
        `Palpation for hepatomegaly`,
        `Examination of the testes and scrotum`
      ],
      correctAnswer: 4,
      explanation: `Testicular torsion can present with lower abdominal pain and vomiting, and adolescents may be reluctant to mention scrotal symptoms. The testes must be examined in every male with lower abdominal pain because a twisted testis may be lost within hours. Murphy's sign assesses cholecystitis, which is unlikely here. Shifting dullness and hepatomegaly do not address the main risk. Prolonged auscultation adds little diagnostic value compared with examining the scrotum.`
    },
    {
      id: 'q14',
      question: `A 58-year-old woman with fever of 39 °C, rigors, jaundice and right upper quadrant pain is hypotensive at 88/50 mmHg despite two litres of crystalloid. Ultrasound shows a dilated common bile duct with stones. What is the key definitive step after resuscitation and antibiotics?`,
      options: [
        `Elective laparoscopic cholecystectomy in six weeks`,
        `Urgent biliary decompression, by ERCP where available, or by percutaneous or surgical drainage`,
        `Oral ursodeoxycholic acid`,
        `Observation with daily liver function tests`,
        `Immediate liver biopsy`
      ],
      correctAnswer: 1,
      explanation: `Fever, jaundice and right upper quadrant pain with shock indicate severe acute cholangitis from choledocholithiasis. After resuscitation and antibiotics, urgent biliary drainage is life-saving, usually by ERCP, or by percutaneous transhepatic or surgical drainage where ERCP is unavailable. Delayed cholecystectomy does not decompress the infected duct now. Ursodeoxycholic acid has no role in acute obstruction. Observation risks death from septic shock. Liver biopsy is inappropriate and dangerous.`
    },
    {
      id: 'q15',
      question: `A 70-year-old woman with faecal peritonitis is hypotensive, has a lactate of 6 mmol/L and is passing almost no urine. Her family is still raising funds for surgery. What should the house officer do first?`,
      options: [
        `Wait until payment is complete before starting fluids and antibiotics`,
        `Give oral antibiotics and review the next day`,
        `Insert a nasogastric tube and await the surgical outpatient clinic`,
        `Start fluid resuscitation and IV antibiotics immediately, catheterise to monitor urine output, and escalate to the senior and welfare services in parallel`,
        `Arrange transfer to another hospital without resuscitation`
      ],
      correctAnswer: 3,
      explanation: `She is in septic shock from faecal peritonitis. Fluids and intravenous antibiotics must start immediately, with catheterisation for hourly urine output and urgent senior review for source control. Financial processes should run in parallel through the senior and hospital welfare mechanisms, never delaying life-saving treatment. Oral antibiotics are inadequate. Clinic review ignores an emergency. Transfer without resuscitation is unsafe and may lead to death in transit.`
    },
    {
      id: 'q16',
      question: `A 24-year-old woman at 26 weeks' gestation has right-sided abdominal pain, fever and vomiting. Tenderness is maximal in the right flank, above the usual McBurney's point. What is the most appropriate initial imaging?`,
      options: [
        `CT with IV contrast before any obstetric involvement`,
        `Supine abdominal radiograph`,
        `No imaging, because imaging is unsafe in pregnancy`,
        `Graded-compression ultrasound, with MRI without gadolinium if inconclusive`,
        `Barium enema`
      ],
      correctAnswer: 3,
      explanation: `Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, and the gravid uterus displaces the appendix upwards, so flank tenderness is typical. Ultrasound is the first imaging test, followed by MRI without gadolinium where available if inconclusive. CT is not first choice but should not be withheld if needed. Plain films and barium studies are unhelpful. Refusing imaging delays diagnosis, which increases perforation and fetal loss.`
    },
    {
      id: 'q17',
      question: `A 12-year-old boy with known sickle cell anaemia presents with abdominal pain. He has had similar crises before. After hydration and analgesia for 24 hours, he develops persistent right iliac fossa tenderness, guarding and fever of 38.8 °C. What is the most appropriate action?`,
      options: [
        `Request surgical review and imaging for a surgical cause such as appendicitis, involving haematology`,
        `Continue crisis management and reassure the family that this is typical`,
        `Increase opioid dose and discharge home`,
        `Exchange transfusion without further assessment`,
        `Stop all fluids because of the risk of overload`
      ],
      correctAnswer: 0,
      explanation: `Vaso-occlusive crises commonly mimic a surgical abdomen, but patients with sickle cell disease also develop appendicitis, cholecystitis and splenic complications. Persistent localised signs and fever despite standard crisis care demand surgical review and imaging, with haematology involved before any operation. Attributing this to a typical crisis risks missed appendicitis. Increasing opioids and discharging is unsafe. Exchange transfusion may be part of preparation but not without diagnosis. Stopping fluids is wrong.`
    },
    {
      id: 'q18',
      question: `A 63-year-old man is on the ward on the sixth day after a right hemicolectomy. He becomes tachycardic at 122 per minute, febrile, with increasing abdominal pain and generalised tenderness. What is the most likely diagnosis?`,
      options: [
        `Normal post-operative pain`,
        `Anxiety related to discharge planning`,
        `Anastomotic leak`,
        `Simple urinary tract infection`,
        `Opioid withdrawal`
      ],
      correctAnswer: 2,
      explanation: `New tachycardia, fever and increasing peritonism several days after a bowel anastomosis is an anastomotic leak until proven otherwise. It needs urgent senior review, resuscitation, blood cultures, antibiotics and imaging, often followed by reoperation. Normal post-operative pain should be improving by this stage, not worsening with peritonism. Anxiety and opioid withdrawal do not explain fever and generalised tenderness. A urinary infection would not produce generalised peritonism.`
    },
    {
      id: 'q19',
      question: `A 3-day-old neonate who had passed meconium normally develops repeated green (bilious) vomiting. The abdomen is not distended and the baby is feeding poorly. What is the most appropriate next step?`,
      options: [
        `Change to a lactose-free formula and review in a week`,
        `Diagnose gastro-oesophageal reflux and reassure the parents`,
        `Treat as neonatal sepsis only and observe on the postnatal ward`,
        `Thicken feeds and give an antacid`,
        `Urgent paediatric surgical referral for suspected malrotation with volvulus, with an upper gastrointestinal contrast study`
      ],
      correctAnswer: 4,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise. The bowel can infarct within hours, so urgent paediatric surgical referral and an upper gastrointestinal contrast study are needed, after starting IV fluids and nasogastric decompression. A non-distended abdomen does not exclude it. Formula changes, reflux management and thickened feeds miss a surgical emergency. Sepsis can cause vomiting but must not be assumed without excluding volvulus.`
    },
    {
      id: 'q20',
      question: `A 54-year-old man with confirmed generalised peritonitis from a perforated duodenal ulcer is being prepared for emergency laparotomy. Which action by the house officer is most important to complete before he goes to theatre?`,
      options: [
        `Arrange an outpatient H. pylori breath test`,
        `Ensure ongoing resuscitation, blood crossmatched, NG tube and catheter in place, antibiotics given, and anaesthesia and critical care informed`,
        `Delay theatre until his blood pressure is completely normal for 24 hours`,
        `Start oral feeding to improve nutrition before surgery`,
        `Stop all intravenous fluids to avoid wound oedema`
      ],
      correctAnswer: 1,
      explanation: `Preparation for emergency laparotomy includes continuing resuscitation, crossmatching blood, inserting a nasogastric tube and urinary catheter, giving antibiotics, and informing anaesthesia and critical care with the urgency category. An outpatient breath test is irrelevant now. Waiting 24 hours for normal physiology delays source control, which is itself part of resuscitation. Oral feeding is contraindicated before laparotomy. Stopping intravenous fluids would worsen hypovolaemia and septic shock.`
    },
    {
      id: 'q21',
      question: `A 30-year-old man has right iliac fossa pain for 18 hours with anorexia, nausea and a temperature of 37.8 °C. Pain started around the umbilicus. Which pathophysiological mechanism best explains the shift of pain to the right iliac fossa?`,
      options: [
        `Irritation of the phrenic nerve by inflammatory fluid`,
        `Progression from visceral midgut pain to somatic pain as inflammation reaches the parietal peritoneum`,
        `Referred pain along the genitofemoral nerve`,
        `Obstruction of the inferior mesenteric artery`,
        `Spread of infection along the psoas fascia to the hip`
      ],
      correctAnswer: 1,
      explanation: `The appendix is a midgut structure, so early distension and inflammation produce dull, poorly localised periumbilical visceral pain. When inflammation reaches the overlying parietal peritoneum, which has somatic innervation, pain becomes sharp and localised to the right iliac fossa. Phrenic irritation causes shoulder tip pain. Genitofemoral referral characterises ureteric colic. The inferior mesenteric artery supplies hindgut. Psoas involvement causes a psoas sign, not the typical migration.`
    },
    {
      id: 'q22',
      question: `A 47-year-old woman admitted with severe pancreatitis has received large volumes of fluid. On the third day her abdomen is tense, urine output has fallen to 10 mL/hour despite adequate filling, and ventilator airway pressures are rising. What is the most appropriate next step?`,
      options: [
        `Give a further 2 litre fluid bolus`,
        `Start furosemide infusion without further assessment`,
        `Arrange elective CT in one week`,
        `Remove the urinary catheter to reduce infection risk`,
        `Measure intra-abdominal pressure through the bladder and involve the senior and critical care teams`
      ],
      correctAnswer: 4,
      explanation: `A tense abdomen with oliguria and rising airway pressure after massive fluid resuscitation suggests abdominal compartment syndrome. Intra-abdominal pressure should be measured through the urinary catheter, and the senior and critical care teams involved for medical decompression and possibly surgical decompression. More fluid worsens bowel and wall oedema. Furosemide without assessment does not treat the cause. Delaying imaging for a week is unsafe. Removing the catheter prevents pressure measurement.`
    },
    {
      id: 'q23',
      question: `An 82-year-old woman on bisoprolol and prednisolone is brought in because she is confused and "off her legs". She reports mild abdominal discomfort. Pulse is 76 per minute, temperature 37.1 °C, white count normal, and there is mild diffuse tenderness without rigidity. What is the best interpretation?`,
      options: [
        `Normal pulse, temperature and white count do not exclude serious intra-abdominal pathology; she needs lactate, ECG, imaging and senior review`,
        `Serious abdominal pathology is unlikely because she has no fever or tachycardia`,
        `The confusion is best explained by dementia and needs no further assessment`,
        `She should be discharged with a laxative`,
        `The absence of rigidity excludes perforation`
      ],
      correctAnswer: 0,
      explanation: `Older adults present atypically, and beta blockers prevent tachycardia while corticosteroids suppress fever, peritoneal signs and leucocytosis. Confusion and falls may be the only features of perforation, ischaemia or sepsis. A lactate, ECG, low threshold for CT and senior review are appropriate. Assuming the absence of fever or tachycardia excludes pathology is a classic error. Attributing confusion to dementia, discharging, or relying on absent rigidity risks missing lethal disease.`
    },
    {
      id: 'q24',
      question: `A 28-year-old man is admitted with acute appendicitis. Blood pressure is 96/60 mmHg, pulse 116 per minute, temperature 38.9 °C, and lactate 3.2 mmol/L. Which empirical antibiotic regimen is most appropriate while he is prepared for theatre, assuming no allergy and following hospital guidance?`,
      options: [
        `Oral amoxicillin 500 mg 8-hourly`,
        `Intravenous vancomycin alone`,
        `No antibiotics until operative findings are known`,
        `Intravenous ceftriaxone plus metronidazole, given within one hour`,
        `Oral ciprofloxacin as a single dose`
      ],
      correctAnswer: 3,
      explanation: `He has sepsis with hypoperfusion from complicated appendicitis. Intravenous antibiotics covering Gram-negative enteric organisms and anaerobes, such as ceftriaxone with metronidazole, should start within one hour alongside resuscitation, adjusted to the local antibiogram. Oral amoxicillin and single-dose ciprofloxacin are inadequate for sepsis and miss anaerobes. Vancomycin alone does not cover Gram-negative or anaerobic bacteria. Delaying antibiotics until surgery increases mortality.`
    },
    {
      id: 'q25',
      question: `A 38-year-old man is brought in after a motorcycle crash. He is pale, pulse 140 per minute, blood pressure 70/40 mmHg, with a distended abdomen. eFAST shows free intraperitoneal fluid. The CT scanner is in another building. What is the most appropriate management?`,
      options: [
        `Transfer to CT to define the injury before any decision`,
        `Give 4 litres of crystalloid before calling the surgeon`,
        `Activate major haemorrhage protocol, give blood, and prepare for immediate laparotomy with senior surgeon`,
        `Insert a nasogastric tube and observe for six hours`,
        `Perform a diagnostic peritoneal lavage before transfusing`
      ],
      correctAnswer: 2,
      explanation: `He has haemorrhagic shock with free intraperitoneal fluid on eFAST. He needs blood through the major haemorrhage protocol, minimal crystalloid and immediate laparotomy, because the operation is the resuscitation. Transferring an unstable patient to a distant scanner risks cardiac arrest in transit. Large crystalloid volumes worsen coagulopathy and dilution. Observation is dangerous. Diagnostic peritoneal lavage adds nothing once eFAST shows fluid in an unstable patient.`
    }
  ]
};

export default article;
