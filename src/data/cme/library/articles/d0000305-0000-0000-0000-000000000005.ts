import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Abdominal Wall Hernias: Classification and Surgical Management",
  overview: `A hernia is one of the first surgical diagnoses a student learns to make and one of the commonest operations a surgeon will ever perform. More than 20 million groin hernia repairs are done worldwide every year, and in Nigerian teaching and district hospitals hernia repair is the bread and butter of every general surgical list. Yet the subject is anything but trivial. Hernias kill when they strangulate, they cripple when repairs leave chronic pain, and they return when repairs are done badly. In our setting many patients present late, with huge inguinoscrotal hernias that have been tolerated for decades, or as emergencies with obstructed or gangrenous bowel, because elective surgery was unaffordable, unavailable or feared.

This lecture is written for final-year medical students on the Surgery 3 posting and for surgical residents preparing for the WACS and NPMCN Part I and Part II examinations. It begins with definitions and the vocabulary of hernia surgery, followed by epidemiology and risk factors, and then the surgical anatomy of the abdominal wall and groin, because every step of every repair is applied anatomy. Classification is set out in tables: by site, by clinical state (reducible, irreducible, obstructed, strangulated), by the Nyhus and European Hernia Society systems, and by the eponymous special types that examiners love.

The clinical half of the lecture covers examination of the groin and abdominal wall, the differential diagnosis of a groin lump, and the limited but important role of imaging. Management is presented as decision algorithms: who should be operated on and when, when watchful waiting is reasonable, and how to choose between tissue repair, open mesh repair and laparoscopic repair. The operative principles of herniotomy, the Bassini, Shouldice and Lichtenstein repairs, the TEP and TAPP approaches, femoral hernia repair, and the emergency operation for a strangulated hernia are described step by step. Primary ventral hernias (umbilical, paraumbilical, epigastric, Spigelian, obturator and lumbar) and incisional hernia, including its prevention by correct abdominal closure and its repair by sublay mesh and component separation, follow. The lecture closes with complications, special groups (children, women, pregnancy, the elderly and the cirrhotic patient) and the practice of hernia surgery where resources are limited.`,
  learningObjectives: [
    "Define a hernia and its component parts, and distinguish reducible, irreducible, obstructed, incarcerated and strangulated hernias using clinical criteria.",
    "Describe the surgical anatomy of the inguinal canal, the myopectineal orifice, Hesselbach's triangle and the femoral canal, and use it to explain the course of indirect, direct and femoral hernias and the hazards of repair.",
    "Classify groin and ventral hernias using site-based, Nyhus and European Hernia Society systems, and recognise the special types (sliding, Richter's, Littré's, Amyand's, de Garengeot's, Maydl's and pantaloon hernias).",
    "Examine a patient with a groin or abdominal wall swelling, construct a differential diagnosis and select imaging appropriately when the diagnosis is uncertain.",
    "Plan elective management of inguinal, femoral, umbilical and incisional hernias, including the indications for watchful waiting, tissue repair, open mesh repair and laparoscopic repair.",
    "Manage an obstructed or strangulated hernia from resuscitation through operation, including assessment of bowel viability and the use of mesh in a contaminated field.",
    "Recognise, prevent and treat the complications of hernia surgery, particularly recurrence, chronic postoperative inguinal pain, mesh infection and ischaemic orchitis.",
    "Adapt hernia management to children, women, pregnancy, the elderly, patients with cirrhosis and resource-limited settings."
  ],
  sections: [
    {
      title: "Definitions and the Language of Hernia Surgery",
      content: `A **hernia** is the protrusion of a viscus, or part of a viscus, through an abnormal opening in the wall of the cavity that normally contains it. The definition is general: there are hernias of the brain through the foramen magnum and of the lung through the chest wall, but in surgical practice the word usually means an **abdominal wall hernia**, a protrusion of abdominal contents through a defect in the musculoaponeurotic wall. Internal hernias (through the foramen of Winslow, paraduodenal fossae or mesenteric defects) and hiatus hernias are different entities and are not covered here.

Precise vocabulary matters, because the words decide the urgency of treatment and are tested in every examination.`,
      subsections: [
        {
          title: "Parts of a hernia",
          content: `- **Defect (neck)**: the opening in the abdominal wall through which the hernia passes. Its width, not the size of the sac, largely determines the risk of strangulation: narrow rigid necks (femoral, small umbilical) are dangerous, wide necks (most direct inguinal and many incisional hernias) rarely strangulate.
- **Sac**: a diverticulum of parietal peritoneum lining the hernia, with a neck, body and fundus. Direct and incisional hernias may have poorly defined sacs; sliding hernias have a sac wall partly formed by a viscus.
- **Coverings**: the layers of the abdominal wall stretched over the sac. In an indirect inguinal hernia these are the coverings of the spermatic cord.
- **Contents**: commonly omentum (an **omentocele**) or small bowel (an **enterocele**), but also colon, appendix, bladder, ovary, fallopian tube, Meckel's diverticulum or fluid.`
        },
        {
          title: "Clinical states of a hernia",
          content: `| State | Definition | Key clinical findings | Urgency |
|---|---|---|---|
| Reducible | Contents return to the abdomen spontaneously or with gentle pressure | Cough impulse, disappears on lying | Elective |
| Irreducible (incarcerated) | Contents cannot be returned, usually from adhesions or a narrow neck, but blood supply intact | Non-tender or mildly tender, no cough impulse, no systemic upset | Urgent; early elective if chronic |
| Obstructed | Irreducible hernia containing bowel whose lumen is occluded, blood supply still intact | Colicky pain, vomiting, distension, absolute constipation; tense lump | Emergency |
| Strangulated | Blood supply to the contents is compromised; ischaemia progresses to gangrene | Severe constant pain, tense, tender, red or dusky skin, fever, tachycardia, peritonism | Emergency, operate within hours |
| Inflamed | Inflammation of contents within the sac (appendicitis, Meckel's diverticulitis) | Tender, red, may mimic strangulation | Emergency |

The terms "incarcerated" and "irreducible" are often used interchangeably. Some authors use incarceration specifically for faecal loading of colon in a sac. In practice what matters is whether the contents are obstructed or ischaemic. An obstructed hernia becomes strangulated if left untreated: venous return is impeded first, oedema increases the pressure in the sac, arterial inflow then fails, and the bowel becomes gangrenous and perforates. Translocation of bacteria and toxins through the ischaemic wall explains why these patients become septic before perforation.`
        }
      ]
    },
    {
      title: "Epidemiology, Aetiology and Risk Factors",
      content: `Abdominal wall hernias are common at every age. Inguinal hernias make up roughly three quarters of all abdominal wall hernias. A widely quoted English population study estimated the lifetime risk of inguinal hernia repair at about 27% for men and 3% for women. Groin hernias show a bimodal age distribution, with a peak in infancy (indirect hernias from a patent processus vaginalis) and a second rising curve from middle age onwards (both direct and indirect hernias).`,
      subsections: [
        {
          title: "Global pattern by hernia type",
          content: `- **Inguinal hernia**: the commonest hernia in both sexes. Men are affected about eight to ten times more often than women. Indirect hernias outnumber direct hernias overall and in both sexes (direct hernias become proportionately more frequent in older men and are rare in women), and the right side is affected more often than the left, attributed to later descent of the right testis and later closure of the right processus vaginalis.
- **Femoral hernia**: only a small fraction of groin hernias (a few per cent), but much more common in women than men, especially older, multiparous women. Even in women, inguinal hernia is still commoner than femoral hernia. This is a classic examination trap.
- **Umbilical hernia in children**: very common, and markedly more common in children of African descent than in white children. Most close spontaneously in early childhood.
- **Paraumbilical hernia in adults**: commoner in women, with obesity and multiparity as the main associations.
- **Incisional hernia**: develops after a substantial proportion of midline laparotomies, with incidence rising for years after surgery; reported rates vary widely with follow-up and method of detection, and are highest after emergency surgery, wound infection and in obese patients.`
        },
        {
          title: "Nigeria and West Africa",
          content: `Data from Nigeria and neighbouring countries are drawn mainly from hospital series and a few community surveys rather than national registries, so precise prevalence figures should be quoted with caution. Several consistent observations emerge from West African surgical practice and published series:

- Groin hernia is among the commonest elective general surgical operations, and the backlog of unrepaired hernias in rural communities is large.
- Patients often present late, with large or giant inguinoscrotal hernias, sometimes reaching the knee, and with higher proportions of irreducible and complicated hernias than in high-income settings.
- In many Nigerian and West African series, obstructed external hernias have been among the leading causes of adult mechanical intestinal obstruction, alongside adhesions, reflecting the burden of unrepaired groin hernias.
- Umbilical hernia in children is extremely common, and is culturally sometimes treated with coin strapping or other folk methods, which do not help and may cause skin injury.
- Cost, distance, fear of surgery and limited surgical workforce are the major barriers. Low-cost mesh and task-sharing programmes have been evaluated in sub-Saharan Africa with encouraging results.`
        },
        {
          title: "Aetiology and risk factors",
          content: `Hernias result from an imbalance between the strength of the abdominal wall and the pressure within the abdomen.

| Category | Factors | Mechanism |
|---|---|---|
| Congenital | Patent processus vaginalis, prematurity, undescended testis, umbilical ring defects | Pre-formed sac or weak ring |
| Connective tissue | Family history, Ehlers–Danlos and Marfan syndromes, abdominal aortic aneurysm | Abnormal collagen (lower type I to type III ratio) |
| Acquired weakness | Age, smoking, obesity, malnutrition, previous incisions, denervation of muscles | Reduced collagen quality and muscle tone |
| Raised intra-abdominal pressure | Chronic cough (COPD, tuberculosis), bladder outflow obstruction (prostatism, urethral stricture), constipation, heavy lifting, pregnancy, ascites, peritoneal dialysis | Repeated stress on weak areas |
| Wound factors (incisional) | Wound infection, poor closure technique, emergency surgery, steroids, jaundice, uraemia | Failure of fascial healing |

A hernia appearing for the first time in an older patient should prompt a search for a cause of raised intra-abdominal pressure: chronic cough, prostatism, constipation or ascites. Occasionally a new hernia is the first sign of an intra-abdominal malignancy with ascites or a colonic tumour causing straining.`
        }
      ]
    },
    {
      title: "Surgical Anatomy of the Abdominal Wall and Groin",
      content: `Hernia surgery is applied anatomy. The surgeon must be able to see the groin from the front (the anterior or open view) and from behind (the posterior or laparoscopic view), and must know where the nerves and vessels lie that are at risk in each.`,
      subsections: [
        {
          title: "Layers of the anterior abdominal wall",
          content: `From superficial to deep, the anterolateral wall consists of skin, superficial fascia (fatty Camper's and membranous Scarpa's layers), external oblique, internal oblique, transversus abdominis, transversalis fascia, extraperitoneal fat and parietal peritoneum. In the midline the aponeuroses of the three flat muscles interdigitate to form the **linea alba**, and they enclose the rectus abdominis muscles in the **rectus sheath**.

Above the **arcuate line** (usually about a third of the way from the umbilicus to the pubis), the rectus sheath has anterior and posterior lamellae. Below the arcuate line all aponeuroses pass in front of the rectus, so the posterior rectus muscle lies directly on transversalis fascia. The **Spigelian (semilunar) line** of Spieghel marks the transition from the muscle fibres of transversus abdominis to its aponeurosis, and the **Spigelian aponeurosis** is the band of transversus and internal oblique aponeurosis between this line and the lateral border of the rectus sheath. Spigelian hernias occur through this aponeurosis, mostly below the umbilicus, where it is widest and is not backed by a posterior rectus sheath.

The anterior abdominal wall is supplied by the lower six thoracic nerves (T7–T12) and L1, running between the internal oblique and transversus. Lateral incisions that divide several of these nerves can denervate the rectus and cause a bulge that mimics an incisional hernia.`
        },
        {
          title: "The inguinal canal",
          content: `The inguinal canal is an oblique passage about 4 cm long in the adult, running from the deep ring downwards and medially to the superficial ring, just above the medial half of the inguinal ligament. It transmits the spermatic cord in men and the round ligament of the uterus in women, together with the ilioinguinal nerve.

| Boundary | Structures |
|---|---|
| Anterior wall | External oblique aponeurosis throughout; internal oblique laterally |
| Posterior wall | Transversalis fascia throughout; conjoint tendon medially |
| Roof | Arching fibres of internal oblique and transversus abdominis |
| Floor | Inguinal ligament, with the lacunar ligament medially |

- The **deep (internal) ring** is a defect in the transversalis fascia about 1–2 cm above the midpoint of the inguinal ligament, immediately lateral to the inferior epigastric vessels.
- The **superficial (external) ring** is a triangular defect in the external oblique aponeurosis, above and medial to the pubic tubercle.
- **Contents of the spermatic cord**: vas deferens, testicular artery, artery to the vas, cremasteric artery, pampiniform plexus, lymphatics, genital branch of the genitofemoral nerve, sympathetic fibres and the remnant of the processus vaginalis. Its three coverings are external spermatic fascia, cremaster and internal spermatic fascia.

The canal resists herniation through its obliquity, the shutter action of the arching muscles that contract and lower the roof on coughing, and the sphincter-like action at the deep ring. These mechanisms are weakened in older age and are bypassed entirely in infants, in whom the deep and superficial rings almost overlie each other.`
        },
        {
          title: "Hesselbach's triangle and the myopectineal orifice",
          content: `**Hesselbach's (inguinal) triangle** is bounded medially by the lateral border of rectus abdominis, laterally by the inferior epigastric vessels and inferiorly by the inguinal ligament. Direct hernias bulge through its floor, the transversalis fascia, medial to the inferior epigastric vessels. Indirect hernias pass through the deep ring, lateral to these vessels.

The French surgeon Fruchaud described the **myopectineal orifice**, the single weak area through which all groin hernias pass. It is bounded superiorly by the arching internal oblique and transversus abdominis, medially by the rectus and its sheath, laterally by the iliopsoas and inferiorly by the pecten pubis (Cooper's ligament). The inguinal ligament and iliopubic tract divide it into an upper part (inguinal hernias) and a lower part (femoral hernia). The concept is the basis of preperitoneal and laparoscopic repair: a mesh placed behind the muscles covers the whole orifice and therefore protects against direct, indirect and femoral hernias at once.`
        },
        {
          title: "The femoral canal",
          content: `The femoral sheath is a downward funnel of transversalis and iliac fascia around the upper femoral vessels. It has three compartments: lateral (femoral artery), intermediate (femoral vein) and medial (the **femoral canal**), which contains fat, lymphatics and the lymph node of Cloquet. The femoral canal is about 1.5 cm long and its upper opening, the **femoral ring**, has rigid boundaries:

- Anteriorly: the inguinal ligament.
- Posteriorly: the pectineal (Cooper's) ligament over the superior pubic ramus.
- Medially: the lacunar ligament.
- Laterally: the femoral vein.

These unyielding boundaries explain why femoral hernias are so prone to strangulation, and why the lacunar ligament may need to be incised to release a tight neck. An abnormal obturator artery arising from the inferior epigastric artery, or a venous anastomosis between the two systems, crosses Cooper's ligament near the lacunar ligament in a proportion of people. This **corona mortis** can bleed briskly when the lacunar ligament is cut blindly.`
        },
        {
          title: "Nerves and vessels at risk in groin repair",
          content: `| Structure | Course | Risk and consequence |
|---|---|---|
| Ilioinguinal nerve (L1) | On the cord within the canal, exits the superficial ring | Division or entrapment causes numbness or neuropathic pain over the groin, root of penis or labium |
| Iliohypogastric nerve (L1) | Between external and internal oblique, above the canal | Caught in sutures fixing the upper mesh edge |
| Genital branch of genitofemoral (L1–L2) | Within the cord, with the cremasteric vessels | Pain radiating to the scrotum; cremaster weakness |
| Lateral femoral cutaneous nerve, femoral branch of genitofemoral, femoral nerve | Lateral to the gonadal vessels below the iliopubic tract | Laparoscopic tacks here cause severe pain (the **triangle of pain**) |
| External iliac artery and vein | Between the vas medially and gonadal vessels laterally | Catastrophic bleeding from tacks or dissection (the **triangle of doom**) |
| Corona mortis | Across Cooper's ligament | Bleeding when the lacunar ligament is cut |
| Testicular vessels and pampiniform plexus | In the cord | Ischaemic orchitis and atrophy from dissection of the cord |

In laparoscopic repair, tacks or staples must never be placed below the iliopubic tract lateral to the cord structures, or between the vas and the gonadal vessels.`
        }
      ]
    },
    {
      title: "Classification of Abdominal Wall Hernias",
      content: `Hernias are classified by site, by clinical state (see the first section), by anatomical subtype, and by the content or configuration of the sac. Classification systems for groin and ventral hernias allow surgeons to compare like with like in audit and research, and they are favourite questions in the Part I and Part II examinations.`,
      subsections: [
        {
          title: "Classification by site",
          content: `| Group | Hernia | Site of defect |
|---|---|---|
| Groin | Indirect inguinal | Deep ring, lateral to inferior epigastric vessels |
| Groin | Direct inguinal | Hesselbach's triangle, medial to inferior epigastric vessels |
| Groin | Femoral | Femoral ring, below the inguinal ligament |
| Anterior midline | Epigastric | Linea alba between xiphoid and umbilicus |
| Anterior midline | Umbilical (infantile) | Umbilical ring |
| Anterior midline | Paraumbilical (adult) | Linea alba just above or below the umbilicus |
| Lateral anterior | Spigelian | Spigelian aponeurosis, lateral rectus border |
| Posterior | Lumbar (superior and inferior) | Grynfeltt's and Petit's triangles |
| Pelvic | Obturator | Obturator canal |
| Pelvic | Sciatic and perineal | Greater or lesser sciatic foramen; pelvic floor |
| Acquired | Incisional, parastomal, port-site | Previous incision or stoma |`
        },
        {
          title: "Nyhus classification of groin hernia",
          content: `The Nyhus classification grades groin hernias according to the state of the deep ring and the posterior wall, which determine the type of repair needed.

| Type | Description |
|---|---|
| I | Indirect hernia with a normal deep ring (typical paediatric hernia) |
| II | Indirect hernia with a dilated deep ring but intact posterior wall |
| IIIA | Direct hernia |
| IIIB | Indirect hernia large enough to destroy the posterior wall, including sliding and pantaloon hernias |
| IIIC | Femoral hernia |
| IV | Recurrent hernia: A direct, B indirect, C femoral, D combined |`
        },
        {
          title: "European Hernia Society groin classification",
          content: `The EHS groin classification (Miserez and colleagues, 2007) is simple and suited to intraoperative recording. It records whether the hernia is primary (**P**) or recurrent (**R**), its location as lateral (**L**, indirect), medial (**M**, direct) or femoral (**F**), and the size of the defect measured against the index finger, taken as about 1.5 cm.

| Size grade | Meaning |
|---|---|
| 0 | No hernia detectable at that site |
| 1 | Defect up to one finger (about 1.5 cm) |
| 2 | Defect up to two fingers (about 3 cm) |
| 3 | Defect more than two fingers (over 3 cm) |
| x | Not investigated |

For example, a primary indirect hernia with a 2.5 cm deep ring and no direct component would be recorded as P, L2, M0, F0.`
        },
        {
          title: "Special types of hernia",
          content: `| Name | Definition | Clinical importance |
|---|---|---|
| Sliding hernia | A viscus (caecum on the right, sigmoid colon on the left, bladder in either) forms part of the wall of the sac | Risk of injuring the viscus when opening or excising the sac; do not try to separate the viscus from the sac |
| Pantaloon (saddle-bag) hernia | Combined direct and indirect sacs straddling the inferior epigastric vessels | Both components must be repaired; a missed component recurs |
| Richter's hernia | Only part of the circumference of the bowel wall (antimesenteric border) is trapped | Strangulation and perforation can occur without intestinal obstruction; common in femoral and port-site hernias |
| Littré's hernia | Sac contains a Meckel's diverticulum | May present as an inflamed or strangulated hernia without obstruction |
| Amyand's hernia | Appendix in an inguinal hernia sac | Appendicectomy if inflamed; avoid mesh if contaminated |
| de Garengeot's hernia | Appendix in a femoral hernia sac | Usually found at operation for a "strangulated femoral hernia" |
| Maydl's hernia (hernia en W) | Two loops of bowel in the sac, with the intervening loop inside the abdomen | The intra-abdominal middle loop may strangulate unseen; always inspect it |
| Interparietal hernia | Sac lies between layers of the abdominal wall | Spigelian is the classic example; may be impalpable |
| Reduction en masse | Sac and contents are pushed back together, still constricted at the neck | Symptoms persist after an apparently successful reduction |`
        },
        {
          title: "EHS classification of ventral hernias",
          content: `The European Hernia Society classification (Muysoms and colleagues, 2009) separates primary ventral hernias from incisional hernias.

**Primary ventral hernias** are described by location (midline: epigastric or umbilical; lateral: Spigelian or lumbar) and by width of the defect: small (under 2 cm), medium (2–4 cm) and large (over 4 cm).

**Incisional hernias** are described by location, width, length and whether recurrent.

| Code | Zone | Boundaries |
|---|---|---|
| M1 | Subxiphoid | From the xiphoid to 3 cm below it |
| M2 | Epigastric | From 3 cm below the xiphoid to 3 cm above the umbilicus |
| M3 | Umbilical | From 3 cm above to 3 cm below the umbilicus |
| M4 | Infraumbilical | From 3 cm below the umbilicus to 3 cm above the pubis |
| M5 | Suprapubic | From the pubic bone to 3 cm above it |
| L1 | Subcostal | Lateral to the rectus sheath, between the costal margin and a line 3 cm above the umbilicus |
| L2 | Flank | Lateral to the rectus sheath, within 3 cm above and below the umbilicus |
| L3 | Iliac | Lateral to the rectus sheath, between a line 3 cm below the umbilicus and the groin |
| L4 | Lumbar | Laterodorsal, behind the anterior axillary line |

| Width grade | Defect width |
|---|---|
| W1 | Under 4 cm |
| W2 | 4–10 cm |
| W3 | Over 10 cm |

Width is the largest horizontal distance between the fascial edges, measured clinically, on CT or at operation; with multiple defects it is measured between the most lateral edges.`
        }
      ]
    },
    {
      title: "Clinical Assessment of a Groin or Abdominal Wall Lump",
      content: `Most hernias are diagnosed on history and examination alone. The examination should answer five questions: is this a hernia, which hernia is it, is it reducible, is it complicated, and is there a cause or a coexisting condition that will alter management?`,
      subsections: [
        {
          title: "History",
          content: `- Duration, onset (spontaneous, after strain or after an operation) and progression of the swelling.
- Whether it reduces on lying down and reappears on standing, coughing or straining.
- Pain: a dragging ache at the end of the day is typical; sudden severe pain suggests obstruction or strangulation.
- Symptoms of intestinal obstruction: colicky pain, vomiting, distension, absolute constipation.
- Causes of raised intra-abdominal pressure: chronic cough, haemoptysis or weight loss (consider tuberculosis or malignancy), prostatic symptoms, constipation, change of bowel habit, abdominal distension.
- Previous hernia repair (side, technique, mesh) or previous abdominal surgery.
- Occupation and functional demands, comorbidity (cardiorespiratory disease, diabetes, sickle cell disease, cirrhosis), anticoagulants and smoking, all of which influence the timing and type of repair.`
        },
        {
          title: "Examination of the groin",
          content: `Examine the patient standing first, then lying, and always examine both groins, the scrotum and the abdomen.

1. Inspect standing: note the site and shape of the lump, its relation to the scrotum and any visible cough impulse.
2. Palpate from the side of the patient with the examining hand on the lump; ask the patient to cough and feel for an expansile impulse.
3. Decide whether you can get above the swelling. An inguinoscrotal swelling you cannot get above arises from the abdomen (a hernia); one you can get above is scrotal (hydrocele, varicocele, testicular or epididymal mass).
4. Locate the neck in relation to the pubic tubercle: inguinal hernias emerge above and medial to it, femoral hernias below and lateral to it.
5. With the patient lying, ask the patient to reduce the hernia and note the direction of reduction: upwards, laterally and backwards for an indirect hernia, straight backwards for a direct hernia.
6. Deep ring occlusion test: after reduction, press over the deep ring (about 1–2 cm above the midpoint of the inguinal ligament) and ask the patient to cough. If the hernia is controlled, it is probably indirect; if it bulges medially, it is probably direct.
7. Examine the testes, the contralateral groin, the abdomen (masses, ascites, distended bladder), the chest and, where relevant, the prostate.

Clinical differentiation of direct from indirect hernia is unreliable, even in experienced hands, and it does not change the repair in adults. The distinction that does matter clinically is inguinal versus femoral, because femoral hernias need prompt repair.`
        },
        {
          title: "Distinguishing the common groin hernias",
          content: `| Feature | Indirect inguinal | Direct inguinal | Femoral |
|---|---|---|---|
| Typical patient | Any age, including infants and young men | Older men, rare in women | Older women |
| Neck position | Above and medial to pubic tubercle | Above and medial to pubic tubercle | Below and lateral to pubic tubercle |
| Descent into scrotum | Common | Rare | Never (turns up over the inguinal ligament) |
| Shape | Oblique, pear-shaped | Globular, symmetrical bulge | Small, firm, often irreducible |
| Reduction | Upwards, laterally and backwards | Straight backwards | Often irreducible |
| Deep ring occlusion | Controls the hernia | Does not control it | Not applicable |
| Risk of strangulation | Moderate | Low (wide neck) | High (narrow rigid neck) |`
        },
        {
          title: "Differential diagnosis of a groin lump",
          content: `| Diagnosis | Distinguishing features |
|---|---|
| Hydrocele | Scrotal; can get above it; transilluminates; testis often impalpable within it |
| Encysted hydrocele of the cord or canal of Nuck | Smooth, moves with traction on the testis; transilluminates; no cough impulse |
| Lymphadenopathy | Often multiple, firm; look for infection or malignancy in the drainage area (leg, perineum, anal canal) |
| Saphena varix | Soft, below and lateral to the pubic tubercle, cough thrill, disappears on lying; varicose veins elsewhere |
| Femoral artery aneurysm | Expansile pulsation, bruit |
| Psoas abscess | Lateral to the femoral vessels, fluctuant, associated with spinal tuberculosis; flexion deformity of the hip |
| Ectopic or undescended testis | Empty scrotum on that side |
| Lipoma of the cord | Soft, no cough impulse; often found at operation |
| Round ligament varicosities | Pregnancy; soft, disappear on lying |
| Groin abscess or hidradenitis | Inflamed, tender, skin involvement |

Lymphatic filariasis with lymph scrotum, and hydrocele from filarial infection, are additional considerations in endemic areas of Nigeria.`
        },
        {
          title: "Examination for ventral and incisional hernia",
          content: `- Inspect with the patient standing and lying, and ask the patient to raise the head and shoulders off the couch, which tenses the recti and makes ventral defects visible.
- Palpate the fascial edges and measure the defect width, which is more useful than the size of the bulge.
- Note the state of the overlying skin: thinning, ulceration, intertrigo and scars.
- Distinguish **divarication (diastasis) of the recti** from a true hernia: diastasis is a midline ridge on raising the head, with an intact linea alba that is merely widened, and no defined fascial ring; it does not strangulate and does not usually need surgery.
- In incisional hernia estimate whether the contents can be reduced and whether the patient has **loss of domain**, where a large volume of viscera lives permanently outside the abdominal cavity.`
        }
      ]
    },
    {
      title: "Investigations and Preoperative Assessment",
      content: `Investigations are not needed to diagnose a typical, clinically obvious groin hernia. Imaging is reserved for diagnostic uncertainty, occult hernias, complex ventral hernias and suspected complications.`,
      subsections: [
        {
          title: "Imaging and its interpretation",
          content: `| Investigation | Use | Interpretation and limitations |
|---|---|---|
| Ultrasound (dynamic, with Valsalva) | First-line for a suspected occult groin hernia, an uncertain groin lump, or a small ventral defect; differentiates hydrocele, lymph node, lipoma | Operator dependent; very useful in experienced hands and widely available in Nigeria; can show the defect, contents and movement on straining |
| CT abdomen and pelvis | Complex or recurrent incisional hernia, loss of domain, suspected strangulation or obstruction, obturator and Spigelian hernias, obese patients | Shows defect width, contents, other defects, and signs of ischaemia (bowel wall thickening, poor enhancement, free fluid, mesenteric stranding); CT is the investigation of choice for obturator hernia |
| MRI (dynamic) | Occult groin hernia with negative ultrasound; groin pain in athletes | High sensitivity, costly and limited availability |
| Herniography | Historical | Invasive, largely abandoned |
| Plain abdominal X-ray | Suspected obstruction | Dilated small bowel loops, sometimes gas in the hernia; does not diagnose the hernia |

HerniaSurge advises ultrasound as the first imaging test when a groin hernia is suspected but not confirmed clinically, with dynamic MRI as the next step, and CT as an alternative particularly for complex cases.`
        },
        {
          title: "Preoperative assessment",
          content: `- **Bloods**: full blood count, and electrolytes, urea and creatinine in older patients or those with comorbidity. Haemoglobin genotype is commonly checked in Nigerian practice where it influences anaesthetic care. Blood glucose in diabetics.
- **Emergency cases**: full blood count (leucocytosis), electrolytes and renal function (dehydration, acute kidney injury), arterial blood gas or venous lactate (a raised lactate suggests ischaemic bowel but a normal value does not exclude it), group and save or cross-match.
- **Cardiorespiratory**: ECG in older patients or those with cardiac history; chest X-ray when there is chronic cough (consider tuberculosis).
- **Urinary**: assess for prostatic obstruction in older men; severe bladder outflow obstruction should be treated before or alongside elective repair, because straining causes recurrence and the patient is at risk of postoperative retention.
- **Optimisation**: stop smoking at least four weeks before elective repair of large ventral hernias; aim for weight reduction in obese patients with elective incisional hernias; control diabetes (HbA1c targets vary between units).`
        }
      ]
    },
    {
      title: "Decision-Making in Elective Inguinal Hernia",
      content: `The decision for most patients with an inguinal hernia is not whether a hernia exists but whether, when and how to repair it. The international HerniaSurge guidelines (2018) provide the best synthesis of evidence and are the reference point for modern practice.`,
      subsections: [
        {
          title: "Who needs repair, and when",
          content: `- **Symptomatic inguinal hernia in adults**: surgical repair is recommended.
- **Asymptomatic or minimally symptomatic inguinal hernia in men**: watchful waiting is a safe option. In a large North American randomised trial (Fitzgibbons and colleagues, JAMA 2006), acute incarceration in men managed by watchful waiting was rare (about 1.8 per 1,000 patient-years). However, many patients develop symptoms and cross over to surgery; long-term follow-up (Fitzgibbons and colleagues, Annals of Surgery 2013) estimated that about two-thirds had crossed over by ten years, with higher crossover in men over 65, and the commonest reason for crossing over was pain. Watchful waiting is therefore a reasonable choice, not an obligation, and patients must understand the warning symptoms of incarceration.
- **Women**: groin hernias should be repaired, because femoral hernias are more common in women and are often misdiagnosed as inguinal.
- **Femoral hernia**: repair promptly, even if asymptomatic.
- **Children**: repair all inguinal hernias promptly, since the risk of incarceration is high, especially in infants.
- **Irreducible hernia**: a recently irreducible hernia warrants urgent surgery. A long-standing irreducible hernia without symptoms of obstruction should be repaired on the next available list.

In a Nigerian setting the case for watchful waiting is weaker than in high-income countries. The safety of watchful waiting rests on rapid access to emergency surgery if incarceration occurs. Where a patient lives far from a hospital, cannot afford an emergency operation or would delay presentation, elective repair is usually the safer recommendation.`
        },
        {
          title: "Choosing the repair",
          content: `| Clinical situation | Recommended approach (HerniaSurge, adapted) |
|---|---|
| Primary unilateral hernia in a man | Mesh repair: Lichtenstein or laparo-endoscopic (TEP/TAPP), depending on expertise and resources |
| Bilateral hernias | Laparo-endoscopic repair preferred where expertise exists |
| Recurrence after open anterior repair | Posterior (laparo-endoscopic) repair, avoiding the scarred anterior field |
| Recurrence after posterior repair | Open anterior (Lichtenstein) repair |
| Women | Laparo-endoscopic repair preferred, which allows the femoral canal to be inspected and covered; if open, consider a preperitoneal approach or careful exploration of the femoral canal |
| Mesh not acceptable or unavailable | Shouldice repair is the best-evidenced tissue repair; Desarda repair is an alternative |
| Children and adolescents with a normal posterior wall | Herniotomy alone (no repair of the posterior wall) |
| Patients unfit for general anaesthesia | Open repair under local anaesthesia |

Mesh repair reduces recurrence compared with tissue repair and is the standard of care for adult inguinal hernias. Laparo-endoscopic repair results in less postoperative pain, less chronic pain and faster return to activity, at the cost of general anaesthesia, equipment, operating time and a long learning curve. Where laparoscopic expertise is limited, as in many Nigerian hospitals, a well-performed Lichtenstein repair under local anaesthesia is an excellent operation.`
        },
        {
          title: "Anaesthesia and antibiotic prophylaxis",
          content: `Open inguinal hernia repair can be done under local, regional (spinal) or general anaesthesia. Local anaesthesia is safe, cheap, allows day-case discharge, avoids urinary retention associated with spinal anaesthesia, and lets the patient cough on the table to test the repair. HerniaSurge recommends local anaesthesia for open repair of primary reducible unilateral hernias where the surgeon is experienced with it.

Typical maximum doses for infiltration are **lidocaine 3 mg/kg plain (about 200 mg in an average adult) or 7 mg/kg with adrenaline (up to 500 mg)**, and **bupivacaine 2 mg/kg (about 150 mg)**; reference sources differ slightly, so follow the local formulary, reduce doses in the frail and elderly, and remember that toxicity is additive when agents are mixed, so each drug's share of its own maximum must be counted. Calculate the permitted dose before infiltrating, and have lipid emulsion available where local anaesthetic is used in large volumes. A common technique combines a field block of the ilioinguinal and iliohypogastric nerves medial to the anterior superior iliac spine with layered infiltration of the incision, the external oblique aponeurosis, the region of the pubic tubercle and the neck of the sac.

Routine antibiotic prophylaxis is not required for open mesh repair in low-risk patients in a setting with low wound infection rates, but it is recommended where infection rates are high or patients have risk factors (diabetes, obesity, immunosuppression, recurrent or long operations). A single dose of **cefazolin 2 g IV** (3 g if body weight is 120 kg or more) within 60 minutes of incision is commonly used. Many Nigerian units give a single prophylactic dose for all mesh repairs, which is reasonable given local wound infection rates.`
        }
      ]
    },
    {
      title: "Operative Techniques for Inguinal Hernia",
      content: `Every inguinal hernia operation has three elements: dealing with the sac (herniotomy), dealing with the defect in the posterior wall (herniorrhaphy with sutures or hernioplasty with mesh), and preserving the structures of the cord and the nerves. The common operations are described below.`,
      subsections: [
        {
          title: "Herniotomy",
          content: `Herniotomy is excision or closure of the sac at its neck without repair of the posterior wall. It is the complete operation for indirect hernia in children and adolescents, whose problem is a patent processus vaginalis rather than a weak wall, and it is a component of every adult indirect hernia repair.

In infants the canal is very short, so the sac is reached through a small skin crease incision, often without opening the external oblique. The sac lies anteromedial to the cord. It is separated carefully from the vas and vessels (which must be handled minimally, never grasped with forceps), twisted to reduce contents, transfixed and ligated at the deep ring where the extraperitoneal fat is seen, and the distal part is left open to prevent hydrocele. The testis is pulled back into the scrotum at the end to avoid iatrogenic ascent.`
        },
        {
          title: "Tissue (non-mesh) repairs",
          content: `| Repair | Principle | Current place |
|---|---|---|
| Bassini | Conjoint tendon and transversalis fascia sutured to the inguinal ligament with interrupted non-absorbable sutures after opening the posterior wall | Historical landmark; original technique included opening the transversalis fascia, often omitted in "modified Bassini" repairs, which have higher recurrence |
| Shouldice | Posterior wall opened and repaired in four overlapping layers with continuous monofilament sutures | Best tissue repair when performed by experts; option when mesh is declined or unavailable |
| McVay (Cooper's ligament) | Transversus aponeurotic arch sutured to Cooper's ligament medially, with a relaxing incision in the anterior rectus sheath | Repairs both inguinal and femoral defects; used in contaminated fields; tension causes pain |
| Desarda | A strip of external oblique aponeurosis, still attached at both ends, sutured to the inguinal ligament and internal oblique to form a new posterior wall | Simple tissue repair without tension; evidence still developing |
| Darn repair | Nylon darn across the defect | Still performed in some units; less standardised |

All tissue repairs that pull structures together under tension have higher recurrence rates than tension-free mesh repairs. Their value today lies in contaminated fields, when mesh is unavailable or declined, and in young patients with small indirect hernias where a tissue repair may suffice.`
        },
        {
          title: "Lichtenstein tension-free mesh repair",
          content: `The Lichtenstein repair is the most widely performed open inguinal hernia repair in the world, and residents should be able to describe it step by step.

1. Make a skin incision of about 5–7 cm in the line of the skin crease or just above and parallel to the medial part of the inguinal ligament, ending over the pubic tubercle.
2. Divide the superficial fascia, ligate the superficial epigastric vessels, and open the external oblique aponeurosis in the line of its fibres through the superficial ring.
3. Identify and preserve the ilioinguinal nerve, and the iliohypogastric nerve beneath the upper flap.
4. Mobilise the cord off the pubic tubercle and encircle it, taking a small strip of cremaster with the cord only when needed; preserve the genital branch of the genitofemoral nerve if possible.
5. Indirect sac: separate it from the cord to the deep ring, open it if contents need inspection, reduce the contents and either invert it or transfix and excise it at its neck. Direct sac: invert it behind the transversalis fascia with an absorbable imbricating suture.
6. Tailor a polypropylene mesh, typically about 7 by 15 cm, rounding its medial end, and lay it on the posterior wall so that it overlaps the pubic tubercle by about 2 cm.
7. Fix the inferior edge to the shelving edge of the inguinal ligament with a continuous non-absorbable monofilament suture, from the pubic tubercle (taking the tissue over the bone, not the periosteum) to beyond the deep ring.
8. Slit the lateral end of the mesh to create two tails that encircle the cord; cross and suture them to each other and to the inguinal ligament to recreate a snug new deep ring that admits the tip of a finger.
9. Fix the upper edge to the internal oblique aponeurosis with a few interrupted sutures, avoiding the iliohypogastric nerve, leaving the mesh slightly lax (domed) so that it does not come under tension when the patient stands.
10. Return the cord, close the external oblique over it, then close the subcutaneous tissue and skin.

The key principles are wide overlap (especially medially over the pubic tubercle and laterally beyond the deep ring), no tension, and nerve preservation. Recurrence after Lichtenstein repair is commonly most frequent at the pubic tubercle, where overlap was inadequate.`
        },
        {
          title: "Other open mesh repairs",
          content: `- **Plug and patch**: a cone-shaped plug in the defect plus an onlay patch. Effective but with more foreign material and concerns about plug migration and pain.
- **Open preperitoneal repairs** (for example the transinguinal preperitoneal technique and Kugel type repairs): a mesh is placed behind the transversalis fascia through an open incision, covering the whole myopectineal orifice. Useful for recurrent and femoral hernias in units without laparoscopy.
- **Prolene hernia system**: a bilayer device placing mesh both in front of and behind the posterior wall.

None has convincingly outperformed Lichtenstein in randomised trials for primary hernia, and Lichtenstein remains the open benchmark.`
        },
        {
          title: "Laparo-endoscopic repair: TEP and TAPP",
          content: `| Feature | TEP (totally extraperitoneal) | TAPP (transabdominal preperitoneal) |
|---|---|---|
| Access | Preperitoneal space created with a balloon or telescope, without entering the peritoneal cavity | Laparoscopy, then a peritoneal flap is raised to reach the preperitoneal space |
| Advantages | No intraperitoneal entry; less risk of visceral injury and port-site hernia | Wider view, diagnoses the contralateral side, easier anatomy for learners; useful after lower abdominal surgery |
| Disadvantages | Small working space, steeper learning curve; difficult after preperitoneal surgery or prostatectomy | Intraperitoneal entry; the peritoneal flap must be closed to avoid bowel contact with mesh and internal herniation |
| Mesh | Large flat mesh (typically about 10 by 15 cm) covering the myopectineal orifice | Same |

The essential steps in both are to identify the landmarks (inferior epigastric vessels, pubic symphysis, Cooper's ligament, iliopubic tract, vas, gonadal vessels), to reduce the direct and indirect sacs, to "parietalise" the cord structures by dissecting the peritoneum off them far enough proximally that the mesh lies flat, and to place a large mesh covering the direct, indirect and femoral spaces. Fixation is often limited or avoided and, if used, is confined to Cooper's ligament and above the iliopubic tract medial and lateral to the epigastric vessels, never in the triangles of doom or pain.`
        },
        {
          title: "Giant inguinoscrotal hernia",
          content: `Giant inguinoscrotal hernias, extending well below the midpoint of the inner thigh, are common in Nigerian practice and present special problems.

- Contents may have lost the right of domain; forced reduction raises intra-abdominal pressure, splints the diaphragm and can cause respiratory compromise or abdominal compartment syndrome.
- The scrotal skin is redundant and often thickened; the cord is stretched and the posterior wall destroyed.
- Preoperative preparation includes chest physiotherapy, treatment of cough, weight reduction where possible and, in selected cases, progressive preoperative pneumoperitoneum or botulinum toxin to the lateral muscles to expand the abdominal cavity.
- At operation, a combined approach with a lower midline laparotomy to reduce contents, and sometimes resection of chronically incarcerated omentum, may be needed. Mesh repair of the large defect is required. Postoperative scrotal haematoma and seroma are common; drains and scrotal support help.`
        }
      ]
    },
    {
      title: "Femoral Hernia",
      content: `A femoral hernia passes through the femoral ring into the femoral canal and emerges in the thigh through the saphenous opening, where it may then turn upwards over the inguinal ligament. It is a hernia of older women, but it does occur in men and occasionally in children. It is frequently misdiagnosed as an inguinal hernia or a lymph node, and it is the groin hernia most likely to present as an emergency.`,
      subsections: [
        {
          title: "Clinical features and natural history",
          content: `- A small, firm, often irreducible swelling below and lateral to the pubic tubercle, in the upper medial thigh.
- The sac is often covered by a thick layer of extraperitoneal fat (the femoral pseudosac), so the lump may feel like a lymph node and the cough impulse may be absent.
- Because the neck is narrow and rigid, strangulation is common. In a frequently cited study of groin hernias (Gallegos and colleagues, 1991), the cumulative probability of strangulation for femoral hernias was over 20% at three months and over 40% at 21 months after diagnosis, far higher than for inguinal hernias.
- Richter's hernia is particularly associated with the femoral canal; the patient may present with a tender groin lump and vomiting but without complete obstruction.
- Any woman with small bowel obstruction should have her femoral canals examined carefully, and so should any thin older woman with unexplained vomiting.`
        },
        {
          title: "Operative approaches",
          content: `| Approach | Description | Advantages | Disadvantages |
|---|---|---|---|
| Low (Lockwood, infra-inguinal) | Incision below the inguinal ligament over the swelling; sac dissected, opened, contents reduced, sac ligated; canal closed by suturing inguinal ligament to pectineal ligament or with a mesh plug | Simple, local anaesthesia, elective uncomplicated cases | Poor access if bowel needs resection; risk of compressing the femoral vein |
| High (Lotheissen, transinguinal) | Through the inguinal canal, opening the posterior wall to reach the femoral ring from above | Access to both inguinal and femoral defects; resection possible | Disrupts the inguinal canal and may cause an inguinal hernia |
| McEvedy (high extraperitoneal) | Vertical or oblique incision over the lateral rectus, preperitoneal approach to the femoral ring | Excellent access for strangulated hernia; bowel resection through the same incision | Larger incision, more wound complications |
| Laparo-endoscopic (TEP/TAPP) | Preperitoneal mesh covering the femoral ring | Ideal for elective repair, especially in women; covers all groin defects | Requires expertise; less suited to strangulation with gangrenous bowel |
| Laparotomy | Lower midline | When the diagnosis is unclear or the bowel is gangrenous and cannot be delivered | Highest morbidity |

When the neck is tight, the constricting ring may be released by incising the lacunar ligament medially, being aware of the corona mortis. The femoral vein lies immediately lateral and must not be narrowed by the repair: when closing the ring with sutures between the inguinal and pectineal ligaments, the lateral stitch should leave room for the vein.`
        }
      ]
    },
    {
      title: "The Obstructed and Strangulated Hernia",
      content: `The complicated hernia is a surgical emergency with a mortality that rises with delay, age and the need for bowel resection. In Nigeria, emergency hernia surgery often takes place at night, in older patients who have been unwell for days, with limited access to critical care. Clear protocols save lives.`,
      subsections: [
        {
          title: "Recognising strangulation",
          content: `Features that suggest strangulation rather than simple irreducibility:

- Severe, constant pain in the hernia, often following a period of colicky pain.
- A tense, tender, irreducible lump without a cough impulse.
- Overlying erythema, oedema or discolouration of the skin (a late sign).
- Systemic features: fever, tachycardia, hypotension, oliguria.
- Features of intestinal obstruction, unless the hernia is a Richter's or contains only omentum.
- Raised white cell count and lactate, and metabolic acidosis on blood gases (supportive but neither sensitive nor specific).

No combination of clinical or laboratory findings reliably excludes ischaemic bowel. When in doubt, operate.`
        },
        {
          title: "Is reduction by taxis ever appropriate?",
          content: `Taxis is gentle manual reduction of an irreducible hernia. It is appropriate in limited circumstances:

- **Children** with an incarcerated inguinal hernia and no signs of strangulation: sedation, analgesia and gentle sustained pressure succeed in most cases. Herniotomy is then performed after a short interval (commonly 24–48 hours) to allow tissue oedema to settle, or earlier according to local practice.
- **Adults** with a recently incarcerated hernia, no signs of strangulation and no obstruction may have a single gentle attempt, followed by observation and early surgery on the same admission.

Taxis is contraindicated when there are signs of strangulation, peritonitis or prolonged obstruction. Forceful reduction risks returning gangrenous bowel to the abdomen, rupturing bowel, or reducing the sac en masse with the bowel still constricted at the neck. A patient whose pain or obstruction persists after an apparently successful reduction must be explored.`
        },
        {
          title: "Emergency management algorithm",
          content: `1. Resuscitate: secure IV access, take bloods (FBC, electrolytes, urea, creatinine, lactate, group and cross-match), and give crystalloid guided by heart rate, blood pressure and urine output.
2. Pass a nasogastric tube to decompress the stomach if the patient is vomiting or distended, and insert a urinary catheter to monitor output.
3. Give analgesia, and broad-spectrum antibiotics if strangulation or perforation is suspected (for example a cephalosporin with metronidazole, according to local protocols).
4. Obtain consent for possible bowel resection, stoma and laparotomy.
5. Operate as soon as resuscitation has corrected hypovolaemia; do not let imaging delay surgery in an obviously strangulated external hernia.
6. At operation, open the sac before dividing the constricting neck, so that the contents cannot slip back unseen, and send sac fluid for culture if it is turbid or foul.
7. Assess viability and resect non-viable bowel; repair the defect; close the wound appropriately.
8. Continue postoperative fluids, thromboprophylaxis, chest physiotherapy and early mobilisation; watch for anastomotic leak, wound sepsis and respiratory complications.`
        },
        {
          title: "Assessing bowel viability",
          content: `| Viable bowel | Non-viable bowel |
|---|---|
| Pink or recovering colour after release | Black, dark green or grey, does not improve |
| Shiny serosa | Dull, lustreless serosa |
| Visible peristalsis | No peristalsis |
| Pulsation in the mesenteric vessels | No mesenteric pulsation; thrombosed veins |
| Bleeding from cut edges | No bleeding |
| Firm, healthy wall | Thin, friable or flaccid wall; foul smell |

When viability is uncertain, release the constriction, wrap the bowel in warm saline packs and ask the anaesthetist to increase the inspired oxygen, then reassess after about 10 minutes. Constriction rings at the sites of compression must be inspected carefully; if a ring is doubtful it can be invaginated with seromuscular sutures. Non-viable bowel is resected with a primary anastomosis when the patient is stable and the bowel is healthy, or exteriorised as a stoma when the patient is unstable or peritoneal soiling is severe. In a Maydl's hernia, the intra-abdominal loop must be inspected. Non-viable omentum is simply excised.`
        },
        {
          title: "Mesh in the emergency setting",
          content: `- In an emergency repair without bowel resection or contamination, synthetic mesh can be used with infection rates comparable to elective repair, and HerniaSurge supports mesh repair in this situation.
- In clean-contaminated cases (bowel resection without gross spillage), synthetic mesh has been used with acceptable outcomes in several studies, but practice varies and many surgeons prefer a tissue repair.
- In contaminated or dirty fields (perforation, gross pus, faecal soiling), synthetic mesh is generally avoided. A tissue repair (Shouldice, Bassini, McVay or Desarda) or a delayed mesh repair is chosen, accepting a higher recurrence risk. Biological and biosynthetic meshes are rarely available in Nigeria and their benefit is debated.
- Laparoscopic approaches to incarcerated groin hernias are possible in experienced hands and allow viability to be assessed after reduction.`
        }
      ]
    },
    {
      title: "Primary Ventral and Uncommon Hernias",
      content: `Primary ventral hernias occur without a previous incision. They include umbilical, paraumbilical, epigastric and Spigelian hernias, and the uncommon lumbar and pelvic hernias.`,
      subsections: [
        {
          title: "Umbilical hernia in children",
          content: `Infantile umbilical hernia results from incomplete closure of the umbilical ring and appears in the first weeks of life, protruding on crying. It is very common in Nigerian children.

- Most close spontaneously by about 4–5 years of age; strangulation is rare.
- Strapping and coin application do not speed closure and can damage the skin; parents should be reassured.
- Indications for repair: persistence beyond about 4–5 years (some surgeons operate from 3 years for larger defects), a very large defect unlikely to close (some use a defect above about 1.5–2 cm as a guide), incarceration or strangulation, or symptoms.
- Repair is through a curved infraumbilical incision, with the sac separated from the umbilical skin and the fascial defect closed with interrupted or continuous sutures. Mesh is not used in children. Redundant "proboscoid" umbilical skin can be reshaped by umbilicoplasty.`
        },
        {
          title: "Umbilical and paraumbilical hernia in adults",
          content: `In adults the defect is usually in the linea alba adjacent to the umbilicus (paraumbilical), and the sac often contains omentum or bowel. Unlike in children, the neck is often narrow and fibrous, and incarceration and strangulation are relatively common, particularly in obese women and in patients with ascites.

The joint European and Americas Hernia Society guideline (Henriksen and colleagues, 2020) recommends:

- Mesh repair for defects of 1 cm or more, because mesh reduces recurrence compared with suture repair.
- Suture repair may be considered for very small defects (under 1 cm).
- A flat mesh in the preperitoneal or retromuscular plane is preferred, with an overlap of about 3 cm beyond the defect edges for open repair; onlay mesh has more wound complications.
- Laparoscopic repair (intraperitoneal onlay mesh or preperitoneal techniques) may be considered for larger defects or patients at high risk of wound infection, such as the obese.
- Diastasis of the recti alone does not require repair; a coexisting hernia should be repaired with attention to the diastasis.

The old Mayo "vest over pants" overlapping repair is no longer recommended, because it has higher recurrence than mesh repair.`
        },
        {
          title: "Epigastric hernia",
          content: `Epigastric hernias protrude through small defects in the linea alba between the xiphoid and the umbilicus, often containing only extraperitoneal fat. They are frequently multiple and may be surprisingly painful for their size. The examiner should exclude peptic ulcer or gallbladder disease before attributing upper abdominal pain to a small epigastric hernia. Repair follows the same principles as umbilical hernia; multiple defects or coexisting diastasis may favour a longer incision or laparoscopic repair.`
        },
        {
          title: "Spigelian hernia",
          content: `- Occurs through the Spigelian aponeurosis, most often in the lower abdomen near the arcuate line ("Spigelian hernia belt").
- Typically interparietal: the sac lies beneath the intact external oblique aponeurosis, so it may be impalpable and present only with localised pain or intermittent obstruction.
- The narrow neck makes incarceration common.
- Diagnosis is by ultrasound or CT, which show the defect and its contents.
- Repair is open (with direct closure or preperitoneal mesh) or laparoscopic, which is ideal both for diagnosis and for placing mesh.`
        },
        {
          title: "Lumbar and pelvic hernias",
          content: `| Hernia | Anatomy | Features | Treatment |
|---|---|---|---|
| Inferior lumbar (Petit) | Triangle bounded by iliac crest, latissimus dorsi and external oblique | Swelling above the iliac crest posteriorly | Mesh repair, open or laparoscopic |
| Superior lumbar (Grynfeltt) | Triangle bounded by the 12th rib, internal oblique and erector spinae/quadratus lumborum | More common than Petit's; may follow flank incisions or trauma | Mesh repair |
| Obturator | Through the obturator canal alongside the obturator nerve and vessels | Thin, elderly, multiparous women; small bowel obstruction; pain along the medial thigh to the knee (Howship–Romberg sign); often Richter's type; rarely palpable except on vaginal or rectal examination | CT diagnosis; laparotomy or laparoscopy, reduction, closure or mesh plug |
| Sciatic and perineal | Through the sciatic foramina or pelvic floor | Rare; perineal hernias may follow abdominoperineal resection | Specialist repair |

Obturator hernia carries high mortality because of delayed diagnosis in frail patients. CT of the pelvis is the key to the diagnosis in an elderly woman with unexplained small bowel obstruction.`
        }
      ]
    },
    {
      title: "Incisional Hernia: Prevention and Repair",
      content: `Incisional hernia is a hernia through a scar, most commonly after midline laparotomy. Most appear within the first few years after the operation but they continue to develop for many years. They range from small asymptomatic defects to giant hernias with loss of domain and skin breakdown. Prevention, through correct closure of the abdomen, is far more effective than repair.`,
      subsections: [
        {
          title: "Risk factors",
          content: `| Patient factors | Operative factors | Postoperative factors |
|---|---|---|
| Obesity | Midline incision | Surgical site infection (the strongest single risk factor) |
| Smoking | Emergency operation | Chest infection and coughing |
| Diabetes, malnutrition, jaundice, uraemia | Large bites and rapidly absorbable sutures | Abdominal distension, ileus |
| Steroids and chemotherapy | Excess suture tension | Early return to heavy work (debated) |
| Abdominal aortic aneurysm, connective tissue disorders | Fascial dehiscence (burst abdomen) | Repeated laparotomy |
| Male sex, older age | Previous incisions, stomas | |`
        },
        {
          title: "Preventing incisional hernia",
          content: `The European Hernia Society guideline on closure of abdominal wall incisions (Muysoms and colleagues, 2015) recommends:

- Avoid a midline incision where an alternative (transverse, paramedian, off-midline extraction site) is suitable.
- Close elective midline incisions with a **continuous, slowly absorbable monofilament suture**, using a **small bites** technique, taking only the aponeurosis.
- Aim for a suture length to wound length ratio of at least 4:1.

The STITCH randomised trial (Deerenberg and colleagues, Lancet 2015) compared small bites (about 5 mm from the fascial edge and 5 mm apart) with large bites (about 1 cm from the edge and 1 cm apart) and showed a significant reduction in incisional hernia at one year with small bites (about 13% versus 21%), without more wound complications.

The PRIMA trial (Jairam and colleagues, Lancet 2017) showed that prophylactic mesh, in the onlay or sublay position, reduced incisional hernia after midline laparotomy in high-risk patients (abdominal aortic aneurysm or body mass index of 27 or more). At two years, incisional hernia occurred in roughly 30% after primary suture alone, 13% with onlay mesh and 18% with sublay mesh; onlay was more effective than sublay in this trial, at the cost of more seromas. Prophylactic mesh is considered in selected high-risk patients, including at stoma sites, but it is not routine practice in most Nigerian units.`
        },
        {
          title: "Planning the repair",
          content: `- **Indications**: symptomatic hernias, enlarging hernias, narrow-necked hernias with risk of incarceration, skin thinning or ulceration. Small asymptomatic hernias in frail patients may be observed with an abdominal binder.
- **Optimisation**: stopping smoking, weight reduction, glycaemic control, treatment of cough and constipation, nutrition. Many centres will not perform elective complex repair in active smokers or in patients with very high body mass index.
- **CT** defines defect width, additional defects, contents, muscle quality and loss of domain. Loss of domain has been defined in several ways, for example by a ratio of hernia sac volume to abdominal cavity volume of roughly 20–25% or more, and it predicts difficulty closing the abdomen and respiratory complications.
- **Adjuncts for large hernias**: preoperative **botulinum toxin A** injected into the lateral abdominal muscles, usually several weeks before surgery, relaxes and lengthens them and facilitates fascial closure. **Progressive preoperative pneumoperitoneum** gradually expands the abdominal cavity over one to two weeks and adapts the diaphragm to the returning viscera.`
        },
        {
          title: "Mesh positions",
          content: `| Position | Description | Advantages | Disadvantages |
|---|---|---|---|
| Onlay | On the anterior rectus sheath, over the closed defect | Technically simple | Large skin flaps, more seroma and wound infection; mesh exposed if the wound breaks down |
| Inlay | Bridging the defect, sutured to the edges | Used when fascia cannot be closed | Highest recurrence; avoid where possible |
| Sublay (retromuscular) | Behind the rectus muscle, on the posterior sheath (Rives–Stoppa) | Lowest recurrence and good protection of mesh from infection; widely regarded as the preferred open position | More dissection; requires knowledge of the posterior sheath and linea semilunaris |
| Preperitoneal | Between transversalis fascia and peritoneum | Similar benefits to sublay | Peritoneum may tear |
| Intraperitoneal (IPOM) | Inside the abdomen, against the peritoneum, usually laparoscopic | Avoids large wounds; good for obese patients | Needs coated (anti-adhesive) mesh, fixation tacks cause pain, risk of adhesion and fistula; expensive |

The principles of mesh repair are wide overlap beyond the defect (commonly at least 5 cm in all directions), restoration of the linea alba by closing the fascia over or in front of the mesh where possible, and placement in a well-vascularised plane away from the skin.`
        },
        {
          title: "Component separation",
          content: `When the fascial edges cannot be brought together without excessive tension, component separation techniques release the lateral abdominal wall to allow medial advancement of the rectus complex.

- **Anterior component separation** (Ramirez, 1990): the external oblique aponeurosis is divided longitudinally just lateral to the linea semilunaris, and the external oblique is separated from the internal oblique, allowing several centimetres of medial advancement of each rectus at the umbilical level. The large subcutaneous flaps it originally required caused high rates of skin necrosis and infection; perforator-sparing and endoscopic modifications reduce this.
- **Posterior component separation with transversus abdominis release (TAR)** (Novitsky and colleagues, 2012): the retrorectus plane is developed, the posterior rectus sheath is incised medial to the linea semilunaris, and the transversus abdominis muscle is divided to enter the plane between transversalis fascia and transversus. This creates a very large retromuscular space for a wide sublay mesh, without subcutaneous flaps.

These are major operations for complex hernias and should be performed by surgeons trained in abdominal wall reconstruction. Postoperative concerns include raised intra-abdominal pressure, respiratory compromise, seroma, wound infection and, rarely, abdominal compartment syndrome; bladder pressure monitoring and airway pressures guide management after closure of large defects.`
        },
        {
          title: "Parastomal hernia",
          content: `Parastomal hernia occurs alongside a stoma and is so common after end colostomy that some regard it as almost inevitable with long follow-up. It causes appliance leakage, skin problems, pain and sometimes obstruction. Prevention by a prophylactic mesh at the time of a permanent end colostomy has been studied extensively with conflicting results: the European Hernia Society guideline (2018) suggested prophylactic mesh on the basis of earlier small trials, but later, larger randomised trials did not confirm a clear benefit, so practice varies and the question is not settled. Repair options include relocation of the stoma, local suture repair (high recurrence) and mesh repair by the keyhole or Sugarbaker techniques, usually laparoscopic. In resource-limited settings a well-fitted stoma support belt is often the practical solution.`
        }
      ]
    },
    {
      title: "Complications of Hernia Surgery",
      content: `Most hernia repairs are uneventful, but complications are common enough that every surgeon must prevent, recognise and manage them, and patients must be warned about them during consent.`,
      subsections: [
        {
          title: "Early complications",
          content: `| Complication | Features | Prevention and management |
|---|---|---|
| Haematoma (wound or scrotal) | Swelling, bruising, pain; more common with anticoagulation and large indirect sacs | Careful haemostasis, especially of the distal sac; most resolve; evacuate if large or expanding |
| Seroma | Fluid collection in the old sac space or under flaps, often mistaken for early recurrence | Usually resolves; aspirate only if symptomatic, because aspiration risks infection |
| Urinary retention | Older men, spinal anaesthesia, large volumes of IV fluid, opioids | Local anaesthesia, limited fluids; catheterise if needed |
| Wound infection | Erythema, discharge, fever | Asepsis, prophylaxis when indicated; superficial infection is treated with drainage and antibiotics without removing mesh |
| Ischaemic orchitis | Painful, swollen, hard testis two to five days after surgery, usually from thrombosis of the pampiniform venous plexus | Minimise dissection of the cord, avoid excising distal sacs in the scrotum; treat with analgesia and support; may progress to testicular atrophy |
| Injury to vas, bladder or bowel | Recognised at operation or as a fistula or peritonitis later | Careful identification of structures, especially in sliding hernias; immediate repair |
| Nerve injury | Numbness in the territory of the ilioinguinal nerve | Identify and preserve nerves |`
        },
        {
          title: "Recurrence",
          content: `Recurrence rates after mesh repair are low in experienced hands, and mesh reduces recurrence compared with tissue repair by around half or more in systematic reviews. Recurrence is caused by technical factors (inadequate mesh overlap, particularly at the pubic tubercle; missed hernia components; a mesh that is too small or that folds or migrates; tension), patient factors (smoking, obesity, connective tissue disorders, persistent raised intra-abdominal pressure) and wound infection.

Recurrent hernias should be repaired through a different, unscarred plane: posteriorly after anterior repair, and anteriorly after posterior repair. A recurrent hernia in a woman should raise the possibility of a missed femoral hernia.`
        },
        {
          title: "Chronic postoperative inguinal pain",
          content: `Chronic postoperative inguinal pain is pain persisting for more than three months after repair. Around one in ten patients report some persistent pain after inguinal hernia repair, and a smaller proportion (a few per cent) have pain that interferes with daily activities. It is now regarded as a more important outcome than recurrence.

- **Risk factors**: young age, female sex, severe preoperative pain, severe early postoperative pain, recurrent hernia repair and open rather than laparo-endoscopic repair.
- **Types**: neuropathic pain (burning, shooting, with sensory change in a nerve territory), nociceptive pain (from inflammation or mesh), and visceral or ejaculatory pain (from the vas or cord).
- **Prevention**: identify and handle the ilioinguinal, iliohypogastric and genital nerves carefully; avoid including nerves in sutures; consider laparo-endoscopic repair for those at high risk.
- **Management**: a multidisciplinary approach with analgesics, neuropathic agents, nerve blocks and, after an adequate period of conservative treatment, operative options such as triple neurectomy and mesh removal in a specialist centre.`
        },
        {
          title: "Mesh complications",
          content: `- **Mesh infection**: deep infection involving the mesh presents with a persistent discharging sinus or abscess, sometimes months or years after surgery. Lightweight, large-pore monofilament polypropylene meshes can often be salvaged by drainage and antibiotics, whereas multifilament or laminar (ePTFE) meshes usually need removal.
- **Mesh migration and erosion**: rare, particularly with plugs and intraperitoneal mesh; can cause fistula into bowel or bladder.
- **Adhesions and fistula**: a risk with intraperitoneal uncoated mesh, which should never be placed in contact with bowel.
- **Shrinkage and meshoma**: a folded, contracted mesh mass can cause pain and recurrence.`
        },
        {
          title: "Postoperative care, recovery and prognosis",
          content: `- **Day surgery**: most elective open and laparo-endoscopic inguinal repairs in fit adults can be done as day cases. Discharge criteria are adequate analgesia, ability to walk and passing urine; men at risk of retention should void before leaving.
- **Analgesia**: regular paracetamol with a short course of a non-steroidal anti-inflammatory drug, if not contraindicated, is usually enough after repair under local anaesthesia; long-acting local anaesthetic infiltration at the end of the operation reduces early pain.
- **Activity**: HerniaSurge advises that patients return to normal activities, including work and exercise, as soon as pain allows, and that routine restriction of lifting for weeks after mesh repair is not supported by evidence. Driving is resumed when the patient can perform an emergency stop without pain.
- **Follow-up**: a wound review at about one to two weeks is sufficient for most; patients are told to return for persistent pain, a new lump, discharge from the wound or testicular swelling.
- **Prognosis after elective repair**: mortality is very low and most patients are pain-free and back to work within a few weeks. Recurrence after mesh repair in experienced hands is in the low single figures per cent, while chronic pain affecting daily life occurs in a few per cent.
- **Prognosis after emergency repair**: mortality and morbidity are many times higher than after elective repair, particularly when bowel is resected and in the elderly, which is the central argument for timely elective repair in our setting.
- **Incisional hernia repair**: recurrence after complex ventral repair is substantially higher than after groin repair and rises with defect size, smoking, obesity and surgical site infection; recurrence after a recurrent repair is higher still.`
        },
        {
          title: "Groin pain in athletes",
          content: `Long-standing groin pain in sportsmen (footballers in particular) without a palpable hernia is sometimes called a "sports hernia" or "sportsman's groin". The preferred modern term, from the Doha agreement (2015), is **inguinal-related groin pain**, one of several clinical entities alongside adductor-related, iliopsoas-related and pubic-related pain. It is not a true hernia in most cases.

- Diagnosis is clinical, supported by dynamic ultrasound or MRI to exclude an occult hernia and other causes such as adductor tendinopathy, osteitis pubis and hip pathology (femoroacetabular impingement).
- Initial management is conservative, with physiotherapy and graded rehabilitation for at least two to three months.
- Surgery (laparo-endoscopic mesh reinforcement of the posterior wall, or open repair with or without release of the genital branch of the genitofemoral nerve) is reserved for persistent symptoms in a specialist setting.`
        }
      ]
    },
    {
      title: "Special Groups and Resource-Limited Practice",
      content: `Hernias in children, women, pregnant women, the elderly and patients with cirrhosis each require modification of the standard approach. Much of the surgical care of hernias in Nigeria also takes place in settings with limited theatre capacity, limited laparoscopic equipment and high costs to patients.`,
      subsections: [
        {
          title: "Children",
          content: `- Paediatric inguinal hernia is almost always indirect, due to a patent processus vaginalis. It is commoner in boys, on the right, and in preterm infants, in whom bilateral hernias are frequent.
- Incarceration risk is highest in infancy, so repair should not be delayed; preterm infants are often repaired before discharge from the neonatal unit, with attention to the risk of postoperative apnoea.
- Herniotomy alone is the correct operation; mesh and posterior wall repair are not used.
- A communicating hydrocele in an infant is managed like a hernia if it persists beyond about 1–2 years of age.
- Routine contralateral exploration is debated; laparoscopic herniotomy allows inspection of the contralateral ring.
- In girls, an ovary may be found in the sac; in a girl with bilateral inguinal hernias containing gonads, consider complete androgen insensitivity syndrome.
- Umbilical hernia: see the previous section; most close spontaneously.`
        },
        {
          title: "Women and pregnancy",
          content: `- In women with a groin hernia, femoral hernia must be actively excluded; HerniaSurge recommends laparo-endoscopic repair, which allows inspection of the femoral canal, and recommends against watchful waiting.
- **Pregnancy**: umbilical and inguinal hernias may appear or enlarge. Round ligament varicosities mimic inguinal hernias and resolve after delivery; ultrasound distinguishes them. Elective repair is usually deferred until after delivery, as many symptoms improve and the risk of incarceration in pregnancy is low; emergency repair is performed if incarceration or strangulation occurs, with obstetric involvement. When a woman plans further pregnancies, the timing of elective ventral hernia repair should be discussed, because subsequent pregnancy increases recurrence risk.`
        },
        {
          title: "The elderly and the cirrhotic patient",
          content: `- **Elderly**: emergency hernia surgery in the elderly carries much higher mortality than elective repair, so frail patients with symptomatic hernias benefit from elective repair under local anaesthesia rather than watchful waiting until they present as emergencies. Look for causes of raised intra-abdominal pressure.
- **Cirrhosis with ascites**: umbilical hernias are common and may ulcerate, leak ascitic fluid or rupture (Flood syndrome), which is a surgical emergency with high mortality. Elective repair should be undertaken after control of ascites with diuretics, paracentesis or, in specialist centres, a transjugular intrahepatic portosystemic shunt, ideally in conjunction with hepatologists. Uncontrolled ascites causes recurrence and wound leaks. Child–Pugh and MELD scores help estimate operative risk.`
        },
        {
          title: "Hernia surgery in resource-limited settings",
          content: `- **Local anaesthesia** for open inguinal hernia repair reduces cost, avoids dependence on an anaesthetist for every case and allows day surgery.
- **Low-cost mesh**: commercial meshes are expensive for many Nigerian patients. A randomised trial in Uganda (Löfgren and colleagues, NEJM 2016) found that sterilised polyethylene mosquito-net mesh gave outcomes similar to commercial mesh in Lichtenstein repair at one year, without a difference in recurrence or complications. Such mesh must be cut, packed and sterilised by a validated, documented protocol taken from the published programmes; heat tolerance varies with the polymer and the netting, so a unit should not improvise its own method or substitute an untested fabric.
- **Task-sharing**: trained non-specialist doctors and associate clinicians have performed mesh repairs with good outcomes in several sub-Saharan African programmes, under supervision and audit.
- **Surgical camps and outreach** reduce backlogs of giant hernias but require proper follow-up arrangements.
- **Tissue repairs** (Shouldice, Desarda) remain valid when mesh is unavailable, and in contaminated emergency cases.
- **Early elective repair** is preferable to watchful waiting where access to emergency surgery is uncertain.
- **Audit**: every unit should record its hernia operations, emergency rates, recurrence and wound infection, and use classification systems such as the EHS groin classification.`
        }
      ]
    }
  ],
  keyPoints: [
    "A hernia is the protrusion of a viscus or part of a viscus through an abnormal opening in the wall of its containing cavity; the size and rigidity of the neck, not the size of the sac, determine the risk of strangulation.",
    "Inguinal hernia is the commonest hernia in both men and women; femoral hernia is relatively more common in women but is still less common than inguinal hernia in women.",
    "Indirect inguinal hernias pass through the deep ring lateral to the inferior epigastric vessels; direct hernias bulge through Hesselbach's triangle medial to them.",
    "Inguinal hernias emerge above and medial to the pubic tubercle; femoral hernias emerge below and lateral to it.",
    "The femoral ring is bounded by the inguinal ligament, pectineal ligament, lacunar ligament and femoral vein; its rigidity explains the high strangulation risk, and all femoral hernias should be repaired promptly.",
    "Strangulation is a clinical diagnosis: severe constant pain, a tense tender irreducible lump, systemic upset and features of obstruction; no test excludes ischaemic bowel, so operate when in doubt.",
    "Watchful waiting is safe for minimally symptomatic inguinal hernias in men with good access to emergency care, but many cross over to surgery; women, children and patients with femoral hernias should have repair.",
    "Tension-free mesh repair (Lichtenstein or laparo-endoscopic) is the standard for adult inguinal hernia; Shouldice is the best tissue repair when mesh is unavailable or contraindicated.",
    "Children need herniotomy alone; umbilical hernias in children usually close spontaneously by about 4–5 years of age.",
    "Adult umbilical and epigastric hernias of 1 cm or more should be repaired with mesh, preferably in the preperitoneal or retromuscular plane.",
    "Incisional hernia is best prevented by closing midline incisions with a continuous slowly absorbable monofilament suture using small bites and a suture to wound length ratio of at least 4:1.",
    "Chronic postoperative inguinal pain is now a key outcome measure; careful nerve identification and handling are the main preventive measures.",
    "Recurrent hernias should be repaired through an unscarred plane: posterior after anterior repair and anterior after posterior repair."
  ],
  examTips: [
    "Know the boundaries of the inguinal canal, Hesselbach's triangle, the femoral ring and the myopectineal orifice cold; examiners expect immediate answers.",
    "In the clinical examination, always examine both groins standing and lying, test whether you can get above a scrotal swelling, relate the neck to the pubic tubercle and examine the abdomen and chest for causes of raised pressure.",
    "Be ready to describe the Lichtenstein repair step by step, including mesh size, overlap at the pubic tubercle, the suture used and the nerves to preserve.",
    "Classify hernias using a named system (Nyhus, EHS groin and EHS ventral classification) and define the special types (Richter's, Littré's, Amyand's, de Garengeot's, Maydl's, sliding and pantaloon).",
    "For the strangulated hernia viva, structure your answer as resuscitation, consent, operation (open the sac before releasing the neck), viability assessment and decision on mesh.",
    "Quote landmark evidence accurately: the Fitzgibbons watchful waiting trial, the STITCH small bites trial, the PRIMA prophylactic mesh trial and the Uganda low-cost mesh trial.",
    "Remember that clinical distinction between direct and indirect hernia is unreliable and does not change the adult repair; the distinction that matters is inguinal versus femoral."
  ],
  clinicalPearls: [
    "An older woman with small bowel obstruction and no previous surgery has a femoral or obturator hernia until proven otherwise; examine both groins and consider pelvic CT.",
    "A Richter's hernia can strangulate and perforate without causing complete obstruction, so the absence of obstructive features does not exclude ischaemic bowel in a tender groin lump.",
    "If symptoms persist after an apparently successful reduction of an incarcerated hernia, suspect reduction en masse and explore.",
    "Open the sac and grasp its contents before dividing the constricting ring; otherwise ischaemic bowel can slip back into the abdomen unseen.",
    "In a sliding hernia, never try to separate the caecum, sigmoid or bladder from the sac wall; reduce the whole complex and repair the defect.",
    "A painful, swollen, hard testis a few days after hernia repair is usually ischaemic orchitis from venous thrombosis, not infection; minimise dissection of the cord to prevent it.",
    "New hernias in older patients may be the first sign of prostatism, chronic cough or ascites; treat the cause or the hernia will recur.",
    "Medial recurrence after Lichtenstein repair usually reflects inadequate mesh overlap of the pubic tubercle."
  ],
  commonMistakes: [
    "Assuming a groin hernia in a woman is inguinal and missing a femoral hernia, which then strangulates.",
    "Attempting forceful taxis of a hernia with signs of strangulation, returning gangrenous bowel to the abdomen.",
    "Mistaking a seroma after hernia repair for an early recurrence, and aspirating it unnecessarily, introducing infection.",
    "Using tension repairs or the Mayo overlap repair in adults when a mesh repair is available and appropriate.",
    "Placing laparoscopic tacks in the triangle of doom or triangle of pain, causing major vascular injury or chronic neuralgia.",
    "Performing a posterior wall repair or using mesh in a child, whose hernia requires herniotomy alone.",
    "Repairing an umbilical hernia in a cirrhotic patient without first controlling the ascites, leading to wound leakage and recurrence.",
    "Recommending watchful waiting to a patient who lives far from emergency surgical care and is unlikely to present early if the hernia becomes incarcerated."
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.",
    "HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1–165.",
    "Miserez M, Alexandre JH, Campanelli G, et al. The European Hernia Society groin hernia classification: simple and easy to remember. Hernia. 2007;11(2):113–116.",
    "Muysoms FE, Miserez M, Berrevoet F, et al. Classification of primary and incisional abdominal wall hernias. Hernia. 2009;13(4):407–414.",
    "Henriksen NA, Montgomery A, Kaufmann R, et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society. Br J Surg. 2020;107(3):171–190.",
    "Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.",
    "Fitzgibbons RJ Jr, Giobbie-Hurder A, Gibbs JO, et al. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA. 2006;295(3):285–292.",
    "Fitzgibbons RJ Jr, Ramanan B, Arya S, et al. Long-term results of a randomized controlled trial of a nonoperative strategy (watchful waiting) for men with minimally symptomatic inguinal hernias. Ann Surg. 2013;258(3):508–515.",
    "Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.",
    "Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.",
    "Löfgren J, Nordin P, Ibingira C, Matovu A, Galiwango E, Wladis A. A randomized trial of low-cost mesh in groin hernia repair. N Engl J Med. 2016;374(2):146–153.",
    "Gallegos NC, Dawson J, Jarvis M, Hobsley M. Risk of strangulation in groin hernias. Br J Surg. 1991;78(10):1171–1173.",
    "Primatesta P, Goldacre MJ. Inguinal hernia repair: incidence of elective and emergency surgery, readmission and mortality. Int J Epidemiol. 1996;25(4):835–839.",
    "Novitsky YW, Elliott HL, Orenstein SB, Rosen MJ. Transversus abdominis muscle release: a novel approach to posterior component separation during complex abdominal wall reconstruction. Am J Surg. 2012;204(5):709–716."
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 72-year-old woman presents with 36 hours of colicky abdominal pain, bilious vomiting and abdominal distension. She has never had abdominal surgery. On examination she is dehydrated with a distended, tympanitic abdomen. A small, firm, tender, irreducible lump lies below and lateral to the right pubic tubercle. What is the most likely diagnosis?",
      options: [
        "Obstructed direct inguinal hernia",
        "Strangulated femoral hernia",
        "Inflamed inguinal lymph node",
        "Saphena varix",
        "Obturator hernia"
      ],
      correctAnswer: 1,
      explanation: "A small, firm, tender, irreducible lump below and lateral to the pubic tubercle in an elderly woman with small bowel obstruction is a femoral hernia, and tenderness implies strangulation. Direct inguinal hernias emerge above and medial to the tubercle and rarely obstruct because of their wide necks. A saphena varix is soft and disappears on lying. An inflamed node would not explain obstruction. An obturator hernia is rarely palpable in the groin and presents with medial thigh pain.",
    },
    {
      id: "q2",
      question: "During a Lichtenstein repair, the surgeon identifies a hernia sac that bulges directly forward through the posterior wall of the inguinal canal, medial to the inferior epigastric vessels. Which structure forms the lateral boundary of the area through which this hernia passes?",
      options: [
        "Lateral border of rectus abdominis",
        "Inguinal ligament",
        "Lacunar ligament",
        "Inferior epigastric vessels",
        "Conjoint tendon"
      ],
      correctAnswer: 3,
      explanation: "This is a direct hernia passing through Hesselbach's triangle, which is bounded medially by the lateral border of rectus abdominis, laterally by the inferior epigastric vessels and inferiorly by the inguinal ligament. The rectus border is the medial, not lateral, boundary, and the inguinal ligament is the inferior boundary. The lacunar ligament is the medial boundary of the femoral ring. The conjoint tendon reinforces the medial posterior wall but does not bound the triangle.",
    },
    {
      id: "q3",
      question: "A 6-week-old boy born at 32 weeks' gestation is brought with an intermittent right groin swelling that appears on crying and extends into the scrotum. It is soft, non-tender and reduces easily. The testes are both in the scrotum. What is the most appropriate management?",
      options: [
        "Herniotomy on an early elective list without undue delay",
        "Review at 1 year of age, as most close spontaneously",
        "Lichtenstein mesh repair when the child weighs 10 kg",
        "Herniotomy with Bassini repair of the posterior wall",
        "Truss application until the age of 2 years"
      ],
      correctAnswer: 0,
      explanation: "Infantile inguinal hernias do not close spontaneously and carry a high risk of incarceration, particularly in preterm infants, so early herniotomy is recommended, with anaesthetic attention to the risk of postoperative apnoea. Waiting until one year exposes the child to incarceration; spontaneous closure is a feature of umbilical, not inguinal, hernias. Mesh and posterior wall repair are not used in children, whose problem is a patent processus vaginalis. Trusses are ineffective and potentially harmful.",
    },
    {
      id: "q4",
      question: "A 58-year-old man has a 2 cm reducible right inguinal hernia that he noticed incidentally six months ago. It causes no pain. He is a farmer who lives 5 hours by road from the nearest hospital offering emergency surgery and has no health insurance. What is the most appropriate advice?",
      options: [
        "Watchful waiting, as acute incarceration is rare in minimally symptomatic men",
        "Wear a truss and return if the hernia enlarges",
        "Ultrasound scan to confirm the diagnosis before any decision",
        "Repair only if he develops pain on lifting",
        "Elective mesh repair, ideally under local anaesthesia"
      ],
      correctAnswer: 4,
      explanation: "Watchful waiting is safe for minimally symptomatic men only when prompt emergency surgery is accessible if incarceration occurs, and many crossed over to surgery in the Fitzgibbons trial. This man is far from emergency care and could not afford an emergency operation, so elective mesh repair under local anaesthesia is safer. Trusses do not cure hernias and can cause complications. Ultrasound is unnecessary for a clinically obvious hernia. Waiting for symptoms is the watchful waiting strategy whose safety assumption does not apply here.",
    },
    {
      id: "q5",
      question: "At emergency operation for a strangulated right inguinal hernia in a 65-year-old man, the sac contains a loop of small bowel that is dusky after release of the constricting neck. After warm packs and 100% oxygen for 10 minutes, the loop is pink with visible peristalsis and mesenteric pulsation, and there is no contamination. What is the best way to complete the operation?",
      options: [
        "Resect the loop regardless, because it was strangulated",
        "Exteriorise the loop as a defunctioning stoma",
        "Reduce the bowel and perform a Lichtenstein mesh repair",
        "Reduce the bowel and close the wound without repairing the defect",
        "Close the skin only and plan a second-look laparotomy at 48 hours"
      ],
      correctAnswer: 2,
      explanation: "The bowel has recovered colour, peristalsis and mesenteric pulsation, so it is viable and should be reduced. With no resection and no contamination, synthetic mesh repair carries infection rates comparable to elective surgery and is supported by HerniaSurge. Resecting viable bowel adds the risk of an anastomosis without benefit. A stoma is unjustified. Leaving the defect unrepaired guarantees recurrence. A planned second look is for doubtful viability of extensive bowel, typically in mesenteric ischaemia, not for clearly recovered bowel.",
    },
    {
      id: "q6",
      question: "Four days after an open left inguinal hernia repair, a 45-year-old man complains of a painful swelling of the left testis. It is hard, tender and enlarged. He is afebrile and the wound is clean. The operative note describes extensive dissection of a large indirect sac into the scrotum. What is the most likely cause?",
      options: [
        "Recurrent inguinal hernia",
        "Testicular torsion caused by the repair",
        "Ischaemic orchitis from thrombosis of the pampiniform plexus",
        "Acute bacterial epididymo-orchitis",
        "Seroma in the distal hernia sac"
      ],
      correctAnswer: 2,
      explanation: "A hard, tender, swollen testis two to five days after repair, following extensive cord dissection, is typical of ischaemic orchitis caused by thrombosis of the pampiniform venous plexus. Prevention lies in minimal cord dissection and leaving distal sacs in situ. Infection is unlikely with no fever and a clean wound. Torsion after hernia repair is rare and usually immediate. A seroma would be a soft, fluctuant collection separate from the testis. Recurrence would present as a reducible swelling above the testis with a cough impulse.",
    },
    {
      id: "q7",
      question: "An 80-year-old thin multiparous woman presents with intermittent small bowel obstruction and pain along the inner aspect of her right thigh to the knee, worse on extension and medial rotation of the hip. Both groins are normal to palpation. Which investigation is most likely to establish the diagnosis?",
      options: [
        "CT scan of the abdomen and pelvis",
        "Plain abdominal radiograph",
        "Ultrasound of the right groin",
        "Lumbar spine MRI",
        "Contrast enema"
      ],
      correctAnswer: 0,
      explanation: "Small bowel obstruction with medial thigh pain (the Howship–Romberg sign, from compression of the obturator nerve) in a thin elderly multiparous woman suggests an obturator hernia. It is rarely palpable, and CT of the abdomen and pelvis is the investigation of choice, showing bowel between pectineus and obturator externus. A plain film confirms obstruction but not its cause. Groin ultrasound examines the wrong area. Lumbar MRI would pursue radiculopathy and delay surgery. A contrast enema evaluates the colon.",
    },
    {
      id: "q8",
      question: "A 35-year-old man has a primary unilateral reducible right inguinal hernia. At operation the deep ring admits two fingertips, the posterior wall is intact and there is no femoral hernia. According to the EHS groin hernia classification, how should this be recorded?",
      options: [
        "R, L2, M0, F0",
        "P, M2, L0, F0",
        "P, L1, M0, F0",
        "P, L3, M0, F0",
        "P, L2, M0, F0"
      ],
      correctAnswer: 4,
      explanation: "The EHS classification records P for primary or R for recurrent, then the size at each site: L (lateral, indirect), M (medial, direct) and F (femoral), graded 1 for up to one fingertip (about 1.5 cm), 2 for up to two fingertips (about 3 cm) and 3 for more than two. This primary indirect hernia admitting two fingertips with an intact posterior wall is P, L2, M0, F0. R wrongly records recurrence. M2 would denote a direct hernia. L1 and L3 grade the size wrongly.",
    },
    {
      id: "q9",
      question: "A 62-year-old man undergoes repair of a large left inguinoscrotal hernia. When the sac is opened, its posterior wall is formed by the sigmoid colon. What is the correct way to manage this?",
      options: [
        "Dissect the colon free from the sac and excise the whole sac",
        "Reduce the colon with the attached sac without separating them, and repair the defect",
        "Resect the involved segment of sigmoid colon",
        "Convert to laparotomy and perform a sigmoid colopexy",
        "Abandon the repair because the posterior wall cannot be reconstructed"
      ],
      correctAnswer: 1,
      explanation: "This is a sliding hernia, in which a viscus forms part of the wall of the sac. The colon and its peritoneal covering are reduced together without separating them, the free part of the sac may be closed, and the defect repaired, usually with mesh. Attempting to separate the colon from the sac risks devascularising it or opening the bowel. Resection is unnecessary for healthy colon. Laparotomy and colopexy are not required. Sliding hernias can be repaired satisfactorily by standard techniques.",
    },
    {
      id: "q10",
      question: "A 2-year-old girl has a soft umbilical swelling present since infancy. It protrudes when she cries and is easily reducible. The fascial defect is about 1 cm. Her mother has applied a coin under a bandage for months. What is the most appropriate management?",
      options: [
        "Immediate repair with a polypropylene mesh",
        "Continue strapping with the coin until 6 years of age",
        "Ultrasound scan to assess the contents before deciding",
        "Reassure, stop strapping, and repair if it persists beyond about 4–5 years or becomes symptomatic",
        "Repair by the Mayo overlapping technique on the next list"
      ],
      correctAnswer: 3,
      explanation: "Infantile umbilical hernias with small defects usually close spontaneously by about 4–5 years and rarely strangulate, so observation is appropriate, with repair if the hernia persists, enlarges or becomes symptomatic. Strapping with coins does not help closure and can injure the skin. Mesh is not used in children. Ultrasound adds nothing to a clinically obvious reducible hernia. The Mayo overlap is no longer recommended, and a simple fascial closure would be used if repair were later needed.",
    },
    {
      id: "q11",
      question: "A 50-year-old obese woman has a symptomatic paraumbilical hernia with a 2.5 cm fascial defect containing omentum. Which repair is most appropriate according to current European and Americas Hernia Society guidance?",
      options: [
        "Simple suture repair with non-absorbable interrupted sutures",
        "Mayo vest over pants overlapping repair",
        "Onlay mesh on the anterior rectus sheath with wide skin flaps",
        "Mesh repair with a flat mesh in the preperitoneal or retromuscular plane",
        "Observation with an abdominal binder until she loses weight"
      ],
      correctAnswer: 3,
      explanation: "Guidance recommends mesh repair for umbilical hernias of 1 cm or more, preferably with a flat mesh in the preperitoneal or retromuscular plane, because this reduces recurrence without the wound complications of onlay mesh; laparoscopic repair is an option in obese patients. Suture and Mayo repairs have higher recurrence for a 2.5 cm defect. Onlay mesh requires skin flaps and has more seroma and infection. A symptomatic hernia with a defined neck carries a risk of incarceration and should not simply be observed.",
    },
    {
      id: "q12",
      question: "Eight months after a Lichtenstein repair, a 60-year-old man has a recurrent hernia at the medial end of the wound, just above the pubic tubercle. Which technical error most likely caused this?",
      options: [
        "Excessively tight reconstruction of the deep ring",
        "Inadequate mesh overlap of the pubic tubercle",
        "Division of the ilioinguinal nerve",
        "Use of a monofilament polypropylene suture",
        "Placing the mesh slightly lax rather than flat and tight"
      ],
      correctAnswer: 1,
      explanation: "Medial recurrence at the pubic tubercle is the classic failure of Lichtenstein repair and results from inadequate overlap: the mesh should extend about 2 cm beyond the tubercle. A tight deep ring may compress the cord but does not cause medial recurrence. Nerve division causes numbness or pain rather than recurrence. Continuous monofilament non-absorbable suture is the recommended material. A slightly lax mesh is deliberate, preventing tension when the patient stands; a tight mesh would predispose to recurrence.",
    },
    {
      id: "q13",
      question: "A 55-year-old man presents with a recurrent right inguinal hernia, two years after an open anterior mesh repair performed elsewhere. He is fit for general anaesthesia and laparoscopic expertise is available. What is the preferred approach?",
      options: [
        "Repeat Lichtenstein repair through the previous incision",
        "Shouldice tissue repair through the previous incision",
        "Open plug and patch repair through the previous incision",
        "Watchful waiting, because recurrent hernias rarely strangulate",
        "Laparo-endoscopic (TEP or TAPP) repair"
      ],
      correctAnswer: 4,
      explanation: "A recurrent hernia should be repaired through an unscarred plane. After an anterior repair, the posterior laparo-endoscopic approach avoids the scar and mesh, reduces the risk of injury to the cord and nerves, and covers the whole myopectineal orifice. A repeat anterior repair, whether Lichtenstein, plug or Shouldice, means dissecting through scar and old mesh, with more chronic pain and testicular complications. Recurrent hernias can still incarcerate, and a symptomatic recurrence in a fit patient should be repaired.",
    },
    {
      id: "q14",
      question: "A 3-year-old boy presents with a 6-hour history of a tender, irreducible right inguinoscrotal swelling. He is crying but feeding, not vomiting, and the overlying skin is normal. His abdomen is soft. What is the most appropriate initial management?",
      options: [
        "Analgesia and sedation with gentle taxis, followed by herniotomy after a short interval",
        "Immediate laparotomy",
        "Ultrasound to exclude testicular torsion before any intervention",
        "Discharge with analgesia and review in the clinic",
        "Immediate inguinal exploration with Lichtenstein mesh repair"
      ],
      correctAnswer: 0,
      explanation: "An incarcerated inguinal hernia in a child without signs of strangulation or obstruction is usually reduced successfully by gentle taxis after analgesia and sedation; herniotomy then follows after a short interval to allow oedema to settle. Laparotomy is unnecessary. Ultrasound may help when the diagnosis is uncertain, but an irreducible inguinoscrotal swelling is a hernia and imaging should not delay treatment. Discharge risks strangulation and testicular ischaemia. Mesh repair is not used in children, who need herniotomy alone.",
    },
    {
      id: "q15",
      question: "During a TAPP repair of a right inguinal hernia, the surgeon is about to fix the mesh with a tack in the space bounded by the vas deferens medially and the gonadal vessels laterally. Which structure is at greatest risk?",
      options: [
        "Inferior epigastric artery",
        "Lateral femoral cutaneous nerve",
        "External iliac artery and vein",
        "Corona mortis",
        "Ilioinguinal nerve"
      ],
      correctAnswer: 2,
      explanation: "The area between the vas medially and the gonadal vessels laterally, with its apex at the deep ring, is the triangle of doom, which contains the external iliac artery and vein; a tack here can cause catastrophic haemorrhage. The lateral femoral cutaneous nerve lies lateral to the gonadal vessels below the iliopubic tract, in the triangle of pain. The inferior epigastric vessels lie medial to the deep ring above the triangle. The corona mortis crosses Cooper's ligament medially. The ilioinguinal nerve lies in the anterior canal, not the preperitoneal space.",
    },
    {
      id: "q16",
      question: "A 40-year-old woman undergoes emergency surgery for a strangulated left inguinal hernia. The small bowel in the sac is gangrenous with a foul, turbid sac fluid and a perforation. After resection and anastomosis, how should the defect be repaired?",
      options: [
        "Lichtenstein repair with polypropylene mesh",
        "Laparoscopic TEP repair with a large flat mesh",
        "No repair, as the defect will close by fibrosis",
        "Plug and patch repair",
        "Tissue repair, such as a Shouldice or Bassini type repair, without synthetic mesh"
      ],
      correctAnswer: 4,
      explanation: "In a contaminated field with perforated, gangrenous bowel, synthetic mesh carries a substantial risk of infection, so a tissue repair is preferred, accepting a higher risk of later recurrence. Lichtenstein, plug and patch and TEP all place permanent synthetic mesh into a contaminated field. Leaving the defect unrepaired guarantees recurrence and risks recurrent strangulation. In a woman, the femoral canal should also be checked at operation, and a recurrence can later be repaired electively with mesh.",
    },
    {
      id: "q17",
      question: "A 68-year-old man had an emergency midline laparotomy for perforated sigmoid diverticulitis 18 months ago, complicated by wound infection. He now has a 12 cm wide midline incisional hernia with CT evidence of a large proportion of the bowel outside the abdominal cavity. Which preoperative measure is most likely to facilitate fascial closure at repair?",
      options: [
        "A prolonged course of oral antibiotics",
        "Bowel preparation with oral laxatives",
        "Botulinum toxin A injection into the lateral abdominal wall muscles several weeks before surgery",
        "An abdominal binder worn continuously for 6 months",
        "Preoperative high-protein diet alone"
      ],
      correctAnswer: 2,
      explanation: "This is a W3 incisional hernia with loss of domain. Botulinum toxin A injected into the lateral abdominal muscles several weeks before surgery paralyses and lengthens them, increasing the chance of fascial closure; progressive preoperative pneumoperitoneum is an alternative adjunct. Antibiotics are not indicated without infection. Bowel preparation does not increase abdominal capacity. A binder may control symptoms but does not enlarge the abdominal cavity. Nutrition supports healing but does not address loss of domain.",
    },
    {
      id: "q18",
      question: "A surgeon wishes to reduce the risk of incisional hernia after elective midline laparotomies. Which closure technique has the strongest evidence?",
      options: [
        "Interrupted non-absorbable sutures placed 1 cm from the edge and 1 cm apart",
        "Continuous slowly absorbable monofilament suture with small bites, about 5 mm from the edge and 5 mm apart",
        "Mass closure including peritoneum, muscle and skin with tension sutures",
        "Continuous rapidly absorbable braided suture with large bites",
        "Layered closure of peritoneum and fascia separately with interrupted sutures"
      ],
      correctAnswer: 1,
      explanation: "The STITCH trial showed that a small bites technique (about 5 mm from the edge and 5 mm apart) with a slowly absorbable monofilament suture reduced incisional hernia at one year compared with large bites, without more wound complications. The EHS closure guideline recommends this with a suture to wound ratio of at least 4:1. Large bites and interrupted closure are inferior. Rapidly absorbable sutures lose strength too early. Tension sutures and separate peritoneal closure have no proven benefit.",
    },
    {
      id: "q19",
      question: "A 55-year-old man presents with severe pain in an irreducible right inguinal hernia of 2 days' duration. He has a temperature of 38.4 °C, pulse 118/min and BP 96/60 mmHg. The hernia is tense and tender with reddened overlying skin. What is the most appropriate immediate next step?",
      options: [
        "Gentle taxis under sedation in the emergency room",
        "CT scan of the abdomen and pelvis to confirm strangulation",
        "Immediate transfer to theatre without resuscitation, as delay will cause gangrene",
        "IV fluid resuscitation, nasogastric decompression, catheterisation, antibiotics and urgent operation",
        "Admission for observation and IV antibiotics, operating if he fails to improve"
      ],
      correctAnswer: 3,
      explanation: "This is a strangulated hernia with systemic sepsis and hypovolaemia. He needs brief but effective resuscitation with IV fluids, nasogastric decompression, urinary catheterisation for monitoring and antibiotics, then urgent operation. Taxis is contraindicated with signs of strangulation, because it risks reducing gangrenous bowel. CT adds delay when the diagnosis is clinically obvious. Rushing an unresuscitated, hypotensive patient to anaesthesia risks cardiovascular collapse. Conservative treatment with antibiotics allows the bowel to necrose and perforate.",
    },
    {
      id: "q20",
      question: "A 7-year-old boy has an incarcerated left inguinal hernia which is reduced by gentle taxis in the emergency room. Six hours later he is vomiting, his abdomen is tender and distended, and a smaller tender lump remains deep in the left groin. What is the most likely explanation?",
      options: [
        "Reduction en masse of the sac with the bowel still constricted at its neck",
        "Ileus caused by the sedative drugs",
        "Torsion of the left testis",
        "Acute gastroenteritis unrelated to the hernia",
        "A large hydrocele of the cord"
      ],
      correctAnswer: 0,
      explanation: "Persistent or worsening obstruction after an apparently successful reduction suggests reduction en masse, in which the sac and its contents are pushed back together while the bowel remains trapped at the neck. Urgent exploration is required. Sedation does not cause ileus with a tender residual lump. Testicular torsion produces a tender high testis, not obstruction. Gastroenteritis would not explain a tender groin lump and distension. A hydrocele of the cord is painless and transilluminates.",
    },
    {
      id: "q21",
      question: "A 52-year-old woman with alcohol-related cirrhosis and tense ascites has a 3 cm umbilical hernia. The overlying skin is thin and shiny, with a small area of ulceration, but there is no leak. She is otherwise stable. What is the most appropriate initial step?",
      options: [
        "Control the ascites with diuretics and paracentesis with hepatology input, then plan repair",
        "Immediate open mesh repair through the ulcerated skin",
        "Reassure her and arrange review in 6 months",
        "Apply a firm abdominal binder and continue her current treatment",
        "Laparoscopic intraperitoneal mesh repair without addressing the ascites"
      ],
      correctAnswer: 0,
      explanation: "Umbilical hernia with tense ascites and thinning, ulcerated skin is at risk of rupture with ascitic leak (Flood syndrome), which carries high mortality. The first step is control of the ascites, with hepatology input, followed by repair once ascites is controlled; recurrence and wound leakage are frequent if ascites persists. Immediate repair through ulcerated skin with tense ascites has high complication rates. Simple observation or a binder ignores the impending rupture. Laparoscopic repair without controlling ascites carries the same risk of leakage and recurrence.",
    },
    {
      id: "q22",
      question: "A 30-year-old woman has a reducible swelling in her right groin. Ultrasound shows a defect but cannot clearly determine whether it is inguinal or femoral. She is fit and laparoscopic expertise is available. Which approach does current international guidance favour?",
      options: [
        "Watchful waiting until the diagnosis becomes clear",
        "Open Lichtenstein repair without exploring the femoral canal",
        "Low (Lockwood) femoral approach",
        "Herniotomy alone",
        "Laparo-endoscopic repair covering the inguinal and femoral spaces"
      ],
      correctAnswer: 4,
      explanation: "HerniaSurge recommends that women with groin hernias be offered laparo-endoscopic repair, because femoral hernias are common in women, are often misdiagnosed, and are covered by a preperitoneal mesh that protects the entire myopectineal orifice. Watchful waiting is not recommended in women because of the risk of an occult femoral hernia strangulating. Lichtenstein repair does not cover the femoral canal. A low femoral approach would miss an inguinal hernia. Herniotomy alone is for children.",
    },
    {
      id: "q23",
      question: "Fourteen months after a Lichtenstein repair, a 34-year-old man has a burning pain in the right groin radiating to the base of the penis and the upper medial thigh, with numbness in the same territory. There is no recurrence on examination or ultrasound. What is the most likely cause?",
      options: [
        "Mesh infection",
        "Ischaemic orchitis",
        "Occult femoral hernia",
        "Ilioinguinal nerve injury or entrapment",
        "Lateral femoral cutaneous nerve injury"
      ],
      correctAnswer: 3,
      explanation: "Burning pain with sensory change over the root of the penis and upper medial thigh is a neuropathic pain in the ilioinguinal territory, a common cause of chronic postoperative inguinal pain after open repair. Young age is a risk factor. Mesh infection presents with discharge or abscess. Ischaemic orchitis is an early complication affecting the testis. An occult femoral hernia would be very unusual and causes a lump, not numbness. The lateral femoral cutaneous nerve supplies the lateral thigh and is at risk mainly in laparoscopic repair.",
    },
    {
      id: "q24",
      question: "A 45-year-old woman presents with intermittent, sharp pain in the left lower abdomen lateral to the rectus muscle, with occasional episodes of vomiting. No lump is visible, but there is localised tenderness at the lateral border of the rectus below the umbilicus. What is the most likely diagnosis?",
      options: [
        "Direct inguinal hernia",
        "Epigastric hernia",
        "Spigelian hernia",
        "Divarication of the recti",
        "Inferior lumbar hernia"
      ],
      correctAnswer: 2,
      explanation: "Localised pain and tenderness at the lateral border of the rectus below the umbilicus, without a visible lump, is typical of a Spigelian hernia. It is usually interparietal, lying beneath the intact external oblique aponeurosis, so it is often impalpable, and its narrow neck causes intermittent incarceration. Ultrasound or CT confirms it. A direct inguinal hernia lies in the groin. Epigastric hernias lie in the midline above the umbilicus. Divarication is a painless midline ridge. Lumbar hernias are posterior.",
    },
    {
      id: "q25",
      question: "A district hospital in rural Nigeria cannot afford commercial polypropylene mesh for its many patients with primary inguinal hernias. Which evidence-based strategy best maintains outcomes?",
      options: [
        "Bassini repairs for all patients without mesh",
        "Lichtenstein repair using appropriately sterilised low-cost polyethylene mosquito-net mesh",
        "Referral of all patients to a teaching hospital for laparoscopic repair",
        "Watchful waiting for all reducible hernias regardless of symptoms",
        "Darn repair with nylon suture for all patients"
      ],
      correctAnswer: 1,
      explanation: "A randomised trial in Uganda showed that sterilised low-cost mosquito-net mesh in Lichtenstein repair gave outcomes similar to commercial mesh, with no significant difference in recurrence or complications at one year, making mesh repair affordable. Bassini and darn repairs have higher recurrence rates than mesh repair. Referring all patients for laparoscopic repair is impractical and costly for patients. Universal watchful waiting is unsafe where emergency surgical access is limited and ignores symptomatic patients who need repair.",
    }
  ]
};

export default article;
