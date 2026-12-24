import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Abdominal Wall Hernias: Comprehensive Management',

  overview: `Hernias of the abdominal wall are among the commonest conditions a surgeon treats anywhere in the world, and in Nigeria they make up a large share of every general surgical list, elective and emergency. A neglected inguinoscrotal hernia that reaches the knee, an obstructed hernia that arrives at night after three days of vomiting, a recurrent incisional hernia after a caesarean section or laparotomy, and an umbilical hernia in a toddler whose mother has been told to tie a coin over it: these are everyday cases on the wards of the University of Nigeria Teaching Hospital.

The subject matters for three reasons. First, hernia is common and largely curable with a safe, cheap operation, so it is a test of how well a health system delivers essential surgery. Second, the complications of a neglected hernia (obstruction, strangulation and gangrene of bowel) remain an important cause of emergency laparotomy and death in sub-Saharan Africa, where elective repair is often delayed by cost and access. Third, hernia surgery has been transformed over the last four decades by the tension-free principle, by mesh, by laparoendoscopic techniques and by a better understanding of the abdominal wall as a functional unit. A surgeon who still thinks of hernia repair as "tightening the muscles" will produce recurrence and chronic pain.

This lecture builds from first principles. It defines a hernia and its states, reviews the anatomy that every repair depends on, explains why hernias form, and then works region by region: groin (inguinal and femoral), umbilical and epigastric, incisional, parastomal and the rarer hernias. For each it covers clinical diagnosis, investigation, decision making and the operations, with the evidence that supports current practice. It closes with complications, special groups and the realities of practice in resource-limited settings, including the use of low-cost mesh. Paediatric inguinal hernia and hydrocele and the acute abdomen in general have their own articles in this library, so here they appear only where they bear directly on adult abdominal wall hernia management.`,

  learningObjectives: [
    `Define a hernia and distinguish reducible, irreducible, obstructed and strangulated hernias, and describe the named variants (Richter, Littre, sliding, Maydl, Amyand and de Garengeot hernias).`,
    `Describe the surgical anatomy of the inguinal canal, the myopectineal orifice, the femoral canal, the rectus sheath and linea alba, and relate each structure to hernia formation and repair.`,
    `Classify groin and ventral hernias using the Nyhus, European Hernia Society (EHS) and Ventral Hernia Working Group systems, and explain how classification guides the choice of operation.`,
    `Take a focused history and examine a groin or abdominal wall lump, and construct a differential diagnosis that separates inguinal from femoral hernia and hernia from its mimics.`,
    `Select appropriate investigations (ultrasound, CT, MRI and emergency blood tests) and interpret them in the context of occult hernia, loss of domain and suspected strangulation.`,
    `Outline the indications, principles, steps and evidence for tissue repairs (Bassini, Shouldice, Desarda), Lichtenstein mesh repair, TEP and TAPP, femoral hernia approaches, umbilical repair and complex ventral reconstruction (Rives–Stoppa, component separation).`,
    `Manage an obstructed or strangulated hernia safely, including resuscitation, operative assessment of bowel viability and the decision about mesh in a contaminated field.`,
    `Recognise and manage complications of hernia surgery, especially chronic postoperative inguinal pain, recurrence, mesh infection and ischaemic orchitis, and apply evidence-based strategies to prevent incisional hernia.`,
    `Adapt hernia care to children, the elderly, pregnant women, patients with cirrhosis and ascites, and to resource-limited settings, including the safe use of sterilised low-cost mesh.`,
  ],

  sections: [
    {
      title: 'Definitions, Terminology and Epidemiology',
      content: `A **hernia** is the protrusion of a viscus, or part of a viscus, through a defect in the wall of the cavity that normally contains it. An **abdominal wall hernia** is a protrusion of intra-abdominal contents (usually preperitoneal fat, omentum or bowel) through a weakness or defect in the musculoaponeurotic layers of the abdominal wall. Every hernia has three parts: the **defect** (ring or neck), the **sac** (a diverticulum of parietal peritoneum, absent in some sliding and direct hernias), and the **contents**. The sac itself has a mouth, neck, body and fundus; the neck is the narrowest part and the usual site of constriction.

Hernias are named by **site** (inguinal, femoral, umbilical, epigastric, Spigelian, lumbar, obturator), by **cause** (congenital, acquired, incisional, traumatic, parastomal) and by **state**. The state matters most, because it decides urgency.`,
      subsections: [
        {
          title: 'The clinical states of a hernia',
          content: `| State | Definition | Clinical clue | Urgency |
|---|---|---|---|
| Reducible | Contents return to the abdomen spontaneously or with gentle pressure | Cough impulse present, lump disappears lying down | Elective |
| Irreducible (incarcerated) | Contents cannot be returned, usually because of adhesions or a narrow neck, but blood supply is intact | Non-tender or mildly tender, no obstruction | Urgent, early elective |
| Obstructed | Bowel in the sac has a blocked lumen but its blood supply is intact | Colicky pain, vomiting, distension, absolute constipation | Emergency |
| Strangulated | The blood supply of the contents is compromised | Tense, tender, warm, red lump; no cough impulse; fever, tachycardia, peritonism | Immediate emergency |

The distinction between obstruction and strangulation cannot be made reliably at the bedside. A tense, tender, irreducible hernia with systemic upset is managed as strangulated until proven otherwise. **Incarceration** is used loosely in the literature: in strict use it means irreducibility, but many authors use it for any irreducible hernia including obstructed ones. The safest rule for students is that an irreducible hernia that is painful and tender needs a surgeon now.`,
        },
        {
          title: 'Named variants every candidate should know',
          content: `- **Richter hernia**: only part of the circumference of the bowel wall (usually the antimesenteric border) is trapped. The lumen may remain patent, so there may be no obstruction while the trapped knuckle becomes gangrenous. Commonest with femoral hernia and small port-site defects.
- **Littre hernia**: the sac contains a Meckel diverticulum.
- **Amyand hernia**: the appendix lies in an inguinal hernia sac; **de Garengeot hernia** is the appendix in a femoral sac.
- **Maydl hernia (hernia en W)**: two loops of bowel lie in the sac and the connecting loop inside the abdomen strangulates first. The surgeon must draw out and inspect the intra-abdominal loop.
- **Sliding hernia (hernia en glissade)**: part of the wall of the sac is formed by a retroperitoneal viscus, usually caecum on the right, sigmoid colon on the left, or bladder. The viscus can be injured if the sac is opened carelessly or transfixed high.
- **Pantaloon hernia**: combined direct and indirect sacs straddling the inferior epigastric vessels.
- **Interparietal hernia**: the sac lies between the layers of the abdominal wall, as in Spigelian hernia.
- **Reduction en masse**: the sac and its strangulated contents are pushed back together, so the lump disappears while the bowel remains strangulated at the neck. Persistent obstruction after a "successful" reduction should raise this suspicion.

The terms **herniotomy** (excision of the sac alone), **herniorrhaphy** (sac excision plus suture repair of the posterior wall) and **hernioplasty** (reconstruction with mesh or tissue to reinforce the wall) describe what was done and should be used precisely in operation notes.`,
        },
        {
          title: 'Epidemiology and burden',
          content: `Groin hernias account for roughly three quarters of all abdominal wall hernias. The lifetime risk of an inguinal hernia has been estimated at about 27% in men and 3% in women. Indirect inguinal hernia is the commonest type in both sexes. Femoral hernia makes up a small minority of groin hernias but is much commoner in women than in men; even so, the commonest groin hernia in a woman is still an inguinal hernia. The incidence of inguinal hernia rises with age, with a peak in infancy (patent processus vaginalis, especially in premature babies) and a second, larger rise from middle age onwards. Right-sided hernias are more common than left, probably because the right testis descends later.

Globally, more than 20 million groin hernia repairs are performed each year, making it one of the most frequent operations in general surgery. In high-income countries most hernias are repaired electively while small. In sub-Saharan Africa the picture is different. Community surveys in Ghana, Uganda and elsewhere in the region have shown a large backlog of unrepaired groin hernias in adult men, many of them long-standing, large and inguinoscrotal. Hospital series from Nigeria and other West African countries consistently report that a substantial proportion of hernia operations are emergencies for obstruction or strangulation, and obstructed hernia remains one of the leading causes of mechanical intestinal obstruction in adults in many West African centres, alongside adhesions and volvulus.

The reasons are well understood: cost of surgery, distance to a hospital with a surgeon, belief that a hernia is harmless or due to spiritual causes, fear of operation, and long waiting lists. The essential surgery package of the Disease Control Priorities project (DCP3) lists hernia repair among the highly cost-effective procedures that every first-level hospital should provide.

Umbilical hernia in children is particularly common in children of African descent, and most close spontaneously during early childhood. In adults, umbilical and paraumbilical hernias are associated with obesity, multiparity and ascites. Incisional hernia follows about 10–20% of midline laparotomies in most series, and the rate is higher after wound infection, in obese patients and after emergency surgery. It is therefore a hernia that surgeons largely create, and a hernia that can be largely prevented by better closure technique.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Abdominal Wall',
      content: `The anterolateral abdominal wall is a layered structure: skin, superficial fascia (the fatty Camper layer and the membranous Scarpa layer), the three flat muscles (external oblique, internal oblique and transversus abdominis) with their aponeuroses, the rectus abdominis in its sheath, the transversalis fascia, preperitoneal fat and parietal peritoneum. Every hernia repair is an exercise in identifying and using the strong layers (aponeurosis and fascia) and avoiding the vulnerable structures (nerves, vessels, the vas and the bowel).`,
      subsections: [
        {
          title: 'The inguinal canal',
          content: `The inguinal canal is an oblique intermuscular passage about 4 cm long in the adult, running from the deep ring to the superficial ring just above the medial half of the inguinal ligament. In the male it transmits the spermatic cord; in the female the round ligament of the uterus. In both sexes it also carries the ilioinguinal nerve, which runs on the cord rather than within it.

| Wall | Structure |
|---|---|
| Anterior | External oblique aponeurosis throughout, reinforced laterally by internal oblique |
| Posterior | Transversalis fascia throughout, reinforced medially by the conjoint tendon |
| Roof | Arching fibres of internal oblique and transversus abdominis |
| Floor | Inguinal ligament, with the lacunar ligament medially |

The **deep (internal) ring** is an opening in the transversalis fascia about 1.25 cm above the midpoint of the inguinal ligament (midway between the anterior superior iliac spine and the pubic tubercle), immediately lateral to the inferior epigastric vessels. The **superficial (external) ring** is a triangular opening in the external oblique aponeurosis above and lateral to the pubic tubercle.

The canal resists herniation by its **obliquity**, so the rings do not overlie each other, and by the **shutter mechanism**: when internal oblique and transversus contract, the arching fibres move down towards the inguinal ligament, compressing the cord and closing the canal. Contraction of transversus also tightens the crura of the deep ring and pulls it laterally. Anything that weakens these muscles (age, denervation from a previous incision, collagen disorders) weakens the defence.`,
        },
        {
          title: 'Contents of the spermatic cord',
          content: `The cord contains three layers of fascia (external spermatic from external oblique, cremasteric from internal oblique, internal spermatic from transversalis fascia), and within them:

- **Arteries**: testicular artery, cremasteric artery and the artery to the vas.
- **Veins**: the pampiniform plexus, which becomes the testicular vein near the deep ring.
- **Nerves**: the genital branch of the genitofemoral nerve (supplying cremaster), sympathetic fibres around the testicular artery, and, lying on the cord, the ilioinguinal nerve.
- **Other**: the vas deferens, lymphatics, and the remnant of the processus vaginalis.

An indirect hernia sac lies anterolateral to the cord structures within the internal spermatic fascia. Three nerves are at risk in open groin surgery and are the main source of chronic pain: the **ilioinguinal nerve** (on the cord, emerging through the superficial ring), the **iliohypogastric nerve** (running on the internal oblique above the cord, piercing the external oblique aponeurosis above the superficial ring) and the **genital branch of the genitofemoral nerve** (with the cord, alongside the external spermatic vein, the so-called blue line).`,
        },
        {
          title: 'Hesselbach triangle and the myopectineal orifice',
          content: `The **Hesselbach (inguinal) triangle** is bounded by the inferior epigastric vessels laterally, the lateral border of the rectus sheath medially and the inguinal ligament inferiorly. Its floor is transversalis fascia, reinforced only partly by the conjoint tendon. A **direct hernia** bulges through this triangle, medial to the inferior epigastric vessels; an **indirect hernia** enters the deep ring lateral to them.

Fruchaud described the **myopectineal orifice**: a single area of the lower abdominal wall, bounded by the arching fibres of internal oblique and transversus above, the lateral border of rectus medially, the iliopsoas laterally and the pecten pubis (Cooper ligament) below. It is closed only by transversalis fascia and is divided by the inguinal ligament into an upper part (through which indirect and direct inguinal hernias pass) and a lower part (the femoral canal). This concept is the basis of preperitoneal repairs: a single large mesh placed behind the myopectineal orifice covers all three potential hernia sites at once.

When the groin is viewed laparoscopically from behind, five peritoneal folds are seen: the median umbilical fold (urachus), two medial umbilical folds (obliterated umbilical arteries) and two lateral umbilical folds (inferior epigastric vessels). The **triangle of doom** lies between the vas medially and the gonadal vessels laterally and contains the external iliac artery and vein. The **triangle of pain** lies lateral to the gonadal vessels below the iliopubic tract and contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and the femoral nerve. Tacks and staples must not be placed in either triangle.`,
        },
        {
          title: 'The femoral canal',
          content: `The femoral sheath is a funnel-shaped downward extension of the transversalis and iliac fasciae around the femoral vessels. It has three compartments: lateral (femoral artery), intermediate (femoral vein) and medial, the **femoral canal**. The canal is about 1.25 cm long and contains fat, lymphatics and the lymph node of Cloquet. Its upper opening, the **femoral ring**, is bounded by:

| Boundary | Structure |
|---|---|
| Anterior | Inguinal ligament |
| Posterior | Pectineal (Cooper) ligament over the superior pubic ramus |
| Medial | Lacunar (Gimbernat) ligament |
| Lateral | Femoral vein |

Three of these boundaries are rigid, which is why femoral hernias have a narrow, unyielding neck and a high risk of strangulation. The ring is wider in women because of the wider female pelvis, which explains the sex difference in incidence. An abnormal obturator artery (arising from the inferior epigastric artery) may run along the lacunar ligament in a minority of people and can be cut if the ligament is incised blindly to release a strangulated femoral hernia.`,
        },
        {
          title: 'The rectus sheath and linea alba',
          content: `The rectus sheath is formed by the aponeuroses of the three flat muscles. Above the **arcuate line** (about midway between the umbilicus and the pubic symphysis), the internal oblique aponeurosis splits around rectus, so the posterior sheath contains internal oblique and transversus aponeuroses. Below the arcuate line all three aponeuroses pass anterior to rectus, leaving only transversalis fascia and peritoneum behind the muscle. The **linea alba** is the midline fusion of the aponeuroses; it is wider above the umbilicus, which is one reason epigastric hernias occur there. The **semilunar line** marks the lateral border of rectus; the **Spigelian aponeurosis** between it and the muscular part of transversus, especially where it crosses the arcuate line, is the site of Spigelian hernia.

The retrorectus space between the rectus muscle and the posterior sheath is the space used for **sublay (retromuscular) mesh** in the Rives–Stoppa repair. The neurovascular bundles (intercostal nerves T7–T12 and accompanying vessels) enter the rectus sheath at its lateral edge by piercing the posterior sheath, so dissection in this space must stop at the linea semilunaris unless a formal transversus abdominis release is performed, otherwise the rectus is denervated.`,
        },
      ],
    },
    {
      title: 'Aetiology and Pathophysiology',
      content: `A hernia forms when the load on the abdominal wall exceeds the strength of a weak point. Both sides of this equation matter: the **weak point** (congenital or acquired) and the **load** (raised intra-abdominal pressure).`,
      subsections: [
        {
          title: 'Congenital factors',
          content: `The processus vaginalis is an outpouching of peritoneum that precedes the testis through the inguinal canal during the third trimester. It normally obliterates around the time of birth, but it remains patent in a large proportion of newborns, and in a smaller proportion throughout life. A patent processus is the precondition for an indirect hernia (and, if narrow, for a communicating hydrocele), but most people with a patent processus never develop a hernia; another factor is needed. Prematurity, undescended testis, cystic fibrosis, connective tissue disorders and conditions that increase peritoneal fluid (ventriculoperitoneal shunts, peritoneal dialysis) increase the risk. The umbilical ring normally closes after the cord separates; incomplete closure gives the congenital umbilical hernia of infancy.`,
        },
        {
          title: 'Acquired weakness and the collagen hypothesis',
          content: `Patients with direct and recurrent hernias show abnormalities of collagen metabolism in the transversalis fascia and in skin: a lower ratio of the strong type I collagen to the weaker type III, and increased activity of matrix metalloproteinases. **Smoking** impairs collagen synthesis and increases collagenolysis and is a consistent risk factor for both primary and recurrent hernia. Ageing, malnutrition, steroids and connective tissue diseases (Ehlers–Danlos and Marfan syndromes) act through the same pathway. A family history of hernia is common, suggesting a genetic element. Denervation of the oblique muscles by previous incisions (for example an appendicectomy incision that damages the ilioinguinal nerve) weakens the shutter mechanism.`,
        },
        {
          title: 'Raised intra-abdominal pressure',
          content: `Conditions that repeatedly raise intra-abdominal pressure unmask a weakness and enlarge an existing hernia:

- Chronic cough (chronic obstructive pulmonary disease, tuberculosis, smoking).
- Straining at micturition (benign prostatic enlargement, urethral stricture) or defecation (chronic constipation).
- Heavy lifting and manual labour, a common occupational history in farmers and labourers.
- Ascites, pregnancy, obesity and intra-abdominal tumours.
- Peritoneal dialysis.

These factors must be sought in every patient. A new hernia in an elderly man may be the first sign of a colorectal cancer causing constipation, or of prostatic obstruction; and an untreated cough or prostatic obstruction increases recurrence after repair.`,
        },
        {
          title: 'How strangulation happens',
          content: `When bowel enters a sac through a narrow neck, venous return is obstructed first because veins have thin walls and low pressure. The trapped loop becomes congested and oedematous, which further increases its volume and tightens the constriction. Arterial inflow then fails, and ischaemia progresses to infarction, usually within hours. Bacteria and toxins translocate through the ischaemic wall into the sac fluid, which becomes blood-stained and later foul-smelling. Untreated, the bowel perforates, producing peritonitis or a faecal fistula in the groin. Narrow, rigid necks (femoral hernia, small umbilical and paraumbilical defects, recurrent hernias) carry the highest risk. Large, wide-necked direct inguinal hernias rarely strangulate.`,
        },
      ],
    },
    {
      title: 'Classification Systems',
      content: `Classification is useful when it changes management or allows outcomes to be compared. In examinations, candidates are expected to know at least one groin and one ventral system and to explain why they matter.`,
      subsections: [
        {
          title: 'Groin hernias: Nyhus classification',
          content: `| Nyhus type | Description |
|---|---|
| I | Indirect hernia with a normal internal ring (typical in children) |
| II | Indirect hernia with a dilated internal ring but intact posterior wall |
| IIIA | Direct hernia (posterior wall defect) |
| IIIB | Large indirect hernia eroding the posterior wall, or pantaloon hernia |
| IIIC | Femoral hernia |
| IV | Recurrent hernia: A direct, B indirect, C femoral, D combined |

Nyhus is anatomical and links naturally to the operation: a type I hernia needs only herniotomy and, at most, tightening of the deep ring, whereas type III hernias need posterior wall reconstruction.`,
        },
        {
          title: 'Groin hernias: EHS classification',
          content: `The European Hernia Society (EHS) groin classification, adopted by the HerniaSurge international guidelines, records three items:

| Item | Codes |
|---|---|
| Primary or recurrent | P or R |
| Location | L (lateral, indirect), M (medial, direct), F (femoral) |
| Size of defect | 0 (not detectable), 1 (up to 1.5 cm, one fingertip), 2 (1.5–3 cm, two fingertips), 3 (more than 3 cm) |

A large primary indirect hernia would therefore be recorded as P L3. The size is estimated intraoperatively using the fingertip (about 1.5 cm) or the length of a laparoscopic instrument jaw. The system is simple, reproducible and allows audit.`,
        },
        {
          title: 'Ventral and incisional hernias',
          content: `The EHS classification of primary ventral hernias (Muysoms and colleagues, 2009) separates **midline** hernias (epigastric and umbilical) from **lateral** hernias (Spigelian and lumbar), and records the defect width: small (under 2 cm), medium (2–4 cm) and large (over 4 cm).

For **incisional** hernia the EHS uses location and width:

| Zone | Location |
|---|---|
| M1 | Subxiphoid |
| M2 | Epigastric |
| M3 | Umbilical |
| M4 | Infraumbilical |
| M5 | Suprapubic |
| L1 | Subcostal |
| L2 | Flank |
| L3 | Iliac |
| L4 | Lumbar |

| Width class | Defect width |
|---|---|
| W1 | Under 4 cm |
| W2 | 4–10 cm |
| W3 | More than 10 cm |

The width is measured between the most lateral fascial edges, and with multiple defects it is measured across all of them. The record also notes whether the hernia is recurrent and the defect length.`,
        },
        {
          title: 'Grading risk: the Ventral Hernia Working Group',
          content: `The Ventral Hernia Working Group (2010) graded patients by their risk of surgical site occurrence, which helps choose mesh type and position:

| Grade | Description | Example |
|---|---|---|
| 1 Low risk | No comorbidity, no history of wound infection | Healthy adult |
| 2 Comorbid | Smoker, obesity, diabetes, immunosuppression, COPD | Obese diabetic patient |
| 3 Potentially contaminated | Previous wound infection, stoma present, violation of the gut | Repair with stoma reversal |
| 4 Infected | Infected mesh, septic dehiscence | Chronic mesh sinus |

A later modification collapsed this into three grades. The practical message is unchanged: the more contaminated the field and the sicker the patient, the more careful the surgeon must be about synthetic mesh placement, and the more important preoperative optimisation becomes.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment of a Hernia',
      content: `Most hernias are diagnosed clinically. The history and examination answer five questions: is it a hernia, where is it, what state is it in, what has caused it, and is the patient fit for repair?`,
      subsections: [
        {
          title: 'History',
          content: `- **The lump**: when it was first noticed, whether it goes away on lying down, whether it is getting bigger, whether it has ever become stuck.
- **Pain**: a dragging ache at the end of the day is typical; sudden severe pain suggests obstruction or strangulation.
- **Obstructive symptoms**: colicky abdominal pain, vomiting, distension, failure to pass flatus.
- **Precipitating factors**: cough, urinary symptoms (hesitancy, poor stream, nocturia), constipation or change in bowel habit, heavy work, weight gain.
- **Past history**: previous repair (recurrence), previous laparotomy, wound infection, caesarean sections.
- **Fitness**: cardiorespiratory disease, diabetes, anticoagulants and antiplatelet drugs, smoking.
- **Social**: occupation, time off work that can be afforded, and the patient's own priorities.`,
        },
        {
          title: 'Examining the groin',
          content: `Examine the patient **standing** first, with the groin and scrotum fully exposed, and compare both sides. Look for a lump, ask the patient to cough and watch for an expansile impulse. Feel the lump: is it possible to get above it (a scrotal lump you can get above is not a hernia)? Is it reducible, and does it reduce towards the deep ring (obliquely, upwards and laterally) or straight back? Is there a cough impulse? Then examine the patient lying, reduce the hernia and occlude the deep ring with a finger about 1–1.5 cm above the midpoint of the inguinal ligament (not the midinguinal point, which marks the femoral artery) while the patient coughs: control suggests an indirect hernia. This deep ring occlusion test is a classic examination exercise, but its reliability is poor, and the final distinction between direct and indirect is made at operation.

The key relationship is to the **pubic tubercle**. An inguinal hernia emerges above and medial to the pubic tubercle; a femoral hernia lies below and lateral to it. In an obese patient the tubercle can be found by following the adductor longus tendon up to its origin. Always examine the external genitalia (testes, hydrocele), both groins, the abdomen (scars, masses, ascites, distended bladder), and the hernial orifices on the other side. A rectal examination and assessment of the prostate are indicated in older men with urinary symptoms.`,
        },
        {
          title: 'Differential diagnosis of a groin lump',
          content: `| Condition | Distinguishing features |
|---|---|
| Inguinal hernia | Above and medial to pubic tubercle, cough impulse, reducible, cannot get above a scrotal extension |
| Femoral hernia | Below and lateral to pubic tubercle, often irreducible, small, may have no impulse |
| Hydrocele of the tunica vaginalis | Scrotal, can get above it, testis not separately palpable, transilluminates |
| Encysted hydrocele of the cord | Smooth, mobile, moves down with traction on the testis, transilluminates, no impulse |
| Lipoma of the cord | Soft, lobulated, no impulse; often found only at operation |
| Inguinal lymphadenopathy | Often multiple, firm, no impulse; look for a source in the leg, perineum or anal canal |
| Saphena varix | At the saphenous opening, soft, compressible, fluid thrill on percussion of the saphenous vein, disappears lying down, varicose veins present |
| Femoral artery aneurysm | Expansile pulsation, bruit |
| Undescended or ectopic testis | Empty scrotum on that side |
| Psoas abscess | Below the inguinal ligament lateral to the femoral artery, fluctuant, back pain, spinal tuberculosis |

In women, an **inguinal endometrioma**, a hydrocele of the canal of Nuck and round ligament varicosities in pregnancy can all mimic hernia.`,
        },
        {
          title: 'Ventral and incisional hernias',
          content: `Examine the abdominal wall with the patient supine and then ask the patient to raise the head and shoulders off the bed (or straight leg raise), which tenses the muscles and brings out the defect. Palpate the edges of the fascial defect and estimate its width, count the defects (incisional hernias are often multiple, "Swiss cheese" defects), and assess the skin for ulceration, thinning and intertrigo. A large hernia that does not reduce when the patient lies down may have **loss of domain**: the contents have lived outside the abdomen so long that the abdominal cavity has contracted, and forced reduction will raise intra-abdominal pressure and cause respiratory compromise and abdominal compartment syndrome.

**Divarication (diastasis) of the recti** is a midline bulge from xiphoid to umbilicus caused by widening and thinning of the linea alba, with no fascial defect. It is common after pregnancy and in obese men. It is not a hernia, does not strangulate, and does not need surgery unless it is symptomatic or associated with a true hernia.`,
        },
        {
          title: 'Imaging',
          content: `A clear clinical hernia needs no imaging. Investigations are used for diagnostic doubt, for planning complex repairs, for the emergency patient, and for fitness for surgery.

| Modality | Main use | Points of interpretation |
|---|---|---|
| Ultrasound | Groin pain or swelling with no palpable hernia; distinguishing hernia from hydrocele, nodes and lipoma | Dynamic scanning with Valsalva shows movement of contents; operator dependent; widely available and cheap |
| CT abdomen and pelvis | Complex or recurrent ventral hernia planning, obturator and Spigelian hernias, the obese patient, suspected strangulation in an atypical site | Measures defect width and the hernia sac and abdominal cavity volumes; shows bowel wall thickening, poor enhancement and free fluid in strangulation |
| MRI | Occult groin hernia when ultrasound is negative, sportsman groin pain | Most sensitive for occult hernia and for other causes of groin pain (adductor and pubic bone pathology) |
| Herniography | Largely historical | Invasive; replaced by ultrasound and MRI |
| Plain abdominal radiograph | Suspected bowel obstruction | Dilated loops; gas in a groin shadow; does not confirm strangulation |

The HerniaSurge guidelines recommend ultrasound as the first imaging test for an uncertain groin hernia, followed by MRI if ultrasound is negative and suspicion persists. For large incisional hernias, CT measurement of hernia sac volume relative to abdominal cavity volume is used to define loss of domain; volume ratios above about 20–25% are commonly taken to predict difficulty closing the abdomen and to prompt adjuncts such as preoperative botulinum toxin or progressive pneumoperitoneum.`,
        },
        {
          title: 'Laboratory tests and fitness for surgery',
          content: `For elective repair in a healthy adult, tests are guided by age and comorbidity: full blood count, blood glucose or HbA1c in diabetics or at-risk patients, urinalysis, electrolytes and creatinine in older patients and those on diuretics, ECG for cardiac risk, and chest radiograph only if indicated. Assessment of prostatic symptoms and, where appropriate, prostate-specific antigen should be done in older men with lower urinary tract symptoms, and a bowel investigation in older patients with altered bowel habit or anaemia. Viral screening (HIV, hepatitis B and C) follows local policy.

In the **emergency**, measure full blood count (leucocytosis), urea and electrolytes (vomiting causes dehydration, hypokalaemia and prerenal failure), blood glucose, serum lactate and arterial or venous blood gas, and group and save. A raised lactate, leucocytosis and metabolic acidosis increase the probability of strangulation but a normal result does not exclude it; the clinical picture overrides the laboratory.`,
        },
      ],
    },
    {
      title: 'Inguinal Hernia: Decisions and Repairs',
      content: `The aim of inguinal hernia surgery is a durable repair with the least possible chronic pain, performed safely and at low cost, with quick return to normal activity. The HerniaSurge international guidelines (2018) summarise the evidence and are the reference for current practice.`,
      subsections: [
        {
          title: 'Who needs surgery, and when',
          content: `- **Symptomatic hernia in an adult**: offer elective repair.
- **Minimally symptomatic or asymptomatic hernia in a man**: watchful waiting is a safe option. Randomised trials (Fitzgibbons and colleagues in the United States, O'Dwyer and colleagues in the United Kingdom) showed that the risk of acute incarceration was low, but most men eventually crossed over to surgery because symptoms developed, so many surgeons recommend repair to fit patients. In a setting where emergency surgery is delayed and dangerous, the balance tips firmly towards elective repair.
- **Women**: repair groin hernias promptly, because a significant proportion of apparent inguinal hernias in women prove to be femoral, and femoral hernias strangulate. HerniaSurge suggests a laparoendoscopic approach in women where expertise exists, because it examines and covers the femoral ring.
- **Irreducible, tender or obstructed hernia**: emergency surgery.
- **Recurrent hernia**: repair through the unoperated plane (posterior after an anterior repair, anterior after a posterior repair).

Before booking, treat the cause of raised pressure where possible: control cough, treat bladder outlet obstruction (catheterise or treat the prostate first when retention is likely), relieve constipation, encourage smoking cessation and weight loss.`,
        },
        {
          title: 'Anaesthesia and prophylaxis',
          content: `Open inguinal hernia repair can be done under general, regional (spinal) or **local anaesthesia**. HerniaSurge recommends local anaesthesia for open repair of primary reducible hernias in experienced hands, because it is safe, cheap, avoids urinary retention and allows same-day discharge; it is especially valuable in the elderly and in resource-limited settings. A mixture of lidocaine and bupivacaine is used as a field block (ilioinguinal and iliohypogastric nerve block medial to the anterior superior iliac spine, skin and subcutaneous infiltration along the incision, and infiltration around the neck of the sac and the pubic tubercle). The maximum doses must be respected: lidocaine about 3 mg/kg plain (sources differ, quoting 3–4.5 mg/kg) or 7 mg/kg with adrenaline, and bupivacaine about 2 mg/kg (commonly capped at 150 mg in an adult). Weigh the patient and calculate the dose before you start.

Routine **antibiotic prophylaxis** is not recommended by HerniaSurge for open mesh repair in low-risk patients in centres with low infection rates, but it is recommended where surgical site infection rates are high or patient risk factors exist. In many Nigerian hospitals a single intravenous dose of a cephalosporin at induction (for example cefazolin 2 g IV, or ceftriaxone 1 g IV where that is local policy) is standard. Venous thromboembolism prophylaxis follows the patient's risk assessment; most day-case local anaesthetic repairs need only early mobilisation.`,
        },
        {
          title: 'Steps common to all anterior repairs',
          content: `1. Make a skin crease incision about 2 cm above and parallel to the medial two thirds of the inguinal ligament.
2. Divide the superficial fascia and ligate the superficial epigastric and external pudendal veins.
3. Open the external oblique aponeurosis in the line of its fibres through the superficial ring, protecting the ilioinguinal nerve beneath it.
4. Identify and preserve the ilioinguinal, iliohypogastric and genital nerves, and mobilise the cord off the pubic tubercle.
5. Open the cremaster and look for an indirect sac on the anterolateral aspect of the cord. Separate it from the vas and vessels up to the deep ring, open it if indicated, reduce the contents, transfix and excise it at the neck (or invert a small sac). Do not dissect the distal part of a large scrotal sac; divide it in the canal and leave the distal part open to reduce the risk of haematoma and testicular ischaemia.
6. Assess the posterior wall and the femoral ring. A direct sac is inverted with a purse-string or imbricating suture and is not usually excised.
7. Repair the posterior wall (tissue or mesh), close the external oblique over the cord, then the superficial fascia and skin.`,
        },
        {
          title: 'Tissue (non-mesh) repairs',
          content: `- **Bassini (described 1887)**: the conjoint tendon (with transversalis fascia, the "triple layer") is sutured to the inguinal ligament with interrupted non-absorbable sutures. It was the first effective repair. Modified versions that suture tissues under tension without opening the transversalis fascia had high recurrence rates and are no longer recommended.
- **Shouldice**: the transversalis fascia is incised and repaired in two overlapping layers, followed by two further layers bringing the conjoint tendon to the inguinal ligament, all with continuous fine non-absorbable suture. In specialist centres it has excellent results and it is the best evidence-supported tissue repair, but it is technically demanding and outcomes depend heavily on the surgeon.
- **Darn repair**: a continuous lattice of nylon or polypropylene between the conjoint tendon and inguinal ligament; still widely used in some African and Asian centres where mesh is unavailable, with results that depend on technique.
- **Desarda**: an undetached strip of external oblique aponeurosis is sutured between the inguinal ligament and the internal oblique to form a new posterior wall. Some trials suggest results comparable to Lichtenstein in the short term, making it an option where mesh is not available or is refused.

HerniaSurge recommends mesh repair for adult inguinal hernia, and Shouldice as the tissue repair of choice when mesh is not used.`,
        },
        {
          title: 'The Lichtenstein tension-free repair',
          content: `Lichtenstein and colleagues described the tension-free hernioplasty in 1989, and it is now the reference open repair worldwide. The defect is not closed under tension; instead a sheet of flat, macroporous, lightweight or medium-weight polypropylene mesh (typically about 7 x 15 cm, trimmed to fit) reinforces the whole floor of the canal.

1. Overlap the pubic tubercle medially by about 2 cm, without anchoring the suture through the periosteum, which causes pain.
2. Suture the lower edge of the mesh to the shelving edge of the inguinal ligament with a continuous non-absorbable monofilament suture, from the pubic tubercle to just lateral to the deep ring.
3. Fix the upper edge to the internal oblique aponeurosis with a few interrupted sutures, taking care to avoid the iliohypogastric nerve.
4. Slit the lateral end of the mesh to create two tails that pass around the cord at the deep ring; cross them and suture them together to recreate a snug new ring, and tuck the tails under the external oblique lateral to the ring.
5. Leave the mesh with a slight laxity (a gentle dome) so that it is still tension-free when the patient stands and the abdominal wall moves.

Recurrence after Lichtenstein repair in experienced hands is low, typically quoted at 1–4% depending on follow-up, compared with considerably higher rates for poorly performed tissue repairs. Variations include the mesh plug and patch repair, the Prolene Hernia System (a bilayer device with preperitoneal and onlay components), and preperitoneal open repairs (Kugel, transinguinal preperitoneal), all of which aim to cover the posterior wall widely.`,
        },
        {
          title: 'TAPP and TEP compared',
          content: `Laparoendoscopic repair places a large mesh in the preperitoneal space behind the myopectineal orifice, covering the indirect, direct and femoral spaces at once. It applies the physical principle described by Stoppa: intra-abdominal pressure presses the mesh against the wall instead of pushing it out of a defect.

| Feature | TAPP (transabdominal preperitoneal) | TEP (totally extraperitoneal) |
|---|---|---|
| Access | Enters the peritoneal cavity, then a peritoneal flap is raised | Stays in the preperitoneal space throughout, created by balloon or blunt dissection |
| View | Familiar intraperitoneal anatomy; both groins and contralateral hernia seen easily | Working space smaller; anatomy less familiar to beginners |
| Peritoneal closure | Required (suture or tacks) to avoid bowel adhesion to mesh | Not required |
| Risks | Visceral injury, port-site hernia, adhesive obstruction from peritoneal gaps | Conversion if peritoneum tears, harder after previous lower abdominal surgery |
| Learning curve | Somewhat shorter | Longer |

Both are usually performed under general anaesthesia. HerniaSurge regards TEP and TAPP as equivalent in outcome when performed by experienced surgeons, and recommends that the surgeon uses the approach he or she is expert in. The mesh should be at least about 10 x 15 cm, so that it overlaps all three hernia sites widely. Fixation can often be avoided in TEP for small and medium hernias; for large direct defects, fixation with tacks or glue to Cooper ligament and the medial abdominal wall reduces recurrence. Fixation must never be placed below the iliopubic tract lateral to the inferior epigastric vessels (triangle of pain) or in the triangle of doom.`,
        },
        {
          title: 'When to choose laparoendoscopic repair',
          content: `- **Bilateral hernias**: both sides are repaired through the same ports.
- **Recurrence after an open anterior repair**: the posterior plane is unscarred.
- **Women**: the femoral ring is inspected and covered.
- **Patients who need a rapid return to work**: there is less early pain and a modestly lower risk of chronic pain compared with open mesh repair.

Laparoendoscopic repair is less suitable for very large irreducible inguinoscrotal hernias, after previous radical prostatectomy or extensive lower abdominal surgery (relative), and in patients unfit for general anaesthesia. It also needs equipment, disposables and a long learning curve; in many Nigerian centres it is not yet routine, and open Lichtenstein repair under local anaesthesia remains the workhorse.`,
        },
      ],
    },
    {
      title: 'Femoral Hernia',
      content: `Femoral hernia is the hernia most likely to be missed and most likely to strangulate. It is commonest in older women, but it occurs in men too. Because of the narrow, rigid ring, a substantial fraction present as emergencies, and Richter hernia is particularly associated with the femoral site. The sac emerges through the femoral canal below the inguinal ligament, then turns upwards through the saphenous opening and may lie over the inguinal ligament, which can make it look inguinal; the relationship to the pubic tubercle (below and lateral) is the key.

**Every femoral hernia should be repaired**, promptly when elective, and immediately when irreducible and tender. Watchful waiting has no place.`,
      subsections: [
        {
          title: 'Operative approaches',
          content: `| Approach | Incision | Use | Comment |
|---|---|---|---|
| Low (Lockwood, infrainguinal) | Over the lump, below the inguinal ligament | Elective, small, reducible hernia | Simple; difficult to resect bowel; ring closed by suturing inguinal to pectineal ligament or with a mesh plug |
| High (McEvedy) | Vertical or oblique incision above the ligament, extraperitoneal approach through the lateral rectus sheath | Emergency and strangulated hernia | Peritoneum can be opened for bowel inspection and resection |
| Inguinal (Lotheissen) | Through the inguinal canal and posterior wall | Combined inguinal and femoral hernias | Disrupts the inguinal floor, which must then be repaired |
| Laparoendoscopic (TEP or TAPP) | Ports | Elective repair, especially in women and bilateral cases | Covers all groin openings |

When the neck is too tight to reduce the contents, the constriction is relieved by carefully incising the lacunar ligament medially, remembering the possible abnormal obturator artery; alternatively the inguinal ligament can be divided and repaired. Contents must be inspected for viability before they are returned; a knuckle of bowel that is allowed to slip back unseen may be a gangrenous Richter hernia.`,
        },
      ],
    },
    {
      title: 'Umbilical, Paraumbilical and Epigastric Hernias',
      content: `Midline primary ventral hernias are common in both children and adults, and their management differs sharply between the two.`,
      subsections: [
        {
          title: 'Umbilical hernia in children',
          content: `The congenital umbilical hernia of infancy is a defect of the umbilical ring with the sac covered by normal skin. It is especially common in African children and in premature babies, and is associated with congenital hypothyroidism, Down syndrome and Beckwith–Wiedemann syndrome. Most close spontaneously, and strangulation is rare. Strapping, coins and binders do not help and may cause skin injury, and parents should be reassured. Repair is offered if the hernia persists beyond about 4–5 years of age, if it is large with a wide defect that is unlikely to close, or if it has caused incarceration. Repair is a simple subumbilical curved incision, reduction or excision of the sac and closure of the fascial defect with interrupted sutures; mesh is not used in children. Proboscoid hernias with excess skin may need umbilicoplasty.`,
        },
        {
          title: 'Umbilical and paraumbilical hernia in adults',
          content: `In adults the hernia usually passes through a weakness beside the umbilical cicatrix (paraumbilical hernia), and the distinction from a true umbilical hernia has little practical importance. Risk factors are obesity, multiparity, ascites and chronic cough. The neck is often narrow relative to the contents, so incarceration and strangulation of omentum or bowel are common, and in obese patients the sac may contain several loculi.

The European and Americas Hernia Societies guideline (Henriksen and colleagues, 2020) recommends:

- Elective repair for symptomatic hernias; watchful waiting is acceptable for small asymptomatic ones.
- **Mesh** repair for defects of 1 cm or more, because it reduces recurrence compared with suture repair; simple suture repair may be used for defects under 1 cm.
- An open **preperitoneal flat mesh** as the preferred open technique, overlapping the defect by about 3 cm, with the fascia closed over it.
- Laparoscopic repair (intraperitoneal onlay mesh, or extraperitoneal techniques) to be considered for larger defects, patients with obesity and those with concomitant diastasis.

The traditional **Mayo "vest over pants"** overlap repair is no longer recommended because it has a higher recurrence rate and no advantage over simple closure or mesh. Smoking cessation and weight loss before elective repair reduce complications.`,
        },
        {
          title: 'Epigastric hernia',
          content: `Epigastric hernias occur through the linea alba between the xiphoid and umbilicus, often in young and middle-aged men. They usually contain extraperitoneal fat (a "fatty hernia of the linea alba") rather than a true sac with bowel, and they are often small, tender and multiple. Pain may be out of proportion to size, and symptoms can mimic peptic ulcer disease, so other causes of epigastric pain should be considered. Repair is by excision or reduction of the fat and suture closure for small defects, or mesh for larger and multiple ones. Mark the lump before anaesthesia, because small epigastric hernias can be impossible to find once the patient is supine and relaxed.`,
        },
      ],
    },
    {
      title: 'Incisional Hernia: Prevention and Repair',
      content: `Incisional hernia is a protrusion through a defect in a previous incision or port site. Most present within the first two or three years after surgery, but some appear much later. In Nigerian practice the commonest antecedent operations are midline laparotomies (often emergency laparotomies for typhoid perforation, trauma or obstruction), caesarean sections and other gynaecological procedures.`,
      subsections: [
        {
          title: 'Risk factors',
          content: `| Category | Risk factors |
|---|---|
| Patient | Obesity, smoking, diabetes, malnutrition and hypoalbuminaemia, steroids and immunosuppression, chronic cough, ascites, abdominal aortic aneurysm, connective tissue disorders, older age |
| Wound | Surgical site infection (the strongest single factor), haematoma, seroma, burst abdomen |
| Operation | Midline incision, emergency surgery, contaminated surgery, poor closure technique (large bites, short suture length, fast-absorbing or braided suture, tension), stomas brought out through the wound |

Because many of these are modifiable, incisional hernia is largely preventable.`,
        },
        {
          title: 'Prevention: closing the abdomen well',
          content: `The European Hernia Society guidelines on closure of abdominal wall incisions (Muysoms and colleagues, 2015) recommend:

- A non-midline incision where it gives adequate access.
- Closure of a midline incision with a **continuous**, **slowly absorbable** monofilament suture, as a single-layer aponeurotic (mass) closure without separate closure of the peritoneum.
- The **small bites** technique: bites of about 5 mm from the wound edge placed about 5 mm apart, through the aponeurosis only.
- A **suture length to wound length ratio of at least 4:1** (the Jenkins rule).

The STITCH trial (Deerenberg and colleagues, Lancet 2015) showed that small bites significantly reduced incisional hernia at one year compared with the traditional large bite technique (1 cm bites, 1 cm apart). The PRIMA trial (Jairam and colleagues, Lancet 2017) showed that prophylactic mesh reinforcement (onlay or sublay) at the time of midline laparotomy reduced incisional hernia in high-risk patients (abdominal aortic aneurysm or obesity), and the EHS guidance suggests prophylactic mesh may be considered in such groups. Avoiding wound infection (antibiotic prophylaxis, wound protection, delayed primary closure of contaminated wounds) and keeping suture tension gentle to avoid cutting through are equally important.`,
        },
        {
          title: 'Assessment and optimisation',
          content: `Not every incisional hernia needs repair: a wide-necked, asymptomatic hernia in a frail patient can be observed with a supportive binder. Indications for repair include pain, enlargement, skin problems, incarceration or a narrow neck. Before elective repair:

- Stop smoking for at least 4–6 weeks.
- Lose weight; many units set a body mass index threshold for elective repair, often around 35–40 kg/m2.
- Optimise diabetes (HbA1c targets vary between units).
- Treat malnutrition and cough; control ascites.
- Obtain CT to measure defect width, number of defects, the volume of the sac relative to the abdomen, and the state of the muscles.

For hernias with loss of domain, **preoperative progressive pneumoperitoneum** (Goñi Moreno technique, gradually insufflating air over one to two weeks to stretch the abdominal cavity) and **botulinum toxin A** injected into the lateral abdominal muscles several weeks before surgery (producing temporary flaccid paralysis and lengthening) are used in specialist centres.`,
        },
        {
          title: 'Mesh positions in ventral repair',
          content: `| Position | Where the mesh lies | Advantages | Disadvantages |
|---|---|---|---|
| Onlay | On the anterior rectus sheath under subcutaneous fat | Technically simple | Large subcutaneous dissection, seroma, wound infection |
| Inlay | Bridging the defect, sutured to the fascial edges | None that justify routine use | High recurrence; mesh is not overlapped |
| Sublay (retromuscular) | Behind rectus, on the posterior sheath | Mesh protected from bowel and subcutaneous infection, well vascularised bed, low recurrence | Requires careful dissection; limited by linea semilunaris unless extended |
| Preperitoneal | Between transversalis fascia and peritoneum | Similar biological advantages to sublay | Peritoneum is thin and tears |
| Intraperitoneal (underlay, IPOM) | On the peritoneal surface | Laparoscopic placement, avoids wound dissection | Needs coated (anti-adhesive) mesh, adhesions, fixation pain, bowel erosion risk |

The **Rives–Stoppa** retromuscular repair, with closure of the posterior sheath behind the mesh and of the anterior fascia in front of it, is regarded as the standard open repair for midline incisional hernia. The mesh should overlap the defect by at least 5 cm in all directions.`,
        },
        {
          title: 'Component separation for large defects',
          content: `When the fascia cannot be closed in the midline without tension, myofascial release (component separation) gains length:

- **Anterior component separation** (Ramirez, 1990): the external oblique aponeurosis is incised vertically about 1–2 cm lateral to the linea semilunaris, and external oblique is separated from internal oblique in the avascular plane. This allows each rectus complex to advance medially by several centimetres, most at the level of the umbilicus. The original technique required wide subcutaneous flaps, with high rates of skin necrosis and wound infection; perforator-sparing and endoscopic variations reduce this.
- **Posterior component separation by transversus abdominis release (TAR)** (Novitsky and colleagues, 2012): the posterior rectus sheath is incised just medial to the linea semilunaris, the transversus abdominis muscle is divided, and the preperitoneal or pretransversalis plane is developed laterally as far as the psoas. This creates a very large space for a sublay mesh, preserves the neurovascular bundles and avoids skin flaps.

These are specialist operations. The resident should know the principles, the anatomy of the planes and the reasons why they work, and should recognise when a patient needs referral to a surgeon experienced in abdominal wall reconstruction.`,
        },
        {
          title: 'Laparoscopic ventral hernia repair',
          content: `Laparoscopic repair with an intraperitoneal coated mesh (IPOM) avoids a large wound and reduces wound infection, and is useful for multiple small defects ("Swiss cheese" hernias), for obese patients and for recurrent hernias. Closing the defect before placing the mesh (IPOM plus) reduces seroma and bulging. Disadvantages are cost of coated mesh and tackers, the risk of unrecognised enterotomy during adhesiolysis, and fixation pain. Newer minimally invasive retromuscular techniques (endoscopic and robotic) place an uncoated mesh outside the peritoneum and are spreading. For large defects with loss of domain or skin problems, open reconstruction remains preferable.`,
        },
      ],
    },
    {
      title: 'Parastomal and Uncommon Hernias',
      content: `Some hernias are rare but appear repeatedly in examinations because they are easily missed and dangerous.`,
      subsections: [
        {
          title: 'Parastomal hernia',
          content: `A parastomal hernia is an incisional hernia beside a stoma. It is very common after end colostomy and less common after ileostomy and ileal conduit, with risk rising over time. Risk factors include obesity, a large trephine, emergency surgery, malnutrition and raised intra-abdominal pressure. Symptoms include a bulge, difficulty fitting the appliance with leakage, pain and obstruction.

The European Hernia Society guidelines on parastomal hernia (Antoniou and colleagues, 2018) found only weak evidence that bringing the stoma through the rectus muscle (the traditional teaching) prevents herniation, and recommend prophylactic mesh at the time of a permanent end colostomy, although later trials have given conflicting results and practice varies. Repair, when needed, is with mesh; suture repair of the defect alone has a high recurrence rate. The laparoscopic **Sugarbaker** technique (a coated mesh covering the defect with the bowel lateralised beneath it) has lower recurrence than the simple keyhole mesh. Relocation of the stoma is an alternative but creates a new site at risk.`,
        },
        {
          title: 'Spigelian, obturator and lumbar hernias',
          content: `| Hernia | Site | Typical patient and presentation | Diagnosis and treatment |
|---|---|---|---|
| Spigelian | Spigelian aponeurosis at the lateral edge of rectus, usually at or below the arcuate line | Middle-aged adults; localised pain and tenderness; the sac lies deep to external oblique (interparietal), so a lump may not be felt | Ultrasound or CT; mesh repair, open or laparoscopic; high risk of incarceration because of a narrow neck |
| Obturator | Obturator canal | Elderly, thin, multiparous women; small bowel obstruction, often Richter type; **Howship–Romberg sign** (pain along the medial thigh from obturator nerve compression, worse with hip extension and medial rotation) | CT is diagnostic; usually laparotomy or laparoscopy; high mortality because of delayed diagnosis |
| Lumbar (inferior, Petit) | Inferior lumbar triangle (iliac crest, latissimus dorsi, external oblique) | Rare, sometimes after trauma | Mesh repair |
| Lumbar (superior, Grynfeltt) | Superior lumbar triangle (12th rib, internal oblique, erector spinae) | Commoner of the two lumbar hernias; also after flank incisions | CT; mesh repair |
| Sciatic and perineal | Greater sciatic foramen; pelvic floor, often after abdominoperineal resection | Very rare | Specialist repair |`,
        },
      ],
    },
    {
      title: 'The Emergency Hernia',
      content: `Obstructed and strangulated hernias are a common surgical emergency in West Africa and the main reason that untreated hernia kills. Delay in presentation is common, often after attempts at manipulation or traditional treatment at home. The principles are resuscitation, timely surgery, careful assessment of the contents and a safe repair.`,
      subsections: [
        {
          title: 'Resuscitation and the decision to operate',
          content: `1. Assess airway, breathing and circulation; give oxygen if hypoxic.
2. Insert a wide-bore intravenous cannula and take blood for full blood count, electrolytes, urea and creatinine, glucose, lactate and group and save.
3. Give intravenous crystalloid (Hartmann solution or normal saline) guided by heart rate, blood pressure and urine output; correct potassium.
4. Pass a nasogastric tube to decompress the stomach and reduce the risk of aspiration at induction.
5. Insert a urinary catheter and monitor hourly urine output.
6. Give analgesia and intravenous antibiotics covering Gram-negative and anaerobic organisms when strangulation is suspected (for example ceftriaxone with metronidazole, according to local policy).
7. Book theatre without waiting for complete correction of every abnormality; resuscitation continues in the anaesthetic room.

**Taxis** (gentle manual reduction, often after analgesia and with the patient in the Trendelenburg position) can be attempted for an irreducible but non-tender hernia of short duration with no signs of strangulation, particularly in children with inguinal hernia, followed by planned repair. It must not be forced, must not be attempted when strangulation is suspected, and must not be used for femoral hernias, because of the risk of reducing gangrenous bowel or reduction en masse. A patient whose obstruction persists after reduction needs urgent exploration.`,
        },
        {
          title: 'Operative assessment of bowel viability',
          content: `At operation, open the sac before dividing the constricting ring, so that the contents do not slip back unseen, and aspirate and send the sac fluid for culture. Then release the constriction and draw out enough bowel to inspect both the trapped loop and the constriction rings at each end.

| Sign | Viable bowel | Non-viable bowel |
|---|---|---|
| Colour | Pink or recovers from dark red to pink after release | Black, green or remains purple |
| Serosa | Shiny | Dull, lustreless |
| Peristalsis | Present, or returns on gentle stimulation | Absent |
| Mesenteric vessels | Pulsatile; bleeding from a cut edge is bright red | No pulsation; dark or no bleeding |
| Wall | Firm, normal thickness | Thin, friable, flaccid, or soft and oedematous |
| Constriction ring | Recovers colour | Persistent deep groove or perforation |

If viability is doubtful, wrap the bowel in warm moist packs and wait 5–10 minutes with 100% oxygen before re-inspecting. Gangrenous bowel is resected with a primary anastomosis in a stable patient; in a shocked patient with peritonitis, damage control with stomas may be safer. A constriction ring that remains doubtful can be invaginated with seromuscular sutures. Gangrenous omentum is excised.

When the strangulated bowel is not accessible from a groin incision (for example a low femoral incision), a separate lower midline or a McEvedy extension allows resection. In Richter hernia, inspect the antimesenteric wall carefully, because the patch of gangrene may be small.`,
        },
        {
          title: 'Mesh in the emergency setting',
          content: `For many years synthetic mesh was avoided in emergency repairs. The current evidence, summarised in HerniaSurge and the World Society of Emergency Surgery guidelines, is that synthetic mesh can be used safely in **clean** emergency repairs (incarcerated hernia with viable bowel) and in **clean-contaminated** fields (bowel resection without gross spillage), with recurrence benefits and without a large increase in infection. In **contaminated or dirty** fields (perforation, gross faecal contamination, frank pus), a tissue repair (Bassini, Shouldice or darn for the groin; suture repair for ventral hernias) or a staged approach is safer, with biological or biosynthetic mesh where available. In a resource-limited hospital, a sound tissue repair in a contaminated emergency, followed if necessary by an elective mesh repair later, is a perfectly correct choice.`,
        },
      ],
    },
    {
      title: 'Complications, Prognosis and Follow-up',
      content: `Complications are best understood by timing and by site. Most are minor and self-limiting, but a few (chronic pain, recurrence, mesh infection, testicular loss and bowel injury) shape the patient's view of the operation for life and are the commonest sources of complaint and litigation.`,
      subsections: [
        {
          title: 'Early complications',
          content: `| Complication | Features | Prevention and management |
|---|---|---|
| Urinary retention | Commoner in elderly men, after spinal or general anaesthesia, and with large fluid loads | Local anaesthesia, void before surgery; catheterise if needed |
| Haematoma (wound or scrotal) | Swelling and bruising; may displace the testis | Careful haemostasis, avoid dissecting the distal sac; most resolve, large tense ones need evacuation |
| Seroma | Fluid collection at the site of the reduced sac, very common after laparoendoscopic and incisional repair | Reassure; usually resolves; aspirate only if symptomatic, because aspiration risks infection |
| Surgical site infection | Erythema, discharge, fever | Asepsis, prophylaxis in high-risk settings; antibiotics and drainage |
| Ischaemic orchitis | Painful swollen testis within the first few days, from thrombosis of the pampiniform plexus; may progress to atrophy | Avoid excessive cord dissection and distal sac excision; analgesia, scrotal support; rarely, orchidectomy |
| Injury to bowel or bladder | Especially in sliding hernias and laparoscopic repair | Recognise and repair at the time |
| Vas or vessel injury | Vas division; femoral vessel injury from deep sutures | Identify structures; repair the vas; take care with deep bites at the femoral ring |`,
        },
        {
          title: 'Chronic postoperative inguinal pain',
          content: `Chronic postoperative inguinal pain is defined as bothersome moderate pain lasting at least 3 months after surgery. It is now the most important long-term complication of inguinal hernia repair, affecting a clinically meaningful minority of patients (HerniaSurge quotes an incidence of about 10–12% for some degree of chronic pain, with a much smaller proportion having severe, life-limiting pain). Risk factors include young age, female sex, high preoperative pain, severe early postoperative pain, recurrent hernia, and open rather than laparoendoscopic repair.

The pain may be **neuropathic** (burning, shooting, radiating to the scrotum, labium or thigh, with altered sensation, from nerve entrapment by sutures or mesh, or neuroma), **nociceptive** (inflammatory reaction, meshoma, periosteal sutures at the pubic tubercle) or **visceral** (ejaculatory pain from vas involvement).

Prevention: identify and preserve the nerves (pragmatic neurectomy of a nerve that is clearly injured or in the way of the mesh is acceptable), avoid sutures through nerves and periosteum, use lightweight mesh and appropriate fixation, and treat postoperative pain well. Management is multidisciplinary: analgesics and neuropathic agents, nerve blocks, and, for persistent neuropathic pain after at least 6 months to a year, surgical options such as mesh removal and triple neurectomy (ilioinguinal, iliohypogastric and genital nerves) in specialist hands.`,
        },
        {
          title: 'Recurrence',
          content: `Recurrence reflects technique more than any other factor: inadequate mesh overlap, especially at the pubic tubercle (the commonest site of recurrence after Lichtenstein), missed hernias (an indirect sac or femoral hernia not identified), mesh folding or migration, tension, infection, and uncorrected risk factors (smoking, cough, prostatism, obesity). Recurrent groin hernias are repaired through the virgin plane: laparoendoscopic after an anterior repair, and Lichtenstein after a laparoendoscopic repair. Recurrent ventral hernias generally need a retromuscular or reconstructive repair by an experienced surgeon.`,
        },
        {
          title: 'Mesh infection and other mesh problems',
          content: `Mesh infection presents with persistent wound discharge, a chronic sinus, cellulitis or abscess, sometimes months or years after surgery. Macroporous monofilament polypropylene (pores larger than about 75 micrometres, Amid type I) allows macrophages and fibroblasts to penetrate and is often salvageable with drainage, debridement, negative-pressure wound therapy and antibiotics. Microporous or multifilament meshes and expanded polytetrafluoroethylene harbour bacteria in spaces that leucocytes cannot enter and usually need removal. Other mesh complications include **meshoma** (a crumpled, contracted mesh mass causing pain), migration and erosion into bowel or bladder, and adhesive obstruction with intraperitoneal mesh. Patients should be told about these risks during consent.`,
        },
        {
          title: 'Prognosis and follow-up',
          content: `The outcome of elective hernia repair in a fit patient is excellent: most patients return to normal activity within one to two weeks, recurrence after a well-performed mesh repair is low, and serious morbidity is rare. Mortality after elective repair is very low, whereas mortality after emergency repair with bowel resection is many times higher, particularly in the elderly. This gap is the strongest argument for timely elective repair, and it is larger in settings where emergency presentation is late.

Patients should be advised to return to light activities as soon as they are comfortable, to drive when they can perform an emergency stop without pain, and to resume heavy lifting gradually; prolonged restriction of activity has no evidence of benefit after mesh repair. They should know the signs of complications (fever, wound discharge, scrotal swelling, recurrence of the lump, persistent pain) and where to seek help. For audit and training, every unit should record its hernia operations with the EHS classification, the technique and the complications, and review recurrence and chronic pain rates at follow-up. Routine long-term follow-up of every patient is not needed, but patients with complex ventral repairs and those in trials or audit should be reviewed.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The principles of hernia care are the same in all patients, but several groups need different decisions.`,
      subsections: [
        {
          title: 'Infants and children',
          content: `Paediatric inguinal hernia is an indirect hernia through a patent processus vaginalis, and the operation is **herniotomy** alone: the sac is separated from the cord, transfixed at the deep ring and excised, without any repair of the posterior wall and without mesh. In infants the canal is short and the deep and superficial rings almost overlie each other, so the sac can be reached through the superficial ring. Because incarceration is common in the first year of life, particularly in premature infants, repair should be arranged soon after diagnosis rather than deferred. Premature infants are at risk of postoperative apnoea and usually need overnight monitoring after general anaesthesia; awake spinal anaesthesia is used in some centres. An incarcerated hernia in an infant is usually reduced by taxis and repaired after the oedema settles, typically within a few days. Routine contralateral exploration is controversial; many surgeons now examine the other side laparoscopically or simply review the child. The details are covered in the library article on paediatric inguinal hernia and hydrocele.`,
        },
        {
          title: 'The elderly',
          content: `In older patients the decision is between the risk of elective repair and the risk of emergency surgery, which in the elderly carries a far higher mortality. Most fit older patients with symptomatic hernias benefit from elective repair, and local anaesthetic open mesh repair makes this safe even in those with significant cardiorespiratory disease. Always look for an underlying cause (prostatic obstruction, colorectal cancer, chronic lung disease). In the frail patient with an asymptomatic wide-necked hernia, watchful waiting with clear instructions about warning symptoms is reasonable. Femoral and obturator hernias are especially dangerous in elderly women.`,
        },
        {
          title: 'Pregnancy and women of childbearing age',
          content: `Groin swellings in pregnancy are commonly round ligament varicosities, which can mimic inguinal hernia and are best confirmed by ultrasound; they resolve after delivery. True inguinal and umbilical hernias in pregnancy are usually managed expectantly, with elective repair deferred until after delivery (often several months postpartum), because the risk of incarceration is low and surgery in pregnancy carries fetal risk. An incarcerated or strangulated hernia in pregnancy needs urgent surgery whatever the gestation, with obstetric involvement. In a woman who plans further pregnancies, many surgeons prefer to delay elective umbilical repair until childbearing is complete, or accept a higher recurrence risk; mesh is not contraindicated by future pregnancy but the decision should be shared.`,
        },
        {
          title: 'Cirrhosis with ascites',
          content: `Umbilical hernia is common in cirrhotic patients with ascites, because of raised intra-abdominal pressure and poor tissue quality. These hernias are prone to skin thinning, ulceration, leakage of ascitic fluid, spontaneous rupture (Flood syndrome, a surgical emergency with high mortality) and incarceration, especially after rapid removal of ascites by paracentesis or a shunt. The EHS and AHS guideline suggests elective repair in carefully selected patients after optimisation, because the outcome of emergency repair is much worse. Optimisation includes control of ascites with diuretics, paracentesis or transjugular intrahepatic portosystemic shunt, correction of coagulopathy and nutrition, and multidisciplinary planning with hepatologists; patients awaiting liver transplantation may be repaired at the transplant operation.`,
        },
      ],
    },
    {
      title: 'Hernia Care in Resource-Limited Settings',
      content: `Most of the world's unrepaired hernias are in low- and middle-income countries, and Nigeria carries a large share. The goals here are to increase the number of safe elective repairs, reduce emergency presentations and keep outcomes close to those in high-income settings at a fraction of the cost.`,
      subsections: [
        {
          title: 'Low-cost mesh',
          content: `Commercial mesh is expensive relative to local incomes. Sterilised polyethylene or polyester **mosquito-net mesh** has been studied as an alternative. A randomised trial in Uganda (Löfgren and colleagues, New England Journal of Medicine 2016) compared low-cost polyethylene mosquito-net mesh with commercial polypropylene mesh for Lichtenstein repair in adult men, and found no significant difference in recurrence or postoperative complications at one year. Other series from India and Africa report similar results. The mesh must be cut, washed and sterilised by a validated method (ethylene oxide where available; autoclaving has also been used but can alter some polymers), and it must be the right material: polyethylene or polyester, not insecticide-treated net. HerniaSurge regards sterilised low-cost mesh as an acceptable alternative where commercial mesh is unaffordable.`,
        },
        {
          title: 'Organisation and task sharing',
          content: `- **Local anaesthesia and day surgery** reduce cost, avoid the need for an anaesthetist for most elective repairs and free beds.
- **Surgical camps and outreach** (including partnerships such as Operation Hernia) have shown that high-volume, standardised Lichtenstein repair can be delivered safely in district hospitals.
- **Task sharing**: in several African countries, trained medical officers and non-physician clinicians perform hernia repairs with outcomes comparable to surgeons in randomised and observational studies, which supports structured training of general medical officers in Nigeria.
- **Health education** to dispel the belief that hernia is harmless, so that patients present before complications occur.
- **Prompt referral** of irreducible, tender hernias from primary care, with clear instructions not to attempt forceful reduction.`,
        },
        {
          title: 'Giant inguinoscrotal hernias',
          content: `Giant inguinoscrotal hernias, extending below the midpoint of the thigh in the standing position, are seen regularly in rural West African practice. They pose special problems: loss of domain, skin changes, sliding components, and respiratory compromise on reduction. Preoperative assessment includes respiratory function, nutrition and, where available, CT. Options include preoperative progressive pneumoperitoneum or botulinum toxin, debulking of omentum or even bowel resection to allow reduction, wide mesh repair and scrotal reconstruction. Postoperative ventilation and close monitoring for abdominal compartment syndrome may be needed. These are not cases for a junior surgeon working alone.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A hernia is the protrusion of a viscus through a defect in the wall of its containing cavity; the clinical state (reducible, irreducible, obstructed, strangulated) determines urgency.`,
    `An indirect inguinal hernia enters the deep ring lateral to the inferior epigastric vessels; a direct hernia bulges through Hesselbach triangle medial to them; the final distinction is made at operation.`,
    `Inguinal hernias lie above and medial to the pubic tubercle; femoral hernias lie below and lateral to it.`,
    `Femoral hernias have a rigid ring and a high risk of strangulation and Richter hernia; every femoral hernia should be repaired promptly.`,
    `Lichtenstein tension-free mesh repair and laparoendoscopic repair (TEP or TAPP) are the evidence-based standards for adult inguinal hernia; Shouldice is the best tissue repair.`,
    `Local anaesthesia is safe and cost-effective for open repair of reducible groin hernias, provided the maximum local anaesthetic doses are calculated and respected.`,
    `Women with groin hernias should be repaired promptly, because a significant proportion are femoral.`,
    `Adult umbilical hernias with a defect of 1 cm or more are best repaired with mesh; the Mayo repair is obsolete.`,
    `Incisional hernia is largely preventable: close midline incisions with a continuous slowly absorbable suture using small bites and a suture length to wound length ratio of at least 4:1.`,
    `The retromuscular (sublay) position is the preferred position for mesh in open ventral repair, with at least 5 cm overlap.`,
    `In a strangulated hernia, resuscitate, operate promptly, open the sac before releasing the ring, and assess bowel viability by colour, sheen, peristalsis and mesenteric pulsation.`,
    `Chronic postoperative inguinal pain is the most important long-term complication of groin hernia repair; nerve identification and careful fixation are the main means of prevention.`,
    `Sterilised low-cost mosquito-net mesh has outcomes comparable to commercial mesh in a randomised trial, and makes mesh repair possible in resource-limited settings.`,
  ],

  examTips: [
    `In a viva on the inguinal canal, describe the walls, the rings, the contents of the cord and the defence mechanisms (obliquity and shutter mechanism) in a fixed order; examiners reward a structured answer.`,
    `When asked to differentiate inguinal from femoral hernia, start with the relationship to the pubic tubercle, and then mention the neck of the sac and the risk of strangulation.`,
    `For a clinical long case of a groin hernia, always state the side, site, whether it is reducible, whether it extends into the scrotum, the likely type, and the predisposing factors you sought, then state your plan.`,
    `Know the boundaries of the femoral ring and Hesselbach triangle, and the triangles of doom and pain: they are favourite short-answer and viva questions.`,
    `In Part II examinations, justify the choice of repair with evidence: HerniaSurge recommendations for groin hernias, the EHS and AHS guideline for umbilical hernias, and STITCH and PRIMA for prevention of incisional hernia.`,
    `When describing management of a strangulated hernia, give resuscitation first, then the operation, then bowel viability assessment, then the choice of repair in a contaminated field. Do not jump straight to the incision.`,
    `Be able to draw the Lichtenstein mesh and say where each suture goes, and to name the nerves at risk in open repair.`,
  ],

  clinicalPearls: [
    `A scrotal swelling that you can get above is not an inguinal hernia.`,
    `An elderly woman with small bowel obstruction and no scar must have both femoral regions examined carefully; if they are normal and she is thin, think of obturator hernia and look for the Howship–Romberg sign.`,
    `Persistent obstruction after a "successful" reduction of a hernia suggests reduction en masse or a Richter hernia: explore.`,
    `In a Richter hernia there may be no obstruction at all, and the only clue is a tender groin lump with systemic upset.`,
    `Mark small epigastric and Spigelian hernias with the patient awake and straining before anaesthesia; they may vanish on the operating table.`,
    `A new hernia in an older man is a reason to ask about urinary stream and bowel habit; the hernia may be the presenting sign of prostatic obstruction or colorectal cancer.`,
    `Divide a large indirect scrotal sac in the canal rather than dissecting it out of the scrotum; it reduces haematoma and ischaemic orchitis.`,
    `When the ilioinguinal nerve is clearly in the way of the mesh or damaged, a clean neurectomy is better than leaving it trapped under a suture.`,
  ],

  commonMistakes: [
    `Attempting forceful taxis on a tender, irreducible hernia, which can push gangrenous bowel back into the abdomen or cause reduction en masse.`,
    `Diagnosing an inguinal hernia in a woman without examining the femoral region, and placing her on a long waiting list with an undiagnosed femoral hernia.`,
    `Allowing the contents of a strangulated hernia to slip back into the abdomen before they have been inspected, by dividing the constricting ring before opening the sac.`,
    `Placing tacks or staples below the iliopubic tract lateral to the inferior epigastric vessels during laparoscopic repair, causing nerve injury and chronic pain, or in the triangle of doom, causing major vascular injury.`,
    `Failing to overlap the pubic tubercle with the Lichtenstein mesh, which leads to medial recurrence.`,
    `Closing a laparotomy with large bites, a short length of suture or a fast-absorbing suture, and then blaming the patient for the incisional hernia.`,
    `Mistaking divarication of the recti for an incisional or epigastric hernia and advising surgery.`,
    `Exceeding the maximum safe dose of local anaesthetic during a long or bilateral repair by not calculating the dose by weight at the start.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.`,
    `HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1–165.`,
    `Henriksen NA, Montgomery A, Kaufmann R, et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society. Br J Surg. 2020;107(3):171–190.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `Muysoms FE, Miserez M, Berrevoet F, et al. Classification of primary and incisional abdominal wall hernias. Hernia. 2009;13(4):407–414.`,
    `Antoniou SA, Agresta F, Garcia Alamino JM, et al. European Hernia Society guidelines on prevention and treatment of parastomal hernias. Hernia. 2018;22(1):183–198.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.`,
    `Löfgren J, Nordin P, Ibingira C, Matovu A, Galiwango E, Wladis A. A randomized trial of low-cost mesh in groin hernia repair. N Engl J Med. 2016;374(2):146–153.`,
    `Fitzgibbons RJ Jr, Giobbie-Hurder A, Gibbs JO, et al. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA. 2006;295(3):285–292.`,
    `Lichtenstein IL, Shulman AG, Amid PK, Montllor MM. The tension-free hernioplasty. Am J Surg. 1989;157(2):188–193.`,
    `Ramirez OM, Ruas E, Dellon AL. "Components separation" method for closure of abdominal-wall defects: an anatomic and clinical study. Plast Reconstr Surg. 1990;86(3):519–526.`,
    `Novitsky YW, Elliott HL, Orenstein SB, Rosen MJ. Transversus abdominis muscle release: a novel approach to posterior component separation during complex abdominal wall reconstruction. Am J Surg. 2012;204(5):709–716.`,
    `Birindelli A, Sartelli M, Di Saverio S, et al. 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. World J Emerg Surg. 2017;12:37.`,
    `Breuing K, Butler CE, Ferzoco S, et al. Incisional ventral hernias: review of the literature and recommendations regarding the grading and technique of repair. Surgery. 2010;148(3):544–558.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old farmer has a right groin swelling for two years that goes away when he lies down. On examination standing, a swelling extends into the scrotum and you cannot get above it. At operation, the sac is found entering the abdomen lateral to the inferior epigastric vessels. Which description best fits this hernia?`,
      options: [
        `Direct inguinal hernia through Hesselbach triangle`,
        `Femoral hernia passing below the inguinal ligament`,
        `Indirect inguinal hernia through the deep ring`,
        `Spigelian hernia at the semilunar line`,
        `Sliding hernia containing the bladder`,
      ],
      correctAnswer: 2,
      explanation: `A sac that enters the abdomen lateral to the inferior epigastric vessels has passed through the deep ring: an indirect inguinal hernia, which commonly extends into the scrotum in young men. A direct hernia lies medial to these vessels in Hesselbach triangle and rarely reaches the scrotum. A femoral hernia passes below the inguinal ligament, below and lateral to the pubic tubercle. A Spigelian hernia lies at the lateral border of rectus. A sliding hernia is defined by a viscus forming part of the sac wall, not by its relation to the vessels.`,
    },
    {
      id: 'q2',
      question: `A 72-year-old woman presents with three days of colicky abdominal pain and vomiting. She has a small, tender, irreducible lump in the right groin lying below and lateral to the pubic tubercle. There is no cough impulse. What is the most likely diagnosis?`,
      options: [
        `Strangulated femoral hernia`,
        `Obstructed direct inguinal hernia`,
        `Saphena varix`,
        `Inguinal lymphadenitis`,
        `Psoas abscess`,
      ],
      correctAnswer: 0,
      explanation: `A small, tender, irreducible lump below and lateral to the pubic tubercle in an elderly woman with features of intestinal obstruction is a strangulated femoral hernia until proven otherwise. An inguinal hernia lies above and medial to the tubercle, and direct hernias have wide necks and rarely strangulate. A saphena varix is soft, compressible and disappears on lying down. Lymphadenitis and psoas abscess do not cause intestinal obstruction, and a psoas abscess lies lateral to the femoral artery.`,
    },
    {
      id: 'q3',
      question: `During a femoral hernia repair through a low approach, the neck of the sac is too tight to reduce the contents and the surgeon decides to incise the lacunar ligament. Which structure is at particular risk from this manoeuvre?`,
      options: [
        `Femoral nerve`,
        `Femoral artery`,
        `Inferior epigastric vein`,
        `Genital branch of the genitofemoral nerve`,
        `Abnormal obturator artery`,
      ],
      correctAnswer: 4,
      explanation: `In a minority of people the obturator artery arises from the inferior epigastric artery and runs along or near the free edge of the lacunar ligament. Incising the ligament blindly to release a femoral hernia can divide it, with troublesome bleeding. The femoral nerve and artery lie lateral to the femoral vein, away from the medial boundary. The inferior epigastric vessels lie above the inguinal ligament at the deep ring. The genital branch of the genitofemoral nerve runs with the spermatic cord in the inguinal canal.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man with a symptomatic, reducible right inguinal hernia is listed for open repair. He is fit apart from mild hypertension. Which operation is best supported by current international guidelines?`,
      options: [
        `Modified Bassini repair suturing the conjoint tendon to the inguinal ligament`,
        `Lichtenstein tension-free mesh repair`,
        `Herniotomy alone without posterior wall repair`,
        `Mayo overlapping repair of the external oblique`,
        `McVay Cooper ligament repair`,
      ],
      correctAnswer: 1,
      explanation: `The HerniaSurge guidelines recommend mesh repair for adult inguinal hernia, with Lichtenstein as the evidence-based open technique and TEP or TAPP as laparoendoscopic alternatives. Modified Bassini repairs placed under tension have higher recurrence and are not recommended. Herniotomy alone is the operation for children, whose problem is a patent processus without a weak posterior wall. The Mayo repair is a historical umbilical technique. The McVay repair is a tension repair mostly of historical interest, used occasionally for femoral hernia.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old man has bilateral reducible inguinal hernias and needs to return to manual work as quickly as possible. The hospital has an experienced laparoscopic hernia surgeon. Which approach is most appropriate?`,
      options: [
        `Bilateral Shouldice repairs at separate sittings`,
        `Watchful waiting until symptoms worsen`,
        `Bilateral Lichtenstein repairs under local anaesthesia at one sitting`,
        `Totally extraperitoneal repair of both sides`,
        `Bilateral darn repairs under spinal anaesthesia`,
      ],
      correctAnswer: 3,
      explanation: `Bilateral hernias are a classic indication for laparoendoscopic repair: both sides are repaired through the same ports, early pain is less and return to work is faster, provided the surgeon is experienced. Bilateral Lichtenstein repairs are an acceptable alternative, but they cause more early pain and a slower return to heavy work. Staged Shouldice repairs need two admissions. Darn repairs are inferior to mesh repair. Watchful waiting is unsuitable for a symptomatic man who wants to work.`,
    },
    {
      id: 'q6',
      question: `During a laparoscopic TAPP repair of a left inguinal hernia, the surgeon is about to place a tack below the iliopubic tract lateral to the gonadal vessels. Which structure is most at risk?`,
      options: [
        `Lateral femoral cutaneous nerve`,
        `External iliac artery`,
        `Vas deferens`,
        `Inferior epigastric artery`,
        `Ilioinguinal nerve`,
      ],
      correctAnswer: 0,
      explanation: `The triangle of pain lies lateral to the gonadal vessels and below the iliopubic tract; it contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and the femoral nerve. Tacks here cause chronic neuropathic thigh pain. The external iliac vessels lie in the triangle of doom between the vas and gonadal vessels. The vas forms the medial border of that triangle. The inferior epigastric artery lies above, at the medial edge of the deep ring. The ilioinguinal nerve lies anteriorly in the canal and is at risk in open, not laparoscopic, repair.`,
    },
    {
      id: 'q7',
      question: `A 70-year-old man with chronic obstructive pulmonary disease and stable angina has a symptomatic reducible inguinal hernia. The anaesthetist is concerned about general and spinal anaesthesia. He weighs 60 kg. Which plan is most appropriate?`,
      options: [
        `Watchful waiting because surgery is too dangerous`,
        `Laparoscopic TEP repair under general anaesthesia`,
        `Open Lichtenstein repair under local anaesthesia, keeping lidocaine with adrenaline within 7 mg/kg`,
        `Open Lichtenstein repair under local anaesthesia using up to 10 mg/kg of plain lidocaine`,
        `Truss for life`,
      ],
      correctAnswer: 2,
      explanation: `Open mesh repair under local anaesthesia is safe in patients with significant cardiorespiratory disease and avoids the risks of general and spinal anaesthesia; the maximum dose of lidocaine with adrenaline is about 7 mg/kg, or about 3 mg/kg plain, so the dose must be calculated by weight. Using 10 mg/kg of plain lidocaine risks systemic toxicity. TEP needs general anaesthesia. A symptomatic hernia in an elderly man risks emergency presentation, which carries far higher mortality than elective repair, so watchful waiting or a truss is a poorer choice.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old woman is referred with a reducible lump in the left groin that the referring doctor calls an inguinal hernia. It is small and causes mild discomfort. What is the most appropriate plan?`,
      options: [
        `Watchful waiting with review in 12 months`,
        `Open Lichtenstein repair without examining the femoral ring`,
        `Truss and reassurance`,
        `Herniotomy alone, as in children`,
        `Prompt repair, preferably laparoendoscopic, which inspects and covers the femoral ring`,
      ],
      correctAnswer: 4,
      explanation: `In women, a significant proportion of groin hernias diagnosed as inguinal turn out to be femoral, and femoral hernias carry a high strangulation risk. HerniaSurge therefore advises prompt repair of groin hernias in women and suggests a laparoendoscopic approach where expertise is available, because it shows and covers the femoral ring. Watchful waiting, supported by trials in men, is not recommended. A Lichtenstein repair that ignores the femoral ring can miss a femoral hernia. Herniotomy alone is inadequate in adults.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man is operated on for a strangulated right inguinal hernia. After release of the constriction, a loop of ileum is dark purple. Which finding most strongly indicates that the loop is NOT viable?`,
      options: [
        `Return of pink colour after warm packs for 10 minutes`,
        `Visible peristalsis on gentle stimulation`,
        `Bright red bleeding from a pinprick in the serosa`,
        `Absent mesenteric pulsation with a dull, flaccid, green-black wall`,
        `Oedema of the wall with a shiny serosa`,
      ],
      correctAnswer: 3,
      explanation: `Non-viable bowel is black, green or persistently purple, with a dull lustreless serosa, a flaccid or friable wall, absent peristalsis and no mesenteric pulsation; it must be resected. Return of pink colour after warm packs and oxygen, visible peristalsis and bright red bleeding from a cut edge are signs of viability. Oedema with a shiny serosa is common in congested bowel that recovers after release, and on its own it is not a reason to resect.`,
    },
    {
      id: 'q10',
      question: `A 50-year-old man with an irreducible, tender, red right inguinal hernia of 18 hours' duration has a pulse of 118 per minute and a white cell count of 17 x 10^9/L. The house officer asks whether to try manual reduction. What is the best response?`,
      options: [
        `Attempt taxis after opioid analgesia and the Trendelenburg position`,
        `Do not attempt reduction; resuscitate and take him to theatre urgently`,
        `Reduce under sedation and arrange elective repair next week`,
        `Apply ice packs and review in six hours`,
        `Request CT before deciding on surgery`,
      ],
      correctAnswer: 1,
      explanation: `A tender, red, irreducible hernia with tachycardia and leucocytosis suggests strangulation. Taxis is contraindicated because it can reduce gangrenous bowel into the abdomen or cause reduction en masse. The correct plan is intravenous fluids, nasogastric decompression, catheter, antibiotics and urgent surgery. Taxis may be considered only for a non-tender irreducible hernia of short duration without systemic signs. Ice packs and observation waste time. CT adds delay and rarely changes management when the clinical picture is this clear.`,
    },
    {
      id: 'q11',
      question: `A 68-year-old man has repair of an obstructed left inguinal hernia. The bowel is found viable and no resection is needed. There is no contamination. Which repair is most appropriate?`,
      options: [
        `Herniotomy alone, to avoid any foreign material in an emergency`,
        `Lichtenstein repair with synthetic polypropylene mesh`,
        `Leave the posterior wall unrepaired and plan an elective repair later`,
        `Biological mesh because all emergency repairs are contaminated`,
        `Darn repair with braided silk`,
      ],
      correctAnswer: 1,
      explanation: `In a clean emergency field, such as an incarcerated hernia with viable bowel, synthetic mesh can be used safely, and current guidelines support it because it lowers recurrence without a meaningful increase in infection. Herniotomy alone or leaving the wall unrepaired in an adult invites early recurrence. Biological mesh is costly and reserved for contaminated fields. Braided silk is multifilament, harbours bacteria and is not a suitable material for a darn or any hernia repair.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man undergoes emergency inguinal hernia repair. The sac contains gangrenous, perforated ileum with gross faecal contamination of the groin. After resection and anastomosis, how should the posterior wall be managed?`,
      options: [
        `Lichtenstein repair with standard polypropylene mesh`,
        `Laparoscopic TAPP repair with a large mesh`,
        `Intraperitoneal coated mesh repair`,
        `No repair and no plan for later repair`,
        `Tissue repair such as Bassini or Shouldice, with elective mesh repair later if it recurs`,
      ],
      correctAnswer: 4,
      explanation: `In a contaminated or dirty field with gross faecal spillage, synthetic mesh carries a high risk of infection that may require mesh removal. A sound tissue repair such as Bassini or Shouldice is the safe choice, with an elective mesh repair later if the hernia recurs; biological mesh is an alternative where available. Lichtenstein, TAPP and intraperitoneal coated mesh all place permanent synthetic material in a contaminated field. Leaving the defect unrepaired guarantees recurrence and gives no benefit.`,
    },
    {
      id: 'q13',
      question: `An 80-year-old thin multiparous woman presents with vomiting and colicky pain. Both groins are normal. She complains of pain along the inner aspect of the right thigh that worsens with hip extension and medial rotation. Which investigation is most likely to confirm the diagnosis?`,
      options: [
        `CT of the abdomen and pelvis`,
        `Herniography`,
        `Plain radiograph of the pelvis`,
        `Lumbar spine MRI`,
        `Duplex ultrasound of the femoral vessels`,
      ],
      correctAnswer: 0,
      explanation: `Obstruction with medial thigh pain (Howship–Romberg sign, from compression of the obturator nerve) in an elderly thin woman with normal groins suggests an obturator hernia. CT shows bowel between pectineus and obturator externus and confirms the obstruction. Herniography is invasive and historical. A plain pelvic radiograph does not show the hernia. Lumbar spine MRI would investigate radicular pain, which does not explain obstruction. Duplex scanning of the femoral vessels is irrelevant to the obturator canal.`,
    },
    {
      id: 'q14',
      question: `A mother brings her 18-month-old son with an umbilical swelling that bulges when he cries. The fascial defect is about 1 cm and easily reducible. He is otherwise well. What is the best advice?`,
      options: [
        `Strap a coin over the umbilicus until it closes`,
        `Urgent repair because of the risk of strangulation`,
        `Reassure; most close spontaneously, and repair is offered if it persists beyond about 4–5 years`,
        `Mesh repair at 2 years of age`,
        `Ultrasound to exclude bowel in the sac before any decision`,
      ],
      correctAnswer: 2,
      explanation: `Umbilical hernia of infancy is common, especially in African children, and most close spontaneously during early childhood; strangulation is rare. Parents should be reassured, and repair is offered if the hernia persists beyond about 4–5 years, is very large or has incarcerated. Strapping with coins or binders does not speed closure and can damage the skin. Urgent repair is not needed for a small reducible hernia. Mesh is not used in children. Ultrasound adds nothing to a clear clinical diagnosis.`,
    },
    {
      id: 'q15',
      question: `A 42-year-old obese woman has a symptomatic paraumbilical hernia with a fascial defect of 2.5 cm on examination. Which open repair is recommended by the European and Americas Hernia Societies guideline?`,
      options: [
        `Mayo vest over pants overlap repair`,
        `Simple interrupted suture closure of the defect`,
        `Onlay mesh with wide subcutaneous dissection`,
        `Preperitoneal flat mesh with fascial closure over it`,
        `Excision of the umbilicus with no fascial repair`,
      ],
      correctAnswer: 3,
      explanation: `The EHS and AHS guideline recommends mesh for umbilical hernias with defects of 1 cm or more, and suggests a preperitoneal flat mesh as the preferred open technique, overlapping the defect by about 3 cm. Laparoscopic repair may be considered for larger defects and obesity. The Mayo repair has higher recurrence and is no longer recommended. Simple suture closure is suitable only for defects under 1 cm. Onlay mesh needs a large subcutaneous dissection with more seroma and infection, and omitting fascial repair is not acceptable.`,
    },
    {
      id: 'q16',
      question: `A registrar is closing a midline laparotomy in a 50-year-old man after an elective colectomy. Which technique is best supported by randomised evidence to reduce incisional hernia?`,
      options: [
        `Interrupted figure-of-eight sutures of braided absorbable material`,
        `Continuous nylon with 1 cm bites placed 1 cm apart`,
        `Separate closure of peritoneum and anterior sheath with fast-absorbing suture`,
        `Continuous slowly absorbable monofilament with 5 mm bites placed 5 mm apart`,
        `Retention sutures through all layers in every patient`,
      ],
      correctAnswer: 3,
      explanation: `The STITCH trial showed that a small bites technique (about 5 mm bites placed 5 mm apart) with a continuous slowly absorbable monofilament suture reduced incisional hernia compared with large bites of 1 cm. The EHS guideline recommends this approach with a suture length to wound length ratio of at least 4:1. Interrupted braided sutures, separate layer closure with fast-absorbing material and routine retention sutures have no advantage and some are harmful. The large bite technique was the comparator that performed worse.`,
    },
    {
      id: 'q17',
      question: `A 46-year-old woman has a midline incisional hernia after laparotomy for typhoid perforation two years ago. CT shows a single defect 8 cm wide. She is a non-smoker with a body mass index of 30 kg/m2. Which open repair is generally regarded as the standard?`,
      options: [
        `Retromuscular (Rives–Stoppa) sublay mesh repair with fascial closure`,
        `Inlay mesh sutured to the edges of the defect`,
        `Simple suture closure of the defect`,
        `Onlay mesh without closing the defect`,
        `Keyhole intraperitoneal mesh`,
      ],
      correctAnswer: 0,
      explanation: `For midline incisional hernia, the Rives–Stoppa retromuscular repair places the mesh behind rectus on the posterior sheath, where it is protected and well vascularised, and gives low recurrence; the fascia is closed in front of it with wide overlap. Inlay mesh bridges the defect without overlap and has high recurrence. Suture repair of an 8 cm defect has a high recurrence rate. Onlay mesh without fascial closure risks seroma and infection. A keyhole mesh is a parastomal technique and does not apply here.`,
    },
    {
      id: 'q18',
      question: `In a complex ventral hernia repair, a surgeon incises the posterior rectus sheath just medial to the linea semilunaris and divides the transversus abdominis muscle to develop a plane laterally. What is the main advantage of this approach over anterior component separation?`,
      options: [
        `It avoids the need for any mesh`,
        `It creates a large retromuscular space for mesh while avoiding wide subcutaneous skin flaps`,
        `It divides the intercostal nerves to reduce pain`,
        `It can only be done laparoscopically`,
        `It releases the external oblique to gain the most advancement`,
      ],
      correctAnswer: 1,
      explanation: `Transversus abdominis release is a posterior component separation: it opens a large pretransversalis or preperitoneal space for a wide sublay mesh, preserves the neurovascular bundles that enter rectus laterally, and avoids the large subcutaneous flaps of the original anterior technique with its skin necrosis and wound infection. It is usually combined with mesh, not done instead of it. It deliberately preserves, not divides, the nerves. It is mostly an open operation, though robotic versions exist. Releasing external oblique is the anterior technique.`,
    },
    {
      id: 'q19',
      question: `A 38-year-old man has burning pain in the right groin radiating to the scrotum and upper thigh, with numbness over the root of the penis, eight months after an open Lichtenstein repair. There is no recurrence. Which mechanism is most likely?`,
      options: [
        `Mesh infection`,
        `Ischaemic orchitis`,
        `Recurrent indirect hernia`,
        `Meshoma causing pubic periostitis`,
        `Neuropathic pain from ilioinguinal nerve entrapment`,
      ],
      correctAnswer: 4,
      explanation: `Burning, radiating pain with sensory change in the distribution of the ilioinguinal nerve (groin, root of penis, upper scrotum and medial thigh) after open repair indicates neuropathic chronic postoperative inguinal pain from nerve entrapment or neuroma. Mesh infection presents with sinus or discharge. Ischaemic orchitis occurs in the first days and affects the testis. Recurrence is excluded on examination. A meshoma or periosteal suture causes nociceptive pain localised to the pubic tubercle without dermatomal numbness.`,
    },
    {
      id: 'q20',
      question: `Three days after open repair of a large right indirect inguinoscrotal hernia, a 52-year-old man has a painful, swollen, tender right testis. The wound is clean and he is afebrile. What is the most likely cause?`,
      options: [
        `Testicular torsion`,
        `Acute epididymo-orchitis from urinary infection`,
        `Ischaemic orchitis from venous thrombosis in the pampiniform plexus`,
        `Recurrent hernia`,
        `Reactionary haemorrhage`,
      ],
      correctAnswer: 2,
      explanation: `Ischaemic orchitis typically appears two to five days after inguinal hernia repair, especially after dissection of a large scrotal sac, and results from thrombosis of the pampiniform plexus. It is managed with analgesia and support, and may progress to atrophy. Torsion after hernia repair is rare and occurs in a different setting. Epididymo-orchitis is usually associated with urinary symptoms and fever. Early recurrence would produce a reducible lump with an impulse. Reactionary haemorrhage occurs within the first 24 hours and causes a haematoma rather than a tender testis.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man with an end colostomy after abdominoperineal resection has a large parastomal hernia causing appliance leakage. Which repair has the lowest recurrence?`,
      options: [
        `Suture repair of the fascial defect alongside the stoma`,
        `Relocation of the stoma without mesh`,
        `Keyhole intraperitoneal mesh around the colon`,
        `Onlay mesh with no fascial closure`,
        `Laparoscopic Sugarbaker repair with a coated mesh lateralising the colon`,
      ],
      correctAnswer: 4,
      explanation: `For parastomal hernia, mesh repair is recommended, and the laparoscopic Sugarbaker technique, in which a coated mesh covers the defect and the bowel is lateralised beneath it, has a lower recurrence rate than the keyhole technique, whose central opening tends to enlarge. Suture repair alone has a high recurrence rate. Relocation creates a new defect at risk of herniation and leaves the old site as a potential incisional hernia. Onlay mesh without fascial closure is less effective.`,
    },
    {
      id: 'q22',
      question: `A 55-year-old man with cirrhosis and tense ascites has an umbilical hernia with thin, shiny, ulcerating skin and slight leakage of clear fluid. What is the most appropriate management?`,
      options: [
        `Large-volume paracentesis followed by discharge`,
        `Immediate mesh repair without addressing ascites`,
        `Admission, urgent control of ascites and multidisciplinary planning for early repair`,
        `Strapping of the hernia and outpatient review in three months`,
        `Watchful waiting because surgery is contraindicated in cirrhosis`,
      ],
      correctAnswer: 2,
      explanation: `An umbilical hernia with thin ulcerating skin and fluid leak in a cirrhotic patient is at risk of rupture (Flood syndrome), which has high mortality. He needs admission, control of ascites (diuretics, paracentesis or shunt), correction of coagulopathy and nutrition, and early repair planned with hepatologists. Rapid paracentesis alone can precipitate incarceration. Repair without controlling ascites risks wound breakdown and leakage. Strapping and delay ignore impending rupture. Surgery is not contraindicated; elective repair after optimisation gives better results than emergency repair.`,
    },
    {
      id: 'q23',
      question: `A district hospital in rural Nigeria cannot afford commercial mesh for elective inguinal hernia repairs. Which option is supported by randomised trial evidence?`,
      options: [
        `Lichtenstein repair with sterilised polyethylene mosquito-net mesh`,
        `Lichtenstein repair with insecticide-treated bed net`,
        `Herniotomy alone in adults to avoid mesh`,
        `Delay all repairs until commercial mesh is donated`,
        `Laparoscopic TEP repair with home-made mesh`,
      ],
      correctAnswer: 0,
      explanation: `The Ugandan randomised trial by Löfgren and colleagues found no significant difference in recurrence or complications at one year between sterilised polyethylene mosquito-net mesh and commercial mesh in Lichtenstein repair. The mesh must be the correct polymer and not insecticide-treated, and must be sterilised by a validated method. Herniotomy alone is inadequate in adults. Delaying repairs leads to emergency presentations. Laparoscopic TEP is not the low-cost option for a district hospital and the trial evidence was for open Lichtenstein repair.`,
    },
    {
      id: 'q24',
      question: `A 4-month-old boy born at 32 weeks has a reducible right inguinal hernia diagnosed at a routine clinic visit. What is the most appropriate plan?`,
      options: [
        `Wait until he is 5 years old because many close spontaneously`,
        `Lichtenstein mesh repair`,
        `Truss until walking age`,
        `Arrange herniotomy soon, with postoperative apnoea monitoring`,
        `Reassure; repair only if it becomes irreducible`,
      ],
      correctAnswer: 3,
      explanation: `Inguinal hernia in infancy is due to a patent processus vaginalis, does not resolve, and carries a high risk of incarceration in the first year, especially in premature infants, so herniotomy should be arranged soon after diagnosis. Former preterm infants are at risk of postoperative apnoea and need monitoring. Waiting until age 5 applies to umbilical, not inguinal, hernias. Mesh is not used in children, whose posterior wall is normal. Trusses are ineffective and unsafe in infants. Waiting for incarceration exposes him to emergency surgery and testicular and bowel compromise.`,
    },
    {
      id: 'q25',
      question: `After reduction of an irreducible left inguinal hernia by taxis in the emergency room, a 66-year-old man who has never had abdominal surgery finds his groin lump has gone, but six hours later he still has colicky pain, vomiting and abdominal distension. What is the most likely explanation?`,
      options: [
        `Postoperative ileus after taxis`,
        `Reduction en masse of the sac with bowel still strangulated at its neck`,
        `Gastroenteritis unrelated to the hernia`,
        `Recurrence of the hernia in the scrotum`,
        `Adhesive obstruction from a previous operation`,
      ],
      correctAnswer: 1,
      explanation: `In reduction en masse, the sac and its strangulated contents are pushed back through the abdominal wall together, so the lump disappears but the bowel remains trapped at the neck of the sac and obstruction continues. Persistent obstruction after reduction demands urgent exploration. Ileus is not caused by taxis. Gastroenteritis would not explain distension following a hernia episode. A recurrence would produce a visible lump again. Adhesive obstruction is unlikely without previous surgery and does not explain the timing.`,
    },
  ],
};

export default article;
