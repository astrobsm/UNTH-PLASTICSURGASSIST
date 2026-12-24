import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Primary and Secondary Survey in Trauma: Initial Assessment and Resuscitation',
  overview: `Injury kills people in a predictable order. Loss of the airway kills fastest, failure of breathing next, then uncontrolled bleeding, then an expanding intracranial haematoma, and finally hypothermia, missed injuries and multiple organ failure over the following days. The primary and secondary surveys exist to match the order of assessment and treatment to that order of death. The approach was formalised in the Advanced Trauma Life Support (ATLS) programme of the American College of Surgeons Committee on Trauma, which grew out of a single preventable tragedy in rural Nebraska in 1976, when an orthopaedic surgeon whose plane had crashed found that his injured children received disorganised, inadequate care. The principle he championed is simple: treat the greatest threat to life first, do not wait for a definitive diagnosis before treating, and do not let the lack of a detailed history delay life-saving action.

The method has three linked phases. The primary survey (ABCDE, now commonly written xABCDE or cABCDE to put catastrophic external haemorrhage first) identifies and treats immediately life-threatening problems while resuscitation proceeds at the same time. Adjuncts such as monitoring, the chest and pelvic radiographs and the extended focused assessment with sonography for trauma (eFAST) are attached to the primary survey to find hidden bleeding and air. The secondary survey follows only when the patient is responding to resuscitation: a complete history (AMPLE) and a head-to-toe, front-and-back examination, with targeted imaging. A tertiary survey within about 24 hours, repeated when the patient is awake, catches the injuries that were missed in the noise of the resuscitation room. Throughout, the clinician re-evaluates continually and returns to A whenever the patient deteriorates.

In Nigeria and across West Africa trauma is a disease of the young and economically productive. Road traffic crashes involving commercial motorcycles, tricycles, buses and pedestrians, interpersonal and communal violence with gunshot and machete wounds, falls from height and burns fill emergency rooms. Prehospital care is often absent, patients arrive late in private cars or commercial vehicles without spinal precautions or oxygen, blood is scarce, and CT scanning may be unavailable at night or unaffordable. These constraints do not make the ATLS framework less relevant; they make it more relevant, because a disciplined clinical primary survey needs nothing more than eyes, ears, hands, oxygen, a suction device, a cannula and a chest drain.

This lecture covers the epidemiology and timing of trauma death, preparation and triage, each step of the primary survey with its life-threatening conditions and interventions, the classification and management of haemorrhagic shock, adjuncts and their interpretation, the decision to transfer, the secondary and tertiary surveys, damage control resuscitation and surgery, special groups (children, older adults and pregnant women), trauma scoring and prognosis, and practice in resource-limited settings. The WACS and NPMCN Part I examiners repeatedly test the order of priorities, the recognition of the six immediately lethal chest injuries, the classes of haemorrhagic shock, airway decisions, and safe use of adjuncts; the questions at the end are written to rehearse exactly those judgements.`,
  learningObjectives: [
    `Describe the epidemiology of injury globally and in West Africa, and explain the timing of trauma deaths and how the primary survey addresses each peak`,
    `Prepare a resuscitation area and a team, apply triage principles, and receive a structured prehospital handover`,
    `Perform a primary survey in the correct order of priority, recognising and treating airway obstruction, the immediately life-threatening chest injuries, haemorrhagic shock and raised intracranial pressure`,
    `Classify haemorrhagic shock, choose appropriate fluids and blood products, and apply the principles of permissive hypotension, tranexamic acid and massive transfusion`,
    `Select and interpret adjuncts to the primary survey, including arterial blood gas, chest and pelvic radiographs, eFAST and diagnostic peritoneal lavage`,
    `Conduct a complete secondary survey with AMPLE history, mechanism-based suspicion and a systematic head-to-toe examination, and plan a tertiary survey`,
    `Adapt the primary and secondary surveys to children, older adults and pregnant women`,
    `Decide when to transfer a patient, when to operate for damage control, and how to deliver safe initial trauma care with limited resources`
  ],
  sections: [
    {
      title: 'Definitions, Epidemiology and the Timing of Death',
      content: `Trauma is physical injury caused by the transfer of energy (mechanical, thermal, electrical, chemical or radiation) to the body at a rate or in an amount that exceeds tissue tolerance. Major trauma is usually defined anatomically as an Injury Severity Score (ISS) greater than 15, or operationally as injury severe enough to require the resources of a trauma team. Polytrauma refers to significant injury to two or more body regions, often with a physiological response such as shock. Blunt trauma predominates in road crashes and falls; penetrating trauma (stab, gunshot, machete and impalement) is common in urban violence and conflict.

The World Health Organization estimates that injuries cause around 4.4 million deaths each year, nearly 8% of all deaths. Its Global Status Report on Road Safety 2023 estimated about 1.19 million road traffic deaths a year, with road injury the leading cause of death among children and young people aged 5–29 years, and the large majority of deaths occurring in low- and middle-income countries. For every death many more people survive with disability, and the economic loss falls heavily on families whose breadwinner is injured.

In Nigerian teaching hospitals, published series consistently describe a young, predominantly male trauma population. Road traffic crashes, particularly involving motorcycles (okada) and pedestrians, are the commonest mechanism, followed by assault, gunshot injury, falls and burns. Presentation is often delayed for hours, prehospital stabilisation is rare, and many patients arrive by private or commercial transport. Precise national figures are uncertain because trauma registries are incomplete, so treat any single number with caution; the pattern, however, is clear and it shapes local priorities.`,
      subsections: [
        {
          title: 'The Trimodal Distribution of Trauma Death',
          content: `Trunkey described trauma deaths as falling into three peaks, a model that still explains why the primary survey is ordered as it is.

| Peak | Timing | Typical causes | What prevents death |
| --- | --- | --- | --- |
| First | Seconds to minutes | Brainstem or high cord injury, rupture of heart or aorta, massive brain injury | Prevention: road safety, helmets, seat belts, violence reduction |
| Second | Minutes to several hours | Airway obstruction, tension pneumothorax, haemothorax, splenic or liver rupture, pelvic fracture, subdural or extradural haematoma | Rapid primary survey and resuscitation, early surgery (the target of ATLS) |
| Third | Days to weeks | Sepsis, multiple organ dysfunction, pulmonary embolism, missed injuries | Good critical care, tertiary survey, nutrition, thromboprophylaxis |

Modern data from mature trauma systems show that the third peak has largely flattened, producing a more bimodal pattern, because better resuscitation and critical care have reduced late deaths. In settings with limited prehospital and critical care, the second and third peaks remain prominent. The so-called golden hour is a useful teaching concept rather than a precise time limit: the point is that preventable deaths from hypoxia and bleeding are concentrated early, and every minute of delay matters.`
        },
        {
          title: 'Mechanism, Energy and Patterns of Injury',
          content: `Kinetic energy equals half the mass multiplied by the square of velocity, so speed matters far more than mass. A high-energy mechanism should raise suspicion of serious injury even when the patient looks well. Recognised high-risk features include ejection from a vehicle, death of another occupant in the same vehicle, intrusion into the passenger compartment, pedestrian or motorcyclist struck at speed, a fall from a significant height (thresholds differ between field triage guidelines; more than about 3 m is a common working figure for adults, and older versions used 6 m), and prolonged extrication.

Predictable patterns follow from the mechanism:

- Frontal impact with an unrestrained driver: head and facial injury, cervical spine injury, sternal and rib fractures, cardiac contusion, aortic injury, liver and spleen injury, and knee, femur and posterior hip dislocation from the dashboard.
- Lateral (side) impact: contralateral neck sprain, lateral chest wall and pulmonary injury, splenic or hepatic injury on the side of impact, and pelvic and acetabular fractures.
- Pedestrian struck by a vehicle: tibial and knee injury from the bumper, then trunk injury from the bonnet, then head injury from the ground.
- Fall from height landing on the feet: calcaneal fractures, tibial plateau and hip injury, and thoracolumbar burst fractures.
- Motorcycle crash: head injury in unhelmeted riders, severe open lower-limb fractures, degloving and pelvic injury.
- Gunshot wounds: injury depends on the energy and path of the missile rather than the size of the entry wound; any trajectory crossing the mediastinum or the abdomen is presumed to have injured vital structures until proven otherwise.`
        }
      ]
    },
    {
      title: 'Preparation, Triage and Handover',
      content: `Good outcomes begin before the patient arrives. The resuscitation area should be checked every shift, not when the ambulance pulls in. A practical checklist covers working oxygen with a non-rebreather mask and a bag-valve-mask device, suction that is switched on and tested, airway equipment in a range of sizes with a laryngoscope that lights, a bougie and a surgical airway kit, large-bore cannulae and intraosseous needles, warmed crystalloid, a pressure infuser, chest drain sets, a pelvic binder or a folded sheet, a tourniquet, a cervical collar, monitoring with a defibrillator, a working ultrasound machine where available, and blood sample bottles and request forms already filled in with a temporary identifier.

Every member of the team wears standard precautions: gloves, apron or gown, eye protection and a mask. Bloodborne virus exposure in a busy trauma room is a real occupational hazard, particularly where hepatitis B and HIV prevalence is significant.`,
      subsections: [
        {
          title: 'The Trauma Team and Its Leader',
          content: `A trauma team allows the primary survey to be performed horizontally, with several tasks done simultaneously, rather than vertically by one doctor doing each step in turn. A typical team has a leader, an airway doctor, one or two doctors or nurses for procedures and circulation, a scribe and a runner. Where staff are few, the same principles apply with two or three people.

The team leader stands at the foot of the bed with hands free, receives the handover, allocates tasks by name, keeps an overview, verbalises the working diagnosis and plan, and asks for a summary at intervals (for example, every few minutes say aloud what has been found and what the next priorities are). Closed-loop communication (the instruction is repeated back and its completion is reported) prevents dropped tasks. The leader decides early whether the patient needs theatre, interventional radiology or transfer.`
        },
        {
          title: 'Triage and Mass Casualty Incidents',
          content: `Triage means sorting patients according to the urgency of treatment and the resources available. In routine practice, with resources exceeding demand, the most severely injured are treated first. In a mass casualty incident, when demand overwhelms resources, the aim changes to doing the greatest good for the greatest number, and patients with unsurvivable injuries may be given comfort care so that salvageable patients can be treated.

Simple systems such as START (Simple Triage and Rapid Treatment) sort casualties within seconds by ability to walk, breathing, respiratory rate, perfusion (radial pulse or capillary refill) and ability to obey commands, assigning colour categories: red (immediate), yellow (delayed), green (minor, walking wounded) and black (dead or expectant). Bomb blasts, building collapses, tanker explosions and communal clashes have produced mass casualty incidents in Nigeria, and every teaching hospital should have a rehearsed major incident plan.`
        },
        {
          title: 'Structured Prehospital Handover',
          content: `Handover should be brief and structured so that the team hears it once, together, with hands off the patient except for immediate life-saving actions. The commonest format is ATMIST:

| Letter | Content |
| --- | --- |
| A | Age (and sex) |
| T | Time of injury |
| M | Mechanism of injury |
| I | Injuries found or suspected |
| S | Signs: vital signs and GCS, and their trend |
| T | Treatment given and response |

When the patient arrives with relatives or by commercial transport, as is common locally, obtain the same information from bystanders: what happened, when, whether the patient lost consciousness, and whether they moved all limbs at the scene.`
        }
      ]
    },
    {
      title: 'Principles of the Primary Survey',
      content: `The primary survey is a rapid, priority-based assessment with simultaneous treatment. Its sequence is:

| Step | Focus | Key threats |
| --- | --- | --- |
| x or c | Catastrophic external haemorrhage | Exsanguination from limb, junctional or scalp wounds |
| A | Airway with restriction of cervical spine movement | Obstruction from tongue, blood, vomitus, teeth, facial or laryngeal injury |
| B | Breathing and ventilation | Tension pneumothorax, open pneumothorax, massive haemothorax, flail chest, airway injury |
| C | Circulation with haemorrhage control | Haemorrhagic shock from chest, abdomen, pelvis, long bones or external wounds; tamponade |
| D | Disability (neurological status) | Expanding intracranial haematoma, hypoglycaemia, spinal cord injury |
| E | Exposure and environmental control | Hidden injuries, hypothermia |

Three rules govern it. First, treat as you find: if the airway is obstructed, clear it before assessing breathing. Second, re-evaluate after every intervention and whenever the patient changes, returning to A. Third, do not move on to the secondary survey until the primary survey is complete, resuscitation has begun and vital functions are normalising or the patient is on the way to theatre.

A quick initial assessment takes about ten seconds: ask the patient their name and what happened. A clear, appropriate verbal reply confirms that the airway is patent, that there is enough air reserve to speak, and that cerebral perfusion is adequate. A patient who cannot answer needs an immediate primary survey with the expectation of a life-threatening problem.`,
      subsections: [
        {
          title: 'Why Catastrophic Bleeding Comes First',
          content: `Military experience showed that exsanguinating limb haemorrhage could kill a casualty within minutes, faster than an obstructed airway in a breathing patient. Military protocols therefore put catastrophic haemorrhage control before airway (written <C>ABC), and civilian teaching, including recent ATLS editions and many prehospital services, has followed with xABCDE or cABCDE. In practice this means that a spurting femoral or brachial wound is compressed or tourniqueted in the first seconds, while another team member manages the airway. It does not mean that internal bleeding is addressed before the airway: hidden haemorrhage is dealt with under C.`
        },
        {
          title: 'Horizontal Versus Vertical Resuscitation',
          content: `In a well-staffed room the airway doctor manages A while a second clinician assesses B, a third gains intravenous access and takes blood under C, and the nurse attaches monitoring and removes clothing. The leader integrates the findings. In a one-doctor setting, the same order is followed vertically, but tasks can still be delegated: a nurse can apply pressure to a bleeding wound, a porter can be sent for blood, and a relative can be asked to hold a torch. The order of priorities never changes; only the number of hands changes.`
        }
      ]
    },
    {
      title: 'Airway with Cervical Spine Protection',
      content: `Airway obstruction is the fastest killer that the hospital team can reverse. Assess the airway by looking, listening and feeling. Look for agitation (hypoxia), obtundation (hypercarbia), cyanosis, use of accessory muscles, foreign bodies, blood, vomitus, loose teeth, facial fractures, and neck swelling or wounds. Listen for snoring (partial obstruction by the tongue or soft palate), gurgling (fluid in the pharynx), stridor (laryngeal obstruction) and hoarseness (laryngeal injury). Feel for air movement and tracheal position.

Specific threats to the airway in trauma include the unconscious patient whose tongue falls back, bilateral mandibular fractures (the tongue loses its anterior support), midface fractures with bleeding into the pharynx, laryngeal fracture (hoarseness, subcutaneous emphysema, palpable fracture), penetrating neck injury with expanding haematoma, and inhalational burns, where the airway may be patent now but swell over the next hours. An agitated patient is hypoxic until proven otherwise, not merely drunk or uncooperative.`,
      subsections: [
        {
          title: 'Basic Airway Manoeuvres',
          content: `Begin with simple measures while protecting the cervical spine:

- Give high-flow oxygen through a non-rebreather mask with a reservoir at 15 L/min.
- Use the jaw thrust (or chin lift with the head kept neutral). The head-tilt manoeuvre is avoided in suspected cervical spine injury.
- Suction blood and secretions with a rigid (Yankauer) sucker under direct vision.
- Insert an oropharyngeal (Guedel) airway in an unconscious patient without a gag reflex; size from the incisors to the angle of the jaw.
- A nasopharyngeal airway is better tolerated in a semiconscious patient, but avoid it when a basal skull fracture is suspected.
- Bag-valve-mask ventilation with a two-person technique when breathing is inadequate.

Supraglottic devices such as the laryngeal mask airway are rescue devices that can buy time, but they are not definitive airways because they do not protect against aspiration.`
        },
        {
          title: 'Definitive Airway: Indications',
          content: `A definitive airway is a cuffed tube in the trachea, secured, connected to oxygen. It may be orotracheal, nasotracheal or surgical (cricothyroidotomy or tracheostomy).

| Need for airway protection | Need for ventilation or oxygenation |
| --- | --- |
| Unconscious, GCS of 8 or less | Inadequate respiratory effort or apnoea |
| Severe maxillofacial fractures | Hypoxia despite supplemental oxygen |
| Risk of aspiration from bleeding or vomiting | Severe head injury needing controlled ventilation |
| Risk of obstruction: neck haematoma, laryngeal or tracheal injury, stridor | Massive blood loss needing volume resuscitation and anaesthesia |
| Inhalational injury or deep facial burns | Combative patient needing imaging or procedures |

Orotracheal intubation by rapid sequence induction (RSI) with manual in-line stabilisation of the neck is the standard technique. The front of the cervical collar is opened, an assistant holds the head neutral, and the operator uses a bougie or video laryngoscope where available. Confirm placement by continuous waveform capnography, chest movement and auscultation; a chest radiograph confirms depth, not position in the trachea. Drug choice should favour haemodynamic stability: ketamine (commonly 1–2 mg/kg intravenously, reduced in shock) or a reduced dose of another induction agent, with suxamethonium (1–1.5 mg/kg) or rocuronium (about 1–1.2 mg/kg) for paralysis. Induction can precipitate cardiovascular collapse in a hypovolaemic patient, so resuscitate alongside and have blood ready.`
        },
        {
          title: 'The Failed Airway and Surgical Airway',
          content: `When intubation fails and oxygenation cannot be maintained by mask or supraglottic device, the situation is cannot intubate, cannot oxygenate, and a surgical airway is required without delay. Hesitation kills more patients than the procedure does.

Surgical cricothyroidotomy is the preferred emergency surgical airway in adults. With the neck extended only if the spine allows, identify the cricothyroid membrane between the thyroid and cricoid cartilages (the laryngeal handshake), make a vertical or transverse incision through skin and membrane, insert a bougie through the opening and railroad a cuffed tube of about 6.0 mm internal diameter. A scalpel, bougie and tube technique is taught by the Difficult Airway Society.

In children under about 12 years of age, surgical cricothyroidotomy is generally avoided because the cricoid ring is the only complete circumferential support of the upper trachea and damage leads to subglottic stenosis. Needle cricothyroidotomy with jet insufflation (oxygen at about 15 L/min, roughly one second on and four seconds off) is used instead. It oxygenates but ventilates poorly, so carbon dioxide accumulates; it buys perhaps 30–45 minutes for a definitive airway to be secured. Emergency tracheostomy is slower and bloodier and is reserved for laryngeal fractures and laryngotracheal separation, where cricothyroidotomy would enter the injured segment.`
        },
        {
          title: 'Cervical Spine Protection and Clearance',
          content: `Assume a cervical spine injury in any patient with a significant blunt mechanism, injury above the clavicles, altered consciousness or neurological signs. Restrict spinal movement with manual in-line stabilisation, a correctly sized collar, or blocks and tape. Long spine boards are extrication devices and should be removed early, because they cause pressure sores within hours and restrict ventilation. Current teaching speaks of spinal motion restriction rather than rigid immobilisation, and collars may be loosened when they compromise the airway or raise intracranial pressure.

Clinical clearance is possible in an alert patient using validated rules. The NEXUS low-risk criteria require all five of: no posterior midline cervical tenderness, no focal neurological deficit, normal alertness, no intoxication, and no painful distracting injury. The Canadian C-spine Rule, applicable to alert (GCS 15) stable adults, asks first about high-risk factors (age 65 years or more, dangerous mechanism, paraesthesiae in the limbs), then low-risk factors that allow safe assessment of movement, and finally whether the patient can actively rotate the neck 45 degrees left and right. In head-to-head comparison it was more sensitive and specific than NEXUS. Patients who cannot be cleared clinically need imaging; CT of the cervical spine has replaced plain radiographs as the first imaging test where it is available.`
        }
      ]
    },
    {
      title: 'Breathing and Ventilation',
      content: `A patent airway does not guarantee adequate ventilation. Expose the chest and the neck. Look at the respiratory rate, symmetry of movement, paradoxical segments, wounds and bruising (including seat belt marks), and distended neck veins. Feel the trachea, palpate for tenderness, crepitus and subcutaneous emphysema. Percuss for hyperresonance (air) or dullness (blood). Auscultate high in the axillae for equality of breath sounds. Attach a pulse oximeter and, in intubated patients, waveform capnography.

The respiratory rate is the most neglected vital sign: a rate above about 30 breaths per minute in an adult is a sign of serious physiological derangement. Oxygen saturation can be falsely reassuring in a patient on high-flow oxygen who is retaining carbon dioxide, and unreliable in a cold, shut-down patient.`,
      subsections: [
        {
          title: 'Life-Threatening Chest Injuries',
          content: `ATLS (10th edition) lists the immediately life-threatening thoracic conditions to be found in the primary survey as airway obstruction, tracheobronchial tree injury, tension pneumothorax, open pneumothorax, massive haemothorax and cardiac tamponade, together with traumatic circulatory arrest. Older lists, and many examiners, still include flail chest with pulmonary contusion among the six; ATLS now places it with the potentially life-threatening injuries (simple pneumothorax and haemothorax, pulmonary contusion, blunt cardiac injury, aortic disruption, diaphragmatic injury and oesophageal rupture) that are sought in the secondary survey. It is included in the table because a severe flail can cause hypoxia within minutes.

| Injury | Key findings | Immediate treatment |
| --- | --- | --- |
| Tension pneumothorax | Respiratory distress, absent breath sounds, hyperresonance, tachycardia, hypotension, distended neck veins, late tracheal deviation | Immediate needle or finger decompression, then chest drain |
| Open pneumothorax | Wound with sucking sound, ipsilateral reduced air entry | Occlusive dressing (vented or taped on three sides), chest drain away from the wound |
| Massive haemothorax | Shock, absent breath sounds, dullness to percussion, flat neck veins | Large-bore access, blood, chest drain, thoracotomy if criteria met |
| Flail chest with pulmonary contusion | Paradoxical segment, crepitus, hypoxia | Oxygen, analgesia, judicious fluids, ventilation if failing |
| Cardiac tamponade | Hypotension, raised venous pressure, muffled heart sounds (Beck's triad), pulsus paradoxus, pericardial fluid on FAST | Fluid and blood, urgent thoracotomy or sternotomy; pericardiocentesis as a temporising measure |
| Tracheobronchial injury | Persistent large air leak after drainage, haemoptysis, subcutaneous emphysema | Chest drain, careful airway management, bronchoscopy and repair |

Tension pneumothorax is a clinical diagnosis. Never wait for a chest radiograph when the patient is shocked with signs on one side of the chest; the radiograph in such a patient is a sign of a delayed diagnosis. Tracheal deviation is a late and unreliable sign, and distended neck veins may be absent if the patient is also hypovolaemic.`
        },
        {
          title: 'Decompression and Chest Drain Insertion',
          content: `For needle decompression in adults, ATLS (10th edition) recommends the fourth or fifth intercostal space just anterior to the midaxillary line, because chest wall thickness at the traditional second intercostal space in the midclavicular line often exceeds the length of a standard cannula. Use a long (about 8 cm) large-bore cannula. In children the second intercostal space in the midclavicular line remains appropriate. Needle decompression converts a tension pneumothorax into a simple pneumothorax; it must be followed by a chest drain. In intubated patients, simple (finger) thoracostomy in the same lateral site is quicker and more reliable.

Chest drain insertion uses the safe triangle: bordered by the anterior border of latissimus dorsi, the lateral border of pectoralis major, a line above the level of the nipple (fifth intercostal space), with the apex below the axilla. Use blunt dissection over the upper border of the rib to avoid the neurovascular bundle, sweep a finger inside the pleura to exclude adhesions and abdominal viscera, and never use a trocar. For haemothorax ATLS recommends a tube of about 28–32 Fr; smaller tubes, including pigtail catheters, are acceptable for simple pneumothorax. Connect to an underwater seal, confirm swinging and bubbling, secure and obtain a radiograph.

Indications for thoracotomy after drain insertion in haemothorax include initial drainage of about 1,500 mL of blood, ongoing drainage of about 200 mL/h for 2–4 hours, or the need for continuing transfusion to maintain haemodynamic stability. Physiology matters more than volume: a patient who remains shocked needs theatre even with less drainage.`
        },
        {
          title: 'Flail Chest and Pulmonary Contusion',
          content: `A flail segment occurs when two or more adjacent ribs are fractured in two or more places, so the segment moves paradoxically inwards on inspiration. The flail itself causes pain and inefficient ventilation, but the underlying pulmonary contusion is the main cause of hypoxia and it worsens over 24–72 hours. Management is supplemental oxygen, excellent analgesia (regional techniques such as epidural, paravertebral or serratus anterior plane blocks where expertise exists, otherwise regular multimodal analgesia with careful opioid titration), physiotherapy, avoidance of fluid overload, and intubation with ventilation when gas exchange fails despite these measures. Surgical rib fixation is increasingly used in selected patients in specialist centres. In older adults even simple rib fractures carry substantial risk of pneumonia and death, so admit with a low threshold.`
        }
      ]
    },
    {
      title: 'Circulation with Haemorrhage Control',
      content: `Haemorrhage is the commonest cause of preventable death after injury. Any trauma patient who is cold and tachycardic is in haemorrhagic shock until proven otherwise; other forms of shock (obstructive from tension pneumothorax or tamponade, neurogenic from high spinal cord injury, cardiogenic from blunt cardiac injury, and septic in late presenters) must also be considered. Assess the level of consciousness, skin colour and temperature, capillary refill, pulse rate and character, blood pressure and pulse pressure, and look for external bleeding.

A normal blood pressure does not exclude shock. Young adults compensate by vasoconstriction and tachycardia until they have lost about 30% of blood volume, after which the pressure falls abruptly. Narrowing pulse pressure and tachycardia are earlier signs. The old teaching that a palpable radial pulse means a systolic pressure of at least 80 mmHg, a femoral 70 and a carotid 60 is inaccurate and tends to overestimate pressure. Beta-blockers, pacemakers, athletic fitness, hypothermia and pregnancy all modify the heart rate response.

Look for blood in five places, often summarised as on the floor and four more: external (scene, wounds and scalp), the chest, the abdomen, the pelvis and retroperitoneum, and the long bones. A closed femoral fracture can hide about 1–1.5 L of blood and an unstable pelvic fracture far more.`,
      subsections: [
        {
          title: 'Classes of Haemorrhagic Shock',
          content: `The ATLS classification is a teaching aid that correlates estimated blood loss with physiological signs in a healthy 70 kg adult. Real patients do not fit neatly, and the 10th edition added base deficit as a useful marker.

| Parameter | Class I | Class II | Class III | Class IV |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss in 70 kg adult | Up to 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit | 0 to minus 2 mmol/L | Minus 2 to minus 6 mmol/L | Minus 6 to minus 10 mmol/L | Below minus 10 mmol/L |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

The shock index (heart rate divided by systolic pressure, normally about 0.5–0.7) is a simple bedside tool; values above about 1 suggest significant blood loss and a likely need for transfusion.`
        },
        {
          title: 'Stopping the Bleeding',
          content: `Fluid cannot replace haemostasis. External bleeding is controlled by firm direct pressure, wound packing with gauze (haemostatic dressings where available) and elevation. For life-threatening limb haemorrhage not controlled by pressure, apply an arterial tourniquet 5–7 cm above the wound (or high on the limb), tightened until bleeding stops and distal pulses disappear, and record the time on the patient. A second tourniquet above the first may be needed in large thighs. Tourniquet times up to about two hours are generally tolerated; remove or convert in theatre as soon as feasible. Scalp lacerations can bleed to shock in children and drunk adults; control them with rapid full-thickness sutures or clips, not prolonged dressing changes.

Suspected pelvic bleeding after a high-energy blunt mechanism is treated by applying a pelvic binder (or a sheet tied tightly) centred over the greater trochanters, not the iliac crests, before or without waiting for the pelvic radiograph. Do not spring the pelvis repeatedly; a single gentle examination at most, and none if a binder is already on. Long-bone fractures are realigned and splinted, which reduces bleeding and pain; a traction splint suits mid-shaft femoral fractures.

Internal bleeding into the chest, abdomen or pelvis requires definitive control by surgery or angioembolisation. The role of the primary survey is to find the source quickly with the chest and pelvic radiographs and eFAST, and to get the patient to the right place.`
        },
        {
          title: 'Vascular Access and Fluid Choice',
          content: `Insert two large-bore peripheral cannulae (16 gauge or larger) in the antecubital fossae, taking blood for group and crossmatch, full blood count, urea and electrolytes, clotting, glucose, venous or arterial gas with lactate, and a pregnancy test in women of childbearing age. If peripheral access fails within a short time, use intraosseous access (proximal tibia, distal femur or proximal humerus), which is fast and accepts blood and drugs in adults and children. Venous cutdown on the long saphenous vein anterior to the medial malleolus is a reliable fallback where intraosseous needles are unavailable. Central lines are not first-line in the resuscitation room.

ATLS (10th edition) advises an initial bolus of 1 L of warmed isotonic crystalloid in adults and 20 mL/kg in children, then early blood. Large volumes of crystalloid dilute clotting factors, worsen acidosis and hypothermia, and are associated with abdominal compartment syndrome and respiratory failure, so in obvious major haemorrhage move straight to blood products. Isotonic balanced solutions such as Hartmann's or Ringer's lactate are preferred to large volumes of 0.9% saline, which causes hyperchloraemic acidosis. Hypotonic fluids such as 5% dextrose have no place in trauma resuscitation and are harmful in head injury. All fluids should be warmed to about 39 °C.`
        },
        {
          title: 'Response to Initial Resuscitation',
          content: `The response to the first bolus guides further management and is more informative than the initial class of shock.

| Response | Vital signs | Estimated ongoing loss | Blood needed | Need for intervention |
| --- | --- | --- | --- | --- |
| Rapid response | Return to normal and stay normal | Minimal (10–20%) | Low; group and crossmatch | Possible |
| Transient response | Improve, then deteriorate again | Moderate and ongoing (20–40%) | Moderate to high; type-specific | Likely |
| Minimal or no response | Remain abnormal | Severe (over 40%) | Immediate; O-negative or emergency blood | Highly likely, immediate |

Transient and non-responders are bleeding actively and need surgical or radiological haemostasis now. A non-responder who is not bleeding into the five spaces should prompt a search for non-haemorrhagic causes: tension pneumothorax, tamponade, blunt cardiac injury or neurogenic shock.`
        },
        {
          title: 'Traumatic Cardiac Arrest',
          content: `Traumatic cardiac arrest differs from medical arrest. Most survivable cases are caused by reversible problems, and chest compressions alone cannot fill an empty heart or decompress a tension pneumothorax. The European Resuscitation Council guidance summarises the priorities as HOTT, treated simultaneously and ahead of or alongside compressions:

| Letter | Cause | Action |
| --- | --- | --- |
| H | Hypovolaemia | Control external bleeding, pelvic binder, rapid blood or fluid through large-bore or intraosseous access |
| O | Oxygenation | Open the airway, oxygenate and ventilate, definitive airway when skilled help is present |
| T | Tension pneumothorax | Bilateral finger thoracostomy (or needle decompression) |
| T | Tamponade | Ultrasound if available; resuscitative thoracotomy in penetrating chest injury |

Adrenaline has a limited role in hypovolaemic traumatic arrest. Survival is poor after blunt trauma with prolonged absence of signs of life, but better in penetrating chest injury with tamponade treated promptly, and when arrest is caused by hypoxia from an obstructed airway that is cleared quickly.`
        }
      ]
    },
    {
      title: 'Damage Control Resuscitation and Transfusion',
      content: `Damage control resuscitation is a bundle of strategies for the exsanguinating patient: rapid control of bleeding, permissive hypotension, early balanced blood products with minimal crystalloid, early tranexamic acid, and prevention or correction of hypothermia, acidosis, coagulopathy and hypocalcaemia. It is applied from the moment major haemorrhage is recognised and continues through damage control surgery and into intensive care.

The lethal triad of hypothermia, acidosis and coagulopathy describes a vicious circle in which each element worsens the others. Hypocalcaemia from citrate in transfused blood is now often added to make a lethal diamond, because ionised calcium is needed for clot formation and myocardial contractility. Acute traumatic coagulopathy is present on arrival in a substantial proportion of severely injured patients, before any fluid is given, driven by tissue injury and shock through activation of protein C and fibrinolysis; it is independently associated with death.`,
      subsections: [
        {
          title: 'Permissive Hypotension',
          content: `Raising blood pressure to normal before bleeding is controlled can dislodge clots and dilute clotting factors. The European guideline on major bleeding after trauma recommends a target systolic pressure of 80–90 mmHg (mean arterial pressure about 50–60 mmHg) until major bleeding has been stopped, in patients without brain injury. Practical bedside targets are a palpable radial pulse and a patient who remains conscious.

Permissive hypotension is contraindicated in traumatic brain injury and spinal cord injury, where cerebral and cord perfusion must be maintained; the same guideline recommends a mean arterial pressure of at least 80 mmHg in severe brain injury. It should be used cautiously in older adults with chronic hypertension and in pregnancy, and it is a bridge to haemostasis lasting minutes to an hour or so, not a destination.`
        },
        {
          title: 'Blood Products and Massive Transfusion',
          content: `Massive transfusion is commonly defined as replacement of a whole blood volume in 24 hours, ten or more units of red cells in 24 hours, or more than four units in one hour. A massive transfusion protocol allows the team to activate delivery of packs of products with a single call.

The PROPPR randomised trial (2015) compared plasma, platelets and red cells in a 1:1:1 ratio with 1:1:2 in severely bleeding trauma patients. There was no significant difference in 24-hour or 30-day mortality, but the 1:1:1 group achieved haemostasis more often and had fewer deaths from exsanguination in the first 24 hours, without more complications. Most protocols therefore aim for ratios approaching 1:1:1, guided where possible by viscoelastic testing (thromboelastography or rotational thromboelastometry) and laboratory results. Fibrinogen is the first factor to fall; keep it above about 1.5–2 g/L using cryoprecipitate or fibrinogen concentrate. Monitor ionised calcium and keep it in the normal range with intravenous calcium.

Where plasma and platelets are unavailable, fresh whole blood, including from pre-screened walking donors, is a rational and increasingly accepted option, and it was widely used in military practice. Uncrossmatched group O blood (Rh-negative for girls and women of childbearing potential) is given when the patient is dying of haemorrhage and cannot wait for type-specific blood.`
        },
        {
          title: 'Tranexamic Acid',
          content: `The CRASH-2 trial (2010) randomised more than 20,000 bleeding trauma patients, mostly in low- and middle-income countries, to tranexamic acid or placebo. Tranexamic acid reduced all-cause mortality and death due to bleeding, without an increase in vascular occlusive events. Further analysis showed that benefit was greatest when given within one hour and still present up to three hours, while treatment started after three hours appeared to increase the risk of death from bleeding.

The CRASH-2 regimen is 1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours, started within 3 hours of injury. The CRASH-3 trial (2019) in traumatic brain injury found that tranexamic acid given within 3 hours reduced head injury-related death in patients with mild to moderate brain injury, but not in those with severe injury or unreactive pupils. Tranexamic acid is cheap, stable at room temperature and on the WHO Essential Medicines List, making it one of the most valuable drugs in African trauma care. Paediatric dosing is weight-based (commonly 15 mg/kg loading, with an infusion), and practice varies between guidelines.`
        }
      ]
    },
    {
      title: 'Disability and Exposure',
      content: `The D of the primary survey is a rapid neurological evaluation: level of consciousness, pupil size and reaction, lateralising signs, and the level of any spinal cord injury. It also includes checking the blood glucose, because hypoglycaemia mimics or worsens brain injury and is easily treated. A reduced level of consciousness must prompt immediate reassessment of oxygenation, ventilation and perfusion, because hypoxia and hypotension are the commonest reversible causes; alcohol and drugs are diagnoses of exclusion.

Secondary brain injury is the damage that follows the primary impact, caused by hypoxia, hypotension, hypercarbia, hypoglycaemia, raised intracranial pressure, seizures and fever. A single episode of hypotension or hypoxia substantially increases mortality after severe brain injury. Much of what the trauma team does for the brain-injured patient is therefore done under A, B and C.`,
      subsections: [
        {
          title: 'The Glasgow Coma Scale',
          content: `Teasdale and Jennett published the Glasgow Coma Scale in 1974. Record each component separately (for example E2 V3 M5) as well as the total, because the motor score carries the most prognostic information and the total hides important detail.

| Score | Eye opening (E) | Verbal response (V) | Motor response (M) |
| --- | --- | --- | --- |
| 6 | – | – | Obeys commands |
| 5 | – | Oriented | Localises to pain |
| 4 | Spontaneous | Confused | Normal flexion (withdrawal) |
| 3 | To sound | Inappropriate words | Abnormal flexion (decorticate) |
| 2 | To pressure | Incomprehensible sounds | Extension (decerebrate) |
| 1 | None | None | None |

Head injury is graded by the GCS after resuscitation as mild (13–15), moderate (9–12) or severe (3–8). Where a component cannot be tested, for example verbal response in an intubated patient or eye opening with severe facial swelling, record it as not testable (NT) rather than giving it the lowest score. The GCS-Pupils score subtracts the number of unreactive pupils (0, 1 or 2) from the GCS total and improves prognostic estimation. AVPU (alert, responds to voice, responds to pain, unresponsive) is quicker; a patient who responds only to pain corresponds roughly to a GCS of 8 or less.`
        },
        {
          title: 'Signs of Herniation and Immediate Measures',
          content: `A falling GCS (a drop of two or more points is significant), a unilateral dilated and sluggish pupil, contralateral hemiparesis, and Cushing's response (hypertension with bradycardia and irregular breathing) suggest an expanding mass lesion and impending transtentorial herniation. Immediate measures, while arranging CT and neurosurgical review, are:

- Secure the airway and ventilate to normocapnia (PaCO2 about 4.7–5.3 kPa, or 35–40 mmHg); brief hyperventilation is reserved for signs of active herniation as a bridge to surgery.
- Maintain oxygenation and blood pressure: the Brain Trauma Foundation guidelines (4th edition) recommend systolic pressure of at least 100 mmHg in patients aged 50–69 years and at least 110 mmHg in those aged 15–49 or over 70 years.
- Nurse with 30 degrees head-up tilt (reverse Trendelenburg if the spine is not cleared), collar loosened, and avoid venous obstruction.
- Give hyperosmolar therapy (mannitol, commonly 0.25–1 g/kg intravenously, or hypertonic saline) for signs of herniation, after discussion with the neurosurgeon where possible; mannitol is avoided in hypotension.
- Treat seizures promptly.

An extradural haematoma in a patient with a lucid interval and a dilated pupil is one of the most rewarding surgical emergencies in trauma; where no neurosurgeon is available and transfer is impossible, a trained general surgeon may need to perform emergency burr hole or craniotomy under guidance.`
        },
        {
          title: 'Spinal Cord Injury in the Primary Survey',
          content: `Look for flaccid limbs, a sensory level, diaphragmatic breathing (paradoxical abdominal movement with high cervical injury), priapism, and loss of anal tone later in the secondary survey. Neurogenic shock follows injury above about T6 and presents with hypotension, bradycardia and warm, vasodilated peripheries due to loss of sympathetic tone. It must not be assumed to be the cause of hypotension until haemorrhage has been excluded, because both often coexist. Treatment is cautious fluid, atropine for symptomatic bradycardia, and vasopressors. Spinal shock is different: a temporary loss of all cord reflexes below the injury, and it is not a haemodynamic state. High-dose methylprednisolone is no longer recommended routinely for acute spinal cord injury.`
        },
        {
          title: 'Exposure and the Log Roll',
          content: `The patient must be completely undressed so that every injury can be seen, including wounds in the axillae, the perineum, the scalp and the back. Cut clothing off rather than pulling it over injured limbs or a possibly injured neck. Bag clothes for the police in cases of assault or gunshot injury and record the position of wounds without speculating on entry and exit.

Examine the back by log roll with in-line stabilisation, using enough staff (usually four) to move the patient as a unit, or by a scoop or lateral tilt when staff are few. ATLS teaching is to combine the back examination with removal of the spine board and to minimise repeated rolls in patients with pelvic fractures. The back examination includes palpation of the whole spine, inspection for wounds and, where indicated, a rectal examination.`
        },
        {
          title: 'Preventing Hypothermia',
          content: `Hypothermia is common even in tropical climates, because injured patients lie exposed on wet floors, in air-conditioned emergency rooms, or on long journeys, and receive cold fluids. A core temperature below 35 °C is associated with coagulopathy (clotting enzymes and platelets work poorly when cold), arrhythmias and increased mortality, and the coagulopathy is not detected by standard laboratory tests which are run at 37 °C.

Prevention is far easier than treatment: limit exposure to the time needed for examination, cover the patient with warmed blankets, keep the room warm (about 28 °C is often recommended for trauma rooms and theatres caring for major trauma, which feels uncomfortable to staff), warm all intravenous fluids and blood, remove wet clothing, and use forced-air warming devices where available. Measure the core temperature early and repeat it, using an oesophageal or bladder probe in intubated patients.`
        }
      ]
    },
    {
      title: 'Adjuncts to the Primary Survey',
      content: `Adjuncts give information that refines the primary survey without diverting the team from resuscitation. They are performed in the resuscitation room and must never delay transfer to theatre or to a higher level of care.

| Adjunct | Purpose | Practical notes |
| --- | --- | --- |
| ECG monitoring | Rate, rhythm, ischaemia | Dysrhythmias or unexplained tachycardia may indicate blunt cardiac injury; pulseless electrical activity suggests tamponade, tension pneumothorax or profound hypovolaemia |
| Pulse oximetry | Oxygenation | Unreliable in poor perfusion, cold extremities, carbon monoxide poisoning |
| Capnography | Tube confirmation and ventilation | Waveform capnography confirms tracheal intubation; end-tidal CO2 underestimates arterial CO2 in shock |
| Arterial or venous blood gas | Acid–base, lactate, base deficit, haemoglobin | Lactate and base deficit track perfusion and guide resuscitation |
| Urinary catheter | Urine output as a measure of perfusion | Avoid until urethral injury excluded when signs are present |
| Gastric tube | Decompress the stomach, reduce aspiration | Orogastric route if base of skull fracture suspected |
| Chest radiograph (supine) | Haemothorax, pneumothorax, mediastinal widening, tube positions | Supine films hide air anteriorly and blood posteriorly |
| Pelvic radiograph | Pelvic ring fracture as a source of bleeding | May be omitted if CT is immediately available in a stable patient |
| eFAST | Free fluid in abdomen and pericardium, pneumothorax, haemothorax | Operator-dependent; repeat if the patient changes |
| Diagnostic peritoneal lavage | Intra-abdominal bleeding where ultrasound is unavailable | Largely replaced by FAST, but useful in resource-limited settings |

Urine output targets during resuscitation are about 0.5 mL/kg/h in adults, 1 mL/kg/h in children, and 2 mL/kg/h in infants under one year.`,
      subsections: [
        {
          title: 'Urinary Catheter: When Not to Insert',
          content: `A transurethral catheter must not be inserted blindly when urethral injury is suspected. Warning signs include blood at the urethral meatus, perineal or scrotal haematoma (butterfly bruising), inability to void with a palpable bladder, and a pelvic fracture with displaced pubic rami. The traditional sign of a high-riding prostate on rectal examination is unreliable, and recent ATLS editions place less emphasis on routine rectal examination. When urethral injury is suspected, a retrograde urethrogram should be performed before catheterisation; if it shows a urethral injury, or if it is unavailable and the bladder needs drainage, a suprapubic catheter is inserted, ideally under ultrasound guidance. A single gentle attempt by an experienced clinician is accepted in some units, but repeated attempts convert a partial tear into a complete one.`
        },
        {
          title: 'eFAST: Windows and Interpretation',
          content: `Focused assessment with sonography for trauma looks for free fluid, presumed to be blood in the trauma setting, in four classic windows; the extended examination adds the thorax.

| Window | Area examined | Positive finding |
| --- | --- | --- |
| Pericardial (subxiphoid) | Pericardial sac | Anechoic fluid around the heart |
| Right upper quadrant | Hepatorenal pouch (Morison's pouch), right paracolic gutter, right pleural base | Fluid between liver and kidney |
| Left upper quadrant | Splenorenal recess, left pleural base | Fluid around spleen or between spleen and kidney |
| Pelvic (suprapubic) | Rectovesical pouch or pouch of Douglas | Fluid behind or around the bladder |
| Anterior chest, both sides | Pleural interface | Absent lung sliding suggests pneumothorax |

A positive FAST in a haemodynamically unstable patient with blunt abdominal trauma is an indication for laparotomy. A negative FAST does not exclude injury: it is poor at detecting retroperitoneal, hollow viscus, pancreatic, diaphragmatic and small-volume solid organ injuries, and it may be falsely negative early. Repeat it after a short interval or if the patient changes. In a stable patient, a positive or negative FAST is followed by CT. Free fluid in the pelvis in a woman of reproductive age may be physiological in small amounts.`
        },
        {
          title: 'Lactate, Base Deficit and the Supine Chest Film',
          content: `Lactate above about 2 mmol/L and a base deficit worse than about minus 6 mmol/L indicate tissue hypoperfusion even when blood pressure is normal (occult shock), and failure to clear lactate within the first hours predicts death. Interpret lactate with caution after alcohol intake, seizures or adrenaline.

On the supine chest radiograph, a haemothorax appears as diffuse haziness of one hemithorax rather than a fluid level, because blood layers posteriorly. A pneumothorax may show only a deep sulcus sign or a sharply outlined heart border. Features suggesting a thoracic aortic injury include a widened mediastinum (more than about 8 cm on a supine film), loss of the aortic knuckle, deviation of the trachea or nasogastric tube to the right, depression of the left main bronchus, a left apical pleural cap and a left haemothorax. These signs indicate CT angiography in a stable patient; the radiograph alone neither confirms nor excludes the diagnosis.`
        },
        {
          title: 'Diagnostic Peritoneal Lavage',
          content: `Diagnostic peritoneal lavage remains useful where ultrasound or a trained operator is unavailable, or when FAST is equivocal in an unstable patient. After decompressing the stomach and bladder, a catheter is placed into the peritoneal cavity by open technique below the umbilicus (supraumbilical in pelvic fracture or pregnancy). Aspiration of gross blood (more than about 10 mL) or enteric contents in an unstable patient indicates laparotomy. If nothing is aspirated, 1 L of warmed crystalloid (10 mL/kg in children) is infused and drained; in blunt trauma a lavage red cell count above 100,000 per cubic millimetre, a white cell count above 500 per cubic millimetre, or bacteria or food fibres on microscopy are considered positive. Previous laparotomy is a relative contraindication, and the only absolute contraindication is an existing indication for laparotomy.`
        }
      ]
    },
    {
      title: 'The Secondary Survey',
      content: `The secondary survey begins only when the primary survey is complete, resuscitation is under way and the patient's vital functions are normalising. In a patient who needs immediate surgery, the secondary survey is postponed until after the operation, and this postponement is documented so that it is not forgotten. The secondary survey consists of a complete history and a head-to-toe examination, including re-assessment of all vital signs, followed by targeted investigations.`,
      subsections: [
        {
          title: 'AMPLE History',
          content: `The AMPLE mnemonic covers the essential history, obtained from the patient, relatives, bystanders or prehospital staff:

| Letter | Content | Why it matters |
| --- | --- | --- |
| A | Allergies | Antibiotics, analgesics, contrast media |
| M | Medications currently used | Anticoagulants and antiplatelets increase bleeding; beta-blockers mask tachycardia; insulin and oral hypoglycaemics |
| P | Past illnesses and pregnancy | Sickle cell disease, cardiac and renal disease, previous surgery, tetanus immunisation status |
| L | Last meal | Aspiration risk at induction |
| E | Events and environment related to the injury | Mechanism, time, entrapment, fire, chemicals, temperature exposure |

Tetanus prophylaxis is reviewed for every wound and is particularly important in Nigeria, where tetanus remains a cause of avoidable death and many adults are incompletely immunised. Give tetanus toxoid according to immunisation history, and human tetanus immunoglobulin for tetanus-prone wounds in patients who are unimmunised or whose status is unknown.`
        },
        {
          title: 'Head-to-Toe Examination',
          content: `Each region is examined by inspection, palpation, percussion and auscultation as appropriate, front and back.

| Region | What to look for |
| --- | --- |
| Head and scalp | Lacerations, haematomas, depressed fractures; signs of base of skull fracture (periorbital bruising, Battle's sign, haemotympanum, CSF rhinorrhoea or otorrhoea); full eye examination including visual acuity, pupils and contact lenses |
| Maxillofacial | Midface mobility, malocclusion, step deformity of orbital rims, numbness in the infraorbital or mental nerve territory, nasal septal haematoma, dental injury |
| Cervical spine and neck | Midline tenderness, wounds penetrating platysma, haematoma, bruits, subcutaneous emphysema, laryngeal crepitus, tracheal position |
| Chest | Bruising, deformity, tenderness of ribs, sternum and clavicles; repeat auscultation; heart sounds |
| Abdomen | Seat belt marks, distension, tenderness, guarding; serial examination; evisceration |
| Perineum, rectum and vagina | Bruising, lacerations, urethral bleeding; rectal and vaginal examination when injury is suspected (open pelvic fracture) |
| Musculoskeletal | Deformity, swelling, open wounds, pulses and capillary refill, compartment syndrome, pelvic stability (one gentle assessment only) |
| Neurological | Repeat GCS and pupils, detailed motor and sensory examination of all limbs, spinal level |
| Skin and back | Wounds, burns, degloving, pressure areas |

Do not forget the patient's hands: an apparently minor finger or tendon injury, missed in a multiply injured patient, can cost a livelihood. For the plastic surgeon, careful documentation of facial nerve, parotid duct, hand tendon and digital nerve function at the secondary survey prevents permanent disability.`
        },
        {
          title: 'Adjuncts to the Secondary Survey',
          content: `Specialised investigations are performed only when the patient is haemodynamically stable or responding to resuscitation, and only when they will change management. They include CT of the head, cervical spine, chest, abdomen and pelvis (whole-body CT in high-energy trauma in centres where it is available), CT angiography, extremity radiographs, contrast urography or cystography, urethrography, oesophagoscopy and bronchoscopy, and transoesophageal echocardiography.

The radiology suite is a dangerous place for an unstable patient: monitoring is poor, staff are few and help is far away. The rule is that an unstable patient goes to theatre (or interventional radiology where available), not to the CT scanner. In many Nigerian centres CT requires payment before scanning and transport across the hospital campus; this delay must be anticipated and weighed against the patient's physiology.`
        },
        {
          title: 'The Tertiary Survey',
          content: `Missed injuries are common in multiply injured patients, particularly orthopaedic injuries of the hands and feet, spinal fractures, and injuries in patients who were intubated or intoxicated. A tertiary survey is a repeat full examination and review of all imaging, performed within about 24 hours of admission and again when the patient is awake and able to report pain. It is a formal, documented process, not a casual ward round, and it should be the responsibility of a named member of the admitting team. Many injuries described as missed are in fact injuries that became apparent later; the tertiary survey converts these from missed to delayed and minimises their impact.`
        }
      ]
    },
    {
      title: 'Definitive Care: Transfer and Damage Control',
      content: `Throughout the primary survey and resuscitation the team leader must ask whether the patient's needs exceed the hospital's capabilities. The decision to transfer is made early, from the mechanism, the physiology and the injuries already found, and it should not wait for a complete secondary survey or for tests that will not change the decision. Performing a CT scan in a hospital that cannot act on the result, while the patient bleeds, is a classic error.

Before transfer, stabilise as far as possible: secure the airway if there is any risk of deterioration on the journey (it is far harder to intubate in a moving vehicle), insert chest drains in patients with pneumothorax who are being ventilated or flown, establish reliable access, splint fractures, apply a pelvic binder, give tranexamic acid, and send blood and copies of all records and images. Doctor-to-doctor communication is essential. A structured format such as SBAR (situation, background, assessment, recommendation) or the ABC-SBAR used in ATLS helps ensure that the receiving surgeon knows the patient's state, what has been done, and what to expect.

Damage control surgery is a staged approach for patients who are physiologically exhausted. The aim of the first operation is to stop bleeding and contamination quickly, not to perform a complete anatomical repair. The patient is then resuscitated in intensive care until the lethal triad is corrected, and returns to theatre for definitive repair, usually within 24–48 hours.

Triggers for damage control include profound shock with ongoing transfusion, a core temperature below about 35 °C, pH below about 7.2, a base deficit worse than about minus 8 to minus 10 mmol/L, clinical coagulopathy (non-surgical oozing), high-energy blunt truncal injury, multiple penetrating cavity injuries, and injuries requiring time-consuming procedures. The decision should be made early, ideally in the first minutes of the operation, not after the patient has become cold and coagulopathic.`,
      subsections: [
        {
          title: 'Indications for Early Transfer',
          content: `Common reasons to transfer a patient to a centre with more resources include:

- Severe brain injury, a lateralising sign or a mass lesion on CT where there is no neurosurgeon.
- Spinal cord injury or unstable spinal fractures.
- Major thoracic injury needing cardiothoracic surgery, including suspected aortic injury.
- Unstable pelvic fractures needing angioembolisation or external fixation beyond local capability.
- Major burns, burns of special areas, and inhalational injury.
- Severe injuries in children, older adults and pregnant women where specialist care is lacking.
- Complex vascular, maxillofacial or open fractures with major soft tissue loss.

When transfer is impossible because of distance, insecurity, cost or lack of a receiving bed, the surgeon on the spot must perform the life-saving procedure. This is the reality in many Nigerian hospitals, and it is why every surgical trainee must be competent in chest drain insertion, damage control laparotomy, external fixation of the pelvis with a binder or simple frame, and emergency burr holes under guidance.`
        },
        {
          title: 'Phases of Damage Control',
          content: `The classical phases are:

| Phase | Location | Content |
| --- | --- | --- |
| Ground zero | Resuscitation room | Recognition, damage control resuscitation, rapid transfer to theatre |
| First phase | Theatre | Haemorrhage control (packing, ligation, shunts, splenectomy), contamination control (stapling or ligating bowel ends without anastomosis), temporary abdominal closure |
| Second phase | Intensive care | Rewarming, correction of acidosis and coagulopathy, ventilation, monitoring for abdominal compartment syndrome |
| Third phase | Theatre | Removal of packs, definitive repair, restoration of bowel continuity, abdominal closure |

Temporary abdominal closure (for example, a vacuum-pack technique or a sterile plastic bag sutured to the skin, the Bogota bag) prevents abdominal compartment syndrome and allows quick return to theatre. Damage control orthopaedics follows the same philosophy: external fixation of long-bone and pelvic fractures initially, with definitive internal fixation once physiology recovers. In plastic surgery terms, wounds are debrided and temporarily covered, with definitive reconstruction deferred until the patient and the wound bed are ready.`
        },
        {
          title: 'Resuscitative Thoracotomy',
          content: `Emergency department thoracotomy is a last-ditch procedure. Outcomes are best after penetrating chest injury, particularly isolated stab wounds to the heart with tamponade, in patients who lose signs of life shortly before or after arrival. Results after blunt trauma with prolonged absence of signs of life are very poor. The aims are to release tamponade, control cardiac or pulmonary haemorrhage, perform open cardiac massage, and cross-clamp the descending aorta. It should only be performed by trained clinicians with the capacity to proceed to definitive surgery, and staff safety from sharp injury must be considered.`
        }
      ]
    },
    {
      title: 'Special Groups: Children, Older Adults and Pregnancy',
      content: `The priorities of the primary survey are the same in every patient, but anatomy, physiology and the pattern of injury differ, and so do the pitfalls.`,
      subsections: [
        {
          title: 'Children',
          content: `Injury is a leading cause of death in children beyond infancy. Children have a large head relative to body size (more head injury), a large occiput that flexes the neck when supine (place padding under the shoulders to achieve a neutral position), a large tongue, a high and anterior larynx, and a short trachea (right main bronchus intubation is easy). Their compliant ribs transmit energy to the lungs and heart without fractures, so pulmonary contusion without rib fractures is common, and rib fractures in a child indicate very high energy. The solid organs are relatively large and less protected.

Children maintain blood pressure until late through tachycardia and vasoconstriction; hypotension indicates decompensated shock with a large loss of circulating volume (ATLS quotes more than 45%) and is a pre-arrest sign. In children aged 1–10 years, a commonly used lower limit of systolic pressure is 70 mmHg plus twice the age in years.

| Age group | Approximate heart rate (per min) | Lower limit of systolic pressure (mmHg) | Respiratory rate (per min) | Urine output (mL/kg/h) |
| --- | --- | --- | --- | --- |
| Infant (0–12 months) | 120–160 | 60 | Up to 60 | 2 |
| Toddler (1–2 years) | 100–150 | 70 | Up to 40 | 1.5 |
| Preschool (3–5 years) | 90–140 | 75 | Up to 35 | 1 |
| School age (6–12 years) | 80–120 | 80 | Up to 30 | 1 |
| Adolescent (13 years and over) | 60–100 | 90 | Up to 30 | 0.5 |

Estimate weight with a length-based tape (such as the Broselow tape) or an age-based formula, and use it for all drug and fluid doses. The ATLS approach is a warmed crystalloid bolus of 20 mL/kg, then early red cells at 10 mL/kg if there is no sustained response. Intraosseous access is used early when veins are not found. Most solid organ injuries in stable children are managed non-operatively in centres with appropriate monitoring and surgical backup. Child abuse must be considered when the history is inconsistent, the presentation delayed, or injuries are of different ages or in unusual sites.`
        },
        {
          title: 'Older Adults',
          content: `Falls from standing height are the commonest mechanism of serious injury in older adults, and they cause significant head, cervical spine, hip and chest injuries. Physiological reserve is reduced: cardiac output does not rise normally, beta-blockers and calcium channel blockers blunt the tachycardic response, and a blood pressure that would be normal in a young adult may represent shock in a patient whose usual pressure is high. Many trauma services treat a systolic pressure below about 110 mmHg in older adults as hypotension.

Anticoagulants and antiplatelet drugs greatly increase the risk and size of intracranial haemorrhage; ask about them in every older patient, check the clotting profile, and reverse anticoagulation promptly when there is significant bleeding. Brain atrophy allows a subdural haematoma to expand silently before symptoms appear, so maintain a low threshold for CT of the head. Rib fractures carry a mortality that rises steeply with age and number of fractures. Early involvement of senior clinicians and, where available, geriatricians improves outcome; discussions about goals of care should be honest and early.`
        },
        {
          title: 'Pregnancy',
          content: `Two patients are at risk, but the best treatment for the fetus is optimal resuscitation of the mother. Anatomical and physiological changes alter the presentation:

| Change | Clinical consequence |
| --- | --- |
| Uterus rises out of the pelvis after about 12 weeks and reaches the umbilicus at about 20 weeks | Uterus and fetus become vulnerable to direct injury; DPL site moves above the umbilicus |
| Aortocaval compression when supine after about 20 weeks | Supine hypotension; displace the uterus manually to the left or tilt the spine board 15–30 degrees to the left |
| Plasma volume rises by about 40–50% | Mother may lose 30% or more of blood volume before signs of shock appear; the fetus may be shocked first |
| Heart rate rises by about 10–15 beats per minute | Tachycardia is harder to interpret |
| Respiratory alkalosis, PaCO2 about 4 kPa (30 mmHg) | A normal-looking PaCO2 may indicate impending respiratory failure |
| Delayed gastric emptying | Early gastric decompression and high aspiration risk |
| Hypercoagulable state, raised fibrinogen | Normal-looking fibrinogen may represent consumption |

Assess the fetus after the maternal primary survey: fundal height, tenderness, contractions, vaginal bleeding or fluid, and fetal heart rate with cardiotocography where available. Placental abruption may follow seemingly minor blunt trauma and presents with abdominal pain, uterine tenderness, vaginal bleeding and fetal distress; continue monitoring for several hours. Give anti-D immunoglobulin to Rh-negative women after significant trauma; the Kleihauer–Betke test quantifies fetomaternal haemorrhage where available. Do not withhold necessary radiographs or CT because of pregnancy; shield and select imaging sensibly. In maternal cardiac arrest with a uterus at or above the umbilicus, perimortem caesarean delivery (resuscitative hysterotomy) should begin within about four minutes of arrest, primarily to improve maternal resuscitation. Domestic violence is a common cause of injury in pregnancy and should be asked about privately.`
        }
      ]
    },
    {
      title: 'Trauma Scoring, Outcomes and Prognosis',
      content: `Trauma scores allow audit, comparison between hospitals, research and, with caution, prognostication. No score should override clinical judgement in the individual patient.

| Score | Components | Notes |
| --- | --- | --- |
| Abbreviated Injury Scale (AIS) | Each injury graded 1 (minor) to 6 (currently unsurvivable) | Anatomical; requires full knowledge of injuries |
| Injury Severity Score (ISS) | Sum of the squares of the highest AIS in the three most severely injured of six body regions | Range 0–75; any AIS 6 scores 75; ISS over 15 defines major trauma |
| Revised Trauma Score (RTS) | GCS, systolic pressure, respiratory rate | Physiological; used in triage and outcome prediction |
| TRISS | Combines RTS, ISS, age and mechanism | Probability of survival; benchmark for unexpected outcomes |
| Kampala Trauma Score | Age, systolic pressure, respiratory rate, neurological status, number of serious injuries | Developed in Uganda for low-resource settings; easy to calculate at the bedside |

Outcome depends on the severity of injury, physiological reserve, the speed of definitive care and the quality of critical care. Head injury and haemorrhage account for most early deaths. In low- and middle-income countries the same injury carries a much higher mortality than in high-income countries, largely because of delays in reaching care, lack of prehospital services, delayed surgery and limited intensive care. Survivors often face prolonged disability, loss of income and catastrophic health expenditure, so rehabilitation, psychological support and social care belong to trauma care as much as resuscitation does. Morbidity and mortality review, ideally linked to a hospital trauma registry, is the most effective tool for improving local outcomes.`,
      subsections: [
        {
          title: 'Complications and Pitfalls of Initial Care',
          content: `Common, avoidable problems in the first hours include:

- Missed or delayed diagnosis of airway compromise, particularly in facial burns and neck haematomas.
- Failure to decompress a tension pneumothorax because the team waited for a radiograph.
- Over-reliance on blood pressure, so that compensated shock is recognised late.
- Excessive crystalloid infusion leading to dilutional coagulopathy, acidosis, pulmonary oedema and abdominal compartment syndrome.
- Hypothermia acquired in the emergency room, the corridor or the CT suite.
- Oesophageal intubation not recognised because capnography was not used.
- Urethral injury made worse by forced catheterisation.
- Hypoxia and hypotension in brain-injured patients during transfer.
- Missed injuries of the spine, hands, feet and perineum in patients who could not report pain.
- Pressure injuries from prolonged time on a spinal board.

Each of these is prevented by adherence to the sequence of the primary survey, continuous re-evaluation and a deliberate tertiary survey.`
        }
      ]
    },
    {
      title: 'Primary Trauma Care in Resource-Limited Settings',
      content: `The ATLS principles were developed in a high-income setting, but they translate well to resource-limited practice because the primary survey is essentially clinical. Courses designed for low-resource environments, such as the Primary Trauma Care course and the WHO and ICRC Basic Emergency Care course, emphasise the same ABCDE approach using equipment commonly available in district hospitals. The WHO has also published guidance on essential trauma care and trauma care checklists, which have been shown to improve the completion of key steps.

Practical adaptations that help in Nigerian hospitals include:

- A dedicated, stocked trauma bay with equipment checked daily, and a trauma box that can be carried to where the patient is.
- Emergency treatment before payment for life-threatening conditions, as required by the National Health Act 2014 and, for gunshot victims, by the Compulsory Treatment and Care for Victims of Gunshots Act 2017; deposits for blood, drugs and imaging should never delay resuscitation of the dying.
- Clinical diagnosis of tension pneumothorax, haemothorax and tamponade, with chest drains inserted by any trained doctor.
- Diagnostic peritoneal lavage or repeated clinical examination where FAST or CT is unavailable, and early laparotomy for the unstable patient with abdominal signs.
- Improvised pelvic binders from bed sheets, splints from cardboard or wood, and tourniquets that are wide and windlass-tightened rather than thin cords.
- Fluid warmed in a warm water bath when warming devices are lacking, and blankets to cover patients in the corridor.
- A walking donor panel and a whole blood strategy where component therapy is unavailable.
- Tranexamic acid given early to every bleeding trauma patient within three hours of injury.
- Simple trauma registers and regular morbidity and mortality meetings.`,
      subsections: [
        {
          title: 'Prehospital Care and Systems',
          content: `Most injured Nigerians reach hospital without trained prehospital care. Lay first responder training, which teaches bystanders, commercial drivers and motorcycle riders to call for help, position the unconscious casualty, control bleeding with pressure and move the patient safely, has been piloted in several African countries and is a cheap way to address the first and second peaks of death. Road safety measures, including helmet use, seat belts, speed control and enforcement against drink driving, remain the most effective interventions overall, because the first peak of trauma death can only be prevented by preventing the injury.

Hospitals should also plan for violence-related injuries, including gunshot wounds from armed robbery, banditry and communal conflict. Staff should know the legal reporting requirements, and patients with gunshot wounds must receive emergency treatment without delay for police reports, as federal law now requires.`
        },
        {
          title: 'A Practical Algorithm for the Junior Resident',
          content: `On arrival of a seriously injured patient, work through this sequence aloud:

1. Ensure your own safety and wear personal protective equipment.
2. Call for help early and assign tasks to whoever is present.
3. Control any catastrophic external bleeding with pressure or a tourniquet.
4. Assess and secure the airway with cervical spine protection; give high-flow oxygen.
5. Examine the chest and treat tension pneumothorax, open pneumothorax and massive haemothorax at once.
6. Assess circulation, insert two large-bore cannulae, send blood, start warmed fluid or blood, apply a pelvic binder and splint fractures.
7. Give tranexamic acid if bleeding is suspected within three hours of injury.
8. Check GCS, pupils and glucose, and protect the brain from hypoxia and hypotension.
9. Expose fully, log roll, then cover and keep the patient warm.
10. Use adjuncts: monitoring, gas with lactate, chest and pelvic radiographs, eFAST, catheter and gastric tube if safe.
11. Re-evaluate, decide early on theatre or transfer, and communicate with seniors.
12. Perform the secondary survey only when the patient is stable, then plan a tertiary survey.`
        }
      ]
    }
  ],
  keyPoints: [
    `The primary survey treats the greatest threat to life first, in the order that injuries kill: catastrophic haemorrhage, airway, breathing, circulation, disability and exposure.`,
    `Treat as you find, re-evaluate after every intervention, and return to A whenever the patient deteriorates.`,
    `A patient who answers a question clearly has a patent airway, adequate ventilation and cerebral perfusion for now; an agitated patient is hypoxic until proven otherwise.`,
    `A definitive airway is a cuffed tube in the trachea; indications include GCS of 8 or less, inability to protect or maintain the airway, and failure of oxygenation or ventilation.`,
    `Tension pneumothorax is a clinical diagnosis treated by immediate decompression, in adults at the fourth or fifth intercostal space anterior to the midaxillary line, followed by a chest drain.`,
    `Shocked trauma patients are bleeding until proven otherwise; look on the floor and in four more places: chest, abdomen, pelvis and long bones.`,
    `Blood pressure falls late; tachycardia, narrow pulse pressure, cool peripheries, rising lactate and base deficit reveal compensated shock.`,
    `Damage control resuscitation means haemorrhage control, permissive hypotension (except in brain injury), early balanced blood products, limited crystalloid, tranexamic acid within 3 hours, and correction of hypothermia, acidosis, coagulopathy and hypocalcaemia.`,
    `The response to the first fluid bolus (rapid, transient or none) is more useful than the initial class of shock in deciding the need for blood and surgery.`,
    `Hypoxia and hypotension double the damage of brain injury; maintain oxygenation, normocapnia and an adequate systolic pressure.`,
    `Adjuncts (chest and pelvic radiographs, eFAST, gas, catheter, gastric tube) refine the primary survey but must never delay theatre or transfer.`,
    `The secondary survey (AMPLE plus head-to-toe and back) begins only when resuscitation is under way, and a tertiary survey within 24 hours reduces missed injuries.`,
    `An unstable patient goes to theatre, not to the CT scanner.`,
    `Children, older adults and pregnant women follow the same priorities, but their physiology hides shock in different ways.`
  ],
  examTips: [
    `When a vignette describes shock with unilateral absent breath sounds, choose immediate decompression or drain, never a chest radiograph first; examiners deliberately include imaging as a distractor.`,
    `Learn the ATLS classes of haemorrhagic shock as a table, including blood loss percentage, heart rate, blood pressure, pulse pressure, urine output, mental state and base deficit.`,
    `Know the indications for thoracotomy in haemothorax (about 1,500 mL initially, about 200 mL/h for 2–4 hours, or ongoing transfusion requirement) and the six immediately life-threatening chest injuries.`,
    `Be ready to calculate a GCS from a described patient and to state its components separately; know that GCS of 8 or less is an indication for a definitive airway.`,
    `Know the contraindications to urethral catheterisation and to nasal tubes, and the routes to use instead (suprapubic catheter after urethrogram, orogastric tube).`,
    `For questions on special groups, remember 20 mL/kg crystalloid then 10 mL/kg red cells in children, left uterine displacement in pregnancy after 20 weeks, and beta-blockade masking tachycardia in older adults.`,
    `Quote evidence by name where relevant: CRASH-2 for tranexamic acid timing and PROPPR for 1:1:1 transfusion ratios.`
  ],
  clinicalPearls: [
    `Ask the patient their name as you approach the trolley: the answer tells you about A, B, C and D in ten seconds.`,
    `A cold, tachycardic trauma patient is bleeding; a warm, bradycardic, hypotensive patient with flaccid limbs may have neurogenic shock, but exclude bleeding first because the two often coexist.`,
    `Put the pelvic binder over the greater trochanters, not the iliac crests, and do not repeatedly spring a pelvis you already suspect is broken.`,
    `If the patient deteriorates after intubation and positive pressure ventilation, think of tension pneumothorax, tube displacement or obstruction, and hypovolaemia unmasked by induction drugs.`,
    `In a scalp laceration bleeding briskly in a child, a few rapid full-thickness sutures in the resuscitation room may save more blood than the transfusion that follows.`,
    `Pulse oximetry on a shut-down patient may show nothing or nonsense; look at the patient, feel the peripheries and check a gas.`,
    `Write down and hand over what was not done: a postponed secondary survey or an unexamined back is the source of tomorrow's missed injury.`,
    `In pregnancy the fetus is the first to signal maternal hypovolaemia; fetal tachycardia or distress may precede any change in the mother's vital signs.`
  ],
  commonMistakes: [
    `Being distracted by a dramatic limb injury or facial wound and missing the airway problem or hidden haemorrhage behind it.`,
    `Waiting for a chest radiograph to confirm a tension pneumothorax in a shocked patient.`,
    `Taking a normal blood pressure as proof of adequate perfusion in a young adult, a child, a pregnant woman or a patient on beta-blockers.`,
    `Pouring in several litres of cold crystalloid instead of moving early to warmed blood products and haemorrhage control.`,
    `Sending an unstable patient to the CT scanner, or delaying a needed transfer to obtain imaging that the receiving centre will repeat.`,
    `Attributing a reduced conscious level to alcohol or drugs before excluding hypoxia, hypotension, hypoglycaemia and head injury.`,
    `Inserting a urethral catheter despite blood at the meatus, or a nasogastric tube in a patient with signs of a base of skull fracture.`,
    `Allowing the patient to become hypothermic during prolonged exposure in a cold room or corridor.`,
    `Omitting the log roll, the perineum and the hands, and failing to arrange a tertiary survey.`
  ],
  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on early assessment and management of trauma.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Critical Care. 2023;27:80.`,
    `Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.`,
    `Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma (NEXUS). N Engl J Med. 2000;343(2):94–99.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `Baker SP, O'Neill B, Haddon W, Long WB. The Injury Severity Score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187–196.`,
    `National Institute for Health and Care Excellence. Major trauma: assessment and initial management (NICE guideline NG39). London: NICE; 2016.`,
    `World Health Organization. Global Status Report on Road Safety 2023. Geneva: WHO; 2023.`
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in after a collision with a bus. He is groaning, with snoring respiration and blood in the mouth. His left thigh is deformed but not bleeding externally. Pulse 124/min, BP 100/70 mmHg, SpO2 88% on air. What is the first action?`,
      options: [
        `Apply a traction splint to the left thigh`,
        `Perform a jaw thrust with suction and give high-flow oxygen while holding the neck in line`,
        `Insert two large-bore cannulae and give 1 L of warmed crystalloid`,
        `Obtain a chest radiograph to look for a pneumothorax`,
        `Calculate his Glasgow Coma Scale and examine the pupils`
      ],
      correctAnswer: 1,
      explanation: `Snoring and blood in the mouth indicate partial airway obstruction, and with no catastrophic external bleeding the airway is the first priority. A jaw thrust with suction and high-flow oxygen, with in-line stabilisation, is the immediate treatment. Cannulation and fluid belong to C and can be done at the same time by another team member, but not instead of airway care. Splinting the femur, a chest radiograph and the GCS come later in the sequence. Assessing the deformed thigh first is the classic distracting-injury error.`
    },
    {
      id: 'q2',
      question: `A 35-year-old man is stabbed in the right chest. He is breathless, with RR 36/min, pulse 132/min, BP 78/50 mmHg, distended neck veins, absent breath sounds and hyperresonance on the right. A portable radiograph is being brought. What should be done now?`,
      options: [
        `Wait for the chest radiograph to confirm the diagnosis`,
        `Perform eFAST to look for pericardial fluid`,
        `Perform pericardiocentesis`,
        `Decompress the right chest immediately and then insert a chest drain`,
        `Intubate and ventilate before any chest intervention`
      ],
      correctAnswer: 3,
      explanation: `Shock, distended neck veins, absent breath sounds and hyperresonance on one side is a tension pneumothorax, a clinical diagnosis requiring immediate decompression followed by a chest drain. Waiting for a radiograph wastes minutes he may not have. Tamponade also causes shock with distended neck veins, but breath sounds would be present and percussion normal, so eFAST and pericardiocentesis are not the first step here. Positive pressure ventilation before decompression would increase intrapleural pressure and may precipitate arrest.`
    },
    {
      id: 'q3',
      question: `In an obese adult with a clinical tension pneumothorax, ATLS (10th edition) recommends needle decompression at which site?`,
      options: [
        `Fourth or fifth intercostal space just anterior to the midaxillary line`,
        `Second intercostal space in the midclavicular line`,
        `Seventh intercostal space in the posterior axillary line`,
        `Subxiphoid approach directed towards the left shoulder`,
        `Second intercostal space just lateral to the sternal edge`
      ],
      correctAnswer: 0,
      explanation: `Studies of chest wall thickness showed that a standard cannula often fails to reach the pleura at the second intercostal space in the midclavicular line, particularly in muscular or obese adults, so ATLS 10th edition moved the adult site to the fourth or fifth space anterior to the midaxillary line. The second space midclavicular remains acceptable in children. A low posterior site risks diaphragm and abdominal organs, the subxiphoid route is for pericardiocentesis, and a parasternal puncture risks the internal thoracic vessels.`
    },
    {
      id: 'q4',
      question: `A 40-year-old woman is crushed by a lorry. After two cannulae and 1 L of warmed crystalloid her pulse falls from 130 to 98/min and BP rises to 112/74 mmHg, but 15 minutes later pulse is 128/min and BP 86/60 mmHg. Chest and pelvic radiographs are normal; FAST shows fluid in Morison's pouch. What is the best next step?`,
      options: [
        `Give a further 2 L of crystalloid and repeat FAST`,
        `Arrange contrast-enhanced CT of the abdomen`,
        `Start an inotrope infusion to support her blood pressure`,
        `Admit to the ward for serial abdominal examination`,
        `Activate the massive transfusion protocol and proceed to laparotomy`
      ],
      correctAnswer: 4,
      explanation: `She is a transient responder with a positive FAST: she is bleeding into the abdomen and needs blood and surgical haemostasis now. More crystalloid dilutes clotting factors and worsens acidosis and hypothermia. CT is for stable patients; sending a transient responder to the scanner risks arrest away from help. Inotropes do not treat hypovolaemia and mask ongoing loss. Ward observation is for stable patients being managed non-operatively, which she is not.`
    },
    {
      id: 'q5',
      question: `A previously healthy 25-year-old man has a pulse of 125/min, BP 105/90 mmHg, RR 26/min, reduced urine output and is anxious and confused. Base deficit is minus 8 mmol/L. Which ATLS class of haemorrhagic shock best fits, and approximately what proportion of blood volume has he lost?`,
      options: [
        `Class I, up to 15%`,
        `Class II, 15–30%`,
        `Class III, 31–40%`,
        `Class IV, over 40%`,
        `Not shock; the systolic pressure is normal`
      ],
      correctAnswer: 2,
      explanation: `Tachycardia, a narrowed pulse pressure, raised respiratory rate, reduced urine output, confusion and a base deficit between minus 6 and minus 10 fit Class III, with about 31–40% loss, and he needs blood. The systolic pressure may still be near normal in Class III, so ruling out shock on systolic pressure alone is a dangerous error. Class II does not usually cause confusion or oliguria. Class IV produces marked hypotension, minimal urine and a base deficit worse than minus 10.`
    },
    {
      id: 'q6',
      question: `A 32-year-old man arrives 90 minutes after a road crash with a pelvic fracture and a positive FAST. He is hypotensive and theatre is being prepared. Regarding tranexamic acid, what is the most appropriate action?`,
      options: [
        `Give 1 g intravenously over 10 minutes now, followed by 1 g over 8 hours`,
        `Withhold it because he arrived more than one hour after injury`,
        `Give it only if the laboratory INR is above 1.5`,
        `Give 1 g intramuscularly as a single dose`,
        `Give it only after surgical haemostasis to prevent rebleeding`
      ],
      correctAnswer: 0,
      explanation: `CRASH-2 showed that tranexamic acid reduces bleeding deaths when started within three hours of injury, with the greatest benefit in the first hour; at 90 minutes he is still within the window. The regimen is 1 g intravenously over 10 minutes, then 1 g over 8 hours. Waiting for an abnormal INR delays treatment, since conventional tests underestimate traumatic coagulopathy. Intramuscular use was not the trial route, and delaying until after haemostasis loses the early benefit and risks crossing the three-hour limit.`
    },
    {
      id: 'q7',
      question: `A 22-year-old man has been shot in the abdomen. Pulse 130/min, BP 76/40 mmHg. He has no head injury. The theatre is ready in 10 minutes. Which resuscitation target is most appropriate until surgical control of bleeding?`,
      options: [
        `Systolic pressure of at least 120 mmHg using crystalloid boluses`,
        `Mean arterial pressure of at least 80 mmHg using noradrenaline`,
        `Systolic pressure of about 80–90 mmHg using blood products`,
        `Normal heart rate before transfer to theatre`,
        `Urine output of 1 mL/kg/h before surgery`
      ],
      correctAnswer: 2,
      explanation: `In penetrating torso injury without brain injury, permissive hypotension with a systolic target of about 80–90 mmHg, achieved mainly with blood products, limits clot disruption and dilution until bleeding is controlled. A normal or high pressure from crystalloid increases bleeding and coagulopathy. A mean pressure of at least 80 mmHg is the target in severe brain injury, not here, and vasopressors do not treat haemorrhage. Waiting for a normal heart rate or urine output before surgery delays definitive control.`
    },
    {
      id: 'q8',
      question: `A 19-year-old man has a GCS of 7 (E1 V2 M4) after a motorcycle crash. He is breathing spontaneously with SpO2 95% on a non-rebreather mask. Pulse 96/min, BP 128/80 mmHg. What is the most appropriate airway management?`,
      options: [
        `Insert a nasopharyngeal airway and continue high-flow oxygen`,
        `Insert a laryngeal mask airway`,
        `Perform surgical cricothyroidotomy`,
        `Observe and repeat the GCS in 15 minutes`,
        `Rapid sequence intubation with manual in-line stabilisation`
      ],
      correctAnswer: 4,
      explanation: `A GCS of 8 or less is an indication for a definitive airway because airway reflexes are unreliable and secondary brain injury from hypoxia and hypercarbia must be prevented. Rapid sequence intubation with manual in-line stabilisation is the standard. A nasopharyngeal airway is unwise with a possible base of skull fracture and does not protect against aspiration. A laryngeal mask is a rescue device. Cricothyroidotomy is for failed intubation and oxygenation, and observation risks aspiration and secondary injury.`
    },
    {
      id: 'q9',
      question: `A 30-year-old woman with severe facial burns and stridor cannot be intubated after two attempts. Bag-mask and laryngeal mask ventilation fail and SpO2 is 70% and falling. What is the next step?`,
      options: [
        `Third attempt at intubation with a smaller tube`,
        `Surgical cricothyroidotomy using a scalpel, bougie and cuffed tube`,
        `Needle cricothyroidotomy with jet insufflation as definitive management`,
        `Formal tracheostomy in theatre`,
        `Wake her up and allow spontaneous breathing to return`
      ],
      correctAnswer: 1,
      explanation: `This is a cannot intubate, cannot oxygenate situation, and an immediate surgical airway is required; in adults surgical cricothyroidotomy (scalpel, bougie, cuffed tube) is the technique of choice. Further intubation attempts worsen oedema and waste time. Needle cricothyroidotomy is preferred in young children and oxygenates only temporarily. Formal tracheostomy is too slow during desaturation. Waking her is not realistic when the airway is obstructed by burn oedema and saturation is falling.`
    },
    {
      id: 'q10',
      question: `A 6-year-old boy is hit by a car. He has no sustained airway or breathing problem, but is tachycardic and cool after a 20 mL/kg warmed crystalloid bolus. He weighs about 20 kg. What should be given next?`,
      options: [
        `A further 60 mL/kg of crystalloid over 30 minutes`,
        `5% dextrose 20 mL/kg to correct hypoglycaemia`,
        `Albumin 4.5% 40 mL/kg`,
        `Red cells 10 mL/kg (about 200 mL) and urgent surgical review`,
        `Fresh frozen plasma alone 20 mL/kg`
      ],
      correctAnswer: 3,
      explanation: `ATLS advises a 20 mL/kg warmed crystalloid bolus in injured children, then early red cells at 10 mL/kg if there is no sustained response, together with a search for and control of the bleeding source. Large crystalloid volumes cause dilutional coagulopathy. Dextrose is hypotonic once metabolised and is not a resuscitation fluid; glucose is checked and corrected separately. Albumin has no proven advantage. Plasma alone does not restore oxygen-carrying capacity and is given as part of balanced products.`
    },
    {
      id: 'q11',
      question: `A 45-year-old man has a pelvic fracture after a road crash. There is blood at the urethral meatus and a scrotal haematoma. He needs his urine output monitored. What is the most appropriate step?`,
      options: [
        `Insert a 16 Fr urethral catheter with plenty of lubricant`,
        `Insert a coudé-tip urethral catheter`,
        `Retrograde urethrogram, then suprapubic catheter if a urethral injury is shown`,
        `Rely on clinical signs and do not monitor urine output`,
        `Perform a rectal examination and, if the prostate is normal, insert a urethral catheter`
      ],
      correctAnswer: 2,
      explanation: `Blood at the meatus and scrotal haematoma with a pelvic fracture suggest urethral injury. A retrograde urethrogram should precede any attempt at catheterisation, and if injury is confirmed (or imaging unavailable while the bladder needs drainage), a suprapubic catheter is placed. Blind urethral catheterisation of any type may convert a partial tear into a complete one. A normal rectal examination does not exclude urethral injury and is unreliable. Abandoning urine output monitoring removes an important perfusion guide.`
    },
    {
      id: 'q12',
      question: `A 50-year-old woman has a motor response of extension to pain, makes incomprehensible sounds, and opens her eyes to pressure. What is her Glasgow Coma Scale score?`,
      options: [
        `GCS 6 (E2 V2 M2)`,
        `GCS 7 (E2 V3 M2)`,
        `GCS 5 (E1 V2 M2)`,
        `GCS 8 (E2 V2 M4)`,
        `GCS 6 (E3 V1 M2)`
      ],
      correctAnswer: 0,
      explanation: `Eye opening to pressure scores 2, incomprehensible sounds score 2 and extension (decerebrate posturing) scores 2, giving a total of 6. Inappropriate words would score 3 verbally, not 2. No eye opening would be 1. A motor score of 4 is normal flexion or withdrawal, not extension. A GCS of 6 indicates severe brain injury requiring a definitive airway and urgent neurosurgical assessment, so the components must be recorded separately as well as the total.`
    },
    {
      id: 'q13',
      question: `A 23-year-old man is assaulted with a plank. He talked on arrival but over 30 minutes his GCS falls from 14 to 9, and his right pupil becomes dilated and sluggish. BP 168/90 mmHg, pulse 54/min. After securing the airway, what is the most appropriate immediate management?`,
      options: [
        `Lumbar puncture to measure CSF pressure`,
        `Permissive hypotension with a systolic target of 80 mmHg`,
        `High-dose methylprednisolone infusion`,
        `Ventilate to normocapnia, give mannitol or hypertonic saline, and arrange urgent CT and neurosurgery`,
        `Admit to the ward and repeat the GCS hourly`
      ],
      correctAnswer: 3,
      explanation: `A lucid interval, falling GCS, a dilated ipsilateral pupil and Cushing's response suggest an expanding extradural haematoma with herniation. After intubation, ventilate to normocapnia (brief hyperventilation only as a bridge), give hyperosmolar therapy, keep head-up and arrange immediate CT and evacuation. Lumbar puncture can cause coning. Permissive hypotension is contraindicated in brain injury. Steroids increase mortality in head injury (CRASH trial). Ward observation wastes the narrow window for surgery.`
    },
    {
      id: 'q14',
      question: `A 26-year-old has a haemothorax after a gunshot wound. A 32 Fr chest drain drains 600 mL immediately. Over the next 3 hours it drains about 250 mL each hour; he needs repeated transfusion to maintain a BP of 90 mmHg systolic. What is the best management?`,
      options: [
        `Insert a second chest drain`,
        `Urgent thoracotomy`,
        `Clamp the chest drain to tamponade the bleeding`,
        `Continue transfusion and repeat the chest radiograph in 6 hours`,
        `CT angiography of the chest before deciding`
      ],
      correctAnswer: 1,
      explanation: `Although the initial drainage was below 1,500 mL, continued drainage of about 200 mL/h or more for 2–4 hours and an ongoing need for transfusion are indications for thoracotomy. A second drain does not stop arterial bleeding. Clamping the drain risks tension haemothorax and does not stop bleeding. Continuing transfusion and waiting allows coagulopathy and hypothermia to develop. CT angiography in a patient requiring repeated transfusion delays surgery and takes him away from help.`
    },
    {
      id: 'q15',
      question: `A 31-year-old woman, 32 weeks pregnant, is brought in on a spinal board after a car crash. She is pale, pulse 118/min, BP 84/52 mmHg. Airway and breathing are satisfactory. What is the most important immediate step to improve her circulation?`,
      options: [
        `Urgent caesarean section to deliver the fetus`,
        `Cardiotocography to assess the fetus`,
        `Give anti-D immunoglobulin`,
        `Order a pelvic radiograph`,
        `Manual displacement of the uterus to the left, or tilt the board 15–30 degrees to the left, with two large-bore cannulae`
      ],
      correctAnswer: 4,
      explanation: `After 20 weeks the supine uterus compresses the inferior vena cava and reduces venous return, so the first circulatory step is left uterine displacement or tilting the spine board, together with large-bore access and resuscitation. Caesarean section is not the first measure in a mother with a pulse; perimortem delivery is for cardiac arrest. Cardiotocography follows the maternal primary survey. Anti-D is given later if she is Rh-negative. A pelvic radiograph is an adjunct, not an immediate circulatory intervention.`
    },
    {
      id: 'q16',
      question: `A 72-year-old man on a beta-blocker and warfarin fell down three steps. He is alert, pulse 72/min, BP 112/70 mmHg (usual BP about 160/90 mmHg), and has a scalp haematoma. Which statement best guides management?`,
      options: [
        `His heart rate of 72/min excludes significant blood loss`,
        `He can be discharged if his GCS remains 15 for one hour`,
        `CT is unnecessary because the fall was from a low height`,
        `His blood pressure may represent relative hypotension; check INR and perform CT of the head, reversing anticoagulation if there is bleeding`,
        `Permissive hypotension with a systolic target of 80 mmHg is appropriate`
      ],
      correctAnswer: 3,
      explanation: `Beta-blockade blunts tachycardia, so a normal heart rate does not exclude haemorrhage, and a pressure of 112 mmHg may be relative hypotension in a man whose usual pressure is 160. Anticoagulation greatly increases the risk of intracranial bleeding even after minor falls, so check the INR, obtain CT of the head and reverse warfarin promptly if bleeding is found. Early discharge and avoiding CT are unsafe. Permissive hypotension is inappropriate with possible brain injury and in chronically hypertensive older adults.`
    },
    {
      id: 'q17',
      question: `A 24-year-old man has a stab wound just left of the sternum. Pulse 130/min, BP 80/60 mmHg, raised jugular venous pressure, quiet heart sounds and equal breath sounds. FAST shows pericardial fluid. Theatre is available. What is the definitive management?`,
      options: [
        `Bilateral chest drains`,
        `Urgent sternotomy or thoracotomy to relieve tamponade and repair the heart`,
        `Repeated pericardiocentesis as definitive treatment`,
        `CT of the chest to define the injury`,
        `Admit to intensive care with inotropes`
      ],
      correctAnswer: 1,
      explanation: `Beck's triad with pericardial fluid on FAST after a precordial stab wound indicates cardiac tamponade from a cardiac injury; the definitive treatment is urgent surgical exploration with repair. Pericardiocentesis may buy time when surgery is not immediately available but is not definitive, and clotted blood often cannot be aspirated. Chest drains treat pleural collections, and breath sounds are equal. CT delays surgery in an unstable patient, and inotropes cannot overcome mechanical compression.`
    },
    {
      id: 'q18',
      question: `A 38-year-old man is crushed between two vehicles. He is hypotensive, the chest radiograph is clear, FAST is negative, and the pelvic radiograph shows an open-book pelvic fracture. What is the most important immediate intervention?`,
      options: [
        `Laparotomy to exclude intra-abdominal bleeding`,
        `Examine pelvic stability repeatedly to assess progression`,
        `Open reduction and internal fixation of the pelvis tonight`,
        `CT of the abdomen and pelvis before any intervention`,
        `Apply a pelvic binder centred over the greater trochanters and give blood`
      ],
      correctAnswer: 4,
      explanation: `With a clear chest and negative FAST, the open-book pelvic fracture is the probable source of shock. A pelvic binder over the greater trochanters reduces pelvic volume and venous bleeding, while blood products are given and angioembolisation or preperitoneal packing is arranged. A non-therapeutic laparotomy may worsen pelvic bleeding by releasing tamponade. Repeated springing dislodges clots. Internal fixation is a definitive procedure after physiological recovery. CT is for patients who respond to resuscitation.`
    },
    {
      id: 'q19',
      question: `A 34-year-old man who fell from a tree is hypotensive with warm peripheries, a pulse of 52/min, flaccid paralysis of all four limbs and diaphragmatic breathing. Chest and pelvic radiographs and FAST are normal. What is the most likely cause of his hypotension?`,
      options: [
        `Neurogenic shock from a cervical spinal cord injury`,
        `Spinal shock`,
        `Tension pneumothorax`,
        `Class IV haemorrhagic shock`,
        `Cardiac tamponade`
      ],
      correctAnswer: 0,
      explanation: `Hypotension with bradycardia and warm peripheries after injury above about T6 indicates neurogenic shock, caused by loss of sympathetic tone. Diaphragmatic breathing and tetraplegia point to a cervical injury. Spinal shock is the loss of cord reflexes below the injury and is not a haemodynamic state. Tension pneumothorax and tamponade would cause raised venous pressure and abnormal imaging or FAST. Haemorrhagic shock causes tachycardia and cold peripheries, and the bleeding spaces have been checked, though occult bleeding must still be watched for.`
    },
    {
      id: 'q20',
      question: `A 29-year-old man has a femoral shaft fracture and a GCS of 15 after a crash. He has been resuscitated and is now stable. During the secondary survey, which finding most strongly indicates the need to avoid a nasogastric tube?`,
      options: [
        `Abdominal distension after bag-mask ventilation`,
        `Recent meal two hours before injury`,
        `Bilateral periorbital bruising and clear fluid from the nose`,
        `Tenderness over the lower ribs`,
        `A history of peptic ulcer disease`
      ],
      correctAnswer: 2,
      explanation: `Bilateral periorbital (raccoon) bruising and clear nasal discharge suggest an anterior cranial fossa fracture with CSF rhinorrhoea, in which a nasogastric tube could pass through the cribriform plate into the cranial cavity. The orogastric route should be used. Gastric distension after bag-mask ventilation and a recent meal are reasons to decompress the stomach, not to avoid a tube. Lower rib tenderness suggests liver or spleen injury but does not contraindicate a nasal tube, nor does peptic ulcer disease.`
    },
    {
      id: 'q21',
      question: `A 40-year-old man is admitted after a crash with a liver laceration managed non-operatively. He was intubated in the emergency department and extubated the next morning. Which practice best reduces the risk of missed injuries?`,
      options: [
        `Repeat whole-body CT every 24 hours`,
        `Rely on the emergency department secondary survey as complete`,
        `Examine only areas where the patient now complains of pain`,
        `Review only the radiology reports and not the images`,
        `A documented tertiary survey within 24 hours, repeated now he is awake, with review of all imaging`
      ],
      correctAnswer: 4,
      explanation: `Patients who were intubated or distracted during resuscitation are at high risk of missed injuries, especially of the hands, feet and spine. A formal tertiary survey within 24 hours, repeated when the patient can communicate, with review of all images, detects injuries that were not apparent earlier. Repeated whole-body CT exposes him to radiation without replacing examination. Assuming the emergency secondary survey was complete, examining only painful areas or reading reports alone are common causes of missed injury.`
    },
    {
      id: 'q22',
      question: `A 4-year-old girl is hit by a motorcycle. She is drowsy, cool and tachycardic. Two attempts at peripheral cannulation have failed in 90 seconds. What is the most appropriate next step for vascular access?`,
      options: [
        `Continue attempting peripheral cannulation until successful`,
        `Insert a subclavian central venous line`,
        `Insert an intraosseous needle into the proximal tibia`,
        `Give fluids orally until access is obtained`,
        `Insert a nasogastric tube and give fluid by that route`
      ],
      correctAnswer: 2,
      explanation: `In a shocked child, if peripheral access is not achieved quickly, intraosseous access in the proximal tibia (anteromedial surface below the tibial tuberosity) is rapid, safe and accepts fluids, blood and drugs. Prolonged attempts at peripheral cannulation delay resuscitation. Subclavian lines are difficult, slow and risky in children in the resuscitation room. Oral and nasogastric fluids are inappropriate in a drowsy child with haemorrhagic shock who may need theatre and has a high risk of aspiration.`
    },
    {
      id: 'q23',
      question: `A 33-year-old man is haemodynamically unstable after a road crash in a general hospital with no CT scanner or ultrasound. He has abdominal bruising, a clear chest radiograph and a normal pelvic radiograph. Which investigation is most useful to decide on laparotomy?`,
      options: [
        `Diagnostic peritoneal lavage`,
        `Transfer for CT before any decision`,
        `Serial haemoglobin measurement every 6 hours`,
        `Erect abdominal radiograph`,
        `Serum amylase`
      ],
      correctAnswer: 0,
      explanation: `In an unstable patient with suspected abdominal bleeding where ultrasound is unavailable, diagnostic peritoneal lavage is rapid and sensitive; aspiration of gross blood or enteric content indicates laparotomy. Transfer for CT in an unstable patient is dangerous and delays control of bleeding. Haemoglobin falls slowly after acute bleeding and serial measurements waste time. An erect radiograph cannot be obtained safely in an unstable patient and is insensitive for blood. Amylase is non-specific and does not show bleeding.`
    },
    {
      id: 'q24',
      question: `A 27-year-old man with a gunshot wound to the abdomen is in the theatre. After 40 minutes his core temperature is 34.2 °C, pH 7.12, base deficit minus 12 mmol/L, and there is diffuse oozing from all raw surfaces. He has liver and colonic injuries. What is the best surgical strategy?`,
      options: [
        `Formal hepatic resection and primary colonic anastomosis now`,
        `Close the abdomen primarily and return to the ward`,
        `Defer all surgery until the coagulopathy is corrected with plasma`,
        `Damage control: pack the liver, staple off the colon without anastomosis, temporary abdominal closure and intensive care`,
        `Right hemicolectomy with ileocolic anastomosis and drain`
      ],
      correctAnswer: 3,
      explanation: `Hypothermia, acidosis and coagulopathy (the lethal triad) are present, so the operation must be abbreviated: control bleeding by perihepatic packing and contamination by stapling or ligating the bowel, leave the abdomen temporarily closed, and resuscitate in intensive care before definitive repair. Prolonged definitive procedures such as resection or anastomosis in a coagulopathic patient have high mortality and leak rates. Primary closure risks abdominal compartment syndrome. Stopping surgery entirely leaves bleeding and contamination uncontrolled.`
    },
    {
      id: 'q25',
      question: `A 36-year-old man arrives with bleeding from a machete wound of the upper arm. Bright red blood is spurting through soaked dressings despite firm direct pressure. He is talking. What is the first priority?`,
      options: [
        `Intubate to protect his airway before treating the limb`,
        `Apply an arterial tourniquet proximal to the wound and record the time`,
        `Obtain an angiogram of the upper limb`,
        `Explore and ligate the vessel in the resuscitation room under local anaesthetic`,
        `Insert two cannulae and give 2 L of crystalloid before addressing the wound`
      ],
      correctAnswer: 1,
      explanation: `Catastrophic external haemorrhage that continues despite direct pressure takes precedence even before airway in the xABCDE approach, and a tourniquet applied proximal to the wound and tightened until bleeding stops is the quickest effective control. The time of application is recorded. He is talking, so his airway is patent and intubation is not indicated. Angiography and exploration are later steps in theatre. Large crystalloid volumes without stopping the bleeding worsen dilution and coagulopathy.`
    }
  ]
};

export default article;
