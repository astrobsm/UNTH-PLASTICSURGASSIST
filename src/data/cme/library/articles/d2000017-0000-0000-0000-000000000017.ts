import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Pelvic Fractures: Assessment, Haemorrhage Control and Definitive Management',

  overview: `A 32-year-old commercial motorcyclist is brought to the emergency department after a collision with a lorry on the Enugu–Onitsha expressway. He is pale, sweating and confused, with a pulse of 136 per minute and a blood pressure of 78/50 mmHg. His chest is clear, the eFAST scan shows no free fluid in the abdomen, and there is blood at the external urethral meatus with a swelling of the scrotum. The resuscitation-room X-ray shows wide separation of the pubic symphysis and a gap at the right sacroiliac joint. This man is bleeding to death into his pelvis, and the next sixty minutes, how quickly the pelvis is closed with a binder, whether blood is given early and in the right ratio, whether someone remembers not to pass a urethral catheter, and whether the team can get the bleeding controlled by packing, external fixation or embolisation, will decide whether he lives.

A **pelvic fracture** is a break in the continuity of the bony pelvis. Clinically the term covers a wide spectrum: isolated avulsion fractures in adolescent athletes, low-energy pubic rami fractures in frail older women who fall at home, stable ring fractures, and high-energy **pelvic ring disruptions** in which bone and ligaments fail together, the pelvis becomes mechanically unstable, and haemorrhage from the pelvic venous plexus, cancellous bone surfaces and branches of the internal iliac artery can exceed the circulating blood volume. Fractures of the acetabulum are anatomically part of the pelvis but behave as intra-articular fractures of the hip; they are mentioned here where they matter to the trauma surgeon but are not the focus of this lecture.

The **mechanically unstable pelvis with haemodynamic instability** is one of the most lethal injuries in civilian trauma. It rarely occurs alone: most patients have other serious injuries to the head, chest, abdomen or limbs, and the bladder, urethra, rectum, vagina and lumbosacral nerves lie within or against the ring. Management therefore needs a team: the emergency physician or general surgeon who leads resuscitation, the orthopaedic surgeon who stabilises the ring, the urologist, the radiologist, the anaesthetist and, for open fractures, the colorectal and plastic surgeon.

This lecture covers the definitions and epidemiology of pelvic fractures; the anatomy that explains the patterns of injury and bleeding; the biomechanics and the main classification systems (Young–Burgess, Tile and AO/OTA, the World Society of Emergency Surgery grades and the Denis classification of sacral fractures); clinical assessment and imaging; resuscitation and the step-by-step algorithm for haemorrhage control, including the pelvic binder, preperitoneal pelvic packing, external fixation, angioembolisation and REBOA; associated urological, rectal, vaginal, soft tissue and neurological injuries; open pelvic fractures; definitive fixation; complications and prognosis; children, older adults and pregnant women; and practice in a resource-limited Nigerian hospital, where angiography is often unavailable and blood is scarce.

For the medical student on the Surgery 2 posting the aim is to recognise the life-threatening pelvic injury, to know what to do in the first hour, and to avoid the classic errors (springing the pelvis repeatedly, applying a binder at the iliac crests, catheterising a patient with blood at the meatus). For the house officer and junior resident preparing for the WACS or NPMCN Part I examinations the aim is to understand why each step is taken, to classify the injury, to choose between packing, fixation and embolisation, and to manage the associated injuries and complications with confidence.`,

  learningObjectives: [
    `Describe the anatomy of the pelvic ring, its stabilising ligaments and the vessels, nerves and viscera at risk, and explain how these determine the patterns of injury and haemorrhage.`,
    `Classify pelvic ring injuries using the Young–Burgess, Tile (AO/OTA) and World Society of Emergency Surgery systems, and classify sacral fractures by the Denis zones.`,
    `Carry out a focused clinical assessment of the patient with a suspected pelvic fracture, recognising the signs of mechanical instability, urethral injury and open fracture.`,
    `Select and interpret appropriate investigations, including the resuscitation-room pelvic X-ray, eFAST, contrast-enhanced CT, retrograde urethrography and CT cystography.`,
    `Apply a step-by-step algorithm for the haemodynamically unstable patient with a pelvic fracture, including correct pelvic binder application, damage control resuscitation, preperitoneal pelvic packing, external fixation, angioembolisation and REBOA.`,
    `Plan the management of associated bladder, urethral, rectal, vaginal, soft tissue and neurological injuries, and of open pelvic fractures including the indications for faecal diversion.`,
    `Outline the principles and timing of definitive fixation for each major injury pattern, and recognise early and late complications and their management.`,
    `Adapt management for children, older adults with fragility fractures, pregnant women, and for practice in resource-limited settings without interventional radiology.`,
  ],

  sections: [
    {
      title: 'Definitions, Epidemiology and Burden',
      content: `Pelvic fractures are uncommon compared with limb fractures, accounting for a small percentage of all fractures, but they are disproportionately important because of their association with high-energy trauma, haemorrhage and death. Two very different populations are affected.

- **High-energy injuries in young adults**: road traffic crashes (car occupants, pedestrians, motorcyclists), falls from height, crush injuries (for example, a wall or vehicle falling on the patient) and, less commonly, blast and gunshot injuries. Men are affected more often than women.
- **Low-energy fragility fractures in older adults**: a fall from standing height in a person with osteoporosis, typically producing pubic rami and sacral fractures. This group is growing rapidly in high-income countries and is increasingly seen in Nigeria as life expectancy rises.

Useful working definitions are summarised below.

| Term | Meaning |
|---|---|
| Pelvic ring injury | Fracture and/or ligamentous disruption of the ring formed by the sacrum and two innominate bones |
| Stable injury | One that can withstand normal physiological forces without abnormal deformation |
| Rotationally unstable | The hemipelvis can rotate (open or close) but cannot move vertically |
| Vertically unstable | Complete posterior disruption allows the hemipelvis to migrate cranially and posteriorly |
| Haemodynamically unstable | Ongoing shock despite initial resuscitation, commonly systolic pressure below 90 mmHg with features of hypoperfusion or a need for continuing transfusion |
| Open pelvic fracture | The fracture communicates with a wound of the skin, vagina or rectum |`,
      subsections: [
        {
          title: 'Mortality and why patients die',
          content: `Overall mortality after pelvic fracture varies widely between series because they mix trivial and severe injuries. Two figures matter to the trainee. First, patients who arrive **haemodynamically unstable** with a pelvic fracture have a high mortality, reported in many series to approach or exceed one in three despite modern care. Second, **open pelvic fractures** historically carried mortality figures as high as 50%, and although outcomes have improved in organised trauma systems, they remain among the deadliest skeletal injuries.

Deaths fall into two broad groups. **Early deaths**, within the first 24 hours, are mostly from exsanguination (from the pelvis, or from associated chest, abdominal and limb injuries) and from severe traumatic brain injury. **Late deaths** come from multiple organ failure, sepsis (especially after open fractures with faecal contamination), pulmonary embolism and complications of prolonged immobility. Many of the early deaths from pelvic bleeding are regarded as potentially preventable by prompt binder application, early blood, and timely mechanical or angiographic haemorrhage control.`,
        },
        {
          title: 'The Nigerian and West African picture',
          content: `Nigeria has no national trauma registry, and published hospital series are small, so precise national figures are not available. What hospital series from Nigerian teaching hospitals consistently show is that **road traffic crashes are the dominant cause** of pelvic fractures, with motorcycle riders and passengers, pedestrians struck by vehicles, and occupants of overloaded commercial buses heavily represented. Falls from buildings under construction and from trees (for example during palm fruit harvesting) and building collapses add vertical shear and crush injuries.

Local factors shape outcome:

- **Prehospital delay**: there is limited formal ambulance cover, so many patients arrive hours after injury, transported by bystanders or commercial vehicles without immobilisation, and the hypotensive pelvic patient may have been bleeding for much of that time.
- **Limited blood supply**: blood banks often have few units of each group, plasma and platelets are not always available, and family replacement donation is common.
- **Limited interventional radiology**: angioembolisation is available in very few Nigerian centres, which makes preperitoneal pelvic packing and external fixation the realistic haemorrhage control tools in most hospitals.
- **Cost**: implants for internal fixation and CT imaging are frequently paid out of pocket, so treatment may be delayed or modified.

These realities do not change the principles of care, but they make the simple, cheap and immediately available interventions (a sheet tied correctly around the trochanters, tranexamic acid, early blood, a skilled pelvic packing) even more important.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Pelvic Ring',
      content: `The pelvic ring is formed by the **sacrum** and the two **innominate bones** (each formed from the fused ilium, ischium and pubis). The bones themselves have little intrinsic stability; the ring is held together by some of the strongest ligaments in the body. A useful principle follows: **a ring rarely breaks in only one place**. If a displaced fracture of the anterior ring is seen, look carefully for the posterior injury, which may be a subtle sacral fracture or a sacroiliac (SI) joint disruption.

The ring is conventionally divided into an **anterior** and a **posterior** arch. The anterior arch (pubic rami and pubic symphysis) acts as a strut; the posterior arch (sacrum, SI joints and the posterior iliac bone) carries body weight from the spine to the hips and provides most of the stability of the ring. Posterior ring integrity is the key to mechanical stability and the main determinant of whether an injury needs posterior fixation.`,
      subsections: [
        {
          title: 'Ligaments and stability',
          content: `| Ligament | Position | Role |
|---|---|---|
| Posterior sacroiliac (short and long) and interosseous | Behind and within the SI joint | Strongest complex; resists vertical and posterior displacement; the posterior tension band |
| Anterior sacroiliac | In front of the SI joint | Resists external rotation (opening); fails early in open book injury |
| Sacrospinous | Sacrum to ischial spine | Resists external rotation |
| Sacrotuberous | Sacrum to ischial tuberosity | Resists shear and flexion |
| Iliolumbar | L5 transverse process to iliac crest | Links spine to pelvis; an avulsion fracture of the L5 transverse process suggests vertical instability |
| Symphyseal ligaments and disc | Pubic symphysis | Anterior strut; resists opening |

The sequence of ligament failure explains the classification of anteroposterior compression injuries. As the pelvis is forced open, the symphysis fails first, then the sacrospinous, sacrotuberous and anterior SI ligaments, and finally the posterior SI ligaments. Only when the posterior ligaments fail does the hemipelvis become vertically unstable as well as rotationally unstable.`,
        },
        {
          title: 'Vessels at risk',
          content: `The pelvis contains a dense network of large, thin-walled veins (the presacral and prevesical venous plexuses and the internal iliac veins) lying directly on bone. These, together with the cancellous bone of fracture surfaces, are the source of most pelvic bleeding.

The **internal iliac artery** divides into anterior and posterior divisions at about the level of the upper border of the greater sciatic notch:

- The **superior gluteal artery** (from the posterior division) leaves the pelvis through the greater sciatic notch and is the artery most often injured in posterior ring disruptions and fractures extending into the sciatic notch.
- The **internal pudendal** and **obturator arteries** (from the anterior division) are at risk in anterior injuries and lateral compression fractures of the pubic rami.
- The **corona mortis**, an anastomosis between the obturator and the external iliac or inferior epigastric vessels crossing the superior pubic ramus, is at risk in rami fractures and during anterior surgical approaches.
- The **external iliac and common femoral vessels** are injured less often, but loss of a femoral pulse after pelvic trauma is a vascular emergency.`,
        },
        {
          title: 'Nerves and viscera at risk',
          content: `The **lumbosacral plexus** lies on the anterior surface of the sacrum. The **L5 nerve root** crosses the sacral ala and is compressed or stretched in alar fractures; the **sacral nerve roots** pass through the sacral foramina and are injured in transforaminal and central sacral fractures, causing loss of bladder, bowel and sexual function. The **sciatic nerve** can be injured in posterior dislocation of the hip with acetabular fracture, and the **lateral femoral cutaneous nerve** is at risk from anterior external fixator pins near the anterior superior iliac spine.

In the male, the **prostate** is fixed to the back of the pubis by the puboprostatic ligaments, and the **membranous urethra** passes through the urogenital diaphragm. Shearing at this level, especially when the symphysis is disrupted or the hemipelvis displaced, tears the posterior urethra at or near the bulbomembranous junction. The **bladder** lies directly behind the pubis and can be lacerated by bone spicules (extraperitoneal rupture) or burst at its dome if it is full at the moment of impact (intraperitoneal rupture). The **rectum** and, in women, the **vagina** lie close to the posterior ring and the pubic rami, and a laceration of either converts the fracture into an open injury.`,
        },
      ],
    },
    {
      title: 'Biomechanics and Pathophysiology',
      content: `Pelvic ring injuries are produced by forces acting in one of three main directions, and the direction of force predicts both the fracture pattern and the associated injuries.

- **Lateral compression (LC)**: a side impact (a pedestrian struck from the side, a car hit in a side impact, a fall onto the side) pushes the hemipelvis inwards, internally rotating it. The pubic rami fracture transversely or overlap, and the sacrum is crushed (an impaction fracture). Pelvic volume is reduced rather than increased, so massive pelvic venous bleeding is less frequent, but associated head, chest, abdominal (liver, spleen) and bladder injuries are common. LC is the most frequent pattern of pelvic ring injury in most large series.
- **Anteroposterior compression (APC)**: a force applied from the front or back (head-on collision, crush between a vehicle and a wall, a motorcyclist striking the handlebars or fuel tank with legs apart) externally rotates the hemipelvis, opening the pelvis like a book ("open book"). Pelvic volume increases, the venous plexus is torn, and the retroperitoneal space can accept litres of blood before tamponade occurs.
- **Vertical shear (VS)**: an axial force through one leg (fall from height landing on one leg, motorcycle crashes) drives the hemipelvis cranially and posteriorly, disrupting all ligaments and producing the most unstable pattern, with a high risk of arterial and neurological injury.

Many high-energy injuries are a **combination** of these forces.`,
      subsections: [
        {
          title: 'Mechanisms of haemorrhage',
          content: `Bleeding after pelvic ring disruption comes from three sources:

1. Venous bleeding from the pelvic venous plexuses, which accounts for most pelvic haemorrhage (commonly quoted at about 85–90% of cases).
2. Bleeding from cancellous bone surfaces of the fractures.
3. Arterial bleeding from branches of the internal iliac artery, found in a minority (commonly quoted at about 10–15%), but more often in patients who remain shocked despite resuscitation and a binder.

Venous and bony bleeding are low-pressure and respond to **reduction of pelvic volume and tamponade**: closing an open book with a binder, packing the preperitoneal space, and stabilising the fracture surfaces so that clots are not repeatedly disturbed. Arterial bleeding is high-pressure and may not stop with tamponade alone; it needs embolisation, packing or, rarely, surgical ligation.

Because the volume of a sphere rises with the cube of its radius, even a modest opening of the ring creates a large increase in potential space in the retroperitoneum. The pelvic retroperitoneum is also continuous with the rest of the retroperitoneal space, so a haematoma can track up into the flanks and down into the thighs and perineum, and tamponade fails when the peritoneum or fascial planes are torn.`,
        },
        {
          title: 'The lethal triad and coagulopathy',
          content: `Major pelvic bleeding rapidly produces the **lethal triad** of hypothermia, acidosis and coagulopathy. **Acute traumatic coagulopathy** begins within minutes of injury as a result of tissue damage and shock (activation of protein C, endothelial glycocalyx shedding, hyperfibrinolysis and fibrinogen consumption), even before any fluid is given. It is made worse by dilution with crystalloid, by hypothermia from exposure and cold fluids, by acidosis from hypoperfusion and by low ionised calcium after citrated blood. Fibrinogen is the first coagulation factor to fall to critical levels in major haemorrhage.

This physiology is the basis of **damage control resuscitation**: limit crystalloid, give blood products early in balanced ratios, give tranexamic acid early, accept a lower blood pressure until bleeding is controlled (unless there is a brain injury), keep the patient warm and replace calcium. It is also the basis of **damage control surgery** and **damage control orthopaedics**: do the minimum needed to stop bleeding and stabilise the pelvis, then restore physiology in intensive care before definitive fixation.`,
        },
      ],
    },
    {
      title: 'Classification of Pelvic Ring Injuries',
      content: `Classifications serve different purposes. **Young–Burgess** is mechanism-based and predicts associated injuries, blood loss and resuscitation needs, so it is the language of the trauma team. **Tile** and its descendant the **AO/OTA** classification are based on stability and guide definitive fixation. The **WSES** classification combines anatomy with physiology to guide emergency haemorrhage management. No classification replaces a careful look at the CT scan and the patient.`,
      subsections: [
        {
          title: 'Young–Burgess classification',
          content: `| Type | Injury | Stability | Typical concerns |
|---|---|---|---|
| LC-I | Transverse rami fractures with ipsilateral sacral impaction (buckle) fracture | Stable | Associated head, chest and abdominal injury |
| LC-II | LC-I plus ipsilateral iliac wing fracture (crescent fracture) or posterior SI disruption | Rotationally unstable, vertically stable | Moderate bleeding; bladder injury |
| LC-III | LC on the impact side with APC (open book) on the opposite side, the "windswept pelvis" | Unstable | Major bleeding, rolled-over crush mechanism |
| APC-I | Symphyseal widening of less than 2.5 cm, anterior SI ligaments stretched, ring intact | Stable | Usually minor |
| APC-II | Symphysis widened more than 2.5 cm, anterior SI, sacrospinous and sacrotuberous ligaments torn, posterior SI intact (hinged) | Rotationally unstable, vertically stable | Significant venous bleeding, urethral and bladder injury |
| APC-III | Complete disruption of anterior and posterior SI ligaments, hemipelvis separated | Rotationally and vertically unstable | Massive haemorrhage, highest transfusion needs, arterial injury |
| VS | Vertical displacement of hemipelvis through SI joint, sacrum or ilium with anterior disruption | Rotationally and vertically unstable | Arterial and neurological injury |
| CM | Combination of the above | Usually unstable | Depends on components |

The 2.5 cm threshold for symphyseal widening is a widely used guide rather than an absolute rule. APC-II, APC-III and VS injuries carry the highest risk of haemorrhage and transfusion; LC-I injuries rarely bleed significantly unless the patient is elderly or anticoagulated.`,
        },
        {
          title: 'Tile and AO/OTA classification',
          content: `| Tile type | Description | Examples |
|---|---|---|
| A: stable | Posterior arch intact | A1 avulsions (ASIS, AIIS, ischial tuberosity); A2 iliac wing or minimally displaced ring fractures; A3 transverse sacrococcygeal fractures |
| B: rotationally unstable, vertically stable | Partial posterior disruption | B1 open book (external rotation); B2 lateral compression (internal rotation), ipsilateral or contralateral (bucket handle); B3 bilateral type B injuries |
| C: rotationally and vertically unstable | Complete posterior disruption | C1 unilateral; C2 bilateral, one side B and one side C; C3 bilateral C (Tile's original scheme used C3 for an associated acetabular fracture) |

The AO/OTA classification codes the pelvic ring as 61 (and the acetabulum as 62) and uses the same A, B and C stability logic, with further subdivision for research and communication. In examinations, be able to map Young–Burgess onto Tile: APC-I and LC-I correspond broadly to stable or minimally unstable injuries, APC-II and LC-II to type B, and APC-III and VS to type C.`,
        },
        {
          title: 'WSES classification of pelvic trauma',
          content: `The World Society of Emergency Surgery (2017) proposed a classification that adds the patient's haemodynamic state to the mechanical pattern, because the emergency decisions depend more on physiology than on anatomy.

| WSES grade | Severity | Mechanical pattern | Haemodynamics |
|---|---|---|---|
| I | Minor | APC-I, LC-I | Stable |
| II | Moderate | LC-II, LC-III, APC-II, APC-III | Stable |
| III | Moderate | VS, CM | Stable |
| IV | Severe | Any pattern | Unstable |

Grade I injuries are usually managed non-operatively; grades II and III may need angiography if CT shows a contrast blush, and mechanical stabilisation; grade IV patients follow the haemorrhage control algorithm described later, whatever the fracture pattern.`,
        },
        {
          title: 'Denis classification of sacral fractures',
          content: `Sacral fractures are common in posterior ring injuries and are easily missed on plain films. Denis divided the sacrum into three vertical zones, with a rising risk of neurological injury from lateral to medial.

| Zone | Location | Neurological risk | Typical deficit |
|---|---|---|---|
| I | Lateral to the foramina, through the ala | Lowest (about 6% in Denis's series) | L5 root injury |
| II | Through the foramina | Intermediate (about 28%) | Sacral root injury, sciatica |
| III | Medial to the foramina, involving the central canal | Highest (about 57%) | Bladder, bowel and sexual dysfunction (cauda equina) |

Transverse fractures of the upper sacrum in zone III, and the U-shaped or H-shaped fractures produced by falls from height (spinopelvic dissociation), are particularly unstable and often missed.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `Assessment follows the ATLS sequence. The pelvis is part of **C, circulation with haemorrhage control**, in the primary survey: in any patient with shock after blunt trauma, the pelvis is one of the five places where blood can be lost in large volumes (the others being the chest, abdomen and retroperitoneum, long bones, and the floor or external bleeding). The examiner must answer three questions quickly: is the patient shocked, is the pelvis the likely source, and is the ring mechanically unstable?`,
      subsections: [
        {
          title: 'History and mechanism',
          content: `From the patient, the prehospital team or witnesses, establish:

- The **mechanism**: pedestrian struck, motorcycle or car crash (direction of impact, speed, ejection), fall (height, landing position), crush (what fell, for how long).
- **Time** since injury and the fluids or blood already given.
- **Symptoms**: pain in the groin, buttock, low back or hip; inability to stand or bear weight; inability to pass urine; numbness or weakness of the legs.
- **Background** (AMPLE history): allergies, medicines (especially anticoagulants and antiplatelet agents in older adults), past history, last meal, events.
- In women of childbearing age: the **possibility of pregnancy** and the date of the last menstrual period.

Any patient involved in a high-energy mechanism should be treated as having an unstable pelvic injury until proven otherwise, and a binder may be applied on mechanism alone if the patient is shocked.`,
        },
        {
          title: 'Examination of the pelvis',
          content: `**Inspection**: look for leg length discrepancy and rotational deformity of a lower limb without a femoral fracture (shortening and external rotation suggest an open book or vertical shear injury, internal rotation suggests lateral compression); bruising and swelling of the flanks, perineum, scrotum or labia; a **Destot sign** (a haematoma above the inguinal ligament or in the scrotum or thighs); wounds of the perineum, groin and buttocks; and blood at the urethral meatus.

**Palpation**: feel the iliac crests, pubic symphysis, SI joints and sacrum for tenderness, a gap or crepitus. Gentle compression of the iliac crests may reveal instability, but this manoeuvre must be **done once only, gently, by the most experienced clinician**, and is unnecessary if the X-ray or mechanism already make the diagnosis. Repeated "springing" of the pelvis dislodges clots and increases bleeding, and should never be done in a shocked patient with an obvious pelvic fracture.

**Rectal and vaginal examination**: inspect the perineum and, when indicated, perform a digital rectal examination to detect blood (rectal laceration), palpable bone fragments, loss of anal tone and a high-riding or impalpable prostate. A bony prominence or haematoma felt on rectal examination is the **Earle sign**. In women, a careful vaginal examination (speculum examination if there is bleeding) is essential, because vaginal lacerations from displaced rami fragments are easily missed and convert the injury to an open fracture.

**Neurological examination**: test L4 to S1 motor and sensory function, perianal sensation and anal tone, and document them before any intervention.

**Soft tissues**: look for a **Morel-Lavallée lesion**, a closed degloving injury in which the skin and subcutaneous fat are sheared off the underlying fascia, usually over the greater trochanter, flank or buttock, leaving a fluctuant collection of blood, fat and lymph.`,
        },
        {
          title: 'Signs of urethral and bladder injury',
          content: `Suspect **posterior urethral injury** in a male with a pelvic fracture who has any of: blood at the external urethral meatus, inability to void with a palpable bladder, perineal or scrotal haematoma, or a high-riding or impalpable prostate on rectal examination. A high-riding prostate is an unreliable sign in the acute setting because pelvic haematoma makes the prostate difficult to feel, so its absence does not exclude injury.

Suspect **bladder injury** when there is gross haematuria, suprapubic tenderness, inability to void, abdominal distension or rising urea and creatinine (from absorption of urine from the peritoneum in intraperitoneal rupture).

The classic teaching remains essential: **in a male with blood at the meatus after pelvic trauma, do not pass a urethral catheter until a retrograde urethrogram has excluded urethral injury**, because blind catheterisation can convert a partial tear into a complete one and introduce infection into the pelvic haematoma.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigation is driven by the patient's physiology. The haemodynamically unstable patient needs only the bedside tests that answer the immediate question (is there blood in the abdomen, chest or pelvis?) and should never be sent to the CT scanner, which in many hospitals is far from the emergency department. The stable patient should have a contrast-enhanced CT scan, which has largely replaced additional plain views.`,
      subsections: [
        {
          title: 'Bedside tests in the resuscitation room',
          content: `- **Blood**: group and crossmatch (activate the massive transfusion protocol early), full blood count, urea, electrolytes and creatinine, clotting screen and fibrinogen, arterial or venous blood gas with **lactate and base deficit** (markers of hypoperfusion that track resuscitation better than the haemoglobin, which may be normal early in acute bleeding). Viscoelastic tests (TEG or ROTEM) guide product replacement where available.
- **Pregnancy test** in all women of childbearing age.
- **Anteroposterior pelvic X-ray**: part of the ATLS adjuncts to the primary survey in blunt multisystem trauma. It identifies most high-risk patterns. Look systematically at the symphysis (widening more than 2.5 cm), pubic rami, iliac wings, SI joints (compare widths of the two sides), sacral foraminal lines (break in the arcuate lines suggests sacral fracture), the L5 transverse processes and the acetabula and hips. A pelvic X-ray taken after a binder has been applied can look deceptively normal because the binder reduces the injury. In a haemodynamically normal patient who is going straight to CT, ATLS accepts that the plain pelvic film may be omitted; in the shocked patient it remains essential.
- **eFAST**: in the shocked patient with a pelvic fracture, its main role is to detect or exclude **significant intraperitoneal blood**, which determines whether the patient needs a laparotomy. It cannot see retroperitoneal haemorrhage, and pelvic blood can leak into the peritoneal cavity in small amounts, so a minimal positive result needs interpretation in context. A negative eFAST does not exclude abdominal injury.`,
        },
        {
          title: 'CT and specialised imaging',
          content: `**Contrast-enhanced multidetector CT** of the chest, abdomen and pelvis (often with the head and cervical spine as part of a trauma CT) is the standard investigation for the haemodynamically stable or stabilised patient. It defines the fracture pattern and the posterior ring injury, shows the size of the pelvic haematoma, and identifies **active arterial extravasation (a contrast blush)**, which predicts the need for angioembolisation. Multiplanar and three-dimensional reconstructions help plan fixation; inlet and outlet views and Judet views are now mostly obtained as CT reconstructions rather than plain films.

**Retrograde urethrography** is performed in males with signs of urethral injury: 20–30 mL of water-soluble contrast is injected through a small catheter or a catheter tip placed just inside the meatus, with the patient in an oblique position. Extravasation with contrast reaching the bladder indicates a partial tear; extravasation without filling of the bladder suggests a complete rupture.

**CT cystography** (or conventional cystography if CT is unavailable) is indicated for gross haematuria with a pelvic fracture, or microscopic haematuria with signs suggesting bladder injury. The bladder must be **actively distended through the catheter** with at least 300–350 mL of dilute contrast in adults; passive filling from an intravenous contrast study is not adequate and can miss a rupture. Extraperitoneal rupture shows flame-shaped contrast in the perivesical tissues; intraperitoneal rupture shows contrast outlining loops of bowel and the paracolic gutters.

**Angiography** is both diagnostic and therapeutic and is described with haemorrhage control. **MRI** has a role in occult sacral and pubic insufficiency fractures in older adults and in the assessment of sacral nerve root injury.`,
        },
      ],
    },
    {
      title: 'Resuscitation and Initial Haemorrhage Control',
      content: `The initial management of the patient with a suspected major pelvic injury rests on four simple measures, all of which can be started by a junior doctor within minutes: call for senior help, close the pelvis, give blood early and give tranexamic acid. Everything else (packing, fixation, embolisation) follows from the patient's response.`,
      subsections: [
        {
          title: 'Applying a pelvic binder correctly',
          content: `A **pelvic circumferential compression device** (a commercial binder or a folded bed sheet) reduces pelvic volume in open book and vertically unstable injuries, realigns fracture surfaces, promotes tamponade of venous and bony bleeding and reduces pain and movement during transfer.

Steps of application:

1. Remove the patient's clothing and objects from the pockets, and check the perineum and back during a log roll if possible, because the binder will cover them.
2. Slide the binder or a folded sheet under the patient from the knees upwards, or by a minimal log roll, to lie at the level of the **greater trochanters**, not the iliac crests.
3. Tighten it symmetrically until the pelvis is reduced (commercial devices have a tension indicator); with a sheet, cross the ends over the front and secure them firmly with clamps or knots.
4. Internally rotate the lower limbs and tie the knees and feet together, which helps to close the pelvis.
5. Repeat the pelvic X-ray if possible to confirm reduction, and record the time of application.
6. Leave windows or cut-outs for femoral arterial access and catheterisation where possible.

A binder placed over the iliac crests or the abdomen does not close the ring and may even open it; it also impairs ventilation and abdominal examination. Binders should not be left on longer than necessary because of the risk of **pressure necrosis** of the skin over the trochanters and sacrum, particularly in older and thin patients and in those with a Morel-Lavallée lesion. The pressure areas should be inspected and padded, and the binder replaced by external or internal fixation once the patient is stable, ideally within 24–48 hours.

In **lateral compression** injuries the pelvis is already internally rotated, and over-tightening a binder could in theory displace the fracture further; in practice a binder applied with moderate tension is accepted as safe when the pattern is unknown and the patient is shocked. Once the pattern is known, the need for continued compression is reassessed.`,
        },
        {
          title: 'Damage control resuscitation',
          content: `- **Vascular access**: two large-bore cannulas in the upper limbs; avoid femoral lines on the side of a pelvic injury if possible because of possible iliac venous injury. Intraosseous access in the humerus or tibia is an option.
- **Blood early**: in a patient in haemorrhagic shock, move quickly to blood rather than crystalloid. Activate a **massive transfusion protocol** delivering red cells, plasma and platelets in a balanced ratio approaching 1:1:1, guided by laboratory or viscoelastic results as they become available. Where component therapy is unavailable, fresh whole blood is an acceptable and often life-saving alternative.
- **Limit crystalloid**: ATLS (10th edition) recommends an initial bolus of no more than about 1 litre of warmed isotonic crystalloid in adults, moving to blood if there is no sustained response.
- **Tranexamic acid**: 1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours, started **within 3 hours of injury** (the CRASH-2 regimen). Benefit is greatest when given early, and starting it after 3 hours is not recommended.
- **Permissive (restrictive) hypotension**: in the absence of traumatic brain injury, European guidelines suggest a target systolic pressure of about 80–90 mmHg until major bleeding is controlled; with severe traumatic brain injury a mean arterial pressure of at least 80 mmHg is recommended. Prolonged hypotension is harmful, so this is a bridge to haemorrhage control, not a treatment.
- **Fibrinogen and calcium**: replace fibrinogen with cryoprecipitate or fibrinogen concentrate when it falls below about 1.5 g/L; give calcium (for example 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate intravenously) when ionised calcium is low, which is common after several units of citrated blood.
- **Prevent hypothermia**: warm fluids and blood, warm the room, cover the patient, and use forced-air warming where available.
- **Urine output** is monitored by suprapubic catheter if a urethral injury is suspected and a urethral catheter cannot be passed safely.

The patient's response to the first units of blood classifies them as a **responder**, a **transient responder** or a **non-responder**, and this response, rather than the fracture pattern, drives the next decision.`,
        },
        {
          title: 'Looking for other sources of bleeding',
          content: `A pelvic fracture is an easy and tempting explanation for shock, but in many patients the main bleeding is elsewhere. Before committing to a pelvic strategy, the team must actively exclude:

- **Haemothorax**: chest X-ray and eFAST of the pleural spaces; chest drain if present.
- **Intraperitoneal haemorrhage**: eFAST of the abdomen, or diagnostic peritoneal aspiration (performed above the umbilicus in the presence of a pelvic fracture, to avoid entering the pelvic haematoma) if ultrasound is unavailable.
- **Long bone fractures**: bilateral femoral shaft fractures can account for several litres; splint them in traction.
- **External bleeding**: scalp wounds and perineal wounds can bleed heavily and should be controlled by pressure or suturing.

Only once these have been assessed can the clinician decide that the pelvis is the main source and follow the pelvic algorithm.`,
        },
      ],
    },
    {
      title: 'Algorithm for the Haemodynamically Unstable Pelvis',
      content: `There is no single correct algorithm for all hospitals; the right one depends on what the hospital can deliver at 2 a.m. The WSES, Eastern Association for the Surgery of Trauma (EAST) and ATLS guidance agree on the principles: early binder, damage control resuscitation, exclusion of other bleeding, then mechanical and/or angiographic haemorrhage control chosen according to the eFAST result, the patient's response and local resources. A practical algorithm is set out below.

1. Primary survey with simultaneous resuscitation; apply a pelvic binder at the trochanters; give tranexamic acid; activate the massive transfusion protocol.
2. Perform chest and pelvic X-rays and eFAST in the resuscitation room.
3. If the patient responds and stabilises, obtain contrast-enhanced CT; if CT shows a contrast blush, proceed to angioembolisation where available, then plan definitive fixation.
4. If the patient remains unstable and the eFAST shows significant intraperitoneal blood, go to the operating theatre for laparotomy, combined with preperitoneal pelvic packing and external fixation as required.
5. If the patient remains unstable and the eFAST is negative, the pelvis is the likely source: proceed to angioembolisation if it is immediately available, or to preperitoneal pelvic packing with anterior external fixation (or a C-clamp for posterior instability) in theatre.
6. If the patient remains unstable after packing, proceed to angiography to control arterial bleeding where available; where it is unavailable, consider re-packing, bilateral internal iliac artery ligation as a last resort, and transfer once stabilised.
7. If the patient is in extremis or near cardiac arrest, consider REBOA in zone III (where the skills exist) or resuscitative thoracotomy with aortic cross-clamping, as a bridge to definitive haemorrhage control.

Throughout, the clock matters: time spent waiting for an interventional radiology team to assemble is time the patient is bleeding, and many centres set a target of starting angiography or packing within about 60 minutes of arrival.`,
      subsections: [
        {
          title: 'Preperitoneal pelvic packing',
          content: `Preperitoneal (extraperitoneal) pelvic packing directly tamponades the venous plexus and fracture surfaces, which are the main sources of bleeding. It requires no special equipment, can be completed in about 20 minutes by a trained surgeon, and is particularly valuable where angiography is unavailable.

Technique in outline:

1. Supine position, binder or external fixator in place (packing works best against a stable ring), skin preparation from the nipples to the knees.
2. A lower midline incision of about 8 cm from the pubic symphysis upwards (or a Pfannenstiel incision); divide the linea alba and keep the peritoneum intact. If a laparotomy is also needed, a separate supra-umbilical midline incision is often used, or the incision is extended.
3. The pelvic haematoma has often already dissected the preperitoneal space; displace the bladder to one side and pass the hand along the pelvic brim towards the SI joint.
4. Place three large laparotomy packs on each side: the first posteriorly near the SI joint below the pelvic brim, the second in the middle of the paravesical space, and the third anteriorly in the retropubic space.
5. Close the fascia over the packs, and plan removal or change in theatre after 24–48 hours once physiology has been corrected.

Packing does not control major arterial bleeding reliably, so patients who remain unstable after packing should proceed to angiography if it is available. The main complications are infection (especially with prolonged packing or open fractures) and abdominal compartment syndrome.`,
        },
        {
          title: 'External fixation and the C-clamp',
          content: `**Anterior external fixation** stabilises the ring, reduces volume in open book injuries, keeps the fracture surfaces still so that clots can form, and provides a firm frame against which packing can work. It is quick and can be applied in the emergency department or theatre.

| Pin site | Advantages | Disadvantages |
|---|---|---|
| Iliac crest (gluteal pillar), 2–3 pins per side | Can be inserted without image intensifier; fast | Poorer purchase in thin crest; less control of posterior ring; pins may leave the bone |
| Supra-acetabular (from the anterior inferior iliac spine region) | Stronger bone; better control; frame sits lower and allows laparotomy | Needs fluoroscopy; risk to the lateral femoral cutaneous nerve and hip joint |

An anterior frame does not control a completely disrupted posterior ring well. The **pelvic C-clamp** applies compression directly across the posterior pelvis, through pins placed on the lateral ilium at the level of the SI joints, and is used for haemodynamically unstable APC-III and VS injuries. It is contraindicated in fractures of the iliac wing (the pins may pass into the pelvis) and in comminuted transforaminal sacral fractures (where compression can injure nerve roots), and it needs training and imaging to apply safely.`,
        },
        {
          title: 'Angioembolisation and REBOA',
          content: `**Angioembolisation** is the treatment of choice for **arterial** pelvic bleeding. Indications include a contrast blush on CT in a stable or stabilised patient, and persisting haemodynamic instability after the pelvis has been mechanically stabilised and other sources excluded (or after packing). Selective embolisation of the bleeding branch with coils or gelatin sponge is preferred; non-selective bilateral internal iliac embolisation with gelatin sponge is used when the patient is unstable and the bleeding point cannot be identified quickly. Complications include gluteal muscle necrosis, bladder or rectal ischaemia, impotence and contrast nephropathy, though serious ischaemia is uncommon.

**REBOA** (resuscitative endovascular balloon occlusion of the aorta) is inserted through the common femoral artery and inflated to occlude the aorta temporarily, supporting central perfusion while definitive control is achieved.

| REBOA zone | Location | Use |
|---|---|---|
| I | Descending thoracic aorta, from the left subclavian to the coeliac artery | Intra-abdominal or combined bleeding |
| II | Paravisceral aorta, coeliac to lowest renal artery | Not an occlusion zone |
| III | Infrarenal aorta to the bifurcation | Pelvic and junctional haemorrhage |

REBOA is a bridge, not a treatment. Prolonged occlusion causes ischaemia of the viscera and limbs, reperfusion injury and acidosis; its evidence base is still evolving, and its use requires a trained team and an immediately available plan for definitive control. It is not established practice in most Nigerian hospitals.`,
        },
      ],
    },
    {
      title: 'Associated Injuries',
      content: `The forces that disrupt the pelvic ring are large, and associated injuries are the rule rather than the exception in high-energy injuries. Head and chest injuries are frequent causes of death. Within the pelvis, the bladder, urethra, rectum, vagina and nerves must be assessed specifically, and the timing of their treatment coordinated with orthopaedic fixation. The retroperitoneal pelvic haematoma (zone III of the retroperitoneum) found at laparotomy after **blunt** trauma should **not be explored** if it is not expanding, because opening it releases tamponade; it is controlled by packing, fixation or embolisation. In **penetrating** trauma, by contrast, pelvic retroperitoneal haematomas are generally explored, because a named vessel is likely to be injured.`,
      subsections: [
        {
          title: 'Bladder injury',
          content: `Most blunt bladder ruptures occur in patients with pelvic fractures, although only a minority of patients with pelvic fractures have a bladder injury.

| Feature | Extraperitoneal rupture | Intraperitoneal rupture |
|---|---|---|
| Mechanism | Laceration by bone fragments or shearing at the bladder base | Burst of a full bladder at the dome from a blow to the lower abdomen |
| Cystogram | Flame-shaped contrast in perivesical tissues | Contrast around bowel loops and in paracolic gutters |
| Biochemistry | Usually normal | Rising urea and creatinine from peritoneal absorption of urine |
| Management | Usually catheter drainage for about 2 weeks, with a cystogram before removal | Surgical repair at laparotomy in two layers, with catheter drainage |

Even an extraperitoneal rupture should be **repaired surgically** when the bladder neck is involved, when bone fragments project into the bladder, when there is an associated rectal or vaginal injury, when drainage is inadequate, or when the patient is undergoing open fixation of the anterior ring (repair then reduces the risk of infection of the plate).`,
        },
        {
          title: 'Posterior urethral injury',
          content: `Pelvic fracture urethral injury affects the posterior (membranous or bulbomembranous) urethra in males; in females urethral injury is rare and usually accompanies vaginal laceration and severe displacement. The urethra may be partially or completely ruptured.

Initial management:

- Confirm with **retrograde urethrography** when there are clinical signs.
- In an unstable patient, or where urethrography is not available, divert the urine by **suprapubic cystostomy** (percutaneous if the bladder is palpable or seen on ultrasound, or open at laparotomy). Place the suprapubic tube high in the midline so that it does not interfere with later pelvic surgery.
- Guidance differs on whether a single gentle attempt at urethral catheterisation by an experienced clinician is acceptable in a partial tear: EAU guidance allows it in selected cases, but in most settings, and certainly for juniors, the safest approach is suprapubic drainage.
- **Early endoscopic realignment** (within days, in a stable patient, by a urologist) is an option in some centres and may reduce the length of subsequent stricture, but it does not reliably prevent stricture.

Definitive treatment of the resulting stricture or distraction defect is usually by **delayed urethroplasty** about 3 months after injury, once the haematoma has resolved and the patient has recovered. Long-term complications include stricture, erectile dysfunction (often from the pelvic injury itself rather than the urethral repair) and incontinence.`,
        },
        {
          title: 'Soft tissue and neurological injuries',
          content: `**Morel-Lavallée lesions** are closed degloving injuries that may be missed under a binder. The collection contains necrotic fat and is colonised in a significant proportion of cases, so surgical incisions through it carry a high risk of infection. Small lesions may settle with compression; larger ones need percutaneous drainage or open debridement with drains, ideally before definitive fixation through the area.

**Neurological injury** to the lumbosacral plexus or sacral roots is common in VS injuries and in zone II and III sacral fractures. Documented early, it guides the urgency of sacral decompression and reduction, and it is a major determinant of long-term disability (foot drop, sensory loss, bladder, bowel and sexual dysfunction).

**Abdominal visceral injury** (liver, spleen, small bowel and mesentery, diaphragm) is common with LC injuries, and **thoracic aortic injury** has been reported in association with APC injuries from frontal impacts. A tertiary survey within 24 hours, after the patient has stabilised, is essential to find injuries missed during resuscitation.`,
        },
      ],
    },
    {
      title: 'Open Pelvic Fractures',
      content: `An open pelvic fracture is one in which the fracture communicates with a wound of the skin, perineum, vagina or rectum. These injuries combine the haemorrhage of a high-energy pelvic disruption with the loss of the tamponade effect of an intact soft tissue envelope and the risk of faecal contamination, so bleeding is harder to control and pelvic sepsis is a major late killer. They are often missed when the wound is hidden in the perineum, the gluteal fold, the rectum or the vagina, which is why the perineum and the rectum and vagina must be examined in every patient with a significant pelvic fracture.`,
      subsections: [
        {
          title: 'Wound zones and faecal diversion',
          content: `Faringer and colleagues described three wound zones that help predict the risk of faecal contamination and the need for diversion.

| Zone | Location | Contamination risk | Usual implication |
|---|---|---|---|
| I | Perineum, anterior pubis, medial buttocks, posterior sacrum | High | Diverting colostomy usually indicated |
| II | Medial thigh and genital crease | Moderate | Diversion selectively |
| III | Posterolateral buttock and iliac crest | Low | Diversion rarely needed |

A **diverting loop sigmoid colostomy** (or end colostomy) is indicated for rectal injuries, perineal wounds at high risk of faecal soiling (zone I), and extensive perineal wounds that cannot be kept clean. It should be fashioned high on the abdominal wall, away from the planned incisions and external fixator pin sites. Practice has moved from routine to more selective diversion, and some centres manage carefully selected wounds with debridement and negative pressure wound therapy, but where perineal hygiene cannot be guaranteed, early diversion remains the safer choice.`,
        },
        {
          title: 'Management of the open fracture',
          content: `1. Control haemorrhage as for closed injuries; pack perineal and vaginal wounds directly in addition to binder, packing, fixation or embolisation.
2. Give intravenous antibiotics as soon as possible: cover for Gram-positive organisms for skin wounds (for example a first-generation cephalosporin such as cefazolin), with added Gram-negative and anaerobic cover (for example metronidazole, with an aminoglycoside or a broader-spectrum agent according to local policy) for perineal, rectal and vaginal wounds.
3. Give tetanus prophylaxis according to immunisation history: tetanus toxoid, with human tetanus immunoglobulin for tetanus-prone wounds in patients who are not fully immunised.
4. Perform thorough surgical debridement of devitalised tissue, washout, and repeated "second-look" debridements every 24–48 hours until the wound is clean.
5. Repair accessible rectal injuries and divert the faecal stream as indicated; routine washout of the distal rectal stump is no longer recommended.
6. Repair vaginal lacerations, and assess the bladder and urethra.
7. Stabilise the pelvis, initially with external fixation; definitive internal fixation is delayed until the wound is clean.
8. Close or cover the wound with delayed primary closure, negative pressure therapy, skin grafts or flaps, with plastic surgical input for large defects.`,
        },
      ],
    },
    {
      title: 'Definitive Management of Pelvic Ring Injuries',
      content: `Once the patient has survived the first 24–48 hours and physiology has been restored (normal lactate, no ongoing transfusion need, normothermia, correction of coagulopathy), definitive treatment aims for a stable, painless pelvis with equal leg lengths, allowing the patient to sit, stand and walk. The decision between non-operative and operative treatment depends mainly on the **stability of the posterior ring** and the **displacement** of the fractures.`,
      subsections: [
        {
          title: 'Non-operative treatment',
          content: `Non-operative care is appropriate for:

- Avulsion fractures (anterior superior iliac spine, anterior inferior iliac spine, ischial tuberosity) in adolescents.
- Isolated iliac wing fractures that do not involve the ring or the acetabulum.
- Stable ring injuries: LC-I injuries, APC-I injuries and minimally displaced pubic rami fractures, including most fragility fractures of the pubic rami in older adults.

Treatment consists of adequate analgesia, thromboprophylaxis and early mobilisation with weight bearing as tolerated under physiotherapy supervision. Follow-up X-rays in the first one to two weeks after mobilisation are advisable for LC injuries with sacral involvement, because some initially "stable" injuries displace once the patient stands; examination under anaesthesia or stress views are used in some centres to identify occult instability.`,
        },
        {
          title: 'Operative fixation by injury pattern',
          content: `| Injury | Usual definitive approach |
|---|---|
| APC-II | Symphyseal plating through a Pfannenstiel incision; some surgeons add an iliosacral screw |
| APC-III | Symphyseal plating plus posterior fixation (percutaneous iliosacral screws or anterior SI plating) |
| LC-II | Fixation of the crescent fracture (open reduction and plating or percutaneous screws) if displaced or unstable |
| LC-III | Fixation of both sides according to their components |
| VS | Reduction of the vertical displacement (often with traction) and posterior fixation with iliosacral screws or plates, plus anterior fixation |
| Displaced zone II or III sacral fracture, spinopelvic dissociation | Iliosacral screws or lumbopelvic (spinopelvic) fixation, with decompression for neurological deficit |

Anterior options include symphyseal plates, pubic rami screws, external fixation retained as definitive treatment, and subcutaneous anterior internal fixators (INFIX). Posterior options include percutaneous **iliosacral screws** under fluoroscopy (the workhorse, requiring good-quality intraoperative imaging and an understanding of the sacral corridors), anterior SI joint plating, posterior tension band plates and spinopelvic fixation.

The timing of definitive fixation is a balance. Fixation within the first few days, once physiology allows, makes reduction easier, reduces blood loss compared with surgery for old displaced injuries, eases nursing and mobilisation, and reduces pulmonary complications. Surgery during the inflammatory "second hit" period in a patient who is not yet resuscitated is harmful, so damage control orthopaedics (binder or external fixator first, definitive fixation later) is used in the physiologically unstable patient. Reduction becomes much harder after about 2–3 weeks.`,
        },
        {
          title: 'When fixation is not available',
          content: `In hospitals without fluoroscopy, implants or a pelvic surgeon, or when the patient cannot afford fixation, non-operative methods can still produce acceptable results:

- **Skeletal traction** through the distal femur or proximal tibia on the affected side for vertically displaced injuries, with substantial weights (often more than for a femoral shaft fracture), adjusted on serial X-rays until the leg lengths are equal, usually for about 6–8 weeks.
- **Pelvic sling (hammock)** suspension to close an open book injury. It must **not** be used for lateral compression injuries because it would compress the pelvis further.
- **External fixation** maintained as definitive treatment for anterior and rotationally unstable injuries, for about 6–12 weeks, with meticulous pin-site care.

These methods demand long hospital stays and careful nursing to prevent pressure ulcers, venous thromboembolism, chest infection and joint stiffness, and they are less reliable than fixation for vertically unstable injuries, which often heal with shortening and chronic posterior pain. Early referral to a centre with pelvic surgery should be arranged when the patient's condition and finances permit.`,
        },
      ],
    },
    {
      title: 'Complications and Prognosis',
      content: `Complications after pelvic fracture are frequent and can be divided into early complications, mostly physiological and related to haemorrhage, immobility and infection, and late complications, mostly mechanical, neurological, urological and sexual.

| Early complications | Late complications |
|---|---|
| Haemorrhagic shock and death | Malunion with leg length discrepancy and pelvic obliquity |
| Acute kidney injury, rhabdomyolysis | Non-union, chronic posterior (SI) pain |
| ARDS, fat embolism, pneumonia | Urethral stricture, incontinence |
| Venous thromboembolism | Erectile dysfunction, dyspareunia |
| Abdominal compartment syndrome after massive resuscitation or packing | Persistent neurological deficit (foot drop, sacral root dysfunction) |
| Infection of packs, wounds, implants; pelvic sepsis after open fractures | Post-traumatic arthritis and heterotopic ossification (acetabular injuries) |
| Pressure necrosis from binders, gluteal necrosis after embolisation | Obstetric problems from a narrowed or deformed birth canal |`,
      subsections: [
        {
          title: 'Venous thromboembolism prevention',
          content: `Pelvic and acetabular fractures carry one of the highest risks of deep vein thrombosis and pulmonary embolism in trauma, from immobility, venous injury and the hypercoagulable state that follows the early coagulopathy. Mechanical prophylaxis (graduated compression or intermittent pneumatic compression of the uninjured limbs, and early mobilisation) should be started on admission. Pharmacological prophylaxis with **low molecular weight heparin** (for example enoxaparin 40 mg subcutaneously once daily; some trauma protocols use 30 mg twice daily) should be started as soon as bleeding has been controlled, which is usually within 24–48 hours of injury in the absence of contraindications such as an expanding intracranial haematoma. Guidelines differ on the exact timing and dose, and the decision should be reviewed daily by the senior team. Inferior vena cava filters are reserved for patients with a contraindication to anticoagulation who are at very high risk.`,
        },
        {
          title: 'Prognosis and long-term outcome',
          content: `Survival depends mainly on the severity of associated injuries (particularly the head and chest), the patient's age and comorbidity, and how rapidly haemorrhage is controlled. Among survivors of unstable ring injuries, a substantial proportion report chronic pain, a limp, inability to return to heavy manual work, and urinary or sexual dysfunction. Outcome is better when the posterior ring is anatomically reduced and leg lengths are restored, and worse with residual posterior displacement, sacral nerve root injury and urethral injury.

Older adults with fragility fractures of the pelvis have a mortality in the year after injury that has been reported to be comparable to that after hip fracture in some series, reflecting their frailty, and many lose independence. Rehabilitation, nutrition, osteoporosis treatment and falls prevention are therefore an integral part of management.

For women of reproductive age, pelvic malunion and symphyseal plates are not by themselves absolute indications for caesarean delivery, but a markedly deformed pelvis may obstruct labour; obstetric review in a future pregnancy is sensible. Erectile dysfunction after pelvic fracture urethral injury is common, and men should be counselled and referred for urological and psychosexual care.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Older Adults and Pregnancy',
      content: `The principles of resuscitation and haemorrhage control apply to all patients, but the anatomy, injury patterns and priorities differ in children, older adults and pregnant women.`,
      subsections: [
        {
          title: 'Children',
          content: `The child's pelvis is more elastic, with thick periosteum and cartilaginous joints and an open **triradiate cartilage**, so it can absorb more energy before fracturing. Consequently, a pelvic fracture in a child indicates a large transfer of energy, and **associated injuries (head, abdominal and urological) are more often the cause of death than pelvic bleeding itself**. Significant pelvic haemorrhage requiring angiography is less frequent than in adults, but it does occur.

The **Torode and Zieg** classification is widely used: type I avulsion fractures; type II iliac wing fractures; type III simple ring fractures (modified into IIIA, anterior ring only, and IIIB, stable anterior and posterior ring injuries); type IV ring disruptions with instability, including fractures involving the acetabulum.

Most paediatric pelvic fractures are managed non-operatively. A binder can be used in shocked children, sized appropriately (a sheet folded to the child's size). Fixation is reserved for unstable ring injuries and displaced acetabular fractures. Injury to the triradiate cartilage can cause premature closure and a shallow acetabulum with later hip subluxation, so these children need follow-up until skeletal maturity. In adolescents, apophyseal avulsion fractures from sport (sartorius from the ASIS, rectus femoris from the AIIS, hamstrings from the ischial tuberosity) are common and are treated with rest and graded rehabilitation, with fixation only for widely displaced fragments.`,
        },
        {
          title: 'Older adults and fragility fractures',
          content: `In older adults a fall from standing height can produce pubic rami fractures, sacral insufficiency fractures and, less often, unstable ring injuries. These injuries are frequently underestimated:

- A posterior (sacral) fracture accompanies an apparently isolated pubic ramus fracture in a large proportion of cases when CT is performed.
- Older patients on anticoagulants or antiplatelet agents can bleed significantly even from low-energy LC-I fractures, and their physiological reserve is limited; beta blockers may mask tachycardia.
- Prolonged bed rest rapidly causes delirium, pneumonia, pressure ulcers, venous thromboembolism and loss of independence.

The **Rommens and Hofmann** classification of fragility fractures of the pelvis (FFP) grades these injuries: FFP I anterior injury only; FFP II non-displaced posterior injury; FFP III displaced unilateral posterior injury; FFP IV displaced bilateral posterior injury. Types I and II are usually managed non-operatively with early mobilisation; failure to mobilise because of pain, progression of displacement, and types III and IV are indications to consider minimally invasive fixation such as percutaneous iliosacral screws. Management should include reversal or adjustment of anticoagulation, multimodal analgesia that limits opioids, orthogeriatric review, investigation and treatment of osteoporosis, and falls prevention.`,
        },
        {
          title: 'Pregnancy',
          content: `Two patients are at risk, and the best treatment for the fetus is optimal resuscitation of the mother.

- From about 20 weeks of gestation, relieve aortocaval compression by **manual displacement of the uterus to the left** or a left lateral tilt on a spinal board.
- Pregnant women can lose a large volume of blood before the pulse and blood pressure change, while the fetus is already compromised by uteroplacental shunting.
- Pelvic fractures in pregnancy are associated with **placental abruption**, uterine rupture and direct fetal injury, especially fetal skull fracture when the head is engaged.
- **Necessary imaging must not be withheld** because of pregnancy; the radiation dose from a pelvic X-ray or a single trauma CT is generally below the threshold associated with fetal harm, but unnecessary repeats should be avoided and the radiologist informed.
- Arrange **cardiotocographic monitoring** from viability (commonly for at least 4–6 hours after significant trauma, and longer if there are contractions, bleeding or abnormal traces), obstetric review, and give **anti-D immunoglobulin** to Rhesus-negative women; a Kleihauer–Betke test estimates the volume of fetomaternal haemorrhage.
- Binders, external fixation and angioembolisation can be used, with appropriate shielding and adjustments; caesarean section may be required for fetal distress or to gain access, and resuscitative hysterotomy is considered in maternal cardiac arrest from about 20 weeks.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `In most Nigerian and West African hospitals the ideal algorithm, with a CT scanner beside the resuscitation room, a 24-hour interventional radiology service and a component blood bank, is not available. The aim is to do the simple things very well and to have a local plan agreed in advance.

- **Prehospital and arrival**: teach ambulance crews, nurses and emergency staff to recognise high-risk mechanisms and to apply a sheet binder at the trochanters; the patient should arrive with the pelvis already closed.
- **Binders**: a folded bed sheet secured with clamps costs almost nothing and is effective. Every emergency department should have sheets and clamps ready and staff trained in correct placement.
- **Tranexamic acid**: cheap, widely available and effective if given within 3 hours; it should be stocked in every emergency department and theatre.
- **Blood**: walking blood bank and family donor systems, early communication with the blood bank, and fresh whole blood when components are unavailable. Blood should be warmed.
- **Imaging**: the pelvic X-ray and bedside ultrasound are the essential tools; CT is for the stable patient. Do not transfer an unstable patient to another building or hospital for CT.
- **Haemorrhage control without angiography**: preperitoneal pelvic packing combined with anterior external fixation is the key procedure, and general surgeons in district and teaching hospitals should be trained in it. Bilateral internal iliac artery ligation is a last resort; it reduces pulse pressure but is often ineffective because of the extensive collateral circulation and does not control venous bleeding.
- **Urethral injury**: when urethrography is unavailable, a suprapubic catheter is the safe default in a man with blood at the meatus.
- **Definitive care**: plan early referral to a centre with pelvic expertise when fixation is needed, and use traction, slings and external fixation appropriately when it is not.
- **Nursing**: pressure care, chest physiotherapy, thromboprophylaxis and early mobilisation prevent many late deaths and are within the reach of every hospital.
- **Audit and teaching**: regular trauma meetings reviewing pelvic deaths, and simulation of binder application and packing, improve outcomes more than expensive equipment.`,
      subsections: [
        {
          title: 'A summary plan for the first hour',
          content: `| Time | Action |
|---|---|
| On arrival | Primary survey, call senior surgeon, anaesthetist and orthopaedic surgeon; binder at trochanters if shocked or high-energy mechanism |
| First 10 minutes | Two large-bore cannulas, bloods including crossmatch, gas and lactate; tranexamic acid 1 g; activate massive transfusion |
| First 20 minutes | Chest and pelvic X-ray, eFAST; look for other bleeding sources; warm the patient |
| By 30 minutes | Decide: responder to CT; non-responder with positive eFAST to laparotomy with packing; non-responder with negative eFAST to packing and external fixation or angiography |
| By 60 minutes | Haemorrhage control under way in theatre or angiography suite; continuing balanced transfusion, calcium and fibrinogen |
| After control | Intensive care, correction of the lethal triad, tertiary survey, planning of urological and definitive orthopaedic care |`,
        },
      ],
    },
  ],

  keyPoints: [
    `The pelvic ring is held together by strong ligaments; the posterior sacroiliac complex is the key to stability, and a ring rarely breaks in only one place.`,
    `Lateral compression is the commonest pattern of pelvic ring injury; anteroposterior compression (open book) and vertical shear injuries increase pelvic volume and carry the highest risk of haemorrhage.`,
    `Most pelvic bleeding is venous and from cancellous bone and responds to volume reduction and tamponade; a minority is arterial, often from the superior gluteal or internal pudendal artery, and needs embolisation.`,
    `A pelvic binder or folded sheet must be applied at the level of the greater trochanters, not the iliac crests, with the knees and feet tied together.`,
    `Do not spring the pelvis repeatedly; a single gentle examination by an experienced clinician is enough, and none is needed when the X-ray shows the injury.`,
    `Damage control resuscitation means early blood in balanced ratios, limited crystalloid, tranexamic acid within 3 hours, permissive hypotension in the absence of brain injury, warming and calcium replacement.`,
    `In the unstable patient, eFAST decides the next step: significant intraperitoneal blood indicates laparotomy, while a negative eFAST points to the pelvis and to packing, external fixation or angioembolisation.`,
    `Preperitoneal pelvic packing with external fixation is the realistic haemorrhage control procedure in hospitals without interventional radiology.`,
    `A contrast blush on CT indicates arterial bleeding and the need for angioembolisation where available.`,
    `Blood at the meatus in a male means no urethral catheter until a retrograde urethrogram has been performed; a suprapubic catheter is the safe alternative.`,
    `Extraperitoneal bladder rupture is usually treated by catheter drainage; intraperitoneal rupture requires surgical repair.`,
    `Every significant pelvic fracture needs inspection of the perineum and rectal and vaginal examination to detect an open fracture; zone I perineal wounds and rectal injuries usually need faecal diversion.`,
    `Older adults can bleed from low-energy fractures, often have a hidden posterior injury, and need early mobilisation, orthogeriatric care and osteoporosis treatment.`,
  ],

  examTips: [
    `When asked to manage a shocked patient with a pelvic fracture, structure the answer as ATLS primary survey, binder at the trochanters, damage control resuscitation and tranexamic acid, exclusion of other bleeding sources, then an eFAST-driven decision between laparotomy, packing with external fixation and angioembolisation.`,
    `Know the Young–Burgess types and their ligament injuries in a table, and be able to map them onto Tile A, B and C.`,
    `Remember the 2.5 cm threshold of symphyseal widening that separates APC-I from APC-II, and that APC-III involves complete posterior SI disruption.`,
    `Viva examiners often ask why a pelvic retroperitoneal haematoma found at laparotomy after blunt trauma should not be opened: it is tamponaded venous bleeding, and opening it releases the tamponade.`,
    `For urology questions, distinguish extraperitoneal from intraperitoneal bladder rupture by mechanism, cystogram appearance, biochemistry and treatment, and remember the indications for repairing an extraperitoneal rupture.`,
    `Quote the CRASH-2 tranexamic acid regimen precisely: 1 g intravenously over 10 minutes, then 1 g over 8 hours, started within 3 hours of injury.`,
    `Mention adaptations for a resource-limited setting in essay answers: sheet binders, whole blood, preperitoneal packing and suprapubic cystostomy show examiners you can practise safely in Nigeria.`,
  ],

  clinicalPearls: [
    `A normal-looking pelvic X-ray taken after a binder has been applied does not exclude a major ring injury; the binder may have reduced it.`,
    `Shortening and external rotation of a leg with no femoral fracture is an open book or vertical shear pelvic injury until proved otherwise.`,
    `A fracture of the L5 transverse process on the pelvic X-ray is a clue to vertical instability through avulsion by the iliolumbar ligament.`,
    `If the patient remains shocked despite a correctly applied binder, a negative eFAST and no chest or limb source, think arterial pelvic bleeding and move to packing or angiography without delay.`,
    `In women, a displaced pubic ramus fragment can lacerate the vagina; always look, because a missed vaginal laceration is a missed open fracture.`,
    `Diagnostic peritoneal aspiration in a patient with a pelvic fracture should be performed above the umbilicus to avoid entering the pelvic haematoma.`,
    `Pad and inspect the skin under a binder; pressure necrosis over the trochanters and sacrum can appear within a day in thin or older patients.`,
    `Site a colostomy and a suprapubic catheter high on the abdominal wall, away from future Pfannenstiel incisions and external fixator pins.`,
  ],

  commonMistakes: [
    `Applying the binder or sheet over the iliac crests or abdomen, where it does not close the ring and impairs breathing and examination.`,
    `Repeatedly springing or rocking the pelvis to demonstrate instability, which disrupts clot and worsens bleeding.`,
    `Passing a urethral catheter in a man with blood at the meatus before a retrograde urethrogram, converting a partial tear to a complete one.`,
    `Sending a haemodynamically unstable patient to the CT scanner instead of controlling haemorrhage first.`,
    `Giving several litres of crystalloid while waiting for blood, worsening dilutional coagulopathy, acidosis and hypothermia.`,
    `Attributing all shock to the pelvic fracture and missing a haemothorax, intra-abdominal bleeding or bilateral femoral fractures.`,
    `Failing to examine the perineum, rectum and vagina and so missing an open pelvic fracture.`,
    `Treating an apparently isolated pubic ramus fracture in an older adult on anticoagulants as trivial, missing a posterior injury and ongoing bleeding.`,
    `Using a pelvic sling for a lateral compression injury, which compresses the pelvis further.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Coccolini F, Stahel PF, Montori G, et al. Pelvic trauma: WSES classification and guidelines. World Journal of Emergency Surgery. 2017;12:5.`,
    `Burgess AR, Eastridge BJ, Young JW, et al. Pelvic ring disruptions: effective classification system and treatment protocols. Journal of Trauma. 1990;30(7):848–856.`,
    `Tile M. Pelvic ring fractures: should they be fixed? Journal of Bone and Joint Surgery (British). 1988;70(1):1–12.`,
    `Denis F, Davis S, Comfort T. Sacral fractures: an important problem. Retrospective analysis of 236 cases. Clinical Orthopaedics and Related Research. 1988;(227):67–81.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Critical Care. 2023;27:80.`,
    `Cullinane DC, Schiller HJ, Zielinski MD, et al. Eastern Association for the Surgery of Trauma practice management guidelines for hemorrhage in pelvic fracture: update and systematic review. Journal of Trauma. 2011;71(6):1850–1868.`,
    `Faringer PD, Mullins RJ, Feliciano PD, Duwelius PJ, Trunkey DD. Selective fecal diversion in complex open pelvic fractures from blunt trauma. Archives of Surgery. 1994;129(9):958–963.`,
    `Rommens PM, Hofmann A. Comprehensive classification of fragility fractures of the pelvic ring: recommendations for surgical treatment. Injury. 2013;44(12):1733–1744.`,
    `European Association of Urology. EAU Guidelines on Urological Trauma. Arnhem: EAU Guidelines Office; current edition.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Tornetta P, Ricci WM, Ostrum RF, McQueen MM, McKee MD, Court-Brown CM, editors. Rockwood and Green's Fractures in Adults. 9th ed. Philadelphia: Wolters Kluwer; 2019.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in after a head-on collision. His pulse is 130 per minute and blood pressure 82/50 mmHg. Chest X-ray is normal. The pelvic X-ray shows symphyseal diastasis of 4 cm and widening of the right sacroiliac joint. What is the most appropriate immediate step?`,
      options: [
        `Examine the pelvis repeatedly by lateral compression to confirm instability`,
        `Transfer the patient urgently for contrast-enhanced CT of the abdomen and pelvis`,
        `Apply a pelvic binder at the level of the greater trochanters`,
        `Insert a urethral catheter to monitor urine output`,
        `Apply a binder at the level of the iliac crests`,
      ],
      correctAnswer: 2,
      explanation: `This is an open book (APC) injury in a shocked patient; closing the pelvis with a binder at the greater trochanters reduces pelvic volume and promotes tamponade of venous and bony bleeding, and should be done immediately alongside resuscitation. Repeated springing dislodges clot. An unstable patient should not go to CT. A binder at the iliac crests does not close the ring. Urethral catheterisation should wait until urethral injury is excluded.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old man with a pelvic fracture after a crush injury has blood at the external urethral meatus and a scrotal haematoma. He is haemodynamically stable after 2 units of blood and has not passed urine; his bladder is palpable. What is the most appropriate next step?`,
      options: [
        `Retrograde urethrography`,
        `Immediate insertion of a 16 Fr urethral catheter`,
        `Intravenous urography`,
        `Cystoscopy under general anaesthesia`,
        `Observe until he passes urine spontaneously`,
      ],
      correctAnswer: 0,
      explanation: `Blood at the meatus with a pelvic fracture suggests posterior urethral injury, and a retrograde urethrogram should be done before any urethral instrumentation. Blind catheterisation may convert a partial tear into a complete one and infect the haematoma. Intravenous urography does not image the urethra adequately. Cystoscopy is not a first-line test. Observation leaves a distended bladder undrained; if urethrography shows injury, a suprapubic catheter is placed.`,
    },
    {
      id: 'q3',
      question: `A 40-year-old pedestrian with a pelvic fracture remains hypotensive (BP 78/45 mmHg) despite a correctly applied binder, 4 units of blood and tranexamic acid. Chest X-ray is normal, eFAST shows a large volume of free fluid in Morison's pouch, and there are no long bone fractures. What is the most appropriate next step?`,
      options: [
        `Angioembolisation of the internal iliac arteries`,
        `Contrast-enhanced CT to define the source of bleeding`,
        `Preperitoneal pelvic packing alone through a Pfannenstiel incision`,
        `Application of a pelvic C-clamp in the emergency department`,
        `Laparotomy, with pelvic packing and external fixation as required`,
      ],
      correctAnswer: 4,
      explanation: `In a non-responder with a positive eFAST, significant intraperitoneal haemorrhage is likely and laparotomy is required; the pelvis can be packed preperitoneally and stabilised at the same sitting. Angioembolisation would not control intra-abdominal bleeding and delays surgery. CT is unsafe in an unstable patient. Pelvic packing alone ignores the abdominal source. A C-clamp addresses only the posterior pelvis and does not stop intraperitoneal bleeding.`,
    },
    {
      id: 'q4',
      question: `A 23-year-old woman with an APC-III pelvic injury remains shocked despite a binder and balanced transfusion. Chest X-ray and eFAST are negative and there are no limb fractures. The hospital has no interventional radiology service. What is the most appropriate next step?`,
      options: [
        `Bilateral internal iliac artery ligation through a midline laparotomy`,
        `Preperitoneal pelvic packing with anterior external fixation`,
        `Continue transfusion and wait for spontaneous tamponade`,
        `Transfer to a centre with angiography 200 km away`,
        `Exploratory laparotomy and opening of the pelvic haematoma`,
      ],
      correctAnswer: 1,
      explanation: `A non-responder with a negative eFAST is bleeding from the pelvis, mostly from venous and bony sources. Without angiography, preperitoneal packing with external fixation is the recommended haemorrhage control procedure. Internal iliac ligation is a last resort and often ineffective because of collaterals. Waiting allows exsanguination. Transferring an unstable patient over a long distance is dangerous. Opening a blunt pelvic haematoma releases tamponade and can cause uncontrollable bleeding.`,
    },
    {
      id: 'q5',
      question: `A haemodynamically stable 45-year-old man has a contrast-enhanced CT after a fall from height. It shows a right sacroiliac disruption, a large pelvic haematoma, and a focal contrast blush near the greater sciatic notch. Which vessel is most likely to be bleeding?`,
      options: [
        `Obturator artery`,
        `Internal pudendal artery`,
        `External iliac artery`,
        `Superior gluteal artery`,
        `Inferior epigastric artery`,
      ],
      correctAnswer: 3,
      explanation: `The superior gluteal artery arises from the posterior division of the internal iliac artery and leaves the pelvis through the greater sciatic notch, so it is the artery most often injured in posterior ring disruptions. The obturator and internal pudendal arteries are more often injured with anterior and lateral compression rami fractures. External iliac injury is uncommon and causes limb ischaemia. The inferior epigastric artery runs in the anterior abdominal wall.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old man with a pelvic fracture and gross haematuria has a CT cystogram after retrograde filling of the bladder with 350 mL of dilute contrast. It shows flame-shaped extravasation into the perivesical tissues only. The bladder neck is intact, there are no bone fragments in the bladder, and no pelvic surgery is planned. What is the most appropriate treatment?`,
      options: [
        `Urethral catheter drainage for about 2 weeks, then cystogram`,
        `Immediate laparotomy and two-layer repair of the bladder`,
        `Suprapubic cystostomy and urinary diversion for 3 months`,
        `Percutaneous drainage of the perivesical collection`,
        `Observation without catheter drainage`,
      ],
      correctAnswer: 0,
      explanation: `Uncomplicated extraperitoneal bladder rupture usually heals with catheter drainage for about 2 weeks, confirmed by a cystogram before catheter removal. Surgical repair is reserved for intraperitoneal rupture or complicated extraperitoneal rupture (bladder neck injury, bone fragments, rectal or vaginal injury, or planned open fixation). Prolonged suprapubic diversion is unnecessary. Percutaneous drainage does not treat the bladder defect, and no drainage risks urinoma and infection.`,
    },
    {
      id: 'q7',
      question: `A motorcyclist has a pelvic injury in which the right hemipelvis is internally rotated with a crescent fracture of the right iliac wing extending into the sacroiliac joint, and transverse fractures of the pubic rami. The posterior sacroiliac ligaments on the left are intact. Which Young–Burgess type is this?`,
      options: [
        `LC-I`,
        `APC-II`,
        `LC-II`,
        `LC-III`,
        `Vertical shear`,
      ],
      correctAnswer: 2,
      explanation: `An LC-II injury is a lateral compression injury with internal rotation, transverse rami fractures and an ipsilateral iliac wing (crescent) fracture or posterior SI disruption. LC-I has a sacral impaction fracture without the crescent fracture. LC-III adds an opposite-side open book injury (windswept pelvis). APC-II involves external rotation with symphyseal widening. Vertical shear involves cranial displacement of the hemipelvis, which is not described here.`,
    },
    {
      id: 'q8',
      question: `A house officer is asked to apply an improvised sheet binder to a shocked patient with a suspected open book pelvic injury. Which instruction is most important for the binder to be effective?`,
      options: [
        `Place the sheet over the iliac crests and umbilicus`,
        `Tighten the sheet only after a CT has confirmed the injury`,
        `Externally rotate the hips before tightening the sheet`,
        `Leave the legs free to allow assessment of hip movement`,
        `Centre the sheet over the greater trochanters and tie the knees and feet together`,
      ],
      correctAnswer: 4,
      explanation: `A binder works by compressing the pelvis at the level of the greater trochanters; internal rotation of the limbs and tying the knees and feet together helps to close the ring. A sheet over the iliac crests or abdomen fails to close the pelvis and splints breathing. Waiting for CT delays haemorrhage control in a shocked patient. External rotation opens an open book injury further, and leaving the legs free allows the pelvis to re-open.`,
    },
    {
      id: 'q9',
      question: `A 26-year-old woman with a pelvic fracture after a crash has a small laceration in the posterior vaginal wall with bone palpable through it, and a perineal wound near the anus. What is the most important implication for management?`,
      options: [
        `The vaginal wound can be left to heal by secondary intention`,
        `She should be treated as having a closed fracture with a coincidental laceration`,
        `Antibiotics are unnecessary if the wound is small`,
        `She has an open pelvic fracture needing antibiotics, debridement and consideration of faecal diversion`,
        `Definitive internal fixation should be performed through the vaginal wound`,
      ],
      correctAnswer: 3,
      explanation: `A fracture communicating with a vaginal or perineal wound is an open pelvic fracture with a high risk of sepsis and death. She needs intravenous antibiotics with Gram-negative and anaerobic cover, tetanus prophylaxis, repeated debridement, repair of the vaginal wound and, for a zone I perineal wound near the anus, a diverting colostomy. Treating it as closed, withholding antibiotics or leaving the wound alone invites pelvic sepsis. Internal fixation is delayed until wounds are clean.`,
    },
    {
      id: 'q10',
      question: `A 34-year-old man has a pelvic fracture, a pulse of 125 per minute and a blood pressure of 85/55 mmHg one hour after injury. There is no head injury. Which resuscitation strategy is most appropriate while haemorrhage control is being arranged?`,
      options: [
        `3 litres of normal saline to achieve a systolic pressure above 120 mmHg`,
        `Tranexamic acid 1 g IV over 10 minutes, early balanced blood products and a target systolic pressure of about 80–90 mmHg`,
        `Colloid infusion followed by red cells only when haemoglobin falls below 7 g/dL`,
        `Vasopressor infusion to maintain a mean arterial pressure above 90 mmHg`,
        `Tranexamic acid deferred until after definitive fixation`,
      ],
      correctAnswer: 1,
      explanation: `Damage control resuscitation uses early tranexamic acid (within 3 hours), balanced blood products and permissive hypotension with a systolic target of about 80–90 mmHg in the absence of brain injury, as a bridge to haemorrhage control. Large crystalloid volumes worsen coagulopathy and bleeding. Waiting for a low haemoglobin delays blood, because haemoglobin falls late. Vasopressors do not replace volume. Tranexamic acid loses benefit when delayed beyond 3 hours.`,
    },
    {
      id: 'q11',
      question: `A 72-year-old woman on warfarin for atrial fibrillation falls at home. X-ray shows undisplaced fractures of the right superior and inferior pubic rami. Six hours later she becomes hypotensive and her haemoglobin falls from 12 to 8 g/dL. What is the most likely explanation?`,
      options: [
        `Pelvic haemorrhage from the fracture, aggravated by anticoagulation`,
        `Hypovolaemia from poor oral intake`,
        `Gastrointestinal bleeding from warfarin`,
        `Septic shock from a urinary tract infection`,
        `Cardiogenic shock from atrial fibrillation`,
      ],
      correctAnswer: 0,
      explanation: `Older adults on anticoagulants can bleed significantly from apparently minor low-energy pelvic fractures, sometimes needing reversal, transfusion and even angioembolisation. A fall of 4 g/dL in haemoglobin with hypotension indicates haemorrhage, not dehydration. Gastrointestinal bleeding is possible but less likely in this context. Sepsis and cardiogenic shock do not explain the acute drop in haemoglobin. Anticoagulation should be reversed and CT performed to look for posterior injury and active bleeding.`,
    },
    {
      id: 'q12',
      question: `At laparotomy for a splenic injury in a patient with a closed lateral compression pelvic fracture after a road crash, the surgeon finds a large non-expanding haematoma in the pelvic retroperitoneum. The patient is now stable after splenectomy. What is the most appropriate management of the haematoma?`,
      options: [
        `Open the haematoma and ligate any bleeding vessels`,
        `Open the haematoma and pack the pelvis intraperitoneally`,
        `Ligate both internal iliac arteries routinely`,
        `Drain the haematoma with a large-bore tube drain`,
        `Leave the haematoma unopened and stabilise the pelvis`,
      ],
      correctAnswer: 4,
      explanation: `A non-expanding pelvic retroperitoneal (zone III) haematoma after blunt trauma should not be explored, because it represents tamponaded venous and bony bleeding; opening it releases tamponade and can cause uncontrollable haemorrhage. Management is pelvic stabilisation, with packing or angiography if bleeding continues. Routine internal iliac ligation is unnecessary and often ineffective. Draining the haematoma introduces infection and destroys tamponade. In penetrating trauma, exploration is generally advised.`,
    },
    {
      id: 'q13',
      question: `A 38-year-old man has a pelvic fracture with a sacral fracture line passing medial to the sacral foramina into the central canal. He reports numbness around the anus and has not passed urine. In which Denis zone is this fracture, and what deficit is most typical?`,
      options: [
        `Zone I, with L5 nerve root injury`,
        `Zone II, with unilateral sciatica`,
        `Zone III, with bowel, bladder and sexual dysfunction`,
        `Zone I, with sciatic nerve palsy`,
        `Zone II, with femoral nerve palsy`,
      ],
      correctAnswer: 2,
      explanation: `Denis zone III fractures pass medial to the foramina into the central sacral canal and carry the highest risk of neurological injury, typically cauda equina deficits affecting bowel, bladder and sexual function with perianal numbness. Zone I fractures through the ala are lateral to the foramina and cause L5 root injury. Zone II fractures pass through the foramina, causing sacral root symptoms such as sciatica. Femoral nerve palsy is not typical of sacral fractures.`,
    },
    {
      id: 'q14',
      question: `A 29-year-old man with a pelvic injury responds to binder and transfusion and has a contrast-enhanced CT. It shows an APC-II injury, a moderate pelvic haematoma and a contrast blush from a branch of the internal iliac artery. His blood pressure is 110/70 mmHg. What is the most appropriate next step if all services are available?`,
      options: [
        `Immediate open reduction and internal fixation of the symphysis`,
        `Angiography with selective embolisation`,
        `Preperitoneal pelvic packing`,
        `Remove the binder and repeat CT in 24 hours`,
        `Bilateral internal iliac artery ligation`,
      ],
      correctAnswer: 1,
      explanation: `A contrast blush on CT indicates active arterial bleeding, which does not reliably stop with tamponade; in a stable or stabilised patient, angiography with selective embolisation is indicated. Early internal fixation is not the first priority while an artery is bleeding. Packing controls venous bleeding better than arterial bleeding. Removing the binder risks re-bleeding. Internal iliac ligation is a last resort when embolisation is unavailable and is often ineffective because of collaterals.`,
    },
    {
      id: 'q15',
      question: `An 8-year-old boy is struck by a car and has an undisplaced pelvic ring fracture. He is pale and tachycardic with a distended abdomen. Which statement best guides his management?`,
      options: [
        `Children's pelvic fractures cause more haemorrhage than adults', so angioembolisation should be first-line`,
        `Pelvic binders are contraindicated in children`,
        `The fracture is likely to need open reduction and internal fixation within 24 hours`,
        `Associated head, abdominal and urological injuries are more often the cause of shock and death than the pelvic fracture`,
        `CT should be avoided in children because of the radiation dose`,
      ],
      correctAnswer: 3,
      explanation: `The elastic paediatric pelvis needs considerable energy to fracture, so a pelvic fracture in a child signals high-energy trauma, and associated injuries such as solid organ injury are more often the cause of shock than pelvic bleeding. A distended abdomen suggests intra-abdominal haemorrhage. Pelvic bleeding requiring embolisation is less common than in adults. Appropriately sized binders can be used. Most paediatric fractures are managed non-operatively, and CT is justified when indicated.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old man had an open book pelvic injury with a posterior urethral rupture treated by suprapubic cystostomy. He has recovered from his other injuries. When is definitive delayed urethroplasty usually performed?`,
      options: [
        `Within 24 hours of injury`,
        `At the end of the first week`,
        `At about 2 weeks, when the catheter is changed`,
        `Only after 2 years, when scarring is mature`,
        `At about 3 months after injury`,
      ],
      correctAnswer: 4,
      explanation: `Delayed urethroplasty is usually performed about 3 months after injury, once the pelvic haematoma has resolved, fibrosis has stabilised and the patient has recovered from other injuries. Immediate open repair in the acute phase is associated with more bleeding, incontinence and erectile dysfunction and is not recommended. Waiting for 2 weeks is too early for a mature scar, and waiting for 2 years prolongs suprapubic catheter dependence unnecessarily.`,
    },
    {
      id: 'q17',
      question: `During a primary survey, a resident repeatedly compresses the iliac crests of a hypotensive patient to demonstrate pelvic instability to students. What is the main harm of this practice?`,
      options: [
        `It disrupts clot and increases pelvic haemorrhage`,
        `It causes sciatic nerve palsy`,
        `It converts a closed fracture into an open one`,
        `It produces a false positive eFAST`,
        `It causes urethral rupture`,
      ],
      correctAnswer: 0,
      explanation: `Repeated manipulation of an unstable pelvis moves the fracture fragments, dislodges clot and increases venous and bony bleeding; a single gentle examination by an experienced clinician is enough, and none is needed when X-ray shows the injury. Sciatic nerve injury and conversion to an open fracture are rare consequences. Manipulation does not alter eFAST findings, and urethral rupture is caused by the original injury, not examination.`,
    },
    {
      id: 'q18',
      question: `A 33-year-old woman at 30 weeks' gestation has a pelvic fracture after a road crash. She is tachycardic and hypotensive. Which step should be taken first as part of her resuscitation?`,
      options: [
        `Immediate caesarean section to improve maternal circulation`,
        `Avoid the pelvic X-ray to protect the fetus`,
        `Manual displacement of the uterus to the left while resuscitation continues`,
        `Withhold tranexamic acid because of pregnancy`,
        `Delay blood transfusion until a Kleihauer–Betke test is available`,
      ],
      correctAnswer: 2,
      explanation: `From about 20 weeks, the gravid uterus compresses the inferior vena cava and aorta in the supine position; left manual uterine displacement or tilt improves venous return and cardiac output and is an early priority. Caesarean section is for fetal distress or maternal arrest, not first-line. Necessary imaging must not be withheld. Tranexamic acid is not contraindicated in pregnant trauma patients. Transfusion should never wait for a Kleihauer–Betke test, which guides anti-D dosing.`,
    },
    {
      id: 'q19',
      question: `A patient with a pelvic fracture has a fluctuant swelling over the right greater trochanter on the second day. Ultrasound shows a fluid collection between the subcutaneous fat and the fascia lata. Fixation of the acetabulum through a lateral approach is planned. What is this lesion and its most important implication?`,
      options: [
        `A haematoma from the fracture that will resolve without risk`,
        `A pressure sore from the binder requiring a flap`,
        `A trochanteric bursitis to be injected with steroid`,
        `A Morel-Lavallée lesion with a high risk of infection if operated through`,
        `A seroma that is a contraindication to any pelvic fixation`,
      ],
      correctAnswer: 3,
      explanation: `A Morel-Lavallée lesion is a closed degloving injury in which skin and fat shear off the fascia, leaving a collection of blood, fat and lymph that is often colonised; incisions through it carry a high infection risk, so it should be drained or debrided before or at the time of fixation. It is not a simple haematoma that will always resolve harmlessly. Pressure sores and bursitis have different features, and it does not preclude fixation.`,
    },
    {
      id: 'q20',
      question: `A 25-year-old man fell 6 metres from a building and landed on his left leg. X-ray shows the left hemipelvis displaced 3 cm cranially, with fractures of both left pubic rami and a left sacroiliac joint disruption. Which description is correct?`,
      options: [
        `Tile type A, stable`,
        `Vertical shear injury, rotationally and vertically unstable`,
        `APC-I injury, stable`,
        `LC-II injury, vertically stable`,
        `Tile type B1, vertically stable open book`,
      ],
      correctAnswer: 1,
      explanation: `An axial force through one leg that drives the hemipelvis cranially with anterior and complete posterior disruption is a vertical shear injury (Tile C), unstable both rotationally and vertically, with a high risk of arterial and neurological injury. Tile A and APC-I injuries are stable with intact posterior ligaments. LC-II and Tile B1 injuries are vertically stable, because part of the posterior ligament complex remains intact, so the hemipelvis does not migrate cranially.`,
    },
    {
      id: 'q21',
      question: `A patient with a pelvic fracture was resuscitated, stabilised with an external fixator and has had no transfusion for 24 hours. There is no head injury. His haemoglobin is stable. What is the most appropriate approach to venous thromboembolism prophylaxis?`,
      options: [
        `No prophylaxis until he is fully mobile`,
        `Aspirin only, starting on discharge`,
        `Routine inferior vena cava filter insertion`,
        `Therapeutic-dose heparin infusion`,
        `Mechanical prophylaxis plus low molecular weight heparin at prophylactic dose`,
      ],
      correctAnswer: 4,
      explanation: `Pelvic fractures carry a very high risk of venous thromboembolism. Once bleeding is controlled, usually within 24–48 hours, prophylactic low molecular weight heparin (for example enoxaparin 40 mg subcutaneously daily) should be added to mechanical measures. Delaying prophylaxis until mobilisation leaves the high-risk period unprotected. Aspirin alone at discharge is inadequate. Inferior vena cava filters are reserved for patients who cannot be anticoagulated. Therapeutic heparin is for treatment, not prophylaxis.`,
    },
    {
      id: 'q22',
      question: `A pelvic X-ray in a shocked patient who arrived from the scene with a commercial binder in place shows a normally aligned pelvic ring. Clinical suspicion of a major pelvic injury remains. What is the best interpretation?`,
      options: [
        `A binder can reduce a ring injury so that the X-ray looks normal; keep it on and image further when stable`,
        `The pelvis is uninjured and the binder should be removed immediately`,
        `The binder should be removed and the X-ray repeated to show the true injury`,
        `The patient's shock must be neurogenic`,
        `A normal X-ray excludes the need for CT of the pelvis`,
      ],
      correctAnswer: 0,
      explanation: `A correctly applied binder can reduce an open book or vertical shear injury so that the X-ray appears normal; the binder should stay on, and the injury is defined by CT once the patient is stable, with planned, controlled binder release later. Removing it in a shocked patient risks re-opening the pelvis and catastrophic bleeding. Neurogenic shock is not suggested by these findings, and a normal X-ray under a binder does not exclude injury.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old man has an open pelvic fracture with a large perineal wound extending to the anal margin and a palpable tear in the rectal wall. He has been stabilised after packing and external fixation. Which additional procedure is most important to reduce his risk of death from sepsis?`,
      options: [
        `Primary closure of the perineal wound`,
        `Immediate internal fixation of the symphysis`,
        `Removal of the external fixator to allow wound care`,
        `Diverting sigmoid colostomy`,
        `Oral antibiotics for 5 days`,
      ],
      correctAnswer: 3,
      explanation: `A rectal tear and a zone I perineal wound expose the fracture haematoma to faecal contamination; diverting colostomy, with debridement and intravenous antibiotics, is the key step to prevent pelvic sepsis, a leading cause of late death in open pelvic fractures. Primary closure of a contaminated wound invites abscess. Internal fixation is delayed until the wound is clean. Removing the fixator loses stability. Oral antibiotics are inadequate for this injury.`,
    },
    {
      id: 'q24',
      question: `A 78-year-old woman cannot walk three days after a fall. CT shows a left pubic rami fracture and a displaced fracture of the left sacral ala. The right sacrum is intact. She is on no anticoagulants. According to the Rommens and Hofmann classification, what is her injury and the best management?`,
      options: [
        `FFP I; bed rest for 6 weeks`,
        `FFP II; non-operative treatment with mobilisation`,
        `FFP III; consider minimally invasive posterior fixation to allow early mobilisation`,
        `FFP IV; open reduction through a posterior approach`,
        `Tile type A; analgesia alone`,
      ],
      correctAnswer: 2,
      explanation: `A displaced unilateral posterior injury is FFP III, and inability to mobilise with a displaced posterior fracture is an indication to consider minimally invasive fixation, such as percutaneous iliosacral screws, so that she can walk early and avoid the complications of bed rest. FFP I is anterior only and FFP II is non-displaced posterior. FFP IV involves both sides posteriorly. A displaced posterior fracture is not a stable Tile A injury, and prolonged bed rest is harmful.`,
    },
    {
      id: 'q25',
      question: `In a district hospital without fluoroscopy or pelvic implants, a 27-year-old man has an isolated vertically displaced pelvic injury and is haemodynamically stable. Referral is delayed for financial reasons. Which interim treatment is most appropriate?`,
      options: [
        `A pelvic sling (hammock) to compress the pelvis`,
        `Skeletal traction through the distal femur on the affected side, checked on serial X-rays`,
        `Immediate mobilisation with full weight bearing`,
        `A tight pelvic binder kept on continuously for 8 weeks`,
        `Bed rest without traction until the pain settles`,
      ],
      correctAnswer: 1,
      explanation: `For a vertically displaced injury, skeletal traction on the affected side reduces and holds the cranial displacement until healing or referral, with weights adjusted on serial X-rays. A sling closes open book injuries but does not correct vertical displacement and is contraindicated in lateral compression. Early weight bearing would increase displacement. Prolonged binder use causes pressure necrosis. Bed rest without traction allows the hemipelvis to heal shortened, with limp and chronic pain.`,
    },
  ],
};

export default article;
