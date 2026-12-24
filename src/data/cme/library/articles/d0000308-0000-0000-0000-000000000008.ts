import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Trauma Management: ATLS Principles, Damage Control Resuscitation and Emergency Surgery`,

  overview: `It is a Saturday evening on the Enugu–Onitsha expressway. A commercial bus has collided with a tanker, and within the hour the Accident and Emergency department receives seven casualties, brought in private cars, a pickup van and one ambulance. One young man is gurgling and agitated with a crushed face. A woman, visibly pregnant, is pale, cold and clutching her abdomen. A motorcyclist has a deformed thigh and a tense, bruised flank. A teenager talks normally but has a seatbelt bruise across his lower abdomen. The house officer on duty instinctively walks to the patient who is screaming the loudest. The senior registrar, trained in Advanced Trauma Life Support (ATLS), walks to the one who is silent and gurgling.

That difference in instinct is what this lecture is about. Trauma kills in a predictable order: an obstructed airway kills within minutes, a tension pneumothorax or open chest wound kills within minutes to an hour, and uncontrolled haemorrhage kills within the first hours. Missed intra-abdominal injuries, head injuries that are allowed to suffer secondary insults, and the later complications of sepsis and multiple organ failure kill over days and weeks. The ATLS approach, developed by the American College of Surgeons Committee on Trauma after an orthopaedic surgeon's own family was poorly treated following a plane crash in rural Nebraska in 1976, imposes a simple discipline on this chaos: treat the greatest threat to life first, do not wait for a definitive diagnosis before starting treatment, and do no further harm.

Trauma is a disease of the young and the productive. Worldwide, injuries kill about 4.4 million people each year, close to one in twelve of all deaths, and road traffic crashes alone kill about 1.19 million, with more than nine in ten of these deaths occurring in low- and middle-income countries (WHO). In Nigeria, road traffic crashes (including motorcycle and tricycle crashes), interpersonal violence including gunshot and machete wounds, falls from heights and trees, farm and industrial injuries, and burns fill our emergency rooms. Most patients arrive without prehospital care, often hours after injury, and pay for their care out of pocket. These realities do not make ATLS irrelevant; they make its principles more important, because when resources are thin the cost of disorganised care is paid in lives.

This lecture takes the reader from the scene to the operating theatre and the intensive care unit. It covers the epidemiology and the trimodal pattern of trauma death; the physiology of haemorrhagic shock and the lethal triad of hypothermia, acidosis and coagulopathy; prehospital care and triage; the primary survey with simultaneous resuscitation (Airway with cervical spine protection, Breathing, Circulation with haemorrhage control, Disability and Exposure); the adjuncts, especially the extended Focused Assessment with Sonography for Trauma (eFAST); the secondary and tertiary surveys; damage control resuscitation including permissive hypotension, balanced transfusion and tranexamic acid; the evaluation of blunt and penetrating abdominal trauma; the operative and non-operative management of splenic, liver, hollow viscus, pancreatic, duodenal and diaphragmatic injuries; damage control surgery and the abdominal compartment syndrome; and the special problems of children, the elderly and the pregnant woman. Throughout, it returns to the question every registrar in a Nigerian hospital must answer: how do we apply these principles when there is no CT scanner working tonight, two units of blood in the bank and one functioning theatre?

The candidate in the final MBBS examination is expected to recite and apply the primary survey, recognise and treat the immediately life-threatening chest injuries, classify haemorrhagic shock and know when a trauma patient needs a laparotomy. The candidate in the WACS or NPMCN Part I and Part II examinations is expected to go further: to justify non-operative management of solid organ injury, to plan a damage control laparotomy, to manage the massive transfusion and its complications, and to organise a trauma team and a mass casualty response.`,

  learningObjectives: [
    `Describe the global and Nigerian burden of injury, the trimodal distribution of trauma deaths, and how trauma systems and prehospital care alter that distribution.`,
    `Explain the pathophysiology of haemorrhagic shock, acute traumatic coagulopathy and the lethal triad (diamond) of hypothermia, acidosis, coagulopathy and hypocalcaemia.`,
    `Perform and teach the ATLS primary survey with simultaneous resuscitation, including airway management with cervical spine protection and the recognition and immediate treatment of the life-threatening chest injuries.`,
    `Classify haemorrhagic shock and apply damage control resuscitation: haemorrhage control, permissive hypotension, balanced blood component therapy, massive transfusion protocols and tranexamic acid.`,
    `Use the adjuncts to the primary survey (eFAST, chest and pelvic radiographs, arterial blood gases, urinary and gastric catheters) and conduct a structured secondary and tertiary survey.`,
    `Decide, in blunt and penetrating abdominal trauma, between immediate laparotomy, further imaging and selective non-operative management, and grade splenic and liver injuries with the AAST scale.`,
    `Outline the operative principles for splenic, liver, hollow viscus, duodenal, pancreatic and diaphragmatic injuries, and the phases and indications of damage control surgery.`,
    `Recognise and manage the complications of major trauma and its treatment, including abdominal compartment syndrome, transfusion complications and missed injuries.`,
    `Adapt trauma care to children, older adults and pregnant women, and to the resource-limited and mass casualty settings common in West Africa.`,
  ],

  sections: [
    {
      title: `Trauma as a Disease: Definitions and Epidemiology`,
      content: `**Trauma** (injury) is physical damage to the body caused by the transfer of energy (mechanical, thermal, electrical, chemical or radiation) in amounts that exceed the tolerance of tissues, or by the sudden absence of essentials such as oxygen or heat. **Major trauma** usually means injuries that threaten life or limb, or that carry a significant risk of long-term disability. For research and audit it is commonly defined by an **Injury Severity Score (ISS) above fifteen**.

Trauma is best thought of as a disease with its own epidemiology, risk factors, natural history, prevention and treatment. Like any other disease it is preventable, and the most effective interventions (road design, speed enforcement, helmets, seatbelts, child restraints, drink-driving laws, gun and knife control, workplace safety) lie outside the hospital.`,
      subsections: [
        {
          title: `The global burden of injury`,
          content: `The World Health Organization estimates that injuries, unintentional and violence-related, kill about 4.4 million people a year, close to 8% of all deaths. Road traffic injury is the leading cause of death for children and young adults aged 5–29 years. The WHO Global Status Report on Road Safety 2023 put road traffic deaths at about 1.19 million a year, and more than nine in ten of these deaths occur in low- and middle-income countries, which own a much smaller share of the world's vehicles. For every death, many more people survive with disability, and the economic loss falls hardest on families who lose a breadwinner.

The Lancet Commission on Global Surgery (2015) estimated that around five billion people lack access to safe, affordable and timely surgical and anaesthesia care. Injury is one of the conditions for which this gap matters most, because the benefit of surgery for haemorrhage, for example, is measured in hours.`,
        },
        {
          title: `Trauma in Nigeria and West Africa`,
          content: `Nigerian hospital series consistently show that trauma patients are predominantly young men, and that road traffic crashes are the leading mechanism, with motorcycle crashes forming a large and persistent share. Assault, including gunshot and machete wounds linked to armed robbery, communal clashes and insurgency, is the next major mechanism in many centres. Falls from trees (palm wine tappers, fruit pickers), building collapses, farm injuries, industrial accidents, tanker explosions and burns complete the picture.

Several features of the local system shape what the surgeon sees:

- **Prehospital care** is limited. Many patients are brought by relatives, bystanders, police or commercial vehicles, often without spinal precautions, airway support or haemorrhage control.
- **Delayed presentation** is common, so the surgeon meets patients who have already declared themselves: the obviously bleeding have often died, and survivors may arrive with established shock, sepsis or a missed injury from a peripheral facility.
- **Out-of-pocket payment** means investigations, blood and operations may wait for money. Many hospitals operate an emergency treatment policy that allows life-saving care before payment; the trauma team must know and use it.
- **Blood supply** depends heavily on family replacement donors, and platelets, plasma and cryoprecipitate may not be available at night.
- **Imaging** is uneven. Ultrasound is widely available and cheap; CT may be absent, broken or unaffordable.

Reliable national figures for injury deaths are scarce because death registration is incomplete, so be cautious when quoting statistics. The surgical conclusion does not depend on precise numbers: trauma is one of the commonest reasons a young Nigerian adult will need emergency surgery.`,
        },
        {
          title: `The trimodal distribution of trauma deaths`,
          content: `Trunkey described the classic **trimodal distribution** of trauma deaths:

| Peak | Timing | Typical causes | What changes the outcome |
|---|---|---|---|
| First (immediate) | Seconds to minutes | Brainstem or high cord injury, aortic rupture, cardiac rupture, massive brain injury | Prevention only |
| Second (early) | Minutes to a few hours | Airway obstruction, tension pneumothorax, haemorrhage from chest, abdomen, pelvis or limbs, expanding intracranial haematoma | Rapid prehospital care, ATLS, timely surgery (the "golden hour") |
| Third (late) | Days to weeks | Sepsis, multiple organ dysfunction, pulmonary embolism, missed injuries | Good resuscitation, avoiding missed injuries, critical care |

Modern trauma systems in high-income countries have flattened the third peak, and many deaths now cluster early. In our setting the second peak remains large, and many of these deaths are preventable with basic measures: a cleared airway, a chest drain, a tourniquet or pressure on a bleeding wound, and a timely laparotomy. The term **golden hour** is a teaching concept rather than a precise time limit, but it captures the truth that death from haemorrhage is time-dependent.`,
        },
        {
          title: `Injury scoring systems`,
          content: `Scores allow audit, comparison between hospitals and research. They do not replace clinical judgement in the individual patient.

| Score | Basis | Use |
|---|---|---|
| Glasgow Coma Scale (GCS) | Eye, verbal, motor responses (3–15) | Head injury severity, airway decisions |
| Abbreviated Injury Scale (AIS) | Each injury scored 1 (minor) to 6 (unsurvivable) | Anatomical description |
| Injury Severity Score (ISS) | Sum of squares of the highest AIS in the three most severely injured body regions (0–75) | Anatomical severity; major trauma if above fifteen |
| Revised Trauma Score (RTS) | GCS, systolic BP and respiratory rate | Physiological severity, triage |
| TRISS | Combines ISS, RTS, age and mechanism | Probability of survival for audit |
| Kampala Trauma Score | Age, number of injuries, systolic BP, respiratory rate, neurological status | Designed for low-resource settings in Africa |

An ISS cannot be calculated accurately until all injuries are known, often only after imaging, surgery or autopsy, so it is a research tool. Physiological scores are available at the bedside.`,
        },
      ],
    },
    {
      title: `Mechanism of Injury and Pathophysiology of Shock`,
      content: `The mechanism of injury predicts the pattern of injury. A good history of the mechanism, obtained from the patient, witnesses or the person who brought the patient, should raise suspicion of injuries that are not yet obvious.`,
      subsections: [
        {
          title: `Blunt, penetrating and blast injury`,
          content: `**Blunt trauma** transfers energy over a wide area. Injury results from compression, shearing (acceleration–deceleration) and bursting of hollow organs. Solid organs (spleen and liver) are the commonest abdominal organs injured. Deceleration tears structures at points of fixation: the descending thoracic aorta at the ligamentum arteriosum, the renal pedicle, the duodenojejunal flexure and the bridging veins of the brain.

**Penetrating trauma** injures structures along the track. **Stab wounds** are low energy and injure only what the blade touches; the liver, small bowel, diaphragm and colon are commonly injured. **Gunshot wounds** carry energy proportional to mass and the square of velocity. High-velocity rifle rounds create a temporary cavity that damages tissue well beyond the visible track; the small bowel, colon, liver and vascular structures are most often injured. Shotgun injury at close range is devastating.

**Blast injury** combines a primary pressure wave (injuring air-filled organs: tympanic membrane, lung, bowel), secondary missile fragments, tertiary injury from the victim being thrown, and quaternary burns, crush and toxic inhalation, as seen in tanker explosions.

High-energy mechanisms that should trigger a full trauma team response include ejection from a vehicle, death of another occupant in the same vehicle, a fall from a height of more than about 3–6 metres (or two to three times a child's height; thresholds differ between field triage guidelines), a pedestrian or motorcyclist thrown or run over, prolonged extrication and high-speed crashes.`,
        },
        {
          title: `Recognising patterns from the mechanism`,
          content: `| Mechanism | Injuries to suspect |
|---|---|
| Frontal impact, unrestrained driver | Facial and cervical spine injury, flail chest, cardiac contusion, aortic tear, liver and spleen injury, knee–femur–hip injury from the dashboard |
| Lap belt only, sudden stop | Seatbelt sign, small bowel and mesenteric tears, Chance fracture of the lumbar spine, pancreatic and duodenal injury |
| Side impact | Rib fractures, pulmonary contusion, spleen (driver's side in Nigeria) or liver injury, pelvic fracture, lateral cervical injury |
| Motorcycle crash | Head injury (worse without a helmet), limb fractures, pelvic fractures, abdominal injury from the handlebar |
| Fall from a height onto the feet | Calcaneal fractures, tibial plateau and spinal (thoracolumbar) fractures, pelvic and aortic injury |
| Pedestrian struck by a car | Adult: tibia and fibula, then trunk and head on the bonnet or ground. Child: femur, chest and abdomen, then head |
| Handlebar injury in a child | Pancreatic and duodenal injury, intramural duodenal haematoma |`,
        },
        {
          title: `Haemorrhagic shock and acute coagulopathy`,
          content: `**Shock** is inadequate tissue perfusion and oxygen delivery leading to cellular dysfunction. In the injured patient, shock is **haemorrhagic until proven otherwise**. Other causes to consider are obstructive (tension pneumothorax, cardiac tamponade), neurogenic (cord injury above about the sixth thoracic level, with hypotension and relative bradycardia from loss of sympathetic tone), cardiogenic (blunt cardiac injury) and, late, septic shock.

Blood loss triggers baroreceptor-mediated sympathetic activation: tachycardia, vasoconstriction of skin, gut and kidney, and a rise in diastolic pressure that narrows the pulse pressure. Young, fit patients compensate remarkably well, and systolic pressure may not fall until about a third of the blood volume has been lost. Anaerobic metabolism generates lactate, and the base deficit rises.

**Acute traumatic coagulopathy** develops within minutes of severe injury, before any fluids are given. It is driven by tissue injury and shock, with activation of protein C, endothelial glycocalyx damage, fibrinogen depletion and hyperfibrinolysis. It is then worsened by the **lethal triad**:

- **Hypothermia**: clotting enzymes and platelets function poorly below about 35 °C. Patients lose heat on the roadside, on cold trolleys, during undressing and in an open abdomen.
- **Acidosis**: reduces the activity of clotting factor complexes; a pH below about 7.2 markedly impairs haemostasis.
- **Coagulopathy**: consumption and dilution of clotting factors by crystalloid and red cells alone.

Many authors add **hypocalcaemia** to form the **lethal diamond**. Ionised calcium falls with shock and with citrate in transfused blood, and low calcium impairs both clotting and myocardial contractility. The vicious cycle of the triad is the physiological basis of damage control resuscitation and damage control surgery.`,
        },
      ],
    },
    {
      title: `Prehospital Care, Triage and Trauma Team Organisation`,
      content: `Good trauma care begins before the patient reaches the hospital and continues with a team that is assembled before the patient comes through the door.`,
      subsections: [
        {
          title: `Prehospital priorities`,
          content: `The priorities at the scene are personal and scene safety, control of catastrophic external haemorrhage, airway with cervical spine protection, breathing, rapid transport to an appropriate hospital and pre-alert. Prolonged attempts at intravenous access or extended procedures at the scene should not delay transport of a bleeding patient ("scoop and run" for penetrating torso trauma close to a hospital).

Bystanders and first responders can be trained to do a great deal: open the airway with a jaw thrust, turn an unconscious patient into the recovery position while keeping the spine aligned, apply direct pressure or a tourniquet to a bleeding limb, cover burns and keep the patient warm. Community first responder training for commercial motorcyclists, drivers and police has been tried in several African cities and is a sensible investment where formal ambulance services are thin.

The handover to the hospital team should follow a structure such as **MIST**: Mechanism of injury, Injuries found or suspected, Signs (vital signs and their trend), and Treatment given. The team listens to the handover without interruption before starting the primary survey, unless the patient is obviously peri-arrest.`,
        },
        {
          title: `Triage`,
          content: `**Triage** means sorting patients according to the urgency of their need for treatment and the resources available. In routine practice, the patient with the greatest threat to life is treated first. In a **mass casualty incident**, where casualties exceed resources, the aim changes to doing the greatest good for the greatest number. Patients who are certain to die despite treatment may receive comfort care so that resources go to those who can be saved.

| Category | Colour | Meaning | Example |
|---|---|---|---|
| Immediate (P1) | Red | Life-threatening but salvageable with immediate intervention | Airway obstruction, tension pneumothorax, haemorrhagic shock |
| Urgent (P2) | Yellow | Serious, needs treatment within hours | Stable open fracture, stable abdominal injury |
| Delayed (P3) | Green | Walking wounded | Minor lacerations, sprains |
| Expectant | Blue (some systems) | Unsurvivable with available resources | Massive burns, unsalvageable head injury in a mass casualty |
| Dead | Black or white | No signs of life after airway opening | |

Simple tools such as START (Simple Triage and Rapid Treatment) use the ability to walk, respiratory rate, perfusion (radial pulse or capillary refill) and the ability to obey commands. Every hospital should have a written major incident plan, rehearsed, with a named triage officer at the entrance, a call-in list, and a plan for blood donors, theatres and beds. Tanker explosions, building collapses and multiple-vehicle crashes on Nigerian highways make this a real, not theoretical, need.`,
        },
        {
          title: `The trauma team and the receiving area`,
          content: `A trauma team has a **team leader** who stands at the foot of the bed, does not perform procedures, directs the team, keeps time and makes decisions. Other roles include an airway doctor at the head, a doctor or nurse for breathing and circulation on each side, a scribe recording times, findings and drugs, and a runner for blood and samples. In a district hospital the "team" may be one doctor and two nurses; the roles still need to be allocated aloud.

Before the patient arrives the team should: put on personal protective equipment, check the suction, oxygen, bag-valve-mask, intubation kit and chest drain set, warm the fluids and the room, alert the blood bank and theatre for a major haemorrhage, and agree who does what. **Closed-loop communication** (an instruction is repeated back and its completion reported) reduces errors. Cognitive aids such as checklists help tired teams at night.`,
        },
      ],
    },
    {
      title: `The Primary Survey: Principles and Airway`,
      content: `The primary survey identifies and treats immediate threats to life in the order in which they kill. ATLS describes it as **ABCDE**:

| Step | Assess | Immediate threats to treat |
|---|---|---|
| A | Airway with restriction of cervical spine motion | Obstruction by tongue, blood, vomitus, teeth, facial fractures, laryngeal injury, burns |
| B | Breathing and ventilation | Tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with respiratory failure |
| C | Circulation with haemorrhage control | External bleeding, haemorrhage into chest, abdomen, pelvis and long bones, cardiac tamponade |
| D | Disability (neurological status) | Falling GCS, unequal pupils, lateralising signs, hypoglycaemia |
| E | Exposure and environmental control | Hidden injuries; hypothermia |

Three principles govern the primary survey. First, **treat as you find**: a problem found in A is corrected before moving to B. Second, in a team setting the steps proceed **simultaneously** (horizontally) rather than one after the other. Third, **reassess** after every intervention and whenever the patient deteriorates, by returning to A.

Many military and civilian systems now place **catastrophic external haemorrhage** first (often written as <C>ABCDE, or the military MARCH sequence: Massive haemorrhage, Airway, Respiration, Circulation, Hypothermia and head injury). A patient bleeding to death from an amputated limb needs a tourniquet before the airway is examined. This is consistent with ATLS logic: treat whatever will kill first.`,
      subsections: [
        {
          title: `The ten-second assessment`,
          content: `On arrival, ask the patient a simple question such as "What is your name, and what happened?" A clear, appropriate verbal answer in a normal voice tells you, in a few seconds, that the airway is patent, that there is enough breath to speak, and that cerebral perfusion is adequate. Failure to respond suggests an abnormal level of consciousness; hoarseness, stridor or gurgling suggest airway compromise. At the same time look at colour, feel the radial pulse and skin temperature, and look for obvious bleeding.`,
        },
        {
          title: `Airway assessment and simple manoeuvres`,
          content: `Look for agitation (hypoxia), cyanosis, use of accessory muscles, foreign bodies, facial and mandibular fractures, and burns of the face and mouth. Listen for snoring, gurgling, stridor and hoarseness. Feel for the position of the trachea and for subcutaneous emphysema.

Simple manoeuvres come first:

- **Jaw thrust** (or chin lift) without head tilt, because the neck must not be extended in a patient who may have a cervical spine injury.
- **Suction** of blood and vomitus with a rigid (Yankauer) sucker.
- **Oropharyngeal airway** in the unconscious patient without a gag reflex; **nasopharyngeal airway** in the semi-conscious patient, avoided if a base of skull fracture is suspected.
- **High-flow oxygen** through a non-rebreather mask with reservoir at 15 L/min.
- **Bag-valve-mask ventilation** if breathing is inadequate.

A patient with bilateral mandibular fractures may lose the airway when lying supine, because the tongue falls back; allowing such a patient to sit up and lean forward (if the spine is cleared or the risk accepted) may save the airway.`,
        },
        {
          title: `Definitive airway`,
          content: `A **definitive airway** is a cuffed tube in the trachea, connected to oxygen and secured. Indications include:

- Inability to maintain or protect the airway (GCS of eight or less, severe maxillofacial injury, risk of aspiration).
- Inability to oxygenate or ventilate despite simple measures.
- Anticipated airway loss: inhalation burns with stridor or hoarseness, expanding neck haematoma, laryngeal injury.
- Need for anaesthesia or transfer of a combative or deteriorating patient.

**Orotracheal intubation** with rapid sequence induction and manual in-line stabilisation of the neck is the usual technique, performed by the most experienced operator available. Cricoid pressure is commonly applied but its value is debated. Confirm placement by capnography wherever possible, as well as by chest movement and auscultation.

If intubation fails and the patient cannot be oxygenated (the "cannot intubate, cannot oxygenate" situation), a **surgical cricothyroidotomy** through the cricothyroid membrane is the rescue airway. It is generally avoided in children under about twelve years, in whom needle cricothyroidotomy with jet insufflation is used as a temporary bridge, because the cricoid is the narrowest part of the child's airway and surgical cricothyroidotomy risks subglottic stenosis. Needle cricothyroidotomy in an adult provides oxygenation for a limited time (CO2 accumulates), and is only a bridge to a definitive airway.`,
        },
        {
          title: `Cervical spine protection`,
          content: `Any patient with blunt trauma above the clavicles, a significant mechanism, altered consciousness or neurological symptoms should be assumed to have a cervical spine injury. Motion of the cervical spine is restricted with manual in-line stabilisation or a properly sized semi-rigid collar with head blocks and tape. Long spinal boards are extrication devices, not treatment devices, and patients should be moved off them early to avoid pressure sores.

The spine may be cleared clinically in alert, sober patients using validated rules such as the **NEXUS criteria** (no midline tenderness, no focal neurological deficit, normal alertness, no intoxication, no painful distracting injury) or the **Canadian C-spine rule**. Otherwise imaging is needed: CT is preferred where available; a good-quality three-view radiograph series (lateral to show the C7–T1 junction, anteroposterior and open-mouth odontoid view) remains a reasonable option where CT is not available. In the patient who needs intubation, protect the spine but **never let spinal precautions delay securing the airway**.`,
        },
      ],
    },
    {
      title: `Breathing: Life-Threatening Chest Injuries`,
      content: `Expose the chest. Look at the rate and depth of breathing, symmetry of movement, wounds and paradoxical segments. Feel the trachea, the chest wall for crepitus and fractures. Percuss and auscultate both sides. Measure oxygen saturation. Chest trauma accounts for a large proportion of trauma deaths, yet most patients with chest injury need only analgesia, oxygen and a chest drain; fewer than about one in ten blunt chest injuries need a thoracotomy.

The injuries to identify and treat during the primary survey are tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with pulmonary contusion and respiratory failure, and cardiac tamponade (strictly a C problem, but often found while examining the chest).`,
      subsections: [
        {
          title: `Tension pneumothorax`,
          content: `A one-way valve air leak from the lung or chest wall traps air in the pleural space. Rising pressure collapses the lung, shifts the mediastinum, kinks the great veins and reduces venous return, producing **obstructive shock**.

Clinical features are respiratory distress, tachycardia, hypotension, distended neck veins (absent if the patient is also hypovolaemic), tracheal deviation away from the affected side (a late sign), absent breath sounds and hyperresonance on the affected side, and falling saturation. In a ventilated patient, airway pressures rise and the patient becomes rapidly hypoxic and hypotensive.

**Tension pneumothorax is a clinical diagnosis. Do not wait for a chest radiograph.** Immediate decompression is followed by chest drain insertion:

- **Needle decompression**: ATLS 10th edition recommends the fourth or fifth intercostal space just anterior to the midaxillary line in adults, because the chest wall there is thinner than at the traditional second intercostal space in the midclavicular line, where standard cannulas often fail to reach the pleura. The second intercostal space in the midclavicular line remains the site recommended for children.
- **Finger thoracostomy**: in an intubated patient, a skin incision and blunt dissection into the pleura in the fifth intercostal space decompresses reliably and prepares the site for a drain.
- **Tube thoracostomy**: definitive treatment.`,
        },
        {
          title: `Open pneumothorax and massive haemothorax`,
          content: `**Open pneumothorax** ("sucking chest wound") occurs when a chest wall defect allows air to move preferentially through the wound. If the defect is larger than about two-thirds of the diameter of the trachea, air follows the path of least resistance through the wound and effective ventilation fails. Treat by covering the wound with a sterile occlusive dressing taped on three sides (a flutter valve), or a commercial vented chest seal, then insert a chest drain away from the wound. Definitive closure of the defect is done in theatre.

**Massive haemothorax** is the rapid accumulation of blood in the pleural cavity, classically more than 1500 mL. It is usually due to penetrating injury to systemic or hilar vessels, less often blunt trauma. The patient is in shock with absent breath sounds and dullness to percussion on the affected side; neck veins are flat. Treatment is restoration of blood volume together with a large chest drain (ATLS 10th edition suggests 28–32 Fr for haemothorax) in the fifth intercostal space just anterior to the midaxillary line. **Thoracotomy** is indicated if:

- More than 1500 mL drains immediately, or
- Drainage continues at more than about 200 mL/h for 2–4 hours, or
- The patient needs ongoing transfusion to stay stable.

Where autotransfusion devices are available, shed chest blood can be collected and reinfused. Where they are not, consider simple, safe collection only if your blood bank and anaesthetists have an agreed protocol.`,
        },
        {
          title: `Flail chest and pulmonary contusion`,
          content: `A **flail chest** occurs when two or more adjacent ribs are fractured in two or more places, creating a segment that moves paradoxically (in on inspiration, out on expiration). The real danger is usually the underlying **pulmonary contusion** and pain-induced hypoventilation, not the paradoxical movement itself. Hypoxia may worsen over the first 24–72 hours.

Management:

- Oxygen, careful fluid therapy (avoid fluid overload of a contused lung, but do not under-resuscitate a shocked patient).
- **Excellent analgesia**: regular paracetamol, opioids, intercostal or paravertebral blocks, erector spinae plane block, or thoracic epidural where available.
- Chest physiotherapy and early mobilisation.
- Non-invasive or invasive ventilation for respiratory failure.
- Surgical rib fixation in selected patients (failure to wean, severe chest wall deformity) where expertise exists.

The elderly tolerate rib fractures poorly; mortality and pneumonia rates rise with age and the number of ribs fractured.`,
        },
        {
          title: `Cardiac tamponade and the emergency thoracotomy`,
          content: `Blood in the non-distensible pericardium impairs diastolic filling. It is classically caused by penetrating wounds in the "cardiac box" (between the midclavicular lines, from the clavicles to the costal margins), though any thoracic or upper abdominal wound may enter the heart. **Beck's triad** (hypotension, distended neck veins and muffled heart sounds) is present in only a minority of cases. Pulsus paradoxus and Kussmaul's sign (neck veins rising on inspiration) may be present. **FAST** with a subxiphoid view is the quickest and most reliable bedside test.

Definitive treatment is surgical: median sternotomy or left anterolateral thoracotomy with pericardiotomy and repair of the cardiac wound. **Pericardiocentesis** is a temporising measure when no surgeon is immediately available; clotted blood often cannot be aspirated, and a negative tap does not exclude tamponade.

**Resuscitative (emergency department) thoracotomy** through a left anterolateral incision allows release of tamponade, control of cardiac or lung haemorrhage, open cardiac massage and cross-clamping of the descending aorta. Outcomes are best after penetrating chest trauma with signs of life recently lost, especially isolated stab wounds of the heart, and very poor after blunt trauma without signs of life. Guidelines (for example those of the Eastern Association for the Surgery of Trauma) restrict its use according to mechanism and the time since loss of signs of life. It should be done only where a surgeon and theatre can complete the operation.`,
        },
        {
          title: `Other chest injuries for the secondary survey`,
          content: `Potentially life-threatening chest injuries that may be missed in the primary survey and must be sought later include simple pneumothorax, haemothorax, pulmonary contusion, tracheobronchial injury (persistent large air leak despite a drain), blunt cardiac injury (arrhythmias, raised troponin), traumatic aortic disruption (widened mediastinum, loss of the aortic knuckle, depressed left main bronchus, deviation of a nasogastric tube to the right; confirmed with CT angiography), traumatic diaphragmatic rupture and oesophageal rupture.`,
        },
      ],
    },
    {
      title: `Circulation: Shock and Damage Control Resuscitation`,
      content: `In circulation, the questions are: is the patient in shock, where is the blood going, and how do we stop it while we restore perfusion? Assess conscious level, skin colour and temperature, capillary refill, pulse rate and character, blood pressure and, later, urine output and lactate or base deficit.

Blood can be lost in **five places**, remembered as "on the floor and four more": external bleeding (the floor and the dressings), chest, abdomen and retroperitoneum, pelvis, and long bone fractures (a closed femoral shaft fracture can lose 1–1.5 L). Look for the bleeding source in each.`,
      subsections: [
        {
          title: `ATLS classification of haemorrhagic shock`,
          content: `| Parameter | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss in 70 kg adult | Up to 750 mL | 750–1500 mL | 1500–2000 mL | Over 2000 mL |
| Heart rate | Normal | Normal or raised | Raised | Raised or markedly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Markedly reduced |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to −2 | −2 to −6 | −6 to −10 | Below −10 |
| Need for blood | Monitor | Possible | Yes | Massive transfusion protocol |

Older teaching gave fixed heart rate thresholds (below 100, 100–120, 120–140, above 140) and urine outputs (above 30, 20–30, 5–15 mL/h, negligible). The 10th edition deliberately softened these numbers because the classification describes a typical young adult, and real patients vary. The key points are that a narrowed pulse pressure and tachycardia appear before hypotension, and that **Class III is the first class in which systolic blood pressure usually falls**. By the time a young adult is hypotensive, a third or more of the blood volume has been lost.

The **shock index** (heart rate divided by systolic pressure) above about 1 suggests significant blood loss. Watch out for patients who do not mount a tachycardia: athletes, the elderly, those on beta-blockers, patients with pacemakers, and occasionally patients with intraperitoneal bleeding who show relative bradycardia.`,
        },
        {
          title: `Stopping the bleeding`,
          content: `The single most important part of circulation is **haemorrhage control**. Fluids buy time; they do not stop bleeding.

- **External haemorrhage**: firm direct pressure, pressure dressings, wound packing with gauze (or haemostatic gauze), and for limbs an **arterial tourniquet** placed high on the limb and tightened until bleeding stops and distal pulses disappear. Record the time. Tourniquets are generally safe for up to about two hours; the limb is lost more often from failure to stop bleeding than from the tourniquet.
- **Scalp lacerations** can bleed enough to cause shock, especially in children; control them with pressure, rapid full-thickness sutures or clips.
- **Pelvic fractures** with a disrupted ring: apply a **pelvic binder** (or a sheet tied tightly) centred over the greater trochanters, not the iliac crests, to reduce pelvic volume and tamponade venous bleeding. Then proceed to angioembolisation, preperitoneal pelvic packing or external fixation according to local resources.
- **Long bone fractures**: align and splint; traction splints for femoral fractures.
- **Truncal haemorrhage** (chest, abdomen, retroperitoneum) cannot be controlled at the bedside; it needs the operating theatre or interventional radiology. The job of the emergency team is to recognise this quickly and get the patient there.

**Resuscitative endovascular balloon occlusion of the aorta (REBOA)** is an adjunct for non-compressible torso haemorrhage in some advanced centres. It is not available in most Nigerian hospitals, and its benefit outside specialised systems is uncertain.`,
        },
        {
          title: `Vascular access and initial fluids`,
          content: `Insert two large-bore (14–16 G) peripheral intravenous cannulas. If peripheral access fails, use **intraosseous access** (proximal tibia, distal femur or humeral head), a venous cutdown (long saphenous vein anterior to the medial malleolus), or a central line placed by an experienced operator. At the same time draw blood for grouping and crossmatching, full blood count, urea and electrolytes, glucose, lactate and a pregnancy test in women of reproductive age, and an arterial or venous blood gas.

ATLS 10th edition recommends an initial bolus of warmed isotonic crystalloid of **1 L in adults** and **20 mL/kg in children**, then early blood. Large volumes of crystalloid should be avoided: they dilute clotting factors, worsen acidosis (especially normal saline), cause hypothermia, oedema of the bowel and lungs, and raise intra-abdominal pressure. Colloids and hypertonic saline have no proven survival advantage in trauma.

The response to the initial bolus guides the next steps:

| Response | Picture | Likely blood loss | Action |
|---|---|---|---|
| Rapid response | Vital signs return to normal and stay normal | Minimal (about 10–20%) | Crossmatch, observe, find injuries |
| Transient response | Improve, then deteriorate again | Moderate and ongoing (about 20–40%) | Blood, early surgical or angiographic control |
| Minimal or no response | Remain shocked | Over 40% or non-haemorrhagic cause | Immediate blood, MTP, surgery; exclude tension, tamponade, neurogenic shock |`,
        },
        {
          title: `Damage control resuscitation`,
          content: `**Damage control resuscitation (DCR)** is a bundle applied from the moment the bleeding patient arrives, aimed at preventing and reversing the lethal triad while haemorrhage is controlled surgically. Its components are:

1. **Rapid control of bleeding**: early surgery or angioembolisation; do not chase normal blood pressure while the patient bleeds.
2. **Permissive (hypotensive) resuscitation**: until bleeding is controlled, aim for a systolic pressure of about 80–90 mmHg (or a palpable radial pulse and preserved mentation) rather than normal values, so that clots are not blown off and dilution is limited. This does **not** apply to patients with traumatic brain injury, in whom even a single episode of hypotension is associated with roughly doubled mortality; the European guideline recommends a mean arterial pressure of at least 80 mmHg in severe brain injury. It is also used with caution in the elderly and those with chronic hypertension.
3. **Minimal crystalloid**, early blood.
4. **Balanced blood component therapy**: plasma, platelets and red cells in ratios approaching 1:1:1, or whole blood where available.
5. **Tranexamic acid** early.
6. **Prevention and correction of hypothermia, acidosis and hypocalcaemia**.
7. **Damage control surgery** when the physiology is exhausted.

The PROPPR trial (Holcomb and colleagues, JAMA 2015) compared plasma:platelet:red cell ratios of 1:1:1 and 1:1:2 in severely bleeding trauma patients; there was no significant difference in overall 24-hour or 30-day mortality, but the 1:1:1 group achieved haemostasis more often and had fewer deaths from exsanguination in the first 24 hours. In many Nigerian hospitals, **fresh whole blood** from screened family donors is the practical way to give red cells, plasma and platelets together; it is used by military surgeons for the same reason.`,
        },
        {
          title: `Massive transfusion and tranexamic acid`,
          content: `**Massive transfusion** is traditionally defined as 10 or more units of red cells in 24 hours, or replacement of one blood volume in 24 hours; dynamic definitions such as more than 4 units in an hour are more useful in the acute phase. Predicting it early allows the blood bank to prepare. The **ABC (Assessment of Blood Consumption) score** gives one point each for penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120 or more, and a positive FAST; a score of two or more predicts the need for massive transfusion.

A **massive transfusion protocol (MTP)** is a pre-agreed plan, triggered by one call, that sends packs of red cells, plasma and platelets (and cryoprecipitate or fibrinogen) in fixed ratios without waiting for laboratory results. Where viscoelastic tests (thromboelastography or ROTEM) are available, they allow goal-directed replacement.

**Tranexamic acid (TXA)**, an antifibrinolytic, reduces death from bleeding in trauma. The **CRASH-2** trial (Lancet 2010; more than 20,000 patients) showed a reduction in all-cause mortality and in death due to bleeding when given within three hours of injury; benefit was greatest when given within the first hour, and it appeared harmful when started after three hours. The adult dose is **1 g IV over 10 minutes, followed by 1 g infused over 8 hours**. The CRASH-3 trial supported TXA within three hours in patients with mild to moderate traumatic brain injury. TXA is cheap, stable at room temperature and on the WHO Model List of Essential Medicines: every Nigerian emergency room should stock it.

Complications of massive transfusion include hypothermia (warm all blood and fluids), hypocalcaemia from citrate (give calcium, for example 10 mL of 10% calcium chloride IV or 30 mL of 10% calcium gluconate, guided by ionised calcium where measurable), hyperkalaemia, dilutional coagulopathy and thrombocytopenia, acid–base disturbance, transfusion-related acute lung injury (TRALI), transfusion-associated circulatory overload (TACO), haemolytic reactions from clerical error, and transmission of infection where screening is imperfect.`,
        },
        {
          title: `Endpoints of resuscitation`,
          content: `Normal blood pressure alone is a poor endpoint. Use a combination of mental state, peripheral perfusion, heart rate, urine output (at least 0.5 mL/kg/h in adults, 1 mL/kg/h in children, 2 mL/kg/h in infants), falling lactate and correcting base deficit, temperature above 36 °C, and, where available, haemoglobin, coagulation tests and viscoelastic tracings. Persistent shock despite apparent control means ongoing bleeding, a missed injury or a non-haemorrhagic cause until proved otherwise.`,
        },
      ],
    },
    {
      title: `Disability, Exposure and Adjuncts to the Primary Survey`,
      content: `The last two steps of the primary survey are brief but important, and the adjuncts are performed alongside it to guide resuscitation.`,
      subsections: [
        {
          title: `Disability`,
          content: `Assess the level of consciousness with the **Glasgow Coma Scale** (or AVPU for a rapid screen: Alert, responds to Voice, responds to Pain, Unresponsive), pupil size and reactivity, and lateralising signs, and check the blood glucose. A fall in GCS of two or more points, a unilateral dilated pupil or a new hemiparesis suggests an expanding intracranial haematoma and needs urgent CT and neurosurgical consultation.

The principle of head injury care in the primary survey is the prevention of **secondary brain injury**: hypoxia and hypotension each markedly increase mortality after traumatic brain injury. Securing the airway, oxygenating and ventilating to normal CO2, and maintaining perfusion pressure are the best neuroprotective measures available to the general surgeon. Do not attribute a low GCS to alcohol until head injury and hypoglycaemia have been excluded.

The **Monro–Kellie doctrine** explains the urgency: the skull is a rigid box, so an expanding haematoma is compensated at first by displacing CSF and venous blood, after which intracranial pressure rises steeply and cerebral perfusion pressure (mean arterial pressure minus intracranial pressure) falls. Head injury is commonly graded by GCS as mild (13–15), moderate (9–12) or severe (3–8). In the primary survey aim for normal oxygenation, a PaCO2 of about 35–40 mmHg (avoid routine hyperventilation, which causes cerebral vasoconstriction and ischaemia), a head-up tilt of about 30 degrees once the spine is protected and the patient is not hypotensive, and normoglycaemia. Signs of herniation (a unilateral fixed dilated pupil, extensor posturing, Cushing's response of hypertension with bradycardia) justify a bolus of mannitol (0.5–1 g/kg IV) or hypertonic saline as a bridge to urgent CT and neurosurgical decompression.

| Component | Response | Score |
|---|---|---|
| Eye opening | Spontaneous / to sound / to pressure / none | 4 / 3 / 2 / 1 |
| Verbal | Oriented / confused / words / sounds / none | 5 / 4 / 3 / 2 / 1 |
| Motor | Obeys / localises / normal flexion / abnormal flexion / extension / none | 6 / 5 / 4 / 3 / 2 / 1 |

Record the components, not just the total (for example E2 V2 M4), because the motor score carries most prognostic weight.`,
        },
        {
          title: `Exposure and environmental control`,
          content: `Undress the patient completely, cutting clothes if necessary, and examine front and back with a careful **log roll** (at least four people, one controlling the head) to inspect the back, palpate the spine and check for wounds in the axillae, perineum and gluteal folds. Small entry wounds from bullets and stab wounds are easily missed, especially in dark skin and hair, under dressings and in skin folds. A rectal examination is no longer routine for everyone but should be done when urethral, rectal or spinal cord injury is suspected.

Then **cover the patient immediately** with warm blankets, warm the room and give warmed fluids. Hypothermia develops quickly in shocked, wet, undressed patients even in a tropical climate, especially in air-conditioned theatres.`,
        },
        {
          title: `Adjuncts: monitoring, catheters and X-rays`,
          content: `Adjuncts to the primary survey include:

- **Monitoring**: ECG, pulse oximetry, non-invasive blood pressure, respiratory rate, temperature and, in intubated patients, end-tidal CO2.
- **Arterial blood gas** and lactate.
- **Urinary catheter** to measure urine output, unless urethral injury is suspected (blood at the meatus, perineal or scrotal haematoma, or a high-riding or impalpable prostate in men). Then a retrograde urethrogram is done first, and a suprapubic catheter is placed if needed.
- **Gastric tube** to decompress the stomach and reduce aspiration risk; pass it orally, not nasally, if a base of skull fracture (cribriform plate) is suspected.
- **Chest X-ray** (supine anteroposterior) and **pelvic X-ray** in blunt multisystem trauma, taken in the resuscitation room without moving the patient.
- **eFAST** and, in some settings, diagnostic peritoneal lavage.

These adjuncts must not delay transfer to the operating theatre for a patient who needs surgery to stop bleeding.`,
        },
        {
          title: `eFAST: technique and interpretation`,
          content: `**FAST** (Focused Assessment with Sonography for Trauma) is a rapid bedside ultrasound examination for free fluid, assumed to be blood in the trauma setting. It examines four windows:

1. The **pericardium** through the subxiphoid view.
2. The **right upper quadrant**: the hepatorenal space (Morison's pouch), the commonest site for fluid in the supine patient.
3. The **left upper quadrant**: the splenorenal space and around the spleen.
4. The **pelvis**: the rectovesical or rectouterine pouch (pouch of Douglas), best seen through a full bladder.

The **extended FAST (eFAST)** adds anterior chest views to detect pneumothorax (absence of lung sliding) and views of the costophrenic angles to detect haemothorax.

| Strengths | Limitations |
|---|---|
| Fast (a few minutes), bedside, repeatable | Operator dependent |
| Non-invasive, no radiation, cheap | Cannot reliably detect less than about 200 mL of fluid |
| Ideal for the unstable patient who cannot go to CT | Poor for retroperitoneum (pancreas, duodenum, kidneys) and for hollow viscus and diaphragm injuries |
| Usable in pregnancy | Limited by obesity and surgical emphysema |

In a **haemodynamically unstable** patient with blunt abdominal trauma, a positive FAST is an indication for laparotomy. A **negative FAST does not exclude injury**: repeat it, and pursue CT or other investigations according to the clinical picture. A clinical rule worth repeating: FAST answers the question "is there blood?", not "where is it from?"`,
        },
        {
          title: `Diagnostic peritoneal lavage`,
          content: `**Diagnostic peritoneal lavage (DPL)** has largely been replaced by FAST and CT but remains a useful, cheap test where ultrasound is unavailable. After decompressing the bladder and stomach, a catheter is placed into the peritoneal cavity, usually by an open infraumbilical technique (supraumbilical in pelvic fracture or pregnancy). Aspiration of more than 10 mL of gross blood or of gut contents is positive. Otherwise 1 L of warmed saline (10 mL/kg in children) is run in and allowed to drain; a red cell count above 100,000 per cubic millimetre, a white cell count above 500 per cubic millimetre or bacteria on Gram stain is positive. DPL is very sensitive for intraperitoneal blood but cannot assess the retroperitoneum and may lead to non-therapeutic laparotomies for minor bleeding. Previous laparotomy is a relative contraindication; the need for laparotomy anyway is an absolute one.`,
        },
      ],
    },
    {
      title: `Secondary and Tertiary Surveys and Definitive Care`,
      content: `The **secondary survey** begins only when the primary survey is complete, resuscitation is under way and vital signs are normalising. In a patient who needs immediate surgery, the secondary survey is done after the operation. It is a head-to-toe examination with a complete history, together with specific investigations.`,
      subsections: [
        {
          title: `History: AMPLE`,
          content: `- **A**llergies.
- **M**edications currently used (anticoagulants, antiplatelet agents, beta-blockers, insulin).
- **P**ast illnesses and pregnancy (including sickle cell disease, HIV, hypertension, diabetes).
- **L**ast meal (aspiration risk at anaesthesia).
- **E**vents and environment related to the injury (mechanism, time, entrapment, fire, chemicals, cold).

Tetanus immunisation status should be determined, and tetanus toxoid with or without human tetanus immunoglobulin given according to the wound and immunisation history. Tetanus remains a real cause of death after trauma in Nigeria, especially after farm and road injuries.`,
        },
        {
          title: `Head-to-toe examination`,
          content: `Examine systematically: scalp and skull, eyes (before swelling closes them), ears and nose (CSF leak, haemotympanum), face and mouth, neck (wounds, tenderness, venous distension, crepitus), chest, abdomen, perineum and genitalia, pelvis (gentle compression once only, if at all, because repeated springing dislodges clots), back and spine, limbs (deformity, wounds, pulses, compartments, sensation and power) and a complete neurological examination.

Specific investigations follow according to findings: CT of the head, cervical spine, chest, abdomen and pelvis in stable patients with significant mechanism (a whole-body CT protocol in centres that have it), limb radiographs, contrast studies, angiography and endoscopy. The rule is that **the unstable patient does not go to the CT scanner**; the CT room has been called "the doughnut of death" for a patient who is still bleeding.`,
        },
        {
          title: `The tertiary survey and missed injuries`,
          content: `Missed injuries are common in polytrauma, especially in unconscious, intubated or intoxicated patients, and in those rushed to theatre. Fractures of the hands, feet and spine, abdominal hollow viscus injuries, and vascular injuries are commonly missed. A **tertiary survey** is a repeat complete examination and review of all imaging within about 24 hours of admission, and again when the patient wakes and can report pain. Every trauma admission should have a documented tertiary survey.`,
        },
        {
          title: `Neck and limb injuries in the secondary survey`,
          content: `**Penetrating neck injury** is classically described in three zones: zone I from the clavicles and sternal notch to the cricoid cartilage, zone II from the cricoid to the angle of the mandible, and zone III above the angle of the mandible. Modern practice is increasingly "no zone": the decision rests on signs rather than the zone. **Hard signs** (active or pulsatile bleeding, an expanding or pulsatile haematoma, a bruit or thrill, air bubbling from the wound, massive haemoptysis or haematemesis, airway compromise) mean immediate operation. Stable patients with soft signs (a small non-expanding haematoma, dysphagia, voice change, subcutaneous emphysema) are evaluated with CT angiography where available. Never probe a neck wound that has breached platysma outside theatre, and secure the airway early if a haematoma is expanding.

**Limb vascular injury** has similar hard signs: pulsatile bleeding, an expanding haematoma, absent distal pulses, a bruit or thrill, and signs of distal ischaemia (pain, pallor, paraesthesia, paralysis, pulselessness and coolness). Hard signs mean exploration or on-table angiography; soft signs (a diminished pulse, a non-expanding haematoma, proximity of the wound to a major vessel) are assessed with the ankle–brachial or arterial pressure index, where an index below 0.9 needs further imaging. Restore flow within about six hours of warm ischaemia; a temporary intraluminal shunt (sterile nasogastric or feeding tube if no commercial shunt) buys time in damage control, and a fasciotomy is often needed after revascularisation.

**Open fractures** need early intravenous antibiotics (ideally within an hour of injury; a first-generation cephalosporin such as cefazolin is the usual choice, with added Gram-negative cover for heavily contaminated wounds in many protocols), tetanus prophylaxis, a photograph of the wound, a saline-soaked dressing, splintage and formal debridement in theatre. The Gustilo–Anderson classification (types I, II, IIIA, IIIB and IIIC) is assigned after debridement, not in the emergency room.

**Acute compartment syndrome** presents with pain out of proportion to the injury and pain on passive stretch of the muscles in the compartment; pulses are usually still present, and pulselessness is a very late sign. Remove circumferential dressings and casts, keep the limb at heart level, and perform urgent fasciotomy (in the leg, two incisions decompressing all four compartments) when the diagnosis is clinical or the measured pressure is within about 30 mmHg of the diastolic pressure.`,
        },
        {
          title: `Transfer and definitive care`,
          content: `When the patient's needs exceed the resources of the receiving hospital, arrange **inter-hospital transfer** as early as possible, ideally once the decision is made, not after a long series of investigations. Doctor-to-doctor communication, stabilisation before transfer (secured airway, chest drains, ongoing resuscitation, splinting), an escort capable of managing complications, and written documentation including imaging accompany the patient. In our setting, the transfer decision must take account of distance, road safety at night, the availability of an ambulance, and whether the receiving centre truly has the needed service working that night: call ahead.`,
        },
      ],
    },
    {
      title: `Abdominal Trauma: Evaluation and the Decision to Operate`,
      content: `Abdominal injury is one of the commonest causes of preventable trauma death, because intra-abdominal bleeding is concealed and the abdominal examination is unreliable in head-injured, intoxicated and distracted patients. The central decision is whether the patient needs an **immediate laparotomy**, further **imaging**, or **observation**. That decision is driven first by haemodynamic status, then by mechanism and clinical findings.`,
      subsections: [
        {
          title: `Clinical assessment`,
          content: `Inspect for abrasions, contusions, the **seatbelt sign** (strongly associated with hollow viscus and lumbar spine injury), tyre marks, distension, penetrating wounds and evisceration. Flank or periumbilical bruising (Grey Turner and Cullen signs) appears late and suggests retroperitoneal haemorrhage. Palpate for tenderness, guarding and rigidity. Kehr's sign (left shoulder tip pain from diaphragmatic irritation) suggests splenic injury. Examine the perineum, and the lower ribs: fractures of the left lower ribs are associated with splenic injury and the right with liver injury.

Remember that the abdomen extends from the nipples (fourth intercostal space) to the groin creases anteriorly and from the tips of the scapulae to the gluteal folds posteriorly. Penetrating wounds of the lower chest, flank, back and buttock may all injure abdominal organs. The **thoracoabdominal zone** (between the nipple line and the costal margin) is where diaphragmatic injury hides.`,
        },
        {
          title: `Indications for immediate laparotomy`,
          content: `| Category | Indication |
|---|---|
| Blunt or penetrating | Haemodynamic instability with evidence of intra-abdominal bleeding (positive FAST or DPL) |
| Blunt or penetrating | Generalised peritonitis |
| Penetrating | Gunshot wound traversing the peritoneal cavity or retroperitoneum |
| Penetrating | Evisceration of bowel or omentum (most centres) |
| Penetrating | Impaled object still in place (removed in theatre) |
| Penetrating | Bleeding from the stomach, rectum or urinary tract after a penetrating wound |
| Imaging | Free intraperitoneal air, ruptured diaphragm, intraperitoneal bladder rupture, CT evidence of bowel or mesenteric injury needing repair |
| Course | Failure of non-operative management: falling haemoglobin with instability, developing peritonitis |

For the unstable patient with a positive FAST, the operating theatre, not the CT scanner, is the next destination.`,
        },
        {
          title: `Blunt abdominal trauma algorithm`,
          content: `A practical approach to the patient with blunt abdominal trauma:

1. Primary survey and resuscitation; FAST during circulation.
2. **Unstable with positive FAST (or DPL)**: immediate laparotomy, with damage control principles.
3. **Unstable with negative FAST**: look for other bleeding sources (chest, pelvis, long bones, external), consider tension or tamponade, repeat FAST; consider DPL. A pelvic fracture with a negative FAST is managed with a binder and pelvic haemorrhage control.
4. **Stable**: CT of the abdomen and pelvis with intravenous contrast if available. Solid organ injury without peritonitis can usually be managed non-operatively; CT signs of hollow viscus injury lead to laparotomy.
5. **Stable without CT access**: admit for serial clinical examination by the same senior clinician, serial haemoglobin, repeat FAST, and a low threshold for laparotomy if the patient deteriorates or develops peritonitis.

Serial examination is a skill, not a waiting game. Document the findings each time, at fixed intervals (for example every 4 hours for the first day), and escalate if anything changes.`,
        },
        {
          title: `Penetrating abdominal trauma`,
          content: `**Gunshot wounds** traversing the abdomen cause significant intra-abdominal injury in most cases, and mandatory laparotomy remains the safest default in most Nigerian hospitals. Selected haemodynamically stable patients with tangential wounds or isolated right upper quadrant (liver) trajectories may be managed non-operatively in centres with CT, experience and continuous senior observation.

**Stab wounds** are different. About a third of anterior abdominal stab wounds do not breach the peritoneum at all, and only about half of those that do injure an organ that needs repair. **Selective non-operative management** is well established for stable patients without peritonitis or evisceration:

- **Local wound exploration** under local anaesthetic determines whether the anterior fascia has been breached. If not, the patient can be discharged after wound care.
- If the fascia is breached, or exploration is impossible, the patient is admitted for **serial clinical examination** (with or without CT), and operated on if peritonitis, instability or a falling haemoglobin develops.
- **Laparoscopy** is valuable in stable patients to detect peritoneal penetration and diaphragmatic injury in thoracoabdominal wounds.

Stab wounds of the back and flank threaten retroperitoneal structures (kidney, colon, duodenum, great vessels) and are best evaluated with triple-contrast CT where available.`,
        },
        {
          title: `CT in abdominal trauma`,
          content: `Contrast-enhanced CT is the investigation of choice for the **haemodynamically stable** patient. It grades solid organ injuries, shows active contrast extravasation (a "blush"), pseudoaneurysms and retroperitoneal injuries, and evaluates the spine and pelvis at the same time. Signs suggesting hollow viscus or mesenteric injury include free air, free fluid without solid organ injury (especially in a man), bowel wall thickening, mesenteric stranding or haematoma, and extravasation of oral contrast. Free fluid without a solid organ injury should raise suspicion of bowel injury and may justify laparoscopy or laparotomy.

Where CT is not available or not affordable, careful serial examination, repeated FAST and the willingness to perform a timely laparotomy are the substitutes. A non-therapeutic laparotomy has a real but modest morbidity; a missed bowel perforation in a poorly monitored ward may be fatal.`,
        },
      ],
    },
    {
      title: `Solid Organ Injuries: Spleen and Liver`,
      content: `The spleen and liver are the organs most commonly injured in blunt abdominal trauma; most series place the spleen first, with the liver close behind or ahead in some series, and the liver is the commonest organ injured in penetrating trauma together with the small bowel. Management has moved over three decades from routine operation to **non-operative management (NOM)** for the haemodynamically stable patient, with angioembolisation as an adjunct. The essential condition for NOM is **haemodynamic stability**, not the injury grade.`,
      subsections: [
        {
          title: `AAST grading of splenic injury`,
          content: `The American Association for the Surgery of Trauma (AAST) Organ Injury Scale, updated in 2018, grades splenic injury on CT findings. A simplified version:

| Grade | Haematoma | Laceration | Vascular |
|---|---|---|---|
| I | Subcapsular, under 10% of surface area | Capsular tear under 1 cm deep | |
| II | Subcapsular, 10–50% of surface; intraparenchymal under 5 cm | 1–3 cm deep | |
| III | Subcapsular over 50%; ruptured subcapsular or intraparenchymal haematoma 5 cm or more | Over 3 cm deep | |
| IV | | Involving segmental or hilar vessels with over 25% devascularisation | Vascular injury or active bleeding confined within the splenic capsule |
| V | | Shattered spleen | Vascular injury with bleeding beyond the spleen into the peritoneum |

The older (1994) scale also placed lacerations involving trabecular vessels, and expanding haematomas, in grade III; the 2018 update added CT vascular findings (pseudoaneurysm, arteriovenous fistula, active bleeding) to grades IV and V. Grades III to V are often called high-grade. Higher grades, contrast blush and large haemoperitoneum predict failure of non-operative management, but grade alone does not decide operation.`,
        },
        {
          title: `Management of splenic injury`,
          content: `**Non-operative management** is the standard for the haemodynamically stable patient without peritonitis or other indication for laparotomy, regardless of grade, provided the hospital can monitor the patient closely, has blood available and can perform an urgent laparotomy at any hour. It involves admission to a high-dependency area, bed rest initially, serial clinical examination and haemoglobin, and repeat imaging if the patient deteriorates. **Angioembolisation** improves the success of NOM in patients with contrast blush, pseudoaneurysm or high-grade injuries where interventional radiology exists. Most failures occur in the first few days.

**Operation** is indicated for haemodynamic instability, failure of NOM, peritonitis or associated injuries requiring laparotomy. Options are:

- **Splenectomy**: the safe choice in the unstable patient, the patient with multiple injuries and when the spleen is shattered or the hilum is torn.
- **Splenorrhaphy** (suture, haemostatic agents, mesh wrapping) or **partial splenectomy**: in the stable patient with a limited injury where preservation is feasible. Do not spend a long time trying to save a spleen in a coagulopathic, cold patient.

At operation, the spleen is mobilised by dividing the lienorenal (splenorenal) ligament and the posterior peritoneum lateral to it, so that it can be delivered to the midline with the tail of the pancreas; the hilum is then controlled, with care to avoid the tail of the pancreas and the stomach (short gastric vessels).

After splenectomy, patients are at lifelong risk of **overwhelming post-splenectomy infection (OPSI)**, mainly from encapsulated organisms (Streptococcus pneumoniae, Haemophilus influenzae type b, Neisseria meningitidis). Give vaccines against these organisms (after trauma splenectomy, commonly at about two weeks after surgery or before discharge if follow-up is uncertain), annual influenza vaccine, education, and a standby antibiotic or prophylaxis according to local guidance. In our setting, **malaria** is also more severe after splenectomy and chemoprophylaxis and mosquito avoidance must be emphasised. Patients with sickle cell disease are usually already functionally asplenic.`,
        },
        {
          title: `Liver injury: grading and non-operative care`,
          content: `The AAST liver scale (2018 update) grades injuries from I (small subcapsular haematoma or laceration under 1 cm deep) through II (haematoma 10–50% of surface, laceration 1–3 cm deep and up to 10 cm long), III (subcapsular haematoma over 50% or ruptured, intraparenchymal haematoma over 10 cm, laceration over 3 cm deep, or a vascular injury or active bleeding contained within the liver), IV (parenchymal disruption of 25–75% of a hepatic lobe, or active bleeding beyond the liver into the peritoneum) to V (disruption of over 75% of a lobe, or juxtahepatic venous injury involving the retrohepatic vena cava or major hepatic veins).

Most blunt liver injuries, including many high-grade ones, are managed non-operatively in stable patients, with success rates generally reported above 80–90% in experienced centres. Complications of NOM include delayed bleeding, **bile leak and biloma** (managed by percutaneous drainage and endoscopic biliary stenting), **haemobilia** (upper GI bleeding, jaundice and right upper quadrant pain, from an arteriobiliary fistula, treated by angioembolisation), abscess and hepatic necrosis.`,
        },
        {
          title: `Operative management of liver injury`,
          content: `When laparotomy is needed for liver bleeding, the priorities are to stop bleeding and to avoid the lethal triad, not to perform elegant anatomical resections.

1. **Manual compression** of the liver between the hands, restoring its shape, while the anaesthetist catches up with volume.
2. **Perihepatic packing**: laparotomy pads placed above, below and lateral to the liver (not inside the laceration) to compress it against the diaphragm and posterior abdominal wall. This alone controls most venous bleeding.
3. **Pringle manoeuvre**: occlusion of the hepatoduodenal ligament (portal vein, hepatic artery, bile duct) with fingers or a soft clamp. If bleeding stops, the source is portal or arterial inflow; if it continues despite a Pringle, suspect hepatic vein or retrohepatic caval injury. Use intermittent occlusion and minimise total warm ischaemia time.
4. **Hepatotomy with direct ligation** of bleeding vessels (finger fracture technique), **non-anatomical debridement** of devitalised liver, and omental packing.
5. **Selective hepatic artery ligation** or postoperative angioembolisation for arterial bleeding.
6. For **retrohepatic caval or hepatic vein injuries**, packing is usually the wisest choice for a general surgeon; total vascular isolation or atriocaval shunting carry very high mortality and need a specialist team.

In the damage control setting, the patient is packed, the abdomen temporarily closed, and the packs removed after 24–72 hours once physiology is restored. Drain large raw areas for bile.`,
        },
        {
          title: `Requirements for safe non-operative management`,
          content: `NOM is not "doing nothing". It is safe only when these conditions are met:

- The patient is haemodynamically stable or responds promptly to modest fluids and remains stable.
- There is no peritonitis or other indication for laparotomy.
- The patient can be examined reliably (or, if not, can be imaged repeatedly).
- There is a high-dependency bed, a nurse who will record observations, and a doctor who will review them.
- Blood is available and a surgeon and theatre can perform a laparotomy within minutes, day or night.

Where these are lacking, as in some district hospitals at night, a lower threshold for laparotomy or early transfer is appropriate. The decision should be made and documented by a senior surgeon.`,
        },
      ],
    },
    {
      title: `Hollow Viscus, Pancreas, Duodenum and Diaphragm`,
      content: `These injuries are easily missed because early signs are subtle, FAST and DPL may be normal, and CT findings can be minor. Delayed diagnosis leads to peritonitis, sepsis and death, so a high index of suspicion based on mechanism is essential.`,
      subsections: [
        {
          title: `Small bowel and mesentery`,
          content: `The small bowel is the organ most often injured by penetrating abdominal trauma and is injured in blunt trauma by crushing against the spine, by bursting of a closed loop, or by shearing at points of fixation (the duodenojejunal flexure and ileocaecal junction). The **lap-belt complex** (seatbelt bruise, small bowel or mesenteric injury, and Chance fracture of the lumbar spine) is a classic association.

At laparotomy, examine the whole bowel systematically from the duodenojejunal flexure to the rectum, inspecting both sides of each loop and the mesentery. Bullet wounds usually come in pairs: an odd number of holes means one has been missed (or the bullet is still in the lumen). Small perforations are debrided and closed transversely in one or two layers to avoid narrowing the lumen. Multiple perforations close together, extensive devascularisation or mesenteric tears that compromise blood supply call for segmental resection and anastomosis. In the damage control setting, bowel ends are stapled or tied off and anastomosis is deferred.`,
        },
        {
          title: `Colon and rectum`,
          content: `The management of colonic injury has changed greatly. Old military teaching was that every colon wound needed a colostomy. Prospective studies since the 1990s have shown that **primary repair** is safe for most **non-destructive** colonic wounds (involving less than half the circumference without devascularisation), regardless of the side of the colon. For **destructive** wounds needing resection, **resection with primary anastomosis** is appropriate in most patients, and a **diversion (stoma)** is favoured when the patient has persistent shock, has received a large transfusion, has severe comorbidity, has significant peritoneal contamination with delayed presentation, or is undergoing damage control surgery.

In the Nigerian setting, where many patients present late with established faecal peritonitis, a stoma is still often the safer choice, and the decision must be individualised.

**Extraperitoneal rectal injuries** (from gunshot or impalement) were traditionally managed with the "four Ds": diversion, debridement, distal washout and drainage. Current practice is proximal diversion (a loop sigmoid colostomy), with repair of accessible wounds; routine distal washout and presacral drainage are no longer recommended. Intraperitoneal rectal injuries are managed like colonic injuries.`,
        },
        {
          title: `Duodenum and pancreas`,
          content: `These retroperitoneal organs are injured by direct blows to the epigastrium (handlebar, steering wheel, assault) or by penetrating wounds. Early signs are minimal; serum amylase may be normal early and is neither sensitive nor specific, though a rising level is suggestive. CT may show retroperitoneal air, fluid or contrast leak, fat stranding or pancreatic transection. MRCP or ERCP shows the pancreatic duct.

At laparotomy, suspect injury when there is bile staining, retroperitoneal haematoma or crepitus near the duodenum, or fat necrosis. Fully expose the duodenum with a **Kocher manoeuvre** and the pancreas by opening the lesser sac through the gastrocolic ligament.

- **Duodenum**: most wounds are repaired primarily, transversely, with drainage. Complex injuries may need pyloric exclusion with gastrojejunostomy (now used less often), duodenal resection, or, very rarely, pancreaticoduodenectomy in a stable patient after damage control. Intramural duodenal haematoma, especially in children, is usually managed non-operatively with nasogastric decompression and nutrition.
- **Pancreas**: the key question is whether the **main pancreatic duct** is injured. Contusions and lacerations without duct injury need only closed suction drainage. Distal duct injury (to the left of the superior mesenteric vessels) is treated by **distal pancreatectomy**, with or without splenectomy. Proximal (head) injuries are usually managed with wide drainage; resection is reserved for massive destruction in a stable patient. Complications include pancreatic fistula, pseudocyst, abscess and pancreatitis.`,
        },
        {
          title: `Diaphragmatic injury`,
          content: `**Blunt** diaphragmatic rupture is usually large, radial and on the **left** (the right is partly protected by the liver), allowing herniation of the stomach, colon, spleen or small bowel into the chest. The chest X-ray may show a raised hemidiaphragm, an abnormal gas shadow in the chest or a nasogastric tube curled above the diaphragm, but early films are often normal or misread as haemothorax or pneumothorax. Avoid inserting a chest drain blindly with a trocar in such a patient.

**Penetrating** injuries of the thoracoabdominal zone cause small diaphragmatic holes that are frequently missed on imaging and on examination. Missed defects enlarge over months or years, and the patient may present much later with strangulation of herniated stomach or colon. **Laparoscopy** (or thoracoscopy) is the most reliable way to detect them in stable patients with left thoracoabdominal stab wounds.

Acute injuries are repaired through the abdomen (allowing inspection of abdominal organs), with interrupted non-absorbable sutures; chronic herniation is often approached through the chest because of adhesions.`,
        },
        {
          title: `Renal and bladder injuries in brief`,
          content: `Haematuria after trauma requires evaluation of the urinary tract. Most blunt renal injuries are managed non-operatively; exploration is reserved for haemodynamic instability due to renal bleeding, expanding or pulsatile perirenal haematoma found at laparotomy, or renal pedicle avulsion. Before removing a kidney at laparotomy, confirm that the other kidney is present and functioning (an on-table one-shot intravenous urogram if CT has not been done).

**Intraperitoneal bladder rupture** (a full bladder struck in the lower abdomen; urine in the peritoneum) needs surgical repair. **Extraperitoneal rupture**, usually associated with pelvic fractures, is usually managed with urethral catheter drainage for about two weeks. Retrograde cystography (or CT cystography) with adequate bladder filling is the diagnostic test.`,
        },
      ],
    },
    {
      title: `Damage Control Surgery`,
      content: `**Damage control surgery (DCS)** is a staged approach for the critically injured patient whose physiology will not survive a long definitive operation. The term, borrowed from the navy (keeping a damaged ship afloat), was popularised for trauma laparotomy by Rotondo and colleagues in 1993, building on earlier work on planned re-operation after packing. The principle is to do the **minimum operation needed to stop bleeding and contamination**, then restore physiology in the ICU, then return for definitive repair. The surgeon trades anatomical completeness for physiological survival.`,
      subsections: [
        {
          title: `Indications for damage control`,
          content: `The decision to adopt damage control should be made **early**, ideally before or within the first minutes of the operation, not after hours of futile attempts at definitive repair. Indicators include:

| Category | Indicator |
|---|---|
| Physiology | Core temperature below about 35 °C |
| Physiology | pH below about 7.2 or base deficit worse than about −8 to −15 (thresholds vary between authors) |
| Physiology | Clinical or laboratory coagulopathy (non-surgical oozing, prolonged PT or APTT) |
| Physiology | Persistent hypotension or large transfusion requirement (for example over 10 units of red cells) |
| Anatomy | Major liver or retrohepatic venous injury, major pelvic haemorrhage, combined major vascular and visceral injury |
| Anatomy | Injuries in several body cavities needing competing priorities |
| Logistics | Expected operating time longer than the patient can tolerate; limited resources or a mass casualty |

The common mistake is to recognise the need for damage control too late, when the patient is already cold, acidotic and coagulopathic on the table.`,
        },
        {
          title: `Phases of damage control`,
          content: `| Phase | Setting | Aims |
|---|---|---|
| DC 0 (ground zero) | Prehospital and emergency room | Rapid transport, haemorrhage control, damage control resuscitation, early decision for theatre |
| DC I (abbreviated laparotomy) | Theatre, ideally under about 60–90 minutes | Stop bleeding (packing, ligation, shunts, splenectomy), control contamination (stapling, ligation, simple closure), temporary abdominal closure |
| DC II (resuscitation) | ICU | Rewarm, correct acidosis and coagulopathy, optimise ventilation and haemodynamics, tertiary survey |
| DC III (definitive repair) | Theatre, usually after 24–48 hours | Remove packs, re-explore, definitive repairs, restore bowel continuity or form stomas |
| DC IV (closure) | Theatre | Fascial closure, or planned ventral hernia with skin graft if closure is impossible |

Return to theatre is planned once physiology is restored, but **unplanned early return** is needed if bleeding continues despite correction of coagulopathy (rising drain output, falling haemoglobin, increasing transfusion needs) or abdominal compartment syndrome develops.`,
        },
        {
          title: `Operative technique of the trauma laparotomy`,
          content: `1. Prepare and drape from the chin to the knees and table to table, so that a thoracotomy, sternotomy or groin access can be added. Ensure blood is in the room and the warming devices are working before incision.
2. Make a long **midline incision** from xiphisternum to pubis.
3. Scoop out blood and clot and **pack all four quadrants** firmly with laparotomy pads, then pause to allow the anaesthetist to resuscitate.
4. Remove the packs one quadrant at a time, starting away from the most likely source of bleeding, and identify and control bleeding by direct pressure, clamping, ligation, packing or organ removal (spleen, damaged kidney if the other is normal).
5. **Control contamination**: close or staple off perforations; do not perform anastomoses or stomas in the unstable patient.
6. **Explore systematically** once bleeding is controlled: all solid organs, the whole bowel and mesentery, both sides of the diaphragm, the lesser sac, the retroperitoneum (Kocher manoeuvre and medial visceral rotation if indicated), the pelvis.
7. **Retroperitoneal haematomas**: zone 1 (central) haematomas are explored after blunt and penetrating trauma, because they may hide major vascular, pancreatic or duodenal injury. Zone 2 (lateral, perirenal) haematomas are explored after penetrating trauma but usually left alone after blunt trauma unless expanding or pulsatile. Zone 3 (pelvic) haematomas after blunt trauma are **not** opened, because this releases tamponade of pelvic venous bleeding; they are managed with pelvic binder, preperitoneal packing, external fixation or angioembolisation. After penetrating trauma, zone 3 haematomas are explored, ideally after proximal and distal control of the iliac vessels.
8. **Temporary abdominal closure** if damage control is chosen.`,
        },
        {
          title: `Temporary abdominal closure and the open abdomen`,
          content: `The fascia is **not** closed at the end of a damage control laparotomy because of bowel oedema, packs and the risk of abdominal compartment syndrome. Options for temporary closure include:

- **Vacuum pack technique**: a fenestrated plastic sheet over the bowel, moist gauze or towels, drains connected to suction and an adhesive drape over the top. This can be improvised cheaply from a sterile X-ray cassette cover or intravenous fluid bag, gauze, a nasogastric tube or drains and an adhesive dressing.
- Commercial **negative pressure wound therapy** systems designed for the open abdomen.
- **Bogotá bag**: a sterilised plastic intravenous fluid bag sutured to the skin or fascia, a cheap and widely used option in resource-limited settings.

Skin-only closure with towel clips is quick but risks compartment syndrome. The goal is early fascial closure, ideally within about a week, because a longer open abdomen increases the risk of **enteroatmospheric fistula**, loss of domain and frozen abdomen.`,
        },
        {
          title: `Abdominal compartment syndrome`,
          content: `**Intra-abdominal hypertension (IAH)** is a sustained intra-abdominal pressure (IAP) of 12 mmHg or more. The World Society of the Abdominal Compartment Syndrome (WSACS) grades IAH as grade I (12–15 mmHg), grade II (16–20 mmHg), grade III (21–25 mmHg) and grade IV (above 25 mmHg). **Abdominal compartment syndrome (ACS)** is a sustained IAP above 20 mmHg associated with new organ dysfunction or failure.

Causes after trauma include massive resuscitation, bowel oedema, retroperitoneal haematoma, packs and tight closure. Features are a tense distended abdomen, rising airway pressures and hypercapnia, oliguria despite adequate filling, hypotension from reduced venous return, and raised intracranial pressure.

IAP is measured through the bladder: with the patient supine, instil up to 25 mL of sterile saline into the empty bladder via the urinary catheter, zero the transducer at the midaxillary line at the level of the iliac crest and read at end-expiration. Treatment includes sedation, analgesia and neuromuscular blockade, nasogastric and rectal decompression, drainage of ascites, avoiding further fluid overload, and, for established ACS, prompt **decompressive laparotomy** with temporary closure. Where bladder pressure cannot be measured, the combination of a tense abdomen, oliguria and rising ventilatory pressures after a damage control operation should be treated as ACS.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `The principles of ATLS apply to every patient, but anatomy, physiology and the pattern of injury differ, and failure to recognise those differences leads to avoidable deaths.`,
      subsections: [
        {
          title: `Paediatric trauma`,
          content: `Injury is a leading cause of death in children beyond infancy. Children have a larger head relative to body size (more head injuries), a smaller, more anterior and funnel-shaped airway with a relatively large tongue, a compliant chest wall (serious lung and heart injury can occur without rib fractures), and less protected abdominal organs. Their high body surface area to mass ratio means they become hypothermic rapidly.

Key practical points:

- **Estimate weight** using a length-based tape (such as the Broselow tape) or a formula; the APLS formula weight (kg) = 2 × (age in years + 4) is widely taught for children aged about 1–10 years, though it tends to underestimate weight in modern populations; current APLS teaching uses age-banded formulas (for example 2 × age + 8 for children aged 1–5 years).
- **Airway**: the occiput flexes the neck in a supine infant; a pad under the shoulders keeps the airway neutral. Uncuffed or cuffed tubes are sized by age; avoid surgical cricothyroidotomy in young children.
- **Shock**: children maintain blood pressure until late, through tachycardia and vasoconstriction, then decompensate abruptly. **Hypotension in an injured child is a sign of decompensated shock** (often over 30–45% blood loss). Lower limit of normal systolic pressure for children aged 1–10 years is about 70 + (2 × age in years) mmHg.
- **Fluids**: warmed crystalloid 20 mL/kg as an initial bolus, then early blood at 10–20 mL/kg packed red cells, with plasma and platelets in massive haemorrhage. Intraosseous access is quick and reliable. Tranexamic acid is also given to bleeding children; a commonly used regimen (UK paediatric guidance) is 15 mg/kg IV (maximum 1 g) over 10 minutes, then 2 mg/kg/h for 8 hours, although the evidence is extrapolated from adult trials.
- **Non-operative management** of splenic and liver injuries is the norm in stable children, and splenic preservation is especially important because of OPSI and, in our setting, malaria.
- **Child maltreatment** must be considered when the history does not fit the injury, when there is delay in presentation, multiple injuries of different ages, burns of unusual pattern, or retinal haemorrhages and fractures in infants. Protect the child and involve the social welfare and child protection services.`,
        },
        {
          title: `Older adults`,
          content: `Older patients are injured by lower-energy mechanisms (falls from standing are common), and the same injury carries higher mortality. Reduced physiological reserve, comorbidity and medications distort the classical signs:

- **Beta-blockers** and calcium channel blockers blunt tachycardia; a "normal" pulse may hide shock.
- Chronic hypertension means a "normal" blood pressure of 120 mmHg may represent hypotension for that patient.
- **Anticoagulants and antiplatelet agents** increase bleeding, particularly intracranial; determine what the patient takes and reverse where appropriate (for example vitamin K and prothrombin complex concentrate or fresh frozen plasma for warfarin).
- **Rib fractures** carry substantial risk of pneumonia and death; aggressive analgesia and physiotherapy are essential.
- Brain atrophy allows a subdural haematoma to enlarge considerably before signs appear.
- Lower thresholds for trauma team activation, CT and ICU admission, and early discussion of goals of care with the patient and family, are appropriate.`,
        },
        {
          title: `Trauma in pregnancy`,
          content: `The leading cause of fetal death after trauma is **maternal death or maternal shock**, so the best fetal resuscitation is maternal resuscitation. Physiological changes alter the picture:

- Blood volume increases by about 40–50% and heart rate by 10–15 beats per minute; a pregnant woman may lose a considerable proportion of her blood volume before showing signs, while uteroplacental blood flow is already reduced.
- From about **20 weeks**, the gravid uterus compresses the inferior vena cava when the woman is supine, reducing venous return and cardiac output (aortocaval compression). Keep her immobilised but tilted about 15–30 degrees to the left (raise the right side of the board) or **manually displace the uterus to the left**.
- Increased oxygen consumption, a raised diaphragm and reduced functional residual capacity make hypoxia develop quickly; delayed gastric emptying increases aspiration risk. Chest drains may need to be placed one or two intercostal spaces higher.
- Normal pregnancy causes a mild fall in haematocrit, raised white cell count, raised fibrinogen and a mild compensated respiratory alkalosis (PaCO2 about 30 mmHg); a "normal" PaCO2 may indicate impending respiratory failure.

Specific injuries include **placental abruption** (abdominal pain, uterine tenderness and tetany, vaginal bleeding which may be absent, fetal distress, disseminated intravascular coagulation), uterine rupture, and fetomaternal haemorrhage. All pregnant women beyond about 20–24 weeks need **cardiotocographic monitoring** for at least about 4–6 hours after even minor trauma, because abruption may present late. Rhesus-negative women should receive **anti-D immunoglobulin**; a Kleihauer–Betke test quantifies fetomaternal haemorrhage where available. Necessary radiographs and CT must not be withheld; shield where feasible and prefer ultrasound when it answers the question.

In maternal cardiac arrest from about 20 weeks, if return of spontaneous circulation is not achieved within about four minutes of effective CPR, **resuscitative hysterotomy (perimortem caesarean delivery)** should be performed, aiming for delivery within about five minutes of arrest, primarily to improve maternal resuscitation and secondarily to save a viable fetus. Domestic violence must be considered in every injured pregnant woman.`,
        },
      ],
    },
    {
      title: `Resource-Limited Settings, Outcomes and a Worked Case`,
      content: `Most of the world's injured are treated in hospitals without CT scanners, interventional radiology, platelets on demand or an ICU bed. The principles of ATLS remain the same; the tools change. The WHO **Guidelines for Essential Trauma Care** (2004) define a set of essential services that should be available to every injured person, at each level of the health system, mostly at low cost: airway management, chest drainage, haemorrhage control, fluid resuscitation, fracture immobilisation, burns care and access to surgery.`,
      subsections: [
        {
          title: `Adapting ATLS when resources are thin`,
          content: `Practical adaptations that save lives:

- **Training**: short, low-cost courses such as the **Primary Trauma Care (PTC)** course and the WHO **Basic Emergency Care (BEC)** course were designed for doctors, nurses and paramedics in low-resource settings. ATLS courses are available in Nigeria but are relatively expensive; their principles should be taught to every house officer and nurse.
- **Equipment**: a working sucker, oxygen concentrator or cylinder, bag-valve-mask, chest drain set with underwater seal bottles, intraosseous needles, tourniquets, pelvic binders (a bedsheet works), warmed fluids (a bowl of warm water can warm fluid bags) and blankets cost little but are often missing. Check them daily.
- **Ultrasound** is the most valuable imaging investment; every surgical registrar should be competent in eFAST.
- **Blood**: walking blood banks of pre-screened donors, fresh whole blood, family donors on standby and good communication with the laboratory replace component therapy where components are unavailable.
- **Tranexamic acid** for every bleeding trauma patient within three hours of injury.
- **Clinical surveillance**: serial examination by the same senior surgeon, frequent observations and clear escalation criteria replace repeated CT.
- **Laparotomy threshold**: when you cannot safely do non-operative management, operate. A negative laparotomy is better than a death from missed haemorrhage.
- **Damage control** with improvised vacuum dressings and Bogotá bags is feasible without expensive kit.`,
        },
        {
          title: `Systems, audit and prevention`,
          content: `Individual skill is necessary but not sufficient; outcomes improve when hospitals organise trauma care as a **system**:

- A designated resuscitation area that is always stocked.
- A trauma team activation policy and a named senior surgeon on call.
- An emergency treatment policy so that payment never delays life-saving care.
- A trauma registry recording mechanism, injuries, vital signs, interventions and outcome, using a simple score such as the Kampala Trauma Score.
- Regular **morbidity and mortality meetings** that look at preventable deaths and missed injuries without blame.
- Links to prehospital services, referral hospitals and the police and Federal Road Safety Corps.

Surgeons also have a responsibility to advocate for **prevention**: motorcycle helmet use, seatbelts, speed limits, enforcement of drink-driving laws, safer roads and vehicles, and community violence prevention. A single successful helmet campaign may save more lives than any operation described in this lecture.`,
        },
        {
          title: `Complications and outcome after major trauma`,
          content: `Survivors of major trauma face a long list of potential complications:

| System | Complication | Prevention or treatment |
|---|---|---|
| Respiratory | Pneumonia, ARDS, fat embolism | Analgesia, physiotherapy, lung-protective ventilation, early fracture fixation |
| Thromboembolic | DVT and pulmonary embolism | Mechanical prophylaxis, low-molecular-weight heparin once bleeding risk allows, early mobilisation |
| Infective | Wound infection, intra-abdominal abscess, sepsis, tetanus | Debridement, appropriate antibiotics, drainage, tetanus prophylaxis |
| Renal | Acute kidney injury, rhabdomyolysis | Adequate resuscitation, monitor creatine kinase and urine output |
| Gastrointestinal | Stress ulceration, anastomotic leak, fistula, missed bowel injury | Early feeding, ulcer prophylaxis in high-risk patients, tertiary survey |
| Musculoskeletal | Compartment syndrome, malunion, contractures | Early recognition, fasciotomy, physiotherapy |
| Psychological | Post-traumatic stress disorder, depression | Screening, counselling, social support |

Prognosis depends on the severity of injury (especially traumatic brain injury and the ISS), physiological derangement on arrival, age and comorbidity, and above all on the time to definitive haemorrhage control. Long-term disability, loss of income and catastrophic health expenditure are common after major trauma in Nigeria, and rehabilitation, social work and early return to work should be part of the plan from admission.`,
        },
        {
          title: `Putting it together: a worked case`,
          content: `Return to the motorcyclist from the opening scene. He is 28 years old, was thrown from his motorcycle after hitting a pothole, and arrives two hours later on the back of a pickup. He is restless and pale, with a heart rate of 132, blood pressure of 88/64 mmHg, respiratory rate of 28 and oxygen saturation of 91% on air. He has a deformed right thigh and bruising over the left flank and lower ribs.

The team leader allocates roles and the primary survey proceeds simultaneously.

- **A**: he answers questions in a whole sentence. The airway is patent. High-flow oxygen is given, and the cervical spine is protected because of the mechanism.
- **B**: breath sounds are reduced at the left base, which is dull to percussion; the trachea is central. eFAST shows a moderate left haemothorax and no pneumothorax. A 28 Fr chest drain releases 600 mL of blood, and then drains slowly.
- **C**: two large-bore cannulas are inserted, bloods are sent, and the major haemorrhage call is made. FAST shows free fluid in the left upper quadrant and pelvis. Tranexamic acid 1 g IV is given over 10 minutes. The femur is aligned and splinted. A pelvic X-ray shows no fracture. After 1 L of warmed crystalloid and two units of group-specific whole blood, his heart rate falls to 118 and then climbs again: he is a **transient responder**.
- **D**: GCS 15, pupils equal, glucose normal.
- **E**: no other injuries on log roll; he is covered with warm blankets.

His ABC score is 3 (systolic pressure of 90 mmHg or less, heart rate of 120 or more, positive FAST), predicting massive transfusion. He is not stable enough for CT. He goes to theatre for laparotomy, where a shattered spleen is removed and a small liver laceration is packed. His temperature is 35.2 °C and pH 7.18 after the splenectomy, so the abdomen is closed temporarily with a vacuum pack. He is resuscitated in the ICU, returns for removal of packs and fascial closure after 48 hours, and later receives pneumococcal, Haemophilus and meningococcal vaccines, malaria prophylaxis advice, and fixation of the femur. The tertiary survey finds an undisplaced fracture of the left fifth metacarpal that had been missed.

This case shows the sequence the examiner wants to hear: recognise shock, look for the five sites of blood loss, stop what you can stop at the bedside, use FAST to locate the bleeding, give TXA and blood, recognise the transient responder, go to theatre rather than the CT scanner, and choose damage control when physiology demands it.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Trauma kills in a predictable order; the ATLS primary survey (ABCDE, with catastrophic external haemorrhage controlled first) treats the greatest threat to life first and reassesses after every intervention.`,
    `Shock in a trauma patient is haemorrhagic until proven otherwise; look for blood "on the floor and four more" (chest, abdomen and retroperitoneum, pelvis, long bones), and remember obstructive and neurogenic causes.`,
    `Systolic pressure usually falls only in Class III haemorrhage (31–40% blood loss); tachycardia, narrowed pulse pressure and a rising lactate or base deficit come earlier.`,
    `Tension pneumothorax is a clinical diagnosis treated by immediate decompression (fourth or fifth intercostal space anterior to the midaxillary line in adults, per ATLS 10th edition), then a chest drain; never wait for an X-ray.`,
    `Massive haemothorax (over 1500 mL on insertion, or about 200 mL/h for 2–4 hours) and persistent transfusion need are indications for thoracotomy.`,
    `Damage control resuscitation combines early haemorrhage control, permissive hypotension (not in head injury), minimal crystalloid, balanced blood products or whole blood, tranexamic acid and prevention of hypothermia, acidosis and hypocalcaemia.`,
    `Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours reduces bleeding deaths when started within three hours of injury (CRASH-2), with the greatest benefit in the first hour.`,
    `FAST detects free fluid, not its source; an unstable patient with a positive FAST goes to theatre, and a negative FAST does not exclude injury.`,
    `Haemodynamic stability, not CT grade, determines whether splenic or liver injury can be managed non-operatively, and NOM is safe only where close monitoring, blood and an immediate theatre are available.`,
    `Anterior abdominal stab wounds can often be managed selectively with local wound exploration and serial examination, whereas abdominal gunshot wounds usually need laparotomy.`,
    `Damage control surgery (stop bleeding, control contamination, temporary closure, ICU resuscitation, planned return) should be chosen early, before the lethal triad is established.`,
    `In pregnancy, resuscitating the mother is resuscitating the fetus; displace the uterus to the left from about 20 weeks, monitor the fetus, give anti-D when Rh-negative, and consider resuscitative hysterotomy after four minutes of arrest.`,
  ],

  examTips: [
    `When asked "how would you manage this injured patient?", always start with "I would manage according to ATLS principles: a primary survey with simultaneous resuscitation", then go through ABCDE, saying what you look for and what you do at each step, before discussing the specific injury.`,
    `Be able to draw the haemorrhagic shock classification table from memory and explain why young patients maintain blood pressure until Class III, and which patients do not mount a tachycardia.`,
    `Know the five immediately life-threatening chest injuries of the primary survey and the specific treatment of each; examiners often present tension pneumothorax and cardiac tamponade side by side and expect you to distinguish them by breath sounds, percussion and tracheal position.`,
    `In abdominal trauma questions, state the patient's haemodynamic status first: it determines everything that follows (theatre versus CT versus observation).`,
    `For WACS and NPMCN Part II, be ready to justify a damage control laparotomy with physiological triggers (temperature, pH or base deficit, coagulopathy, transfusion volume) and to describe the phases and temporary abdominal closure options available in a Nigerian hospital.`,
    `Quote landmark evidence accurately but sparingly: CRASH-2 for tranexamic acid, PROPPR for balanced transfusion, and Rotondo's 1993 paper for damage control. Do not invent numbers you are not sure of.`,
    `In the clinical examination of a trauma patient, describe the log roll, the tertiary survey and tetanus prophylaxis; omitting them is a common reason for losing marks.`,
  ],

  clinicalPearls: [
    `A patient who answers "What is your name and what happened?" clearly has, for now, a patent airway, adequate breathing and adequate cerebral perfusion; the silent patient is usually the sicker one.`,
    `Flat neck veins do not exclude tension pneumothorax or tamponade in a patient who is also hypovolaemic; the neck veins fill only after volume is given.`,
    `Apply a pelvic binder over the greater trochanters, not the iliac crests; a binder placed too high does not close the pelvic ring and may worsen the displacement.`,
    `If a Pringle manoeuvre does not reduce liver bleeding, suspect a hepatic vein or retrohepatic caval injury, and pack rather than explore unless a specialist team is present.`,
    `Bullet holes in the bowel usually come in pairs; an odd number means a hole has been missed or the bullet is still inside the lumen.`,
    `Free fluid on CT without a solid organ injury, especially in a man after a lap-belt mechanism, should be treated as a hollow viscus or mesenteric injury until proven otherwise.`,
    `After a damage control laparotomy, a tense abdomen with rising airway pressures and falling urine output is abdominal compartment syndrome until proven otherwise; decompress early.`,
    `An injured child who becomes hypotensive has lost a large proportion of blood volume and is close to arrest; tachycardia and poor capillary refill are the signs to act on.`,
    `In a splenectomised patient in Nigeria, counsel about malaria as well as encapsulated bacteria; the risk of severe malaria rises after splenectomy.`,
  ],

  commonMistakes: [
    `Treating the most dramatic injury (a deformed limb, a screaming patient) before the airway, breathing and haemorrhage of a quieter but sicker patient.`,
    `Waiting for a chest X-ray to confirm a suspected tension pneumothorax, or inserting a chest drain blindly with a trocar in a patient who may have a ruptured diaphragm.`,
    `Pouring large volumes of crystalloid into a bleeding patient to "normalise" the blood pressure, producing dilutional coagulopathy, hypothermia and more bleeding instead of getting the patient to theatre.`,
    `Sending a haemodynamically unstable patient to the CT scanner instead of the operating theatre.`,
    `Accepting a negative FAST as proof that there is no abdominal injury, and failing to repeat it or to examine the patient again.`,
    `Attempting non-operative management of solid organ injury without the conditions that make it safe: close monitoring, available blood and an immediately available theatre and surgeon.`,
    `Deciding on damage control too late, after hours of definitive repair in a patient who is already cold, acidotic and coagulopathic.`,
    `Applying permissive hypotension to a patient with a severe traumatic brain injury, in whom hypotension markedly increases mortality.`,
    `Omitting the tertiary survey, tetanus prophylaxis and post-splenectomy vaccination.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Section on trauma.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on management of acute trauma.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Rotondo MF, Schwab CW, McGonigal MD, et al. "Damage control": an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3).`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.`,
    `Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.`,
    `Mock C, Lormand JD, Goosen J, Joshipura M, Peden M. Guidelines for Essential Trauma Care. Geneva: World Health Organization; 2004.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `World Health Organization. Global Status Report on Road Safety 2023. Geneva: World Health Organization; 2023.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `Nunez TC, Voskresensky IV, Dossett LA, et al. Early prediction of massive transfusion in trauma: simple as ABC (assessment of blood consumption)? J Trauma. 2009;66(2):346–352.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 25-year-old man is brought in after a motorcycle crash. He is agitated and making gurgling noises, with blood in the mouth and an unstable mandible. His heart rate is 124 and his left thigh is deformed and swollen. What is the first action?`,
      options: [
        `Apply a traction splint to the left thigh`,
        `Insert two large-bore intravenous cannulas and give 1 L of warmed crystalloid`,
        `Suction the oropharynx and perform a jaw thrust with manual in-line cervical stabilisation`,
        `Obtain a lateral cervical spine radiograph`,
        `Perform a focused assessment with sonography for trauma`,
      ],
      correctAnswer: 2,
      explanation: `Gurgling indicates fluid in the upper airway, and airway obstruction kills fastest, so suction and a jaw thrust with cervical spine protection come first. Cannulation and fluids are part of circulation and, in a team, proceed at the same time, but never ahead of a threatened airway. The femur is a source of blood loss but is splinted during circulation. A cervical spine film and FAST are adjuncts that must not delay airway management.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man with a stab wound to the right chest is in respiratory distress. Blood pressure is 80/50 mmHg, neck veins are distended, the trachea is deviated to the left and the right chest is hyperresonant with absent breath sounds. What is the most appropriate immediate step?`,
      options: [
        `Needle or finger decompression of the right chest, followed by a chest drain`,
        `Urgent portable chest radiograph to confirm the diagnosis`,
        `Pericardiocentesis through the subxiphoid approach`,
        `Rapid infusion of 2 L of crystalloid`,
        `Rapid sequence intubation and positive pressure ventilation`,
      ],
      correctAnswer: 0,
      explanation: `This is tension pneumothorax: hypotension, distended neck veins, tracheal deviation away from the affected side, hyperresonance and absent breath sounds. It is a clinical diagnosis requiring immediate decompression and then a chest drain. Waiting for a radiograph wastes minutes. Pericardiocentesis treats tamponade, which does not cause tracheal deviation or hyperresonance. Fluids do not relieve obstructive shock, and positive pressure ventilation before decompression enlarges the tension and may precipitate cardiac arrest.`,
    },
    {
      id: 'q3',
      question: `A 22-year-old man has a stab wound just left of the sternum at the fourth intercostal space. He is anxious, with blood pressure 82/60 mmHg, heart rate 128, distended neck veins and equal breath sounds bilaterally. The trachea is central. Which investigation will most rapidly confirm the likely diagnosis?`,
      options: [
        `Chest radiograph`,
        `Twelve-lead electrocardiogram`,
        `Serum troponin`,
        `CT angiography of the chest`,
        `Subxiphoid view on bedside ultrasound (FAST)`,
      ],
      correctAnswer: 4,
      explanation: `A wound in the cardiac box with hypotension, distended neck veins and equal breath sounds suggests cardiac tamponade. A subxiphoid FAST view shows pericardial fluid within seconds at the bedside. The chest radiograph is often normal in acute tamponade because the pericardium cannot distend quickly. ECG changes such as low voltage or electrical alternans are inconsistent. Troponin is not diagnostic and is slow, and an unstable patient should not be sent to CT.`,
    },
    {
      id: 'q4',
      question: `A 70 kg man injured in a road crash has a heart rate of 125, blood pressure 92/70 mmHg (previously normal), respiratory rate 28, capillary refill of 4 seconds, urine output 10 mL in the first hour after catheterisation, and he is anxious and confused. Which ATLS class of haemorrhagic shock best fits?`,
      options: [
        `Class I`,
        `Class III`,
        `Class II`,
        `Class IV`,
        `Compensated shock with less than 10% blood loss`,
      ],
      correctAnswer: 1,
      explanation: `Tachycardia, a fall in systolic pressure, raised respiratory rate, reduced urine output and confusion indicate Class III haemorrhage, about 31–40% of blood volume (1500–2000 mL in a 70 kg adult). Class III is the first class in which systolic pressure usually falls. Class II produces tachycardia and narrowed pulse pressure with a normal systolic pressure. Class IV produces marked hypotension, negligible urine output and depressed consciousness. Class I has near-normal vital signs.`,
    },
    {
      id: 'q5',
      question: `A 26-year-old woman is in shock after a road crash. FAST shows free fluid in Morison's pouch. After 1 L of warmed crystalloid her heart rate falls from 130 to 105, then rises back to 128 within 15 minutes. Two units of blood are running. What is the most appropriate next step?`,
      options: [
        `CT of the abdomen and pelvis with intravenous contrast`,
        `A further 2 L of crystalloid to restore a normal blood pressure`,
        `Admit to the ward for serial clinical examination`,
        `Immediate laparotomy`,
        `Diagnostic peritoneal lavage to confirm intra-abdominal bleeding`,
      ],
      correctAnswer: 3,
      explanation: `She is a transient responder with free intraperitoneal fluid: she is still bleeding and needs surgical control of haemorrhage now. An unstable patient should not go to the CT scanner, where she may arrest away from help. More crystalloid worsens dilution, hypothermia and coagulopathy without stopping bleeding. Ward observation is only for stable patients. DPL adds nothing once FAST has shown blood in an unstable patient and only delays theatre.`,
    },
    {
      id: 'q6',
      question: `A 34-year-old man with a gunshot wound to the abdomen arrives 90 minutes after injury, hypotensive and tachycardic. Which dose and timing of tranexamic acid is supported by the CRASH-2 trial?`,
      options: [
        `1 g IV over 10 minutes, then 1 g IV infused over 8 hours, started within 3 hours of injury`,
        `2 g IV bolus only, effective whenever it is given`,
        `1 g orally every 8 hours for 5 days`,
        `10 mg/kg IV only after laboratory confirmation of hyperfibrinolysis`,
        `1 g IV over 10 minutes, reserved for patients presenting more than 3 hours after injury`,
      ],
      correctAnswer: 0,
      explanation: `CRASH-2 used 1 g intravenously over 10 minutes followed by 1 g over 8 hours, and showed reduced all-cause mortality and deaths from bleeding when treatment started within 3 hours. The benefit was greatest in the first hour, and late treatment after 3 hours appeared harmful, so the last option is wrong. Oral dosing and waiting for laboratory confirmation of fibrinolysis delay a time-critical drug. A single 2 g bolus regardless of timing ignores the time dependence.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man has a severe head injury (GCS 7) and a fractured femur after a crash. His blood pressure is 85/50 mmHg. A colleague suggests permissive hypotension with a target systolic pressure of 80 mmHg. What is the best response?`,
      options: [
        `Agree, because permissive hypotension reduces bleeding in all trauma patients`,
        `Agree, but give only crystalloid to avoid transfusion reactions`,
        `Disagree, because hypotension worsens secondary brain injury, so a higher pressure target is needed`,
        `Disagree, and give vasopressors alone without fluids or blood`,
        `Delay resuscitation until a CT of the head has been performed`,
      ],
      correctAnswer: 2,
      explanation: `Permissive hypotension is contraindicated in significant traumatic brain injury, because hypotension reduces cerebral perfusion and markedly increases mortality. Higher pressure targets (for example a mean arterial pressure of at least 80 mmHg in the European guideline) are recommended. Permissive hypotension is not universal, so the first option is wrong. Crystalloid alone causes dilution and coagulopathy. Vasopressors without volume in a bleeding patient worsen perfusion, and resuscitation never waits for CT.`,
    },
    {
      id: 'q8',
      question: `A haemodynamically stable 19-year-old was hit in the left flank in a crash. CT shows a splenic laceration 4 cm deep, with no active contrast extravasation and a moderate haemoperitoneum. He has no peritonitis. The hospital has a high-dependency unit, blood bank and 24-hour theatre. What is the best management?`,
      options: [
        `Immediate splenectomy because of the grade of injury`,
        `Immediate splenorrhaphy to preserve splenic tissue`,
        `Discharge home with oral analgesia and review in one week`,
        `Diagnostic laparoscopy to inspect the spleen`,
        `Non-operative management with close monitoring, serial examination and haemoglobin`,
      ],
      correctAnswer: 4,
      explanation: `A laceration deeper than 3 cm without vascular injury on CT is AAST grade III. Because he is haemodynamically stable without peritonitis, and the hospital can monitor him and operate at any hour, non-operative management is appropriate; stability rather than grade determines management. Operating on a stable patient for grade alone removes a spleen needlessly. Discharge is unsafe because failure of non-operative management usually occurs in the first days. Laparoscopy adds risk without benefit.`,
    },
    {
      id: 'q9',
      question: `At a trauma laparotomy for a liver injury, packing and manual compression fail to control bleeding. A Pringle manoeuvre is applied but dark venous bleeding continues from behind the liver. What is the most likely source?`,
      options: [
        `Hepatic artery proper`,
        `Portal vein at the porta hepatis`,
        `Common bile duct`,
        `Retrohepatic inferior vena cava or a major hepatic vein`,
        `Gastroduodenal artery`,
      ],
      correctAnswer: 3,
      explanation: `The Pringle manoeuvre occludes the hepatoduodenal ligament, controlling inflow through the hepatic artery and portal vein. Persistent bleeding despite a Pringle therefore points to outflow: the hepatic veins or retrohepatic vena cava. These injuries carry high mortality, and packing is usually wiser than exploration unless a specialist team is available. Hepatic artery and portal vein bleeding would slow with the Pringle. The bile duct does not bleed significantly, and the gastroduodenal artery is outside the liver.`,
    },
    {
      id: 'q10',
      question: `A 23-year-old man has a single stab wound to the left upper quadrant of the anterior abdomen. He is stable, with no peritonitis, evisceration or haematuria. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy`,
        `Local wound exploration to determine whether the anterior fascia has been breached`,
        `Discharge home after suturing the skin`,
        `Diagnostic peritoneal lavage in all cases`,
        `Mesenteric angiography`,
      ],
      correctAnswer: 1,
      explanation: `Many anterior abdominal stab wounds do not breach the peritoneum, so stable patients without peritonitis or evisceration are managed selectively. Local wound exploration shows whether the anterior fascia is breached; if it is not, the patient can be discharged, and if it is, the patient is observed with serial examination, imaging or laparoscopy. Mandatory laparotomy produces many non-therapeutic operations. Discharge without assessing depth risks a missed injury. DPL and angiography are not first-line here.`,
    },
    {
      id: 'q11',
      question: `A 28-year-old man was the restrained front-seat passenger, wearing only a lap belt, in a high-speed head-on collision. He is stable, with a bruise across the lower abdomen and low back pain. CT shows free fluid between bowel loops but no solid organ injury. What is the most likely diagnosis?`,
      options: [
        `Splenic laceration missed by CT`,
        `Small bowel or mesenteric injury`,
        `Isolated renal contusion`,
        `Ruptured abdominal aortic aneurysm`,
        `Retroperitoneal haematoma from a pelvic fracture`,
      ],
      correctAnswer: 1,
      explanation: `A lap-belt mechanism with a seatbelt sign and back pain suggests the lap-belt complex: small bowel or mesenteric injury with a Chance fracture of the lumbar spine. Free fluid without solid organ injury, especially in a man, should be treated as a hollow viscus or mesenteric injury until proven otherwise. A splenic laceration would usually be seen on contrast CT. Renal contusion produces perirenal rather than interloop fluid. An aneurysm is unlikely at 28, and pelvic haematoma lies outside the peritoneum.`,
    },
    {
      id: 'q12',
      question: `A 35-year-old man is 90 minutes into a laparotomy for multiple gunshot wounds. He has received 12 units of blood, his core temperature is 34.2 °C, pH 7.09, and there is diffuse oozing from all raw surfaces. The liver is bleeding and there are four small bowel perforations and a colon wound. What is the best course?`,
      options: [
        `Complete definitive repair of all injuries with primary anastomoses before closing`,
        `Right hemicolectomy and end ileostomy, then primary fascial closure`,
        `Perform a formal right hepatectomy to control the liver bleeding`,
        `Pack the liver, staple or tie off the bowel injuries, apply temporary abdominal closure and transfer to ICU`,
        `Close the fascia tightly to tamponade bleeding and return to theatre only if he deteriorates`,
      ],
      correctAnswer: 3,
      explanation: `He has the lethal triad (hypothermia, acidosis, coagulopathy) and a large transfusion, so damage control is required: control bleeding by packing, control contamination quickly by stapling or tying off bowel, close the abdomen temporarily and resuscitate in ICU before definitive repair. Definitive anastomoses, a hemicolectomy and especially a formal hepatectomy prolong surgery in a patient who cannot tolerate it. Tight fascial closure risks abdominal compartment syndrome and does not stop coagulopathic bleeding.`,
    },
    {
      id: 'q13',
      question: `Twelve hours after a damage control laparotomy with a vacuum pack closure, a ventilated patient's abdomen is tense, peak airway pressures have risen, urine output is 10 mL/h despite adequate filling, and bladder pressure is 28 mmHg. What is the most appropriate management?`,
      options: [
        `Urgent decompressive re-laparotomy with temporary abdominal closure`,
        `Give furosemide and continue observation`,
        `Increase positive end-expiratory pressure and continue fluid boluses`,
        `Insert a nasogastric tube and reassess in 24 hours`,
        `Obtain CT of the abdomen before any intervention`,
      ],
      correctAnswer: 0,
      explanation: `A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (respiratory and renal) is abdominal compartment syndrome. Established ACS needs prompt decompression, usually by re-opening the abdomen and replacing the temporary closure. Diuretics do not address raised abdominal pressure, and further fluid worsens bowel oedema. Gastric decompression is a useful adjunct but inadequate alone at this pressure. Transferring an unstable ventilated patient to CT delays treatment without changing the decision.`,
    },
    {
      id: 'q14',
      question: `A 30-year-old woman at 32 weeks of gestation is brought in after a crash. She is immobilised supine on a spinal board, with blood pressure 86/54 mmHg and heart rate 118. What is the most appropriate immediate intervention to improve her circulation?`,
      options: [
        `Start a vasopressor infusion`,
        `Perform an emergency caesarean section`,
        `Give intravenous oxytocin`,
        `Order a CT of the abdomen to look for placental abruption`,
        `Displace the uterus manually to the left or tilt the board 15–30 degrees to the left`,
      ],
      correctAnswer: 4,
      explanation: `From about 20 weeks, the gravid uterus compresses the inferior vena cava in the supine position, reducing venous return and cardiac output. Manual left uterine displacement or tilting the board while maintaining spinal precautions is the quickest correction, alongside haemorrhage control and resuscitation. Vasopressors reduce uteroplacental perfusion and do not treat hypovolaemia. Caesarean section is not indicated in a mother with a pulse at this stage. Oxytocin is irrelevant, and CT should not precede basic resuscitation.`,
    },
    {
      id: 'q15',
      question: `A 4-year-old girl weighing about 16 kg is hit by a car. She is pale and drowsy, with heart rate 170, capillary refill 5 seconds and systolic pressure 62 mmHg. Two attempts at peripheral cannulation have failed. What is the most appropriate next step?`,
      options: [
        `Continue attempts at peripheral cannulation for another 10 minutes`,
        `Insert a subclavian central venous catheter`,
        `Insert an intraosseous needle in the proximal tibia and give a 20 mL/kg warmed bolus`,
        `Give oral rehydration solution`,
        `Transfer to CT before establishing access`,
      ],
      correctAnswer: 2,
      explanation: `Hypotension in an injured child means decompensated shock with major blood loss. When peripheral access fails quickly, intraosseous access in the proximal tibia is fast and reliable, and allows a warmed 20 mL/kg bolus, followed by early blood at 10–20 mL/kg. Prolonged peripheral attempts waste time. Subclavian lines in a shocked child are difficult and hazardous. Oral fluids are inappropriate in a drowsy, shocked child, and the unstable child should not go to CT.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old man has a stable stab wound to the left lower chest at the seventh intercostal space in the anterior axillary line. The chest X-ray is normal, FAST is negative and he has no abdominal tenderness. What is the most important injury that could still be missed?`,
      options: [
        `Tension pneumothorax`,
        `Cardiac tamponade`,
        `Aortic transection`,
        `Splenic rupture with large haemoperitoneum`,
        `Left diaphragmatic laceration`,
      ],
      correctAnswer: 4,
      explanation: `Wounds in the left thoracoabdominal zone commonly cause small diaphragmatic lacerations that are missed by chest X-ray, FAST and often CT. Untreated, they enlarge and may present later with strangulated stomach or colon. Laparoscopy is the most reliable diagnostic test. Tension pneumothorax and tamponade would produce physiological compromise and abnormal imaging. Aortic transection is a blunt deceleration injury. A large haemoperitoneum from splenic rupture would usually show on FAST.`,
    },
    {
      id: 'q17',
      question: `A 24-year-old man undergoes splenectomy for a shattered spleen after a crash. Which post-discharge advice is most important for preventing a life-threatening complication specific to his operation?`,
      options: [
        `Vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus, with advice on malaria prevention and early treatment of fever`,
        `Lifelong anticoagulation with warfarin`,
        `Lifelong oral iron supplementation`,
        `Avoid all physical activity for one year`,
        `Monthly full blood count for life`,
      ],
      correctAnswer: 0,
      explanation: `Overwhelming post-splenectomy infection from encapsulated organisms is the major lifelong risk, so vaccination against pneumococcus, Haemophilus and meningococcus, education and prompt treatment of fever are essential. In malaria-endemic Nigeria, severe malaria is also more likely after splenectomy. Thrombocytosis after splenectomy is usually transient and does not routinely require lifelong warfarin. Iron supplementation and monthly blood counts are not needed, and a year of inactivity is unnecessary.`,
    },
    {
      id: 'q18',
      question: `A trauma patient has a pelvic radiograph showing an open-book pelvic fracture. He is hypotensive despite 2 units of blood; FAST is negative. The hospital has no interventional radiology. Apart from continued resuscitation, what is the most appropriate immediate step?`,
      options: [
        `Exploratory laparotomy to open the pelvic haematoma`,
        `Repeated pelvic springing to assess stability`,
        `Apply a pelvic binder centred over the greater trochanters, then consider preperitoneal packing or external fixation`,
        `CT angiography of the pelvis`,
        `Apply a pelvic binder at the level of the iliac crests`,
      ],
      correctAnswer: 2,
      explanation: `An open-book fracture increases pelvic volume and bleeding, mostly venous. A binder over the greater trochanters closes the ring and tamponades bleeding; without angioembolisation, preperitoneal packing and external fixation are the next options. Opening a pelvic haematoma at laparotomy releases tamponade. Repeated springing dislodges clots. An unstable patient should not go to CT, and a binder over the iliac crests is too high to close the ring.`,
    },
    {
      id: 'q19',
      question: `A 32-year-old man has a left haemothorax after a gunshot wound. A chest drain immediately drains 1700 mL of blood. He remains tachycardic with borderline blood pressure despite blood transfusion. What is the definitive management?`,
      options: [
        `Insert a second chest drain and observe`,
        `Thoracotomy`,
        `Clamp the chest drain to tamponade the bleeding`,
        `CT of the chest to localise the bleeding vessel`,
        `Bronchoscopy`,
      ],
      correctAnswer: 1,
      explanation: `Immediate drainage of more than 1500 mL, or about 200 mL per hour for 2–4 hours, with ongoing haemodynamic compromise indicates massive haemothorax needing thoracotomy to control the bleeding vessel. A second drain does not stop haemorrhage. Clamping the drain to tamponade the bleeding is not recommended, because it may cause a tension haemothorax and only hides the problem. CT delays surgery in an unstable patient, and bronchoscopy addresses airway injury rather than haemorrhage.`,
    },
    {
      id: 'q20',
      question: `A 68-year-old woman on a beta-blocker for hypertension falls down a flight of stairs. Her heart rate is 76 and blood pressure 108/70 mmHg (usually around 160/95 mmHg). She has tenderness over the left lower ribs. How should these vital signs be interpreted?`,
      options: [
        `She is not in shock because her heart rate is normal`,
        `Her blood pressure is reassuring and needs no further evaluation`,
        `Her normal heart rate excludes splenic injury`,
        `She may be in significant shock masked by beta-blockade and chronic hypertension, and needs full evaluation`,
        `Her vital signs indicate neurogenic shock`,
      ],
      correctAnswer: 3,
      explanation: `Older patients on beta-blockers may not mount a tachycardia, and for a woman whose usual pressure is 160/95 mmHg, 108/70 mmHg may represent relative hypotension. Left lower rib tenderness raises the possibility of splenic injury, so she needs full evaluation with FAST, imaging and blood tests, and a low threshold for escalation. A normal pulse neither excludes shock nor splenic injury. Neurogenic shock follows spinal cord injury and produces warm peripheries with bradycardia.`,
    },
    {
      id: 'q21',
      question: `Which patient best satisfies the indications for a definitive airway (endotracheal intubation) during the primary survey?`,
      options: [
        `A man with an isolated forearm fracture who is in pain`,
        `A woman with a scalp laceration and GCS 14 who is talking`,
        `A child with a femoral fracture who is crying loudly`,
        `A man with a head injury, GCS 7 (E1 V2 M4), and vomiting`,
        `An alert woman with a simple rib fracture and saturation of 96% on air`,
      ],
      correctAnswer: 3,
      explanation: `A GCS of eight or less, especially with vomiting, means the patient cannot protect the airway and is at high risk of aspiration and hypoxia, which worsen secondary brain injury; he needs a definitive airway with cervical spine protection. A talking patient with a GCS of 14 maintains the airway. A crying child has a patent airway. Pain from limb fractures is treated with analgesia, and an alert patient with normal saturation does not need intubation.`,
    },
    {
      id: 'q22',
      question: `A 29-year-old man arrives in shock after a gunshot wound to the abdomen. Systolic pressure is 84 mmHg, heart rate 132, and FAST is positive. The surgeon calls for blood. Using the ABC (Assessment of Blood Consumption) score, what is the most appropriate interpretation?`,
      options: [
        `Score of 1; massive transfusion is unlikely`,
        `Score of 4; activate the massive transfusion protocol with balanced components or whole blood`,
        `Score of 2; transfuse only after haemoglobin falls below 7 g/dL`,
        `Score of 3; give crystalloid only until laboratory results return`,
        `The score is not valid in penetrating trauma`,
      ],
      correctAnswer: 1,
      explanation: `The ABC score gives one point each for penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120 or more, and positive FAST. This patient scores four, and a score of two or more predicts massive transfusion, so the protocol should be activated with balanced plasma, platelets and red cells or fresh whole blood. Waiting for haemoglobin values in acute haemorrhage is dangerous, crystalloid alone worsens coagulopathy, and the score was designed to include penetrating trauma.`,
    },
    {
      id: 'q23',
      question: `During a laparotomy for a perforated small bowel after a motorcycle crash, the surgeon finds a non-expanding pelvic (zone 3) haematoma overlying a known pelvic fracture, and a central retroperitoneal (zone 1) haematoma beside the duodenum. What is the correct approach?`,
      options: [
        `Explore both haematomas`,
        `Leave both haematomas unexplored`,
        `Explore the pelvic haematoma and leave the central one`,
        `Pack the central haematoma and close without exploration`,
        `Explore the central haematoma and leave the pelvic haematoma from the blunt fracture unexplored`,
      ],
      correctAnswer: 4,
      explanation: `Zone 1 (central) retroperitoneal haematomas are explored regardless of mechanism, because they may hide aortic, caval, pancreatic or duodenal injuries. Pelvic (zone 3) haematomas from blunt pelvic fractures are not opened, because exploration releases tamponade of pelvic venous bleeding; they are managed with binder, preperitoneal packing, external fixation or angioembolisation. Exploring both risks uncontrollable pelvic haemorrhage, leaving both risks missing a major central injury, and the remaining option reverses the correct logic.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old man has a gunshot wound to the descending colon involving one-third of its circumference with no devascularisation. He presented within two hours, is haemodynamically stable after modest transfusion and has minimal contamination. What is the most appropriate repair?`,
      options: [
        `Primary repair of the colonic wound`,
        `Hartmann's procedure with end colostomy`,
        `Total colectomy`,
        `Exteriorisation of the injured segment as a loop colostomy in all cases`,
        `Leave the wound unrepaired and drain the area`,
      ],
      correctAnswer: 0,
      explanation: `Non-destructive colonic wounds (less than half the circumference, no devascularisation) can be safely repaired primarily in most patients, and prospective studies have shown primary repair to be at least as safe as diversion. Diversion with a stoma or Hartmann's procedure is reserved for destructive injuries in patients with shock, heavy transfusion, severe contamination or damage control. Total colectomy is excessive, routine exteriorisation is outdated, and leaving a perforation unrepaired causes faecal peritonitis.`,
    },
    {
      id: 'q25',
      question: `A 27-year-old woman at 30 weeks of gestation is a restrained passenger in a minor crash. She feels well, her vital signs are normal and the abdominal examination shows only mild uterine tenderness. She is Rhesus-negative. What is the most appropriate management?`,
      options: [
        `Discharge home after a normal FAST`,
        `Immediate caesarean section because of the uterine tenderness`,
        `Cardiotocographic monitoring for at least 4–6 hours, anti-D immunoglobulin and assessment for fetomaternal haemorrhage`,
        `Observe without fetal monitoring because the mother is stable`,
        `Avoid all imaging because of radiation risk to the fetus`,
      ],
      correctAnswer: 2,
      explanation: `Placental abruption may follow even minor trauma and present hours later, so a pregnant woman beyond 20–24 weeks needs cardiotocographic monitoring for at least 4–6 hours. Rhesus-negative women receive anti-D, and a Kleihauer–Betke test quantifies fetomaternal haemorrhage where available. A normal FAST does not exclude abruption, so discharge is unsafe. Caesarean section is not indicated without fetal or maternal compromise. Fetal monitoring is essential despite maternal stability, and necessary imaging should never be withheld.`,
    },
  ],
};

export default article;
