import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Acute Abdomen: Differential Diagnosis and Management',

  overview: `It is two o'clock in the morning in the Children's and Adult Emergency Units. A 24-year-old trader from Nsukka has had central abdominal pain for three days, is vomiting, has not passed flatus since yesterday and has a pulse of 128. Beside her, a 19-year-old student has right iliac fossa pain and a positive pregnancy test. Across the room, a 67-year-old farmer with a hugely distended abdomen has not opened his bowels for four days. Each of these patients has an acute abdomen, and each needs a different decision, at a different speed, from the same tired house officer.

The acute abdomen is not a diagnosis. It is a clinical situation: abdominal pain of recent onset, usually less than a week, severe enough or associated with enough systemic disturbance that a serious intra-abdominal cause must be assumed until proved otherwise. Many such patients need an operation; many do not; and a small but important group have a medical or extra-abdominal disease that an operation would make worse. The skill that this lecture teaches is not memorising lists of causes. It is a disciplined method: resuscitate first, take a history that discriminates, examine in a way that finds peritonitis, obstruction, bleeding and ischaemia, use investigations to answer specific questions, and then decide, out loud and in writing, whether this patient needs an operation now, an operation soon, active observation, or a different team.

The lecture is written for students on the Surgery 2 posting (general and emergency surgery), house officers and junior residents. The core is pitched at the MBBS final examination; the subsections on pathophysiology, scoring systems, operative principles and sepsis care go to the depth that the WACS and NPMCN Part I (membership) examinations expect. It begins with definitions and epidemiology, including what is known of the pattern in Nigeria and West Africa, then covers the anatomy and physiology of abdominal pain, the five pathological processes that underlie almost every surgical acute abdomen, history, examination, differential diagnosis by site and by patient group, medical mimics, investigations, resuscitation, the decision to operate, operative principles, the commonest specific emergencies seen in our hospital, complications and prognosis, special groups and, finally, practice when CT, intensive care and blood are scarce.

Individual conditions such as appendicitis, intestinal obstruction, peptic ulcer perforation, typhoid perforation, pancreatitis and abdominal trauma have their own articles in this library. Here they appear only as far as they shape the general approach to a patient whose diagnosis is not yet known.`,

  learningObjectives: [
    'Define the acute abdomen and explain why it is a clinical situation demanding a decision rather than a single diagnosis.',
    'Explain the anatomical basis of visceral, parietal and referred abdominal pain and use it to interpret the site, character and migration of pain.',
    'Classify the surgical acute abdomen by its underlying pathological process (inflammation, perforation, obstruction, ischaemia, haemorrhage) and recognise the clinical signature of each.',
    'Take a focused history and perform a systematic abdominal, hernial, rectal and pelvic examination that identifies peritonitis, obstruction, intra-abdominal bleeding and ischaemia.',
    'Construct a differential diagnosis by site, age and sex, including gynaecological, urological, medical and extra-abdominal mimics common in Nigerian practice.',
    'Select and interpret laboratory tests, plain radiographs, ultrasound and CT, knowing the limitations of each and when a test should not delay an operation.',
    'Resuscitate a patient with an acute abdomen and sepsis or shock, prescribing fluids, analgesia and empirical antibiotics at standard doses.',
    'Decide and justify the urgency of operation, choose between laparotomy, laparoscopy and non-operative management, and apply the principles of source control and damage control surgery.',
    'Anticipate, prevent and manage the common complications, and adapt the approach to children, older adults, pregnant women and resource-limited settings.',
  ],

  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `**The acute abdomen** is abdominal pain of short duration (hours to a few days, conventionally under a week) that is severe or accompanied by systemic features, such that an intra-abdominal process needing urgent treatment, often surgical, has to be assumed until excluded. Some authors restrict the term to conditions that require operation; in practice the term is used for the whole presentation, because at the bedside you do not yet know which patients will need surgery.

Several related terms recur in this lecture and in examinations, and should be used precisely.

| Term | Meaning |
|---|---|
| Surgical acute abdomen | Acute abdominal pain whose cause is best treated by operation or an interventional procedure |
| Non-specific abdominal pain (NSAP) | Acute pain for which no cause is found after assessment; often the largest single group in series from high-income countries |
| Peritonism | Signs of peritoneal irritation (tenderness, guarding, rebound or percussion tenderness); often used for localised or early irritation before frank generalised peritonitis |
| Peritonitis | Inflammation of the peritoneum; localised or generalised; primary, secondary or tertiary |
| Intra-abdominal sepsis | Sepsis (life-threatening organ dysfunction from a dysregulated response to infection) arising from an intra-abdominal source |
| Medical acute abdomen | Acute abdominal pain due to a systemic or extra-abdominal disease (for example diabetic ketoacidosis, sickle cell crisis, inferior myocardial infarction) |

Abdominal pain is one of the commonest reasons for attending an emergency department worldwide, and a substantial proportion of general surgical emergency admissions are for acute abdominal conditions. In high-income countries the commonest final diagnoses in adults are non-specific abdominal pain, acute appendicitis, biliary disease, adhesive small bowel obstruction, diverticular disease and urinary tract causes, with acute mesenteric ischaemia and ruptured abdominal aortic aneurysm prominent among the elderly.`,
      subsections: [
        {
          title: 'The pattern in Nigeria and West Africa',
          content: `The spectrum is different in sub-Saharan Africa, and examiners in WACS and NPMCN examinations expect you to know how. Published series from Nigerian and other West African teaching hospitals repeatedly describe the following features, although exact proportions vary between centres and should not be quoted as fixed figures.

- Acute appendicitis is a common, if not the commonest, single cause of the surgical acute abdomen in adults and children, and patients often present late with perforation or an appendix mass.
- Intestinal obstruction is a major cause, with obstructed or strangulated external hernias (especially inguinal) and postoperative adhesions leading the list in adults; sigmoid volvulus is an important cause of large bowel obstruction in adult men, as it is across the so-called African volvulus belt.
- Typhoid (enteric fever) ileal perforation remains a characteristic and lethal cause of generalised peritonitis in children and young adults in endemic areas.
- Perforated peptic ulcer is common, often in young and middle-aged men, and is associated with Helicobacter pylori infection, NSAID use (including unprescribed analgesics) and smoking.
- Intussusception in infants and young children frequently presents late, so that operative reduction or resection is needed more often than in high-income settings.
- Abdominal tuberculosis, HIV-related pathology and sickle cell disease widen the differential diagnosis.
- Diverticular disease and mesenteric ischaemia have historically been less common than in Western populations, although both are increasingly reported as the population ages and diets change.

Late presentation is the thread running through all of these. Patients may first consult a patent medicine vendor, a traditional healer (sometimes undergoing abdominal massage or herbal enemas), or a primary care facility without surgical capacity. By the time they reach a teaching hospital, simple appendicitis has become a pelvic abscess, an obstructed hernia has strangulated, and a perforation has become septic shock. Much of the excess mortality of emergency abdominal surgery in low-resource settings is attributed to these delays and to limited perioperative and critical care capacity rather than to the operation itself.`,
        },
        {
          title: 'Why a structured approach matters',
          content: `Three facts justify spending a whole lecture on the approach rather than on individual diseases.

1. The diagnosis is uncertain at the start. Even experienced surgeons misdiagnose a proportion of acute abdomens on first assessment; the safe surgeon is the one who reassesses.
2. Time matters more than precision. In perforation with sepsis, every hour of delay to source control worsens survival; you may operate on a patient with generalised peritonitis without knowing which viscus has perforated.
3. Emergency laparotomy is high-risk surgery. Audits such as the UK National Emergency Laparotomy Audit (NELA) have shown that mortality after emergency laparotomy is many times higher than after elective major surgery, and that standards (early consultant involvement, early antibiotics, timely theatre access, risk scoring and postoperative critical care) improve outcome. These principles apply at least as strongly in our setting.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and the Physiology of Pain',
      content: `Abdominal pain reaches consciousness by two separate routes, and almost every clinical sign of the acute abdomen follows from the difference between them.

**Visceral pain** arises from the walls of hollow organs and the capsules of solid organs. Its afferent fibres are slow, unmyelinated C fibres travelling with the sympathetic nerves to several spinal segments on both sides. The stimuli are stretch, distension, forceful contraction, inflammation and ischaemia; cutting or burning a viscus causes no pain. Visceral pain is therefore dull, poorly localised, felt in the midline, and frequently accompanied by autonomic features: nausea, vomiting, sweating, pallor and bradycardia or tachycardia.

**Parietal (somatic) pain** arises from the parietal peritoneum, which is innervated segmentally by the same somatic nerves that supply the overlying abdominal wall (the lower six thoracic nerves and the first lumbar nerve). It is sharp, precisely localised, worsened by movement, coughing and percussion, and is accompanied by reflex contraction of the overlying muscles (guarding and, when widespread, rigidity).

**Referred pain** is felt at a site distant from the diseased organ because both share the same spinal segment. The classic example is irritation of the central diaphragm (supplied by the phrenic nerve, C3–C5) felt at the shoulder tip.`,
      subsections: [
        {
          title: 'Embryological origin and site of visceral pain',
          content: `Visceral pain is felt in the midline at a level determined by the embryological gut from which the organ develops.

| Embryological gut | Organs | Arterial supply | Site of visceral pain |
|---|---|---|---|
| Foregut | Distal oesophagus, stomach, first and second parts of duodenum, liver, biliary tree, pancreas, spleen (mesodermal, but same supply) | Coeliac trunk | Epigastrium |
| Midgut | Distal duodenum, jejunum, ileum, appendix, caecum, ascending colon, proximal two-thirds of transverse colon | Superior mesenteric artery | Periumbilical region |
| Hindgut | Distal third of transverse colon, descending and sigmoid colon, rectum to the dentate line | Inferior mesenteric artery | Hypogastrium (suprapubic) |

Kidneys, ureters, uterus and adnexa are retroperitoneal or pelvic and have their own patterns: ureteric colic radiates from loin to groin, labium or testis (T11–L1); ovarian and uterine pain is felt in the lower abdomen and may radiate to the back or thigh.`,
        },
        {
          title: 'How pain migrates as disease progresses',
          content: `The shift from visceral to parietal pain is the single most useful diagnostic idea in the acute abdomen. Acute appendicitis illustrates it best. Obstruction and distension of the appendix first produce vague periumbilical (midgut visceral) pain with anorexia and nausea. Over the next 6–24 hours, as transmural inflammation reaches the overlying parietal peritoneum, the pain moves to the right iliac fossa and becomes sharp, constant and worsened by movement. The same sequence occurs in cholecystitis (epigastric colic becoming right upper quadrant pain with Murphy's sign) and in diverticulitis.

Migration therefore tells you two things: which embryological segment is diseased, and that the disease has progressed to involve the peritoneum. A patient who still has only central colicky pain with a soft abdomen may have early disease; one whose pain has localised with guarding has peritonitis of that region.`,
        },
        {
          title: 'Referred pain patterns worth knowing',
          content: `| Site of referred pain | Source | Nerve pathway |
|---|---|---|
| Shoulder tip (Kehr's sign on the left) | Subdiaphragmatic blood, pus, gas or bile; splenic rupture; ruptured ectopic pregnancy | Phrenic nerve, C3–C5 |
| Right infrascapular region | Biliary colic and cholecystitis | Splanchnic afferents of the mid-thoracic segments (about T7–T9) |
| Mid back (interscapular to lumbar) | Pancreatitis, posterior duodenal ulcer, aortic aneurysm or dissection | Retroperitoneal afferents |
| Groin, labium, testis | Ureteric colic | Genitofemoral and ilioinguinal nerves, T11–L1 |
| Medial thigh or knee | Obturator hernia, pelvic abscess irritating the obturator nerve | Obturator nerve, L2–L4 |
| Epigastrium or upper abdomen | Inferior myocardial infarction, lower lobe pneumonia | Shared thoracic segments |

Referral works in the opposite direction too: thoracic disease (basal pneumonia, pleurisy, myocardial infarction) can present as upper abdominal pain, and lesions of the spine or thoracic nerve roots (including herpes zoster before the rash appears) cause dermatomal abdominal wall pain.`,
        },
      ],
    },
    {
      title: 'Pathological Processes Behind the Acute Abdomen',
      content: `Almost every surgical acute abdomen results from one, or a combination, of five processes. Thinking in processes rather than organs helps when the diagnosis is unclear, because each process has a recognisable clinical signature and a characteristic management priority.

| Process | Typical examples | Clinical signature | Management priority |
|---|---|---|---|
| Inflammation | Appendicitis, cholecystitis, diverticulitis, pancreatitis, salpingitis | Gradual onset, localised pain and tenderness, fever, leucocytosis | Antibiotics; source control if suppuration or failure to settle |
| Perforation | Peptic ulcer, typhoid ileal perforation, perforated appendix or diverticulum, colonic perforation proximal to obstruction | Sudden severe pain becoming generalised; rigidity; free gas | Resuscitation, antibiotics, urgent operation |
| Obstruction | Hernia, adhesions, volvulus, intussusception, tumour | Colicky pain, vomiting, distension, absolute constipation | Drip and suck; operate if strangulation or failure to resolve |
| Ischaemia | Strangulated hernia, closed-loop obstruction, volvulus, mesenteric thrombosis or embolism, torsion of ovary or testis | Constant severe pain, pain out of proportion to signs, acidosis, shock | Immediate operation or revascularisation |
| Haemorrhage | Ruptured ectopic pregnancy, ruptured aortic aneurysm, splenic or hepatic rupture, haemorrhagic pancreatitis | Pain with pallor, tachycardia, hypotension, distension, falling haemoglobin | Control of bleeding: theatre, often with resuscitation under way |

Two of these processes, ischaemia and haemorrhage, can kill within hours and are the ones most often underestimated because the abdomen may be surprisingly soft early on.`,
      subsections: [
        {
          title: 'Peritonitis: classification and physiology',
          content: `Peritonitis is the final common pathway of many acute abdominal conditions and is classified as follows.

| Type | Mechanism | Examples | Treatment |
|---|---|---|---|
| Primary | Infection of ascitic fluid without a breach in the gut | Spontaneous bacterial peritonitis in cirrhosis; pneumococcal peritonitis in nephrotic children; peritoneal dialysis peritonitis | Antibiotics; no operation |
| Secondary | Loss of integrity of the gastrointestinal or genitourinary tract, or spread from an infected organ | Perforated ulcer, typhoid perforation, perforated appendix, anastomotic leak | Source control (operation or drainage) plus antibiotics |
| Tertiary | Persistent or recurrent infection after adequate treatment of secondary peritonitis, usually in critically ill patients | Low-virulence or resistant organisms, Candida | Critical care, targeted antimicrobials, search for a further source |

Chemical (sterile) peritonitis from gastric acid, bile, blood, urine or pancreatic enzymes becomes bacterial within hours if untreated. This is why the early hours after a peptic perforation feel different from those after a colonic one: acid peritonitis causes intense pain and rigidity early, while faecal peritonitis causes overwhelming sepsis.

The peritoneum has a surface area roughly equal to that of the skin. When inflamed it exudes large volumes of protein-rich fluid into the peritoneal cavity and the bowel wall, and an associated paralytic ileus sequesters further fluid in the lumen. This third-space loss, together with vomiting and fever, explains why patients with peritonitis or obstruction are profoundly hypovolaemic even before they become septic.`,
        },
        {
          title: 'Strangulation and closed-loop obstruction',
          content: `In simple obstruction the lumen is blocked but the blood supply is intact. Strangulation occurs when the blood supply is compromised: venous return is obstructed first, the bowel becomes congested and oedematous, arterial inflow then fails, and the wall becomes gangrenous and perforates. Bacteria and toxins translocate into the peritoneal fluid and circulation.

A closed loop is a segment obstructed at both ends (volvulus, a band, an incarcerated hernia with both limbs trapped, or a colonic obstruction with a competent ileocaecal valve). Pressure in a closed loop rises rapidly, so it strangulates or perforates early. The caecum, the widest part of the colon, is most at risk (Laplace's law: wall tension rises with radius), and a caecal diameter beyond about 9–12 cm on a plain film in large bowel obstruction is a warning of impending perforation.

Clinical features that suggest strangulation are constant rather than colicky pain, tachycardia, fever, localised tenderness or peritonism, a tender irreducible hernia, leucocytosis and metabolic acidosis with raised lactate. None is reliable alone, and lactate may be normal early, which is why suspected strangulation is an indication to operate rather than to wait for proof.`,
        },
      ],
    },
    {
      title: 'History Taking in the Acute Abdomen',
      content: `A good history gets you most of the way to the diagnosis, and in a resource-limited hospital it is often the most powerful investigation you have. Take it while resuscitation is under way, not afterwards.

**The pain.** Use a structured framework such as SOCRATES (site, onset, character, radiation, associated features, timing, exacerbating and relieving factors, severity), but think about what each answer means.

- Onset: sudden onset over seconds to minutes suggests perforation, rupture, torsion, embolism or ureteric colic; onset over hours suggests inflammation or obstruction.
- Site at onset and now: migration indicates progression from visceral to parietal involvement.
- Character: colicky pain, coming in waves with pain-free intervals, comes from a hollow viscus contracting against obstruction (intestinal or ureteric colic); constant pain suggests inflammation, peritonitis or ischaemia. So-called biliary colic is usually constant, rising to a plateau over minutes and lasting hours.
- Radiation: through to the back (pancreatitis, aneurysm, posterior ulcer), to the shoulder tip (diaphragmatic irritation), loin to groin (ureter).
- Relationship to movement: peritonitis is worse with every movement and cough; colic makes patients writhe.
- Severity: pain out of proportion to the physical signs is the classic early clue to mesenteric ischaemia.

**Associated symptoms.** Vomiting after the pain suggests a surgical cause, whereas vomiting before the pain is more typical of gastroenteritis. Bilious vomiting suggests obstruction beyond the ampulla; faeculent vomiting indicates long-standing distal obstruction. Ask about the last bowel action and the last passage of flatus (absolute constipation), diarrhoea (gastroenteritis, but also pelvic appendicitis, ischaemic colitis, intussusception with redcurrant-jelly stool), haematemesis or melaena, jaundice, urinary symptoms, fever and rigors.`,
      subsections: [
        {
          title: 'Gynaecological and obstetric history',
          content: `In every woman of reproductive age, and in every girl from menarche, ask about the following before any abdominal operation is contemplated:

- The date of the last menstrual period, whether it was normal, and the regularity of the cycle.
- Possibility of pregnancy, contraception, previous ectopic pregnancy, tubal surgery or infertility treatment.
- Vaginal bleeding or discharge, dyspareunia and recent instrumentation, delivery, miscarriage or termination (including unsafe abortion, which may cause uterine perforation and pelvic sepsis).
- Previous pelvic inflammatory disease and known ovarian cysts.

The pain of a ruptured ectopic pregnancy may be accompanied by shoulder tip pain and fainting; the patient may not volunteer that her period is late, and a pregnancy test must be done regardless of the history.`,
        },
        {
          title: 'Past, drug and social history',
          content: `- Previous abdominal operations (adhesions are the commonest cause of small bowel obstruction where operations have been done); previous similar episodes (recurrent biliary colic, sickle cell crises, recurrent sigmoid volvulus).
- Known hernias; peptic ulcer disease; gallstones; sickle cell disease; diabetes; HIV status and antiretroviral therapy; tuberculosis; atrial fibrillation or recent myocardial infarction (embolic mesenteric ischaemia); known aortic aneurysm.
- Drugs: NSAIDs and steroids (peptic perforation, masked signs), anticoagulants and antiplatelets (bleeding risk at operation; rectus sheath haematoma), opioids, purgatives, herbal remedies and enemas, and recent antibiotics.
- Alcohol (pancreatitis), smoking, and travel or recent febrile illness (enteric fever, malaria, amoebic liver abscess).
- Recent trauma, however trivial, especially in a patient with an enlarged spleen.
- Social circumstances, cost and transport, which in our setting influence when the patient will come back if discharged, and therefore whether discharge is safe.`,
        },
      ],
    },
    {
      title: 'Physical Examination',
      content: `Examination aims to answer four questions: is the patient shocked or septic; is there peritonitis, and is it local or generalised; is there obstruction; and is there evidence of bleeding or ischaemia? Explain what you are about to do, warm your hands, and keep a chaperone present for intimate examination.

**General examination.** Look before you touch. Note whether the patient lies still (peritonitis) or rolls about (colic), the facies (the drawn, sunken, grey face of advanced peritonitis was described by Hippocrates), pallor, jaundice, dehydration and respiratory pattern. Record pulse, blood pressure, respiratory rate, temperature, oxygen saturation, capillary refill time, conscious level and urine output. Tachycardia is the most consistent early sign of serious intra-abdominal disease; hypotension is a late sign, especially in the young. Examine the chest: basal crackles or bronchial breathing may point to pneumonia, and atrial fibrillation to embolism.

**Abdomen.** Expose from nipples to knees.

1. Inspection: distension, visible peristalsis, scars, stomas, hernias, bruising (Grey Turner's flank and Cullen's periumbilical signs of retroperitoneal haemorrhage, late and uncommon), and whether the abdomen moves with respiration (it does not in generalised peritonitis).
2. Palpation: start away from the pain and ask the patient to point to it with one finger. Watch the face, not your hand. Assess tenderness, guarding, rigidity, masses, organomegaly and a pulsatile mass.
3. Percussion: gentle percussion tenderness is a kinder and equally useful test of peritoneal irritation than deep rebound. Note tympany, loss of liver dullness, and shifting dullness.
4. Auscultation: high-pitched tinkling or rushes accompanying colic suggest mechanical obstruction; a silent abdomen suggests ileus or advanced peritonitis. Listen for bruits.

**Hernial orifices and genitalia.** Examine the inguinal, femoral, umbilical and incisional sites in every patient, and the scrotum in every male: a small strangulated femoral hernia in an obese woman, or testicular torsion presenting as lower abdominal pain in an adolescent boy, are classic missed diagnoses.`,
      subsections: [
        {
          title: 'Signs of peritoneal irritation',
          content: `| Sign | How it is elicited | Significance |
|---|---|---|
| Tenderness | Pain on gentle palpation | Localises inflamed organ or peritoneum |
| Voluntary guarding | Patient tenses muscles to protect a tender area; can be overcome with distraction | Suggests local irritation; less specific |
| Involuntary guarding and rigidity | Reflex, persistent contraction; board-like when generalised | Generalised peritonitis; strong indication for operation |
| Rebound tenderness | Pain on sudden release of pressure | Peritoneal irritation; painful and adds little to gentle percussion tenderness |
| Percussion tenderness | Pain on light percussion over the area | Peritoneal irritation, gentler than rebound |
| Cough sign | Pain on coughing | Peritoneal irritation |
| Heel drop or jolt test | Pain when the patient drops onto the heels, or with jolts during the journey | Peritoneal irritation, useful in children |

Rigidity may be absent in the elderly, the obese, the immunosuppressed, patients on steroids, those with lax abdominal walls after multiple pregnancies, and patients with very advanced sepsis. Its absence must not reassure you when other features of sepsis are present.`,
        },
        {
          title: 'Eponymous signs and what they add',
          content: `| Sign | Technique | Associated condition |
|---|---|---|
| Rovsing's | Pressure in the left iliac fossa produces pain in the right iliac fossa | Acute appendicitis |
| Psoas | Pain on extension of the right hip (or flexion against resistance) | Retrocaecal appendicitis, psoas abscess |
| Obturator | Pain on internal rotation of the flexed right hip | Pelvic appendicitis, pelvic abscess |
| Murphy's | Arrest of inspiration as the inflamed gallbladder descends onto the examining fingers in the right upper quadrant | Acute cholecystitis |
| Boas' | Hyperaesthesia below the right scapula | Acute cholecystitis |
| Kehr's | Left shoulder tip pain, often worse when lying head-down | Splenic rupture or subdiaphragmatic blood |
| Cullen's and Grey Turner's | Periumbilical or flank bruising | Retroperitoneal haemorrhage (pancreatitis, ruptured ectopic, aneurysm) |
| Dance's | Empty right iliac fossa with a sausage-shaped mass | Ileocolic intussusception |
| Howship–Romberg | Pain down the medial thigh | Obturator hernia |

These signs are worth knowing for examinations and occasionally decisive, but none is sensitive or specific enough to be used alone. The overall picture and its evolution on repeated examination matter far more.`,
        },
        {
          title: 'Rectal and vaginal examination',
          content: `Digital rectal examination is part of the assessment of the acute abdomen when it will change management, and it should always be done with consent and a chaperone. It may reveal pelvic tenderness (pelvic appendicitis or abscess), a boggy mass in the pouch of Douglas, blood or redcurrant-jelly mucus (intussusception, ischaemic colitis), an empty capacious rectum (obstruction above), impacted faeces, a rectal tumour, or prostatic enlargement and tenderness.

Vaginal and speculum examination by a trained clinician identifies cervical excitation tenderness (pelvic inflammatory disease, ectopic pregnancy), adnexal masses and vaginal bleeding or discharge, and allows swabs to be taken. When a gynaecological cause is likely, involve the obstetrics and gynaecology team early rather than examining repeatedly.`,
        },
        {
          title: 'Repeated examination and active observation',
          content: `The most powerful diagnostic tool in the uncertain acute abdomen is the same clinician examining the patient again after a few hours. Disease declares itself: appendicitis localises, obstruction distends, peritonitis spreads, bleeding drops the blood pressure. Write down your findings at each examination, with the time, so that change can be detected objectively. A structured chart (pulse, temperature, site and extent of tenderness, girth, nasogastric aspirate and urine output) every two to four hours is the essence of active observation, which is discussed under decision-making.`,
        },
      ],
    },
    {
      title: 'Differential Diagnosis by Site and Patient',
      content: `The site of maximal pain and tenderness is the starting point for the differential diagnosis, but remember that pain moves, organs lie in unusual positions (a long retrocaecal or pelvic appendix, a pregnant uterus displacing the caecum), and generalised peritonitis obliterates localisation.

| Region | Common surgical causes | Gynaecological or urological | Medical and extra-abdominal |
|---|---|---|---|
| Right upper quadrant | Acute cholecystitis, biliary colic, cholangitis, perforated duodenal ulcer, liver abscess (pyogenic or amoebic), high retrocaecal appendicitis | Right pyelonephritis, renal colic, perihepatitis (Fitz-Hugh–Curtis) | Right lower lobe pneumonia, hepatitis, congestive hepatomegaly, sickle hepatic crisis |
| Epigastrium | Perforated peptic ulcer, pancreatitis, early appendicitis, gastric volvulus, ruptured aneurysm | Rarely urological | Inferior myocardial infarction, pericarditis, gastritis, DKA |
| Left upper quadrant | Splenic rupture, abscess or infarction, perforated gastric ulcer, pancreatitis of the tail | Left pyelonephritis, renal colic | Left lower lobe pneumonia, splenic sequestration in sickle cell disease |
| Periumbilical | Early appendicitis, small bowel obstruction, mesenteric ischaemia, ruptured aneurysm, umbilical hernia | Rarely | Gastroenteritis, DKA |
| Right iliac fossa | Appendicitis, mesenteric adenitis, Meckel's diverticulitis, terminal ileitis (Crohn's, tuberculosis, typhoid), caecal carcinoma or perforation, inguinal or femoral hernia | Ruptured ectopic, ovarian cyst torsion or rupture, salpingitis, ureteric colic, testicular torsion | Yersinia or typhoid ileitis, psoas abscess |
| Left iliac fossa | Sigmoid diverticulitis, sigmoid volvulus, colorectal carcinoma, hernia | Ectopic pregnancy, ovarian pathology, ureteric colic, testicular torsion | Constipation, inflammatory colitis |
| Suprapubic | Pelvic appendicitis, pelvic abscess | Acute urinary retention, cystitis, pelvic inflammatory disease, ectopic pregnancy, threatened or septic abortion, red degeneration of fibroid | Pelvic peritonitis from any cause |
| Diffuse | Generalised peritonitis from any perforation, intestinal obstruction, mesenteric ischaemia, ruptured aneurysm | Ruptured ectopic with haemoperitoneum | Gastroenteritis, DKA, sickle cell crisis, porphyria, lead poisoning |
| Loin | Ruptured or leaking aneurysm, retrocaecal appendicitis, psoas abscess | Renal or ureteric colic, pyelonephritis, perinephric abscess | Herpes zoster, spinal disease |`,
      subsections: [
        {
          title: 'Differential diagnosis by age and sex',
          content: `| Group | Conditions to think of first |
|---|---|
| Neonates | Malrotation with midgut volvulus (bilious vomiting), necrotising enterocolitis, Hirschsprung's disease, meconium ileus, intestinal atresia, incarcerated inguinal hernia |
| Infants and toddlers | Intussusception, incarcerated inguinal hernia, gastroenteritis, malrotation, appendicitis (often perforated at presentation) |
| School-age children | Appendicitis, mesenteric adenitis, constipation, gastroenteritis, urinary tract infection, typhoid perforation, sickle cell crisis, lower lobe pneumonia |
| Women of reproductive age | Appendicitis, ectopic pregnancy, pelvic inflammatory disease, ovarian torsion or cyst rupture, urinary tract infection, biliary disease |
| Young and middle-aged men | Appendicitis, perforated peptic ulcer, obstructed hernia, typhoid perforation, ureteric colic, pancreatitis |
| Older adults | Obstructing colorectal cancer, sigmoid volvulus, strangulated hernia, perforated ulcer, biliary disease, mesenteric ischaemia, ruptured aortic aneurysm, diverticulitis, urinary retention, myocardial infarction |

The commonest serious errors are failing to consider ectopic pregnancy in young women, testicular torsion in boys, and ruptured aneurysm or mesenteric ischaemia in the elderly.`,
        },
        {
          title: 'Distinguishing the main clinical syndromes',
          content: `In most patients the clinical picture falls into one of four syndromes, each with a different urgency.

| Feature | Peritonitis (generalised) | Intestinal obstruction | Intra-abdominal haemorrhage | Localised inflammation |
|---|---|---|---|---|
| Pain | Severe, constant, generalised, worse on movement | Colicky, central; constant if strangulated | Sudden, may be modest; shoulder tip pain | Localised, constant, gradual onset |
| Patient | Lies still | Restless during colic | Pale, faint, anxious | Uncomfortable, still |
| Vomiting | Present, later | Prominent; bilious or faeculent | Variable | Nausea, anorexia |
| Abdomen | Rigid, silent, does not move with breathing | Distended, tympanitic, tinkling sounds | Distended, mildly tender, shifting dullness | Local tenderness and guarding, possible mass |
| Circulation | Tachycardia; septic shock later | Hypovolaemia from losses | Haemorrhagic shock | Mild tachycardia, fever |
| Key test | Erect chest film for free gas | Plain abdominal films | Pregnancy test, ultrasound or FAST, haemoglobin | Ultrasound or CT, inflammatory markers |
| Urgency | Operation after brief resuscitation | Drip and suck unless strangulated | Immediate operation | Antibiotics, then operation or drainage as indicated |`,
        },
        {
          title: 'Medical and extra-abdominal mimics',
          content: `A laparotomy on a patient with diabetic ketoacidosis, an inferior myocardial infarction or a sickle cell crisis carries real risk and no benefit. Equally, attributing a perforation to a medical cause is lethal. Medical mimics should be actively sought, especially when the pain is severe but the abdomen is soft, the history is of recurrent identical attacks, or the systemic illness seems out of proportion to the abdominal findings.

| Category | Condition | Clues |
|---|---|---|
| Cardiothoracic | Inferior myocardial infarction, pericarditis | Epigastric pain with risk factors, ECG changes, raised troponin |
| Cardiothoracic | Lower lobe pneumonia, pleurisy, pulmonary embolism | Cough, fever, tachypnoea, chest signs, chest radiograph |
| Cardiothoracic | Aortic dissection | Tearing pain to the back, unequal pulses, hypertension, widened mediastinum |
| Metabolic | Diabetic ketoacidosis | Polyuria, polydipsia, Kussmaul breathing, high glucose, ketones, acidosis; pain usually settles with treatment |
| Metabolic | Hypercalcaemia, Addisonian crisis, uraemia | Biochemistry; hypotension with hyponatraemia and hyperkalaemia in adrenal crisis |
| Haematological | Sickle cell vaso-occlusive crisis | Known disease, similar previous episodes, other bone pain; but cholecystitis, splenic infarction and appendicitis also occur |
| Haematological | Acute intermittent porphyria | Recurrent severe pain, soft abdomen, neuropsychiatric features, dark urine; precipitated by drugs |
| Infective | Malaria, typhoid fever without perforation, acute hepatitis, gastroenteritis, urinary tract infection | Fever pattern, diarrhoea, jaundice, urine findings, blood film |
| Infective | Herpes zoster | Dermatomal burning pain; rash follows days later |
| Toxic | Lead poisoning, black widow spider bite | Exposure history, anaemia, blue gum line |
| Neurological and spinal | Tabes dorsalis, spinal cord compression, nerve root irritation | Neurological findings |
| Abdominal wall | Rectus sheath haematoma, anterior cutaneous nerve entrapment | Anticoagulants, pain on tensing the abdominal wall (Carnett's sign) |
| Drug related | Opioid withdrawal, anticholinergic toxicity | History |

Remember that medical and surgical disease coexist. A diabetic in ketoacidosis may have been tipped into it by a perforated appendix; a patient with sickle cell disease may have acute cholecystitis from pigment stones. If the abdominal signs do not settle as the metabolic problem is corrected, reassess for surgical pathology.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations should answer specific questions: does she have a pregnancy; is there free gas; is the bowel obstructed, and where; is the patient septic, acidotic or bleeding; is there an organ dysfunction to correct before theatre? They should never delay an operation that is clearly needed, such as in a shocked patient with a ruptured ectopic pregnancy or generalised peritonitis.

**Bedside tests**

- Urine pregnancy test (beta-hCG) in every woman of reproductive age, without exception.
- Urinalysis: haematuria (ureteric colic, but also appendicitis lying against the ureter or bladder), pyuria, glucose and ketones.
- Capillary blood glucose.
- ECG in adults with upper abdominal pain, in older adults and in anyone with cardiac risk factors.

**Blood tests**

| Test | Interpretation and pitfalls |
|---|---|
| Full blood count | Leucocytosis supports inflammation but is neither sensitive nor specific; leucopenia may occur in overwhelming sepsis and typhoid; haemoglobin may be normal early in acute haemorrhage |
| Urea, creatinine and electrolytes | Dehydration and acute kidney injury; hypokalaemia from vomiting (contributes to ileus); baseline before contrast and surgery |
| Serum lipase or amylase | Above three times the upper limit of normal supports acute pancreatitis in the right clinical context; moderate rises occur in perforated ulcer, mesenteric ischaemia, obstruction and ectopic pregnancy |
| Liver function tests | Obstructive pattern in cholangitis and choledocholithiasis; hepatitic pattern in hepatitis |
| C-reactive protein | Rises over 12–24 hours; a normal value early does not exclude disease; useful for trends |
| Blood gas and lactate | Metabolic acidosis and raised lactate suggest hypoperfusion, sepsis or ischaemia; normal lactate does not exclude early ischaemia |
| Clotting screen, group and crossmatch | Before any emergency operation; crossmatch more units when bleeding is suspected |
| Blood cultures | Before antibiotics if they can be taken without delay |
| Blood film for malaria parasites, sickling test or haemoglobin electrophoresis, Widal or blood culture for typhoid, HIV test with consent | Selected according to setting and history; the Widal test is unreliable and should not be used to diagnose typhoid perforation |`,
      subsections: [
        {
          title: 'Plain radiographs',
          content: `Plain films remain central in hospitals where CT is not immediately available.

- Erect chest radiograph: the patient should be upright for several minutes before exposure. Free gas under the diaphragm confirms a perforated viscus (or a recent laparotomy or laparoscopy), but a normal film does not exclude perforation; a left lateral decubitus abdominal film is an alternative when the patient cannot sit up. The chest film also shows pneumonia, effusion and the mediastinum.
- Supine abdominal radiograph: the most useful film for obstruction. Small bowel loops are central, with valvulae conniventes crossing the whole width; colon is peripheral, with haustra that do not cross the full width. Look for the coffee-bean or bent inner tube of sigmoid volvulus, a dilated caecum, gas in the bowel wall (pneumatosis), portal venous gas, gallstone ileus (Rigler's triad: small bowel obstruction, pneumobilia, ectopic gallstone), calcified stones, and Rigler's sign (gas outlining both sides of the bowel wall) in large pneumoperitoneum.
- A useful rule of thumb for bowel calibre on plain films is the 3-6-9 rule: small bowel is abnormally dilated above about 3 cm, the colon above about 6 cm and the caecum above about 9 cm. Dilated colon with gas reaching the rectum and no clear transition, in an elderly, bedbound or postoperative patient, raises acute colonic pseudo-obstruction (Ogilvie syndrome), which must be distinguished from mechanical obstruction by contrast enema or CT before any decision to operate.
- Erect abdominal films adding fluid levels are now considered of limited extra value in many centres, but multiple fluid levels in a stepladder pattern remain a classic examination finding of small bowel obstruction.`,
        },
        {
          title: 'Ultrasound and point-of-care ultrasound',
          content: `Ultrasound is portable, cheap, safe in pregnancy and widely available in Nigerian hospitals, which makes it the most important cross-sectional imaging tool in our setting. Its accuracy depends heavily on the operator and is reduced by obesity and bowel gas.

- First-line for biliary disease (stones, wall thickening, pericholecystic fluid, sonographic Murphy's sign, duct dilatation).
- Useful for appendicitis, especially in children and slim adults (non-compressible tubular structure over about 6 mm, periappendiceal fluid, appendicolith).
- Gynaecological pathology: transabdominal and transvaginal scanning for ectopic pregnancy (an empty uterus with a positive pregnancy test, adnexal mass, free fluid), ovarian torsion and cysts.
- Free fluid and haemoperitoneum: focused assessment with sonography (FAST) in the shocked patient.
- Aortic aneurysm diameter, hydronephrosis, liver abscess, intussusception (target or doughnut sign), and collections for guided drainage.`,
        },
        {
          title: 'Computed tomography and other imaging',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the most accurate single investigation for most adult acute abdominal conditions. It identifies free gas in amounts invisible on plain films, localises perforations, distinguishes obstruction from ileus, shows the transition point and signs of strangulation (closed loop, poor wall enhancement, mesenteric oedema, free fluid), diagnoses appendicitis, diverticulitis, pancreatitis and its complications, and, with arterial phase imaging (CT angiography), mesenteric ischaemia and aortic rupture. In high-income settings routine early CT has reduced negative laparotomy and appendicectomy rates.

Its limitations are relevant here: cost borne by the patient, availability out of hours, the need to transfer unstable patients out of the resuscitation area, contrast nephropathy concerns in dehydrated patients, and radiation (particularly in children and pregnancy). A haemodynamically unstable patient with a clear surgical indication should go to theatre, not to the scanner.

Other modalities include magnetic resonance imaging (MRI without gadolinium is preferred for appendicitis in pregnancy when ultrasound is inconclusive), water-soluble contrast follow-through in adhesive small bowel obstruction (both diagnostic and possibly therapeutic), contrast enema in suspected pseudo-obstruction, and diagnostic laparoscopy.`,
        },
        {
          title: 'Diagnostic laparoscopy and peritoneal lavage',
          content: `Diagnostic laparoscopy is valuable when the diagnosis remains uncertain after clinical assessment and available imaging, especially in young women with right iliac fossa pain, where gynaecological causes are common. It allows inspection of most of the peritoneal cavity and often definitive treatment through the same ports. Where laparoscopy is not available, a carefully placed incision guided by the site of maximal tenderness, or a lower midline incision when the diagnosis is uncertain, remains acceptable.

Diagnostic peritoneal lavage and peritoneal tap have been largely replaced by FAST and CT in trauma, and have little role in the non-traumatic acute abdomen, though a four-quadrant tap revealing blood, bile or faeculent fluid may still guide a decision where imaging is unavailable.`,
        },
      ],
    },
    {
      title: 'Initial Resuscitation and the First Hours',
      content: `The first hour determines a great deal of the outcome. Resuscitation and diagnosis proceed in parallel, led by the most senior person available, and the surgical team should be informed early rather than after all results are back.

**A structured sequence**

1. Airway and breathing: high-flow oxygen if hypoxaemic or shocked; assess respiratory rate (a sensitive marker of sepsis and acidosis) and look for aspiration in vomiting patients.
2. Circulation: two large-bore cannulae; send blood for tests and crossmatch; give an initial crystalloid bolus (in adults, 500 mL of balanced crystalloid such as Hartmann's solution over 15 minutes, repeated according to response); urinary catheter with hourly measurement in sick patients, aiming for at least 0.5 mL/kg per hour.
3. Disability: conscious level and capillary glucose.
4. Exposure: full examination including hernial orifices; temperature.
5. Gastric decompression: nasogastric tube on free drainage with regular aspiration in obstruction, persistent vomiting, or generalised peritonitis.
6. Analgesia and antiemetic as below.
7. Antibiotics when sepsis or perforation is suspected, as below.
8. Thromboprophylaxis and stress ulcer prophylaxis as appropriate once bleeding is not the problem.
9. Senior review, a provisional decision and a documented plan with timings.

Recognise sepsis early using physiological criteria: under the Sepsis-3 definitions, a patient with suspected infection who has two or more of respiratory rate of 22 or more per minute, altered mentation and systolic blood pressure of 100 mmHg or less (qSOFA) is at high risk of poor outcome, although qSOFA is a prompt for action and is not recommended as a single screening tool. Septic shock is sepsis needing vasopressors to maintain a mean arterial pressure of 65 mmHg or more with a lactate above 2 mmol/L despite adequate fluid resuscitation.`,
      subsections: [
        {
          title: 'Fluids and blood',
          content: `Patients with peritonitis or obstruction may have lost several litres into the gut, peritoneum and bowel wall. The Surviving Sepsis Campaign 2021 guideline suggests at least 30 mL/kg of intravenous crystalloid within the first three hours for sepsis-induced hypoperfusion or septic shock, preferably balanced solutions, with frequent reassessment; others favour smaller repeated boluses guided by response, particularly in older adults and those with heart disease. Practical end points are a falling heart rate, improving blood pressure and capillary refill, clearing lactate and a urine output of at least 0.5 mL/kg per hour.

In haemorrhage (ruptured ectopic pregnancy, ruptured aneurysm, splenic rupture), definitive control is the treatment: do not delay theatre to normalise the blood pressure. Permissive hypotension (accepting a lower systolic pressure until bleeding is controlled) is used for ruptured aneurysm, and blood and blood products should be given early, in a balanced ratio when large volumes are needed. Correct potassium and magnesium in obstruction and ileus. Vasopressors (noradrenaline first line) are added in septic shock that does not respond to fluids, ideally in a high-dependency setting.`,
        },
        {
          title: 'Analgesia does not mask the diagnosis',
          content: `Withholding analgesia until a surgeon has examined the patient is an outdated and unkind practice. Randomised trials and a Cochrane review have shown that opioid analgesia in acute abdominal pain does not significantly increase the risk of diagnostic error or delayed treatment, while it greatly improves comfort and often makes examination easier.

- Intravenous paracetamol 1 g 6-hourly in adults (15 mg/kg in children; reduce in low body weight or liver disease).
- Intravenous morphine titrated in 1–2 mg increments every few minutes to effect in adults (0.1 mg/kg initial total as a guide), with an antiemetic and monitoring of respiration and sedation.
- NSAIDs are effective in ureteric and biliary colic (for example diclofenac), but avoid them in suspected peptic perforation, bleeding, acute kidney injury and dehydration, and generally in pregnancy (particularly from about 20 weeks).
- Avoid intramuscular injections in shocked patients, because absorption is unpredictable.`,
        },
        {
          title: 'Empirical antibiotics',
          content: `Antibiotics should be given as soon as intra-abdominal sepsis or perforation is suspected, ideally within one hour in septic shock, after blood cultures if they do not cause delay. Antibiotics do not replace source control; they treat the bacteraemia and the surrounding contamination.

| Situation | Example regimen (adult doses) | Notes |
|---|---|---|
| Community-acquired, mild to moderate | Ceftriaxone 1–2 g IV once daily plus metronidazole 500 mg IV 8-hourly; or amoxicillin–clavulanate 1.2 g IV 8-hourly | Covers Enterobacterales and anaerobes |
| Community-acquired, severe or septic shock | Piperacillin–tazobactam 4.5 g IV 6–8-hourly | Broader Gram-negative and enterococcal cover |
| Healthcare-associated, recent antibiotics, or known resistant organisms | Meropenem 1 g IV 8-hourly, with modification by local antibiogram | Reserve carbapenems to limit resistance |
| Suspected typhoid perforation | Ceftriaxone plus metronidazole | Reduced fluoroquinolone susceptibility in Salmonella Typhi is widely reported in West Africa; follow local culture data |

Choices should follow the hospital's antibiogram, which differs between centres, and international guidelines (IDSA/SIS, WSES) differ in detail. After adequate source control, a short fixed course is usually sufficient: the STOP-IT trial showed that about four days of antibiotics after source control gave outcomes similar to longer courses guided by resolution of fever and leucocytosis. Continue longer when source control is incomplete, in immunosuppression, or for specific infections such as typhoid.`,
        },
      ],
    },
    {
      title: 'Deciding Whether and When to Operate',
      content: `After resuscitation and initial assessment, the responsible clinician must make and document a decision. The question is not only what the diagnosis is, but which management pathway the patient needs.

| Pathway | Typical indications | Timing |
|---|---|---|
| Immediate operation (resuscitate in theatre) | Ruptured ectopic pregnancy or aneurysm with shock, splenic rupture with shock, any intra-abdominal bleeding with haemodynamic instability | Minutes |
| Urgent operation after brief optimisation | Generalised peritonitis, free gas with signs, strangulated or obstructed hernia, closed-loop obstruction, suspected bowel ischaemia, sigmoid volvulus with gangrene | Within hours, after fluids, antibiotics and nasogastric decompression |
| Expedited operation | Acute appendicitis, acute cholecystitis (early cholecystectomy), obstruction failing to resolve on conservative care | Within 24 hours or on the next list |
| Non-operative or interventional | Uncomplicated diverticulitis, mild pancreatitis, adhesive obstruction without signs of strangulation, appendix mass, localised abscess suitable for percutaneous drainage, sigmoid volvulus without gangrene (endoscopic decompression) | With planned reassessment |
| Active observation | Uncertain diagnosis with a stable patient and localised or equivocal signs | Re-examine every 2–4 hours; decide within 12–24 hours |
| Discharge with safety-netting | Resolved or non-specific pain with normal observations, tolerating oral intake, reliable follow-up | With clear return advice |

Grading of urgency is formalised in systems such as the NCEPOD classification of intervention (immediate, urgent, expedited and elective) used in many hospitals, including for booking emergency lists.`,
      subsections: [
        {
          title: 'Absolute indications for laparotomy',
          content: `The following are generally accepted indications for operation in the acute abdomen, whatever the presumed diagnosis:

- Generalised peritonitis (diffuse tenderness with rigidity), or localised peritonitis that is spreading.
- Pneumoperitoneum with clinical signs of peritonitis or sepsis.
- Intra-abdominal haemorrhage with haemodynamic instability.
- Mechanical obstruction with features of strangulation, a closed loop, an irreducible tender hernia, or failure of conservative treatment.
- Suspected bowel ischaemia or infarction.
- Uncontrolled sepsis with an intra-abdominal source not amenable to percutaneous drainage.

Pneumoperitoneum without signs is an exception that needs judgement: small amounts of free gas after recent surgery, contained perforations in stable patients, and pneumatosis without clinical deterioration may be managed without operation by an experienced team. The Taylor approach (non-operative management of selected perforated peptic ulcers with nasogastric suction, antibiotics and proton pump inhibitors) is reserved for stable patients with sealed perforations confirmed by contrast study, close monitoring and a low threshold for surgery; it is rarely appropriate in a patient who presents late with generalised peritonitis.`,
        },
        {
          title: 'Scoring systems that help, and their limits',
          content: `Scores support judgement; they do not replace it.

| Score | Use | Components |
|---|---|---|
| Alvarado (MANTRELS) | Likelihood of acute appendicitis | Migration of pain (1), anorexia (1), nausea or vomiting (1), right iliac fossa tenderness (2), rebound (1), elevated temperature 37.3 °C or more (1), leucocytosis (2), shift to the left (1); total 10 |
| Appendicitis Inflammatory Response (AIR) and Adult Appendicitis Score | Appendicitis risk stratification, incorporating CRP | Clinical features plus inflammatory markers |
| Boey score | Mortality risk in perforated peptic ulcer | Shock on admission, major medical illness, perforation for more than 24 hours; one point each |
| qSOFA | Risk of poor outcome in suspected infection | Respiratory rate 22 or more, altered mentation, systolic pressure 100 mmHg or less |
| Tokyo Guidelines 2018 | Diagnosis and severity grading of cholecystitis and cholangitis | Local inflammation, systemic inflammation, imaging, organ dysfunction |
| Revised Atlanta classification | Severity of acute pancreatitis | Organ failure (transient or persistent) and local or systemic complications |
| P-POSSUM, NELA risk calculator | Predicted mortality after emergency laparotomy | Physiology and operative severity |

An Alvarado score of 7 or more makes appendicitis likely and supports operation or imaging; a low score (4 or less) makes it unlikely in most adults. The score performs less well in women of reproductive age and in children, which is why it is used alongside clinical judgement and ultrasound rather than alone.`,
        },
        {
          title: 'Consent, risk assessment and communication',
          content: `Before emergency surgery, assess and record risk using an American Society of Anesthesiologists (ASA) grade with the emergency suffix and, where available, a predicted mortality from P-POSSUM or the NELA calculator. Discuss with the patient and family the likely findings, the possibility of a stoma, the expected stay, the possibility of intensive care, and the risk of death, in language they understand and in their own language where possible. Patients with a predicted mortality of 5% or more should, by NELA standards, have consultant surgeon and anaesthetist present in theatre and postoperative critical care.

In our setting, consent conversations also include cost and blood. Do not let the absence of a deposit delay an operation for a life-threatening condition; most Nigerian teaching hospitals have emergency protocols for this, and the house officer should know how to activate them. Record clearly when the decision to operate was made and the time the patient reached theatre: delays are an important subject of audit.`,
        },
      ],
    },
    {
      title: 'Operative Principles',
      content: `The aims of an emergency abdominal operation are to establish the diagnosis, to control bleeding, to control the source of contamination, to clear the peritoneal cavity of infected or necrotic material, and to restore function or create a safe temporary solution, while keeping the operation within what the patient's physiology will tolerate.

**Choice of approach**

- Laparoscopy is preferred for appendicitis and cholecystitis where skills and equipment allow, for diagnostic uncertainty in stable patients, and increasingly for perforated peptic ulcer repair. It reduces wound complications and pain.
- Midline laparotomy is the incision of choice when the diagnosis is uncertain, in haemodynamic instability, in generalised peritonitis, and when extensive bowel surgery is anticipated. It can be extended in either direction and gives access to all quadrants.
- Targeted incisions (gridiron or Lanz for appendicitis, right subcostal for gallbladder, groin incisions for hernias) are appropriate when the diagnosis is secure.

**Conduct of an emergency laparotomy**

1. Prophylactic or therapeutic antibiotics before incision; WHO Surgical Safety Checklist; urinary catheter and nasogastric tube.
2. Midline incision; note the character and smell of any fluid (blood, bile, pus, faeculent fluid, food particles) and send a sample for culture.
3. If bleeding: pack all four quadrants, allow the anaesthetist to catch up, then remove packs one quadrant at a time to identify and control the source.
4. Systematic exploration: from the oesophageal hiatus to the rectum, inspecting stomach (including the posterior wall through the lesser sac when indicated), duodenum, the entire small bowel from duodenojejunal flexure to ileocaecal valve, the colon, liver, gallbladder, spleen, pancreas, pelvic organs and hernial orifices from within.
5. Deal with the pathology: repair, resection, anastomosis or stoma as below.
6. Peritoneal toilet with copious warm saline until the effluent is clear; remove debris and fibrin that comes away easily.
7. Close the abdomen with a continuous mass closure of the linea alba using a slowly absorbable or non-absorbable monofilament suture (a suture length to wound length ratio of at least four to one); consider leaving skin open or loosely closed in heavy contamination.`,
      subsections: [
        {
          title: 'Source control and bowel viability',
          content: `Source control means eliminating the focus of infection: closing or excising a perforation, resecting gangrenous bowel, draining an abscess, removing an infected organ. In stable patients with a localised collection, percutaneous image-guided drainage may achieve source control without laparotomy.

When strangulation has been relieved, judge bowel viability by colour, sheen, peristalsis and visible pulsation of mesenteric arteries. Wrap doubtful bowel in warm moist packs for several minutes and reassess. Resect bowel that remains black, green, thin, or without bleeding from the cut edge. If a large length of questionable bowel is involved (as in mesenteric ischaemia), a planned second-look laparotomy after 24–48 hours is safer than extensive resection or risking necrosis.

The decision between primary anastomosis and a stoma depends on the patient's physiology, the degree of contamination, the state of the bowel and the surgeon's experience. Primary anastomosis is reasonable in a stable patient with healthy bowel and limited contamination; an end stoma (for example Hartmann's procedure for gangrenous sigmoid volvulus or perforated diverticulitis with faecal peritonitis, or an ileostomy in severe typhoid perforation) is safer in shock, malnutrition, gross contamination or delayed presentation.`,
        },
        {
          title: 'Damage control surgery',
          content: `In a patient in extremis (the lethal triad of hypothermia, acidosis and coagulopathy, often with persistent hypotension and high vasopressor requirement), a long definitive operation can be fatal. Damage control surgery abbreviates the first operation to the essentials:

1. Control haemorrhage (packing, ligation, shunting) and contamination (stapling or tying off perforated or resected bowel ends without anastomosis).
2. Temporary abdominal closure (for example a sterile plastic bag or vacuum-assisted dressing) to avoid abdominal compartment syndrome.
3. Resuscitation in intensive care: warming, correction of coagulopathy and acidosis, ventilation and vasopressors as needed.
4. Planned return to theatre after 24–48 hours for definitive repair, anastomosis or stoma, and closure.

Originally developed for trauma, the principle now applies to severe abdominal sepsis and mesenteric ischaemia. Its use requires intensive care capacity; where this is lacking, the surgeon must balance an abbreviated operation against the risks of a second anaesthetic and an open abdomen on the ward.`,
        },
      ],
    },
    {
      title: 'Common Emergencies Seen in Our Practice',
      content: `This section summarises the conditions that dominate emergency surgery in a Nigerian teaching hospital, as they relate to the undifferentiated acute abdomen. Each has a fuller article in the library.

| Condition | Key presentation | Key investigation | Definitive management |
|---|---|---|---|
| Acute appendicitis | Periumbilical pain migrating to the right iliac fossa, anorexia, low-grade fever | Clinical; ultrasound; CT in adults when available | Appendicectomy (open or laparoscopic); antibiotics alone in selected uncomplicated cases; appendix mass managed initially non-operatively |
| Perforated peptic ulcer | Sudden severe epigastric pain becoming generalised, board-like rigidity, often NSAID use | Erect chest film for free gas | Resuscitation, laparotomy or laparoscopy, omental patch repair, H. pylori eradication |
| Typhoid ileal perforation | Fever for one to two weeks or more, then sudden worsening pain and peritonitis | Clinical, erect chest film, blood culture | Laparotomy, excision and closure of the perforation or segmental resection; ileostomy if severe; antibiotics covering Salmonella Typhi |
| Adhesive small bowel obstruction | Previous surgery, colicky pain, vomiting, distension | Plain films; water-soluble contrast study; CT | Drip and suck for 48–72 hours if no strangulation; operation if strangulation or failure |
| Obstructed or strangulated hernia | Painful, tense, irreducible lump with obstruction | Clinical examination of all hernial orifices | Urgent operation; resection of non-viable bowel; repair |
| Sigmoid volvulus | Adult man (often middle-aged in African series, older elsewhere), massive distension, absolute constipation | Plain abdominal film (coffee bean) | Rigid or flexible sigmoidoscopic decompression with flatus tube if no gangrene, then sigmoid colectomy in the same admission; Hartmann's if gangrenous |
| Acute cholecystitis | Right upper quadrant pain, fever, Murphy's sign | Ultrasound | Antibiotics and early laparoscopic or open cholecystectomy; percutaneous cholecystostomy in unfit patients |
| Acute pancreatitis | Epigastric pain to the back, vomiting | Diagnosis needs two of three: typical pain, lipase or amylase above three times normal, characteristic imaging; ultrasound for gallstones | Supportive care, goal-directed fluids, early feeding; severity by revised Atlanta; operation not indicated early |
| Ruptured ectopic pregnancy | Amenorrhoea, lower abdominal pain, collapse, shoulder tip pain | Pregnancy test, ultrasound | Immediate laparotomy or laparoscopy with salpingectomy by the gynaecology team; anti-D if rhesus negative |
| Intussusception (children) | Infant with colicky pain, drawing up legs, vomiting, redcurrant-jelly stool | Ultrasound | Air or hydrostatic reduction if no peritonitis; operation if failed or peritonitis |`,
      subsections: [
        {
          title: 'Typhoid perforation: specific points',
          content: `Typhoid perforation deserves emphasis because it is characteristic of our region and carries a high mortality. The perforation is usually on the antimesenteric border of the terminal ileum, within the last 60 cm or so, at the site of a necrotic Peyer's patch, and typically occurs in the second or third week of the illness, although patients may report a shorter or atypical fever history. Perforations may be single or multiple.

The patient has often been treated for malaria or fever elsewhere and presents with generalised peritonitis, distension and sepsis; signs may be blunted by the toxaemia of typhoid itself, and free gas may be absent. Management principles are vigorous resuscitation, early antibiotics, and laparotomy as soon as the patient is resuscitated. Operative options include debridement and two-layer or single-layer closure of a single perforation, wedge excision, segmental ileal resection with anastomosis for multiple perforations, and right hemicolectomy when the caecum is involved; an ileostomy is preferred when contamination is gross or the patient is very unstable. Thorough peritoneal lavage is essential. Wound infection is very common, and leaving the skin open for delayed closure is often wise. Re-perforation and faecal fistula are recognised complications.`,
        },
        {
          title: 'Acute mesenteric ischaemia and aortic rupture',
          content: `Although less common in Nigerian series, these conditions kill quickly and are missed precisely because they are unfamiliar.

Acute mesenteric ischaemia presents with severe, constant central pain out of proportion to the physical signs in an older patient, often with atrial fibrillation, recent myocardial infarction, heart failure or dehydration. Vomiting and diarrhoea, sometimes bloody, follow; peritonitis and shock indicate infarction. Lactate and acidosis rise late. CT angiography is the investigation of choice. Treatment is resuscitation, anticoagulation with heparin, and urgent revascularisation (embolectomy, bypass or endovascular) with resection of non-viable bowel and a planned second look.

A ruptured abdominal aortic aneurysm classically presents with the triad of abdominal or back pain, hypotension and a pulsatile mass, in an older man. Any older patient with presumed renal colic who has no previous history of stones should have the aorta examined and, ideally, scanned. Immediate transfer to a vascular-capable theatre, permissive hypotension and blood are needed.`,
        },
      ],
    },
    {
      title: 'Complications, Postoperative Care and Prognosis',
      content: `Emergency abdominal surgery carries much higher morbidity and mortality than elective surgery. Many complications are predictable and partly preventable.

| Complication | Typical timing | Recognition | Management |
|---|---|---|---|
| Surgical site infection | Fourth to seventh postoperative day | Erythema, pain, discharge | Open the wound, drain pus, dressings; antibiotics only for cellulitis or systemic features |
| Intra-abdominal abscess (pelvic, subphrenic, interloop) | Fifth to tenth day | Swinging fever, ileus, diarrhoea or tenesmus (pelvic), shoulder pain (subphrenic) | Ultrasound or CT; percutaneous or rectal drainage; relaparotomy if diffuse |
| Anastomotic leak or faecal fistula | Commonly third to seventh day | Tachycardia, fever, peritonitis, faeculent drain or wound discharge | Resuscitation, imaging, relaparotomy and stoma, or conservative fistula care when controlled |
| Paralytic ileus | First few days | Distension, absent flatus, vomiting | Nasogastric decompression, electrolytes (potassium, magnesium), mobilisation; exclude obstruction or sepsis |
| Burst abdomen (fascial dehiscence) | Around the seventh to tenth day | Serosanguinous discharge followed by evisceration | Cover with warm moist packs, reassure, return to theatre for closure |
| Respiratory complications | Early | Atelectasis, pneumonia, aspiration | Analgesia, physiotherapy, early mobilisation |
| Venous thromboembolism | Any time | Calf swelling, dyspnoea, hypoxaemia | Prevention with heparin and mechanical methods; therapeutic anticoagulation |
| Acute kidney injury | Early | Oliguria, rising creatinine | Optimise volume, avoid nephrotoxins |
| Stoma complications | Early or late | Necrosis, retraction, high output, prolapse, parastomal hernia | Stoma care, fluid and electrolyte replacement for high output |
| Incisional hernia | Months to years | Bulge at the scar | Elective repair |

**Postoperative care** includes regular observations with an early warning score, fluid balance, analgesia, early oral feeding or enteral nutrition when the gut allows, thromboprophylaxis, chest physiotherapy, mobilisation and a deliberate daily look for the complications above. Failure to progress (persistent tachycardia, fever, ileus or rising inflammatory markers after the third or fourth day) should prompt a search for a complication rather than reassurance.`,
      subsections: [
        {
          title: 'Intra-abdominal hypertension and compartment syndrome',
          content: `Massive fluid resuscitation, bowel oedema, ileus, haemoperitoneum and tight closure of a distended abdomen all raise intra-abdominal pressure. The World Society of the Abdominal Compartment Syndrome defines intra-abdominal hypertension as a sustained pressure of 12 mmHg or more, and abdominal compartment syndrome as a sustained pressure above 20 mmHg with new organ dysfunction or failure.

- Measure pressure through the urinary catheter: with the patient supine, instil no more than 25 mL of sterile saline into the empty bladder, zero the transducer at the mid-axillary line and read at end-expiration.
- Suspect it when a tense abdomen is accompanied by falling urine output, rising airway pressures or ventilatory difficulty, and hypotension despite fluids.
- Treat by nasogastric and rectal decompression, adequate analgesia and sedation, avoiding further fluid overload, draining ascites or collections percutaneously where possible, and, when organ failure persists, decompressive laparotomy with temporary abdominal closure.

This is one reason why damage control surgery leaves the abdomen open, and why the abdomen should not be closed under tension after an emergency laparotomy in a patient who has received large volumes of fluid.`,
        },
        {
          title: 'Prognosis and what drives it',
          content: `Outcome after an acute abdomen depends more on the patient's physiology and the delay to treatment than on the diagnosis itself. Factors consistently associated with mortality include older age, shock on admission, delayed presentation and delayed operation, faecal peritonitis, organ dysfunction (renal, respiratory, cardiovascular), malnutrition and hypoalbuminaemia, significant comorbidity, and the need for bowel resection. Specific scores such as Boey for perforated ulcer, the Mannheim Peritonitis Index for peritonitis, and P-POSSUM or the NELA calculator after emergency laparotomy quantify these risks.

Most of these factors cannot be altered once the patient arrives, but three can: the speed of resuscitation and antibiotics, the time to source control, and the quality of postoperative monitoring. These are where house officers and junior residents make the greatest difference.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The classic textbook picture of the acute abdomen describes a fit young adult. The patients most likely to die are those in whom the picture is atypical.`,
      subsections: [
        {
          title: 'Children',
          content: `Children cannot always describe pain, and the history often comes from a parent. Pain localisation develops with age; infants show distress, poor feeding, vomiting and drawing up of the legs.

- Bilious (green) vomiting in a neonate is malrotation with volvulus until proven otherwise, and is a surgical emergency.
- Intussusception typically affects infants from about three months to three years, with intermittent screaming, pallor, vomiting and later redcurrant-jelly stools; ultrasound is diagnostic.
- Appendicitis in children under five perforates more often because the history is vague and the omentum is short.
- Always examine the groins and testes: incarcerated inguinal hernia and testicular torsion present as abdominal pain.
- Mesenteric adenitis, constipation, urinary tract infection, lower lobe pneumonia and sickle cell crisis are common mimics.
- Fluids are weight-based: resuscitation boluses of 10–20 mL/kg of balanced crystalloid with reassessment after each (guidance differs, and some recommend more cautious boluses where intensive care is limited, following the FEAST trial); maintenance by the Holliday–Segar 4-2-1 rule with isotonic fluids containing glucose.
- Radiation exposure matters more; ultrasound is the first imaging test.`,
        },
        {
          title: 'Older adults',
          content: `Older patients present later, with less pain, less fever, less leucocytosis and less guarding, yet have higher mortality. Confusion, falls or reduced mobility may be the presenting complaint. Beta-blockers mask tachycardia; steroids and NSAIDs mask peritonism and promote perforation.

Think specifically of vascular catastrophes (ruptured aneurysm, mesenteric ischaemia), obstructing colorectal cancer, sigmoid volvulus, strangulated femoral or inguinal hernia, perforated ulcer, biliary sepsis, urinary retention and myocardial infarction. Investigate with a lower threshold, involve senior surgeons and anaesthetists early, consider frailty and the patient's wishes in decision-making, and remember that a decision not to operate, when an operation would not achieve the patient's goals, must be a positive, documented decision with palliative care, not passive drift.`,
        },
        {
          title: 'Pregnancy',
          content: `Acute appendicitis is the commonest non-obstetric surgical emergency in pregnancy, followed by biliary disease and adnexal torsion. Diagnosis is harder because nausea, vomiting, mild leucocytosis and abdominal discomfort are normal in pregnancy, the enlarging uterus displaces the appendix upward and laterally in later pregnancy, and peritoneal signs are less marked because the uterus lifts the abdominal wall away from the inflamed organ.

- Consider obstetric causes alongside surgical ones: ectopic pregnancy and miscarriage in the first trimester; placental abruption, uterine rupture, red degeneration of a fibroid, pre-eclampsia with liver involvement (HELLP), chorioamnionitis and labour later.
- Ultrasound is first-line; MRI without gadolinium is preferred if ultrasound is inconclusive; CT is used when necessary, as the fetal radiation dose from a single study is generally below thresholds associated with harm, and delay in diagnosing perforation is far more dangerous to the fetus.
- Perforated appendicitis carries a substantially higher risk of fetal loss than simple appendicitis, so delay is more dangerous than an operation.
- Position with left lateral tilt after about 20 weeks to avoid aortocaval compression; monitor the fetus; involve obstetricians; give thromboprophylaxis.
- Laparoscopy is considered safe in any trimester by SAGES guidance, with open-entry techniques and modest insufflation pressures.
- Give anti-D immunoglobulin to rhesus-negative women where indicated.`,
        },
        {
          title: 'Immunocompromised and sickle cell patients',
          content: `In people living with HIV, particularly with low CD4 counts, consider abdominal tuberculosis, cytomegalovirus colitis with perforation, lymphoma, Kaposi sarcoma, typhoid and non-typhoidal salmonellosis, and drug-related pancreatitis or hepatitis. Signs are blunted in patients on steroids, chemotherapy or immunosuppressants.

In sickle cell disease, abdominal vaso-occlusive crises are common and usually recognised by the patient as similar to previous episodes. Distinguish them from acute cholecystitis and choledocholithiasis (pigment stones are common), splenic sequestration or infarction (falling haemoglobin, enlarging spleen), hepatic sequestration, appendicitis and girdle syndrome. Persisting localised signs, free gas or failure to improve with hydration, oxygen and analgesia should prompt surgical reassessment and imaging. Before surgery, involve haematology to plan transfusion, hydration, oxygenation and warmth.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most of the world's emergency abdominal surgery is performed without immediate CT, with limited intensive care beds and with blood supplies that depend on relatives. Good outcomes are still possible if the system and the clinician adapt.

**Clinical diagnosis first.** A careful history, repeated examination by the same person and a few well-chosen tests (pregnancy test, haemoglobin, electrolytes, erect chest film, supine abdominal film and ultrasound) will answer most decisions. Where CT is not available or affordable, a patient with clear signs of peritonitis or strangulation should not wait for it.

**Reduce delay at every step.**

- Community: public education about danger signs, and avoiding purgatives, abdominal massage and unprescribed analgesics in severe abdominal pain.
- Referral: early referral from primary and secondary facilities with resuscitation (cannula, fluids, nasogastric tube, first antibiotic dose) before transfer, and a referral note.
- Emergency unit: triage to surgery without queuing; an agreed pathway for patients unable to pay a deposit; early communication with theatre and anaesthesia.
- Theatre: dedicated emergency theatre time, so that urgent cases are not left until the end of an elective list.

**Make the most of what is available.** Bedside point-of-care ultrasound by trained surgical residents, simple lactate meters, standardised order sets for resuscitation, the WHO Surgical Safety Checklist, and early warning charts on the ward are low-cost interventions. Antibiotic choice should follow the local antibiogram and the drugs actually stocked. Where intensive care is not available, a high-dependency area on the surgical ward with closer nursing observation and hourly urine output is often achievable.

**Operate safely within your limits.** Choose the simplest operation that achieves source control. A stoma may be safer than a primary anastomosis in a malnourished patient who presented late. Seek senior help early, and transfer patients whose needs exceed the facility before they deteriorate, not after.

**Audit and learn.** Morbidity and mortality meetings that ask what delayed each death (patient, referral or hospital factors) and what could change are among the most effective tools for improving emergency surgical care.`,
      subsections: [
        {
          title: 'A practical algorithm for the night on call',
          content: `1. Triage: measure pulse, blood pressure, respiratory rate, temperature, saturation and conscious level; call for senior help immediately if the patient is shocked.
2. Resuscitate while assessing: two cannulae, bloods including crossmatch, fluids, oxygen if needed, analgesia, antiemetic, catheter and nasogastric tube when indicated.
3. Pregnancy test in all women of reproductive age.
4. Focused history and full examination, including hernial orifices, genitalia and rectal examination when indicated.
5. Identify the syndrome: generalised peritonitis, obstruction, haemorrhage, localised inflammation, or no clear surgical syndrome.
6. Targeted investigations: erect chest film, abdominal film, ultrasound or FAST, ECG; CT if available and the patient is stable.
7. Give antibiotics within the hour if sepsis or perforation is suspected.
8. Decide the pathway: immediate theatre, urgent theatre after optimisation, expedited list, non-operative care, active observation, or discharge with safety-netting.
9. Document the decision, the reasons, the time and the plan for reassessment; inform the consultant.
10. Reassess every 2–4 hours until the diagnosis is clear, and escalate any deterioration.`,
        },
      ],
    },
  ],

  keyPoints: [
    'The acute abdomen is a clinical situation, not a diagnosis: the task is to decide which patients need operation, how urgently, and which have a medical or extra-abdominal cause.',
    'Visceral pain is dull, midline and sited by embryological origin (foregut epigastric, midgut periumbilical, hindgut suprapubic); parietal pain is sharp, localised and worse on movement, and migration from one to the other signals peritoneal involvement.',
    'Five processes underlie almost every surgical acute abdomen: inflammation, perforation, obstruction, ischaemia and haemorrhage; ischaemia and bleeding are the most often underestimated.',
    'In West Africa, appendicitis (often late), obstructed hernias, adhesions, sigmoid volvulus, typhoid ileal perforation and perforated peptic ulcer dominate, and late presentation drives mortality.',
    'Every woman of reproductive age needs a pregnancy test, and every patient needs the hernial orifices examined; every boy with lower abdominal pain needs the testes examined.',
    'Tachycardia is the most consistent early sign of serious intra-abdominal disease; hypotension, rigidity and leucocytosis may be absent in the elderly, the immunosuppressed and late sepsis.',
    'Early opioid analgesia does not mask the diagnosis and should not be withheld.',
    'Resuscitate in parallel with diagnosis: fluids to clinical end points, nasogastric decompression, urinary catheter, and antibiotics within the hour when sepsis or perforation is suspected.',
    'Indications for operation include generalised peritonitis, free gas with signs, unstable haemorrhage, strangulation or closed-loop obstruction, ischaemia and uncontrolled sepsis; these should not wait for further imaging.',
    'Source control is the key to treating intra-abdominal sepsis; after adequate source control, a short antibiotic course of about four days is usually enough.',
    'Damage control surgery is used in patients in extremis: control bleeding and contamination, close temporarily, resuscitate, and return for definitive surgery.',
    'Repeated examination by the same clinician, with documented findings and times, is the most powerful diagnostic tool when the diagnosis is uncertain.',
  ],

  examTips: [
    'In clinical examinations, present an acute abdomen by syndrome first ("this patient has generalised peritonitis, most likely from a perforated viscus") and then give the differential and your immediate management; examiners want to hear resuscitation before investigations.',
    'Always mention the pregnancy test, examination of the hernial orifices and genitalia, and rectal examination where indicated; omitting them is a frequent reason for losing marks.',
    'Know the embryological basis of visceral pain, the dermatomes of referred pain (C3–C5 shoulder tip, T11–L1 loin to groin) and the classification of peritonitis into primary, secondary and tertiary.',
    'Be ready to read an erect chest film for free gas, a supine abdominal film for small versus large bowel obstruction and the coffee-bean sign of sigmoid volvulus, and to state the limitations of each.',
    'For WACS and NPMCN Part I, be able to describe the pathophysiology of third-space loss and strangulation, the Sepsis-3 definitions, damage control surgery, and the principles of source control, with antibiotic choices and doses.',
    'Use local examples: typhoid ileal perforation, sigmoid volvulus and obstructed inguinal hernia are favourite topics for long cases, short cases and essays in West African examinations.',
  ],

  clinicalPearls: [
    'Pain out of proportion to the physical signs in an older patient with atrial fibrillation is acute mesenteric ischaemia until proven otherwise; a soft abdomen does not exclude it.',
    'An older patient with first-ever "renal colic" and no history of stones should have the aorta examined and scanned for a leaking aneurysm.',
    'Tachycardia that persists after adequate fluid resuscitation is a sign of ongoing sepsis, bleeding or ischaemia, and a reason to look again rather than to give more fluid.',
    'A small, tender, irreducible lump below and lateral to the pubic tubercle in a woman with obstruction is a strangulated femoral hernia; it is easily missed in the obese if the groins are not examined.',
    'Diarrhoea does not exclude appendicitis: a pelvic appendix or pelvic abscess irritating the rectum commonly causes loose stools and tenesmus.',
    'Typhoid perforation may present with few peritoneal signs because the patient is toxaemic; in a febrile patient with increasing distension and tachycardia, think of perforation even without free gas.',
    'If a patient with diabetic ketoacidosis or sickle cell crisis has abdominal signs that persist after the metabolic or haematological problem has been treated, look for coexisting surgical disease.',
    'Colicky pain makes patients roll about; peritonitis makes them lie still and fear the bumpy trolley ride to X-ray.',
  ],

  commonMistakes: [
    'Failing to do a pregnancy test in a young woman with abdominal pain, or accepting the history of a normal last period as a substitute for the test.',
    'Withholding analgesia "until the surgeon sees the patient", causing unnecessary suffering without improving diagnostic accuracy.',
    'Delaying an operation for imaging or investigations in a patient with clear generalised peritonitis, unstable bleeding or strangulation.',
    'Being reassured by a normal white cell count, a normal lactate, a normal erect chest film or the absence of rigidity in an older, immunosuppressed or septic patient.',
    'Not examining the hernial orifices and genitalia, so that a strangulated femoral hernia or testicular torsion is missed.',
    'Labelling the pain as gastroenteritis or malaria without a firm basis, then discharging the patient without safety-netting or review.',
    'Treating antibiotics as a substitute for source control, or continuing them for weeks after an adequate operation without a reason.',
    'Forgetting to document the time of the decision to operate and the reassessment plan, which makes delays invisible and prevents learning.',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
    'Silen W. Cope\'s Early Diagnosis of the Acute Abdomen. 22nd ed. New York: Oxford University Press; 2010.',
    'Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines for management of intra-abdominal infections. World Journal of Emergency Surgery. 2017;12:29.',
    'Solomkin JS, Mazuski JE, Bradley JS, et al. Diagnosis and management of complicated intra-abdominal infection in adults and children: guidelines by the Surgical Infection Society and the Infectious Diseases Society of America. Clinical Infectious Diseases. 2010;50(2):133–164.',
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Critical Care Medicine. 2021;49(11):e1063–e1143.',
    'Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection (STOP-IT). New England Journal of Medicine. 2015;372(21):1996–2005.',
    'Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database of Systematic Reviews. 2011;(1):CD005660.',
    'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Annals of Emergency Medicine. 1986;15(5):557–564.',
    'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery. 2020;15:27.',
    'ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World Journal of Emergency Surgery. 2018;13:24.',
    'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.',
    'Boey J, Choi SK, Poon A, Alagaratnam TT. Risk stratification in perforated duodenal ulcers: a prospective validation of predictive factors. Annals of Surgery. 1987;205(1):22–26.',
    'Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surgical Endoscopy. 2017;31(10):3767–3782.',
    'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Medicine. 2013;39(7):1190–1206.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST trial). New England Journal of Medicine. 2011;364(26):2483–2495.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 32-year-old man presents with 18 hours of abdominal pain. It began as a vague central ache with anorexia and nausea and is now sharp and constant in the right iliac fossa, worse when he coughs or walks. Which mechanism best explains the change in his pain?',
      options: [
        'Spread of inflammation along the right ureter producing referred pain',
        'Progression from visceral midgut pain to parietal peritoneal irritation over the inflamed organ',
        'Irritation of the phrenic nerve by free peritoneal fluid',
        'Development of colic as the appendix contracts against an appendicolith',
        'Transition from hindgut to midgut visceral innervation as the caecum distends',
      ],
      correctAnswer: 1,
      explanation: 'Early appendicitis distends a midgut organ, producing poorly localised periumbilical visceral pain carried by bilateral autonomic afferents. When transmural inflammation reaches the overlying parietal peritoneum, segmental somatic nerves produce sharp, localised pain aggravated by movement and coughing. Ureteric irritation causes loin-to-groin pain and urinary symptoms, not this migration. Phrenic irritation causes shoulder tip pain. Colic is intermittent and would not explain the new localisation and movement-related pain. The caecum is midgut, so a hindgut-to-midgut shift is anatomically wrong.',
    },
    {
      id: 'q2',
      question: 'A 22-year-old woman is brought in pale and sweating with sudden lower abdominal pain and pain at the tip of her left shoulder. Pulse is 130/min and blood pressure 80/50 mmHg. She says her last period was three weeks ago and normal. After starting fluids, what is the most important immediate next step?',
      options: [
        'Arrange CT of the abdomen and pelvis to define the source of bleeding',
        'Start intravenous ceftriaxone and metronidazole for presumed pelvic sepsis',
        'Admit for active observation with two-hourly haemoglobin measurements',
        'Perform a urine pregnancy test and alert the gynaecology team and theatre',
        'Perform a diagnostic peritoneal lavage to confirm haemoperitoneum',
      ],
      correctAnswer: 3,
      explanation: 'Shock with lower abdominal pain and shoulder tip pain (diaphragmatic irritation by blood) in a young woman is a ruptured ectopic pregnancy until proved otherwise, whatever the menstrual history; light bleeding is often mistaken for a period. A bedside pregnancy test takes minutes and, with FAST if immediately available, should trigger immediate theatre. CT moves an unstable patient away from resuscitation and delays control. Antibiotics do not treat haemorrhage. Observation in a shocked bleeding patient is dangerous. Peritoneal lavage is obsolete here and adds nothing over ultrasound.',
    },
    {
      id: 'q3',
      question: 'A 45-year-old man who has been taking diclofenac tablets for back pain develops sudden, severe epigastric pain that spreads over the whole abdomen within an hour. He lies still, the abdomen is board-like and does not move with respiration, and pulse is 118/min. Which investigation should be requested first?',
      options: [
        'Erect chest radiograph',
        'Serum lipase',
        'Contrast-enhanced CT of the abdomen',
        'Upper gastrointestinal endoscopy',
        'Abdominal ultrasound',
      ],
      correctAnswer: 0,
      explanation: 'Sudden severe epigastric pain becoming generalised, board-like rigidity and NSAID use strongly suggest a perforated peptic ulcer. An erect chest radiograph, after a few minutes upright, is fast, cheap and shows free subdiaphragmatic gas in most cases, supporting the decision for operation. Lipase is useful for pancreatitis but rigidity this early favours perforation, and amylase may rise in perforation too. CT is more sensitive but should not delay surgery in clear peritonitis. Endoscopy insufflates air and is contraindicated in suspected perforation. Ultrasound is poor for free gas.',
    },
    {
      id: 'q4',
      question: 'A 70-year-old woman with atrial fibrillation who stopped her anticoagulant two weeks ago presents with six hours of severe central abdominal pain. She is writhing and requests repeated morphine, yet the abdomen is soft with only mild diffuse tenderness. Lactate is 2.1 mmol/L. What is the most likely diagnosis?',
      options: [
        'Acute gastroenteritis',
        'Biliary colic',
        'Ureteric colic',
        'Early adhesive small bowel obstruction',
        'Acute mesenteric ischaemia',
      ],
      correctAnswer: 4,
      explanation: 'Severe pain out of proportion to the physical findings in an older patient with atrial fibrillation and interrupted anticoagulation is the classic presentation of embolic acute mesenteric ischaemia. Peritoneal signs appear only once the bowel infarcts, and lactate may be normal or only mildly raised early, so a near-normal value must not reassure. CT angiography should be arranged urgently. Gastroenteritis rarely causes pain this severe without diarrhoea. Biliary and ureteric colic localise to the upper quadrant or loin. Adhesive obstruction needs previous surgery and usually causes distension and vomiting.',
    },
    {
      id: 'q5',
      question: 'A 28-year-old man has right iliac fossa pain. He is anxious about being given opioids before the surgeon reviews him because he was told they "hide the signs". Which statement is the best evidence-based response?',
      options: [
        'Opioids should be withheld until the surgeon has examined him, then given freely',
        'Only paracetamol should be used, because opioids mask peritonitis',
        'Titrated intravenous opioid does not significantly impair diagnostic accuracy and should be given',
        'Intramuscular pethidine is preferred because it does not affect abdominal signs',
        'Analgesia should be avoided, because pain severity is needed to decide on operation',
      ],
      correctAnswer: 2,
      explanation: 'Randomised trials and a Cochrane review show that opioid analgesia in acute abdominal pain does not significantly increase diagnostic error or delay treatment, and it often makes examination easier. Titrated intravenous morphine with an antiemetic is appropriate. Withholding analgesia for the surgeon is outdated and unkind. Restricting to paracetamol under-treats severe pain on a false premise. Pethidine has no diagnostic advantage, has a toxic metabolite, and intramuscular absorption is unreliable. Decisions rest on signs, physiology and imaging, not on pain severity.',
    },
    {
      id: 'q6',
      question: 'A 35-year-old woman is admitted with central colicky abdominal pain, bilious vomiting and distension for two days. She had a caesarean section four years ago. Pulse is 84/min, temperature 36.9 °C, and the abdomen is distended but non-tender between spasms. Plain films show dilated central loops with valvulae conniventes. What is the most appropriate initial management?',
      options: [
        'Intravenous fluids, nasogastric decompression and water-soluble contrast study with close review',
        'Immediate laparotomy and adhesiolysis',
        'Rectal washout and flatus tube insertion',
        'Colonoscopy to decompress the bowel',
        'Discharge with laxatives and review in clinic',
      ],
      correctAnswer: 0,
      explanation: 'This is adhesive small bowel obstruction after previous surgery with no features of strangulation (normal pulse and temperature, no localised tenderness). Bologna guidance supports initial non-operative care: intravenous fluids, electrolyte correction, nasogastric decompression and a water-soluble contrast study, which predicts resolution and may be therapeutic, with regular reassessment and operation if strangulation develops or obstruction persists. Immediate laparotomy is reserved for strangulation or failure. Flatus tube and colonoscopy treat large bowel problems. Discharge with laxatives is dangerous in mechanical obstruction.',
    },
    {
      id: 'q7',
      question: 'A 68-year-old farmer has massive abdominal distension and absolute constipation for three days. Pulse is 92/min and there is no tenderness or peritonism. A supine abdominal film shows a large inverted U-shaped gas-filled loop arising from the pelvis. What is the most appropriate first definitive step?',
      options: [
        'Emergency right hemicolectomy',
        'Barium enema to confirm the diagnosis',
        'Endoscopic (sigmoidoscopic) decompression with placement of a flatus tube',
        'Conservative treatment with laxatives',
        'Immediate Hartmann\'s procedure',
      ],
      correctAnswer: 2,
      explanation: 'The inverted U or coffee-bean loop is sigmoid volvulus, common in adult African men. Without signs of gangrene or peritonitis, the first step is endoscopic decompression with a flatus tube, followed by sigmoid colectomy during the same admission, because recurrence is common. Right hemicolectomy addresses the wrong segment. Barium is contraindicated where perforation is possible and adds nothing to the film. Laxatives cannot untwist a volvulus. Hartmann\'s procedure is indicated when the sigmoid is gangrenous or decompression fails, not as the first step here.',
    },
    {
      id: 'q8',
      question: 'A 16-year-old student presents from a rural area with a two-week history of fever and headache treated as malaria at a chemist, followed by three days of worsening abdominal pain and distension. He is toxic, pulse 132/min, with generalised tenderness and guarding. The erect chest film shows no free gas. What is the best management?',
      options: [
        'Repeat chest film in 12 hours before deciding on surgery',
        'Intravenous antimalarials and observation',
        'Oral ciprofloxacin and discharge with review',
        'CT of the abdomen before any decision',
        'Resuscitation, intravenous ceftriaxone and metronidazole, and laparotomy',
      ],
      correctAnswer: 4,
      explanation: 'Prolonged fever followed by generalised peritonitis in a young person in an endemic area is typhoid ileal perforation until proven otherwise. Free gas is often absent, so a normal film must not delay surgery. He needs vigorous resuscitation, antibiotics covering Salmonella Typhi and anaerobes, and laparotomy once resuscitated. Waiting for a repeat film wastes hours in a septic patient. Antimalarials ignore the peritonitis. Fluoroquinolone resistance is widely reported in West Africa and discharge is unsafe. CT would add little and delay source control.',
    },
    {
      id: 'q9',
      question: 'A 58-year-old woman with obesity presents with vomiting and colicky central abdominal pain for 36 hours. She has never had an operation. The abdomen is mildly distended. Which examination step is most likely to reveal the cause?',
      options: [
        'Auscultation for tinkling bowel sounds',
        'Careful palpation of both groins below and lateral to the pubic tubercle',
        'Testing for Murphy\'s sign',
        'Percussion for shifting dullness',
        'Eliciting Rovsing\'s sign',
      ],
      correctAnswer: 1,
      explanation: 'Small bowel obstruction in a patient with no previous surgery should prompt a search for an external hernia, and in an obese older woman a small strangulated femoral hernia, below and lateral to the pubic tubercle, is easily missed unless the groins are examined. Tinkling sounds confirm mechanical obstruction but not its cause. Murphy\'s sign tests for cholecystitis. Shifting dullness detects ascites. Rovsing\'s sign relates to appendicitis. Only examination of the hernial orifices identifies the likely cause and the need for urgent operation.',
    },
    {
      id: 'q10',
      question: 'A 63-year-old hypertensive man presents with sudden left loin pain radiating to the groin and is diagnosed with renal colic at a clinic. He has never had stones. In the emergency unit he looks pale, pulse 110/min, blood pressure 96/60 mmHg. What is the most important next step?',
      options: [
        'Give intramuscular diclofenac and arrange intravenous urography',
        'Send urine for microscopy and culture',
        'Arrange an outpatient ultrasound of the kidneys',
        'Examine the abdomen for a pulsatile mass and obtain urgent bedside ultrasound of the aorta',
        'Give intravenous fluids to restore a normal blood pressure before any imaging',
      ],
      correctAnswer: 3,
      explanation: 'First-ever "renal colic" in an older hypertensive man with pallor, tachycardia and hypotension is a leaking abdominal aortic aneurysm until proven otherwise. Palpation and bedside ultrasound of the aorta are quick and decisive, and a positive finding means immediate vascular surgery with blood. Treating as colic with NSAIDs and urography wastes time and may worsen renal injury. Urine tests and outpatient scans do not address shock. Aggressive fluid to a normal pressure may worsen bleeding; permissive hypotension is used until the rupture is controlled.',
    },
    {
      id: 'q11',
      question: 'A 40-year-old man with generalised peritonitis from a suspected perforation has a respiratory rate of 26/min, is newly confused, and has a systolic blood pressure of 88 mmHg after 2 L of crystalloid. Lactate is 4.5 mmol/L. Which statement best describes his condition and immediate need?',
      options: [
        'Hypovolaemia only; continue fluids until the lactate normalises before surgery',
        'Systemic inflammatory response without sepsis; antibiotics can wait for cultures',
        'Septic shock; give antibiotics now, start vasopressors and proceed to source control without delay',
        'Sepsis without shock; arrange CT and operate on the next elective list',
        'Compensated shock; observe for spontaneous improvement over 24 hours',
      ],
      correctAnswer: 2,
      explanation: 'He has a suspected intra-abdominal infection with three positive qSOFA criteria, hypotension persisting after fluids and a lactate above 2 mmol/L, which meets the Sepsis-3 definition of septic shock if vasopressors are needed. Antibiotics should be given within the hour, noradrenaline started, and source control performed urgently. Waiting for lactate to normalise before surgery delays the only definitive treatment. Holding antibiotics for cultures is wrong. An elective list is far too late, and observation would be fatal.',
    },
    {
      id: 'q12',
      question: 'A 26-year-old woman has right iliac fossa pain for 24 hours, a negative pregnancy test, and tenderness without guarding. Ultrasound is inconclusive. She remains stable over 12 hours of observation but tenderness persists. Laparoscopic equipment and expertise are available. What is the most appropriate next step?',
      options: [
        'Diagnostic laparoscopy with treatment of the cause found',
        'Midline laparotomy',
        'Discharge with oral antibiotics',
        'Continue observation for a further 72 hours',
        'Repeat the pregnancy test in one week',
      ],
      correctAnswer: 0,
      explanation: 'In a young woman with persistent right iliac fossa signs and an uncertain diagnosis after observation and ultrasound, diagnostic laparoscopy lets the surgeon distinguish appendicitis from ovarian and tubal pathology and usually treat it through the same ports, with less wound morbidity. Midline laparotomy is excessive for a stable patient with localised signs. Discharge on antibiotics risks a missed perforation. Prolonged observation beyond 24 hours with persistent signs increases the risk of perforation. Repeating the pregnancy test later does not address the present problem.',
    },
    {
      id: 'q13',
      question: 'A 9-month-old infant has had episodes of inconsolable crying with drawing up of the legs, vomiting, and a stool containing blood and mucus. Between episodes he is lethargic. A sausage-shaped mass is felt in the right upper quadrant. He has no signs of peritonitis. What is the most appropriate investigation and treatment?',
      options: [
        'Barium meal and follow-through',
        'Immediate laparotomy and resection',
        'Stool culture and oral rehydration',
        'Plain film and nasogastric decompression only',
        'Ultrasound followed by air or hydrostatic enema reduction',
      ],
      correctAnswer: 4,
      explanation: 'Intermittent colic, vomiting, redcurrant-jelly stool and a sausage-shaped mass in an infant indicate ileocolic intussusception. Ultrasound (target sign) confirms it, and in the absence of peritonitis or perforation, image-guided air or hydrostatic reduction is first-line. Laparotomy is reserved for failed reduction, peritonitis, perforation or shock, which are more common with late presentation. A barium meal examines the upper gut and is inappropriate. Treating as gastroenteritis is a classic and dangerous error. Decompression alone does not reduce the intussusception.',
    },
    {
      id: 'q14',
      question: 'A 50-year-old man undergoes laparotomy for faecal peritonitis from a perforated sigmoid tumour. A Hartmann\'s procedure achieves adequate source control. On the second postoperative day he is afebrile and improving. How long should his antibiotics be continued in most cases?',
      options: [
        'Until the white cell count is normal for seven consecutive days',
        'About four days after source control',
        'Fourteen days intravenously, then oral for two weeks',
        'Until the stoma begins to function',
        'They should be stopped immediately after surgery',
      ],
      correctAnswer: 1,
      explanation: 'The STOP-IT trial showed that, after adequate source control of complicated intra-abdominal infection, a fixed course of about four days gave outcomes similar to longer courses guided by fever and leucocytosis, with less antibiotic exposure. Waiting for a normal white cell count prolongs treatment needlessly. Two- to four-week courses are for specific infections or inadequate source control. Stoma function is unrelated to infection control. Stopping immediately after surgery is inappropriate in established faecal peritonitis, where treatment rather than prophylaxis is needed.',
    },
    {
      id: 'q15',
      question: 'A 19-year-old man with sickle cell disease (HbSS) presents with abdominal pain similar to his previous crises. After 24 hours of hydration, oxygen and analgesia his limb pains have improved, but right upper quadrant tenderness is now marked, he has a fever of 38.6 °C and is mildly jaundiced. What is the most appropriate next step?',
      options: [
        'Reassure him that this is a typical abdominal crisis and continue the same treatment',
        'Immediate laparotomy',
        'Start hydroxyurea and discharge',
        'Abdominal ultrasound to look for gallstones and cholecystitis, with surgical review',
        'Exchange transfusion as the definitive treatment',
      ],
      correctAnswer: 3,
      explanation: 'Abdominal crises usually improve with supportive care. Persisting or worsening localised signs with fever and jaundice suggest a surgical complication, and pigment gallstones with acute cholecystitis or choledocholithiasis are common in sickle cell disease. Ultrasound is the first-line test, with surgical and haematological review. Reassurance risks missing cholecystitis or cholangitis. Laparotomy without a diagnosis is unnecessary. Hydroxyurea is a long-term preventive drug. Transfusion may be part of preoperative preparation but does not treat cholecystitis.',
    },
    {
      id: 'q16',
      question: 'At emergency laparotomy for a strangulated small bowel loop, the segment remains dusky after the constricting band is divided. What is the most appropriate way to assess its viability?',
      options: [
        'Wrap it in warm moist packs for several minutes and reassess colour, peristalsis and mesenteric pulsation',
        'Resect any segment that was dusky on first inspection',
        'Return it to the abdomen and plan to reassess in clinic',
        'Inject the mesentery with local anaesthetic and close the abdomen',
        'Leave it and rely on postoperative antibiotics to prevent necrosis',
      ],
      correctAnswer: 0,
      explanation: 'After relieving strangulation, dusky bowel often recovers. The standard approach is to wrap it in warm moist packs, allow time, and then reassess colour, sheen, peristalsis and visible mesenteric arterial pulsation; bowel that remains black, green or thin is resected. Resecting all initially dusky bowel removes recoverable intestine and risks short bowel. Returning questionable bowel without reassessment risks perforation; when large lengths are doubtful, a planned second look is used, not clinic review. Mesenteric injection and antibiotics do not establish viability.',
    },
    {
      id: 'q17',
      question: 'A 48-year-old man is in theatre for faecal peritonitis. After 90 minutes, his temperature is 34.8 °C, pH 7.12, and the field is oozing from every raw surface despite adequate surgical haemostasis. Noradrenaline requirements are rising. The perforated segment has been resected. What should the surgeon do next?',
      options: [
        'Perform a primary anastomosis and close the abdomen definitively',
        'Fashion a defunctioning loop ileostomy and a primary anastomosis',
        'Continue to explore and mobilise the colon for a more radical resection',
        'Convert to laparoscopy to reduce physiological stress',
        'Leave the bowel ends closed, apply a temporary abdominal closure and transfer to intensive care',
      ],
      correctAnswer: 4,
      explanation: 'Hypothermia, acidosis and coagulopathy (the lethal triad) with rising vasopressor requirements are indications for damage control surgery. Contamination has been controlled; the bowel ends should be closed or stapled without anastomosis, the abdomen closed temporarily, and the patient warmed and resuscitated in intensive care before planned definitive surgery within 24–48 hours. Primary anastomosis in shock and acidosis risks leak. A protected anastomosis still prolongs surgery. Further radical dissection worsens physiology. Pneumoperitoneum during laparoscopy would worsen haemodynamics and acidosis.',
    },
    {
      id: 'q18',
      question: 'A 23-year-old man with type 1 diabetes presents with diffuse abdominal pain, vomiting, deep sighing respiration, glucose 28 mmol/L, ketones 5 mmol/L and pH 7.08. The abdomen is diffusely tender without rigidity. What is the most appropriate approach?',
      options: [
        'Immediate laparotomy, because the tenderness indicates a surgical abdomen',
        'Discharge after one dose of insulin',
        'Treat the ketoacidosis and reassess the abdomen repeatedly once acidosis improves',
        'CT of the abdomen before any treatment',
        'Diagnostic laparoscopy within the next hour',
      ],
      correctAnswer: 2,
      explanation: 'Diabetic ketoacidosis commonly causes abdominal pain and tenderness, which typically resolve as the metabolic state is corrected. The right approach is fluids, insulin and electrolyte replacement with repeated examination; persistent or localising signs after correction should prompt a search for a precipitating surgical cause such as appendicitis. Immediate laparotomy or laparoscopy in a severely acidotic patient without evidence of a surgical lesion carries high risk. Discharge is dangerous. CT before treatment delays resuscitation and contrast adds renal risk in a dehydrated patient.',
    },
    {
      id: 'q19',
      question: 'A 27-year-old woman at 24 weeks\' gestation has 20 hours of right-sided abdominal pain, fever and vomiting. Tenderness is maximal in the right flank, well above the iliac fossa. Graded-compression ultrasound is inconclusive. Which is the most appropriate next investigation?',
      options: [
        'Plain abdominal radiograph',
        'MRI of the abdomen without gadolinium',
        'Diagnostic peritoneal lavage',
        'Barium enema',
        'Repeat ultrasound in 48 hours',
      ],
      correctAnswer: 1,
      explanation: 'Appendicitis is the commonest non-obstetric surgical emergency in pregnancy, and the enlarging uterus displaces the appendix upward, so flank tenderness at 24 weeks is typical. When ultrasound is inconclusive, MRI without gadolinium is preferred because it is accurate and avoids ionising radiation. Plain films add little and irradiate the fetus. Peritoneal lavage is invasive and obsolete for this purpose. Barium enema is irrelevant. Waiting 48 hours risks perforation, which carries a much higher risk of fetal loss than appendicectomy.',
    },
    {
      id: 'q20',
      question: 'A 60-year-old woman on long-term prednisolone for rheumatoid arthritis presents with two days of moderate abdominal pain and fever. She is tachycardic at 112/min, but the abdomen is only mildly tender without guarding. Which interpretation is most appropriate?',
      options: [
        'The absence of guarding excludes peritonitis',
        'The tachycardia is explained by her arthritis and needs no action',
        'She probably has a urinary infection and can be treated as an outpatient',
        'Steroids can mask peritoneal signs, so she needs urgent investigation and senior review',
        'Her steroid dose should be stopped immediately to unmask the signs',
      ],
      correctAnswer: 3,
      explanation: 'Corticosteroids blunt the inflammatory response, masking guarding, rigidity, fever and leucocytosis, and they increase the risk of perforation, for example of a peptic ulcer or diverticulum. Persistent tachycardia with fever and pain in such a patient demands urgent imaging and senior assessment. Absence of guarding therefore does not exclude peritonitis. Attributing tachycardia to arthritis is unsafe. Outpatient treatment risks a missed perforation. Abruptly stopping long-term steroids risks adrenal crisis; she may in fact need stress-dose steroid cover.',
    },
    {
      id: 'q21',
      question: 'Which pairing of an abdominal organ with the site of its visceral pain is correct?',
      options: [
        'Gallbladder: periumbilical region',
        'Sigmoid colon: epigastrium',
        'Appendix: hypogastrium',
        'Stomach: periumbilical region',
        'Jejunum: periumbilical region',
      ],
      correctAnswer: 4,
      explanation: 'Visceral pain is felt in the midline at a level determined by embryological origin. The jejunum is midgut, supplied by the superior mesenteric artery, so its visceral pain is periumbilical. The gallbladder and stomach are foregut, giving epigastric pain. The sigmoid colon is hindgut, giving hypogastric pain, not epigastric. The appendix is midgut, so its early pain is periumbilical, and only later, with parietal involvement, does it localise to the right iliac fossa rather than the hypogastrium.',
    },
    {
      id: 'q22',
      question: 'A 55-year-old man is admitted with a perforated duodenal ulcer. He has been perforated for about 30 hours, has insulin-treated diabetes with chronic kidney disease, and his systolic blood pressure on arrival was 82 mmHg. How should his operative risk be described using the Boey score?',
      options: [
        'Boey score of 3, indicating a high predicted mortality',
        'Boey score of 1, indicating low risk',
        'Boey score of 2, indicating no increase in risk',
        'Boey score cannot be calculated without a CT scan',
        'Boey score of 0, because he is under 60',
      ],
      correctAnswer: 0,
      explanation: 'The Boey score gives one point each for shock on admission (systolic below 90 mmHg), a major medical illness, and perforation for more than 24 hours. He has all three, giving the maximum score of 3, which is associated with a high predicted mortality and should prompt senior involvement, critical care planning and frank discussion with the family. Scores of 1 or 2 underestimate his risk, and any positive score increases risk. Age is not a component, and the score uses clinical data only, without CT.',
    },
    {
      id: 'q23',
      question: 'A 30-year-old man had an appendicectomy for a gangrenous, perforated appendix five days ago. He now has a swinging fever, lower abdominal discomfort, frequent loose mucoid stools and tenesmus. The wound looks clean. What is the most likely diagnosis?',
      options: [
        'Clostridioides difficile colitis',
        'Anastomotic leak',
        'Pelvic abscess',
        'Subphrenic abscess',
        'Paralytic ileus',
      ],
      correctAnswer: 2,
      explanation: 'A swinging fever around the fifth day after surgery for perforated appendicitis, with diarrhoea, mucus and tenesmus from rectal irritation, is the classic picture of a pelvic abscess. Rectal examination may reveal a tender, boggy anterior mass, and ultrasound or CT confirms it; drainage may be percutaneous or transrectal. C. difficile is possible after antibiotics, but tenesmus and a swinging fever point to a collection. There is no anastomosis after appendicectomy. A subphrenic abscess causes shoulder tip pain and basal signs. Ileus causes absent, not frequent, stools.',
    },
    {
      id: 'q24',
      question: 'A 12-year-old boy presents with sudden lower abdominal pain and vomiting for four hours. He is embarrassed and denies other symptoms. The abdomen is soft with mild right iliac fossa tenderness. What examination must not be omitted?',
      options: [
        'Testing for the psoas sign',
        'Auscultation for bruits',
        'Percussion for liver dullness',
        'Examination of the scrotum and testes',
        'Rectal examination for blood',
      ],
      correctAnswer: 3,
      explanation: 'Testicular torsion commonly presents with lower abdominal pain and vomiting in adolescent boys, who may be too embarrassed to mention scrotal pain. Sudden onset with a soft abdomen should raise suspicion, and examination of the scrotum is mandatory; torsion needs exploration within hours to save the testis. The psoas sign may support retrocaecal appendicitis but does not exclude torsion. Bruits and liver dullness are irrelevant here. Rectal examination for blood is not routinely indicated in a child and would not detect torsion.',
    },
    {
      id: 'q25',
      question: 'A patient with acute abdominal pain at a district hospital without CT has a pulse of 124/min, generalised rigidity and free gas on an erect chest film. Transfer to a tertiary centre would take six hours. A surgeon trained in emergency laparotomy and an anaesthetist are available. What is the best course of action?',
      options: [
        'Transfer for CT to identify the perforated organ before operating',
        'Resuscitate, give antibiotics and perform laparotomy locally',
        'Start antibiotics and nasogastric suction and observe for 48 hours',
        'Arrange ultrasound to look for the perforation site before any decision',
        'Give analgesia only and transfer without resuscitation',
      ],
      correctAnswer: 1,
      explanation: 'Generalised peritonitis with free gas is an indication for laparotomy; knowing which organ has perforated is not required before operation, because a midline laparotomy allows full exploration. With competent surgical and anaesthetic staff available, a six-hour transfer for imaging delays source control in a tachycardic, septic patient and increases mortality. Non-operative management is reserved for stable patients with sealed perforations, not generalised peritonitis. Ultrasound adds little. Transfer without resuscitation is unsafe in any circumstances.',
    },
  ],
};

export default article;
