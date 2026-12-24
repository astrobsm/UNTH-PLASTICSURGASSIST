import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Abdominal Wall Hernias: Anatomy, Diagnosis, Repair Techniques and Outcomes`,

  overview: `Hernia repair is the commonest elective operation performed by general surgeons worldwide, and in most of sub-Saharan Africa it is also one of the commonest emergency operations. More than twenty million groin hernia repairs are done every year across the world, yet in many African communities the hernia that a patient first noticed as a teenager is only operated on decades later, when it reaches the knee or when it obstructs. In the surgical wards of a Nigerian teaching hospital such as UNTH Enugu, the giant inguinoscrotal hernia of the farmer or trader, the strangulated femoral hernia of the elderly woman, the umbilical hernia of the multiparous market woman and the incisional hernia after emergency laparotomy or caesarean section are everyday problems. External hernias also remain one of the leading causes of mechanical intestinal obstruction in adults in West African series, in contrast to high-income countries where adhesions predominate.

A hernia is a simple idea with a surprisingly deep body of knowledge behind it. Sound practice rests on precise anatomy (of the inguinal canal from the front and the myopectineal orifice from behind), on an understanding of why the abdominal wall fails (connective tissue biology as much as mechanics), on knowing which hernias can safely be watched and which must be repaired promptly, and on choosing a repair that fits the patient, the surgeon and the setting. The evidence base has changed practice substantially over the last three decades: tension-free mesh repair has replaced tissue repair as the standard for adult groin hernias; watchful waiting has been shown to be safe for selected minimally symptomatic men; small-bite closure and prophylactic mesh have been shown to prevent incisional hernia; and complex abdominal wall reconstruction with component separation has become a recognised subspecialty. Equally important for our setting, a randomised trial from Uganda showed that sterilised low-cost mosquito-net mesh performs as well as commercial mesh.

This lecture begins with definitions and terminology, the named hernia variants and the epidemiology and aetiology of abdominal wall herniation. It then covers the surgical anatomy of the groin in detail, the classification, clinical assessment and investigation of groin hernias, and their management: watchful waiting, anaesthesia, the Lichtenstein, Shouldice, Bassini and laparoendoscopic repairs, and the specific problems of femoral hernia. The emergency hernia (incarceration, obstruction and strangulation) is dealt with as a separate section because it is where most deaths occur. Umbilical, paraumbilical and epigastric hernias, incisional hernia and abdominal wall reconstruction, and the rarer hernias (Spigelian, lumbar, obturator, perineal and parastomal) follow. The final sections deal with special groups (children, women, pregnancy, the elderly and patients with cirrhosis), complications of repair, prognosis and outcomes, and the realities of hernia surgery in resource-limited settings. Neighbouring subjects such as paediatric surgical conditions in general, intestinal obstruction from other causes and hiatus hernia are covered elsewhere in the library.`,

  learningObjectives: [
    `Define a hernia, describe its components and use the terms reducible, irreducible, incarcerated, obstructed and strangulated precisely`,
    `Describe the anatomy of the inguinal canal, the femoral canal and the myopectineal orifice, including the posterior (laparoscopic) landmarks and the nerves at risk during groin hernia repair`,
    `Classify groin, primary ventral and incisional hernias using the Nyhus and European Hernia Society systems, and recognise the named variants (Richter, Littre, Amyand, de Garengeot, sliding, pantaloon, Maydl)`,
    `Assess a patient with a groin or abdominal wall swelling clinically, construct a differential diagnosis and choose investigations appropriately`,
    `Select between watchful waiting, open mesh repair, tissue repair and laparoendoscopic repair for an adult groin hernia using current international guidance`,
    `Recognise and manage the emergency hernia, including resuscitation, the limited role of taxis, assessment of bowel viability and the use of mesh in a contaminated field`,
    `Outline the prevention and repair of incisional hernia, including small-bite closure, mesh positions, component separation and the management of loss of domain`,
    `Describe the management of hernias in children, women, pregnancy, the elderly and patients with cirrhotic ascites`,
    `Recognise, prevent and manage the complications of hernia surgery, including recurrence, chronic postoperative inguinal pain, mesh infection and ischaemic orchitis`,
    `Plan safe and cost-effective hernia surgery in a resource-limited setting, including local anaesthetic technique and the use of low-cost mesh`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `A **hernia** is the protrusion of a viscus, or part of a viscus, through an abnormal opening in the wall of the cavity that normally contains it. An abdominal wall hernia is one that passes through the musculo-aponeurotic layers of the anterior or posterior abdominal wall, the groin or the pelvic floor. Internal hernias (through the foramen of Winslow, paraduodenal fossae or mesenteric defects) and diaphragmatic hernias are different entities and are not covered here.

Every external hernia has three parts:
- **The defect (neck)**: the opening in the musculo-aponeurotic layer. Its width, and whether its edges are rigid, largely determine the risk of strangulation; narrow rigid necks (femoral, small umbilical) are the most dangerous.
- **The sac**: a diverticulum of parietal peritoneum, described as having a neck, body and fundus. Direct inguinal hernias and many incisional hernias have a wide neck and a shallow sac.
- **The contents**: commonly omentum (an omentocele) or small bowel (an enterocele), but also colon, bladder, appendix, Meckel's diverticulum, ovary or fluid.

The coverings are the layers of the abdominal wall pushed ahead of the sac; for an indirect inguinal hernia these are the coverings of the spermatic cord.`,
      subsections: [
        {
          title: `The clinical states of a hernia`,
          content: `These terms are used loosely in practice, and that looseness causes errors of management. Use them precisely.

| Term | Meaning | Clinical implication |
|---|---|---|
| Reducible | Contents can be returned to the abdomen, spontaneously on lying down or by gentle pressure | Elective assessment; risk of complication depends on hernia type |
| Irreducible (incarcerated) | Contents cannot be reduced, usually because of adhesions within the sac or a narrow neck; no compromise of blood supply | Not an emergency in itself if chronic and painless; a new irreducibility is urgent |
| Obstructed | Bowel in the sac is obstructed (colicky pain, vomiting, distension, absolute constipation) but its blood supply is intact | Urgent surgery; progresses to strangulation |
| Strangulated | Blood supply of the contents is compromised, first venous then arterial, leading to gangrene and perforation | Surgical emergency; resuscitate and operate |
| Inflamed | Inflammation of the contents (for example appendicitis in an Amyand hernia) or of the sac | Treat the underlying condition |

**Strangulation** begins with venous and lymphatic obstruction at the neck. The contents become oedematous and swell, which tightens the constriction further, arterial inflow eventually fails, and the bowel becomes gangrenous. Bacteria and toxins translocate into the sac fluid (which becomes turbid and foul) and then into the circulation. The skin over a strangulated hernia becomes red, warm and oedematous late, and this is a sign that the contents are already dead. Omentum may strangulate without obstruction; the patient then has a tender irreducible lump without vomiting.`,
        },
        {
          title: `Named hernia variants`,
          content: `| Variant | Definition | Why it matters |
|---|---|---|
| Richter hernia | Only part of the circumference of the bowel wall (antimesenteric border) is trapped | Strangulation and perforation can occur without obstruction; commonest in femoral hernias |
| Littre hernia | Sac contains a Meckel's diverticulum | Diverticulum may strangulate or become inflamed |
| Amyand hernia | Inguinal hernia containing the appendix | Appendicitis in the sac mimics a strangulated hernia |
| de Garengeot hernia | Femoral hernia containing the appendix | Rare; presents as a tender femoral lump |
| Sliding hernia | A viscus (sigmoid colon on the left, caecum on the right, or bladder) forms part of the wall of the sac | The viscus can be injured if the sac is opened or excised carelessly |
| Pantaloon hernia | Coexisting direct and indirect sacs straddling the inferior epigastric vessels | Easy to miss one component, a cause of early recurrence |
| Maydl hernia (hernia en W) | Two loops of bowel in the sac with the connecting loop inside the abdomen | The intra-abdominal loop may strangulate unseen (retrograde strangulation) |
| Reduction en masse | The sac is pushed back with its contents still trapped at the neck | The lump disappears but the obstruction or strangulation continues |
| Interparietal hernia | The sac lies between layers of the abdominal wall | No visible lump; Spigelian hernia is the classic example |`,
        },
      ],
    },
    {
      title: `Epidemiology and Aetiology`,
      content: `Groin hernias account for about three quarters of all abdominal wall hernias. Of groin hernias, roughly 95% are inguinal and the remainder femoral. The lifetime risk of developing an inguinal hernia has been estimated at about 27% in men and 3% in women, and men outnumber women by roughly eight to one. The indirect inguinal hernia is the commonest groin hernia in both sexes; even in women, inguinal hernias outnumber femoral hernias, although femoral hernia is relatively commoner in women than in men. The incidence of inguinal hernia has two peaks, in the first year of life and in later adult life, with the right side more often affected than the left (attributed to later descent of the right testis and later closure of the right processus vaginalis).

Umbilical hernia in infancy is particularly common in children of African descent, and most of these close spontaneously. Incisional hernia develops after roughly 10–20% of midline laparotomies, and more often in high-risk groups. Parastomal hernia is so common after end colostomy that it is better regarded as an expected consequence than a rare complication.

In Nigeria and much of West Africa, the burden of untreated groin hernia is large. Hospital series consistently describe late presentation with large, long-standing inguinoscrotal hernias, a high proportion of emergency rather than elective repairs, and external hernia as one of the leading causes of adult intestinal obstruction. The reasons are familiar: cost, distance, fear of surgery, reliance on traditional healers and trusses, and long waiting lists. These hernias are often bilateral, recurrent after previous tissue repair, or associated with chronic straining. Reliable population prevalence figures for Nigeria are limited, and published estimates come largely from community surveys elsewhere in Africa, so they should be quoted with care.`,
      subsections: [
        {
          title: `Why the abdominal wall fails`,
          content: `Herniation results from an imbalance between the load placed on the abdominal wall and its capacity to resist it. Both sides of that equation matter.

**Congenital factors**
- A patent processus vaginalis is the anatomical basis of the indirect inguinal hernia in children and many young adults. It also explains the communicating hydrocele and the hydrocele of the canal of Nuck in girls.
- Prematurity, low birth weight, undescended testis, cystic fibrosis, ventriculoperitoneal shunts and peritoneal dialysis increase the risk of groin hernia.

**Connective tissue factors**
- Abnormal collagen metabolism, with a reduced ratio of type I to type III collagen, weakens the transversalis fascia and scars. This is the basis for the observation that patients with one hernia often develop others, and that hernias recur after technically sound tissue repairs.
- Smoking increases tissue collagenase activity and is an independent risk factor for both direct inguinal and incisional hernia.
- Inherited disorders (Ehlers–Danlos and Marfan syndromes), abdominal aortic aneurysm and a family history of hernia are associated.

**Raised intra-abdominal pressure**
- Chronic cough (chronic obstructive pulmonary disease, tuberculosis), constipation, prostatic obstruction and urethral stricture, ascites, pregnancy, heavy manual work and obesity all increase load.
- A new hernia in an older man should prompt questions about bladder outflow obstruction, chronic cough and a change in bowel habit, because a colorectal cancer may present with a hernia that appears as the patient begins to strain.

**Acquired defects**
- Surgical incisions (incisional hernia), stomas (parastomal hernia), drain sites and port sites.
- Muscle wasting with age and denervation (for example after a loin incision, which produces a flank bulge or true lumbar hernia).`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Groin`,
      content: `The groin cannot be repaired well by a surgeon who cannot picture it from both the front (the open anterior view) and from behind (the laparoscopic posterior view). The concept that unites the two is the **myopectineal orifice of Fruchaud**: a single area of potential weakness bounded above by the arching fibres of internal oblique and transversus abdominis, medially by the lateral border of rectus abdominis, laterally by the iliopsoas and below by the pecten pubis (Cooper's ligament). The inguinal ligament divides it into an upper part (through which inguinal hernias pass) and a lower part (through which the femoral vessels and femoral hernias pass). The only structure closing this orifice is the transversalis fascia, which is why all groin hernias are, in essence, failures of the transversalis fascia, and why a posterior mesh that covers the whole orifice treats inguinal and femoral hernias at the same time.`,
      subsections: [
        {
          title: `The inguinal canal`,
          content: `The inguinal canal is an oblique passage about 4 cm long in adults, running from the deep (internal) ring to the superficial (external) ring, parallel to and just above the medial half of the inguinal ligament. It transmits the spermatic cord in the male and the round ligament in the female, together with the ilioinguinal nerve.

| Boundary | Structure |
|---|---|
| Anterior wall | External oblique aponeurosis throughout; reinforced laterally by internal oblique |
| Posterior wall | Transversalis fascia throughout; reinforced medially by the conjoint tendon |
| Roof | Arching fibres of internal oblique and transversus abdominis |
| Floor | Inguinal ligament, with the lacunar ligament medially |

The **deep ring** is an opening in the transversalis fascia about 1–2 cm above the midpoint of the inguinal ligament (midway between the anterior superior iliac spine and the pubic tubercle), immediately lateral to the inferior epigastric vessels. The **superficial ring** is a triangular opening in the external oblique aponeurosis just above and lateral to the pubic tubercle. The obliquity of the canal, the shutter action of the internal oblique arch and the sling formed by the transversalis fascia around the deep ring protect the canal during straining.

**Contents of the spermatic cord** (the "rule of threes"): three arteries (testicular, cremasteric, artery to the vas), three veins (pampiniform plexus, cremasteric, vein of the vas), three nerves (genital branch of genitofemoral, sympathetic fibres, ilioinguinal nerve which lies on but not within the cord), and the vas deferens, lymphatics and the processus vaginalis remnant. Its three coverings are the external spermatic fascia, cremaster muscle and fascia, and internal spermatic fascia.`,
        },
        {
          title: `Hesselbach triangle and direct versus indirect`,
          content: `The **inguinal (Hesselbach) triangle** is bounded by the inferior epigastric vessels laterally, the lateral border of rectus abdominis medially and the inguinal ligament inferiorly. Its floor is transversalis fascia reinforced by the conjoint tendon.

| Feature | Indirect inguinal hernia | Direct inguinal hernia |
|---|---|---|
| Path | Through the deep ring, along the canal, often into the scrotum | Directly forward through the posterior wall in Hesselbach triangle |
| Relation to inferior epigastric vessels | Lateral | Medial |
| Sac | Patent processus vaginalis; narrow neck; lies within the cord coverings | Bulge of transversalis fascia; wide neck; lies behind the cord |
| Age | Any age; the hernia of children and young adults | Older men; rare in women and children |
| Descent into scrotum | Common | Uncommon |
| Strangulation risk | Moderate | Low (wide neck) |
| Controlled by pressure over deep ring | Usually | No |

Clinical distinction between direct and indirect hernias is unreliable even in experienced hands, and it does not change management in adults, because modern repairs treat the whole posterior wall. Its importance is anatomical and operative.`,
        },
        {
          title: `The femoral canal`,
          content: `The femoral canal is the medial compartment of the femoral sheath, about 1.5 cm long, lying medial to the femoral vein. It contains fat, lymphatics and the lymph node of Cloquet. Its upper opening is the femoral ring.

| Boundary of the femoral ring | Structure |
|---|---|
| Anterior | Inguinal ligament |
| Posterior | Pectineal (Cooper's) ligament and pectineus |
| Medial | Lacunar ligament |
| Lateral | Femoral vein |

Three of the four boundaries are rigid, which explains the high rate of strangulation of femoral hernias. A femoral hernia emerges through the saphenous opening and then turns upwards over the inguinal ligament, so the lump lies **below and lateral to the pubic tubercle**, whereas an inguinal hernia emerges above and medial to it. An abnormal obturator artery arising from the inferior epigastric artery (the **corona mortis**) may run along the lacunar ligament and bleed seriously if the ligament is divided blindly to release a femoral hernia.`,
        },
        {
          title: `Nerves and the posterior view`,
          content: `Chronic pain after hernia repair is largely a problem of nerve injury, so the nerves must be known.

| Nerve | Course | Supplies |
|---|---|---|
| Ilioinguinal (L1) | Enters the canal between the internal and external obliques and runs on the cord | Skin of upper medial thigh, root of penis, anterior scrotum or labium majus |
| Iliohypogastric (T12–L1) | Runs under the external oblique above the canal, emerging above the superficial ring | Suprapubic skin |
| Genital branch of genitofemoral (L1–L2) | Enters the deep ring and runs with the cremasteric vessels | Cremaster; scrotal skin |
| Lateral femoral cutaneous (L2–L3) | Lateral, below the iliopubic tract | Lateral thigh (meralgia paraesthetica if injured) |
| Femoral branch of genitofemoral | Below the iliopubic tract, lateral to the external iliac artery | Skin over the femoral triangle |

From behind, the key landmarks seen during laparoscopic repair are the inferior epigastric vessels, the medial umbilical ligament, the vas deferens running medially and the gonadal vessels running laterally, the iliopubic tract and Cooper's ligament.
- **Triangle of doom**: between the vas medially and the gonadal vessels laterally; it contains the external iliac artery and vein. No tacks or dissection with energy here.
- **Triangle of pain**: lateral to the gonadal vessels and below the iliopubic tract; it contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and the femoral nerve. No tacks here.
- **Corona mortis**: crosses Cooper's ligament; tacks placed into the ligament can cause brisk bleeding.`,
        },
      ],
    },
    {
      title: `Classification of Groin Hernias`,
      content: `Classification allows outcomes to be compared and helps the surgeon plan. No system is universally used, but candidates for fellowship examinations are expected to know the Nyhus classification and the European Hernia Society (EHS) groin classification.`,
      subsections: [
        {
          title: `The Nyhus classification`,
          content: `| Type | Description |
|---|---|
| I | Indirect hernia with a normal deep ring (typical of infants and children) |
| II | Indirect hernia with a dilated deep ring but intact posterior wall; inferior epigastric vessels not displaced |
| IIIA | Direct hernia (posterior wall defect) |
| IIIB | Indirect hernia that has enlarged the deep ring and destroyed part of the posterior wall; includes large inguinoscrotal, sliding and pantaloon hernias |
| IIIC | Femoral hernia |
| IV | Recurrent hernia: IVA direct, IVB indirect, IVC femoral, IVD combined |

The Nyhus system is intuitive because it follows the degree of destruction of the posterior wall, which is what determines the difficulty of repair.`,
        },
        {
          title: `The EHS groin hernia classification`,
          content: `The EHS system, designed to be simple enough for routine use, records three items at operation:
- **P or R**: primary or recurrent hernia.
- **L, M or F**: lateral (indirect), medial (direct) or femoral location; more than one may be recorded.
- **Size**: 0 (no hernia detectable), 1 (defect up to one fingerbreadth, about 1.5 cm), 2 (one to two fingerbreadths), 3 (more than two fingerbreadths) or x (not investigated).

For example, PM3 describes a large primary direct hernia, and RL1 a small recurrent indirect hernia. The fingerbreadth is used as a convenient intraoperative measure that works in both open and laparoscopic surgery.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of a Groin Swelling`,
      content: `Most groin hernias are diagnosed clinically. The history should establish when the lump appeared, whether it reduces, whether it is painful, how it affects work and daily life, and whether there have been episodes of irreducibility or obstruction. Ask about predisposing factors (cough, straining at stool or micturition, heavy lifting), previous hernia surgery, and fitness for anaesthesia. In women, ask about pregnancy. In older patients, ask about weight loss and change in bowel habit.`,
      subsections: [
        {
          title: `Examination technique`,
          content: `Examine the patient **standing** first, then lying. Expose both groins and the external genitalia, and always examine both sides.

1. Inspect for a lump, its position in relation to the pubic tubercle, extension into the scrotum or labium, and scars of previous repair.
2. Ask the patient to turn the head away and cough: look for an expansile impulse.
3. Palpate the lump: determine whether you can **get above it** (a scrotal swelling such as a hydrocele) or not (an inguinoscrotal hernia). Test for an expansile cough impulse, consistency and tenderness.
4. Identify the pubic tubercle (follow the adductor longus tendon up to it). An inguinal hernia emerges above and medial to it, a femoral hernia below and lateral to it.
5. Attempt gentle reduction with the patient lying. Note how the hernia reduces (a gurgle suggests bowel).
6. Examine the testes, transilluminate any scrotal swelling, examine the abdomen for scars, masses, ascites and distension, and do a digital rectal examination where prostatic or rectal disease is suspected.

The deep ring occlusion test and the three-finger (Zieman) test are taught to demonstrate anatomy but have poor accuracy for distinguishing direct from indirect hernias. Do not rely on them, and do not waste examination time defending them.`,
        },
        {
          title: `Differential diagnosis of a groin lump`,
          content: `| Condition | Distinguishing features |
|---|---|
| Inguinal hernia | Above and medial to the pubic tubercle; cough impulse; reducible; cannot get above an inguinoscrotal hernia |
| Femoral hernia | Below and lateral to the pubic tubercle; often irreducible and small; cough impulse often absent |
| Inguinal or femoral lymphadenopathy | Often multiple; look for a source in the leg, perineum or anal canal; consider tuberculosis, lymphoma and metastases |
| Saphena varix | Soft, disappears on lying, fluid thrill on tapping the saphenous vein; varicose veins in the leg |
| Femoral artery aneurysm | Expansile pulsation; history of arterial puncture in false aneurysm |
| Psoas abscess | Below the inguinal ligament, lateral to the femoral artery; fluctuant; fixed flexion of the hip; spinal tuberculosis |
| Hydrocele of the cord or canal of Nuck | Smooth, transilluminates, moves with traction on the testis; no cough impulse |
| Undescended or ectopic testis | Empty scrotum on that side |
| Lipoma of the cord | Soft, no cough impulse; often found at operation for a presumed hernia |
| Onchocercal hanging groin | Lax redundant skin containing enlarged lymph nodes in endemic areas; may coexist with femoral hernia |
| Inguinal disruption (sportsman groin) | Groin pain in athletes without a palpable hernia |

The scrotal differential (hydrocele, varicocele, epididymal cyst, testicular tumour) is resolved by asking whether you can get above the swelling.`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `Imaging is unnecessary for a typical groin hernia. HerniaSurge recommends imaging only when the diagnosis is uncertain, for example in a patient with groin pain and no palpable lump, a suspected occult hernia, an obese patient, or a suspected recurrence.

| Investigation | Role | Interpretation and pitfalls |
|---|---|---|
| Dynamic ultrasound | First-line for an equivocal groin or abdominal wall swelling; widely available and cheap | Operator dependent; a hernia is shown as bowel or fat moving through a defect during Valsalva |
| CT of abdomen and pelvis | Emergency suspicion of obstructed or rare hernias (obturator, Spigelian, lumbar); planning complex incisional hernia repair | Shows the defect, contents, bowel wall enhancement, fat stranding and free fluid; measures defect width and loss of domain |
| MRI | Groin pain with negative ultrasound, especially in athletes and women | Good for inguinal disruption and occult hernia; limited availability |
| Herniography | Historical; contrast injected into the peritoneal cavity | Largely replaced by ultrasound and MRI |

**Preoperative work-up** is tailored to age and comorbidity: full blood count, urea and electrolytes, blood glucose, and, in older men with urinary symptoms, assessment of prostatic obstruction, because urinary retention after hernia repair is common in men with unrecognised outflow obstruction. A chest radiograph is requested when chronic cough or tuberculosis is suspected. In the emergency patient, serum electrolytes, urea, creatinine, full blood count, blood gas with lactate and group and save are needed; a raised lactate or white cell count supports strangulation but normal values do not exclude it.`,
    },
    {
      title: `Management of Inguinal Hernia in Adults`,
      content: `The goals of treatment are relief of symptoms, prevention of complications and a durable repair with minimal chronic pain. The international HerniaSurge guidelines (2018) form the reference standard and are summarised here alongside the practical considerations of our setting.`,
      subsections: [
        {
          title: `Who needs an operation?`,
          content: `Symptomatic inguinal hernias should be repaired. The question is what to do with the asymptomatic or minimally symptomatic hernia.

- In a North American randomised trial (Fitzgibbons, JAMA 2006), men with minimally symptomatic inguinal hernias who were watched had a very low rate of acute incarceration, so **watchful waiting** is a safe option for such men.
- However, roughly a quarter of the watched men crossed over to surgery within two years, mainly because of pain, and long-term follow-up showed that most eventually had a repair. Older men in particular should be told that the hernia will probably become symptomatic.
- Watchful waiting is **not** recommended for women (because of the risk of an undiagnosed femoral hernia), for femoral hernias, or for any hernia with a history of irreducibility.

In practice, in a Nigerian population where hernias often present large and late, where follow-up is difficult and where an emergency repair carries a much higher mortality than an elective one, most surgeons advise elective repair for any hernia that is causing symptoms, is enlarging, or belongs to a fit patient who will not easily return. Trusses are not a treatment; they may give temporary relief to a patient awaiting surgery or unfit for it, but they can cause pressure necrosis, adhesions in the sac and a false sense of safety.`,
        },
        {
          title: `Choice of repair and anaesthesia`,
          content: `HerniaSurge recommends a **mesh repair** for adult inguinal hernias, either the open Lichtenstein technique or a laparoendoscopic repair (TEP or TAPP), the choice depending on the surgeon's expertise, the patient and local resources.

| Situation | Preferred approach (HerniaSurge) |
|---|---|
| Primary unilateral hernia | Lichtenstein or laparoendoscopic; laparoendoscopic offers less chronic pain and faster return to work when expertise is available |
| Bilateral hernias | Laparoendoscopic |
| Recurrence after an anterior repair | Posterior (laparoendoscopic) repair |
| Recurrence after a posterior repair | Anterior (Lichtenstein) repair |
| Women | Laparoendoscopic, to identify and treat an occult femoral hernia |
| Large scrotal or irreducible hernia, previous lower abdominal surgery, unfit for general anaesthesia | Lichtenstein |
| Mesh unavailable or refused | Shouldice repair is the best non-mesh technique |

**Anaesthesia**: local anaesthesia is recommended for open repair of reducible unilateral inguinal hernias in adults, particularly the elderly and those with significant comorbidity, provided the surgeon is experienced in the technique. It is cheap, allows immediate mobilisation and day-case discharge, and avoids the urinary retention that is more common after spinal anaesthesia. Spinal anaesthesia remains widely used in Nigerian practice and is appropriate for large or irreducible hernias. Laparoendoscopic repair requires general anaesthesia.

**Antibiotic prophylaxis**: not required for open mesh repair in low-risk patients in an environment with a low wound infection rate. It is recommended for high-risk patients (diabetes, obesity, immunosuppression, recurrent or prolonged operations) and in settings with high infection rates; a single dose of intravenous cefazolin 2 g (3 g if over 120 kg) within 60 minutes before incision is typical, but local protocols differ.`,
        },
        {
          title: `A practical decision pathway`,
          content: `For an adult with a groin hernia, the following sequence covers most decisions in clinic and on the ward.

1. Confirm that the lump is a hernia and decide whether it is inguinal or femoral by its relation to the pubic tubercle; image only if the diagnosis is uncertain.
2. Exclude an emergency: a tender, irreducible or newly irreducible hernia, or features of obstruction, needs same-day surgical review (see the emergency section).
3. If femoral, or if the patient is a woman, plan prompt repair; watchful waiting is not appropriate.
4. In a man with a minimally symptomatic inguinal hernia, discuss watchful waiting and repair, and record that most such hernias eventually need surgery.
5. Assess and treat contributory factors (cough, prostatic obstruction, constipation, smoking) and fitness for anaesthesia.
6. Choose the operation: Lichtenstein for most unilateral primary hernias in our setting; laparoendoscopic repair for bilateral hernias, women and recurrence after an anterior repair where expertise exists; Shouldice where mesh cannot be used.
7. Choose the anaesthetic: local anaesthesia for most reducible unilateral open repairs; spinal or general anaesthesia for large, irreducible or laparoendoscopic repairs.
8. Plan day-case surgery where social circumstances allow, and early return to normal activity.`,
        },
        {
          title: `The Lichtenstein repair, step by step`,
          content: `Described by Lichtenstein and colleagues in 1989, this tension-free repair is the standard open operation and the one every surgical trainee must perform competently.

1. Make a 5–6 cm skin incision along the skin crease starting at the pubic tubercle, and divide Scarpa's fascia.
2. Open the external oblique aponeurosis in the line of its fibres through the superficial ring. Identify the iliohypogastric nerve beneath its upper leaf and the ilioinguinal nerve on the cord, and protect both.
3. Mobilise the cord off the posterior wall, lifting it with a sling, and identify the genital branch of the genitofemoral nerve with the cremasteric vessels.
4. Search for an indirect sac on the anteromedial aspect of the cord. Dissect it to the deep ring and reduce it (high ligation is not essential). A large inguinoscrotal sac is divided in the canal and the distal part left open in situ.
5. Invert a direct sac with an absorbable purse-string or imbricating suture.
6. Shape a polypropylene mesh of about 7–8 cm by 15 cm. Anchor it medially overlapping the pubic tubercle by about 2 cm, taking care not to pass the needle through periosteum.
7. Suture its lower edge with a continuous non-absorbable monofilament suture to the shelving edge of the inguinal ligament as far as a point lateral to the deep ring.
8. Slit the lateral end of the mesh to create two tails that encircle the cord, and cross and fix them to create a new deep ring that admits the tip of a finger.
9. Fix the upper edge to the internal oblique aponeurosis with a few interrupted sutures, avoiding the iliohypogastric nerve.
10. Leave the mesh with slight laxity (a gentle dome) so that it remains tension-free when the patient stands and strains, and extend it 5–6 cm lateral to the deep ring to allow for mesh contraction.
11. Close the external oblique over the cord, then Scarpa's fascia and skin.

Recurrence rates after Lichtenstein repair in experienced hands are in the low single figures in percentage terms, and most recurrences occur at the pubic tubercle, where inadequate overlap is the usual technical error.`,
        },
        {
          title: `Tissue repairs: Bassini, Shouldice and others`,
          content: `Tissue (non-mesh) repairs remain important in Nigerian practice where mesh is unavailable, unaffordable or contraindicated (contaminated field), and they are examined.

| Repair | Principle | Comment |
|---|---|---|
| Bassini (original) | Opening of the transversalis fascia; triple layer (internal oblique, transversus and transversalis fascia) sutured to the inguinal ligament | The original operation had good results; the commonly practised "modified Bassini" omits opening the transversalis fascia and has higher recurrence |
| Shouldice | Division and overlapping reconstruction of the transversalis fascia, followed by further layers, using continuous monofilament sutures | Best non-mesh repair; excellent results in specialist centres; technically demanding |
| McVay (Cooper's ligament) | Transversus arch sutured to Cooper's ligament medially, with a relaxing incision | Repairs both inguinal and femoral defects; under tension |
| Desarda | An undetached strip of external oblique aponeurosis is used to reinforce the posterior wall | Promising but evidence base limited |
| Nylon darn | Lattice of nylon sutures across the posterior wall | Historically popular in Africa; not endorsed by current guidelines, which prefer Shouldice when mesh cannot be used |

All tissue repairs bring tissues together under some tension. Recurrence after them is higher than after mesh repair in randomised comparisons, except perhaps for Shouldice repair performed in a dedicated centre.`,
        },
        {
          title: `Laparoendoscopic repair: TEP and TAPP`,
          content: `Both approaches place a large mesh in the preperitoneal space behind the myopectineal orifice, covering inguinal and femoral openings together.

- **TEP (totally extraperitoneal)**: the preperitoneal space is entered and developed without breaching the peritoneum. It avoids intraperitoneal adhesions but has a steeper learning curve and a smaller working space.
- **TAPP (transabdominal preperitoneal)**: the peritoneal cavity is entered, a peritoneal flap is raised, mesh placed and the peritoneum closed. It allows inspection of both groins and the contents, and is easier to learn.

Key principles: a mesh of at least 10 cm by 15 cm; a **critical view of the myopectineal orifice** showing the whole of Fruchaud's orifice, with parietalisation of the cord structures; reduction of lipomas of the cord (missed lipomas cause "recurrence"); and avoidance of tacks in the triangles of doom and pain. Fixation is usually unnecessary in TEP except in large direct (M3) defects, where fixation or glue reduces recurrence.

Compared with Lichtenstein repair, laparoendoscopic repair causes less chronic pain and allows a faster return to normal activity, with similar recurrence rates once the learning curve has been passed. It costs more and requires general anaesthesia, which limits its use in many West African hospitals. Contraindications include inability to tolerate pneumoperitoneum, extensive previous lower abdominal or pelvic surgery (relative) and a very large irreducible scrotal hernia.`,
        },
        {
          title: `Mesh: materials and properties`,
          content: `Modern meshes differ in material, weight, pore size and whether they have an anti-adhesive barrier for intraperitoneal use.

| Property | Options | Practical point |
|---|---|---|
| Material | Polypropylene, polyester, polyvinylidene fluoride (PVDF), expanded PTFE | Polypropylene is the standard for groin repair |
| Weight | Heavyweight or lightweight | Lightweight large-pore meshes cause less stiffness and foreign body sensation |
| Pore size (Amid) | Type I macroporous (pores over 75 micrometres), type II microporous (ePTFE), type III mixed, type IV submicronic | Macroporous monofilament meshes allow macrophages and fibroblasts in and resist infection best |
| Coating | Uncoated or composite with an anti-adhesive barrier | Only composite meshes may be placed in contact with bowel |
| Durability | Permanent synthetic, biosynthetic absorbable, biological (acellular collagen) | Biological meshes are expensive and have high recurrence when used as a bridge |

All meshes contract after implantation, which is why generous overlap of the defect is needed.`,
        },
      ],
    },
    {
      title: `Femoral Hernia`,
      content: `Femoral hernias are commoner in women, particularly older multiparous women, and are rare in children. Their importance lies in their danger: a large proportion of femoral hernias present as emergencies, often as the first manifestation, and the risk of strangulation is far higher than for inguinal hernia because of the rigid boundaries of the femoral ring. In an elderly woman with small bowel obstruction and no abdominal scar, the femoral canals must be examined specifically, because a small strangulated femoral hernia is easily missed in an obese patient.

Clinically, the lump lies below and lateral to the pubic tubercle, is often small, firm and irreducible, and may have no cough impulse. It may contain only omentum or extraperitoneal fat, or a Richter knuckle of bowel that strangulates without causing obstruction.`,
      subsections: [
        {
          title: `Elective repair`,
          content: `Because of the risk of strangulation, femoral hernias should be repaired promptly once diagnosed; watchful waiting is not appropriate. HerniaSurge suggests a mesh repair, preferably laparoendoscopic where expertise is available, because it also treats any coexisting inguinal hernia.

Open approaches:
- **Low (Lockwood, infrainguinal) approach**: an incision below the inguinal ligament over the lump. The sac is dissected, reduced and the canal closed by suturing the inguinal ligament to the pectineal ligament, or with a mesh plug. Suitable for elective repair of a small hernia, but bowel resection through this incision is difficult.
- **High (Lotheissen, transinguinal) approach**: through the inguinal canal and the posterior wall. Allows repair from above, including a combined repair, but it damages the posterior wall of the canal.
- **High extraperitoneal (McEvedy) approach**: a vertical or oblique incision over the lateral rectus sheath, entering the preperitoneal space. It gives excellent access to the neck of the sac and allows the peritoneum to be opened for bowel resection; it is preferred for strangulated femoral hernias.

When a tight neck must be released, it is incised medially (lacunar ligament) with care, remembering the corona mortis. Never incise laterally (femoral vein).`,
        },
      ],
    },
    {
      title: `The Emergency Hernia: Incarceration, Obstruction and Strangulation`,
      content: `Mortality from hernia is concentrated in emergency surgery on elderly patients who present late with strangulated bowel. Emergency repair carries several times the mortality of elective repair, and bowel resection increases it further. In our setting, late presentation after attempts at reduction by traditional healers, dehydration and renal impairment, and delays in access to theatre compound the risk.

**Features suggesting strangulation**
- Pain in the hernia that has become constant and severe, with tenderness of the lump.
- Irreducibility of a previously reducible hernia, with loss of the cough impulse.
- Features of bowel obstruction (colicky pain, vomiting, distension, constipation).
- Systemic features: fever, tachycardia, hypotension, leucocytosis and rising lactate.
- Late signs: erythema, oedema and warmth of the overlying skin, peritonitis.

The absence of obstruction does not exclude strangulation, because omentum and Richter hernias strangulate without obstruction.`,
      subsections: [
        {
          title: `Initial management`,
          content: `1. Resuscitate: intravenous access, crystalloid to restore circulating volume, correction of electrolyte disturbance, and urinary catheter to monitor output.
2. Decompress the stomach with a nasogastric tube if the patient is vomiting or distended.
3. Give analgesia (intravenous opioid titrated to effect) and broad-spectrum antibiotics when strangulation is suspected.
4. Send blood for full blood count, electrolytes, urea, creatinine, glucose, lactate and group and save.
5. Obtain imaging only if it will change management (for example CT for a suspected obturator hernia or for obstruction without an obvious external hernia). A clinically strangulated groin hernia needs theatre, not a scan.
6. Proceed to surgery as soon as resuscitation is adequate; do not delay for complete normalisation of physiology in a patient with suspected gangrene.`,
        },
        {
          title: `Taxis: when and when not`,
          content: `**Taxis** is manual reduction of an incarcerated hernia by gentle sustained pressure, with the patient sedated and positioned head-down, guiding the contents back through the neck.

- In **children** with an incarcerated inguinal hernia and no signs of strangulation, taxis after analgesia and sedation is standard and usually successful. Herniotomy follows after 24–48 hours, once tissue oedema has settled.
- In **adults**, taxis may be attempted for a recently incarcerated, non-tender hernia without features of obstruction or systemic toxicity, followed by observation and early elective repair.
- Taxis is **contraindicated** when strangulation is suspected (tenderness, skin changes, systemic signs), for femoral hernias with features of obstruction, or when the incarceration is of uncertain or prolonged duration.

The dangers of forceful taxis are reduction of gangrenous bowel into the abdomen, rupture of the bowel, and **reduction en masse**, where the sac and its constricted contents are pushed back behind the abdominal wall. A patient whose lump disappears after taxis but whose pain, vomiting or tenderness persists or worsens must be explored urgently.`,
        },
        {
          title: `Operative principles and bowel viability`,
          content: `For a strangulated inguinal hernia, a standard groin incision is used, with a preperitoneal or laparotomy extension if needed; for a femoral hernia, the McEvedy approach or a lower midline incision is preferred. The sac is opened before the constricting neck is divided, so that infected sac fluid is aspirated and sent for culture and the contents cannot slip back unexamined. If the contents do reduce spontaneously during induction, they must be retrieved and inspected, by laparoscopy through the sac (hernioscopy), by enlarging the incision or by laparotomy.

**Assessing viability**
- Viable bowel regains a pink colour and sheen, shows visible peristalsis, has pulsating mesenteric vessels and bleeds from cut edges.
- Doubtful bowel should be wrapped in warm moist packs with 100% oxygen for 10–15 minutes and reassessed.
- Gangrenous bowel is black, green or grey, lacks sheen and peristalsis, and the mesentery does not pulsate. It must be resected with primary anastomosis in a stable patient, or with a stoma in a septic, unstable patient.
- The constriction ring at the neck must be inspected specifically; if it is deeply grooved or thinned, it should be resected or invaginated with seromuscular sutures.
- Gangrenous omentum is excised.

**Mesh in the emergency**: the World Society of Emergency Surgery (WSES) guidelines support the use of synthetic mesh in clean and clean-contaminated fields, including cases with strangulated but unperforated bowel and those with bowel resection without gross spillage, because it reduces recurrence without a clear increase in infection. In contaminated or dirty fields (perforation, gross faecal contamination, peritonitis), a permanent synthetic mesh is best avoided; a tissue repair, a biological or biosynthetic mesh, or a staged repair is preferred. Practice varies, and many surgeons in resource-limited settings perform a tissue repair after any bowel resection.`,
        },
      ],
    },
    {
      title: `Umbilical, Paraumbilical and Epigastric Hernias`,
      content: `Primary ventral hernias occur through the linea alba or the linea semilunaris without a previous incision. The EHS classifies them by position (midline: epigastric or umbilical; lateral: Spigelian or lumbar) and by defect diameter: small (under 2 cm), medium (2–4 cm) and large (over 4 cm).`,
      subsections: [
        {
          title: `Umbilical hernia in infants and children`,
          content: `A congenital umbilical hernia results from incomplete closure of the umbilical ring after separation of the cord. It is very common in Black African infants, as well as in premature infants and in those with congenital hypothyroidism, mucopolysaccharidoses, Beckwith–Wiedemann and Down syndromes.

- The hernia is covered by skin, protrudes when the child cries and is usually painless; complications (incarceration, strangulation, rupture) are rare.
- The great majority close spontaneously during the first years of life, and the smaller the defect, the more likely closure is.
- **Coin strapping, binders and traditional remedies do not speed closure** and can cause skin ulceration and infection; parents should be reassured and discouraged from them.
- Repair is advised if the hernia persists beyond about 4–5 years of age, if the defect is large (commonly over 1.5–2 cm) in an older child, if it causes symptoms, or if a complication occurs. Thresholds for age and size differ between guidelines and surgeons.
- The repair is a simple suture closure of the defect through an infraumbilical curved incision, preserving the umbilicus. An elongated "proboscoid" skin redundancy may need umbilicoplasty.`,
        },
        {
          title: `Paraumbilical hernia in adults`,
          content: `In adults, most "umbilical" hernias are in fact **paraumbilical**: they emerge through the linea alba just above or below the umbilicus. They are commoner in women, particularly the obese and multiparous, and in patients with ascites. The neck is often narrow and the sac contains omentum or transverse colon; adhesions within the sac make many of them irreducible, and strangulation is not rare.

The EHS and Americas Hernia Society guidelines (2020) suggest:
- Repair of symptomatic umbilical and epigastric hernias; watchful waiting is acceptable for small asymptomatic ones.
- **Mesh repair** for defects of 1 cm or more, because it reduces recurrence compared with suture repair; a suture repair may be considered for defects under 1 cm.
- Preperitoneal placement of a flat mesh through an open approach for most primary hernias; laparoscopic repair for large defects or high-risk patients (obesity, diastasis).

The **Mayo "vest-over-pants" repair** (overlapping the fascial edges transversely) is of historical importance and is still examined; it has no advantage over simple suture and higher recurrence than mesh repair.`,
        },
        {
          title: `Epigastric hernia and rectus diastasis`,
          content: `An epigastric hernia protrudes through a defect in the linea alba between the xiphisternum and the umbilicus, often through the point where a small vessel pierces the linea alba. The contents are usually preperitoneal fat, so the lump is small, firm and may be disproportionately painful. Multiple defects are found in a proportion of patients, so they should be sought at operation. Repair is by suture closure for small defects or preperitoneal mesh for larger ones.

**Rectus diastasis** is a widening of the linea alba with an intact (though thinned) aponeurosis. It produces a midline bulge on straining, often after pregnancy. It is not a hernia and does not strangulate. It is managed with physiotherapy and, if symptomatic, plication, sometimes as part of abdominoplasty; coexisting umbilical hernias should be repaired with the diastasis in mind, because simple suture repair in the presence of diastasis has a high recurrence rate.`,
        },
      ],
    },
    {
      title: `Incisional Hernia and Abdominal Wall Reconstruction`,
      content: `An incisional hernia is a hernia through a defect in a previous surgical incision. It follows roughly 10–20% of midline laparotomies, more after emergency surgery and in high-risk patients, and most appear within the first three years. In Nigerian practice, incisional hernias after emergency laparotomy for typhoid perforation or trauma, after caesarean section and after laparotomy complicated by wound infection or burst abdomen are common.

**Risk factors**
- Patient factors: obesity, smoking, diabetes, malnutrition and hypoalbuminaemia, steroids and immunosuppression, chronic obstructive pulmonary disease, abdominal aortic aneurysm, connective tissue disorders.
- Operative factors: midline incision, emergency surgery, poor closure technique, wound infection (the strongest single predictor), and early dehiscence.

The EHS classification records location (midline M1 subxiphoid, M2 epigastric, M3 umbilical, M4 infraumbilical, M5 suprapubic; lateral L1 subcostal, L2 flank, L3 iliac, L4 lumbar), width (W1 under 4 cm, W2 4–10 cm, W3 over 10 cm), whether the hernia is recurrent, and its length.`,
      subsections: [
        {
          title: `Prevention: closing the abdomen properly`,
          content: `Prevention is the most effective treatment. The EHS guideline on closure of abdominal wall incisions recommends:
- Avoiding a midline incision where an alternative (transverse, paramedian or off-midline extraction site) is suitable.
- **Continuous mass closure** of the fascia with a slowly absorbable monofilament suture (for example polydioxanone).
- The **small-bites technique**: bites of about 5 mm into the aponeurosis, placed about 5 mm apart, with a suture length to wound length ratio of at least four to one.

In the STITCH trial (Deerenberg, Lancet 2015), small-bite closure reduced incisional hernia at one year from 21% to 13% compared with large bites. In the PRIMA trial (Jairam, Lancet 2017), prophylactic mesh in high-risk patients (abdominal aortic aneurysm or body mass index 27 or more) reduced incisional hernia at two years, with onlay mesh performing best. Prophylactic mesh is therefore an option in high-risk elective patients, although its uptake varies.`,
        },
        {
          title: `Preoperative assessment and optimisation`,
          content: `Not every incisional hernia needs repair: small, wide-necked, asymptomatic hernias in high-risk patients may be observed. Indications for repair include pain, enlargement, skin compromise, episodes of obstruction and impaired quality of life.

Before an elective complex repair:
- Stop smoking for at least 4–6 weeks.
- Reduce weight where possible; many units set an upper body mass index limit (commonly 35–40) for elective complex repairs, though thresholds vary.
- Optimise diabetic control; an HbA1c below about 8% (64 mmol/mol) is a commonly used target.
- Treat skin infection, intertrigo and chronic sinuses; investigate infected mesh from previous repairs.
- Obtain CT to define the defect width, the contents, the condition of the lateral muscles and the degree of **loss of domain**, when a large proportion of the viscera lives permanently in the sac. Definitions vary; a hernia sac volume of roughly a quarter or more of the abdominal cavity volume is commonly used.
- For loss of domain, consider **preoperative botulinum toxin A** injected into the lateral abdominal wall muscles 2–4 weeks before surgery, and/or **progressive preoperative pneumoperitoneum**, to lengthen the muscles and enlarge the abdominal cavity.

The Ventral Hernia Working Group (VHWG) grading guides the risk of surgical site occurrence and mesh choice.

| VHWG grade | Description | Implication |
|---|---|---|
| 1, low risk | No history of wound infection, no comorbidity | Synthetic mesh |
| 2, comorbid | Smoker, obese, diabetic, immunosuppressed, COPD | Higher wound risk; optimise first |
| 3, potentially contaminated | Previous wound infection, stoma present, violation of the gastrointestinal tract | Mesh choice debated |
| 4, infected | Infected mesh, septic dehiscence | Avoid permanent synthetic mesh; staged approach |

The original VHWG paper (2010) favoured biological mesh for grades 2–4, but that advice was largely expert opinion. Later evidence shows that macroporous synthetic mesh in the retromuscular position performs well in clean and many clean-contaminated fields, and biological meshes are costly with higher recurrence. A modified three-grade version (Kanters, 2012) has been proposed; the principle of matching mesh to contamination is the same.`,
        },
        {
          title: `Repair techniques and mesh positions`,
          content: `Suture repair of incisional hernias has a high recurrence rate, so mesh is recommended for all but the smallest defects (under about 1–2 cm). The goals are restoration of the midline (closure of the linea alba) where possible, wide mesh overlap (at least 5 cm in all directions), and minimal mesh contact with bowel.

| Mesh position | Description | Advantages and disadvantages |
|---|---|---|
| Onlay | On the anterior rectus sheath, over the closed fascia | Technically easy; more seroma and wound complications |
| Inlay (bridging) | Sutured to the defect edges without fascial closure | Highest recurrence; avoid where possible |
| Sublay (retromuscular) | Behind the rectus muscles, in front of the posterior sheath (Rives–Stoppa) | Low recurrence and infection; widely regarded as the best position |
| Preperitoneal | Between peritoneum and transversalis fascia | Similar principles to sublay |
| Intraperitoneal onlay (IPOM) | Composite mesh on the peritoneal surface, usually laparoscopic | Small incisions; risk of adhesions, bowel injury and fixation pain |

**The Rives–Stoppa repair**: the posterior rectus sheath is incised along each side of the defect, the retromuscular space is developed to the linea semilunaris, the posterior sheath is closed, a large mesh is placed in the retromuscular space and the anterior sheath is closed over it.

**Laparoscopic and robotic repair** (IPOM, and newer techniques such as extended totally extraperitoneal repair) produce fewer wound complications and suit moderate-sized defects; they are of limited availability in most Nigerian centres.`,
        },
        {
          title: `Component separation for large defects`,
          content: `When the defect is too wide to bring the midline together without tension, **component separation** releases one of the lateral muscle layers to allow medial advancement of the rectus complex.

- **Anterior component separation** (Ramirez, 1990): the external oblique aponeurosis is incised lateral to the linea semilunaris and separated from the internal oblique, allowing each rectus complex to advance several centimetres. It requires wide subcutaneous flaps, which jeopardise perforator vessels and lead to skin necrosis and wound complications; periumbilical perforator-sparing and endoscopic variants reduce this.
- **Posterior component separation with transversus abdominis release (TAR)** (Novitsky, 2012): extends the Rives–Stoppa dissection by incising the posterior rectus sheath and dividing the transversus abdominis muscle medial to the linea semilunaris, opening a large plane for a wide sublay mesh. It avoids skin flaps and is now the preferred technique for many large defects.

After closure of a large hernia with loss of domain, intra-abdominal pressure rises; monitor bladder pressure and ventilatory pressures, because **abdominal compartment syndrome** can follow. Close liaison with anaesthesia and intensive care is essential.`,
        },
      ],
    },
    {
      title: `Less Common Abdominal Wall Hernias`,
      content: `These hernias are uncommon, but they are popular in examinations and are frequently missed clinically.

| Hernia | Anatomy | Typical patient and presentation | Diagnosis and treatment |
|---|---|---|---|
| Spigelian | Through the Spigelian aponeurosis at the lateral edge of rectus, usually at or below the arcuate line; interparietal beneath external oblique | Middle-aged or older; localised pain lateral to rectus below the umbilicus, often no palpable lump; narrow neck, prone to incarceration | Ultrasound or CT; repair with mesh (open or laparoscopic) |
| Obturator | Through the obturator canal alongside the obturator nerve and vessels | Elderly, thin, multiparous women; small bowel obstruction, often Richter type; pain down the medial thigh to the knee (Howship–Romberg sign); loss of adductor reflex (Hannington-Kiff sign) | CT; usually found at laparotomy or laparoscopy for obstruction; high mortality from late diagnosis |
| Superior lumbar (Grynfeltt–Lesshaft) | Triangle bounded by the 12th rib, internal oblique and erector spinae/quadratus lumborum | Loin bulge; may be congenital or after loin surgery | CT; mesh repair |
| Inferior lumbar (Petit) | Triangle bounded by the iliac crest, latissimus dorsi and external oblique | Bulge above the iliac crest | CT; mesh repair |
| Perineal | Through the pelvic floor, primary or after abdominoperineal resection or pelvic exenteration | Perineal bulge, discomfort on sitting | Mesh or flap repair, abdominal or perineal approach |
| Sciatic | Through the greater or lesser sciatic foramen | Gluteal mass or obstruction; very rare | CT; repair through abdominal or gluteal approach |
| Parastomal | Through the abdominal wall defect alongside a stoma | Bulge around the stoma, leaking appliance, obstruction | CT; repair with mesh (keyhole or Sugarbaker technique); resiting is an option |

**Parastomal hernia** deserves emphasis because it is so common after end colostomy. Prevention includes siting the stoma through the rectus muscle, making the trephine no larger than necessary and, in selected patients, placing a prophylactic mesh at the time of stoma formation; trial results for prophylactic mesh have been conflicting and guidelines have become more cautious. Many parastomal hernias are managed conservatively with support garments and appliance adjustment, and repair is reserved for complications or significant symptoms.`,
    },
    {
      title: `Hernias in Special Groups`,
      content: `The same anatomy produces different problems in different patients, and examiners expect candidates to adapt management accordingly.`,
      subsections: [
        {
          title: `Infants and children`,
          content: `Inguinal hernia in children is almost always indirect, resulting from a patent processus vaginalis. It is commoner in boys, on the right, and in preterm infants, in whom the incidence is several times higher than in term babies. Bilateral hernias are more frequent in preterm infants and girls.

- The risk of incarceration is highest in the first year of life, especially the first months, so infant hernias should be repaired soon after diagnosis rather than observed. The timing of repair in preterm infants (before or after discharge from the neonatal unit) is debated and should be decided with the neonatal and anaesthetic teams; ex-preterm infants are at risk of postoperative apnoea and need monitoring.
- The operation is a **herniotomy**: the sac is separated from the vas and vessels, twisted, transfixed and divided at the deep ring. The posterior wall is normal, so no repair or mesh is needed. Laparoscopic closure of the deep ring is an alternative.
- An incarcerated hernia in a child is usually reduced by taxis with analgesia and sedation, followed by herniotomy after 24–48 hours. Failed taxis or signs of strangulation require urgent operation. The testis on the affected side is at risk of infarction from compression of the cord.
- An inguinal hernia in a girl may contain the ovary, which can be irreducible without being strangulated; repair should be prompt. Bilateral hernias in a phenotypic girl should raise the possibility of a disorder of sex development (complete androgen insensitivity), so the gonads should be inspected.
- A **communicating hydrocele** shares the same pathology. Most hydroceles in infancy resolve by about 1–2 years of age; persistent or fluctuating ones are treated by herniotomy.
- Contralateral exploration for an occult patent processus is no longer routine; laparoscopic inspection is an option.`,
        },
        {
          title: `Women and pregnancy`,
          content: `In women, groin hernias are more likely to be femoral than in men, and femoral hernias are frequently missed or misdiagnosed as inguinal. HerniaSurge therefore recommends a laparoendoscopic repair for women where expertise exists, because it allows inspection and treatment of the femoral canal; when an open approach is used, the femoral canal should be checked. Watchful waiting is not advised.

In pregnancy, groin swellings are commonly **round ligament varicosities**, which are soft, compressible, have a cough impulse and are best confirmed by Doppler ultrasound; they resolve after delivery. True groin and umbilical hernias in pregnancy are usually managed conservatively, with elective repair deferred until after delivery (commonly at least several weeks postpartum), because the risk of incarceration is low and many symptoms settle. Incarceration or strangulation in pregnancy requires urgent surgery, with obstetric involvement and fetal monitoring.`,
        },
        {
          title: `The elderly and patients with cirrhosis`,
          content: `**The elderly** have the highest risk of emergency presentation and the highest mortality after emergency surgery. Age alone is not a contraindication to elective repair; fit elderly patients benefit from elective repair under local anaesthesia, which avoids the risk of a later emergency. A new hernia in an older patient should prompt a search for its cause (prostatic obstruction, chronic cough, colorectal cancer).

**Cirrhosis with ascites** causes umbilical hernias that enlarge rapidly, thin the overlying skin and may ulcerate. Spontaneous rupture with leakage of ascitic fluid (**Flood syndrome**) carries a high mortality from peritonitis and hepatorenal decompensation. Current practice favours control of ascites (diuretics, paracentesis, and transjugular intrahepatic portosystemic shunt in selected patients) and planned repair in patients with reasonable liver function, rather than indefinite observation, because emergency repair has far worse outcomes. Patients with skin thinning, ulceration or leakage need urgent attention. Liver transplant candidates may have the hernia repaired at the time of transplantation.`,
        },
      ],
    },
    {
      title: `Complications of Hernia Surgery`,
      content: `Hernia surgery is common, so even infrequent complications affect many patients. The two outcomes that dominate long-term results are **recurrence** and **chronic pain**.

| Complication | Cause | Prevention and management |
|---|---|---|
| Haematoma and scrotal swelling | Dissection of large sacs, anticoagulants | Careful haemostasis; leave the distal sac open; most resolve |
| Seroma | Large sac cavity, especially after laparoscopic repair of large direct hernias | Usually resolves; aspirate only if symptomatic, because aspiration risks infection |
| Urinary retention | Spinal anaesthesia, opioids, prostatic obstruction | Local anaesthesia; limit intravenous fluid; catheterise if needed |
| Wound infection | Contamination, patient factors | Asepsis; antibiotics for high-risk cases |
| Mesh infection | Contamination at operation or later haematogenous seeding | Macroporous monofilament mesh may be salvaged with drainage and antibiotics; multifilament and ePTFE meshes usually need removal |
| Ischaemic orchitis and testicular atrophy | Thrombosis of the pampiniform plexus after dissection of large scrotal sacs | Avoid dissecting the distal sac; do not make the new deep ring too tight |
| Injury to the vas deferens | Dissection, especially in children | Gentle handling; repair if divided |
| Bowel or bladder injury | Sliding hernias, adhesions, laparoscopic access | Recognise sliding hernias; open the sac away from the viscus |
| Recurrence | Technical failure, infection, patient factors | Correct technique, adequate mesh overlap; repair with a different approach |
| Chronic postoperative inguinal pain | Nerve injury or entrapment, mesh reaction | Identify and protect nerves; multimodal management |`,
      subsections: [
        {
          title: `Recurrence`,
          content: `Recurrence after mesh repair is far lower than after tissue repair, but it still occurs. Early recurrence (within months) usually reflects a technical error: inadequate mesh overlap at the pubic tubercle, a missed sac (a pantaloon component, a missed femoral hernia or a missed cord lipoma) or a mesh that is too small. Late recurrence more often reflects patient factors and connective tissue biology.

The general rule for a recurrent groin hernia is to **operate through a plane not used previously**: a posterior (laparoendoscopic or open preperitoneal) repair after an anterior repair, and an anterior Lichtenstein repair after a posterior one. This avoids dissection through scar, reduces the risk of nerve and testicular injury, and places mesh in fresh tissue.`,
        },
        {
          title: `Chronic postoperative inguinal pain`,
          content: `Chronic postoperative inguinal pain is pain lasting more than three months after repair. Around one in ten patients report some persistent pain, and a smaller proportion, a few percent, have pain severe enough to limit daily activities. Risk factors include young age, female sex, high preoperative pain, severe early postoperative pain, recurrent hernia repair and open rather than laparoendoscopic repair.

- **Neuropathic pain** follows the distribution of an injured nerve (burning, shooting, hyperaesthesia, a positive Tinel sign), from entrapment in sutures or mesh or from division with neuroma formation.
- **Nociceptive pain** relates to mesh (meshoma), tissue reaction or recurrence.

**Prevention**: identify and preserve the ilioinguinal, iliohypogastric and genital nerves in open repair (planned resection of a nerve that is at risk of entrapment is a reasonable alternative to blind injury); avoid perforating periosteum; avoid tacks in the triangle of pain.

**Management** is stepwise and multidisciplinary: exclude recurrence (ultrasound or MRI), simple and neuropathic analgesics, physiotherapy, diagnostic and therapeutic nerve blocks, and, when pain persists for at least about six months to a year despite these measures, surgical **triple neurectomy** of the ilioinguinal, iliohypogastric and genital branch of the genitofemoral nerves, with removal of a mesh or plug implicated in the pain.`,
        },
      ],
    },
    {
      title: `Outcomes, Prognosis and Hernia Surgery in Resource-limited Settings`,
      content: `The prognosis after elective hernia repair is excellent: mortality is very low, most patients return to normal activity within one to two weeks after open repair, and recurrence after mesh repair is low. Outcomes deteriorate sharply with emergency presentation, advanced age, comorbidity and bowel resection. The single most effective intervention to reduce hernia-related deaths in our setting is therefore timely elective repair.

**Return to activity**: patients should be encouraged to return to normal activity as soon as comfort allows; prolonged restriction of lifting does not reduce recurrence after mesh repair. Driving may resume when an emergency stop can be performed without pain.`,
      subsections: [
        {
          title: `Practice under resource limits`,
          content: `The global burden of unrepaired groin hernia falls disproportionately on low- and middle-income countries, where the backlog is enormous and many hernias are repaired only when they obstruct. Several strategies make safe, high-quality repair possible with modest resources.

- **Low-cost mesh**: in a randomised trial in Uganda (Löfgren, NEJM 2016), Lichtenstein repair with sterilised polyethylene mosquito-net mesh had recurrence and complication rates comparable to repair with commercial polypropylene mesh, at a tiny fraction of the cost. Low-cost mesh should be prepared and sterilised according to an established, validated protocol; methods differ between programmes, and polyethylene net tolerates heat poorly, so the protocol used by the programme supplying the method should be followed exactly.
- **Local anaesthesia**: avoids the need for an anaesthetist and spinal drugs, allows day-case surgery, and suits the elderly and comorbid.
- **Task sharing**: trained medical officers and non-physician clinicians have achieved good outcomes in Lichtenstein repair under supervision in several African programmes.
- **Surgical camps and outreach** (for example charitable hernia missions) reduce backlogs but must include training of local surgeons and arrangements for follow-up.
- **Tissue repairs** remain legitimate when mesh is unavailable; the Shouldice repair should be preferred to a loose modified Bassini or darn.

Untreated giant inguinoscrotal hernias present specific problems: the skin is often thickened and lax, the scrotum may need reduction, and reducing a large volume of bowel can raise intra-abdominal pressure dangerously. Preoperative assessment should consider loss of domain, and these patients are best repaired by experienced surgeons, sometimes with a preperitoneal or combined approach.`,
        },
        {
          title: `Local anaesthetic technique and safe doses`,
          content: `A typical technique for open inguinal hernia repair combines an ilioinguinal and iliohypogastric field block (injection about 2 cm medial to the anterior superior iliac spine), subcutaneous infiltration along the incision, infiltration under the external oblique aponeurosis, and supplementary injection around the neck of the sac and the pubic tubercle.

Commonly quoted maximum doses (manufacturer recommendations and guidelines differ, and doses should be reduced in the frail and in hepatic impairment):

| Agent | Maximum dose without adrenaline | Maximum dose with adrenaline |
|---|---|---|
| Lidocaine | 3 mg/kg (up to about 200 mg) | 7 mg/kg (up to about 500 mg) |
| Bupivacaine | 2 mg/kg (up to about 150 mg) | 2 mg/kg in most guidance |

A 1% solution contains 10 mg/mL, so for a 70 kg adult the ceiling for 1% lidocaine with adrenaline is about 49 mL. Mixing lidocaine (fast onset) with bupivacaine (long duration) is common; the toxic effects are additive. Facilities and drugs for managing local anaesthetic systemic toxicity (airway equipment, benzodiazepines and 20% lipid emulsion) must be available wherever large volumes are used.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A hernia is a protrusion of a viscus through an abnormal opening in the wall of its containing cavity; it has a defect (neck), a sac and contents, and the narrowness and rigidity of the neck largely determine the risk of strangulation.`,
    `Groin hernias are about three quarters of abdominal wall hernias; indirect inguinal hernia is the commonest groin hernia in both men and women, and femoral hernia is relatively commoner in women.`,
    `All groin hernias pass through the myopectineal orifice of Fruchaud; a posterior mesh covering the whole orifice treats inguinal and femoral defects together.`,
    `Indirect hernias lie lateral, and direct hernias medial, to the inferior epigastric vessels; the clinical distinction is unreliable and does not change adult management.`,
    `Inguinal hernias emerge above and medial to the pubic tubercle; femoral hernias below and lateral to it.`,
    `Watchful waiting is safe for minimally symptomatic men with inguinal hernias, but most eventually need repair; it is not appropriate for women or femoral hernias.`,
    `Mesh repair (Lichtenstein or laparoendoscopic) is the standard for adult inguinal hernia; Shouldice is the best tissue repair when mesh cannot be used.`,
    `Use the posterior approach for bilateral hernias, women and recurrence after anterior repair, and the anterior approach for recurrence after posterior repair.`,
    `Femoral hernias carry a high risk of strangulation and should be repaired promptly; the McEvedy approach suits the strangulated femoral hernia.`,
    `Strangulation can occur without obstruction (omentum, Richter hernia); taxis is contraindicated when strangulation is suspected, and a hernia that disappears after taxis with persisting symptoms suggests reduction en masse.`,
    `Synthetic mesh can be used in clean-contaminated emergency repairs, but permanent synthetic mesh should be avoided in grossly contaminated fields.`,
    `Small-bite continuous closure with slowly absorbable suture (suture length to wound length at least 4 to 1) reduces incisional hernia; sublay mesh with restoration of the midline is the preferred incisional repair.`,
    `Most umbilical hernias in African children close spontaneously; coin strapping does not help, and repair is reserved for persistence beyond about 4–5 years or complications.`,
    `Low-cost sterilised mosquito-net mesh gives results comparable to commercial mesh and makes mesh repair feasible in resource-limited settings.`,
  ],

  examTips: [
    `In the clinical examination, always examine the patient standing, examine both groins and the scrotum, locate the pubic tubercle and state whether you can get above the swelling; these four steps decide most groin cases.`,
    `For any elderly woman with small bowel obstruction and no scar, say that you would examine both femoral canals and consider an obturator hernia (Howship–Romberg sign, CT).`,
    `Know the boundaries of the inguinal canal, Hesselbach triangle and the femoral ring as tables; examiners ask for them, and they explain why femoral hernias strangulate.`,
    `When asked about choice of repair, quote the principle of operating through a fresh plane for recurrence, and HerniaSurge's preference for laparoendoscopic repair in bilateral hernias and in women.`,
    `In viva questions on the strangulated hernia, describe resuscitation first, then the operative steps: open the sac before dividing the neck, assess viability with warm packs, and decide on mesh by the degree of contamination.`,
    `Be able to name and define the eponymous hernias (Richter, Littre, Amyand, de Garengeot, Maydl, Spigelian, Grynfeltt, Petit) and the clinical significance of each, not merely the definition.`,
    `For incisional hernia, discuss prevention (small bites, STITCH, PRIMA) before repair, and be able to compare onlay, inlay, sublay and IPOM mesh positions.`,
  ],

  clinicalPearls: [
    `A tender irreducible lump in the groin of an elderly woman is a strangulated femoral hernia until proved otherwise, even if she is passing flatus; a Richter hernia may not obstruct.`,
    `When the lump disappears during induction of anaesthesia in a strangulated hernia, the bowel must still be found and inspected; never assume it was viable.`,
    `Redness and oedema of the skin over a hernia are late signs; by then the contents are usually dead.`,
    `In a large inguinoscrotal hernia, divide the sac in the canal and leave the distal part open in situ; dissecting it out of the scrotum invites haematoma and ischaemic orchitis.`,
    `If you cannot find a sac during an open repair of a clinically obvious hernia, look for a femoral hernia, a cord lipoma or a direct component before closing.`,
    `A new inguinal hernia in a man over 60 is a reason to ask about urinary stream and bowel habit; prostatic obstruction or a colorectal cancer may be the real problem.`,
    `Most recurrences after Lichtenstein repair are at the pubic tubercle; generous medial overlap of the mesh is the cheapest way to prevent them.`,
    `Bilateral inguinal hernias in a phenotypic girl should prompt inspection of the gonads for androgen insensitivity.`,
  ],

  commonMistakes: [
    `Calling an irreducible hernia "strangulated" (or vice versa) and either rushing a stable patient to theatre at night or, worse, delaying surgery for a strangulated one.`,
    `Attempting forceful taxis on a tender, red hernia in an adult, reducing gangrenous bowel or producing reduction en masse.`,
    `Missing a small femoral hernia in an obese elderly woman with intestinal obstruction because the groin was not examined.`,
    `Using a small mesh without adequate overlap at the pubic tubercle and lateral to the deep ring, or fixing it under tension so that it cannot accommodate standing and straining.`,
    `Failing to identify the ilioinguinal, iliohypogastric and genital nerves, then catching them in sutures and causing chronic pain.`,
    `Repairing a recurrent hernia again through the same anterior scar when a posterior approach is available.`,
    `Placing permanent synthetic mesh in a grossly contaminated field after bowel perforation, leading to chronic mesh infection.`,
    `Advising coin strapping or early repair for an asymptomatic umbilical hernia in a toddler.`,
    `Closing a laparotomy with large bites under tension and a short suture, then blaming the patient for the incisional hernia.`,
  ],

  references: [
    `HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1–165.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on hernias, umbilicus and abdominal wall.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022. Chapters on hernias and abdominal wall reconstruction.`,
    `Fitzgibbons RJ Jr, Giobbie-Hurder A, Gibbs JO, et al. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA. 2006;295(3):285–292.`,
    `Lichtenstein IL, Shulman AG, Amid PK, Montllor MM. The tension-free hernioplasty. Am J Surg. 1989;157(2):188–193.`,
    `Löfgren J, Nordin P, Ibingira C, et al. A randomized trial of low-cost mesh in groin hernia repair. N Engl J Med. 2016;374(2):146–153.`,
    `Muysoms FE, Miserez M, Berrevoet F, et al. Classification of primary and incisional abdominal wall hernias. Hernia. 2009;13(4):407–414.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.`,
    `Henriksen NA, Montgomery A, Kaufmann R, et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society. Br J Surg. 2020;107(3):171–190.`,
    `Birindelli A, Sartelli M, Di Saverio S, et al. 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. World J Emerg Surg. 2017;12:37.`,
    `Ramirez OM, Ruas E, Dellon AL. "Components separation" method for closure of abdominal-wall defects: an anatomic and clinical study. Plast Reconstr Surg. 1990;86(3):519–526.`,
    `Novitsky YW, Elliott HL, Orenstein SB, Rosen MJ. Transversus abdominis muscle release: a novel approach to posterior component separation during complex abdominal wall reconstruction. Am J Surg. 2012;204(5):709–716.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 68-year-old woman presents with two days of colicky abdominal pain and vomiting. She has no abdominal scars. There is a 3 cm tender, firm, irreducible lump in the right groin, lying below and lateral to the pubic tubercle, with no cough impulse. Which is the most likely diagnosis?`,
      options: [
        `Incarcerated indirect inguinal hernia`,
        `Strangulated femoral hernia`,
        `Obturator hernia`,
        `Suppurative inguinal lymphadenitis`,
        `Thrombosed saphena varix`,
      ],
      correctAnswer: 1,
      explanation: `A tender irreducible lump below and lateral to the pubic tubercle in an elderly woman with intestinal obstruction is a strangulated femoral hernia; the rigid femoral ring explains the absent cough impulse and the high strangulation risk. An inguinal hernia emerges above and medial to the tubercle. An obturator hernia is deep and rarely palpable in the groin, presenting instead with medial thigh pain. Lymphadenitis would not cause obstruction, and a saphena varix is soft and compressible with a thrill.`,
    },
    {
      id: 'q2',
      question: `A 55-year-old accountant has a small, painless, easily reducible right inguinal hernia found at a routine check. He has no comorbidity and no history of irreducibility. He asks whether he must have an operation. What is the most appropriate advice?`,
      options: [
        `Urgent repair within two weeks because of a high risk of strangulation`,
        `Wear a truss indefinitely to prevent enlargement`,
        `Ultrasound to confirm the diagnosis, then repair regardless of the result`,
        `Watchful waiting is a safe option, but most such hernias eventually become symptomatic and need repair`,
        `Bilateral laparoscopic repair to prevent a contralateral hernia`,
      ],
      correctAnswer: 3,
      explanation: `Randomised evidence (Fitzgibbons, JAMA 2006) shows that acute incarceration is rare in minimally symptomatic men, so watchful waiting is safe; however, many cross over to surgery because of pain, and most eventually have a repair, so he should be offered either option with this information. The strangulation risk is not high enough to demand urgent repair. Trusses are not treatment. Imaging is unnecessary for a clinically obvious hernia, and prophylactic contralateral repair of a normal groin is not indicated.`,
    },
    {
      id: 'q3',
      question: `During a Lichtenstein repair, a senior resident is fixing the inferior edge of the polypropylene mesh with a continuous monofilament suture, from the pubic tubercle to a point lateral to the deep ring. To which structure should this edge be sutured?`,
      options: [
        `The shelving edge of the inguinal ligament`,
        `The pectineal (Cooper's) ligament`,
        `The iliopubic tract`,
        `The conjoint tendon`,
        `The transversalis fascia at the deep ring`,
      ],
      correctAnswer: 0,
      explanation: `In the Lichtenstein repair the lower edge of the mesh is sutured to the shelving edge of the inguinal ligament, and the upper edge to the internal oblique aponeurosis, with medial overlap of the pubic tubercle. Cooper's ligament is used in the McVay repair and for mesh fixation in some posterior repairs. The iliopubic tract is a posterior landmark in laparoscopic repair and must not be fixed into laterally. The conjoint tendon lies above the mesh, and transversalis fascia is too weak to anchor it.`,
    },
    {
      id: 'q4',
      question: `A 3-month-old boy born at term has a reducible right inguinal swelling that appears when he cries. It has never been stuck, and he is otherwise well. What is the most appropriate management?`,
      options: [
        `Observe until 1 year, as the processus vaginalis will close spontaneously`,
        `Apply a truss until he is walking`,
        `Open repair with a small polypropylene mesh`,
        `Herniotomy with a modified Bassini repair of the posterior wall`,
        `Elective herniotomy at the earliest convenient date`,
      ],
      correctAnswer: 4,
      explanation: `Infant inguinal hernias do not resolve, and the risk of incarceration is highest in the first year of life, so repair should be arranged soon after diagnosis. Herniotomy (high ligation and division of the patent processus) is all that is needed, because the posterior wall is normal; mesh and posterior wall repairs are unnecessary and harmful in a growing child. Observation risks incarceration and testicular infarction, and trusses have no place in infants.`,
    },
    {
      id: 'q5',
      question: `During a totally extraperitoneal (TEP) repair, a trainee is about to place a tack into the tissues lying between the vas deferens medially and the gonadal vessels laterally. Which structure is at greatest risk?`,
      options: [
        `Femoral nerve`,
        `Lateral femoral cutaneous nerve`,
        `External iliac vessels`,
        `Inferior epigastric vessels`,
        `Obturator nerve`,
      ],
      correctAnswer: 2,
      explanation: `The area between the vas medially and the gonadal vessels laterally is the triangle of doom, which contains the external iliac artery and vein; tacks or energy dissection here can cause catastrophic bleeding. The femoral nerve, lateral femoral cutaneous nerve and femoral branch of the genitofemoral nerve lie in the triangle of pain, lateral to the gonadal vessels and below the iliopubic tract. The inferior epigastric vessels lie above, on the medial side of the deep ring, and the obturator nerve is deeper and more medial.`,
    },
    {
      id: 'q6',
      question: `An 82-year-old thin, multiparous woman has three days of vomiting and colicky abdominal pain. Abdominal radiograph shows dilated small bowel loops. There is no abdominal scar and no groin lump. She complains of pain radiating down the inner thigh to the knee, worse on extending and abducting the hip. Which investigation is most likely to establish the diagnosis?`,
      options: [
        `CT of the abdomen and pelvis`,
        `Herniography`,
        `Ultrasound of both groins`,
        `MRI of the hip`,
        `Contrast enema`,
      ],
      correctAnswer: 0,
      explanation: `Small bowel obstruction with the Howship–Romberg sign (obturator nerve compression causing medial thigh pain) in an elderly thin woman suggests an obturator hernia. CT readily shows bowel in the obturator canal between pectineus and obturator externus and confirms obstruction. Groin ultrasound may miss this deep hernia. Herniography is obsolete and contraindicated in obstruction. MRI of the hip looks at the wrong problem and delays surgery, and a contrast enema evaluates the colon, not small bowel herniation.`,
    },
    {
      id: 'q7',
      question: `At emergency operation on a 60-year-old man with a 24-hour history of a strangulated right inguinal hernia, a 20 cm segment of ileum remains black, without sheen or peristalsis, after 15 minutes in warm packs with 100% oxygen. There is no perforation, and he is haemodynamically stable. What is the most appropriate next step?`,
      options: [
        `Return the segment to the abdomen and plan a second-look laparotomy`,
        `Exteriorise the segment as a double-barrelled stoma`,
        `Return the segment and give broad-spectrum antibiotics`,
        `Resect the non-viable segment with primary anastomosis and then repair the hernia`,
        `Perform a proximal defunctioning ileostomy and leave the segment in situ`,
      ],
      correctAnswer: 3,
      explanation: `Bowel that remains black, without sheen or peristalsis after warming and oxygen, is non-viable and must be resected; in a stable patient without gross contamination, primary anastomosis is appropriate, followed by hernia repair (WSES guidance permits synthetic mesh in such clean-contaminated cases). Returning dead bowel leads to perforation and peritonitis. A second look is for genuinely doubtful bowel, not clearly gangrenous bowel. Stomas are reserved for unstable, septic patients, and defunctioning alone leaves gangrene behind.`,
    },
    {
      id: 'q8',
      question: `A consultant is teaching residents how to close a midline laparotomy after elective colectomy to minimise the risk of incisional hernia. Which technique is best supported by randomised evidence?`,
      options: [
        `Interrupted large bites of nylon placed 2 cm from the edge`,
        `Continuous small bites of slowly absorbable monofilament, about 5 mm from the edge and 5 mm apart, with suture length to wound length at least 4 to 1`,
        `Continuous mass closure with rapidly absorbable braided suture`,
        `Layered closure of peritoneum and fascia separately`,
        `Routine tension sutures through all layers`,
      ],
      correctAnswer: 1,
      explanation: `The STITCH trial showed that small bites (about 5 mm by 5 mm) with a slowly absorbable monofilament suture reduced incisional hernia at one year from 21% to 13% compared with large bites, and EHS guidelines recommend this technique with a suture length to wound length ratio of at least four to one. Rapidly absorbable sutures lose strength before the fascia heals. Separate peritoneal closure adds nothing, interrupted closure is slower without benefit, and tension sutures cause pain without preventing hernia.`,
    },
    {
      id: 'q9',
      question: `The mother of a healthy 2-year-old girl brings her because of a soft, painless umbilical swelling that bulges when she cries. The defect admits a fingertip (about 1 cm). The grandmother has been strapping a coin over it. What is the most appropriate advice?`,
      options: [
        `Repair now, before she starts school`,
        `Continue firm strapping with a coin to speed closure`,
        `Repair if it has not closed by her third birthday`,
        `Ultrasound to assess the contents before deciding`,
        `Reassure, stop the strapping, and review; repair if it persists beyond about 4–5 years or causes complications`,
      ],
      correctAnswer: 4,
      explanation: `Congenital umbilical hernias are very common in African children and most close spontaneously, especially small ones; complications are rare. Repair is reserved for persistence beyond about 4–5 years, large defects in older children, or complications. Coin strapping does not speed closure and can ulcerate the skin, so it should be stopped. Immediate repair, or repair at an arbitrary early age, exposes the child to unnecessary anaesthesia, and ultrasound adds nothing to a clinically obvious diagnosis.`,
    },
    {
      id: 'q10',
      question: `A 48-year-old woman has a recurrent midline incisional hernia after two previous repairs. CT shows a 13 cm wide defect, healthy lateral abdominal wall muscles and no infection. She has stopped smoking and her diabetes is controlled. Which operation is most likely to give a durable repair?`,
      options: [
        `Laparoscopic intraperitoneal onlay mesh bridging the defect without fascial closure`,
        `Mayo vest-over-pants suture repair`,
        `Posterior component separation with transversus abdominis release and a wide retromuscular mesh`,
        `Onlay mesh sutured to the defect edges without closing the fascia`,
        `Closure of skin and subcutaneous tissue over the defect only`,
      ],
      correctAnswer: 2,
      explanation: `A defect wider than 10 cm (W3) cannot usually be closed without tension, so a release is needed; transversus abdominis release allows medial advancement of the rectus complex, restoration of the midline and a wide sublay mesh, the position with the lowest recurrence and infection rates. Bridged repairs, whether laparoscopic or onlay, have high recurrence because the midline is not restored. Suture repair of an incisional hernia this size fails frequently, and skin closure alone does not repair the hernia.`,
    },
    {
      id: 'q11',
      question: `A 42-year-old woman has a reducible right groin hernia. The hospital has surgeons experienced in both open and laparoscopic groin hernia repair. Which approach do international guidelines recommend for her?`,
      options: [
        `Lichtenstein repair under local anaesthesia`,
        `Laparoendoscopic (TEP or TAPP) mesh repair`,
        `Bassini tissue repair`,
        `Watchful waiting with review in six months`,
        `Shouldice tissue repair`,
      ],
      correctAnswer: 1,
      explanation: `HerniaSurge recommends laparoendoscopic repair for women with groin hernias where expertise is available, because a posterior approach exposes the whole myopectineal orifice and identifies and treats occult femoral hernias, which are frequently missed at anterior repair and present as "recurrences". Lichtenstein is acceptable where laparoscopy is unavailable, provided the femoral canal is checked. Tissue repairs have higher recurrence. Watchful waiting is not advised in women because of the risk of an undiagnosed femoral hernia.`,
    },
    {
      id: 'q12',
      question: `A 58-year-old man presents with a recurrent right inguinal hernia two years after an open Lichtenstein repair elsewhere. He is fit for general anaesthesia, and the unit performs laparoscopic repair routinely. What is the most appropriate operation?`,
      options: [
        `Laparoendoscopic (posterior) mesh repair`,
        `Redo Lichtenstein repair through the previous incision`,
        `Modified Bassini repair through the previous incision`,
        `Shouldice repair`,
        `Watchful waiting, as reoperation carries a high risk of testicular injury`,
      ],
      correctAnswer: 0,
      explanation: `For recurrence after an anterior repair, guidelines recommend a posterior approach, operating through virgin tissue planes. This avoids dissection through scar and mesh in the canal, reduces the risk of injury to the cord, testis and nerves, and allows a large mesh to cover the whole orifice. A redo anterior repair is harder and carries more chronic pain and testicular complications. Tissue repairs have high recurrence, and a symptomatic recurrence in a fit man should be repaired.`,
    },
    {
      id: 'q13',
      question: `Eight months after an open Lichtenstein repair, a 35-year-old man has burning pain in the groin radiating to the scrotum and upper medial thigh, with hyperaesthesia and a positive Tinel sign over the medial incision. Ultrasound shows no recurrence. Neuropathic analgesics, physiotherapy and two ultrasound-guided nerve blocks have given only temporary relief. What is the most appropriate next step?`,
      options: [
        `Reassurance that the pain will settle by two years`,
        `Removal of the mesh alone, leaving the nerves undisturbed`,
        `Long-term opioid therapy`,
        `Laparoscopic re-repair with a second mesh`,
        `Triple neurectomy of the ilioinguinal, iliohypogastric and genital nerves, with removal of mesh if implicated`,
      ],
      correctAnswer: 4,
      explanation: `This is neuropathic chronic postoperative inguinal pain that has persisted beyond six months despite medical therapy and nerve blocks, with transient relief from blocks supporting a nerve cause. Surgical triple neurectomy, with mesh removal when implicated, is the recognised next step. Reassurance alone ignores a disabling condition. Mesh removal without neurectomy leaves the injured nerve. Long-term opioids are inappropriate for neuropathic pain, and another mesh without a recurrence adds a further foreign body.`,
    },
    {
      id: 'q14',
      question: `A 72-year-old woman has a three-day history of a tender lump in the left groin below the inguinal ligament. She is passing flatus and stool normally and has not vomited. On the fourth day she develops generalised peritonitis. At laparotomy, a small perforation is found on the antimesenteric border of the ileum, with the bowel lumen otherwise patent. Which type of hernia explains this course?`,
      options: [
        `Littre hernia`,
        `Maydl hernia`,
        `Sliding hernia`,
        `Richter hernia`,
        `Amyand hernia`,
      ],
      correctAnswer: 3,
      explanation: `In a Richter hernia only part of the circumference of the bowel wall (the antimesenteric border) is trapped, so the lumen stays patent and there is no obstruction, yet the trapped knuckle can strangulate and perforate; it is classically associated with femoral hernias. A Littre hernia contains a Meckel's diverticulum, a Maydl hernia contains two loops with the intervening loop strangulating inside the abdomen, a sliding hernia has a viscus forming the sac wall, and an Amyand hernia contains the appendix.`,
    },
    {
      id: 'q15',
      question: `During open repair of a large, long-standing left inguinoscrotal hernia in a 65-year-old man, the surgeon finds that the posterolateral wall of the sac is formed by the sigmoid colon and its mesentery. What is the correct way to deal with this sac?`,
      options: [
        `Open the sac fully and excise it, including the attached colonic wall`,
        `Transfix and ligate the sac at its neck in the usual way`,
        `Open the sac only on its anterior surface away from the colon, then reduce the sac with the colon en bloc without separating them`,
        `Convert to laparotomy and resect the sigmoid colon`,
        `Abandon the repair as a sliding hernia cannot be repaired safely`,
      ],
      correctAnswer: 2,
      explanation: `In a sliding hernia the viscus forms part of the sac wall, so attempting to excise or transfix the sac risks injuring the colon or its blood supply. The sac is opened anteriorly, away from the viscus, if needed, and the sac and colon are reduced together into the preperitoneal space before the posterior wall is repaired. Ligation at the neck can catch the colon or mesentery. Resection is unnecessary for viable colon, and sliding hernias are repairable with care.`,
    },
    {
      id: 'q16',
      question: `A 50-year-old man has had a painful irreducible right inguinal hernia for 18 hours. He has vomited several times. Temperature is 38.4 °C, pulse 118/min, and the skin over the lump is red and oedematous; the lump is very tender. White cell count is 17 × 10⁹/L. What is the most appropriate management?`,
      options: [
        `Attempt taxis under intravenous sedation, then observe`,
        `Head-down positioning with ice packs and repeated attempts at reduction`,
        `CT of the abdomen and pelvis before deciding on surgery`,
        `Admit for intravenous fluids and antibiotics, with surgery if not improved in 24 hours`,
        `Resuscitate, give antibiotics and proceed to urgent operation`,
      ],
      correctAnswer: 4,
      explanation: `Tenderness, skin erythema and oedema, fever, tachycardia and leucocytosis indicate strangulation, and the contents may already be gangrenous. He needs resuscitation, antibiotics and urgent surgery. Taxis is contraindicated when strangulation is suspected because it may reduce dead bowel or cause reduction en masse. CT delays treatment without changing management in a clinically obvious strangulated groin hernia, and a period of observation allows gangrene to progress to perforation.`,
    },
    {
      id: 'q17',
      question: `A 63-year-old man with an incarcerated right inguinal hernia of 12 hours' duration undergoes forceful manual reduction in the emergency room. The lump disappears, but over the next 6 hours his colicky pain and vomiting worsen and the right iliac fossa becomes tender. Which is the most likely explanation?`,
      options: [
        `Reduction en masse`,
        `Postreduction paralytic ileus`,
        `Haematoma of the inguinal canal`,
        `Immediate recurrence of the hernia`,
        `Rupture of the inferior epigastric artery`,
      ],
      correctAnswer: 0,
      explanation: `Reduction en masse occurs when the sac with its trapped contents is pushed back behind the abdominal wall; the lump disappears but the bowel remains obstructed or strangulated within the constricting neck, so symptoms persist or worsen. Urgent exploration is required. Paralytic ileus does not produce localised tenderness and worsening colic. A haematoma or recurrence would produce a palpable lump, and inferior epigastric bleeding causes a rectus sheath haematoma with signs of blood loss rather than obstruction.`,
    },
    {
      id: 'q18',
      question: `A 70-year-old woman has a strangulated right femoral hernia with features of small bowel obstruction, and bowel resection is likely. Which open approach gives the best access to the neck of the sac and the peritoneal cavity while still allowing the femoral defect to be repaired?`,
      options: [
        `Low infrainguinal (Lockwood) approach`,
        `Lichtenstein approach through the inguinal canal without opening the posterior wall`,
        `High extraperitoneal (McEvedy) approach`,
        `High transinguinal (Lotheissen) approach`,
        `Laparoscopic totally extraperitoneal approach`,
      ],
      correctAnswer: 2,
      explanation: `The McEvedy approach, through an incision over the lateral rectus sheath into the preperitoneal space, exposes the neck of the femoral sac from above and allows the peritoneum to be opened for inspection and resection of bowel, followed by repair of the femoral ring. The low approach suits elective repair but makes bowel resection very difficult. The Lotheissen approach breaches the posterior inguinal wall and gives limited peritoneal access. A Lichtenstein dissection does not reach the femoral canal, and TEP avoids the peritoneum by design.`,
    },
    {
      id: 'q19',
      question: `A 60-year-old farmer undergoes elective repair of a giant left inguinoscrotal hernia that reaches mid-thigh. Two days later the left testis is swollen, firm and tender, with a low-grade fever. Which intraoperative measure would most likely have prevented this?`,
      options: [
        `Complete excision of the distal sac from the scrotum`,
        `Dividing the sac in the canal and leaving the distal sac open in situ`,
        `Ligation of the cremasteric artery to reduce bleeding`,
        `Making the new deep ring as tight as possible around the cord`,
        `Routine placement of a scrotal drain`,
      ],
      correctAnswer: 1,
      explanation: `This is ischaemic orchitis, caused by thrombosis of the pampiniform venous plexus after extensive dissection of the cord and distal sac; it may progress to testicular atrophy. Dividing a large sac in the canal and leaving the distal portion open in situ avoids dissection in the scrotum and is the main preventive measure. Complete excision of the distal sac is the usual cause. A tight deep ring compresses the cord veins, and drains do not prevent venous thrombosis.`,
    },
    {
      id: 'q20',
      question: `A 54-year-old man with alcohol-related cirrhosis (Child–Pugh B) and tense ascites has a large umbilical hernia. The overlying skin is thin, shiny and has a small area of ulceration with a slight serous ooze. What is the most appropriate management?`,
      options: [
        `Observe indefinitely, as hernia repair in cirrhosis is too dangerous`,
        `Immediate elective mesh repair without addressing the ascites`,
        `Single large-volume paracentesis and discharge with an abdominal binder`,
        `Control the ascites promptly (paracentesis, diuretics, TIPS where appropriate) and arrange early repair because of the risk of rupture`,
        `Apply a compression dressing and review in six months`,
      ],
      correctAnswer: 3,
      explanation: `Thin, ulcerated, leaking skin over an umbilical hernia in a cirrhotic patient warns of impending rupture (Flood syndrome), which carries a high mortality from peritonitis and liver decompensation. The ascites must be controlled and the hernia repaired early, in a planned rather than emergency setting. Indefinite observation leads to rupture and emergency surgery with worse outcomes. Repair without ascites control fails and leaks. Paracentesis alone, binders or compression do not remove the risk.`,
    },
    {
      id: 'q21',
      question: `At open repair, a 45-year-old man is found to have an indirect inguinal hernia that has stretched the deep ring widely and destroyed much of the posterior wall of the canal, displacing the inferior epigastric vessels medially. How is this hernia classified in the Nyhus system?`,
      options: [
        `Type IIIB`,
        `Type II`,
        `Type IIIA`,
        `Type IIIC`,
        `Type IVB`,
      ],
      correctAnswer: 0,
      explanation: `Nyhus type IIIB is an indirect hernia that has enlarged the deep ring and encroached on the posterior wall, and it includes large inguinoscrotal, sliding and pantaloon hernias. Type II is an indirect hernia with a dilated ring but an intact posterior wall. Type IIIA is a direct hernia, IIIC a femoral hernia, and type IV a recurrent hernia, with IVB being a recurrent indirect hernia. This man has a primary hernia, so type IV does not apply.`,
    },
    {
      id: 'q22',
      question: `A 46-year-old man undergoes emergency laparotomy for a large incisional hernia with strangulated small bowel that has perforated, with faecal-type contamination throughout the sac. After resection and anastomosis, the fascial defect is 6 cm wide. Which approach to the abdominal wall is most appropriate?`,
      options: [
        `Heavyweight polypropylene mesh in the intraperitoneal position`,
        `Expanded PTFE mesh bridging the defect`,
        `Composite polyester mesh as an intraperitoneal onlay`,
        `Lightweight polypropylene onlay mesh over a closed fascia`,
        `Avoid permanent synthetic mesh; close the fascia if possible (or use biological or absorbable mesh) and plan definitive repair later`,
      ],
      correctAnswer: 4,
      explanation: `With perforation and gross contamination (a contaminated or dirty field, CDC wound class III–IV), permanent synthetic mesh carries a high risk of chronic infection requiring removal, and WSES guidance advises against it. Fascial closure where possible, or a biological or absorbable mesh, with planned definitive repair once the patient has recovered, is safer. Expanded PTFE and multifilament polyester composites are especially prone to infection and rarely salvageable. A synthetic onlay in a contaminated wound invites mesh infection.`,
    },
    {
      id: 'q23',
      question: `A medical officer at a rural general hospital wishes to start an elective inguinal hernia service for adults. Commercial mesh is unaffordable for most patients, but a validated method of sterilising mosquito-net mesh is available. Which plan is best supported by evidence?`,
      options: [
        `Defer all repairs until commercial mesh can be supplied`,
        `Perform nylon darn repairs for all patients`,
        `Perform modified Bassini repairs for all patients`,
        `Lichtenstein repair under local anaesthesia using sterilised low-cost mosquito-net mesh`,
        `Refer all patients to the nearest teaching hospital`,
      ],
      correctAnswer: 3,
      explanation: `A randomised trial in Uganda (Löfgren, NEJM 2016) found that Lichtenstein repair with sterilised low-cost mosquito-net mesh gave recurrence and complication rates comparable to commercial mesh, making tension-free repair affordable. Local anaesthesia suits day-case surgery with limited anaesthetic support. Deferral or referral leaves patients at risk of emergency presentation. Darn repair is not recommended by current guidelines, and a modified Bassini repair has higher recurrence than mesh repair.`,
    },
    {
      id: 'q24',
      question: `A 70 kg man is to have a Lichtenstein repair under local anaesthesia using 1% lidocaine with adrenaline (1 in 200,000). Using the commonly quoted maximum dose for lidocaine with adrenaline, what is the approximate maximum volume of this solution that may be given?`,
      options: [
        `30 mL`,
        `49 mL`,
        `70 mL`,
        `100 mL`,
        `21 mL`,
      ],
      correctAnswer: 1,
      explanation: `The commonly quoted maximum for lidocaine with adrenaline is 7 mg/kg, about 490 mg for a 70 kg man; 1% lidocaine contains 10 mg/mL, giving about 49 mL. Guidelines differ slightly and the dose should be reduced in the frail. 21 mL corresponds to the 3 mg/kg limit for plain lidocaine, and 30 mL (300 mg) is the ceiling for plain lidocaine in United States labelling. Volumes of 70 or 100 mL exceed the maximum and risk systemic toxicity, for which lipid emulsion must be available.`,
    },
    {
      id: 'q25',
      question: `A 60-year-old woman has intermittent sharp pain at a point lateral to the right rectus muscle, below the level of the umbilicus, worse on straining. Examination shows localised tenderness at the lateral edge of the rectus but no palpable lump. What is the most appropriate next investigation?`,
      options: [
        `Plain abdominal radiograph`,
        `Herniography`,
        `Dynamic ultrasound of the abdominal wall during Valsalva, with CT if inconclusive`,
        `Colonoscopy`,
        `MRI of the lumbar spine`,
      ],
      correctAnswer: 2,
      explanation: `Localised pain at the lateral border of the rectus below the umbilicus suggests a Spigelian hernia, which is interparietal (beneath the external oblique) and often impalpable. Dynamic ultrasound during Valsalva is the first-line investigation, and CT is used if it is inconclusive. A plain radiograph cannot show an abdominal wall defect. Herniography is obsolete. Colonoscopy and spinal MRI might be considered for other causes, but they do not address the most likely diagnosis.`,
    },
  ],
};

export default article;
