import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Abdominal Trauma: Assessment and Management of Blunt and Penetrating Injuries`,

  overview: `Abdominal trauma is one of the commonest reasons a young adult is brought to the emergency room of a Nigerian teaching hospital, and one of the commonest causes of preventable trauma death anywhere in the world. The abdomen is a large, poorly protected cavity that hides blood well. A patient can lose more than a litre into the peritoneal cavity or retroperitoneum with little to see on the surface, and a perforated bowel may produce only vague discomfort for the first few hours. Missed or delayed recognition of intra-abdominal injury, and delay in getting the bleeding patient to the operating theatre, remain the two errors behind most avoidable deaths after abdominal trauma.

In Enugu, as in most of West Africa, the patients are mostly young men injured in road traffic crashes (cars, buses, trucks and, increasingly, commercial motorcycles), assaults, falls from height and gunshot or stab wounds arising from armed robbery, communal clashes and insecurity on the highways. Many arrive hours after injury, often by private car, having had no prehospital care. Computed tomography (CT) is not always available at night, blood may be scarce, and intensive care beds are few. The principles of modern trauma care still apply, but they must be applied with judgement in that setting.

This lecture follows the patient from the scene to recovery. It begins with definitions, epidemiology and the applied anatomy of the abdomen and retroperitoneum, then explains the mechanisms of blunt and penetrating injury and the physiology of haemorrhagic shock and trauma-induced coagulopathy. It works through the primary survey and damage control resuscitation, the secondary survey and examination of the abdomen, and the investigations (eFAST, CT, diagnostic peritoneal lavage and laparoscopy) with how to interpret them. Decision-making algorithms for blunt trauma, stab wounds and gunshot wounds follow. The management of individual organ injuries is covered in detail, using the American Association for the Surgery of Trauma (AAST) organ injury scales: spleen, liver, kidney, pancreas, duodenum, small bowel, colon, diaphragm, bladder and the major vessels. The operative section describes the trauma laparotomy and damage control surgery, and later sections deal with abdominal compartment syndrome and other complications, special groups (children, the elderly and pregnant women) and practice in a resource-limited setting.

The core is pitched at the level of the MBBS final examination, where a candidate must be able to resuscitate an injured patient, recognise the indications for laparotomy and describe the management of splenic and liver injuries. The added depth on organ injury grading, selective non-operative management of penetrating wounds, damage control surgery, retroperitoneal haematoma zones and the abdominal compartment syndrome is what senior residents need for the Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Describe the epidemiology and mechanisms of blunt and penetrating abdominal trauma, with emphasis on the patterns seen in Nigeria and West Africa.`,
    `Apply the ATLS primary survey and damage control resuscitation principles (permissive hypotension, tranexamic acid, balanced transfusion) to the injured patient with suspected abdominal haemorrhage.`,
    `Select and interpret the appropriate investigation (eFAST, CT, diagnostic peritoneal lavage, local wound exploration, laparoscopy) according to haemodynamic status and mechanism of injury.`,
    `State the absolute indications for laparotomy and the criteria for selective non-operative management of solid organ injuries, stab wounds and gunshot wounds.`,
    `Grade splenic, hepatic and renal injuries with the AAST organ injury scales and plan management, including angioembolisation and splenic preservation.`,
    `Describe the conduct of a trauma laparotomy, the phases and indications of damage control surgery, and the management of retroperitoneal haematomas by zone.`,
    `Recognise and manage the complications of abdominal trauma, including abdominal compartment syndrome, missed hollow viscus injury, pancreatic fistula and overwhelming post-splenectomy infection.`,
    `Adapt assessment and management to children, the elderly, pregnant women and the resource-limited hospital.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Abdominal trauma is injury to the abdominal wall, the peritoneal cavity and its contents, the retroperitoneum or the pelvic viscera, caused by an external force. It is classified first by mechanism, because mechanism determines the pattern of injury, the value of each investigation and the likelihood that operation will be needed.

- **Blunt trauma:** energy is transferred through an intact (or only superficially broken) abdominal wall by direct compression, crushing, shearing or deceleration.
- **Penetrating trauma:** a missile or blade breaches the abdominal wall. Stab wounds, low-velocity gunshot wounds, high-velocity (military rifle) wounds, shotgun wounds and impalement behave differently.
- **Blast injury:** combines primary (pressure wave), secondary (fragments), tertiary (the victim thrown against objects) and quaternary (burns, crush) mechanisms.
- **Iatrogenic injury:** injury during endoscopy, laparoscopy, percutaneous procedures or delivery; it is managed on the same principles but is not considered further here.

The abdomen is conventionally bounded above by the nipple line anteriorly (the fourth intercostal space) and the tips of the scapulae posteriorly, because the domes of the diaphragm rise to this level in full expiration. Any wound below this level may have entered the abdomen. The thoracoabdominal region (between the nipple line and the costal margin) is a zone where both cavities may be injured. The flank lies between the anterior and posterior axillary lines, and the back lies behind the posterior axillary line; wounds in these areas more often injure retroperitoneal structures.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Injury causes several million deaths a year worldwide, and the large majority occur in low- and middle-income countries. Road traffic injury is a leading cause of death in people aged 5–29 years worldwide according to the World Health Organization. The abdomen is injured in a substantial minority of patients with major trauma, and abdominal haemorrhage is, after head injury, one of the leading causes of early trauma death.

In high-income civilian practice, blunt trauma accounts for the great majority of abdominal injuries and the spleen and liver are the organs most frequently injured. In penetrating trauma, stab wounds most often injure the liver, small bowel, diaphragm and colon, because the liver is the largest anterior organ, whereas gunshot wounds most often injure the small bowel, colon, liver and abdominal vessels, because the missile travels further and the bowel occupies most of the abdominal volume.

Trauma deaths have a classical trimodal distribution. Immediate deaths (at the scene, from major vascular, cardiac or brainstem injury) are prevented only by injury prevention. Early deaths (in the first few hours, mostly from haemorrhage and airway or chest problems) are the deaths that good hospital trauma care prevents, and this is the window in which abdominal haemorrhage kills. Late deaths (days to weeks, from sepsis and multiple organ failure) are reduced by good critical care and by avoiding missed injuries.`
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Published Nigerian series from teaching hospitals across the country consistently show the same pattern: the patients are predominantly young men in their economically productive years, road traffic crashes are the leading cause of blunt abdominal trauma, and commercial motorcycle crashes and pedestrian injuries make up a large share of them. Penetrating injuries, particularly gunshot wounds associated with armed robbery, banditry and communal conflict, form a considerably higher proportion of abdominal trauma than in Western civilian series. In many Nigerian blunt trauma series the spleen is the organ most often found injured at laparotomy.

Recurrent themes in these reports are late presentation (often many hours after injury), the absence of organised prehospital care, the cost of treatment falling on the family before care begins, limited access to CT and interventional radiology, and shortage of blood. These factors raise morbidity and mortality and explain why the rate of laparotomy, and of splenectomy, has historically been higher in our setting than in centres where CT-guided non-operative management is routine. Precise local incidence figures vary between hospitals and over time and should be taken from current institutional audit rather than quoted as fixed numbers.`
        }
      ]
    },
    {
      title: `Applied Anatomy of the Abdomen and Retroperitoneum`,
      content: `Good decisions in abdominal trauma depend on knowing what lies where, and which compartments the clinician can and cannot assess by examination and by each investigation.`,
      subsections: [
        {
          title: `Compartments of the abdomen`,
          content: `The abdomen is best thought of as four compartments.

1. The intrathoracic abdomen lies under the costal margin and the domes of the diaphragm: the liver, spleen, stomach, gallbladder and transverse colon. These organs are protected by the lower ribs but are injured by lower rib fractures, and they are inaccessible to palpation. A fractured left lower rib should make the clinician think of the spleen, a fractured right lower rib of the liver.
2. The true abdomen (peritoneal cavity proper) contains the small bowel, the intraperitoneal colon and the omentum. Injury here usually produces peritonitis that can be detected on serial examination, and free fluid that FAST and lavage detect.
3. The pelvic abdomen lies within the bony pelvis: the rectum, bladder, uterus and adnexa, and the iliac vessels. Injuries are often associated with pelvic fractures and are hidden from abdominal examination.
4. The retroperitoneum contains the aorta and inferior vena cava, the pancreas, the second to fourth parts of the duodenum, the kidneys and ureters, and the posterior aspects of the ascending and descending colon. Retroperitoneal injury produces few abdominal signs, is not seen by FAST and is not sampled by peritoneal lavage. CT is the investigation that reveals it.`
        },
        {
          title: `Organ relations that matter in trauma`,
          content: `- **Spleen:** lies under the left ninth to eleventh ribs, attached by the gastrosplenic, splenorenal, splenocolic and splenophrenic ligaments. Its thin capsule and rich blood supply (about 5% of the cardiac output) make it the solid organ most vulnerable to blunt trauma. Referred pain to the left shoulder tip (Kehr's sign) reflects diaphragmatic irritation by blood.
- **Liver:** the largest solid organ, held by the falciform, coronary and triangular ligaments and the hepatic veins to the inferior vena cava. Deceleration tears the parenchyma at the attachments and can avulse the hepatic veins (juxtahepatic venous injury), an injury with high mortality. The hepatoduodenal ligament (portal triad) can be compressed between finger and thumb or clamped (the Pringle manoeuvre) to control inflow.
- **Pancreas and duodenum:** lie across the vertebral column at the level of the first and second lumbar vertebrae. A blow to the epigastrium (steering wheel, bicycle handlebar, kick) crushes them against the spine. The neck of the pancreas, lying over the superior mesenteric vessels and portal vein, is the commonest site of transection.
- **Kidneys:** lie in the paravertebral gutters within Gerota's fascia, which tamponades much renal bleeding. The renal pedicle is vulnerable to deceleration, which stretches the artery and tears the intima, leading to thrombosis.
- **Mesentery and bowel:** fixed points (the duodenojejunal flexure, the ileocaecal junction and the sigmoid) are where deceleration tears occur. A lap belt compresses bowel against the spine and causes mesenteric tears and bowel perforation.
- **Diaphragm:** rises to the fourth intercostal space anteriorly in expiration. The left hemidiaphragm is more often found injured after blunt trauma because the liver buffers the right side, and small tears allow later herniation of stomach and colon.`
        },
        {
          title: `Retroperitoneal zones`,
          content: `For operative decision-making the retroperitoneum is divided into three zones. The management of a haematoma found at laparotomy depends on its zone and on the mechanism of injury.

| Zone | Location and contents | Blunt trauma | Penetrating trauma |
| --- | --- | --- | --- |
| Zone 1 (central) | Midline from hiatus to sacral promontory: aorta, coeliac axis, superior mesenteric artery, IVC, pancreas, duodenum | Explore | Explore |
| Zone 2 (lateral) | Paracolic, perirenal: kidneys, adrenals, renal vessels, ureters, colon | Do not explore unless expanding, pulsatile or ruptured | Explore (selective non-exploration of a stable perirenal haematoma after good imaging is acceptable in experienced hands) |
| Zone 3 (pelvic) | Pelvic retroperitoneum: iliac vessels, pelvic venous plexus | Do not explore; control by pelvic binder, preperitoneal packing or angioembolisation | Explore, after proximal and distal control |
| Portal and retrohepatic | Porta hepatis, retrohepatic IVC | Explore portal haematoma; leave a stable retrohepatic haematoma packed | Explore portal; pack retrohepatic if stable |

The reason not to open a blunt pelvic or perirenal haematoma is that the retroperitoneum is tamponading venous bleeding from fracture surfaces or kidney; opening it releases the tamponade and can provoke uncontrollable haemorrhage.`
        }
      ]
    },
    {
      title: `Mechanisms and Pathophysiology of Injury`,
      content: `The history of the mechanism is an investigation in itself. Paramedics, relatives and the patient should be asked how the injury happened, what weapon was used, the speed of the vehicle, the position of the patient in it, whether a seat belt was worn, whether anyone died at the scene and how long it has been since injury.`,
      subsections: [
        {
          title: `Blunt trauma`,
          content: `Three forces produce blunt abdominal injury.

- **Compression and crushing:** the organ is squeezed between the anterior abdominal wall and the vertebral column or posterior ribs. Solid organs burst or fracture; hollow viscera with a closed loop of contents burst (a "blowout" perforation of the antimesenteric border of the small bowel). Examples are steering wheel and handlebar injuries, and a kick or blow to the epigastrium.
- **Shearing and deceleration:** organs continue to move when the body stops, tearing at their points of fixation. This tears the liver around the ligamentum teres and the hepatic veins, the spleen at its hilum, the mesentery at the root, and the intima of the renal artery.
- **Raised intra-abdominal pressure:** a sudden rise in pressure ruptures the diaphragm (usually the left) or the bladder when it is full.

The lap belt complex is a recognised pattern: a transverse bruise across the lower abdomen (the seat belt sign), a flexion-distraction fracture of the lumbar spine (the Chance fracture) and injury to the small bowel or mesentery. The presence of any one should make the clinician look actively for the others.`
        },
        {
          title: `Penetrating trauma and ballistics`,
          content: `A stab wound injures only the tissue the blade touches. Its depth and direction are unknown from the skin wound, and around a third of anterior abdominal stab wounds do not penetrate the peritoneum at all; of those that do, many cause no injury requiring repair. This is the basis for selective management of stab wounds.

A missile injures tissue in two ways. It crushes and lacerates the tissue in its path (the permanent cavity), and, if its velocity is high, it transfers kinetic energy to the surrounding tissue, which is thrown outward to form a temporary cavity that may be many times the diameter of the missile. Kinetic energy is proportional to mass and to the square of velocity, so velocity is the major determinant of wounding potential. Bullets that yaw, tumble or fragment deposit more energy. Elastic tissue such as bowel wall and lung tolerates cavitation better than inelastic solid organs such as liver and spleen, which shatter. Low-velocity handgun wounds produce injury largely along the track; high-velocity rifle wounds, increasingly seen in Nigeria from conflict, banditry and armed robbery, produce wide zones of devitalised tissue that require more extensive debridement. A gunshot wound that crosses the peritoneum causes an injury needing repair in the large majority of cases, which is why gunshot wounds have traditionally been managed by mandatory laparotomy.

The external wounds do not reliably reveal the track. Entry and exit wounds should be described, not labelled, because the distinction is often wrong. Plain radiographs with radio-opaque markers on the wounds help estimate the trajectory and locate retained missiles.`
        },
        {
          title: `Haemorrhagic shock and the lethal triad`,
          content: `Haemorrhage is the main early killer in abdominal trauma. Loss of circulating volume reduces venous return and cardiac output; the sympathetic response produces tachycardia, peripheral vasoconstriction and narrowing of the pulse pressure, and maintains systolic pressure until a large proportion of blood volume is lost. Hypotension is therefore a late sign, and a normal blood pressure does not exclude major haemorrhage, particularly in fit young adults, children and pregnant women.

Severely injured patients develop acute traumatic coagulopathy, present on arrival in a significant proportion of them before any fluid is given. It is driven by tissue injury and shock, through activation of protein C, endothelial glycocalyx damage and hyperfibrinolysis. Coagulopathy is worsened by three things that clinicians often cause: dilution with crystalloid and red cells alone, hypothermia (from exposure, cold fluids and open body cavities) and acidosis (from hypoperfusion and large volumes of saline). Hypothermia, acidosis and coagulopathy reinforce each other in a vicious cycle, the lethal triad, and some authors add hypocalcaemia (from citrate in transfused blood) as a fourth element. Breaking the cycle is the purpose of damage control resuscitation and damage control surgery.`
        }
      ]
    },
    {
      title: `Initial Assessment: Primary Survey and Resuscitation`,
      content: `Every injured patient is assessed using the Advanced Trauma Life Support (ATLS) sequence: a rapid primary survey with simultaneous resuscitation, then a secondary survey once life-threatening problems are controlled. The abdomen enters the primary survey under C (circulation with haemorrhage control), where the question is simply: is this patient bleeding into the abdomen, and if so, does he need a laparotomy now?`,
      subsections: [
        {
          title: `The primary survey`,
          content: `- **Catastrophic external haemorrhage:** control by direct pressure or tourniquet first (the cABCDE approach).
- **Airway with cervical spine protection:** secure the airway; assume a cervical spine injury in blunt trauma until cleared.
- **Breathing:** exclude and treat tension pneumothorax, open pneumothorax, massive haemothorax and flail chest. Lower chest injuries are often associated with upper abdominal injuries.
- **Circulation:** assess pulse, blood pressure, capillary refill, skin colour and conscious level. Look for the five sites of major blood loss: external, chest, abdomen, pelvis and long bones ("on the floor and four more"). Insert two large-bore cannulae (14–16 G) or an intraosseous needle, send blood for group and crossmatch, full blood count, urea and electrolytes, coagulation and a venous or arterial blood gas with lactate, and a pregnancy test in women of reproductive age. Apply a pelvic binder at the level of the greater trochanters if pelvic fracture is suspected.
- **Disability:** Glasgow Coma Scale, pupils, blood glucose. A head injury makes abdominal examination unreliable.
- **Exposure:** examine the whole body, including the back and perineum (log roll), then cover the patient and warm him.

Adjuncts to the primary survey include a chest radiograph and pelvic radiograph in blunt trauma, eFAST, a urinary catheter (unless urethral injury is suspected) and a gastric tube (orogastric if a base of skull fracture is suspected).`
        },
        {
          title: `Classes of haemorrhagic shock`,
          content: `ATLS describes four classes of haemorrhage. The table is a teaching guide; individual patients do not follow it exactly, and the base deficit is a useful additional marker.

| Feature | Class I | Class II | Class III | Class IV |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal | Mildly anxious | Anxious, confused | Confused, lethargic |
| Base deficit | 0 to −2 mEq/L | −2 to −6 mEq/L | −6 to −10 mEq/L | Beyond −10 mEq/L |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

A patient's response to an initial bolus defines his course: rapid responders have stopped bleeding; transient responders improve and then deteriorate, and are still bleeding; non-responders are bleeding heavily and need immediate haemorrhage control in the operating theatre, not more fluid or more imaging.`
        },
        {
          title: `Damage control resuscitation`,
          content: `Damage control resuscitation is resuscitation designed to prevent and correct the lethal triad while haemorrhage is being controlled. Its elements are:

1. Restrict crystalloid. ATLS now advises an initial bolus of no more than 1 litre of warmed isotonic crystalloid in adults (20 mL/kg in children), with early transition to blood products.
2. Permissive (hypotensive) resuscitation until bleeding is controlled: aim for a systolic pressure of about 80–90 mmHg, or a palpable radial pulse and preserved mentation. This is contraindicated in traumatic brain injury and spinal cord injury, where a higher pressure (systolic at least 100–110 mmHg) is needed, and should be used with caution in the elderly.
3. Early balanced transfusion. Activate the massive transfusion protocol early and give plasma, platelets and red cells in ratios approaching 1:1:1, as supported by the PROPPR trial; where platelets and plasma are unavailable, fresh whole blood is an effective alternative.
4. Tranexamic acid: 1 g intravenously over 10 minutes, then 1 g by infusion over 8 hours, started as early as possible and within 3 hours of injury. In CRASH-2, benefit was greatest when given within the first hour, and administration after 3 hours was associated with harm.
5. Correct hypocalcaemia (for example 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate intravenously, guided by ionised calcium), and correct hypothermia with warm fluids, warm air blankets and a warm theatre.
6. Where available, viscoelastic testing (thromboelastography or ROTEM) guides targeted replacement of fibrinogen and platelets. Fibrinogen below about 1.5 g/L is treated with cryoprecipitate or fibrinogen concentrate; European guidelines give specific thresholds that differ slightly from North American practice.

Above all, resuscitation is a bridge to haemorrhage control. A non-responding patient with a positive FAST belongs in theatre within minutes, and the decision to operate must not wait for the results of tests that will not change it.`
        }
      ]
    },
    {
      title: `Secondary Survey and Clinical Examination`,
      content: `The secondary survey is a complete head-to-toe examination with an AMPLE history (Allergies, Medications, Past history and pregnancy, Last meal, Events and environment). For the abdomen, examination aims to detect peritonitis, haemorrhage and the clues that point to specific injuries. It must be repeated, by the same person where possible, because the first examination is often normal.`,
      subsections: [
        {
          title: `Inspection, palpation and the perineum`,
          content: `- **Inspection:** abrasions, contusions, tyre marks, the seat belt sign, distension, wounds (count and describe every wound, including the back, buttocks, axillae and perineum), evisceration and impaled objects. Periumbilical (Cullen's) or flank (Grey Turner's) bruising indicates retroperitoneal bleeding but usually appears late.
- **Palpation and percussion:** tenderness, guarding, rigidity and rebound tenderness. Generalised peritonism after trauma means blood or enteric contents in the peritoneum. Lower rib tenderness suggests underlying liver or spleen injury.
- **Pelvis:** gentle compression once only, if at all; repeated springing of an unstable pelvis dislodges clot.
- **Perineum and genitalia:** blood at the urethral meatus, scrotal or perineal haematoma, and a high-riding prostate in men suggest urethral injury and forbid blind urethral catheterisation until a retrograde urethrogram has been done.
- **Rectal and vaginal examination:** blood indicates a rectal or vaginal injury (particularly in penetrating trauma and pelvic fractures); rectal tone is assessed in spinal injury. Current ATLS guidance is to perform these selectively rather than routinely.
- **Gluteal wounds:** carry a significant risk of intraperitoneal, rectal and iliac vessel injury.`
        },
        {
          title: `The unreliable abdomen`,
          content: `Examination is insensitive and unreliable when the patient has a reduced level of consciousness (head injury, alcohol, drugs), a spinal cord injury, distracting injuries such as long bone or rib fractures, or has received opioid analgesia or general anaesthesia. Tenderness from abdominal wall contusion or lower rib fractures can mimic peritonism. In these patients imaging or invasive diagnosis replaces examination. Conversely, adequate analgesia does not mask peritonitis in an alert patient and should not be withheld.`
        },
        {
          title: `Laboratory findings and their limits`,
          content: `- **Haemoglobin:** the initial value may be normal in acute haemorrhage because haemodilution takes hours. A falling value on serial measurement is significant.
- **Lactate and base deficit:** markers of tissue hypoperfusion; a lactate above 4 mmol/L or a base deficit worse than −6 mEq/L indicates significant shock and predicts transfusion need and mortality. Clearance of lactate is a measure of adequate resuscitation.
- **Amylase and lipase:** a raised value raises suspicion of pancreatic or bowel injury, but normal values early after injury do not exclude it, and raised values occur without pancreatic injury. Serial values are more useful than a single value.
- **Liver enzymes:** raised transaminases after blunt trauma suggest liver injury; some paediatric screening rules use thresholds such as AST above 200 U/L or ALT above 125 U/L, but cut-offs vary between studies and a normal value does not exclude injury.
- **Urinalysis:** macroscopic haematuria demands imaging of the urinary tract. Microscopic haematuria in a haemodynamically stable adult after blunt trauma is a weak indicator unless associated with shock or a rapid deceleration mechanism.`
        },
        {
          title: `Evisceration, impaled objects, antibiotics, tetanus`,
          content: `- **Evisceration:** cover the exposed bowel or omentum with warm saline-soaked sterile gauze or a sterile plastic sheet, do not push it back into the abdomen, and take the patient to theatre. Eviscerated omentum after a stab wound is an indication for laparotomy because a significant proportion of these patients have an underlying visceral injury.
- **Impaled objects:** leave the knife, stick or other object in place and stabilise it with padding; it may be tamponading a vessel. It is removed in theatre under direct vision, with the abdomen open and blood available.
- **Antibiotics:** give a broad-spectrum agent covering enteric Gram-negative and anaerobic organisms (for example a second- or third-generation cephalosporin with metronidazole, or amoxicillin–clavulanate) as soon as penetrating hollow viscus injury is suspected, ideally before incision. The EAST guideline recommends that prophylaxis continue for no more than 24 hours after a penetrating hollow viscus injury that is repaired; longer courses do not reduce infection and select resistant organisms. Established peritonitis on late presentation is treatment, not prophylaxis, and needs a full course.
- **Tetanus:** every open wound needs tetanus prophylaxis according to immunisation status: tetanus toxoid if the patient is not fully immunised or the last booster was long ago, plus human tetanus immunoglobulin for a tetanus-prone wound (heavily contaminated, devitalised tissue, delayed presentation) in a patient who is unimmunised or of uncertain status, which is common in our setting.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `The choice of investigation depends above all on the patient's haemodynamic state. The haemodynamically unstable patient needs a rapid bedside test that answers one question (is there blood in the abdomen?) before going to theatre. The stable patient can have CT, which identifies and grades specific injuries and allows non-operative management.`,
      subsections: [
        {
          title: `FAST and eFAST`,
          content: `Focused assessment with sonography for trauma (FAST) is a bedside ultrasound examination performed during the primary survey. It examines four windows for free fluid:

1. The pericardium (subxiphoid view) for haemopericardium.
2. The right upper quadrant: the hepatorenal pouch (Morison's pouch), the most dependent part of the supramesocolic peritoneal cavity in the supine patient.
3. The left upper quadrant: the splenorenal recess and the space above the spleen.
4. The pelvis: the rectovesical or rectouterine pouch, best seen with a full bladder.

Extended FAST (eFAST) adds views of both hemithoraces for pneumothorax (absent lung sliding) and haemothorax. FAST detects free intraperitoneal fluid once a few hundred millilitres are present; the volume quoted varies between studies. It is rapid, repeatable, non-invasive and can be done in the resuscitation bay without moving the patient.

Its limitations are important. FAST does not show the retroperitoneum (pancreas, duodenum, kidneys), is poor at identifying hollow viscus and diaphragmatic injuries, does not grade solid organ injuries, is operator-dependent, and is technically difficult in obesity, subcutaneous emphysema and with prior abdominal surgery. A negative FAST does not exclude injury; it should be repeated if the patient's state changes.

Interpretation: in an unstable patient after blunt trauma, a positive FAST means laparotomy; a negative FAST means look for another source of bleeding (chest, pelvis, long bones, external) and consider repeat FAST or DPL. In a stable patient, a positive FAST leads to CT.`
        },
        {
          title: `Computed tomography`,
          content: `Contrast-enhanced CT of the abdomen and pelvis is the investigation of choice in the haemodynamically stable patient with blunt trauma, and is used increasingly in selected penetrating injuries. Multidetector scanners with arterial and portal venous phases (and delayed phases when urinary injury is suspected) identify and grade solid organ injuries, show active extravasation of contrast (a "blush"), pseudoaneurysms, retroperitoneal injuries, spinal and pelvic fractures, and the presence of free fluid and free air. Whole-body CT ("pan-scan") is widely used in polytrauma.

Signs that suggest hollow viscus or mesenteric injury are subtle and must be sought deliberately:

- Free intraperitoneal fluid without a solid organ injury to explain it, particularly in a male patient.
- Free intraperitoneal or retroperitoneal air (the most specific sign, but often absent).
- Bowel wall thickening, abnormal bowel wall enhancement or discontinuity.
- Mesenteric stranding, haematoma or active mesenteric bleeding.
- Extravasation of oral contrast.

The rule is that CT is for stable patients only. An unstable patient taken to the CT scanner may die there; the scanner is not a resuscitation room. Contrast nephropathy is a minor concern compared with missed injury, and CT should not be delayed for creatinine results in the injured patient.`
        },
        {
          title: `Diagnostic peritoneal lavage`,
          content: `Diagnostic peritoneal lavage (DPL) has been largely replaced by FAST and CT in well-resourced centres, but it remains a valuable test where ultrasound is unavailable or unreliable, and every surgeon should know it. The stomach and bladder are decompressed, and a catheter is introduced into the peritoneal cavity through a small infraumbilical incision (supraumbilical in pelvic fracture or pregnancy) by an open technique.

A positive aspirate (more than about 10 mL of frank blood, or enteric contents) indicates laparotomy without lavage. Otherwise, 1 litre of warm normal saline (10 mL/kg in children) is run in and allowed to drain by gravity, and the effluent sent for analysis.

| Finding in the lavage effluent | Threshold commonly used (blunt trauma) | Implication |
| --- | --- | --- |
| Red blood cells | Over 100,000 per cubic millimetre | Positive for haemorrhage |
| White blood cells | Over 500 per cubic millimetre | Suggests hollow viscus injury |
| Bile, bacteria or food fibres | Present | Positive for hollow viscus injury |
| Amylase or alkaline phosphatase | Raised | Suggests bowel or pancreatic injury |

Lower red cell thresholds (for example 5,000–10,000 per cubic millimetre) are used by some centres for penetrating thoracoabdominal wounds to detect diaphragmatic injury. DPL is very sensitive for intraperitoneal blood, so sensitive that it leads to non-therapeutic laparotomies for minor bleeding that would have stopped. It does not assess the retroperitoneum, and the only absolute contraindication is an existing indication for laparotomy. Diagnostic peritoneal aspiration (aspiration alone, without lavage) is a faster variant.`
        },
        {
          title: `Plain films, wound exploration and laparoscopy`,
          content: `- **Chest radiograph:** free gas under the diaphragm on an erect film (on a supine abdominal film free gas may instead outline both sides of the bowel wall, Rigler's sign), haemothorax, raised hemidiaphragm, a nasogastric tube coiled in the chest (diaphragmatic rupture) and lower rib fractures.
- **Pelvic radiograph:** pelvic fractures that explain shock and predict bladder and urethral injury.
- **Abdominal radiographs with wound markers:** localise missiles and estimate trajectory in gunshot wounds.
- **Local wound exploration:** for anterior abdominal stab wounds in a stable, cooperative patient, the wound is explored under local anaesthesia, extending the skin incision as needed. If the anterior rectus sheath (or the posterior fascia in the flank) is intact, the wound did not enter the abdomen and the patient may be discharged after wound care. If fascial penetration is found or cannot be excluded, the patient is admitted for serial examination or further investigation. It is not used for thoracoabdominal wounds or wounds of the back.
- **Diagnostic laparoscopy:** in stable patients, especially those with left thoracoabdominal stab wounds, laparoscopy is the most accurate test for diaphragmatic injury and can also determine peritoneal penetration in tangential gunshot wounds. Repair of the diaphragm can be performed laparoscopically. It is poor at assessing the retroperitoneum and the bowel, and insufflation can cause tension pneumothorax if the diaphragm is breached.
- **Contrast studies:** CT cystography for bladder injury, retrograde urethrography for urethral injury, and water-soluble contrast meal or CT with oral contrast for suspected duodenal injury.
- **Angiography:** diagnostic and therapeutic (angioembolisation) for solid organ bleeding and pelvic haemorrhage in patients who are stable or who respond to resuscitation.`
        },
        {
          title: `Comparing the diagnostic tests`,
          content: `| Feature | FAST | CT | DPL |
| --- | --- | --- | --- |
| Main use | Unstable patient, primary survey | Stable patient | Unstable patient when FAST unavailable or equivocal |
| Speed and location | Minutes, at the bedside | Requires transfer to the scanner | Minutes, at the bedside |
| Detects free blood | Yes, above a threshold volume | Yes | Very sensitive |
| Identifies the organ and grade | No | Yes | No |
| Retroperitoneum | No | Yes | No |
| Hollow viscus injury | Poor | Moderate, signs can be subtle | Good if cell count and enteric content are analysed |
| Invasive | No | No (contrast, radiation) | Yes |
| Repeatable | Yes | Yes, with more radiation | No, it alters later examination and imaging |`
        }
      ]
    },
    {
      title: `Decision-Making Algorithms`,
      content: `The single most important decision in abdominal trauma is whether the patient needs a laparotomy, and how soon. The following indications are widely accepted.

| Category | Indications |
| --- | --- |
| Absolute indications for laparotomy | Haemodynamic instability with a positive FAST, DPL or clinical evidence of abdominal bleeding; peritonitis; evisceration of bowel or omentum through a stab wound; gunshot wound traversing the peritoneal cavity (in most centres); impalement with the object still in place; free intraperitoneal air; diaphragmatic rupture |
| Strong indications | Blood in the gastric aspirate or on rectal examination after penetrating trauma; CT evidence of bowel perforation, mesenteric injury with bowel ischaemia, intraperitoneal bladder rupture or pancreatic duct transection |
| Relative indications | Failure of non-operative management (falling haemoglobin despite transfusion, increasing transfusion need, developing peritonitis); unexplained free fluid without solid organ injury in a patient who cannot be examined |

Imaging must never delay a laparotomy that is already indicated.`,
      subsections: [
        {
          title: `Blunt abdominal trauma`,
          content: `1. Primary survey and resuscitation; eFAST, chest and pelvic radiographs.
2. Haemodynamically unstable with positive FAST (or DPL): proceed to laparotomy immediately. Unstable with negative FAST: search for other sources (chest, pelvis, long bones, external, neurogenic shock), stabilise the pelvis, repeat FAST or perform DPL; a positive result then leads to laparotomy.
3. Haemodynamically stable (or a rapid responder): CT of the abdomen and pelvis with intravenous contrast.
4. CT shows a solid organ injury without other indications for operation: non-operative management in a monitored setting, with angioembolisation if there is a contrast blush and interventional radiology is available.
5. CT shows hollow viscus perforation, free air, mesenteric injury with bowel compromise or intraperitoneal bladder rupture: laparotomy.
6. CT shows isolated free fluid without solid organ injury: admit for serial examination; maintain a low threshold for laparoscopy or laparotomy, particularly if the patient cannot be examined reliably.
7. CT normal with a reliable examination: the patient may be observed briefly and discharged with advice; a normal high-quality CT has a very high negative predictive value.`
        },
        {
          title: `Anterior abdominal stab wounds`,
          content: `1. Unstable, peritonitis, evisceration or impaled object: laparotomy.
2. Stable without these: local wound exploration. No fascial penetration: wound care and discharge.
3. Fascial penetration or uncertain: admit for serial clinical examination by the surgical team (every few hours for about 24 hours), with serial haemoglobin and white cell count, as endorsed by the Eastern Association for the Surgery of Trauma (EAST) guideline on selective non-operative management of penetrating trauma. CT is a useful adjunct.
4. Development of peritonitis, haemodynamic deterioration or a significant fall in haemoglobin: laparotomy.

Stab wounds of the flank and back are more likely to injure retroperitoneal structures; triple-contrast CT (intravenous, oral and rectal contrast) or contrast-enhanced CT is used in stable patients. Left thoracoabdominal stab wounds in stable patients need laparoscopy (or thoracoscopy) to exclude a diaphragmatic tear, because these tears are clinically silent and herniate later.`
        },
        {
          title: `Gunshot wounds`,
          content: `Mandatory laparotomy for every gunshot wound that penetrates the peritoneum has been standard practice because most cause injuries requiring repair and delayed laparotomy carries high morbidity. Specialised high-volume centres have shown that carefully selected stable patients without peritonitis, with a reliable examination and with a CT showing a track that avoids hollow viscera (for example right upper quadrant wounds confined to the liver, or tangential wounds), can be managed without operation; the series of Velmahos and colleagues from Los Angeles is the best known. This requires immediate access to CT, an operating theatre and senior surgeons who perform repeated examinations.

In most Nigerian hospitals, where CT, round-the-clock senior presence and intensive care are not reliably available, laparotomy for a gunshot wound that has crossed the peritoneum remains the safer policy. Tangential wounds where peritoneal penetration is uncertain can be assessed by CT or laparoscopy. High-velocity wounds and shotgun wounds at close range should be explored.`
        }
      ]
    },
    {
      title: `Solid Organ Injuries: Spleen and Liver`,
      content: `The management of solid organ injury has been transformed over four decades by the recognition that most splenic and hepatic injuries in haemodynamically stable patients stop bleeding without operation. Non-operative management (NOM) is now the standard of care for stable patients with blunt splenic and hepatic injuries of any grade, provided there is no other indication for laparotomy and the institution can provide monitoring, repeat imaging, blood and immediate surgery if NOM fails. It is the patient's haemodynamic state, not the CT grade, that determines whether to operate.`,
      subsections: [
        {
          title: `AAST splenic injury scale`,
          content: `The AAST organ injury scale (updated in 2018 to include vascular findings on CT) grades splenic injury as follows.

| Grade | Imaging criteria (CT) |
| --- | --- |
| I | Subcapsular haematoma under 10% of surface area; parenchymal laceration under 1 cm deep; capsular tear |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma over 50% of surface area; ruptured subcapsular or intraparenchymal haematoma 5 cm or more; laceration over 3 cm deep |
| IV | Any splenic vascular injury or active bleeding confined within the splenic capsule; laceration involving segmental or hilar vessels producing over 25% devascularisation |
| V | Shattered spleen; any splenic vascular injury with active bleeding extending beyond the spleen into the peritoneum |

Vascular injury here means a pseudoaneurysm or arteriovenous fistula, seen as contrast that fades on delayed images, whereas active bleeding is contrast that increases in size or density in the delayed phase. Advance one grade for multiple injuries up to grade III.`
        },
        {
          title: `Management of splenic injury`,
          content: `- **Non-operative management:** stable patients are admitted to a high-dependency area with serial vital signs, serial abdominal examination and haemoglobin measurement (for example every 6 hours for the first 24 hours), bed rest initially and nil by mouth until it is clear that operation will not be needed. Most failures of NOM occur within the first few days. Success rates are high for low-grade injuries and fall with increasing grade, age and the presence of a contrast blush.
- **Angioembolisation:** in stable patients with a contrast blush, pseudoaneurysm or high-grade injury (grades IV–V in particular), splenic artery embolisation (proximal or selective distal) increases the success of NOM where interventional radiology is available. It is not a substitute for laparotomy in the unstable patient.
- **Operation:** haemodynamic instability, failure of NOM or other indications for laparotomy. Splenectomy is the safe choice in the unstable patient and when the spleen is shattered or avulsed at the hilum. Splenorrhaphy (suture repair with or without haemostatic agents), partial splenectomy or mesh wrapping may preserve the spleen in a stable patient with a lower-grade injury and no major associated injuries, but should not be attempted at the expense of the patient's physiology.
- **Activity after NOM:** restriction of strenuous activity and contact sport for several weeks is usual, with the duration guided by grade; routine follow-up imaging is not needed for low-grade injuries in asymptomatic patients.
- **Delayed splenic rupture:** rupture of a subcapsular haematoma or pseudoaneurysm days or weeks after injury; patients managed non-operatively must be told to return urgently with abdominal pain, dizziness or collapse.`
        },
        {
          title: `Overwhelming post-splenectomy infection`,
          content: `Asplenic patients are at lifelong risk of overwhelming post-splenectomy infection (OPSI), a fulminant sepsis, usually from encapsulated organisms (Streptococcus pneumoniae, Haemophilus influenzae type b and Neisseria meningitidis), with high mortality. The risk is highest in children and in the first two years after splenectomy but persists for life. Prevention is:

1. Vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus (including group B where available), given about two weeks after emergency splenectomy or before discharge if follow-up is uncertain, with boosters according to national schedules. Annual influenza vaccination is also recommended.
2. Antibiotic prophylaxis, typically oral phenoxymethylpenicillin (or amoxicillin), recommended at least for children and for the first one to two years in adults; guidelines differ on lifelong use.
3. A supply of antibiotic for immediate use at the first sign of fever, an alert card and education of the patient.
4. In malaria-endemic areas such as Nigeria, asplenic patients are at increased risk of severe malaria and should be counselled about insecticide-treated nets and prompt treatment of fever; chemoprophylaxis should be considered according to local guidance.

Splenic preservation, by non-operative management or splenorrhaphy, avoids this risk, which is one reason splenic salvage is pursued in stable patients, and especially in children.`
        },
        {
          title: `AAST liver injury scale`,
          content: `| Grade | Imaging criteria (CT) |
| --- | --- |
| I | Subcapsular haematoma under 10% of surface area; parenchymal laceration under 1 cm deep |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 10 cm; laceration 1–3 cm deep and up to 10 cm long |
| III | Subcapsular haematoma over 50% of surface area; ruptured subcapsular or parenchymal haematoma; intraparenchymal haematoma over 10 cm; laceration over 3 cm deep; any vascular injury or active bleeding contained within the liver parenchyma |
| IV | Parenchymal disruption of 25–75% of a hepatic lobe; active bleeding extending beyond the liver parenchyma into the peritoneum |
| V | Parenchymal disruption over 75% of a hepatic lobe; juxtahepatic venous injury (retrohepatic IVC or central major hepatic veins) |

The liver is the organ most commonly injured in penetrating trauma and one of the two most commonly injured in blunt trauma. The great majority of liver injuries have stopped bleeding by the time of laparotomy.`
        },
        {
          title: `Management of liver injury`,
          content: `Non-operative management succeeds in most haemodynamically stable patients with blunt hepatic injury, including many high-grade injuries, and is endorsed by the EAST and World Society of Emergency Surgery (WSES) guidelines. Angioembolisation is used for active arterial extravasation. Complications of NOM include bile leak and biloma (managed by percutaneous drainage and, for a persistent leak, endoscopic biliary stenting), hepatic abscess, haemobilia and delayed bleeding.

At laparotomy, the surgeon's priorities are to stop bleeding and control bile leakage, not to repair anatomy. Techniques, in increasing order of complexity:

1. Manual compression of the liver and perihepatic packing: laparotomy pads placed above, below and lateral to the liver to compress it back into its normal shape against the diaphragm. Packing alone controls most venous bleeding and is the cornerstone of damage control for the liver. Pads should not be pushed into the laceration.
2. The Pringle manoeuvre: occlusion of the hepatoduodenal ligament with a vascular clamp or tape. If bleeding stops, it is from the hepatic artery or portal vein; if it continues, suspect hepatic vein or retrohepatic caval injury. A normal liver generally tolerates continuous inflow occlusion for up to about an hour (the safe limit is uncertain and shorter in the shocked or diseased liver), so the clamp time should be recorded and intermittent occlusion considered when prolonged clamping is needed.
3. Simple suture (hepatorrhaphy) of superficial lacerations, topical haemostatic agents, diathermy and argon beam coagulation.
4. Hepatotomy with direct ligation of bleeding vessels and bile ducts (finger fracture technique), and resectional debridement of devitalised liver along the line of injury.
5. Omental packing of deep lacerations, balloon tamponade of missile tracks (for example with a Penrose drain over a catheter), and selective hepatic artery ligation.
6. Formal anatomical resection is rarely needed and carries high mortality in the acute setting.
7. Juxtahepatic venous injury: the best option is usually packing; total vascular isolation and atriocaval shunting have high mortality even in expert hands.

Drains are placed near major hepatic repairs to detect and control bile leaks. Haemobilia (Quincke's triad of right upper quadrant pain, jaundice and upper gastrointestinal bleeding) results from an arteriobiliary fistula and is treated by angioembolisation.`
        }
      ]
    },
    {
      title: `Hollow Viscus, Pancreatic and Diaphragmatic Injuries`,
      content: `Hollow viscus injuries are the injuries most often missed in blunt trauma. They are less common than solid organ injuries after blunt trauma, but they cause peritonitis and sepsis, and delay in diagnosis beyond the first day substantially increases morbidity and mortality. In penetrating trauma the small bowel and colon are among the organs most often injured.`,
      subsections: [
        {
          title: `Stomach and small bowel`,
          content: `Gastric injuries are usually penetrating; the posterior wall must be inspected by opening the lesser sac through the gastrocolic ligament, because a missile that enters the anterior wall usually exits the posterior. Blood in the gastric aspirate is a clue. Most gastric wounds are repaired primarily in two layers after debridement.

Small bowel injury after blunt trauma results from crushing against the spine, a closed-loop blowout or a deceleration tear at a fixed point, and is associated with the seat belt sign and Chance fracture. Signs may take hours to develop. At laparotomy, the whole bowel from the duodenojejunal flexure to the ileocaecal valve is run twice, examining both walls and the mesenteric border, because small perforations hide in the mesentery. Missile wounds are usually paired (an odd number of holes should prompt a further search).

- Small perforations with healthy edges are debrided and closed transversely in one or two layers to avoid narrowing the lumen.
- Multiple perforations close together, injuries involving more than half the circumference, and devascularised segments (mesenteric tears near the bowel) are treated by segmental resection and anastomosis.
- A mesenteric haematoma is explored if expanding; bowel viability is checked after control of mesenteric bleeding.`
        },
        {
          title: `Colon and rectum`,
          content: `Management of colonic injury has moved away from routine colostomy. Randomised and prospective studies, including a multicentre AAST study led by Demetriades, showed that primary repair or resection with anastomosis is safe for most penetrating colonic injuries.

| Injury | Usual management |
| --- | --- |
| Non-destructive wound (under 50% of circumference, no devascularisation) | Primary repair after debridement, regardless of side of colon |
| Destructive wound, haemodynamically stable, limited contamination, no major comorbidity | Resection and primary anastomosis |
| Destructive wound with shock, heavy transfusion, gross contamination, delayed presentation or major comorbidity | Resection with end colostomy, or in damage control leave the bowel in discontinuity and restore it at the second-look operation |
| Intraperitoneal rectal injury | Treat like a colonic injury (repair or resection) |
| Extraperitoneal rectal injury | Proximal diverting colostomy; primary repair if accessible; presacral drainage and distal washout are no longer routine |

Wounds of the skin and subcutaneous tissue after a contaminated laparotomy are often left open or closed loosely to reduce surgical site infection.`
        },
        {
          title: `Duodenum`,
          content: `The retroperitoneal duodenum is injured by epigastric blows (handlebar injuries in children, kicks and steering wheels) and penetrating wounds, and is commonly associated with pancreatic injury. Early signs are minimal, and CT may show retroperitoneal air, fluid or contrast extravasation; serum amylase may be raised. At laparotomy, any bile staining, crepitus or haematoma near the duodenum mandates full mobilisation by a Kocher manoeuvre (and the Cattell–Braasch manoeuvre for the third and fourth parts).

- **Intramural haematoma:** common in children; causes gastric outlet obstruction. Treated non-operatively with nasogastric decompression and parenteral nutrition; most resolve within about two to three weeks.
- **Simple lacerations:** most perforations are repaired primarily in one or two layers, transversely.
- **Complex injuries:** adjuncts include drainage, a feeding jejunostomy, and decompression of the repair. Pyloric exclusion (closing the pylorus through a gastrotomy and fashioning a gastrojejunostomy) was widely used to protect complex repairs, but its benefit is unproven and many surgeons now reserve it for selected cases. Pancreaticoduodenectomy is very rarely needed and should be staged in a damage control setting.`
        },
        {
          title: `Pancreas`,
          content: `Pancreatic injury is uncommon but carries high morbidity, mainly from fistula, pseudocyst, abscess and pancreatitis. The determinant of outcome is the integrity of the main pancreatic duct. CT may show transection or peripancreatic fluid but can miss duct injury early; magnetic resonance cholangiopancreatography or endoscopic retrograde pancreatography defines the duct in stable patients.

| AAST grade | Injury | Usual management |
| --- | --- | --- |
| I | Minor contusion or superficial laceration without duct injury | Observation or closed suction drainage |
| II | Major contusion or laceration without duct injury or tissue loss | Haemostasis and closed suction drainage |
| III | Distal transection or parenchymal injury with duct injury | Distal pancreatectomy, with or without splenectomy |
| IV | Proximal transection or injury involving the ampulla (to the right of the superior mesenteric vein) | Wide drainage; consider distal pancreatectomy if the duct is clearly divided near the neck |
| V | Massive disruption of the pancreatic head | Damage control, with drainage; staged pancreaticoduodenectomy rarely |

The principle is that wide closed suction drainage is safe for most injuries, and resection is reserved for distal duct transection. Octreotide to reduce fistula output is used by some surgeons, but evidence of benefit is inconsistent. Pancreatic fistulas usually close with drainage and nutritional support.`
        },
        {
          title: `Diaphragm`,
          content: `Diaphragmatic injury follows penetrating thoracoabdominal wounds (small tears) and severe blunt trauma (large radial tears, more often on the left). It is frequently missed: the chest radiograph may be normal or show only a raised hemidiaphragm, and CT is not fully sensitive for small penetrating tears. Signs include a nasogastric tube or bowel loops in the chest. Missed injuries may present months or years later with herniation, obstruction or strangulation of stomach or colon in the chest.

All diaphragmatic injuries should be repaired, through the abdomen in the acute setting (allowing inspection of the abdominal viscera) with non-absorbable sutures. Late presentations are often better approached through the chest because of adhesions.`
        }
      ]
    },
    {
      title: `Urological and Major Vascular Injuries`,
      content: `Urinary tract injuries are common companions of abdominal and pelvic trauma. Major vascular injuries are among the most lethal of all abdominal injuries.`,
      subsections: [
        {
          title: `Kidney`,
          content: `Renal injury is suggested by flank pain and bruising, lower rib or transverse process fractures and haematuria. Imaging (contrast CT with a delayed excretory phase) is indicated for macroscopic haematuria, microscopic haematuria with shock, a significant deceleration mechanism, and all penetrating wounds near the kidney.

| AAST grade (2018) | Injury |
| --- | --- |
| I | Subcapsular haematoma or contusion without laceration |
| II | Perirenal haematoma confined to Gerota's fascia; laceration 1 cm or less deep without urinary extravasation |
| III | Laceration over 1 cm deep without collecting system rupture or urinary extravasation; any vascular injury or active bleeding contained within Gerota's fascia |
| IV | Laceration into the collecting system with urinary extravasation; renal pelvis laceration or pelviureteric disruption; segmental artery or vein injury; active bleeding beyond Gerota's fascia; segmental or complete infarction from vessel thrombosis without active bleeding |
| V | Main renal artery or vein laceration or hilar avulsion; devascularised kidney with active bleeding; shattered kidney with loss of parenchymal anatomy |

Most renal injuries, including many high-grade blunt injuries, are managed non-operatively, with angioembolisation for active bleeding and stenting or percutaneous drainage for a persistent urinoma, as set out in the WSES–AAST guidelines. Indications for renal exploration are haemodynamic instability attributable to the kidney, an expanding or pulsatile perirenal haematoma, and avulsion of the pedicle. When exploring, early control of the renal vessels before opening Gerota's fascia improves the chance of saving the kidney; a one-shot intravenous urogram on the table, or palpation, confirms a functioning contralateral kidney before nephrectomy in an unstable patient. Traumatic renal artery thrombosis is usually beyond salvage after a few hours of warm ischaemia.`
        },
        {
          title: `Ureter, bladder and urethra`,
          content: `- **Ureter:** usually injured by penetrating trauma; easily missed. Haematuria is absent in a significant proportion. Diagnosis by delayed-phase CT or on-table inspection. Repair depends on level: spatulated tension-free uretero-ureterostomy over a stent in the upper and middle thirds, ureteric reimplantation (with psoas hitch or Boari flap) in the lower third. In damage control, ligation or exteriorisation with later nephrostomy is acceptable.
- **Bladder:** suspected with pelvic fracture and macroscopic haematuria, or a blow to the lower abdomen with a full bladder. CT cystography (with retrograde filling of the bladder through a catheter, not simply delayed images) is the diagnostic test.
- **Extraperitoneal bladder rupture:** the commonest type, associated with pelvic fracture. It is managed by urethral catheter drainage for about 10–14 days, with a cystogram before removal, unless the bladder neck is involved, bone fragments project into the bladder, or the patient is undergoing laparotomy or pelvic fixation anyway.
- **Intraperitoneal bladder rupture:** a blow to a full bladder tears the dome. It requires operative repair in two layers, because urine leaks into the peritoneum causing urinary ascites, rising urea and creatinine from peritoneal reabsorption, and peritonitis.
- **Urethra:** posterior urethral injury accompanies pelvic fracture; anterior (bulbar) injury follows a fall astride. Signs are blood at the meatus, inability to void, a perineal or scrotal haematoma and a high-riding prostate. A retrograde urethrogram should precede catheterisation; if injury is confirmed, a suprapubic catheter is placed and definitive repair planned.`
        },
        {
          title: `Abdominal vascular injuries`,
          content: `Injuries to the aorta, inferior vena cava, iliac, mesenteric and portal vessels are caused mainly by penetrating trauma and carry high mortality; many victims die before reaching hospital. Patients present in profound shock with a distending abdomen, or with a contained retroperitoneal haematoma.

- Proximal aortic control is obtained at the diaphragmatic hiatus by compression or clamping, or in extremis by left anterolateral thoracotomy and clamping of the descending thoracic aorta. Resuscitative endovascular balloon occlusion of the aorta (REBOA) is used in some centres as a bridge to control.
- Exposure of the central retroperitoneum uses medial visceral rotation: left-sided (the Mattox manoeuvre, rotating the left colon, spleen, pancreas and often the left kidney medially) for the aorta and its visceral branches, and right-sided (Kocher manoeuvre extended as the Cattell–Braasch manoeuvre) for the IVC, right renal vessels and iliac bifurcation.
- The infrarenal IVC can be ligated in an unstable patient when repair is not possible; the suprarenal IVC should be repaired if at all possible. Arterial injuries are repaired by lateral suture, patch or interposition graft, or temporarily shunted in damage control.
- Pelvic venous bleeding from fractures is controlled by pelvic binding, external fixation, preperitoneal pelvic packing and angioembolisation of arterial bleeders.`
        }
      ]
    },
    {
      title: `The Trauma Laparotomy and Damage Control Surgery`,
      content: `A trauma laparotomy differs from an elective laparotomy. The patient may be exsanguinating, cold and coagulopathic; the anaesthetist is resuscitating as the surgeon operates; the priority is to stop bleeding and contamination quickly and get out. The surgeon must speak to the anaesthetist throughout, and the whole team must keep track of time, temperature, blood products given and the patient's acid–base status.`,
      subsections: [
        {
          title: `Preparation and conduct`,
          content: `1. Before induction: blood products available and running, warmed fluids, a warm theatre and a forced-air warming blanket, tranexamic acid given, antibiotic prophylaxis given (for example a cephalosporin with metronidazole, redosed after large blood loss and continued for no more than 24 hours if hollow viscus injury is repaired), and urinary catheter in place if not contraindicated.
2. Prepare and drape from the chin to the knees and between the mid-axillary lines, so that the chest and groins are accessible for thoracotomy or vascular control.
3. Induction of anaesthesia removes sympathetic tone and can cause cardiovascular collapse; the surgeon should be scrubbed and ready to open before induction in a shocked patient.
4. Make a long midline incision from the xiphisternum to the pubis.
5. Evacuate blood and clot rapidly, and pack all four quadrants with large laparotomy pads. If there is massive bleeding that packing does not control, compress the aorta at the hiatus.
6. Remove packs sequentially, starting away from the area of most suspected bleeding, and control haemorrhage at each site (by suture, splenectomy, liver packing, vascular control).
7. Control contamination: close or staple enteric injuries temporarily (clamps, staples, tapes) as soon as bleeding is controlled.
8. Systematic exploration of the whole abdomen: liver, spleen, stomach (front and back via the lesser sac), duodenum (Kocher), pancreas, small bowel twice from duodenojejunal flexure to ileocaecal valve, colon and rectum, the diaphragm, the pelvis, and the retroperitoneum by zone.
9. Decide, with the anaesthetist, whether to perform definitive repair or to abbreviate the operation (damage control).
10. Irrigate, close or temporarily close, and document all injuries and procedures carefully for the next team.`
        },
        {
          title: `Principles of damage control surgery`,
          content: `Damage control surgery recognises that the patient with exsanguinating injury dies from the lethal triad, not from failure to complete the anatomical repair. The operation is therefore deliberately abbreviated to control bleeding and contamination, and definitive repair is deferred until physiology has been restored. The concept was popularised by Rotondo and colleagues in 1993, who reported improved survival with this approach in patients with exsanguinating penetrating abdominal injuries and multiple visceral injuries.

| Phase | Location | Aims |
| --- | --- | --- |
| Damage control 0 (ground zero) | Prehospital and emergency room | Rapid transport, recognition of the patient needing damage control, activation of massive transfusion, damage control resuscitation |
| Damage control I | Operating theatre | Abbreviated laparotomy: control of haemorrhage (packing, ligation, shunts, splenectomy), control of contamination (stapling bowel ends without anastomosis), temporary abdominal closure; ideally within about 60–90 minutes |
| Damage control II | Intensive care unit | Rewarming, correction of coagulopathy and acidosis, ventilation, monitoring of intra-abdominal pressure, tertiary survey |
| Damage control III | Operating theatre (planned re-look, usually after 24–48 hours) | Pack removal, definitive repair, restoration of bowel continuity, stoma formation, search for missed injuries |
| Damage control IV | Operating theatre and ward | Definitive abdominal wall closure, or planned ventral hernia and later reconstruction |

Unplanned early return to theatre is needed if bleeding continues (rising transfusion need despite corrected coagulation) or abdominal compartment syndrome develops.`
        },
        {
          title: `When to choose damage control`,
          content: `The decision to abbreviate should be made early, ideally within the first few minutes of the operation, not after an hour of attempted definitive repair in a deteriorating patient. Commonly used triggers include:

- Core temperature below about 34–35 °C.
- Arterial pH below about 7.2, or a base deficit worse than about −15 mEq/L, or a rising lactate.
- Clinical coagulopathy (non-surgical oozing) or a prothrombin time or activated partial thromboplastin time over about 1.5 times normal.
- Transfusion of more than about 10 units of red cells.
- Inaccessible major venous injury (retrohepatic IVC, deep pelvic veins).
- Combined major vascular and hollow viscus injuries, or multiple cavity injuries requiring other procedures.
- The need for angioembolisation or another non-operative adjunct.
- Inability to close the abdomen without tension, or anticipated need for a planned re-look.

Exact thresholds differ between authors; what matters is recognising the trajectory. Damage control should also not be overused: patients who are physiologically stable benefit from definitive repair at the first operation and avoid the morbidity of an open abdomen.`
        },
        {
          title: `Temporary abdominal closure`,
          content: `The abdomen is left open after damage control to allow re-look, to prevent abdominal compartment syndrome from bowel oedema and packs, and to allow rapid re-entry. Options include:

- **Negative pressure (vacuum) dressings:** the most widely used method; a fenestrated plastic sheet over the viscera, a layer of gauze or foam, suction drains and an adhesive drape (the Barker vacuum pack, which can be improvised from sterile materials), or a commercial device. They control fluid, protect the bowel and maintain fascial tension, increasing the rate of delayed primary fascial closure.
- **Bogotá bag:** a sterile plastic bag (traditionally an opened intravenous fluid bag) sutured to the skin or fascia; cheap and widely available in low-resource settings, but it does not control fluid loss or fascial retraction.
- **Skin-only closure with towel clips or running suture:** fast, but risks abdominal compartment syndrome.

Primary fascial closure is attempted at each re-look. When it is not possible after about a week, the options are skin grafting over granulated viscera with a planned ventral hernia, or progressive closure techniques. Enteroatmospheric fistula is a dreaded complication of the open abdomen.`
        }
      ]
    },
    {
      title: `Complications and Their Management`,
      content: `Complications after abdominal trauma arise from the injury, from missed injuries, from the operation and from prolonged critical illness. A tertiary survey (a complete re-examination with review of all imaging within 24 hours of admission, once the patient is awake) reduces missed injuries.`,
      subsections: [
        {
          title: `Intra-abdominal hypertension and compartment syndrome`,
          content: `Intra-abdominal pressure (IAP) is normally about 5–7 mmHg in critically ill adults. The World Society of the Abdominal Compartment Syndrome (WSACS) defines intra-abdominal hypertension (IAH) as sustained or repeated IAP of 12 mmHg or more, and abdominal compartment syndrome (ACS) as sustained IAP above 20 mmHg (with or without an abdominal perfusion pressure below 60 mmHg) associated with new organ dysfunction or failure.

| IAH grade | Intra-abdominal pressure |
| --- | --- |
| Grade I | 12–15 mmHg |
| Grade II | 16–20 mmHg |
| Grade III | 21–25 mmHg |
| Grade IV | Over 25 mmHg |

Primary ACS follows injury or disease in the abdomino-pelvic region (haemoperitoneum, packs, bowel oedema, retroperitoneal haematoma); secondary ACS follows massive resuscitation for conditions outside the abdomen, such as major burns. Abdominal perfusion pressure equals mean arterial pressure minus IAP.

Measurement is by the bladder: with the patient supine and the abdominal muscles relaxed, a maximum of 25 mL of sterile saline is instilled into the bladder through the catheter, the transducer is zeroed at the mid-axillary line at the iliac crest, and the reading is taken at end-expiration, expressed in mmHg.

The effects are multisystem: falling urine output despite adequate filling (renal vein compression), raised airway pressures and hypoxaemia (diaphragmatic splinting), falling cardiac output, bowel ischaemia and raised intracranial pressure. Management consists of non-operative measures (sedation and analgesia, neuromuscular blockade, nasogastric and rectal decompression, percutaneous drainage of ascites, avoiding fluid overload, head of bed position), and decompressive laparotomy with temporary abdominal closure for established ACS refractory to these measures. Decompression can cause sudden hypotension and reperfusion; the anaesthetist must be ready.`
        },
        {
          title: `Other complications`,
          content: `| Complication | Typical setting | Management |
| --- | --- | --- |
| Missed hollow viscus injury | Blunt trauma, unreliable examination, isolated free fluid on CT | Early laparotomy; delay increases sepsis and mortality |
| Recurrent or delayed bleeding | NOM of solid organs; coagulopathy after laparotomy | Resuscitation, angioembolisation, re-laparotomy |
| Intra-abdominal abscess | Contaminated injuries, colonic and pancreatic injuries | CT-guided percutaneous drainage; antibiotics; operation if drainage fails |
| Anastomotic leak and enteric fistula | Bowel repair in shocked or malnourished patients | Sepsis control, drainage, nutrition, skin protection; most low-output fistulas close |
| Pancreatic fistula and pseudocyst | Missed or undrained duct injury | Drainage, nutrition; endoscopic or surgical drainage of a mature pseudocyst |
| Bile leak, biloma, haemobilia | Liver injury, NOM or operative | Percutaneous drainage, ERCP and stent, angioembolisation |
| Surgical site infection and burst abdomen | Contamination, malnutrition, emergency closure | Wound care, delayed closure, nutrition |
| Post-splenectomy infection | Asplenia | Vaccination, prophylaxis, education |
| Adhesive small bowel obstruction and incisional hernia | Late | Standard management |
| Venous thromboembolism | Immobility, major trauma | Mechanical prophylaxis early; pharmacological prophylaxis (for example low-molecular-weight heparin) once bleeding is controlled, including in most patients on NOM of solid organs after a stable interval |
| Multiple organ dysfunction | Massive transfusion, sepsis | Critical care support |`
        }
      ]
    },
    {
      title: `Special Groups: Children, the Elderly and Pregnancy`,
      content: `The principles of trauma care are the same in all patients, but anatomy, physiology and priorities differ in ways that change management.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Anatomy:** a child's abdomen is relatively large, the abdominal wall thin, the ribs pliable and the liver and spleen relatively large and less protected, so solid organ injuries occur with less force and sometimes without rib fractures. The bladder is an abdominal organ in infants.
- **Physiology:** children compensate for blood loss with tachycardia and vasoconstriction and may maintain blood pressure until a large proportion of blood volume is lost, then collapse suddenly. Hypotension in an injured child is a late and ominous sign.
- **Mechanisms:** pedestrian road traffic injuries, falls, bicycle handlebar injuries (duodenal haematoma, pancreatic transection) and non-accidental injury, which must be considered when the history does not fit the injury.
- **Resuscitation:** an initial crystalloid bolus of 20 mL/kg (warmed), followed early by blood at 10–20 mL/kg in a child who does not respond; volumes are estimated from a weight estimate or a length-based tape.
- **Non-operative management:** NOM is the standard for haemodynamically stable children with splenic and hepatic injuries and succeeds in the great majority. Children's spleens have thicker capsules and segmental blood supply, and the risk of OPSI is greater in children, so splenic preservation is especially valuable. Stability, not CT grade, decides operation, and the American Pediatric Surgical Association has published guidelines that shorten bed rest and hospital stay.
- **Imaging:** CT radiation carries a lifetime cancer risk that is greater in children. The PECARN prediction rule for blunt abdominal trauma (Holmes and colleagues) identifies children at very low risk who can avoid CT (no abdominal wall trauma or seat belt sign, GCS above 13, no abdominal tenderness, no thoracic wall trauma, no abdominal pain, normal breath sounds and no vomiting).`
        },
        {
          title: `The elderly`,
          content: `Older patients have less physiological reserve, more comorbidity and higher mortality for the same injury. They are injured by lower-energy mechanisms (falls from standing height, pedestrian injuries). Their vital signs mislead: beta-blockers prevent tachycardia, and hypertensive patients may be shocked at a "normal" blood pressure. Anticoagulant and antiplatelet drugs worsen bleeding and must be identified and reversed promptly. Measurement of lactate and base deficit, early CT, a lower threshold for intensive monitoring and early senior involvement are appropriate. Non-operative management of solid organ injury is still used, but failure is more dangerous, and some guidelines urge more caution with higher-grade splenic injuries in older patients.`
        },
        {
          title: `Pregnancy`,
          content: `Trauma is a leading non-obstetric cause of maternal death. Two patients are at risk, but the best treatment for the fetus is effective resuscitation of the mother.

- **Physiology:** blood volume rises by up to about 40–50% in late pregnancy, heart rate rises and blood pressure falls slightly in the second trimester. A pregnant woman may lose a large volume of blood before showing signs of shock, while the fetus is already being deprived by uteroplacental vasoconstriction. Fetal distress may be the first sign of maternal hypovolaemia.
- **Aortocaval compression:** after about 20 weeks, the gravid uterus compresses the IVC in the supine position and reduces cardiac output. Manual displacement of the uterus to the left, or a left lateral tilt of the spinal board by about 15–30 degrees, is part of the primary survey.
- **Anatomy:** the uterus rises out of the pelvis after the first trimester, protecting the bowel from penetrating wounds of the lower abdomen but itself becoming vulnerable. Bowel is displaced upward, so upper abdominal penetrating wounds may cause complex bowel injury. Peritoneal signs are less reliable.
- **Specific injuries:** placental abruption (abdominal pain, uterine tenderness and tetany, vaginal bleeding, fetal distress; may follow even minor trauma), uterine rupture and fetomaternal haemorrhage.
- **Assessment:** obstetric involvement early; FAST; necessary imaging, including CT, should not be withheld because of pregnancy when it is indicated for the mother; cardiotocographic monitoring of a potentially viable fetus for at least 4–6 hours after injury (longer if there are contractions, bleeding or uterine tenderness).
- **Rhesus status:** Rhesus-negative women should receive anti-D immunoglobulin; the Kleihauer–Betke test quantifies fetomaternal haemorrhage to guide the dose.
- **Perimortem caesarean section:** in maternal cardiac arrest with a uterus at or above the umbilicus, ATLS and resuscitation guidelines recommend delivery if there is no return of circulation within about 4 minutes of arrest, aiming to deliver within 5 minutes, primarily to improve maternal resuscitation.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence that underpins modern abdominal trauma care comes from high-income trauma centres with CT scanners in the resuscitation bay, interventional radiology at all hours, blood banks that never run out and intensive care beds on demand. In many Nigerian hospitals, some or all of these are absent at the moment they are needed. The principles remain valid; what changes is the threshold for operation and the choice of investigations.`,
      subsections: [
        {
          title: `Adapting the principles`,
          content: `- **Diagnosis without CT:** careful repeated clinical examination by the same senior doctor, FAST (cheap, portable and teachable to residents and emergency staff), plain radiographs and DPL or diagnostic peritoneal aspiration remain powerful tools. Isolated free fluid on FAST in a stable patient who cannot be examined reliably is an indication for laparotomy rather than observation when CT is not available.
- **Non-operative management:** NOM of solid organ injury is safe only where the patient can be monitored closely, haemoglobin can be repeated, blood is available and theatre can be opened at any hour. Where these conditions cannot be met, particularly for high-grade injuries or patients who live far away, operative management may be the safer choice. The decision should be made explicitly and documented.
- **Blood:** shortage of blood is a recurring problem. Strategies include a functioning hospital transfusion committee, family replacement donation, a register of screened voluntary donors who can give fresh whole blood (which contains platelets and clotting factors) and restrictive transfusion once bleeding is controlled. Intraoperative autotransfusion of blood collected from the haemoperitoneum, filtered through gauze or a blood-giving set, has long been used in low-resource settings when no other blood is available and there is no bowel contamination; cell salvage devices are safer where available. Tranexamic acid is cheap, stable and on the WHO Model List of Essential Medicines, and should be available in every emergency room.
- **Damage control in district settings:** the principles of damage control (packing, stapling or tying off bowel ends, temporary closure with a Bogotá bag or improvised vacuum pack) allow a surgeon in a smaller hospital to stop bleeding and transfer the patient to a centre with intensive care. Early communication and a clear handover note are essential.
- **Late presentation:** patients often arrive many hours after injury with established peritonitis, dehydration and sepsis. Resuscitation, broad-spectrum antibiotics and early source control are the priorities, and colonic injuries in these patients are more often treated with diversion.`
        },
        {
          title: `Systems, prevention and research`,
          content: `Improving outcomes depends less on technology than on systems. Useful steps in our setting include:

1. A trauma team with a designated leader, activated by clear criteria, in which surgery, anaesthesia, emergency medicine and radiology respond together.
2. Training of residents, nurses and emergency staff in ATLS or the Primary Trauma Care course, which was designed for resource-limited settings.
3. Treatment first, payment later for emergency trauma care, consistent with the emergency treatment provisions of the National Health Act 2014, so that patients are not left waiting while relatives raise money. The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires hospitals to treat gunshot victims immediately without first demanding a police report or a deposit; the hospital then notifies the police. Staff should know this law, because refusal or delay on these grounds still occurs.
4. Trauma registries and morbidity and mortality reviews that identify preventable deaths and delays.
5. Injury prevention: enforcement of helmet and seat belt laws, safer roads, control of firearms and public education. Most trauma deaths are prevented outside hospital, not inside it.`
        }
      ]
    },
    {
      title: `Prognosis and Outcome Measures`,
      content: `Outcome after abdominal trauma depends on the physiological insult (the depth and duration of shock), the anatomical injury burden, the time to definitive haemorrhage control, the age and comorbidity of the patient and the resources of the treating hospital. Isolated low-grade solid organ injuries in young patients carry a very low mortality. Mortality rises steeply with major vascular injury, juxtahepatic venous injury, combined pancreaticoduodenal injury, massive transfusion and the need for damage control.

Scoring systems allow comparison between patients and hospitals and are used in audit and research.

| Score | Basis | Use |
| --- | --- | --- |
| Abbreviated Injury Scale (AIS) | Each injury graded 1 (minor) to 6 (unsurvivable) by body region | Building block of anatomical scores |
| Injury Severity Score (ISS) | Sum of squares of the highest AIS in the three most severely injured body regions (range 0–75) | Anatomical severity; ISS over 15 conventionally defines major trauma |
| Revised Trauma Score (RTS) | GCS, systolic pressure and respiratory rate | Physiological severity and triage |
| TRISS | Combines ISS, RTS, age and mechanism | Probability of survival; audit of unexpected deaths and survivors |
| Penetrating Abdominal Trauma Index (PATI) | Organ-specific risk factors multiplied by injury severity | Predicts complications after penetrating abdominal injury |
| Kampala Trauma Score | Simplified score developed in Uganda for low-resource settings | Triage and audit where full scoring is impractical |

Long-term consequences include incisional hernia, adhesive obstruction, the lifelong infection risk of asplenia, chronic pain, loss of income and psychological effects such as post-traumatic stress disorder, which are under-recognised and deserve follow-up.`
    }
  ],

  keyPoints: [
    `Haemorrhage is the main cause of early death after abdominal trauma, and missed injury and delayed haemorrhage control are the commonest causes of preventable death.`,
    `The patient's haemodynamic state, not the mechanism or the CT grade, is the first branch point in every algorithm: unstable patients need haemorrhage control, stable patients can be imaged.`,
    `Hypotension is a late sign of haemorrhage, especially in the young, the fit, children and pregnant women; a normal blood pressure does not exclude major bleeding.`,
    `Damage control resuscitation means limited crystalloid, permissive hypotension (except in brain injury), early balanced blood products, tranexamic acid within 3 hours, calcium and active warming.`,
    `FAST detects free intraperitoneal fluid at the bedside but does not show the retroperitoneum, hollow viscus injury or the grade of solid organ injury; a negative FAST does not exclude injury.`,
    `CT with intravenous contrast is the investigation of choice for the haemodynamically stable patient and must never be used for an unstable one.`,
    `Absolute indications for laparotomy include haemodynamic instability with intra-abdominal bleeding, peritonitis, evisceration, free intraperitoneal air and (in most settings) a gunshot wound that has crossed the peritoneum.`,
    `Most stable patients with blunt splenic, hepatic and renal injuries of any grade are managed non-operatively, provided the hospital can monitor them and operate immediately if NOM fails.`,
    `Unexplained free fluid without solid organ injury on CT suggests bowel or mesenteric injury, the injury most often missed after blunt trauma.`,
    `Damage control surgery (abbreviated laparotomy, ICU correction of the lethal triad, planned re-look) saves lives in physiologically exhausted patients and should be chosen early.`,
    `Abdominal compartment syndrome is sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction; it is measured through the bladder and treated by decompression when medical measures fail.`,
    `Splenectomised patients need vaccination, antibiotic prophylaxis and education about OPSI, and in Nigeria counselling about the increased risk of severe malaria.`,
  ],

  examTips: [
    `In a clinical case, always start with "I would assess and manage this patient according to ATLS principles" and state the haemodynamic status before choosing an investigation; examiners penalise candidates who send an unstable patient for CT.`,
    `Be able to list the four FAST windows and the limitations of FAST, the DPL thresholds (over 100,000 red cells or over 500 white cells per cubic millimetre, or enteric contents) and the advantages of each test in a comparison table.`,
    `Know the AAST grades of splenic and liver injury in outline, but emphasise that management depends on haemodynamic stability, not grade.`,
    `For Part II, be ready to describe the phases of damage control surgery, the triggers for choosing it, the retroperitoneal zones and how blunt and penetrating haematomas in each zone are managed.`,
    `Questions on the splenectomised patient are common: name the organisms, the vaccines and their timing, antibiotic prophylaxis and the malaria issue in our environment.`,
    `When discussing colonic injuries, state that primary repair or resection and anastomosis is safe in most stable patients, and list the factors that favour a stoma.`,
    `Define IAH and ACS precisely, with the grades and the bladder pressure technique; candidates often confuse IAH with ACS.`,
  ],

  clinicalPearls: [
    `The commonest reason a patient with abdominal trauma dies after reaching hospital is a delay in getting him to theatre; when the patient is unstable and the FAST is positive, the next stop is the operating table.`,
    `A seat belt sign, a Chance fracture and a small bowel or mesenteric injury travel together; find one and look for the other two.`,
    `Left lower rib fractures should make you think of the spleen, right lower rib fractures of the liver, and fractures of the transverse processes of the kidney.`,
    `Run the small bowel twice and count the holes; an odd number of perforations after a gunshot wound means there is another one, often hidden in the mesentery.`,
    `If the Pringle manoeuvre does not stop liver bleeding, the bleeding is probably from the hepatic veins or retrohepatic IVC; pack, do not explore.`,
    `Do not open a stable perirenal or pelvic haematoma after blunt trauma; the retroperitoneum is doing the haemostasis for you.`,
    `Rising urea and creatinine with ascites after a blow to the lower abdomen suggest intraperitoneal bladder rupture, from reabsorption of urine across the peritoneum.`,
    `Tell the anaesthetist when you are about to remove packs, release a clamp or decompress a tense abdomen; each can cause sudden haemodynamic collapse.`,
  ],

  commonMistakes: [
    `Taking a haemodynamically unstable patient to the CT scanner, or delaying laparotomy for imaging that will not change the decision.`,
    `Giving several litres of cold crystalloid to a bleeding patient, which dilutes clotting factors, worsens hypothermia and acidosis and increases bleeding.`,
    `Reassuring oneself with a normal initial haemoglobin or blood pressure in a young patient who is bleeding.`,
    `Discharging a patient after a negative FAST, forgetting that FAST does not exclude retroperitoneal, hollow viscus or diaphragmatic injury.`,
    `Attributing unexplained free fluid on CT to "minor bleeding" in a patient without solid organ injury, and missing a bowel perforation.`,
    `Persisting with definitive repair in a cold, acidotic, coagulopathic patient instead of choosing damage control early.`,
    `Passing a urethral catheter in a patient with blood at the meatus or a pelvic fracture before excluding urethral injury.`,
    `Failing to vaccinate and educate a patient after emergency splenectomy before discharge, when follow-up may never happen.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapters on trauma and the abdomen).`,
    `Feliciano DV, Mattox KL, Moore EE, eds. Trauma. 9th ed. New York: McGraw-Hill Education.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.`,
    `Coccolini F, Coimbra R, Ordonez C, et al. Liver trauma: WSES 2020 guidelines. World J Emerg Surg. 2020;15:24.`,
    `Coccolini F, Moore EE, Kluger Y, et al. Kidney and uro-trauma: WSES-AAST guidelines. World J Emerg Surg. 2019;14:54.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Rotondo MF, Schwab CW, McGonigal MD, et al. "Damage control": an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3):375–382.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.`,
    `Como JJ, Bokhari F, Chiu WC, et al. Practice management guidelines for selective nonoperative management of penetrating abdominal trauma. J Trauma. 2010;68(3):721–733.`,
    `Goldberg SR, Anand RJ, Como JJ, et al. Prophylactic antibiotic use in penetrating abdominal trauma: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S321–S325.`,
    `Velmahos GC, Demetriades D, Toutouzas KG, et al. Selective nonoperative management in 1,856 patients with abdominal gunshot wounds: should routine laparotomy still be the standard of care? Ann Surg. 2001;234(3):395–403.`,
    `Holmes JF, Lillis K, Monroe D, et al. Identifying children at very low risk of clinically important blunt abdominal injuries. Ann Emerg Med. 2013;62(2):107–116.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old commercial motorcyclist is brought in 40 minutes after a collision with a truck. Pulse 132/min, BP 78/50 mmHg, respiratory rate 28/min, GCS 14; the chest radiograph is clear and the pelvic radiograph is normal. FAST shows free fluid in Morison's pouch and the pelvis. After 1 litre of warmed crystalloid and 2 units of blood, BP is 82/54 mmHg. What is the most appropriate next step?`,
      options: [
        `Contrast-enhanced CT of the abdomen and pelvis to grade the injury`,
        `Immediate laparotomy`,
        `Diagnostic peritoneal lavage to confirm the FAST finding`,
        `Angiography with a view to embolisation`,
        `A further 2 litres of crystalloid and reassessment in 30 minutes`,
      ],
      correctAnswer: 1,
      explanation: `This patient is a non-responder with a positive FAST after blunt trauma; the source of bleeding is the abdomen and he needs immediate surgical haemorrhage control. CT is reserved for haemodynamically stable patients, and a scanner is a dangerous place for an unstable one. DPL adds nothing once FAST is positive in an unstable patient. Angioembolisation suits stable or responding patients. More crystalloid worsens dilutional coagulopathy, hypothermia and acidosis without stopping the bleeding.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man has a 2 cm stab wound in the left upper quadrant, 4 cm below the costal margin. He is fully alert, pulse 84/min, BP 128/80 mmHg, and the abdomen is soft with tenderness only around the wound. There is no evisceration. Which is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy`,
        `Discharge after suturing the wound`,
        `Diagnostic laparoscopy in all cases`,
        `Local wound exploration under local anaesthesia`,
        `Contrast-enhanced CT followed by discharge if normal`,
      ],
      correctAnswer: 3,
      explanation: `In a stable patient without peritonitis or evisceration, an anterior abdominal stab wound is assessed by local wound exploration. If the anterior fascia is intact the wound did not enter the abdomen and he can go home after wound care; if it is breached, he is admitted for serial examination. Mandatory laparotomy produces many non-therapeutic operations. Suturing without exploration risks missing a peritoneal breach. Laparoscopy is used mainly for thoracoabdominal wounds, and a single normal CT does not exclude small bowel injury.`,
    },
    {
      id: 'q3',
      question: `During a FAST examination on a hypotensive patient after a road traffic crash, all four windows are negative. Which injury is FAST least able to detect and so should be specifically sought as a cause of the shock?`,
      options: [
        `Retroperitoneal haemorrhage from a pelvic fracture`,
        `Haemopericardium from a cardiac contusion`,
        `Haemoperitoneum from a grade IV splenic injury`,
        `Free fluid in the hepatorenal pouch from a liver laceration`,
        `Blood in the rectovesical pouch from a mesenteric tear`,
      ],
      correctAnswer: 0,
      explanation: `FAST looks for free fluid in the pericardium and the peritoneal cavity (hepatorenal pouch, splenic recess and pelvis); it does not show the retroperitoneum, so pelvic fracture haemorrhage and renal or major vascular bleeding are missed. A negative FAST in a shocked patient should prompt a search of the chest, pelvis, long bones and external sources. Haemopericardium, haemoperitoneum from a high-grade splenic injury, hepatorenal fluid and pelvic fluid from a mesenteric tear all lie within the windows that FAST examines.`,
    },
    {
      id: 'q4',
      question: `A 24-year-old man is stable after a fall from a mango tree. CT shows a splenic laceration 4 cm deep with a subcapsular haematoma covering 30% of the surface and no contrast extravasation, no vascular injury and no free air. Pulse 92/min, BP 124/78 mmHg, haemoglobin 11.2 g/dL. What is the AAST grade and the most appropriate management?`,
      options: [
        `Grade II; splenectomy because of the depth of laceration`,
        `Grade IV; angioembolisation`,
        `Grade V; laparotomy and splenorrhaphy`,
        `Grade I; discharge home with analgesia`,
        `Grade III; non-operative management with close monitoring`,
      ],
      correctAnswer: 4,
      explanation: `A laceration over 3 cm deep makes this a grade III injury (the grade takes the most severe feature). In a haemodynamically stable patient without other indications for laparotomy, non-operative management with serial examination, haemoglobin and the ability to operate at any time is standard. Grade IV requires vascular injury, active bleeding within the capsule or hilar devascularisation, and grade V a shattered spleen or bleeding into the peritoneum. Splenectomy is unnecessary in a stable patient, and discharge without observation is unsafe.`,
    },
    {
      id: 'q5',
      question: `A 34-year-old woman underwent emergency splenectomy after blunt trauma. She lives in a rural area and is unlikely to attend follow-up. Which is the most appropriate preventive plan before discharge on the tenth postoperative day?`,
      options: [
        `No vaccination until a 6-week clinic review`,
        `Pneumococcal vaccine alone, with no need for antibiotic prophylaxis in adults`,
        `Pneumococcal, Haemophilus influenzae type b and meningococcal vaccines before discharge, antibiotic prophylaxis, and education including malaria precautions`,
        `Lifelong oral ciprofloxacin and annual splenic ultrasound`,
        `Meningococcal vaccine alone because meningococcus is the commonest cause of OPSI`,
      ],
      correctAnswer: 2,
      explanation: `After emergency splenectomy, vaccines against pneumococcus, Haemophilus influenzae type b and meningococcus are ideally given about two weeks after surgery or before discharge if follow-up is unlikely. Antibiotic prophylaxis (usually penicillin), an emergency antibiotic supply and education are recommended, and in Nigeria asplenic patients should be warned about severe malaria. Delaying vaccination risks never giving it. Pneumococcus, not meningococcus, is the commonest cause of OPSI. Ciprofloxacin is not standard prophylaxis, and ultrasound has no role.`,
    },
    {
      id: 'q6',
      question: `At laparotomy for a gunshot wound, a large liver laceration continues to bleed briskly despite a vascular clamp on the hepatoduodenal ligament. Packing slows the bleeding. Given a temperature of 34.2 °C and an arterial pH of 7.12, what is the most likely source of the bleeding and the best course?`,
      options: [
        `Hepatic vein or retrohepatic IVC; perihepatic packing and damage control`,
        `Hepatic artery; selective ligation of the right hepatic artery`,
        `Portal vein; formal right hepatectomy`,
        `Gallbladder bed; cholecystectomy`,
        `Hepatic artery; continue the Pringle manoeuvre for 3 hours while repairing the laceration`,
      ],
      correctAnswer: 0,
      explanation: `Bleeding that persists despite a Pringle manoeuvre is not from inflow (hepatic artery or portal vein) but from the hepatic veins or retrohepatic vena cava. In a cold, acidotic patient, the right course is perihepatic packing, temporary closure and damage control, because attempts at repair of juxtahepatic venous injury carry very high mortality. Hepatic artery ligation and resection address inflow bleeding, which the Pringle would have controlled. Cholecystectomy does not address the bleeding, and prolonged repair in this physiology is dangerous.`,
    },
    {
      id: 'q7',
      question: `A 19-year-old man has a gunshot wound to the left flank with an exit wound in the left upper quadrant. He is stable, but the abdomen is diffusely tender with guarding. The hospital has no CT available tonight. What is the most appropriate management?`,
      options: [
        `Observation with serial examination for 24 hours`,
        `Local wound exploration of the entry wound`,
        `Laparotomy`,
        `Diagnostic peritoneal lavage`,
        `Transfer for CT the following morning`,
      ],
      correctAnswer: 2,
      explanation: `A transabdominal gunshot wound with peritonitis is an absolute indication for laparotomy, whatever imaging is available; most such wounds cause injuries needing repair, and delay increases sepsis and death. Selective non-operative management is reserved for stable patients without peritonitis in centres with immediate CT and constant senior review. Local wound exploration is a tool for stab wounds and is unreliable for missiles. DPL adds nothing when peritonitis is present, and a delayed transfer for imaging risks progression of contamination.`,
    },
    {
      id: 'q8',
      question: `A restrained front-seat passenger in a car crash has a transverse bruise across the lower abdomen. He is stable. CT shows a flexion-distraction fracture of L2 and a small amount of free fluid between bowel loops, with no solid organ injury. What is the most important concern?`,
      options: [
        `Splenic injury not seen on CT`,
        `Renal pedicle avulsion`,
        `Abdominal compartment syndrome`,
        `Retroperitoneal pelvic haemorrhage`,
        `Small bowel or mesenteric injury`,
      ],
      correctAnswer: 4,
      explanation: `The seat belt sign and Chance fracture form the lap belt complex with small bowel and mesenteric injury. Free fluid without solid organ injury, especially between bowel loops in a male patient, strongly suggests hollow viscus or mesenteric injury and demands close serial examination with a low threshold for laparoscopy or laparotomy. A missed splenic injury is unlikely with good CT. Renal pedicle injury would show on contrast CT, and there is no evidence of compartment syndrome or pelvic fracture.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man undergoes laparotomy for a gunshot wound. He has received 14 units of red cells, his temperature is 33.8 °C, pH 7.08 and the surgical field is oozing diffusely. He has a liver laceration, two small bowel perforations and a destructive sigmoid wound. What is the best operative strategy?`,
      options: [
        `Hepatorrhaphy, small bowel repair and sigmoid resection with primary anastomosis`,
        `Abbreviated laparotomy: pack the liver, staple off injured bowel, temporary abdominal closure, ICU resuscitation and planned re-look`,
        `Right hepatectomy and Hartmann's procedure in one sitting`,
        `Close the abdomen primarily and transfer to the ward for observation`,
        `Proceed with definitive repair, then give fresh frozen plasma postoperatively`,
      ],
      correctAnswer: 1,
      explanation: `This man has the lethal triad (hypothermia, acidosis and coagulopathy) after massive transfusion, the classic indication for damage control surgery. The aim is to control bleeding and contamination quickly, leave the abdomen open with temporary closure, correct physiology in intensive care and return for definitive repair after 24–48 hours. Anastomoses and major resections in this state fail and prolong operating time. Primary closure risks abdominal compartment syndrome, and delaying correction of coagulopathy until after definitive surgery worsens survival.`,
    },
    {
      id: 'q10',
      question: `Twenty-four hours after damage control laparotomy with liver packing, a ventilated patient has peak airway pressures rising from 26 to 42 cmH2O, urine output of 5 mL/h despite adequate filling, and a tense abdomen. Bladder pressure is 28 mmHg. What is the correct diagnosis and management?`,
      options: [
        `Grade II intra-abdominal hypertension; give furosemide`,
        `Acute kidney injury from contrast; start haemodialysis`,
        `Tension pneumothorax; insert a chest drain`,
        `Abdominal compartment syndrome; decompressive re-laparotomy with temporary closure`,
        `Fluid overload; restrict fluids and observe for 24 hours`,
      ],
      correctAnswer: 3,
      explanation: `Sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria, rising airway pressures) defines abdominal compartment syndrome; 28 mmHg is grade IV intra-abdominal hypertension. After failure or futility of medical measures, the treatment is decompressive laparotomy with temporary abdominal closure. Grade II is 16–20 mmHg, and diuretics will not relieve renal vein compression. Contrast nephropathy does not explain the airway pressures, tension pneumothorax would not raise bladder pressure, and waiting causes ischaemic organ failure.`,
    },
    {
      id: 'q11',
      question: `How is intra-abdominal pressure correctly measured through a urinary catheter, according to the World Society of the Abdominal Compartment Syndrome?`,
      options: [
        `Patient sitting at 45 degrees, 100 mL saline instilled, reading at end-inspiration`,
        `Patient prone, transducer zeroed at the umbilicus, reading at peak inspiration`,
        `Patient supine, up to 25 mL saline instilled, transducer zeroed at the mid-axillary line, reading at end-expiration`,
        `Patient supine, bladder empty, transducer zeroed at the symphysis pubis, reading in cmH2O`,
        `Patient in left lateral position, 50 mL saline, reading averaged over the respiratory cycle`,
      ],
      correctAnswer: 2,
      explanation: `The WSACS standard is a supine patient with relaxed abdominal muscles, instillation of no more than 25 mL of sterile saline into the bladder, zeroing at the mid-axillary line at the level of the iliac crest, and reading at end-expiration in mmHg. Larger volumes and the sitting position overestimate pressure; inspiration raises the reading; the prone and lateral positions and other zero points are non-standard; and pressure is expressed in mmHg, not cmH2O.`,
    },
    {
      id: 'q12',
      question: `A 28-year-old man has a stab wound in the left seventh intercostal space in the anterior axillary line. He is stable, with no peritonism, and a chest radiograph shows a small haemothorax which is drained. What is the most appropriate investigation to exclude the injury most likely to be missed?`,
      options: [
        `Diagnostic laparoscopy`,
        `FAST`,
        `Serum amylase`,
        `Contrast swallow`,
        `Serial abdominal examination alone`,
      ],
      correctAnswer: 0,
      explanation: `A left thoracoabdominal stab wound may injure the diaphragm, and these small tears are clinically silent, frequently missed by radiographs and CT, and herniate later with risk of strangulation. Laparoscopy (or thoracoscopy) is the most accurate test and allows repair. FAST does not visualise the diaphragm and may be negative. Amylase is non-specific. A contrast swallow tests the oesophagus, not the diaphragm. Serial examination detects peritonitis but cannot exclude an isolated diaphragmatic tear.`,
    },
    {
      id: 'q13',
      question: `A 9-year-old boy fell onto the handlebar of his bicycle. Two days later he presents with bilious vomiting and epigastric fullness. He is stable without peritonism. CT shows a large intramural haematoma of the second part of the duodenum with no extraluminal air or contrast leak. What is the most appropriate management?`,
      options: [
        `Laparotomy and evacuation of the haematoma`,
        `Gastrojejunostomy`,
        `Pyloric exclusion`,
        `Endoscopic drainage of the haematoma`,
        `Nasogastric decompression and parenteral nutrition`,
      ],
      correctAnswer: 4,
      explanation: `Duodenal intramural haematoma after a handlebar injury is typical in children. Without perforation, it is managed non-operatively with nasogastric decompression and parenteral nutrition, and most resolve within two to three weeks. Operation (evacuation or bypass) is reserved for failure to resolve or suspected perforation. Gastrojejunostomy and pyloric exclusion are procedures for complex duodenal repairs, not haematomas, and endoscopic drainage risks perforation. Pancreatic injury should also be looked for, since it often accompanies this mechanism.`,
    },
    {
      id: 'q14',
      question: `A stable 32-year-old man has a stab wound of the transverse colon involving about 30% of the circumference, with minimal contamination. He arrived 2 hours after injury and has no other injuries. What is the best management of the colonic wound?`,
      options: [
        `Exteriorisation of the injured segment as a loop colostomy`,
        `Debridement and primary repair`,
        `Transverse colectomy with end colostomy`,
        `Primary repair protected by a proximal ileostomy`,
        `Subtotal colectomy and ileorectal anastomosis`,
      ],
      correctAnswer: 1,
      explanation: `A non-destructive colonic wound (less than half the circumference, no devascularisation) in a stable patient with little contamination is managed by debridement and primary repair, regardless of the side of the colon; prospective and randomised studies show this is safe and avoids stoma morbidity. Exteriorisation and colostomy were standard in the past but add complications and a second operation. Defunctioning ileostomy is unnecessary here, and colectomy is reserved for destructive injuries.`,
    },
    {
      id: 'q15',
      question: `A 45-year-old man is crushed between two vehicles. He has a pelvic fracture, blood at the urethral meatus and a scrotal haematoma. He is stable after resuscitation. Which is the most appropriate next step for his urinary tract?`,
      options: [
        `Insert a urethral catheter gently to monitor urine output`,
        `Immediate open exploration and urethral repair`,
        `Intravenous urography`,
        `Retrograde urethrogram`,
        `Insert a three-way catheter and irrigate`,
      ],
      correctAnswer: 3,
      explanation: `Blood at the meatus with a pelvic fracture suggests posterior urethral injury. A retrograde urethrogram must be performed before any attempt at urethral catheterisation, which can convert a partial into a complete tear and introduce infection. If injury is confirmed, a suprapubic catheter is placed and definitive repair is planned. Immediate open urethral repair in the acute phase has higher rates of stricture, incontinence and impotence. Intravenous urography assesses the upper tracts, and catheterisation of any kind is contraindicated until the urethra is shown intact.`,
    },
    {
      id: 'q16',
      question: `A 22-year-old woman with a stable pelvic fracture after a fall develops abdominal distension 3 days after admission, with urea rising from 5 to 18 mmol/L and creatinine from 80 to 210 µmol/L. Her bladder had been full at the time of injury. CT cystography shows contrast outlining loops of bowel. What is the best management?`,
      options: [
        `Urethral catheter drainage for 14 days`,
        `Laparotomy and two-layer repair of the bladder`,
        `Percutaneous nephrostomy`,
        `Haemodialysis and observation`,
        `Suprapubic catheter alone`,
      ],
      correctAnswer: 1,
      explanation: `Contrast around bowel loops indicates intraperitoneal bladder rupture, typically from a blow to a full bladder tearing the dome. Urine in the peritoneum is reabsorbed, so urea and creatinine rise without true renal failure, and peritonitis follows. Intraperitoneal rupture requires laparotomy and two-layer repair. Catheter drainage alone is appropriate for most extraperitoneal ruptures, not intraperitoneal ones. Nephrostomy and dialysis treat the wrong problem, and a suprapubic catheter does not close the tear.`,
    },
    {
      id: 'q17',
      question: `A 33-year-old woman at 32 weeks' gestation is involved in a road traffic crash. She is lying supine on a spinal board, pulse 118/min, BP 86/58 mmHg. Airway and breathing are secure. What is the most appropriate immediate action, in addition to intravenous access and fluid resuscitation?`,
      options: [
        `Immediate caesarean section`,
        `Urgent obstetric ultrasound before any other measure`,
        `Administer anti-D immunoglobulin`,
        `Elevate the legs and give a vasopressor`,
        `Manual displacement of the uterus to the left or tilting the board to the left`,
      ],
      correctAnswer: 4,
      explanation: `After about 20 weeks, the gravid uterus compresses the inferior vena cava in the supine position and reduces venous return and cardiac output. Displacing the uterus manually to the left, or tilting the spinal board 15–30 degrees to the left, is part of the primary survey and may correct the hypotension. Caesarean section is not indicated in a living mother at this stage. Ultrasound and anti-D are important but come later, and vasopressors without volume or relief of caval compression are inappropriate.`,
    },
    {
      id: 'q18',
      question: `Which statement about tranexamic acid in the bleeding trauma patient is correct, based on the CRASH-2 trial?`,
      options: [
        `It should be given as 1 g intravenously over 10 minutes followed by 1 g over 8 hours, as early as possible and within 3 hours of injury`,
        `It is most effective when started 6–8 hours after injury`,
        `It should be withheld until coagulation results confirm hyperfibrinolysis`,
        `It significantly increased vascular occlusive events in CRASH-2`,
        `It is only effective in penetrating injury`,
      ],
      correctAnswer: 0,
      explanation: `CRASH-2 showed that tranexamic acid reduced all-cause mortality and death from bleeding in trauma patients with significant haemorrhage, without an increase in vascular occlusive events. The regimen is 1 g over 10 minutes, then 1 g over 8 hours. Benefit was greatest when given early, and later analysis showed harm when started after 3 hours, so late administration is not recommended. Waiting for laboratory confirmation delays a time-critical drug, and benefit was seen in both blunt and penetrating injury.`,
    },
    {
      id: 'q19',
      question: `At laparotomy for blunt trauma, a stable 50-year-old man is found to have a non-expanding, non-pulsatile haematoma confined to the right perirenal area. Preoperative CT showed a grade III renal laceration with a functioning kidney and no extravasation. What should be done?`,
      options: [
        `Open Gerota's fascia and repair the kidney`,
        `Nephrectomy`,
        `Leave the haematoma unexplored`,
        `Pack the haematoma and plan a re-look in 24 hours`,
        `Ligate the right renal artery`,
      ],
      correctAnswer: 2,
      explanation: `A stable, non-expanding zone 2 (perirenal) haematoma after blunt trauma, with imaging showing a functioning kidney, should be left unexplored; Gerota's fascia is tamponading the bleeding, and opening it often leads to uncontrollable haemorrhage and nephrectomy. Exploration is indicated if the haematoma is expanding, pulsatile or ruptured, or after penetrating trauma in many centres. Nephrectomy and arterial ligation sacrifice a viable kidney, and packing a haematoma that is not bleeding adds nothing.`,
    },
    {
      id: 'q20',
      question: `A 36-year-old woman sustained a grade IV liver injury 10 days ago that was managed non-operatively. She now has colicky right upper quadrant pain, mild jaundice and melaena. Haemoglobin has fallen from 10.4 to 8.1 g/dL. What is the most likely diagnosis and the preferred treatment?`,
      options: [
        `Biloma; percutaneous drainage`,
        `Liver abscess; intravenous antibiotics alone`,
        `Peptic ulcer bleeding; proton pump inhibitor and endoscopy`,
        `Haemobilia; hepatic angiography and embolisation`,
        `Delayed rupture of a subcapsular haematoma; right hepatectomy`,
      ],
      correctAnswer: 3,
      explanation: `Upper gastrointestinal bleeding, biliary colic and jaundice after liver trauma form Quincke's triad of haemobilia, usually from a pseudoaneurysm communicating with the biliary tree. Selective hepatic angiography with embolisation is the treatment of choice. A biloma causes pain and fever but not melaena. An abscess presents with fever and sepsis. Stress ulceration does not explain the jaundice and colic, and hepatectomy is a dangerous, unnecessary operation when embolisation is available.`,
    },
    {
      id: 'q21',
      question: `During laparotomy for a stab wound of the epigastrium, the pancreas is found transected at the junction of the body and tail, to the left of the superior mesenteric vessels. The patient is stable. What is the best management?`,
      options: [
        `Suture repair of the pancreatic duct over a stent`,
        `Closed suction drainage alone`,
        `Pancreaticoduodenectomy`,
        `Roux-en-Y drainage of both pancreatic ends`,
        `Distal pancreatectomy, with or without splenectomy, and drainage`,
      ],
      correctAnswer: 4,
      explanation: `Main duct transection to the left of the superior mesenteric vessels is an AAST grade III injury and is best treated by distal pancreatectomy (with splenic preservation if the patient's state allows) and drainage. Drainage alone of a transected duct leads to a high-output fistula and pseudocyst. Primary duct repair is unreliable. Pancreaticoduodenectomy is for massive head destruction, not distal injuries. Roux-en-Y drainage of both ends is complex and rarely justified in the acute setting.`,
    },
    {
      id: 'q22',
      question: `A 4-year-old boy is hit by a car. He is alert, pulse 150/min, BP 92/60 mmHg, capillary refill 4 seconds, and his left upper quadrant is tender. Which statement best guides his initial management?`,
      options: [
        `He is in significant shock despite a normal blood pressure; give a 20 mL/kg warmed crystalloid bolus and prepare blood`,
        `His blood pressure is normal, so he is not in shock and can go directly for CT`,
        `Immediate splenectomy is indicated because children tolerate asplenia well`,
        `Tachycardia is normal for his age and requires no action`,
        `He should receive 60 mL/kg of crystalloid before blood is considered`,
      ],
      correctAnswer: 0,
      explanation: `Children compensate for blood loss with tachycardia and vasoconstriction and maintain blood pressure until late; a pulse of 150/min and slow capillary refill indicate significant shock. The correct response is a 20 mL/kg warmed crystalloid bolus with early blood if he does not respond. CT is appropriate only once he is stable. Children are at greater risk of overwhelming post-splenectomy infection, so splenic preservation is preferred where possible, and large crystalloid volumes before blood worsen coagulopathy.`,
    },
    {
      id: 'q23',
      question: `In a hospital without CT, a 27-year-old man with a head injury (GCS 9) after a motorcycle crash has a pulse of 124/min and BP 88/60 mmHg. The chest and pelvic radiographs are normal, there is no external bleeding or long bone fracture, and no ultrasound machine is available. Which test best determines whether the abdomen is the source of his shock?`,
      options: [
        `Serial abdominal examination`,
        `Diagnostic peritoneal lavage`,
        `Serum amylase`,
        `Erect abdominal radiograph`,
        `Haemoglobin concentration`,
      ],
      correctAnswer: 1,
      explanation: `With a reduced level of consciousness, examination is unreliable, and in a shocked patient a rapid bedside test is needed. Without ultrasound, diagnostic peritoneal lavage (or aspiration) is highly sensitive for intraperitoneal blood and can be done in the resuscitation room. Serial examination is unreliable with a GCS of 9, and amylase is non-specific. An erect film cannot be taken in this patient and does not show blood. The initial haemoglobin can be normal in acute haemorrhage.`,
    },
    {
      id: 'q24',
      question: `A 72-year-old man on bisoprolol and warfarin for atrial fibrillation fell down three steps. Pulse 76/min, BP 108/70 mmHg (his usual BP is 160/90 mmHg), left lower rib tenderness. INR is 3.2 and lactate 4.6 mmol/L. What is the best interpretation and action?`,
      options: [
        `He is haemodynamically normal; discharge with analgesia`,
        `The raised lactate is due to the beta-blocker; repeat it in 24 hours`,
        `He may be in occult shock masked by beta-blockade and hypertension; reverse anticoagulation and image urgently`,
        `Rib fractures explain the findings; give analgesia and admit to a general ward`,
        `Start therapeutic heparin to bridge his warfarin`,
      ],
      correctAnswer: 2,
      explanation: `In the elderly, beta-blockers blunt tachycardia, and a "normal" BP may represent significant hypotension in a hypertensive patient. A raised lactate signals hypoperfusion, and left lower rib injury suggests splenic damage, while warfarin worsens bleeding. Anticoagulation should be reversed (for example with prothrombin complex concentrate and vitamin K) and the abdomen imaged urgently. Discharge or ward admission misses occult haemorrhage, beta-blockers do not explain the lactate, and heparin would be dangerous.`,
    },
    {
      id: 'q25',
      question: `A 23-year-old man is stable after a stab wound to the anterior abdomen with confirmed fascial penetration on local exploration. He has no peritonism, and haemoglobin is 13.5 g/dL. Which management is supported by EAST guidance on selective non-operative management?`,
      options: [
        `Immediate laparotomy for all fascial penetration`,
        `Discharge with oral antibiotics and review in clinic`,
        `Diagnostic peritoneal lavage with a red cell threshold of 100,000 per cubic millimetre`,
        `Admission for serial clinical examination and haemoglobin, with laparotomy if peritonitis or instability develops`,
        `Angiography to exclude vascular injury`,
      ],
      correctAnswer: 3,
      explanation: `For stable patients with anterior abdominal stab wounds and no peritonitis, EAST guidance supports admission for serial examination and laboratory monitoring, with laparotomy if peritonitis, instability or a significant haemoglobin fall develops; this avoids many non-therapeutic laparotomies. Mandatory laparotomy is no longer required for fascial penetration alone. Discharge is unsafe once the peritoneum may be breached. DPL is over-sensitive and leads to unnecessary operations, and angiography is not a screening test for stab wounds.`,
    },
  ],
};

export default article;
