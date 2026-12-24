import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `External Hernias: Groin, Umbilical, Incisional and Rarer Hernias`,

  overview: `An external hernia is the protrusion of a viscus, or part of a viscus, through a defect in the wall of the cavity that normally contains it, so that it comes to lie beneath the skin or in an adjacent anatomical compartment. Groin hernias (inguinal and femoral), umbilical and paraumbilical hernias, epigastric hernias and incisional hernias make up the great majority, and repair of a groin hernia is one of the commonest operations performed by general surgeons anywhere in the world. In Nigeria and across sub-Saharan Africa the burden is heavier still, because many hernias are never repaired: patients present late with large, long-standing inguinoscrotal hernias, and an obstructed or strangulated external hernia remains a leading cause of adult intestinal obstruction in West African hospital practice.

Three ideas organise this lecture. The first is that **a hernia is an anatomical problem that becomes a surgical emergency**. Almost every death from hernia follows strangulation, and strangulation is prevented by timely elective repair and by recognising the patient who is drifting from "irreducible" to "obstructed" to "strangulated". The second is that **the groin is understood through its anatomy**. Whether a hernia is indirect, direct or femoral, why a femoral hernia strangulates and a direct hernia rarely does, which nerves are injured at operation and where a mesh must lie all follow from the anatomy of the inguinal canal and the myopectineal orifice. The third is that **a durable repair is a tension-free repair**. Sutured repairs that drag tissues together under tension recur; the modern standard for adults is reinforcement of the weak area with mesh, placed by an open or a laparoscopic route, and a low-cost sterilised mesh has been shown to perform as well as commercial mesh in a resource-limited setting.

The lecture begins with terminology and the general behaviour of all hernias, then covers epidemiology, the applied anatomy of the groin, inguinal hernia in detail (classification, diagnosis, investigation and repair), femoral hernia, umbilical, paraumbilical and epigastric hernias, incisional hernia and its prevention, the rarer hernias, the emergency management of the complicated hernia, the complications and outcome of repair, special patient groups and practice in resource-limited settings. Paediatric inguinal hernia, hydrocele and the undescended testis are discussed here as they relate to the adult surgeon and the house officer, but are covered in more depth in the paediatric surgery articles. Internal hernias and hiatus hernia are not external hernias and are dealt with elsewhere.`,

  learningObjectives: [
    `Define a hernia and its parts, and distinguish reducible, irreducible, obstructed, incarcerated and strangulated hernias, including the eponymous variants (Richter, Littre, Maydl, Amyand, de Garengeot and sliding hernias)`,
    `Describe the applied anatomy of the inguinal canal, Hesselbach triangle, femoral canal and myopectineal orifice, and use it to explain the types of groin hernia, their behaviour and the hazards of repair`,
    `Take a focused history and perform a structured examination of the groin and scrotum, distinguish inguinal from femoral hernia and from the other causes of a groin lump, and select appropriate investigations when the diagnosis is uncertain`,
    `Compare the principles, indications and outcomes of tissue repairs (Bassini, Shouldice), open mesh repair (Lichtenstein) and laparoscopic repair (TEP, TAPP), and apply current international guideline recommendations including watchful waiting`,
    `Plan the emergency management of an obstructed or strangulated hernia, from resuscitation and decision to operate to assessment of bowel viability and choice of repair in a contaminated field`,
    `Classify and manage umbilical, paraumbilical, epigastric and incisional hernias, and describe the evidence-based measures that prevent incisional hernia after laparotomy`,
    `Recognise the rarer hernias (Spigelian, lumbar, obturator, perineal and parastomal) and the clinical clues that lead to their diagnosis`,
    `Recognise and manage the complications of hernia repair, especially recurrence, chronic postoperative inguinal pain and ischaemic orchitis, and adapt management for children, the elderly, pregnant women, patients with ascites and practice in resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions and General Principles`,
      content: `A hernia has three parts: the **sac**, the **contents** and the **coverings**. The sac is a diverticulum of parietal peritoneum with a mouth, a neck, a body and a fundus. The neck is the narrowest part, where the sac passes through the defect in the abdominal wall, and it is at the neck that constriction, and therefore strangulation, occurs. The contents can be almost any intra-abdominal structure: omentum (an omentocele), small intestine (an enterocele), large intestine, appendix, ovary, Meckel diverticulum, bladder or fluid. The coverings are the layers of the abdominal wall through which the sac has pushed, and in an inguinal hernia they are the layers that the testis carried with it during descent.

Hernias are described by their **site** (inguinal, femoral, umbilical and so on), their **aetiology** (congenital or acquired, primary or incisional), their **contents** and above all their **clinical state**, because the clinical state determines urgency.`,
      subsections: [
        {
          title: `Clinical States of a Hernia`,
          content: `| State | Definition | Key features | Urgency |
|---|---|---|---|
| Reducible | Contents return to the abdomen spontaneously on lying down or with gentle pressure | Cough impulse present, no tenderness | Elective repair |
| Irreducible (incarcerated) | Contents cannot be returned, usually because of adhesions within the sac or a narrow neck | No tenderness, no obstruction, may be long-standing | Early repair, high risk of complications |
| Obstructed | Irreducible hernia containing intestine whose lumen is occluded, blood supply intact | Colicky pain, vomiting, distension, absolute constipation, tense non-tender or mildly tender lump | Urgent surgery after resuscitation |
| Strangulated | Blood supply of the contents is compromised | Constant severe pain, tense, tender, warm lump, overlying erythema, no cough impulse, fever, tachycardia, signs of sepsis | Emergency surgery |
| Inflamed | Inflammation of the contents (for example appendicitis in the sac) or of the sac | Tender lump, may mimic strangulation | Urgent surgery |

The term "incarcerated" is used inconsistently: some surgeons use it for any irreducible hernia, others for an irreducible hernia whose contents are obstructed. In a case presentation it is clearer to state whether the hernia is reducible, whether there are features of intestinal obstruction and whether there are features of ischaemia.`,
        },
        {
          title: `Pathophysiology of Strangulation`,
          content: `Strangulation begins when the contents swell within a tight neck. Venous return is obstructed first because veins are thin-walled and low-pressure; the contents become congested and oedematous, fluid and blood exude into the sac and the bowel wall, and the swelling tightens the constriction further. Arterial inflow then fails and the bowel becomes ischaemic, then gangrenous. The mucosa dies first, so bacteria and endotoxin translocate before the serosa looks black. Perforation follows, into the sac (causing a local abscess or a faecal fistula through the skin) or, after reduction, into the peritoneal cavity.

Strangulated omentum alone causes pain and a tender lump but no intestinal obstruction, and is less dangerous, although gangrenous omentum must still be excised. Strangulated intestine is a surgical emergency in which delay increases the chance of resection and death. The interval from obstruction to gangrene is variable and cannot be predicted clinically, which is why a tender irreducible hernia is operated on without waiting for the classic signs.`,
        },
        {
          title: `Eponymous and Special Hernias`,
          content: `| Name | Description | Clinical significance |
|---|---|---|
| Richter hernia | Only part of the circumference of the bowel wall (usually the antimesenteric border) is trapped | Strangulation and gangrene can occur without intestinal obstruction; common in femoral and small port-site hernias |
| Littre hernia | The sac contains a Meckel diverticulum | Behaves like a Richter hernia; the diverticulum may become inflamed or gangrenous |
| Maydl hernia (hernia-en-W) | Two loops of bowel in the sac with the intervening loop inside the abdomen | The intra-abdominal loop may be the one that strangulates; always draw out and inspect the middle loop |
| Sliding hernia (hernia en glissade) | A retroperitoneal viscus (sigmoid or caecum, or bladder) forms part of the wall of the sac | Risk of injury to the viscus when the sac is opened or ligated |
| Amyand hernia | The appendix lies within an inguinal hernia sac | May be normal or inflamed; appendicectomy and choice of repair depend on contamination |
| De Garengeot hernia | The appendix lies within a femoral hernia sac | Rare; often presents as a tender femoral lump |
| Pantaloon hernia | Coexisting direct and indirect sacs straddling the inferior epigastric vessels | Both sacs must be found and dealt with or the hernia recurs |
| Reduction en masse | The sac and its contents are pushed back through the abdominal wall with the constricting neck still intact | Obstruction persists after an apparently successful reduction |

Reduction en masse is a classic trap. The lump disappears after forceful taxis, the patient's pain may ease briefly, but vomiting and distension continue because the bowel is still strangled by the neck of the sac, now lying in the preperitoneal space. Any patient who remains obstructed after reduction of a hernia needs urgent operation.`,
        },
      ],
    },
    {
      title: `Epidemiology and Aetiology`,
      content: `Abdominal wall hernias are common at all ages. Inguinal hernias account for roughly three quarters of all abdominal wall hernias, and indirect inguinal hernia is the commonest type in men, women and children. The lifetime risk of undergoing inguinal hernia repair has been estimated from English hospital data at about 27% for men and about 3% for women, and the incidence rises with age. Inguinal hernia is between about eight and ten times commoner in males than in females. Femoral hernia is much less common, accounts for only a few per cent of groin hernias, and is commoner in women than in men; even in women, however, inguinal hernia is commoner than femoral hernia. Umbilical hernia is common in infants of African descent and closes spontaneously in most. Incisional hernia follows a substantial minority of midline laparotomies; reported rates depend heavily on the length and method of follow-up and on whether imaging is used to detect it.

In sub-Saharan Africa the prevalence of groin hernia appears to be high and the proportion repaired low. Community-based work in Ghana has been used to estimate a very large backlog of unrepaired inguinal hernias, and similar patterns are seen in Nigerian surgical practice: many adult men present with large inguinoscrotal hernias of many years' duration, often reaching the knee, and a substantial share of hernia operations in Nigerian teaching hospitals are performed as emergencies for obstruction or strangulation. Reliable population incidence figures for Nigeria are not available, and figures quoted without a source should be treated with caution.`,
      subsections: [
        {
          title: `Why Hernias Form`,
          content: `A hernia forms where a **weak area** of the abdominal wall is exposed to **raised intra-abdominal pressure**, and the balance between the two determines when it appears.

**Weak areas** are of three kinds:
- **Congenital openings that failed to close**: a patent processus vaginalis (indirect inguinal hernia, the basis of almost all paediatric hernias), a patent umbilical ring (infantile umbilical hernia).
- **Natural points of weakness**: the posterior wall of the inguinal canal, the femoral canal, the linea alba, the Spigelian fascia, the lumbar triangles and the obturator canal.
- **Acquired weakness**: surgical incisions, stomas, denervation of the abdominal wall muscles, and age-related or collagen-related weakening of fascia.

**Raised intra-abdominal pressure** comes from chronic cough (chronic obstructive pulmonary disease, tuberculosis), straining at stool (chronic constipation) or at micturition (benign prostatic hyperplasia, urethral stricture), heavy lifting, obesity, pregnancy, ascites and peritoneal dialysis.

Connective tissue biology matters as well. Smoking, altered collagen type I to type III ratios and inherited connective tissue disorders (for example Ehlers–Danlos and Marfan syndromes) are associated with direct and recurrent hernias. A family history increases risk. These factors explain why some patients develop bilateral and recurrent hernias despite technically sound repairs.`,
        },
        {
          title: `The Precipitating Cause Must Be Sought`,
          content: `A new hernia in an older man is sometimes the first sign of a disease that raises intra-abdominal pressure. Before repair, ask about and examine for:
- Prostatism: hesitancy, poor stream, nocturia; examine the prostate by digital rectal examination
- Urethral stricture, which is common in Nigerian men after untreated urethritis or catheter trauma
- Chronic cough: chronic obstructive pulmonary disease, pulmonary tuberculosis, bronchial carcinoma
- Change in bowel habit or rectal bleeding: colorectal carcinoma causing straining or partial obstruction
- Ascites from cirrhosis, heart failure or peritoneal malignancy

Treating the cause before or alongside the repair reduces recurrence; repairing a hernia in a man in acute urinary retention or with an untreated large prostate invites both postoperative retention and recurrence.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Groin`,
      content: `The groin cannot be operated on safely, and its hernias cannot be classified, without a clear three-dimensional picture of the inguinal canal, the femoral canal and the posterior (preperitoneal) view used in laparoscopic surgery.`,
      subsections: [
        {
          title: `The Inguinal Canal`,
          content: `The inguinal canal is an oblique passage about 4 cm long in the adult, running downwards, forwards and medially from the deep inguinal ring to the superficial inguinal ring, parallel to and just above the medial half of the inguinal ligament. It transmits the spermatic cord in the male and the round ligament of the uterus in the female, together with the ilioinguinal nerve.

| Boundary | Structure |
|---|---|
| Anterior wall | External oblique aponeurosis throughout, reinforced laterally by the internal oblique |
| Posterior wall | Transversalis fascia throughout, reinforced medially by the conjoint tendon (fused aponeuroses of internal oblique and transversus abdominis) |
| Roof | Arching fibres of internal oblique and transversus abdominis |
| Floor | Inguinal ligament, with the lacunar ligament medially |

The **deep inguinal ring** is an opening in the transversalis fascia, lying about 1–2 cm above the midpoint of the inguinal ligament (halfway between the anterior superior iliac spine and the pubic tubercle). This is not the mid-inguinal point (halfway between the anterior superior iliac spine and the pubic symphysis), which is the surface marking of the femoral artery. The deep ring lies immediately lateral to the inferior epigastric vessels. The **superficial inguinal ring** is a triangular split in the external oblique aponeurosis, above and medial to the pubic tubercle.

The obliquity of the canal and the arrangement of its walls form a "shutter mechanism": when the abdominal muscles contract, the arching fibres of internal oblique and transversus descend towards the inguinal ligament and compress the canal, and the deep ring is pulled upwards and laterally. Weakness or denervation of these muscles (for example after injury to the ilioinguinal or iliohypogastric nerves at appendicectomy) predisposes to direct hernia.`,
        },
        {
          title: `Contents and Coverings of the Spermatic Cord`,
          content: `The spermatic cord contains the **vas deferens**, three arteries (testicular artery, cremasteric artery and the artery to the vas), the **pampiniform plexus** of veins, lymphatics, the **genital branch of the genitofemoral nerve**, sympathetic fibres and the remnant of the processus vaginalis. The ilioinguinal nerve runs in the canal on the surface of the cord, not within its coverings.

The three coverings of the cord, acquired from the layers of the abdominal wall as the testis descended, are the **internal spermatic fascia** (from transversalis fascia), the **cremasteric fascia and muscle** (from internal oblique) and the **external spermatic fascia** (from external oblique). An indirect inguinal hernia sac, which follows the path of the processus vaginalis, lies within all three coverings, on the anterior (usually anteromedial) aspect of the vas and vessels.

Three nerves are at risk during open groin surgery and are the main causes of chronic postoperative pain:
- **Ilioinguinal nerve** (L1): lies on the cord beneath the external oblique aponeurosis; supplies the skin of the upper medial thigh, root of the penis and anterior scrotum or labium majus
- **Iliohypogastric nerve** (T12 and L1): runs between internal and external oblique above the canal; supplies the suprapubic skin
- **Genital branch of the genitofemoral nerve** (L1 and L2): runs within the cord with the cremasteric vessels; supplies the cremaster and the scrotal skin`,
        },
        {
          title: `Hesselbach Triangle and the Direct Space`,
          content: `Hesselbach (inguinal) triangle is the area of the posterior wall through which a direct inguinal hernia emerges. Its boundaries are:
- Medially, the lateral border of the rectus sheath (rectus abdominis)
- Laterally, the inferior epigastric vessels
- Inferiorly, the inguinal ligament

The floor of the triangle is transversalis fascia, reinforced to a variable extent by the conjoint tendon. A direct hernia bulges forward through this floor, medial to the inferior epigastric vessels, and therefore does not pass through the deep ring and does not usually enter the scrotum. Because the defect is usually broad, the neck is wide and strangulation is uncommon.`,
        },
        {
          title: `The Femoral Canal`,
          content: `The femoral sheath is a funnel-shaped downward prolongation of the transversalis fascia (anteriorly) and iliac fascia (posteriorly) that encloses the femoral artery, femoral vein and femoral canal, from lateral to medial. The **femoral canal** is the medial compartment, about 1–2 cm long, containing fat, lymphatics and the lymph node of Cloquet. Its upper opening is the **femoral ring**.

| Boundary of the femoral ring | Structure |
|---|---|
| Anterior | Inguinal ligament |
| Posterior | Pectineal ligament (Cooper ligament) on the superior pubic ramus |
| Medial | Lacunar ligament (Gimbernat ligament) |
| Lateral | Femoral vein |

Three of these four boundaries are rigid ligaments and bone, which is why a femoral hernia has a narrow, unyielding neck and the highest strangulation risk of the common hernias. The sac emerges through the saphenous opening and then turns upwards over the inguinal ligament, so a femoral hernia may appear to lie in the groin crease. An abnormal obturator artery (present in a minority of people) may run along the free edge of the lacunar ligament, and division of that ligament to release a strangulated femoral hernia can cause brisk haemorrhage.`,
        },
        {
          title: `The Posterior View and the Myopectineal Orifice`,
          content: `Fruchaud described the **myopectineal orifice** as a single weak area in the lower abdominal wall, bounded above by the arching fibres of internal oblique and transversus abdominis, medially by the rectus abdominis, laterally by the iliopsoas and below by the pecten pubis. It is closed only by transversalis fascia and is divided by the inguinal ligament into an upper part (containing the sites of direct and indirect inguinal hernias) and a lower part (the femoral canal). This concept underlies preperitoneal and laparoscopic repair: a single large mesh laid behind the abdominal wall covers the whole orifice and therefore all three hernia sites.

Seen from inside, two danger areas are important in laparoscopic repair:
- The **triangle of doom**, bounded by the vas deferens medially and the testicular vessels laterally, with its apex at the deep ring; it overlies the external iliac artery and vein, and tacks or staples must never be placed here
- The **triangle of pain**, lateral to the testicular vessels and below the iliopubic tract; it contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and the femoral nerve, and fixation here causes chronic neuralgia

The corona mortis is a vascular connection between the obturator and the inferior epigastric or external iliac vessels running over the superior pubic ramus; it can bleed heavily if injured during dissection of Cooper ligament.`,
        },
      ],
    },
    {
      title: `Inguinal Hernia: Types, Clinical Features and Diagnosis`,
      content: `Inguinal hernias are divided into **indirect**, which leave the abdomen through the deep ring lateral to the inferior epigastric vessels and pass along the canal, and **direct**, which push through the posterior wall medial to those vessels. The distinction is anatomical and is confirmed at operation; clinically it is only moderately reliable, even in experienced hands, and it does not usually change the choice of repair in adults.`,
      subsections: [
        {
          title: `Indirect and Direct Hernias Compared`,
          content: `| Feature | Indirect inguinal hernia | Direct inguinal hernia |
|---|---|---|
| Relation to inferior epigastric vessels | Lateral | Medial |
| Route | Deep ring, along the canal, may exit the superficial ring into the scrotum | Through the posterior wall (Hesselbach triangle) |
| Origin | Congenital (patent processus vaginalis) or acquired | Acquired weakness of the posterior wall |
| Age | Any age; the only type in children | Middle-aged and elderly men |
| Sex | Both sexes | Rare in women |
| Shape | Elliptical, follows the line of the canal | Globular, symmetrical bulge |
| Descent into the scrotum | Common | Uncommon |
| Neck | Narrow | Usually wide |
| Risk of strangulation | Moderate | Low |
| Control by pressure over deep ring | Controlled | Not controlled |
| Bilateral | Less often | Often |

A **sliding hernia** is almost always indirect and occurs in older men with large, long-standing hernias. On the left the sigmoid colon, and on the right the caecum, forms the posterior wall of the sac. A **pantaloon** hernia has both components. A hernia confined to the canal is a **bubonocele** if it is just bulging through the deep ring, a **funicular** hernia if the processus is closed just above the testis, and a **complete** (inguinoscrotal) hernia if it reaches the scrotum and the testis lies within the sac (the vaginal type).`,
        },
        {
          title: `Classification Systems`,
          content: `Several classifications exist; the two most quoted are those of Nyhus and of the European Hernia Society (EHS).

| Nyhus type | Description |
|---|---|
| I | Indirect hernia with a normal deep ring (typical paediatric hernia) |
| II | Indirect hernia with a dilated deep ring but an intact posterior wall |
| IIIa | Direct hernia |
| IIIb | Indirect hernia large enough to encroach on the posterior wall (includes sliding and pantaloon hernias) |
| IIIc | Femoral hernia |
| IV | Recurrent hernia (A direct, B indirect, C femoral, D combined) |

The **EHS groin hernia classification**, endorsed by the HerniaSurge international guidelines, records whether the hernia is primary (P) or recurrent (R), its location as lateral (L, indirect), medial (M, direct) or femoral (F), and the size of the defect in index finger-tip widths (about 1.5 cm each): 1 for one finger or less (up to about 1.5 cm), 2 for one to two fingers (up to about 3 cm), 3 for more than two fingers; X means not examined. A large direct hernia is therefore recorded as PM3, and the value of the system is in standardising operation notes and comparing outcomes.`,
        },
        {
          title: `History`,
          content: `The typical patient reports a lump in the groin that appears on standing, coughing or straining and disappears on lying down. There may be a dragging ache, worse at the end of the day. Pain out of proportion to a small hernia, or groin pain without a lump, should prompt consideration of other diagnoses (adductor or other musculoskeletal pain, hip disease, nerve entrapment) and, in athletes, inguinal disruption.

The history should establish:
- Duration, and whether the lump has always been reducible
- Episodes of pain, irreducibility or vomiting, which indicate a higher risk of future emergency presentation
- Precipitating factors: chronic cough, constipation, urinary symptoms, heavy manual work
- Previous groin surgery on either side, and its nature
- Fitness for surgery: cardiorespiratory disease, diabetes, anticoagulants and antiplatelet drugs, smoking, body mass index
- Occupation and the patient's own priorities, since these influence the timing of repair and return to work`,
        },
        {
          title: `Examination of the Groin`,
          content: `Examine the patient **standing first**, then lying, and always examine **both groins, both testes and the abdomen**.

1. Inspect the standing patient from in front. Note a lump, its position relative to the pubic tubercle and the inguinal ligament, whether it extends into the scrotum, and any scars.
2. Ask the patient to cough and watch for an expansile impulse.
3. Palpate the lump. Establish whether you can get above it (if you can, it is a scrotal swelling, not a hernia), whether it is tender, its consistency and whether it has a cough impulse.
4. Identify the pubic tubercle. An inguinal hernia emerges above and medial to it; a femoral hernia lies below and lateral to it. In the obese the tubercle can be found by following the adductor longus tendon upwards.
5. Ask the patient to reduce the hernia, or reduce it gently yourself with the patient lying down.
6. With the hernia reduced, apply pressure over the deep ring (about 1–2 cm above the midpoint of the inguinal ligament) and ask the patient to cough. If the hernia is controlled, it is probably indirect; if it reappears medially, it is probably direct.
7. Examine both testes for position, size and abnormalities, and transilluminate any scrotal swelling.
8. Examine the abdomen for distension, masses, ascites, scars and organomegaly; examine the prostate where indicated, and the chest.

Percussion over a large scrotal hernia may be resonant if bowel is present, and bowel sounds can sometimes be heard over it. A hernia that is tense, tender and irreducible with no cough impulse should be assumed to be strangulated.`,
        },
        {
          title: `Differential Diagnosis of a Groin Lump`,
          content: `| Diagnosis | Distinguishing features |
|---|---|
| Inguinal hernia | Above and medial to the pubic tubercle, cough impulse, usually reducible; cannot get above it if it enters the scrotum |
| Femoral hernia | Below and lateral to the pubic tubercle, often irreducible, cough impulse often absent |
| Inguinal lymphadenopathy | Often multiple, firm, no cough impulse; look for a source in the leg, perineum, anal canal or genitalia, and for systemic causes (tuberculosis, lymphoma, HIV, sexually transmitted infection) |
| Saphena varix | Soft, disappears on lying, fluid thrill on coughing, bluish; often with varicose veins in the leg |
| Hydrocele of the cord or canal of Nuck | Smooth, cystic, transilluminates, moves with traction on the testis (in the male) |
| Undescended or ectopic testis | Empty ipsilateral scrotum; tender squeezing sensation on pressure |
| Lipoma of the cord | Soft, no true cough impulse; often found at operation |
| Femoral artery aneurysm | Expansile pulsation; often after arterial puncture or in intravenous drug users |
| Psoas abscess | Below the inguinal ligament lateral to the femoral vessels, may have a cough impulse; fever, back pain, spinal tuberculosis |
| Varicocele | Bag of worms above the testis, disappears on lying |

In West Africa, tuberculous and filarial lymphadenopathy, lymphogranuloma venereum and onchocercal "hanging groin" are additional causes of groin swelling that can be mistaken for hernia.`,
        },
      ],
    },
    {
      title: `Investigation of Groin and Abdominal Wall Hernias`,
      content: `Most hernias are diagnosed clinically and need no imaging. Investigation is directed at two questions: is there a hernia when the clinical findings are equivocal, and is the patient fit for surgery?`,
      subsections: [
        {
          title: `Imaging`,
          content: `| Investigation | Main uses | Points of interpretation |
|---|---|---|
| Ultrasound (dynamic, with Valsalva) | First-line for an occult or equivocal groin hernia, for distinguishing hernia from lymph nodes, hydrocele or lipoma, and for small ventral and Spigelian hernias | Highly operator-dependent; a negative scan in a symptomatic patient does not fully exclude hernia |
| MRI | Equivocal groin pain after a negative ultrasound, especially in athletes; distinguishes hernia from musculoskeletal causes | Best sensitivity for occult hernia; limited availability and cost |
| CT of the abdomen and pelvis | Complex or recurrent incisional hernia (defect size, loss of domain, other defects), suspected obturator or other rare hernias, obstructed patients where the site is unclear, obesity | Shows contents and features of strangulation (bowel wall thickening, reduced enhancement, fluid in the sac, mesenteric stranding) |
| Herniography | Historical; injection of contrast into the peritoneal cavity | Largely replaced by ultrasound and MRI because of complications |
| Plain abdominal radiograph | Suspected intestinal obstruction | Dilated small bowel loops; gas in the sac may be seen over the groin |

The HerniaSurge guidelines recommend ultrasound as the first imaging test for an uncertain groin hernia, followed by MRI where ultrasound is negative or inconclusive, with CT as an alternative.`,
        },
        {
          title: `Preoperative Assessment`,
          content: `For elective day-case repair in a healthy patient, investigations follow local preoperative protocols and the patient's comorbidities rather than the hernia itself. Typical requirements include haemoglobin, blood glucose in diabetes or obesity, renal function and electrolytes in the elderly or those on diuretics, an electrocardiogram in older patients or those with cardiac disease, and a urinalysis. Screening for HIV and hepatitis B is offered according to local policy and consent. Ask specifically about anticoagulants and antiplatelet agents and plan their perioperative management.

In the emergency setting, add a full blood count, urea, creatinine and electrolytes (vomiting causes hypokalaemic metabolic alkalosis and dehydration, while ischaemic bowel may cause acidosis), serum lactate where available, arterial or venous blood gas, a group and save or cross-match, and a plain radiograph or CT if the diagnosis or the site is uncertain. A raised lactate, leucocytosis and metabolic acidosis increase the likelihood of strangulation, but normal values do not exclude it; the decision to operate is clinical.`,
        },
      ],
    },
    {
      title: `Management of Inguinal Hernia in Adults`,
      content: `The aim of treatment is to relieve symptoms and prevent complications with a durable repair, a low complication rate and a quick return to normal activity. Trusses have little place in modern practice; they do not prevent strangulation, can cause atrophy and adhesions around the cord, and should be offered only to patients who are unfit for and decline surgery.`,
      subsections: [
        {
          title: `Who Needs Repair, and Watchful Waiting`,
          content: `**Symptomatic** inguinal hernias should be repaired. For **minimally symptomatic or asymptomatic** hernias in men, a randomised trial by Fitzgibbons and colleagues showed that watchful waiting was safe in the short term: acute incarceration was rare, and patients who later developed symptoms had outcomes after repair similar to those operated on at once. Longer follow-up, however, showed that most men in the watchful waiting group eventually crossed over to surgery, mainly because of increasing pain. The HerniaSurge guidelines therefore regard watchful waiting as acceptable for men with minimally symptomatic or asymptomatic hernias after an informed discussion, while recognising that most will eventually need repair.

This evidence comes from high-income settings with rapid access to emergency surgery. In a Nigerian setting, where delays in reaching surgical care are common and emergency repair carries a considerably higher mortality than elective repair, there is a stronger case for offering elective repair to most fit adults with an inguinal hernia.

Hernias that should be repaired promptly include:
- Any femoral hernia (see the femoral hernia section)
- Hernias in women, because a femoral hernia may have been misdiagnosed as inguinal
- Hernias with a history of episodes of irreducibility or pain
- Irreducible hernias
- Large inguinoscrotal hernias, which become harder to repair and interfere with walking, work and sexual function`,
        },
        {
          title: `Anaesthesia and Perioperative Care`,
          content: `Open inguinal hernia repair can be performed under **local anaesthesia, regional (spinal) anaesthesia or general anaesthesia**. Local anaesthesia is safe, cheap and well suited to day surgery, avoids urinary retention and is particularly useful in elderly patients with cardiorespiratory disease. Spinal anaesthesia increases the risk of postoperative urinary retention.

Standard maximum doses of local anaesthetic for infiltration are about 3 mg/kg for plain lidocaine, about 7 mg/kg for lidocaine with adrenaline, and about 2 mg/kg for bupivacaine; a mixture of lidocaine for rapid onset and bupivacaine for duration is commonly used, keeping the total within the combined limits. Toxicity (perioral numbness, tinnitus, confusion, seizures, arrhythmias) must be recognised early and treated with airway support and, where available, lipid emulsion.

**Antibiotic prophylaxis** is not routinely required for open mesh repair in low-risk patients in settings with low wound infection rates, according to HerniaSurge; it is recommended where infection rates are high or the patient has risk factors (recurrent hernia, long operation, diabetes, obesity, immunosuppression, emergency repair). Many surgeons in Nigerian practice give a single preoperative dose, typically intravenous cefazolin or ceftriaxone, and local antibiotic policy should be followed. Thromboprophylaxis follows standard risk assessment.`,
        },
        {
          title: `Tissue (Non-Mesh) Repairs`,
          content: `All tissue repairs share the same first steps: incision parallel to the inguinal ligament, division of the external oblique aponeurosis in the line of its fibres, identification and protection of the ilioinguinal and iliohypogastric nerves, mobilisation of the cord, and identification of the sac.
- An **indirect sac** is separated from the cord structures up to the deep ring, where extraperitoneal fat marks the neck; it is opened, its contents are reduced and the neck is transfixed and ligated (**herniotomy**), or the empty sac is simply inverted.
- A **direct sac** is usually not opened; it is inverted with sutures in the transversalis fascia.

The posterior wall is then reconstructed (**herniorrhaphy**):
- **Bassini repair**: the conjoint tendon (with transversus abdominis and transversalis fascia, the "triple layer") is sutured to the shelving edge of the inguinal ligament with interrupted non-absorbable sutures. The original operation, which opened the transversalis fascia, was a major advance in the late nineteenth century; the simplified versions widely practised later had higher recurrence rates.
- **Shouldice repair**: the transversalis fascia is divided and repaired in a double-breasted fashion, followed by further layers approximating internal oblique and conjoint tendon to the inguinal ligament, using continuous non-absorbable sutures. In specialist centres it has low recurrence rates and it is the tissue repair recommended by HerniaSurge when mesh is not used, but results are less good outside such centres and it has a learning curve.
- **McVay (Cooper ligament) repair**: the conjoint tendon is sutured to Cooper ligament medially, which also closes the femoral canal, with a relaxing incision in the rectus sheath; it is used for femoral and large direct hernias when mesh is unavailable or contraindicated.
- **Darning** with nylon (for example the Moloney darn) and the **Desarda repair**, which uses an undetached strip of external oblique aponeurosis to reinforce the posterior wall, are other tissue options; evidence for Desarda is growing but is less mature than for mesh.

Tissue repairs remain essential in the contaminated field (strangulation with bowel resection) where many surgeons avoid permanent mesh, in children, and where mesh is unavailable.`,
        },
        {
          title: `Lichtenstein Tension-Free Mesh Repair`,
          content: `Lichtenstein and colleagues popularised the tension-free hernioplasty in which a flat sheet of polypropylene mesh reinforces the whole posterior wall without pulling tissues together. It is the reference open technique for primary inguinal hernia in adults in the HerniaSurge guidelines, with low recurrence rates achieved consistently by general surgeons and trainees, and it can be performed under local anaesthesia.

Key operative steps:
1. Open the canal and mobilise the cord, identifying and preserving the ilioinguinal, iliohypogastric and genital nerves.
2. Deal with the sac: dissect and reduce or ligate an indirect sac, and invert a direct sac. Look for a coexisting direct, indirect or femoral component.
3. Shape a mesh of about 7–8 cm by 15 cm with a rounded medial end, overlapping the pubic tubercle by about 2 cm so that the most common site of recurrence is covered.
4. Fix the lower edge with a continuous monofilament non-absorbable suture to the shelving edge of the inguinal ligament, starting on the tissue over the pubic tubercle (not the periosteum) and continuing laterally beyond the deep ring.
5. Split the lateral end of the mesh into two tails that encircle the cord, creating a new deep ring that admits the tip of a finger, and cross and suture the tails lateral to the cord.
6. Fix the upper edge to the internal oblique aponeurosis with a few interrupted sutures, avoiding the iliohypogastric nerve, leaving the mesh slightly lax (a gentle dome) so that it is not under tension when the patient stands.
7. Close the external oblique aponeurosis over the cord, then the skin.

Lightweight macroporous meshes may cause less long-term discomfort than heavyweight meshes, and glue fixation is an alternative to sutures in some centres.`,
        },
        {
          title: `Laparoscopic Repair: TEP and TAPP`,
          content: `Laparoscopic repair places a large mesh (HerniaSurge advises at least about 10 by 15 cm) in the preperitoneal space, covering the entire myopectineal orifice: direct, indirect and femoral sites.
- **TAPP (transabdominal preperitoneal)**: the peritoneal cavity is entered, a peritoneal flap is raised, the sac is reduced, the mesh is placed and the peritoneum is closed over it.
- **TEP (totally extraperitoneal)**: the preperitoneal space is developed with a balloon or the telescope without entering the peritoneal cavity.

| Feature | Lichtenstein | Laparoscopic (TEP or TAPP) |
|---|---|---|
| Anaesthesia | Local, regional or general | General |
| Recurrence in experienced hands | Low | Low, comparable |
| Acute postoperative pain and chronic pain | Higher | Lower |
| Return to work | Slower | Faster |
| Bilateral and recurrent (after open) hernia | Two incisions or reoperation through scar | Ideal: both sides through the same ports, unscarred plane |
| Learning curve | Short | Long |
| Cost and equipment | Low | Higher |
| Rare serious complications | Rare | Rare but include visceral and major vascular injury, port-site hernia |

HerniaSurge recommends a laparoscopic technique, where expertise is available, for bilateral hernias, for recurrence after an open repair, and as an option for primary unilateral hernias because of less pain and faster recovery; an open anterior approach is preferred for recurrence after a posterior repair. Open preperitoneal techniques (for example the Stoppa giant prosthetic reinforcement of the visceral sac for bilateral or multiply recurrent hernias) achieve a similar posterior mesh position without laparoscopy.`,
        },
        {
          title: `Large Inguinoscrotal Hernias`,
          content: `Giant inguinoscrotal hernias reaching the mid-thigh or below are common in Nigerian practice and pose special problems:
- Long-standing displacement of bowel causes **loss of domain**: returning the contents may raise intra-abdominal pressure, splint the diaphragm and cause respiratory compromise or abdominal compartment syndrome.
- The sac is often adherent and sliding components are frequent, with a risk of injury to the colon or bladder.
- Dissection of the distal sac leads to haematoma and ischaemic orchitis; it is often safer to divide the sac at the neck and leave the distal sac open in situ.
- The stretched scrotal skin may need reduction, and drainage is often used.

Preoperative optimisation (chest physiotherapy, weight reduction, treatment of cough and prostatism) is worthwhile. In extreme cases, progressive preoperative pneumoperitoneum or botulinum toxin injection of the lateral abdominal muscles is used to enlarge the abdominal cavity, and occasionally contents are resected or the abdominal wall is expanded at operation. These techniques belong in specialist units.`,
        },
      ],
    },
    {
      title: `Femoral Hernia`,
      content: `A femoral hernia passes through the femoral ring into the femoral canal, emerging in the thigh below the inguinal ligament and lateral to the pubic tubercle. It is commoner in women, particularly older multiparous women, than in men, but it occurs in both sexes, and in both sexes it is less common than inguinal hernia. It is rare in children. Femoral hernias account for a disproportionate share of emergency hernia surgery and bowel resection because of the narrow, rigid neck: a large proportion present for the first time as an emergency, and the risk of strangulation rises steeply in the months after diagnosis.`,
      subsections: [
        {
          title: `Clinical Features`,
          content: `The lump is usually small, globular and situated in the upper medial thigh, below and lateral to the pubic tubercle, but as it enlarges it turns upwards over the inguinal ligament and may be mistaken for an inguinal hernia. It is frequently irreducible because of the extraperitoneal fat that forms its coverings and the tight neck, and a cough impulse is often absent. It is easily missed in obese women.

A small femoral hernia containing only part of the bowel wall (a Richter hernia) may cause vomiting and colicky pain without complete obstruction, or may become gangrenous with few local signs. **Always examine the femoral canals in any patient, especially an elderly woman, presenting with intestinal obstruction or unexplained vomiting.**

The differential diagnosis includes an enlarged lymph node (Cloquet node), saphena varix, lipoma, psoas abscess and femoral artery aneurysm.`,
        },
        {
          title: `Surgical Approaches`,
          content: `Because of the risk of strangulation, **every femoral hernia should be repaired promptly**, and watchful waiting is not recommended. HerniaSurge recommends mesh repair and favours a laparoscopic approach where expertise is available, because it also detects coexisting hernias.

| Approach | Description | Advantages | Disadvantages |
|---|---|---|---|
| Low (Lockwood), infra-inguinal | Incision below the inguinal ligament over the lump; sac dissected, emptied, ligated; canal closed by suturing inguinal ligament to pectineal ligament or with a mesh plug | Simple, suitable under local anaesthesia for elective repair | Limited access for bowel resection in strangulation |
| Inguinal (Lotheissen) | Through the inguinal canal and posterior wall; ring closed by suturing conjoint tendon to Cooper ligament, or posterior mesh | Familiar anatomy, can treat coexisting inguinal hernia | Weakens the posterior wall of the inguinal canal |
| High (McEvedy) or preperitoneal | Vertical or transverse incision above the ligament over the lateral rectus sheath, preperitoneal approach to the neck | Best access for strangulated hernia and bowel resection | Larger incision, risk of incisional hernia |
| Laparoscopic (TEP or TAPP) | Posterior mesh covering the myopectineal orifice | Covers all groin sites, lower pain | Requires expertise; in strangulation may need conversion |

When a strangulated femoral hernia cannot be reduced, the constriction can be released by carefully incising the lacunar ligament on the medial side of the neck, remembering the abnormal obturator artery, or by approaching the neck from above through a high or inguinal approach, which gives better control. The femoral vein lies immediately lateral and must not be compressed or narrowed by repair sutures.`,
        },
      ],
    },
    {
      title: `Umbilical, Paraumbilical and Epigastric Hernias`,
      content: `Hernias of the anterior abdominal wall in the midline are classified by the European Hernia Society as primary ventral hernias, described by site (epigastric or umbilical) and by defect width: small (under 2 cm), medium (2–4 cm) and large (over 4 cm). The EHS and Americas Hernia Society joint guideline on umbilical and epigastric hernias recommends mesh repair for defects of about 1 cm or more because it reduces recurrence compared with suture repair.`,
      subsections: [
        {
          title: `Infantile Umbilical Hernia`,
          content: `Infantile (true) umbilical hernia results from incomplete closure of the umbilical ring after the cord falls off. It is especially common in children of African descent, in premature infants and in conditions such as congenital hypothyroidism, Down syndrome and the mucopolysaccharidoses.

Most close spontaneously, usually within the first few years of life, and complications are uncommon. Strapping and coins are ineffective and can cause skin injury; parents should be reassured. Repair is generally recommended if the hernia persists beyond about 4–5 years of age, if the defect is large (often quoted as more than about 1.5–2 cm, which is less likely to close), or if it becomes symptomatic or incarcerated. Repair is by suture closure of the fascial defect through an infra-umbilical curved incision, preserving the umbilicus; mesh is not used in children.

A proboscoid umbilicus with a large skin excess may need umbilicoplasty. Exomphalos (omphalocele) and gastroschisis are distinct congenital abdominal wall defects and are not umbilical hernias.`,
        },
        {
          title: `Paraumbilical Hernia in Adults`,
          content: `In adults the hernia usually emerges through a defect in the linea alba just above or below the umbilicus rather than through the umbilical scar itself. It is associated with obesity, multiparity, ascites and other causes of raised intra-abdominal pressure and is commonest in middle-aged women.

The neck is narrow relative to the contents, and the sac is often multilocular and adherent; omentum and transverse colon or small bowel may be incarcerated, so **adult paraumbilical hernias, unlike infantile umbilical hernias, do not close spontaneously and carry a real risk of obstruction and strangulation**. Large hernias in the obese can develop pressure necrosis and ulceration of the overlying skin.

Management:
- Small defects: suture repair with non-absorbable or slowly absorbable sutures may be adequate for defects under about 1 cm; mesh is recommended for larger defects.
- The Mayo "vest-over-pants" repair, an overlapping transverse repair of the linea alba, was the traditional operation but has higher recurrence than mesh and is now largely of historical interest.
- Mesh is best placed in the preperitoneal or retromuscular plane (sublay), or intraperitoneally with a coated mesh at laparoscopy, rather than onlay, to reduce seroma and infection.
- Weight loss and smoking cessation before elective repair improve outcomes; in the very obese, weight reduction may be required first.`,
        },
        {
          title: `Epigastric Hernia and Divarication`,
          content: `An epigastric hernia protrudes through a small defect in the linea alba between the xiphisternum and the umbilicus. It typically contains extraperitoneal fat, sometimes with a small peritoneal sac, and rarely bowel. Hernias may be multiple. Patients complain of a small tender lump or of epigastric pain, which may be mistaken for peptic ulcer disease; conversely, the hernia may be an incidental finding in a patient whose pain has another cause, so upper gastrointestinal causes should be considered before attributing pain to a small hernia.

**Divarication (diastasis) of the recti** is a widening of the linea alba without a fascial defect, seen as a midline ridge on straining, particularly after pregnancy and in obesity. It is not a hernia, does not strangulate and does not usually need surgery, though abdominal wall physiotherapy helps and plication may be offered for symptomatic or cosmetic reasons in selected patients. It must be distinguished from a true epigastric or incisional hernia, and coexisting hernias should be sought.`,
        },
      ],
    },
    {
      title: `Incisional Hernia`,
      content: `An incisional hernia is a hernia through a scar in the abdominal wall from previous surgery or trauma. It is a failure of wound healing, and most incisional hernias begin as an early, unrecognised fascial separation in the first postoperative weeks. Port-site hernias after laparoscopy, particularly at umbilical and larger port sites, are a variant. Incisional hernias are often wider-necked than primary hernias and frequently cause discomfort rather than strangulation, but multiple small defects along a scar, and narrow-necked hernias, can obstruct.`,
      subsections: [
        {
          title: `Risk Factors`,
          content: `| Category | Risk factors |
|---|---|
| Patient | Obesity, smoking, diabetes, malnutrition and hypoalbuminaemia, jaundice, anaemia, chronic cough, prostatism, constipation, ascites, corticosteroids and other immunosuppressants, chemotherapy, connective tissue disorders, abdominal aortic aneurysm, previous hernia at another site |
| Operation | Midline vertical incision (higher risk than transverse or paramedian), emergency surgery, contaminated or dirty surgery, closure technique (large bites, tight sutures), rapidly absorbable sutures, stoma site |
| Postoperative | Surgical site infection (the most important single factor), postoperative ileus and distension, wound dehiscence, early heavy straining |

Surgical site infection is common after emergency laparotomy in Nigerian hospitals, particularly for typhoid perforation, perforated peptic ulcer and gangrenous bowel, and these patients form a large share of those who later develop incisional hernia.`,
        },
        {
          title: `Prevention at Laparotomy`,
          content: `Prevention is more effective than repair. Evidence-based measures for closing a midline laparotomy include:
- **Small-bite technique**: the STITCH randomised trial showed that closure of the aponeurosis with bites of about 5 mm from the wound edge and stitches every 5 mm, using a slowly absorbable monofilament suture, reduced incisional hernia compared with conventional large bites.
- A **suture length to wound length ratio of at least 4 to 1**, achieved by many small bites rather than few large ones, avoids both tension and cutting through the tissue.
- **Continuous** closure with a **slowly absorbable monofilament** suture (such as polydioxanone) rather than rapidly absorbable materials.
- **Prophylactic mesh** in high-risk patients: the PRIMA trial showed that a prophylactic onlay or retromuscular mesh reduced incisional hernia after midline laparotomy in patients with abdominal aortic aneurysm or obesity, and the European Hernia Society guidelines suggest considering it in high-risk elective patients.
- Reduction of surgical site infection by good surgical technique, appropriate antibiotic prophylaxis, wound protection and delayed primary closure of the skin in contaminated wounds.
- Avoiding a midline incision where an alternative (transverse, paramedian, laparoscopic) is appropriate.`,
        },
        {
          title: `Classification and Assessment`,
          content: `The European Hernia Society classifies incisional hernias by location and width of the defect.

| Element | Categories |
|---|---|
| Midline location (M) | M1 subxiphoid, M2 epigastric, M3 umbilical, M4 infraumbilical, M5 suprapubic |
| Lateral location (L) | L1 subcostal, L2 flank, L3 iliac, L4 lumbar |
| Width of defect (W) | W1 under 4 cm, W2 4–10 cm, W3 over 10 cm |
| Other | Primary or recurrent incisional hernia, length of defect |

Assessment of a large incisional hernia includes the patient's general fitness and modifiable risk factors (smoking, weight, diabetes control, nutrition), the state of the skin (scars, ulceration, previous mesh infection or fistula), the number and size of defects (CT is very valuable here), and **loss of domain**, where a large proportion of the abdominal viscera reside permanently in the hernia sac. Returning them abruptly can cause respiratory failure and abdominal compartment syndrome. Ventral hernias are best repaired in optimised patients: stopping smoking for at least four weeks and losing weight reduce wound complications and recurrence.`,
        },
        {
          title: `Operative Principles for Incisional Hernia`,
          content: `Suture repair alone has high recurrence for all but the smallest defects, and mesh repair is the standard. The key principles are a wide mesh overlap beyond the defect edges (typically about 5 cm), closure of the fascial defect where possible to restore the midline, and placement of the mesh in a well-vascularised plane.

| Mesh position | Description | Comments |
|---|---|---|
| Onlay | On the anterior rectus sheath after closure of the defect | Technically simple; higher seroma and wound infection rates |
| Inlay (bridging) | Sutured to the edges of the defect without closure | High recurrence; avoided except when unavoidable |
| Sublay, retromuscular (Rives–Stoppa) | Behind the rectus muscles, in front of the posterior sheath | Widely regarded as the preferred open position; low recurrence |
| Preperitoneal | Between transversalis fascia and peritoneum | Similar principle to sublay |
| Intraperitoneal (IPOM) | Laparoscopic, coated mesh on the peritoneal surface | Less wound morbidity; risks of adhesions, bowel injury and tack pain |

For large defects that cannot be closed, **component separation** techniques (anterior component separation by dividing the external oblique lateral to the linea semilunaris, or posterior component separation with transversus abdominis release) mobilise the abdominal wall to allow midline closure. Preoperative **botulinum toxin A** injection into the lateral abdominal muscles and **progressive preoperative pneumoperitoneum** are adjuncts for loss of domain. In contaminated fields, a staged approach or a biological or biosynthetic absorbable mesh may be used, though evidence for these is limited and they are expensive.`,
        },
      ],
    },
    {
      title: `Rarer External Hernias`,
      content: `The rarer hernias matter because they are often missed, present late and are found only at laparotomy for intestinal obstruction. The clue is to think of them in the right patient.`,
      subsections: [
        {
          title: `Spigelian and Lumbar Hernias`,
          content: `A **Spigelian hernia** emerges through the Spigelian aponeurosis, the part of the transversus abdominis aponeurosis lateral to the rectus sheath along the linea semilunaris, usually at or below the arcuate line where the posterior rectus sheath is deficient. The sac often passes through transversus and internal oblique but remains deep to the intact external oblique aponeurosis, so it is **interparietal** and may be impalpable. Patients present with localised pain and tenderness lateral to the rectus in the lower abdomen, sometimes with an intermittent lump. Ultrasound or CT confirms the diagnosis. Because the neck is narrow, the risk of incarceration is significant and repair (open with mesh or laparoscopic) is recommended.

**Lumbar hernias** occur through the inferior lumbar triangle of Petit (bounded by the iliac crest, the latissimus dorsi and the external oblique) or, more commonly, the superior lumbar triangle of Grynfeltt–Lesshaft (bounded by the twelfth rib, the internal oblique and the erector spinae). They may be congenital, spontaneous, or acquired after flank incisions such as for nephrectomy or after trauma. Incisional flank bulges must be distinguished from denervation of the flank muscles, which produces a bulge without a fascial defect and is not improved by hernia repair.`,
        },
        {
          title: `Obturator Hernia`,
          content: `An obturator hernia passes through the obturator canal alongside the obturator nerve and vessels. It is classically seen in **elderly, thin, multiparous women** (the "little old lady hernia"), often after recent weight loss. A lump is rarely palpable because the hernia lies deep to pectineus.

Clinical clues:
- Small bowel obstruction in an elderly thin woman without an obvious cause or previous surgery
- The **Howship–Romberg sign**: pain along the medial thigh to the knee, worse on extension, abduction or medial rotation of the hip, from compression of the obturator nerve
- The **Hannington-Kiff sign**: loss of the adductor reflex in the thigh with a preserved patellar reflex on the same side
- A tender mass on vaginal or rectal examination in the region of the obturator foramen

It is frequently a Richter hernia, so obstruction may be incomplete and gangrene can occur early. CT of the abdomen and pelvis gives the diagnosis. Treatment is surgical, usually through a lower midline laparotomy or laparoscopically, with reduction of the bowel, resection if necessary and closure of the defect with sutures or mesh. Mortality is higher than for other hernias because of late diagnosis and frailty.`,
        },
        {
          title: `Perineal, Sciatic and Parastomal Hernias`,
          content: `**Perineal hernias** pass through the pelvic floor, most often after abdominoperineal excision of the rectum or pelvic exenteration, and rarely as primary hernias in women. **Sciatic hernias** pass through the greater or lesser sciatic foramen and are among the rarest of all hernias.

**Parastomal hernia** is a form of incisional hernia alongside a stoma. It is very common after end colostomy, particularly with large trephines, obesity and siting of the stoma lateral to the rectus muscle. It causes difficulty with appliance fitting, leakage, pain and occasionally obstruction or strangulation. Prevention is by siting the stoma through the rectus muscle with an appropriately sized trephine; a prophylactic mesh at the time of end colostomy has been studied with conflicting results. Treatment ranges from a support belt to repair with mesh (keyhole or Sugarbaker techniques at laparoscopy, or open sublay) or relocation of the stoma.`,
        },
      ],
    },
    {
      title: `Emergency Management of the Complicated Hernia`,
      content: `An obstructed or strangulated hernia is a surgical emergency in which outcome depends on how quickly the patient reaches theatre and how well they are resuscitated. Mortality after emergency hernia repair is many times higher than after elective repair, and rises further when bowel resection is needed, especially in the elderly. The World Society of Emergency Surgery (WSES) guidelines for emergency repair of complicated abdominal wall hernias provide an evidence-based framework.`,
      subsections: [
        {
          title: `Assessment and Resuscitation`,
          content: `Assess rapidly:
- **Local signs**: an irreducible, tense, tender hernia; loss of cough impulse; overlying erythema, warmth or skin discoloration; crepitus suggests gangrene with gas formation
- **Signs of intestinal obstruction**: colicky pain, vomiting, distension, absolute constipation, high-pitched bowel sounds
- **Systemic signs of strangulation or sepsis**: fever, tachycardia, hypotension, oliguria, peritonism beyond the hernia
- Comorbidity and frailty, which predict mortality

Resuscitate in parallel with assessment:
1. Secure intravenous access and take blood for full blood count, urea and electrolytes, glucose, lactate where available, and group and cross-match.
2. Give intravenous crystalloid (for example Hartmann solution or 0.9% sodium chloride) guided by heart rate, blood pressure and urine output; correct hypokalaemia.
3. Pass a nasogastric tube to decompress the stomach and reduce the risk of aspiration at induction.
4. Insert a urinary catheter and monitor urine output hourly.
5. Give analgesia (opioids are appropriate and do not mask the need for surgery).
6. Start broad-spectrum intravenous antibiotics if strangulation is suspected.
7. Obtain consent that includes possible bowel resection, a stoma in exceptional circumstances, and laparotomy.

Resuscitation should take hours, not days: a patient with a strangulated hernia should go to theatre as soon as they are adequately resuscitated, and correction of physiology must not become a reason for delay.`,
        },
        {
          title: `Taxis and Its Dangers`,
          content: `**Taxis** is the gentle manual reduction of an irreducible hernia. It may be attempted cautiously in a patient with an irreducible, non-tender hernia of short duration without signs of strangulation, often after analgesia and with the patient in a head-down position with the hip flexed. If successful, the patient must be admitted and observed for signs of peritonitis or persistent obstruction, and the hernia should be repaired on the same admission or soon after.

Taxis is **contraindicated** when there are signs of strangulation (tenderness, erythema, systemic toxicity) and in femoral hernias, because of the risks of:
- Reducing gangrenous bowel into the abdomen, with subsequent perforation and peritonitis
- Reduction en masse, with persistent strangulation
- Rupture of the bowel or of the sac
- Missing a Richter hernia, which may still be strangulated after reduction`,
        },
        {
          title: `Operative Steps and Assessment of Bowel Viability`,
          content: `The operation is usually performed through a groin incision for inguinal and femoral hernias, a high (preperitoneal) incision being useful for femoral hernias, or through the hernia itself for ventral hernias. A laparotomy or laparoscopy may be needed if the contents have reduced spontaneously before they can be inspected, or when resection requires better access.

1. Open the sac before releasing the constriction where possible, so that contents do not slip back unseen; note the character of the sac fluid (clear straw-coloured fluid suggests viable bowel; blood-stained or foul fluid suggests ischaemia).
2. Release the constricting ring carefully.
3. Examine the bowel and the constriction rings at both ends of the loop, which are the commonest sites of perforation.
4. Assess viability: wrap the bowel in warm moist packs and give oxygen for several minutes, then reassess.
5. Resect any non-viable bowel and perform an anastomosis, or exteriorise in a severely unstable patient.
6. Excise ischaemic omentum.
7. Repair the hernia.

| Feature | Viable bowel | Non-viable bowel |
|---|---|---|
| Colour | Pink, returns to normal after warming | Black, green or persistently dusky purple |
| Serosa | Shiny | Dull, lustreless, may slough |
| Peristalsis | Present | Absent |
| Mesenteric pulsation | Present | Absent |
| Consistency | Firm, normal thickness | Flabby, thin, or friable |
| Bleeding from cut edge | Bright red | Absent or dark |

If a hernia reduces spontaneously during induction of anaesthesia before the contents are seen, the bowel must still be inspected, laparoscopically or through the hernia sac or a laparotomy, if there was any suspicion of strangulation.`,
        },
        {
          title: `Choice of Repair in the Emergency`,
          content: `The WSES guidelines state that in clean fields (strangulation without bowel resection, or incarceration) a synthetic mesh repair is associated with lower recurrence and no increase in wound infection, and is recommended. In clean-contaminated fields (bowel resection without gross spillage), synthetic mesh may be used in selected patients, though practice varies. In contaminated or dirty fields (perforation, gross spillage), primary tissue repair is generally recommended for small defects, while large defects may be managed with biological mesh, delayed repair or staged approaches. Local practice in Nigeria commonly uses tissue repair (Bassini, Shouldice or darn) after resection for a strangulated inguinal hernia, and McVay or simple ligament closure for femoral hernia, keeping mesh for clean emergencies.

Postoperatively, monitor for anastomotic leak, wound infection, chest infection and urinary retention. Early mobilisation and oral feeding as bowel function returns follow enhanced recovery principles.`,
        },
      ],
    },
    {
      title: `Complications and Outcomes of Hernia Repair`,
      content: `Elective groin hernia repair is safe, with very low mortality, but complications are common enough that every patient should be counselled about them. The commonest early complications are haematoma, seroma, wound infection and urinary retention; the most important late ones are chronic pain and recurrence.`,
      subsections: [
        {
          title: `Early Complications`,
          content: `| Complication | Features and management |
|---|---|
| Haematoma (wound or scrotal) | Swelling and bruising in the first days; most settle; tense expanding haematoma needs evacuation; reduced by careful haemostasis, especially in patients on antithrombotic drugs |
| Seroma | Fluid collection in the space left by the sac, common after large hernias and laparoscopic repair; usually resolves; aspiration only if symptomatic, as it risks infection |
| Wound infection | Erythema, discharge; treat with drainage and antibiotics; deep infection may involve the mesh |
| Urinary retention | More common after spinal or general anaesthesia, in older men and with large fluid volumes; catheterise |
| Injury to bladder, bowel or vessels | Rare; risk higher in sliding and recurrent hernias and in laparoscopic repair |
| Injury to the vas | Division leads to subfertility if bilateral; recognise and repair where expertise exists |
| Ischaemic orchitis | Painful, swollen, tender testis appearing within days, from thrombosis of the pampiniform plexus after extensive cord dissection; may progress to testicular atrophy |

Ischaemic orchitis is minimised by avoiding dissection of the distal sac in large inguinoscrotal hernias, by not delivering the testis into the wound, and by not making the new deep ring too tight. It is managed expectantly with analgesia and scrotal support; it must be distinguished from torsion, which rarely complicates hernia repair but requires urgent exploration if suspected.`,
        },
        {
          title: `Chronic Postoperative Inguinal Pain`,
          content: `Chronic postoperative inguinal pain (inguinodynia) is defined as bothersome pain persisting beyond about 3 months after repair. Clinically significant pain that interferes with daily activities affects a small but important minority of patients, and it is now regarded as a more frequent problem than recurrence after mesh repair.

Risk factors include young age, female sex, high preoperative pain, severe early postoperative pain, recurrent hernia repair and open rather than laparoscopic repair. Mechanisms are **neuropathic** (nerve injury, entrapment in sutures or mesh, or neuroma, with burning pain, paraesthesia and pain radiating along the nerve distribution) or **nociceptive** (inflammation, mesh-related fibrosis, often an aching pain worse with movement).

Prevention: identify and handle gently the three inguinal nerves during open repair, avoid trapping them in sutures or under the mesh, and consider deliberate division (pragmatic neurectomy) of a nerve that is clearly at risk of entrapment. HerniaSurge recommends nerve identification during open repair.

Management is stepwise: reassurance and simple analgesia, neuropathic agents (for example amitriptyline or gabapentinoids), nerve blocks, and in refractory cases referral to a specialist for mesh removal and triple neurectomy. Recurrence and other causes of groin pain must be excluded.`,
        },
        {
          title: `Recurrence and Prognosis`,
          content: `Recurrence after primary mesh repair by experienced surgeons is low, typically a few per cent at long-term follow-up, and higher after tissue repairs outside specialist centres, emergency repair, and repair of recurrent hernias. Causes of recurrence are:
- Technical: inadequate overlap of mesh (particularly at the pubic tubercle), missed hernia (an overlooked indirect sac or femoral hernia), tension, poor fixation, mesh shrinkage
- Patient: smoking, obesity, collagen disorders, persistent raised intra-abdominal pressure, wound infection

A recurrence after an anterior repair is best approached posteriorly (laparoscopic or open preperitoneal), and a recurrence after a posterior repair anteriorly, so that the surgeon operates in an unscarred plane.

The overall prognosis after elective repair is excellent, with return to light activity within days and to heavy work within a few weeks in most patients. There is no good evidence that prolonged restriction of activity reduces recurrence, and patients may resume activity as comfort allows. The prognosis of emergency repair is worse, and is dominated by the need for bowel resection, age and comorbidity.`,
        },
        {
          title: `Mesh-Related Problems`,
          content: `Mesh infection is uncommon after groin repair but difficult to treat; superficial infection usually responds to drainage and antibiotics, while deep, chronic infection with a sinus generally requires mesh removal, especially with multifilament or heavyweight meshes. Other late problems include mesh migration, erosion into viscera (more often with intraperitoneal mesh), mesh shrinkage and meshoma (a fibrotic mass causing pain). Concern about vaginal mesh for prolapse and incontinence has drawn public and medicolegal attention to hernia mesh as well. Large randomised trials support mesh in hernia surgery, but patients should be counselled about mesh, its rare long-term problems and the alternatives, and the discussion recorded.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `The general principles of hernia management apply to all patients, but several groups need specific consideration.`,
      subsections: [
        {
          title: `Children`,
          content: `Inguinal hernia in childhood is almost always **indirect**, due to a patent processus vaginalis. It is commoner in boys, on the right side, and in premature infants, in whom it is frequently bilateral. The risk of incarceration is highest in the first year of life, especially in premature infants, and incarceration threatens both the bowel and, by compression of the testicular vessels, the testis; in girls the ovary may be incarcerated.

Paediatric inguinal hernias do not resolve spontaneously and should be repaired soon after diagnosis. Repair is by **herniotomy** alone (high ligation of the sac at the deep ring), without repair of the posterior wall and without mesh, by open or laparoscopic technique. An incarcerated paediatric hernia without signs of strangulation can usually be reduced by gentle taxis after sedation and analgesia, with repair after 24–48 hours once the oedema has settled.

A **communicating hydrocele** in a child arises through the same patent processus and is managed similarly if it persists beyond about 1–2 years of age. The undescended testis is often accompanied by a patent processus vaginalis, which is dealt with at orchidopexy.`,
        },
        {
          title: `The Elderly`,
          content: `Older patients have more direct, bilateral, large and long-standing hernias, more comorbidity and a much higher risk of death if they present as emergencies. In fit elderly patients elective repair is worthwhile; in frail patients, the risk of strangulation must be weighed against the operative risk, and repair under local anaesthesia is often the safest option. Look for and treat prostatism, chronic cough and constipation. Delirium, urinary retention and chest infection are the commonest postoperative problems, and early mobilisation is essential.`,
        },
        {
          title: `Women and Pregnancy`,
          content: `Groin hernias in women are much less common than in men, but a higher proportion are femoral, and a "groin hernia" in a woman may be femoral even when it appears inguinal. HerniaSurge therefore suggests a laparoscopic approach in women where expertise exists, because it examines the femoral canal, and does not support watchful waiting in women for this reason. The round ligament may be divided with the sac in open repair in women, though some prefer to preserve it.

**Pregnancy**: round ligament varicosities are a recognised cause of groin swelling in pregnancy and can mimic inguinal hernia; ultrasound distinguishes them, and they resolve after delivery. Umbilical and paraumbilical hernias commonly enlarge during pregnancy. Incarceration during pregnancy is uncommon, and most groin and umbilical hernias can be managed expectantly with repair deferred until after delivery and involution, unless complications develop. Emergency repair, if needed, is performed with obstetric involvement, and the second trimester is the safest time for any necessary non-emergency surgery.`,
        },
        {
          title: `Ascites, Cirrhosis and Peritoneal Dialysis`,
          content: `Umbilical hernias are common in patients with cirrhosis and ascites. Complications include skin ulceration, ascitic leak, infection (risk of spontaneous bacterial peritonitis) and the Flood syndrome, a spontaneous rupture of an umbilical hernia with ascitic leak that carries a high mortality. Ascites should be controlled before repair, by medical treatment, paracentesis or transjugular intrahepatic portosystemic shunt where available, and elective repair in compensated cirrhosis is increasingly favoured over waiting for complications. Emergency repair in decompensated cirrhosis has a high mortality.

Patients on peritoneal dialysis have raised intra-abdominal pressure and a high incidence of hernias; repair, often with mesh, is generally recommended to allow dialysis to continue, with temporary adjustment of dialysis around surgery.`,
        },
      ],
    },
    {
      title: `Hernia Surgery in Resource-Limited Settings`,
      content: `Hernia repair is one of the most cost-effective operations in global surgery. In many parts of sub-Saharan Africa, including rural Nigeria, a large backlog of unrepaired hernias leads to long-standing giant hernias and to emergency presentations with high mortality, and the barriers are well known: distance, cost, fear, competing priorities, shortage of trained surgeons and anaesthetists, and the cost and availability of commercial mesh.`,
      subsections: [
        {
          title: `Practical Strategies`,
          content: `Practical strategies to improve care include:
- **Local anaesthesia**: open repair under local anaesthetic infiltration requires no anaesthetist and is safe for most elective adult repairs, including in the elderly.
- **Low-cost mesh**: a randomised trial in Uganda by Löfgren and colleagues found that sterilised polyethylene mosquito-net mesh gave recurrence and complication rates similar to commercial mesh at a fraction of the cost. Low-cost mesh is now used in several African countries; local sterilisation protocols must be followed and the material must match the one studied, since not every netting fabric (for example polyester netting) has the same evidence behind it.
- **Task sharing** and training: well-supervised training of general practitioners, medical officers and non-physician clinicians in Lichtenstein repair under local anaesthesia has expanded access in some African countries.
- **Day-case surgery and early discharge**, which reduce the cost to patients and free beds.
- **Hernia camps and outreach**, which can clear backlogs but must ensure follow-up and appropriate case selection.
- **Early referral** of irreducible and painful hernias and of all femoral hernias, and education of the public and primary health workers that a "hernia that will not go back" is an emergency.`,
        },
        {
          title: `Safety in the District Hospital`,
          content: `When operating outside a teaching hospital:
- Select patients with reducible, uncomplicated hernias for elective repair, and refer large inguinoscrotal hernias with loss of domain, recurrent hernias and complex incisional hernias to specialist centres.
- Use a tissue repair (Shouldice, Bassini or Desarda) if mesh is not available or the field is contaminated, and keep careful records so that results can be audited.
- Do not perform emergency hernia surgery without the ability to resect and anastomose bowel; if this is not available, resuscitate and refer urgently, with a nasogastric tube, intravenous fluids, a catheter and antibiotics in place.
- Follow the WHO Surgical Safety Checklist, including antibiotic prophylaxis where indicated and the count of swabs and instruments.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A hernia consists of a sac, contents and coverings; constriction at the neck of the sac causes obstruction and strangulation, and almost all hernia deaths follow strangulation`,
    `Indirect inguinal hernia passes through the deep ring lateral to the inferior epigastric vessels and is the commonest hernia in both sexes and at all ages; direct hernia passes medial to them through Hesselbach triangle`,
    `Hesselbach triangle is bounded by the lateral border of rectus abdominis, the inferior epigastric vessels and the inguinal ligament`,
    `An inguinal hernia emerges above and medial to the pubic tubercle; a femoral hernia lies below and lateral to it`,
    `Femoral hernias have a narrow, rigid neck (inguinal, lacunar and pectineal ligaments, femoral vein), the highest strangulation risk of common hernias, and should always be repaired promptly`,
    `Richter hernia traps only part of the bowel wall and can strangulate without obstruction; always examine the femoral canals and hernial orifices in any patient with intestinal obstruction`,
    `Lichtenstein tension-free mesh repair is the reference open repair for adult inguinal hernia; laparoscopic TEP or TAPP is preferred for bilateral hernias and recurrence after open repair where expertise exists`,
    `Watchful waiting is acceptable for minimally symptomatic inguinal hernias in men, but most eventually come to surgery, and it is not appropriate for femoral hernias or for women`,
    `Infantile umbilical hernias usually close spontaneously; adult paraumbilical hernias do not, and they can strangulate`,
    `Incisional hernia is largely preventable: small-bite continuous closure with slowly absorbable monofilament suture, a suture to wound length ratio of at least 4 to 1, infection control and prophylactic mesh in high-risk patients`,
    `In a strangulated hernia, resuscitate quickly and operate; taxis is contraindicated when strangulation is suspected because of the risks of reducing gangrenous bowel and reduction en masse`,
    `Chronic postoperative inguinal pain is now a commoner long-term problem than recurrence after mesh repair, and is reduced by identifying and protecting the ilioinguinal, iliohypogastric and genital nerves`,
    `Sterilised low-cost mosquito-net mesh gives results similar to commercial mesh in resource-limited settings`,
  ],

  examTips: [
    `In a clinical examination of a groin lump, always examine the patient standing, find the pubic tubercle, ask whether you can get above the swelling, test the cough impulse and reducibility, and examine both testes and the opposite groin; then say what you would do to confirm the diagnosis`,
    `Learn the boundaries of the inguinal canal, femoral ring and Hesselbach triangle as tables; they are asked in vivas and in short-answer questions, often with a question on why femoral hernias strangulate`,
    `Know the difference between irreducible, obstructed and strangulated hernia and be ready to describe your step-by-step emergency management, including resuscitation and assessment of bowel viability`,
    `Be able to describe the operative steps of a Lichtenstein repair, the nerves at risk and how to avoid injuring them, and to compare it with Shouldice and laparoscopic repair`,
    `Eponymous hernias (Richter, Littre, Maydl, Amyand, de Garengeot, sliding and pantaloon) are favourite MCQ topics; know the clinical significance of each, not just the definition`,
    `For a Part I viva, know the evidence: the watchful waiting trial, STITCH (small bites), PRIMA (prophylactic mesh), the Ugandan low-cost mesh trial and the HerniaSurge guidelines`,
    `In any vignette of intestinal obstruction in an elderly thin woman with pain down the medial thigh, think of obturator hernia (Howship–Romberg sign)`,
  ],

  clinicalPearls: [
    `If you can get above a scrotal swelling, it is not an inguinal hernia`,
    `In an obese patient, find the pubic tubercle by following the adductor longus tendon upwards to its origin`,
    `A tense, tender, irreducible hernia without a cough impulse is strangulated until proven otherwise; do not wait for systemic signs`,
    `If a patient is still vomiting after a hernia has been reduced, suspect reduction en masse or a reduced Richter hernia with gangrene, and operate`,
    `In the Lichtenstein repair, overlap the pubic tubercle by about 2 cm; most recurrences after mesh repair occur at the medial end`,
    `In a Maydl hernia, the loop that strangulates is often the one lying inside the abdomen between the two loops in the sac; draw it out and inspect it`,
    `Avoid dissecting out the distal sac of a large inguinoscrotal hernia; dividing the sac at the neck and leaving the distal part open reduces haematoma and ischaemic orchitis`,
    `When dividing the lacunar ligament to release a strangulated femoral hernia, remember the possible abnormal obturator artery along its free edge`,
    `Never place tacks or staples in the triangle of doom or the triangle of pain during laparoscopic repair`,
  ],

  commonMistakes: [
    `Failing to examine the hernial orifices, especially the femoral canals, in a patient with intestinal obstruction, and missing a small femoral or Richter hernia`,
    `Diagnosing a femoral hernia in a woman as an inguinal hernia and offering watchful waiting`,
    `Attempting forceful taxis on a tender, inflamed hernia, risking reduction of gangrenous bowel or reduction en masse`,
    `Delaying surgery for a strangulated hernia in order to achieve perfect correction of fluid and electrolytes, rather than resuscitating briskly and operating`,
    `Repairing an inguinal hernia without seeking and treating the cause of raised intra-abdominal pressure, such as prostatic obstruction or chronic cough`,
    `Placing the Lichtenstein mesh under tension or without adequate medial overlap, and failing to identify the inguinal nerves`,
    `Telling the parents of a child with an inguinal hernia that it will close on its own, which confuses it with infantile umbilical hernia`,
    `Closing a midline laparotomy with large bites and rapidly absorbable sutures, which increases the risk of incisional hernia`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on hernias, umbilicus and abdominal wall.`,
    `HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1–165.`,
    `Fitzgibbons RJ Jr, Giobbie-Hurder A, Gibbs JO, et al. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA. 2006;295(3):285–292.`,
    `Lichtenstein IL, Shulman AG, Amid PK, Montllor MM. The tension-free hernioplasty. Am J Surg. 1989;157(2):188–193.`,
    `Löfgren J, Nordin P, Ibingira C, Matovu A, Galiwango E, Wladis A. A randomized trial of low-cost mesh in groin-hernia repair. N Engl J Med. 2016;374(2):146–153.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.`,
    `Muysoms FE, Miserez M, Berrevoet F, et al. Classification of primary and incisional abdominal wall hernias. Hernia. 2009;13(4):407–414.`,
    `Henriksen NA, Montgomery A, Kaufmann R, et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society. Br J Surg. 2020;107(3):171–190.`,
    `Birindelli A, Sartelli M, Di Saverio S, et al. 2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. World J Emerg Surg. 2017;12:37.`,
    `Primatesta P, Goldacre MJ. Inguinal hernia repair: incidence of elective and emergency surgery, readmission and mortality. Int J Epidemiol. 1996;25(4):835–839.`,
    `Beard JH, Oresanya LB, Ohene-Yeboah M, Dicker RA, Harris HW. Characterizing the global burden of surgical disease: a method to estimate inguinal hernia epidemiology in Ghana. World J Surg. 2013;37(3):498–503.`,
    `Sinnatamby CS. Last's Anatomy: Regional and Applied. 12th ed. Edinburgh: Churchill Livingstone Elsevier; 2011.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old farmer has a right groin swelling present for 3 years. Standing, there is a swelling that extends into the scrotum; you cannot get above it, it has an expansile cough impulse and it reduces when he lies down. With the swelling reduced, firm pressure 1.5 cm above the midpoint of the inguinal ligament prevents it reappearing on coughing. What is the most likely diagnosis?`,
      options: [
        `Direct inguinal hernia`,
        `Femoral hernia`,
        `Indirect inguinal hernia`,
        `Infected hydrocele of the cord`,
        `Large varicocele`,
      ],
      correctAnswer: 2,
      explanation: `An inguinoscrotal swelling that you cannot get above, with a cough impulse, that reduces and is controlled by pressure over the deep ring is typical of an indirect inguinal hernia, which follows the path of the processus vaginalis. A direct hernia emerges through Hesselbach triangle medial to the deep ring, is not controlled by deep ring pressure and seldom enters the scrotum. A femoral hernia lies below and lateral to the pubic tubercle. A hydrocele can be got above and transilluminates, and a varicocele feels like a bag of worms above the testis.`,
    },
    {
      id: 'q2',
      question: `During an open repair of a left inguinal hernia in a 70-year-old man, the sac is seen bulging forward through the posterior wall of the canal medial to the inferior epigastric vessels. Which structures form the boundaries of the area through which this hernia has emerged?`,
      options: [
        `Lateral border of rectus abdominis, inferior epigastric vessels and inguinal ligament`,
        `Inguinal ligament, lacunar ligament, pectineal ligament and femoral vein`,
        `Iliac crest, latissimus dorsi and external oblique`,
        `Vas deferens, testicular vessels and peritoneal fold`,
        `Twelfth rib, internal oblique and erector spinae`,
      ],
      correctAnswer: 0,
      explanation: `A direct hernia passes through Hesselbach triangle, bounded medially by the lateral border of rectus abdominis, laterally by the inferior epigastric vessels and inferiorly by the inguinal ligament. The inguinal, lacunar and pectineal ligaments with the femoral vein bound the femoral ring. The iliac crest, latissimus dorsi and external oblique bound the inferior lumbar triangle of Petit, and the twelfth rib, internal oblique and erector spinae the superior lumbar triangle. The vas and testicular vessels bound the laparoscopic triangle of doom.`,
    },
    {
      id: 'q3',
      question: `A 76-year-old woman presents with 2 days of vomiting and colicky abdominal pain. She has passed a little flatus. The abdomen is mildly distended with no scars. There is a small, firm, tender, irreducible 2 cm lump below and lateral to the right pubic tubercle with no cough impulse. Plain radiograph shows dilated small bowel loops. What is the most likely underlying pathology?`,
      options: [
        `Strangulated direct inguinal hernia`,
        `Obstructed obturator hernia`,
        `Inflamed lymph node of Cloquet with paralytic ileus`,
        `Saphena varix with thrombophlebitis`,
        `Femoral hernia containing part of the bowel wall circumference`,
      ],
      correctAnswer: 4,
      explanation: `A small tender irreducible lump below and lateral to the pubic tubercle in an elderly woman with vomiting but incomplete obstruction is a femoral hernia, and incomplete obstruction suggests a Richter hernia trapping only part of the bowel wall, which can become gangrenous without complete obstruction. A direct inguinal hernia lies above and medial to the tubercle and rarely strangulates. An obturator hernia is rarely palpable in the groin. Lymphadenitis and a thrombosed saphena varix would not explain mechanical small bowel obstruction.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old man has a strangulated right inguinal hernia. In the emergency department a doctor reduced it with firm pressure 3 hours ago, and the lump has gone, but he continues to vomit and his abdomen is increasingly distended and tender. What is the most likely explanation?`,
      options: [
        `Paralytic ileus following manipulation`,
        `Reduction en masse with persisting constriction at the neck of the sac`,
        `Recurrence of the hernia on the contralateral side`,
        `Opioid-induced gastric stasis`,
        `Acute urinary retention after reduction`,
      ],
      correctAnswer: 1,
      explanation: `Persisting obstruction after an apparently successful reduction of a strangulated hernia suggests reduction en masse, in which the sac and its contents are pushed back intact with the constricting neck, or reduction of gangrenous bowel. Either needs urgent operation. Paralytic ileus and opioid-induced stasis would not explain increasing tenderness, and attributing symptoms to them delays surgery dangerously. A contralateral hernia would be visible on examination. Urinary retention causes suprapubic distension, not progressive vomiting with abdominal tenderness.`,
    },
    {
      id: 'q5',
      question: `A 62-year-old man is listed for elective repair of a reducible right inguinal hernia. He reports nocturia four times a night, a poor stream and hesitancy, and on rectal examination the prostate is smoothly enlarged. Which is the most appropriate next step?`,
      options: [
        `Proceed with Lichtenstein repair under spinal anaesthesia the same week`,
        `Offer a truss as definitive management`,
        `Perform a simultaneous open prostatectomy and hernia repair through one incision`,
        `Assess and treat the bladder outflow obstruction before or alongside planning the repair`,
        `Perform laparoscopic repair under general anaesthesia to avoid retention`,
      ],
      correctAnswer: 3,
      explanation: `Raised intra-abdominal pressure from straining against bladder outflow obstruction promotes hernia formation and recurrence, and these men are at high risk of postoperative urinary retention, especially after spinal anaesthesia. The outflow obstruction should be assessed (urine, renal function, PSA after counselling, ultrasound for residual volume) and treated before or alongside repair. Going straight to repair under spinal anaesthesia ignores the cause. A truss is not definitive treatment. Combined prostatectomy is not standard, and laparoscopic repair does not remove the obstruction.`,
    },
    {
      id: 'q6',
      question: `A 52-year-old trader asks about the long-term evidence for watchful waiting for his painless right inguinal hernia, which he noticed 6 months ago. Which statement best summarises the evidence?`,
      options: [
        `Watchful waiting carries a high annual risk of strangulation and is unsafe`,
        `Watchful waiting is safe in the short term, but most men eventually need repair because symptoms develop`,
        `Watchful waiting is preferred to surgery for all inguinal hernias in men over 50 years`,
        `Hernias managed by watchful waiting have higher recurrence after later elective repair`,
        `Watchful waiting is the guideline-recommended choice for femoral hernias in men`,
      ],
      correctAnswer: 1,
      explanation: `The randomised trial of Fitzgibbons and colleagues showed that acute incarceration was rare in minimally symptomatic men managed by watchful waiting, and that delayed repair gave similar outcomes; long-term follow-up showed that most men crossed over to surgery, mainly for pain. It does not show a high strangulation risk, nor does it favour watchful waiting for all men over 50 years. Outcomes after delayed elective repair were not worse. Femoral hernias should always be repaired promptly because of their high strangulation risk.`,
    },
    {
      id: 'q7',
      question: `Three months after an open Lichtenstein repair of a left inguinal hernia, a 34-year-old man has burning pain in the groin radiating to the upper medial thigh and the root of the penis, with numbness in the same area. There is no lump. Which nerve is most likely to be involved?`,
      options: [
        `Femoral nerve`,
        `Lateral femoral cutaneous nerve`,
        `Obturator nerve`,
        `Ilioinguinal nerve`,
        `Pudendal nerve`,
      ],
      correctAnswer: 3,
      explanation: `The ilioinguinal nerve runs on the spermatic cord beneath the external oblique aponeurosis and supplies the skin of the upper medial thigh, the root of the penis and the anterior scrotum. Entrapment in sutures or mesh causes neuropathic chronic postoperative inguinal pain in this distribution. The lateral femoral cutaneous nerve supplies the lateral thigh and is at risk in laparoscopic repair. The femoral and obturator nerves cause motor and anterior or medial thigh features, and the pudendal nerve supplies the perineum, not the groin.`,
    },
    {
      id: 'q8',
      question: `At emergency operation for a strangulated right inguinal hernia, two loops of small bowel are found in the sac. Both appear pink and peristaltic after release of the neck. What is the most important next step?`,
      options: [
        `Draw out and inspect the loop of bowel lying inside the abdomen between the two herniated loops`,
        `Reduce both loops and proceed directly to Lichtenstein repair`,
        `Resect both herniated loops prophylactically`,
        `Close the wound and perform a laparoscopy the next day`,
        `Fashion a defunctioning ileostomy`,
      ],
      correctAnswer: 0,
      explanation: `Two loops in the sac indicate a Maydl hernia (hernia-en-W), in which the intervening loop lying inside the abdomen may be the one that is strangulated, because its blood supply passes through the constricting neck. It must be drawn out and inspected before the hernia is repaired. Simply reducing the visible loops risks leaving gangrenous bowel within the abdomen. Resecting viable bowel is unnecessary, and delayed laparoscopy or a stoma are not justified when the problem can be assessed immediately.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old woman is referred with a reducible lump in the left groin which the referring doctor called an inguinal hernia. Clinically it is uncertain whether it lies above or below the inguinal ligament. Which management is most appropriate according to current international guidance?`,
      options: [
        `Watchful waiting with review in 12 months`,
        `A truss and weight reduction`,
        `Timely repair, with a laparoscopic approach where expertise is available`,
        `Open Bassini repair through an inguinal incision`,
        `Surgery only if an MRI scan confirms femoral hernia`,
      ],
      correctAnswer: 2,
      explanation: `Groin hernias in women are more often femoral than in men, and femoral hernias carry a high strangulation risk. HerniaSurge therefore does not support watchful waiting in women and suggests a laparoscopic approach where expertise exists, because it inspects and covers the femoral canal as well as the inguinal sites. A truss has no place here. A Bassini repair does not deal with a femoral hernia and has higher recurrence. Waiting for MRI confirmation delays treatment unnecessarily when repair is indicated either way.`,
    },
    {
      id: 'q10',
      question: `A 3-year-old Nigerian boy has a soft umbilical swelling with a 1 cm fascial defect that has been present since birth. It reduces easily and has never been painful. His mother asks whether he needs an operation. What is the best advice?`,
      options: [
        `Urgent repair because of the high risk of strangulation`,
        `Strap a coin over the umbilicus until it closes`,
        `Repair with polypropylene mesh at the age of 3 years`,
        `Repair at once because umbilical hernias do not close after the age of 2 years`,
        `Reassure and observe, with repair if it persists beyond about 4–5 years or becomes symptomatic`,
      ],
      correctAnswer: 4,
      explanation: `Infantile umbilical hernias are common in children of African descent, have a low complication rate and usually close spontaneously in early childhood. A small, asymptomatic hernia in a 3-year-old should be observed, with suture repair if it persists beyond about 4–5 years, is large or becomes symptomatic. Strangulation is uncommon, so urgent repair is not needed. Strapping and coins are ineffective and can damage the skin. Mesh is not used in children, and closure can still occur after the age of 2 years.`,
    },
    {
      id: 'q11',
      question: `A 79-year-old thin woman who has lost weight recently presents with small bowel obstruction. She has no abdominal scars and no palpable groin or umbilical hernia. She reports pain down the inner side of her right thigh to the knee, worse when the hip is extended. Which investigation is most likely to confirm the diagnosis?`,
      options: [
        `Barium follow-through`,
        `Ultrasound of the inguinal region`,
        `Upper gastrointestinal endoscopy`,
        `Plain radiograph of the pelvis`,
        `CT scan of the abdomen and pelvis`,
      ],
      correctAnswer: 4,
      explanation: `Small bowel obstruction in an elderly thin woman with no scars and medial thigh pain (the Howship–Romberg sign, from obturator nerve compression) suggests an obturator hernia, which lies deep to pectineus and is rarely palpable. CT of the abdomen and pelvis shows bowel in the obturator canal and confirms obstruction. Barium is contraindicated in suspected strangulation. A groin ultrasound does not image the obturator canal well. Endoscopy is irrelevant, and a plain pelvic film shows only dilated loops without localising the cause.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man undergoes emergency surgery for a strangulated left inguinal hernia. After release of the constriction, a segment of ileum remains dark purple despite 10 minutes in warm packs with oxygen. Which finding best indicates that the segment is non-viable?`,
      options: [
        `Clear straw-coloured fluid in the sac`,
        `Oedema of the bowel wall`,
        `Dull serosa with no peristalsis and no mesenteric pulsation`,
        `A constriction ring that is pale but intact`,
        `Return of pink colour at the edges of the segment`,
      ],
      correctAnswer: 2,
      explanation: `Non-viable bowel has a dull, lustreless serosa, no peristalsis and no pulsation in the adjacent mesenteric vessels, and remains black or dusky purple after warming and oxygenation; it should be resected. Clear straw-coloured sac fluid suggests viable contents, whereas blood-stained or foul fluid suggests ischaemia. Oedema alone occurs with venous congestion of viable bowel. Return of pink colour is a sign of recovery. An intact constriction ring should still be inspected, but pallor alone does not establish non-viability.`,
    },
    {
      id: 'q13',
      question: `A 28-year-old man undergoes laparoscopic totally extraperitoneal (TEP) repair of a right inguinal hernia. Fixation tacks are placed lateral to the testicular vessels and below the iliopubic tract. Postoperatively he has burning pain and numbness over the anterolateral thigh. What is the most likely cause?`,
      options: [
        `Injury to the external iliac artery in the triangle of doom`,
        `Entrapment of nerves in the triangle of pain`,
        `Injury to the corona mortis over the superior pubic ramus`,
        `Ilioinguinal nerve entrapment by the mesh tails`,
        `Ischaemic orchitis from cord dissection`,
      ],
      correctAnswer: 1,
      explanation: `The triangle of pain lies lateral to the testicular vessels and below the iliopubic tract and contains the lateral femoral cutaneous nerve and the femoral branch of the genitofemoral nerve. Tacks placed there cause neuralgia over the anterolateral thigh. The triangle of doom, between the vas and testicular vessels, contains the external iliac vessels, and injury causes bleeding rather than neuralgia. The corona mortis bleeds. There are no mesh tails in TEP, and ischaemic orchitis causes testicular, not thigh, symptoms.`,
    },
    {
      id: 'q14',
      question: `A 47-year-old woman who had a midline laparotomy for typhoid perforation 18 months ago, complicated by wound infection, now has a reducible incisional hernia. CT shows a single midline defect 8 cm wide. She is a non-smoker with a body mass index of 29 kg/m². What is the most appropriate elective repair?`,
      options: [
        `Primary suture repair of the defect with nylon`,
        `Onlay mesh without closure of the defect`,
        `Inlay mesh bridging the defect`,
        `Retromuscular (sublay) mesh with closure of the fascial defect`,
        `Mayo vest-over-pants repair`,
      ],
      correctAnswer: 3,
      explanation: `For an incisional hernia of this width (EHS W2), suture repair alone has a high recurrence rate. Retromuscular sublay mesh with wide overlap, after closure of the fascial defect to restore the midline (the Rives–Stoppa principle), has low recurrence and is widely preferred in open repair. Onlay mesh has higher seroma and wound complication rates. A bridging inlay mesh recurs frequently and is avoided when the defect can be closed. The Mayo repair is a historical umbilical hernia technique with high recurrence.`,
    },
    {
      id: 'q15',
      question: `A surgeon is closing a midline laparotomy in a patient at average risk of incisional hernia. Which closure technique is best supported by randomised trial evidence to reduce incisional hernia?`,
      options: [
        `Continuous slowly absorbable monofilament suture with bites about 5 mm from the edge and about 5 mm apart`,
        `Interrupted rapidly absorbable braided sutures placed 1 cm apart`,
        `Continuous suture with bites at least 1 cm from the edge and 1 cm apart`,
        `Mass closure with tension sutures through skin and muscle`,
        `Separate closure of peritoneum, then fascia, with rapidly absorbable material`,
      ],
      correctAnswer: 0,
      explanation: `The STITCH trial showed that a small-bite technique, with bites about 5 mm from the wound edge and stitches every 5 mm using a slowly absorbable monofilament suture, reduced incisional hernia compared with large bites about 1 cm apart. This also achieves a suture to wound length ratio of at least 4 to 1, whereas rapidly absorbable sutures lose strength before the fascia heals. Tension sutures cause pain and do not prevent hernia, and separate peritoneal closure adds nothing to the strength of the closure.`,
    },
    {
      id: 'q16',
      question: `A 9-month-old boy, born at 32 weeks, has an irreducible right inguinoscrotal swelling for 4 hours. He is irritable but feeding, and the swelling is not red. Gentle taxis after analgesia and sedation reduces it. What is the most appropriate subsequent management?`,
      options: [
        `Discharge with review in 6 months, as most infant hernias close spontaneously`,
        `Immediate herniotomy within the hour, while the tissues are oedematous`,
        `Lichtenstein mesh repair at 2 years of age`,
        `Admit, then herniotomy after about 24–48 hours once oedema settles`,
        `Truss until the child is walking`,
      ],
      correctAnswer: 3,
      explanation: `Inguinal hernias in infants, especially premature infants, have a high risk of incarceration and never close spontaneously. After successful taxis of an incarcerated hernia without strangulation, repair by herniotomy is usually performed after about 24–48 hours, when oedema has subsided and the friable sac is easier to handle, during the same admission. Immediate surgery through oedematous tissue increases complications. Observation confuses this with umbilical hernia. Mesh repair is inappropriate in children, and a truss has no role.`,
    },
    {
      id: 'q17',
      question: `In a large long-standing left inguinoscrotal hernia in a 68-year-old man, the posterior wall of the sac is found at operation to be formed by sigmoid colon. What is the most important technical consideration?`,
      options: [
        `Do not dissect the colon off the sac or excise the sac where the colon forms its wall; reduce it and repair the posterior wall`,
        `Excise the entire sac including the attached colon, with colonic anastomosis`,
        `Transfix and ligate the sac at its neck in the usual way`,
        `Abandon the repair and perform a defunctioning colostomy`,
        `Divide the inferior epigastric vessels to widen the deep ring and reduce the colon`,
      ],
      correctAnswer: 0,
      explanation: `This is a sliding hernia, in which a retroperitoneal viscus, here the sigmoid colon, forms part of the sac wall. The colon must not be stripped off the sac, and the sac must not be transfixed at its neck in the usual way, because this risks injury to the bowel or its blood supply. The sac and colon are reduced, a peritoneal portion is excised only where it is free of the viscus, and the posterior wall is repaired. Resection, colostomy and dividing the epigastric vessels are unnecessary and harmful.`,
    },
    {
      id: 'q18',
      question: `A 37-year-old man in a rural district hospital in Nigeria needs elective repair of a reducible inguinal hernia. Commercial mesh is unavailable and there is no anaesthetist on duty. Which approach is best supported by evidence from sub-Saharan Africa?`,
      options: [
        `Defer surgery until commercial mesh becomes available`,
        `Laparoscopic TEP repair under general anaesthesia`,
        `Lichtenstein repair under local anaesthesia using sterilised low-cost mosquito-net mesh`,
        `Truss until he can travel to a teaching hospital`,
        `Bassini repair under general anaesthesia given by a nurse without anaesthetic training`,
      ],
      correctAnswer: 2,
      explanation: `The randomised trial by Löfgren and colleagues in Uganda showed that sterilised low-cost mosquito-net mesh gave recurrence and complication rates similar to commercial mesh at a fraction of the cost, and Lichtenstein repair under local anaesthesia needs no anaesthetist. Deferring surgery leaves him at risk of strangulation. Laparoscopic repair needs general anaesthesia and equipment that are unavailable. A truss does not prevent strangulation, and general anaesthesia by untrained staff is unsafe.`,
    },
    {
      id: 'q19',
      question: `On the third day after Lichtenstein repair of a large right inguinoscrotal hernia in which the distal sac was dissected completely, a 60-year-old man has a painful, swollen, tender right testis. The cord is thickened and he is afebrile. Doppler ultrasound shows arterial flow in the testis. What is the most likely diagnosis?`,
      options: [
        `Testicular torsion`,
        `Early recurrence of the hernia`,
        `Acute epididymo-orchitis from urinary infection`,
        `Infected scrotal haematoma`,
        `Ischaemic orchitis from venous thrombosis of the pampiniform plexus`,
      ],
      correctAnswer: 4,
      explanation: `Ischaemic orchitis typically appears 2–5 days after repair, especially after extensive dissection of the distal sac of a large inguinoscrotal hernia, and results from thrombosis of the pampiniform plexus; the testis is swollen and tender with preserved arterial flow. It is managed expectantly and may progress to atrophy. Torsion causes absent flow and is rare after repair. Recurrence would produce a reducible swelling with cough impulse. Epididymo-orchitis usually has urinary symptoms and fever, and an infected haematoma is usually fluctuant and febrile.`,
    },
    {
      id: 'q20',
      question: `A 50-year-old woman with alcohol-related cirrhosis and tense ascites has a large umbilical hernia. The overlying skin is thin and shiny with a small area of ulceration, and clear fluid is starting to leak. What is the most important priority in her management?`,
      options: [
        `Immediate elective-style mesh repair without addressing the ascites`,
        `Urgent control of ascites and infection prevention, with repair planned once ascites is controlled or if rupture occurs`,
        `Reassurance and review in 6 months`,
        `Application of a tight abdominal binder over the ulcer`,
        `Diagnostic laparoscopy`,
      ],
      correctAnswer: 1,
      explanation: `Skin thinning, ulceration and leakage over an umbilical hernia in tense ascites herald rupture (Flood syndrome), which carries a high mortality and risk of peritonitis. Priorities are control of ascites (paracentesis, diuretics, consideration of TIPS where available), antibiotics to prevent infection and planned repair once ascites is controlled; emergency repair is needed if rupture or strangulation occurs. Repair with uncontrolled ascites fails and leaks. Reassurance ignores impending rupture. A tight binder over ulcerated skin worsens necrosis, and laparoscopy is not indicated.`,
    },
    {
      id: 'q21',
      question: `A 64-year-old man had a right open Lichtenstein repair 4 years ago and now has a recurrent right inguinal hernia and a new left inguinal hernia. He is fit for general anaesthesia, and an experienced laparoscopic hernia surgeon is available. What is the most appropriate operation?`,
      options: [
        `Laparoscopic bilateral repair (TEP or TAPP)`,
        `Right open Lichtenstein through the previous scar and left open Lichtenstein`,
        `Bilateral Bassini repair`,
        `Right Shouldice repair through the scar and left watchful waiting`,
        `Bilateral open Lichtenstein under local anaesthesia in two stages`,
      ],
      correctAnswer: 0,
      explanation: `HerniaSurge recommends a posterior (laparoscopic) approach for recurrence after an anterior repair, because the surgeon works in an unscarred plane, and laparoscopic repair is suited to bilateral hernias, which can be repaired through the same ports. Re-operating anteriorly through the scar risks nerve and cord injury and higher re-recurrence. Bassini repair has higher recurrence. Watchful waiting is reasonable only for minimally symptomatic primary hernias, not when he is already being operated on, and staged open repairs add risk and recovery time.`,
    },
    {
      id: 'q22',
      question: `A 38-year-old man presents with 3 days of intermittent pain and a tender, poorly defined swelling lateral to the lower part of the right rectus muscle, below the umbilicus. The external oblique is intact on examination and no definite lump can be felt when he is supine. What is the most likely diagnosis?`,
      options: [
        `Epigastric hernia`,
        `Spigelian hernia`,
        `Lumbar hernia of Petit`,
        `Divarication of the recti`,
        `Direct inguinal hernia`,
      ],
      correctAnswer: 1,
      explanation: `A Spigelian hernia emerges through the Spigelian aponeurosis along the linea semilunaris lateral to the rectus, usually in the lower abdomen. It is often interparietal, lying beneath the intact external oblique aponeurosis, so it may be impalpable, presenting as localised pain and tenderness. Ultrasound or CT confirms it, and repair is advised because the neck is narrow. Epigastric hernias are midline above the umbilicus. Lumbar hernias are in the flank. Divarication is a midline ridge without a defect, and a direct hernia lies in the groin.`,
    },
    {
      id: 'q23',
      question: `A 42-year-old man presents 18 hours after onset of a painful, tense, red, irreducible right inguinal hernia with vomiting. Pulse is 118 per minute, blood pressure 96/60 mmHg and temperature 38.4 °C. Which management sequence is most appropriate?`,
      options: [
        `Attempt firm taxis in the emergency room, then elective repair if successful`,
        `Arrange CT, then decide on surgery the next morning`,
        `Resuscitate with intravenous fluids, nasogastric tube, urinary catheter and antibiotics, then operate as soon as he is resuscitated`,
        `Correct all electrolyte abnormalities fully over 24–48 hours before any surgery`,
        `Laparoscopic TEP repair with mesh as a day case`,
      ],
      correctAnswer: 2,
      explanation: `A tense, red, tender, irreducible hernia with fever, tachycardia and hypotension indicates strangulation with sepsis. He needs brisk resuscitation (intravenous crystalloid, nasogastric decompression, catheter and hourly urine output, broad-spectrum antibiotics) and emergency surgery as soon as he is adequately resuscitated, in hours rather than days. Taxis is contraindicated with signs of strangulation. Waiting for CT or for complete correction of electrolytes delays surgery while the bowel dies. A day-case laparoscopic mesh repair is inappropriate in a septic patient.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old woman at 24 weeks of gestation notices a soft, bluish swelling in the right groin that appears on standing, has a fluid thrill on coughing and disappears on lying down. Which investigation and management are most appropriate?`,
      options: [
        `Emergency groin exploration`,
        `CT of the abdomen and pelvis, then repair`,
        `Elective Lichtenstein repair in the third trimester`,
        `Laparoscopic TAPP repair at once`,
        `Ultrasound with Doppler to confirm round ligament varicosity, with conservative management`,
      ],
      correctAnswer: 4,
      explanation: `Round ligament varicosities are a recognised cause of a soft groin swelling in pregnancy that mimics inguinal hernia; a bluish colour and a fluid thrill on coughing suggest a venous cause. Doppler ultrasound confirms the diagnosis without radiation, and the varicosities resolve after delivery, so management is conservative. Emergency exploration and laparoscopic repair are unnecessary and expose mother and fetus to avoidable risk. CT involves radiation. Even a true uncomplicated hernia in pregnancy is usually repaired after delivery rather than in the third trimester.`,
    },
    {
      id: 'q25',
      question: `During an emergency repair of a strangulated right femoral hernia in a 70-year-old woman, the neck is too tight to reduce the bowel. The surgeon incises the medial boundary of the femoral ring and brisk arterial bleeding occurs. Which vessel is most likely to have been injured?`,
      options: [
        `Inferior epigastric artery`,
        `Femoral artery`,
        `An abnormal obturator artery running along the free edge of the lacunar ligament`,
        `Deep circumflex iliac artery`,
        `Superficial external pudendal artery`,
      ],
      correctAnswer: 2,
      explanation: `The medial boundary of the femoral ring is the lacunar (Gimbernat) ligament. In a minority of people an abnormal obturator artery, arising from the inferior epigastric artery, runs along its free edge and can be divided when the ligament is incised to release a strangulated femoral hernia, causing brisk bleeding. The femoral artery lies lateral to the femoral vein, away from the medial edge. The inferior epigastric artery lies above the ring, and the deep circumflex iliac and superficial external pudendal arteries are not related to the lacunar ligament.`,
    },
  ],
};

export default article;
