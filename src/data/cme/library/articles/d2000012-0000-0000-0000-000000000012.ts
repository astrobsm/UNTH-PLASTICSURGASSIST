import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Basic and Advanced Trauma Life Support: Initial Assessment and Resuscitation of the Injured Patient',

  overview: `A young man is brought into the emergency room by a commercial motorcyclist's passengers after a crash on the Enugu–Onitsha expressway. He is pale, restless and breathing fast; his right thigh is swollen and deformed and there is blood on his scalp. Within the first few minutes the doctor who receives him must decide, often alone and often at night, what is about to kill him and in what order to deal with it. That decision is the subject of this lecture.

**Trauma life support** is the organised, priority-driven approach to the injured patient that begins at the scene and continues until definitive care. **Basic trauma life support** describes the care any trained first responder can give with minimal equipment: making the scene safe, calling for help, stopping external bleeding, opening and protecting the airway, supporting breathing, restricting spinal movement where appropriate, keeping the patient warm and getting them quickly to the right hospital. **Advanced Trauma Life Support (ATLS)** is the hospital-based system taught by the American College of Surgeons Committee on Trauma (ACS COT): a rapid primary survey with simultaneous resuscitation, adjuncts to that survey, a detailed secondary survey, continual re-evaluation and timely transfer to definitive care.

The strength of ATLS is not that it teaches new medicine; it is that it gives every member of the team the same language and the same order of priorities. Its three founding concepts are simple: treat the greatest threat to life first; the lack of a definitive diagnosis should never impede the application of an indicated treatment; and a detailed history is not essential to begin the evaluation of an acutely injured patient. The familiar sequence of **A**irway with cervical spine protection, **B**reathing, **C**irculation with haemorrhage control, **D**isability and **E**xposure follows directly from how fast each problem kills: airway obstruction kills in minutes, a tension pneumothorax or massive haemorrhage kills a little more slowly, an expanding intracranial haematoma more slowly still.

For the student on the Surgery 2 posting, the aim is to be able to perform and present a primary and secondary survey, recognise the immediately life-threatening injuries and start the right treatment. For the house officer the aim is to run the first ten minutes safely until a senior arrives. For the junior resident preparing for the WACS or NPMCN membership examinations, the aim is to understand the physiology behind each step, the evidence behind modern changes such as damage control resuscitation and tranexamic acid, and how to adapt the system to a hospital where blood, CT scanning and intensive care beds may be scarce. This lecture covers all three levels, from the scene of the crash to the decision for operation or transfer.`,

  learningObjectives: [
    'Describe the origins, core principles and sequence of Advanced Trauma Life Support, and the content of basic (prehospital) trauma life support.',
    'Outline the global and Nigerian burden of injury and the trimodal distribution of trauma deaths, and explain how trauma systems reduce preventable death.',
    'Perform a structured primary survey (xABCDE) with simultaneous resuscitation, recognising and treating the immediately life-threatening injuries in the correct order.',
    'State the indications for a definitive airway, choose between airway options including a surgical airway, and apply spinal motion restriction and clinical clearance rules.',
    'Classify haemorrhagic shock, interpret the response to initial fluid resuscitation and apply damage control resuscitation, including permissive hypotension, balanced transfusion and tranexamic acid.',
    'Select and interpret the adjuncts to the primary survey (monitoring, chest and pelvic radiographs, eFAST, arterial blood gas and lactate) and plan the secondary and tertiary surveys.',
    'Modify the approach for children, older adults and pregnant women, and recognise when and how to transfer a patient safely.',
    'Adapt trauma life support to a resource-limited setting while meeting the legal duty to provide emergency care in Nigeria.',
  ],

  sections: [
    {
      title: 'Origins and Principles of ATLS',
      content: `ATLS began with a personal tragedy. In 1976 Dr James Styner, an orthopaedic surgeon, crashed his light aircraft in rural Nebraska. His wife was killed and three of his four children were critically injured. The care they received at the small local hospital was, in his words, inadequate and unstructured. He concluded that "when I can provide better care in the field with limited resources than what my children and I received at the primary care facility, there is something wrong with the system". With local surgeons and the Lincoln Medical Education Foundation he developed a structured course, piloted in 1978, which the American College of Surgeons Committee on Trauma adopted at the end of that decade. The course has since been taught in more than 80 countries. Its tenth edition (2018) gave new emphasis to controlling exsanguinating external haemorrhage before anything else, often written as **xABCDE**, and an eleventh edition has since been introduced; details in this lecture follow the tenth edition, and trainees should check the current course manual for any revised figures. Military systems such as MARCH (Massive haemorrhage, Airway, Respiration, Circulation, Head injury and hypothermia) share the same logic.

The course is a framework for the first hour, built so that a single doctor with basic skills in a district hospital and a full trauma team in a major centre follow the same order of priorities. It is not a textbook of trauma surgery, and it does not teach definitive operative management.`,
      subsections: [
        {
          title: 'The founding concepts',
          content: `ATLS rests on a small number of ideas that every trainee must be able to state and apply:

1. Treat the greatest threat to life first. A patient with an obstructed airway and a fractured femur needs the airway cleared before anyone looks at the leg.
2. The lack of a definitive diagnosis should never impede the application of an indicated treatment. You do not need a chest radiograph to decompress a tension pneumothorax, or a CT scan to apply a pelvic binder.
3. A detailed history is not essential to begin the evaluation of an acutely injured patient. Mechanism and a brief AMPLE history are gathered while resuscitation proceeds.
4. Assessment and resuscitation are simultaneous. In a team, several members act in parallel; alone, you move through the sequence and fix each problem as you find it.
5. Re-evaluate constantly. Any deterioration sends you back to the start of the primary survey.
6. Know your limits and transfer early. The commonest preventable error in trauma care is the delay in getting a patient to the place where the definitive treatment (usually an operation) can be performed.

These principles explain why ATLS appears in surgical examinations: an examiner who asks "how would you manage this patient?" expects the candidate to begin with "I would approach this patient according to ATLS principles, starting with a primary survey", and then to say what they would actually do at each step.`,
        },
        {
          title: 'The trimodal distribution of death',
          content: `Trunkey's classic description of trauma deaths, published in 1983, identified three peaks:

| Peak | Timing | Typical causes | What can change it |
|---|---|---|---|
| First (immediate) | Seconds to minutes | Severe brain or high spinal cord injury, rupture of the heart, aorta or great vessels | Injury prevention only |
| Second (early) | Minutes to several hours | Subdural and extradural haematoma, haemopneumothorax, ruptured spleen, liver laceration, pelvic fracture, multiple injuries with major blood loss | Rapid assessment and resuscitation: the focus of ATLS |
| Third (late) | Days to weeks | Sepsis, multiple organ dysfunction, pulmonary embolism | Good critical care and avoidance of missed injury |

The second peak is the origin of the idea of the **golden hour**: deaths in this window are often preventable by timely haemorrhage control, airway management and decompression of the chest. Modern data from mature trauma systems suggest that the third peak has become much smaller, because critical care and haemorrhage control have improved, giving a more bimodal pattern. In settings without organised prehospital care, many patients die before reaching hospital or in the first hours after arrival, so the second peak remains the main target for improvement in Nigeria.`,
        },
      ],
    },
    {
      title: 'The Burden of Injury and Trauma Systems',
      content: `Injury is a major global cause of death and disability. The World Health Organization estimates that injuries cause about 4.4 million deaths worldwide each year, nearly 8% of all deaths, and a far larger number of people are left with temporary or permanent disability. Road traffic injuries alone killed about 1.19 million people in 2021, according to the WHO Global Status Report on Road Safety 2023, and they are the leading cause of death in children and young adults aged 5–29 years. More than 90% of road deaths occur in low- and middle-income countries, even though these countries have a much smaller share of the world's vehicles. Africa has the highest road traffic death rate per head of population of any WHO region.

Trauma is a disease of the young and economically productive. Every death or permanent disability in a breadwinner aged 20–40 years has consequences for a whole household, and the cost of treatment in Nigeria is usually paid out of pocket.`,
      subsections: [
        {
          title: 'The pattern of injury in Nigeria',
          content: `Hospital-based studies from Nigerian teaching hospitals consistently report the same broad picture, although exact figures vary between centres and should be quoted from the specific study:

- Road traffic crashes are the leading mechanism of injury in most series, with motorcycle crashes (involving commercial motorcycle taxis) a prominent cause of head, limb and pelvic injury. Pedestrians are particularly vulnerable.
- Interpersonal violence, including gunshot and machete wounds, is a major cause of penetrating trauma, with marked regional variation linked to insecurity.
- Falls (from trees, buildings and palm trees in rural areas), burns (including mass casualty incidents from petrol tanker explosions and pipeline fires), industrial and farm injuries, and building collapses are also important.
- Males aged 20–40 years predominate.
- Most patients reach hospital by private car, commercial vehicle or taxi rather than by ambulance, often without any prehospital treatment, and many arrive hours after injury or after attending one or more other facilities first.

These features matter clinically. A patient who arrives four hours after a crash, untreated and hypothermic, has already passed through much of the golden hour; occult haemorrhage, hypoxia from an unrecognised airway problem and secondary brain injury are common; and the doctor must assume that nothing has been done before arrival.`,
        },
        {
          title: 'What a trauma system adds',
          content: `A **trauma system** is an organised, coordinated effort in a defined area that delivers the full range of care to all injured patients: injury prevention, prehospital care and communication, triage to the right facility, hospital care, rehabilitation, and data collection through a trauma registry. Evidence from high-income countries shows that regionalised systems with designated trauma centres reduce preventable deaths.

Nigeria does not yet have a comprehensive national trauma system. The Federal Road Safety Corps (FRSC), state ambulance services such as the Lagos State Ambulance Service, and the National Emergency Medical Service and Ambulance System developed under the National Health Act provide parts of the chain, but coverage is uneven and most patients still self-present. The WHO **Essential Trauma Care** guidelines (2004) set out the minimum human and physical resources that every level of facility, from a primary health centre to a tertiary hospital, should have for trauma, and are a practical standard for planning in our setting. Even without a full system, every hospital can improve outcome with a prepared resuscitation area, a trained team, a simple trauma protocol, reliable blood supply, and a habit of audit.`,
        },
      ],
    },
    {
      title: 'Basic Trauma Life Support: Prehospital Care',
      content: `Basic trauma life support is the care given at the scene and during transport, usually by first responders, paramedics, police, road safety officers or bystanders. In many parts of Nigeria it is given, if at all, by lay people, so doctors also have a role in teaching it to the community. Formal courses include **Prehospital Trauma Life Support (PHTLS)**, developed by the National Association of Emergency Medical Technicians with the ACS COT, and **International Trauma Life Support (ITLS)**, formerly Basic Trauma Life Support. For low-resource settings, the **Primary Trauma Care (PTC)** course and the **WHO Basic Emergency Care (BEC)** course, produced by WHO with the International Committee of the Red Cross and the International Federation for Emergency Medicine, teach a simplified ABCDE approach that needs little equipment and are well suited to health workers in sub-Saharan Africa.

The principles of basic trauma life support are the same as ATLS, applied with whatever is at hand: protect yourself, call for help, find and fix the immediate threats to life, and transport rapidly to an appropriate facility.`,
      subsections: [
        {
          title: 'Scene safety and the call for help',
          content: `The first priority at any scene is safety: of the rescuer, of bystanders and then of the patient. A second casualty helps nobody. On a highway this means parking safely, warning oncoming traffic, switching off the engine of the crashed vehicle and watching for fuel leaks and fire. At a violent incident it means waiting until the scene is secure.

Next, call for help and assess the scene: how many casualties, what mechanism, and what resources are needed. Then approach each patient with a quick look, listen and feel: is the patient responsive, breathing and bleeding? The rescuer who stops at the first noisy casualty may miss the silent, unconscious one who is more likely to die.`,
        },
        {
          title: 'Stop the bleed, open the airway',
          content: `Massive external bleeding can kill within minutes, so the first hands-on action is to control it:

- Firm, direct pressure on the bleeding point with a clean cloth or dressing, held for at least 3–5 minutes without peeking, controls most external bleeding.
- Wound packing with gauze or cloth into a deep junctional wound (groin, axilla, neck) followed by firm pressure.
- A **tourniquet** applied 5–7 cm above a life-threatening limb bleed when pressure fails or cannot be maintained; tighten until bleeding stops and note the time it was applied. Improvised tourniquets (a wide band and a stick as a windlass) can work; thin cords cut skin and are ineffective.

The airway is then opened with a **jaw thrust** (or chin lift) rather than head tilt, the mouth is cleared, and an unconscious patient who is breathing and must be left (for example while the rescuer attends to others) is placed in the lateral position with the head and neck kept in line. Spinal motion restriction is applied when the mechanism and findings suggest spinal injury, but it must never delay airway management or rapid transport.`,
        },
        {
          title: 'Transport and handover',
          content: `Prehospital time should be short: "scoop and run" with essential interventions on the way is generally preferred for penetrating trauma and uncontrolled internal bleeding, because the definitive treatment is an operation that cannot be done at the roadside. Patients should be kept warm and transported, where a choice exists, directly to a hospital able to provide definitive care rather than to the nearest clinic.

On arrival, a structured verbal handover lets the hospital team know what has happened in under a minute. A widely used format is **ATMIST**: Age, Time of injury, Mechanism, Injuries found or suspected, Signs (vital signs and their trend) and Treatment given. Pre-alerting the receiving hospital by telephone, even informally, allows the team to prepare.`,
        },
      ],
    },
    {
      title: 'Preparation, Triage and the Trauma Team',
      content: `ATLS describes two phases of preparation. In the prehospital phase, communication with the receiving hospital allows the team to be assembled and equipment readied. In the hospital phase, the resuscitation area should be ready before the patient arrives: airway equipment checked and laid out, suction working, oxygen available, warmed crystalloid ready, monitors on, blood samples tubes and request forms at hand, and the blood bank alerted when major haemorrhage is expected. Every member of the team should wear **standard precautions**: gloves, apron or gown, eye protection and a mask, because blood-borne viruses including HIV and hepatitis B and C are common in our trauma population.`,
      subsections: [
        {
          title: 'Triage',
          content: `**Triage** is the sorting of patients according to their need for treatment and the resources available. Two situations are distinguished:

- **Multiple casualties**: the number of patients and the severity of their injuries do not exceed the capacity of the facility. Patients with life-threatening problems and multisystem injuries are treated first.
- **Mass casualties**: the number and severity exceed the capacity of the facility and staff. Patients with the greatest chance of survival, using the least time, equipment and staff, are treated first. This means some critically injured patients will receive only comfort care, which is ethically difficult and must follow a pre-agreed hospital major incident plan.

A simple and widely used field system is **START** (Simple Triage and Rapid Treatment), which uses walking ability, breathing, perfusion and mental status:

| Category | Colour | Criteria (adults) | Priority |
|---|---|---|---|
| Immediate | Red | Breathing after airway opening, with respiratory rate over 30/min, capillary refill over 2 seconds or radial pulse absent, or unable to obey commands | First |
| Delayed | Yellow | Cannot walk but breathing, perfusion and mental status within the limits above | Second |
| Minor | Green | Able to walk (the "walking wounded") | Third |
| Expectant or dead | Black | Not breathing after the airway has been opened | Last or none |

Paediatric variants (JumpSTART) and other systems such as the South African Triage Scale, used in many African emergency units, follow the same principles. Triage is dynamic: patients must be re-triaged because their condition changes.`,
        },
        {
          title: 'The team and its leader',
          content: `In a large centre the trauma team may include a team leader, an airway doctor, one or two doctors performing procedures, nurses, a radiographer and a scribe. In most Nigerian hospitals the team is smaller, but the roles still need to be covered. The **team leader** stands at the foot of the bed, does not perform procedures if it can be avoided, keeps the overall picture, assigns tasks, receives reports and makes decisions.

Good team performance depends on non-technical skills:

- A brief pre-arrival meeting to allocate roles and anticipate problems.
- Closed-loop communication: an instruction is given to a named person, repeated back and reported when done ("Chidi, please start a second large-bore line." "Starting a second line." "Second line in, bloods sent").
- Regular summaries by the leader ("We have a 25-year-old with a right tension pneumothorax, decompressed and now drained; pulse 120, BP 90/60; we are now going to C").
- Speaking up when something is wrong, regardless of seniority.
- A short debrief afterwards.

Clear roles prevent both chaos (everybody examining the abdomen, nobody watching the airway) and paralysis (everybody waiting for someone else to decide).`,
        },
      ],
    },
    {
      title: 'Primary Survey: Airway and Cervical Spine',
      content: `The **primary survey** is a rapid assessment of the vital functions in a fixed order, each problem treated as it is found. A useful first test is to ask the patient their name and what happened. A clear, appropriate verbal reply tells you in ten seconds that the airway is patent, that there is enough breath to speak and that cerebral perfusion is adequate. A patient who cannot reply is at risk on every one of those counts.

In the current ATLS approach, catastrophic external haemorrhage (x) is controlled first if present, followed by A, B, C, D and E:

| Step | Assess | Immediate actions |
|---|---|---|
| x: exsanguinating haemorrhage | Obvious major external bleeding | Direct pressure, packing, tourniquet |
| A: airway with restriction of cervical spine motion | Patency, voice, noises, foreign bodies, facial and neck injury | Jaw thrust, suction, adjuncts, definitive airway; manual in-line stabilisation |
| B: breathing and ventilation | Rate, effort, chest movement, trachea, percussion, breath sounds, oxygen saturation | Oxygen, decompression, chest drain, occlusive dressing, ventilation |
| C: circulation with haemorrhage control | Pulse, blood pressure, skin colour, capillary refill, conscious level, sources of bleeding | Two large-bore cannulae, bloods, warmed fluids and blood, pelvic binder, splints |
| D: disability | GCS, pupils, lateralising signs, glucose | Prevent hypoxia and hypotension, early CT and neurosurgical opinion |
| E: exposure and environment | Fully undress, log roll | Prevent hypothermia, keep warm |`,
      subsections: [
        {
          title: 'Recognising airway compromise',
          content: `Airway obstruction may be complete or partial, present on arrival or progressive. The clinical signs are:

- Look: agitation (hypoxia) or obtundation (hypercapnia), cyanosis (a late sign), use of accessory muscles, foreign bodies, blood, vomit, broken teeth, facial fractures, neck swelling.
- Listen: snoring, gurgling, stridor, hoarseness; a patient who is abusive or confused may be hypoxic rather than drunk.
- Feel: air movement at the mouth and nose, position of the trachea.

Important causes in trauma include the tongue falling back in an unconscious patient, blood and vomit, mandibular fractures (bilateral fractures allow the tongue base to fall back), midface fractures, laryngeal fracture (hoarseness, subcutaneous emphysema, palpable fracture), expanding neck haematoma after penetrating injury, and **airway burns**, in which oedema progresses over hours. Facial burns, singed nasal hairs, carbonaceous sputum, a hoarse voice and a history of a closed-space fire mean the airway must be assessed by the most experienced person and secured early, before swelling makes intubation impossible.`,
        },
        {
          title: 'Basic manoeuvres and airway adjuncts',
          content: `Begin with the simplest effective measure:

1. Jaw thrust or chin lift, keeping the head and neck in neutral alignment. Head tilt is avoided in suspected spinal injury.
2. Suction of the oropharynx with a rigid (Yankauer) sucker under direct vision.
3. An **oropharyngeal (Guedel) airway**, sized from the incisors to the angle of the mandible, in a patient without a gag reflex. If the patient gags, it is not tolerated and should be removed.
4. A **nasopharyngeal airway**, better tolerated by semiconscious patients, sized against the nostril; avoid it when a base of skull fracture is suspected (periorbital bruising, CSF rhinorrhoea, haemotympanum) because of the theoretical risk of intracranial passage.
5. Bag–mask ventilation with high-flow oxygen, ideally with two people (one holding the mask with a two-handed grip, one squeezing the bag).
6. A **supraglottic airway device** (laryngeal mask airway or similar) as a rescue or temporary airway. It is not a definitive airway because it does not protect against aspiration.

Every patient should receive high-flow oxygen, typically 10–15 L/min through a non-rebreathing mask with a reservoir, until shown not to need it.`,
        },
        {
          title: 'The definitive airway',
          content: `A **definitive airway** is a tube in the trachea with the cuff inflated below the vocal cords, connected to an oxygen-enriched ventilation source and secured. There are three kinds: orotracheal tube, nasotracheal tube and surgical airway (cricothyroidotomy or tracheostomy).

| Need for airway protection | Need for ventilation or oxygenation |
|---|---|
| Severe maxillofacial fractures | Inadequate respiratory effort (tachypnoea, hypoxia, hypercapnia, cyanosis) |
| Risk of aspiration from bleeding or vomiting | Massive blood loss needing volume resuscitation |
| Risk of obstruction: neck haematoma, laryngeal or tracheal injury, stridor | Severe closed head injury with need for brief hyperventilation if neurological deterioration occurs |
| Unconsciousness: severe head injury with GCS of 8 or less, or inability to protect the airway | Apnoea from neuromuscular paralysis or unconsciousness |
| Inhalation injury with signs of airway involvement | Combative patient needing control for diagnostics and treatment of life-threatening injury |

Orotracheal intubation by **rapid sequence intubation (RSI)** with manual in-line stabilisation of the cervical spine is the standard technique. The front of the hard collar is removed during laryngoscopy and an assistant holds the head in neutral. Commonly used drugs (doses for adults, intravenous, and to be adjusted by the anaesthetist):

- Induction: **ketamine** 1–2 mg/kg, which maintains blood pressure better than most agents and is useful in shocked patients; **etomidate** 0.3 mg/kg where available. Doses should be reduced in shock.
- Neuromuscular blockade: **suxamethonium** 1–1.5 mg/kg (avoid when hyperkalaemia is a risk, for example more than about 48–72 hours after major burns, crush injury or spinal cord injury) or **rocuronium** 1–1.2 mg/kg.

Tube position is confirmed by **end-tidal carbon dioxide** (capnography is the most reliable bedside method), bilateral chest movement and breath sounds, and then a chest radiograph. The tube is secured and its depth recorded. Preoxygenation, a plan for failure and a skilled operator are more important than the choice of drug. The most experienced available person should manage a difficult airway.`,
        },
        {
          title: 'The surgical airway',
          content: `When the patient cannot be intubated and cannot be oxygenated, a surgical airway is required without delay. In adults the preferred technique is **surgical cricothyroidotomy**:

1. Extend the neck only if spinal injury is not suspected; otherwise keep it neutral.
2. Identify the cricothyroid membrane between the thyroid and cricoid cartilages (laryngeal handshake).
3. Make a transverse skin incision over the membrane (a vertical incision is preferred if landmarks are impalpable), then incise the membrane transversely.
4. Open the incision with the scalpel handle, a tracheal hook or dilator, and insert a small cuffed tube (internal diameter 5–7 mm) or a small tracheostomy tube.
5. Inflate the cuff, ventilate, confirm with capnography and secure.

In children younger than about 12 years the cricoid cartilage is the only complete ring supporting the upper trachea and is easily damaged, so surgical cricothyroidotomy is avoided; **needle cricothyroidotomy** with a 12–14 gauge cannula and jet insufflation of oxygen (1 second on, 4 seconds off) is used instead. Needle cricothyroidotomy provides oxygenation but poor ventilation, so carbon dioxide accumulates, and it can be used only for a limited time (around 30–45 minutes) while a definitive airway is obtained. Formal tracheostomy is a slower, more difficult operation and is not the emergency procedure of choice except in some laryngeal injuries.`,
        },
        {
          title: 'Protecting the cervical spine',
          content: `Any patient with blunt multisystem trauma, especially with altered consciousness or blunt injury above the clavicle, should be assumed to have a cervical spine injury until it is excluded. ATLS now speaks of **spinal motion restriction** rather than "immobilisation": manual in-line stabilisation, a correctly sized semi-rigid collar where appropriate, and careful handling with log rolls. Long rigid spine boards are extrication devices and should be removed as soon as possible because they cause pressure injury and pain and restrict breathing.

The cervical spine can be cleared clinically, without imaging, in alert patients using validated rules:

| NEXUS criteria (all must be absent) | Canadian C-spine rule (key steps) |
|---|---|
| Posterior midline cervical tenderness | High-risk factor present (age 65 years or more, dangerous mechanism, paraesthesia in the limbs) means imaging |
| Evidence of intoxication | Low-risk factor present (simple rear-end collision, sitting in the emergency room, ambulatory at any time, delayed neck pain, no midline tenderness) allows range-of-motion testing |
| Altered level of alertness | Patient able to rotate the neck actively 45 degrees left and right means no imaging is required |
| Focal neurological deficit | Unable to rotate means imaging |
| Painful distracting injury | Applies to alert (GCS 15), stable adults |

When imaging is needed, CT of the cervical spine has replaced plain radiographs in centres that have it. Where CT is unavailable, a good-quality three-view series (lateral including the C7–T1 junction, anteroposterior and open-mouth odontoid views) is used. Remember that the collar is a protection, not a treatment: in a patient who is fighting the collar and is agitated, forcible restraint can do more harm than careful manual stabilisation.`,
        },
      ],
    },
    {
      title: 'Primary Survey: Breathing and the Chest',
      content: `A patent airway does not ensure adequate ventilation. Gas exchange depends on the lungs, chest wall and diaphragm, and any of them can fail. Expose the chest fully and assess:

- Look: respiratory rate (a rate over 30/min is a danger sign), symmetry of movement, paradoxical segments, wounds, bruising, distended neck veins.
- Feel: position of the trachea in the suprasternal notch, chest wall tenderness, crepitus and subcutaneous emphysema.
- Percuss: hyper-resonance suggests pneumothorax, dullness suggests haemothorax.
- Listen: air entry on both sides, high in the axillae.
- Measure: pulse oximetry and, where available, arterial blood gas.

The tenth edition of ATLS separates the chest injuries that must be found and treated in the primary survey from the potentially life-threatening injuries that are sought in the secondary survey. Earlier editions placed flail chest with pulmonary contusion in the primary survey list; a large flail segment causing hypoxia is, of course, treated whenever it is found.

| Primary survey: immediately life-threatening | Secondary survey: potentially life-threatening |
|---|---|
| Airway obstruction | Simple pneumothorax |
| Tracheobronchial tree injury | Haemothorax (not massive) |
| Tension pneumothorax | Flail chest |
| Open pneumothorax | Pulmonary contusion |
| Massive haemothorax | Blunt cardiac injury |
| Cardiac tamponade | Traumatic aortic disruption |
| Traumatic circulatory arrest | Traumatic diaphragmatic injury and blunt oesophageal rupture |

Most chest injuries can be managed without thoracotomy, with oxygen, analgesia and a chest drain; ATLS quotes fewer than 10% of blunt and about 15–30% of penetrating chest injuries as needing an operation.

**Blunt aortic injury** deserves a mention because it is often missed: suspect it after rapid deceleration, look for a widened mediastinum, obliteration of the aortic knob, deviation of the trachea or nasogastric tube to the right and a left apical cap on the chest radiograph, and confirm with CT angiography in a stable patient. Heart rate and blood pressure are controlled (a common target is heart rate below 80/min and mean arterial pressure 60–70 mmHg) while endovascular or open repair is arranged.`,
      subsections: [
        {
          title: 'Tension pneumothorax',
          content: `A tension pneumothorax develops when a one-way valve allows air to enter the pleural space but not to leave it. The lung collapses, the mediastinum is displaced to the opposite side, venous return is obstructed and cardiac output falls. The commonest cause in hospital is positive-pressure ventilation of a patient with a visceral pleural injury; others are penetrating and blunt chest injury and misplaced central venous catheters.

The diagnosis is **clinical**: chest pain, air hunger, tachypnoea and respiratory distress, tachycardia, hypotension, absent breath sounds and hyper-resonance on the affected side, distended neck veins (which may be absent in a hypovolaemic patient), and tracheal deviation away from the affected side (a late and unreliable sign). Waiting for a chest radiograph is a classic and fatal error.

Treatment is immediate decompression, followed by a chest drain:

- **Needle decompression**: in adults, ATLS now recommends the fourth or fifth intercostal space just anterior to the mid-axillary line, because the chest wall is thinner there and a standard 5 cm cannula often fails to reach the pleura at the traditional second intercostal space in the mid-clavicular line. In children the second intercostal space in the mid-clavicular line remains the recommended site. Use a long (8 cm) large-bore cannula in adults where available.
- **Finger thoracostomy**: a small incision in the same space as a chest drain, with blunt dissection into the pleura and a finger sweep, is more reliable and is widely used, particularly in ventilated patients.
- A **chest drain** is always inserted afterwards.`,
        },
        {
          title: 'Open pneumothorax',
          content: `A large chest wall defect that stays open produces an open pneumothorax ("sucking chest wound"). If the defect is more than about two-thirds of the diameter of the trachea, air passes preferentially through the defect with each breath because it is the path of least resistance, and effective ventilation is lost.

The immediate treatment is a sterile occlusive dressing large enough to overlap the wound, taped on **three sides** so that it acts as a flutter valve: air escapes on expiration but cannot enter on inspiration. Commercially vented chest seals do the same. A chest drain is then inserted through a separate incision remote from the wound, and the wound is closed surgically later. Taping the dressing on all four sides without a drain in place can convert an open pneumothorax into a tension pneumothorax.`,
        },
        {
          title: 'Massive haemothorax',
          content: `A massive haemothorax is the rapid accumulation of more than 1,500 mL of blood, or one-third or more of the patient's blood volume, in the chest cavity. It is commonest after penetrating injury that damages systemic or hilar vessels, but blunt trauma can also cause it. The patient is in shock, with dullness to percussion and absent breath sounds on the affected side; the neck veins are usually flat because of hypovolaemia, but may be distended if there is an associated tension pneumothorax.

Management is simultaneous restoration of blood volume and drainage of the chest with a large-bore chest drain (28–32 French is traditional; smaller tubes are increasingly used for simple haemothorax). Blood should be available before the drain is inserted, because releasing the haemothorax can remove a tamponade effect. Indications for urgent thoracotomy by a surgeon with appropriate training include:

- Immediate drainage of 1,500 mL or more of blood.
- Continued drainage of more than about 200 mL per hour for 2–4 hours.
- Persistent need for blood transfusion to maintain haemodynamic stability.

These thresholds are guides; the decision is driven by the patient's physiology rather than the number alone. Where a cardiothoracic surgeon is not immediately available, a general surgeon must be prepared to perform the thoracotomy or arrange immediate transfer. Autotransfusion of shed chest blood is a valuable option where blood is scarce, if the equipment and training exist.`,
        },
        {
          title: 'Flail chest and pulmonary contusion',
          content: `A **flail chest** occurs when a segment of the chest wall loses bony continuity with the rest of the thoracic cage, usually because two or more adjacent ribs are fractured in two or more places. The flail segment moves paradoxically, inward on inspiration and outward on expiration. The paradoxical movement is less important than the injury beneath it: the hypoxia comes mainly from the **underlying pulmonary contusion**, together with pain that limits breathing.

Management:

- Oxygen, adequate analgesia (intravenous opioids, intercostal or regional blocks, or thoracic epidural analgesia where expertise exists), and careful fluid management, because contused lung is sensitive to fluid overload.
- Close monitoring with pulse oximetry and serial blood gases.
- Intubation and ventilation if the patient tires or remains hypoxic despite oxygen and analgesia, especially in older patients and those with other injuries.
- Surgical rib fixation is increasingly used in selected patients in centres with experience, but it is not part of the primary survey.

Pulmonary contusion may worsen over the first 24–72 hours, so a patient who looks well on arrival can deteriorate later.`,
        },
        {
          title: 'Cardiac tamponade',
          content: `Cardiac tamponade most often follows penetrating injury to the heart, especially stab wounds within the "cardiac box" (bounded by the clavicles above, the costal margins below and the mid-clavicular lines on either side), although blunt injury can also cause it. Because the pericardium is fibrous and inelastic, a small volume of blood (often 100–200 mL acutely) restricts cardiac filling and output.

The classic **Beck's triad** (hypotension, distended neck veins and muffled heart sounds) is present in a minority of patients and is hard to elicit in a noisy resuscitation room. **Pulsus paradoxus** and **Kussmaul's sign** (a rise in venous pressure on inspiration) may be present. The most useful bedside test is the pericardial view of **FAST**, which shows fluid in the pericardial sac.

Definitive treatment is operative: sternotomy or thoracotomy with repair of the cardiac wound. **Pericardiocentesis**, by the subxiphoid approach under ultrasound guidance, is only a temporising measure when surgery is not immediately possible, and clotted blood may not aspirate. In a patient with penetrating chest trauma who arrests or is peri-arrest, resuscitative thoracotomy (discussed later) relieves tamponade and allows control of the cardiac wound.`,
        },
      ],
    },
    {
      title: 'Primary Survey: Circulation and Haemorrhagic Shock',
      content: `**Shock** is an abnormality of the circulatory system that results in inadequate organ perfusion and tissue oxygenation. In the injured patient, any shock should be assumed to be **haemorrhagic** until proven otherwise. Other causes do occur and must be recognised: tension pneumothorax and cardiac tamponade (obstructive), blunt cardiac injury (cardiogenic), spinal cord injury (neurogenic), and late septic shock. An isolated head injury does not cause shock in adults, except terminally or in infants with large intracranial haemorrhage or scalp bleeding, so a hypotensive head-injured adult is bleeding from somewhere else until proven otherwise.

The circulation is assessed by conscious level, skin colour and temperature, capillary refill, the rate, volume and regularity of the pulse, and the blood pressure. Tachycardia and cutaneous vasoconstriction appear early; a fall in systolic blood pressure appears late, typically after loss of around 30% of blood volume. A normal blood pressure does not exclude significant haemorrhage, particularly in young fit adults, children and athletes, and in patients taking beta-blockers.`,
      subsections: [
        {
          title: 'Pathophysiology of haemorrhagic shock',
          content: `Blood loss reduces venous return and stroke volume. The body compensates through baroreceptor-mediated sympathetic activation: tachycardia, increased myocardial contractility and vasoconstriction in the skin, muscle and gut, which preserves flow to the brain and heart. Catecholamines, cortisol, antidiuretic hormone and the renin–angiotensin–aldosterone system cause sodium and water retention. The pulse pressure narrows because diastolic pressure rises with vasoconstriction.

At the cellular level, inadequate oxygen delivery forces anaerobic metabolism, producing lactate and a metabolic acidosis. Prolonged hypoperfusion damages cell membranes and triggers an inflammatory response, with endothelial injury and capillary leak. Severe trauma also causes an early **acute traumatic coagulopathy**, driven by tissue injury and hypoperfusion through activation of protein C and hyperfibrinolysis, which is present on arrival in a substantial proportion of severely injured patients and is independently associated with death.

Coagulopathy is then worsened by hypothermia, acidosis and haemodilution from large volumes of crystalloid. **Hypothermia, acidosis and coagulopathy** reinforce each other: this is the "lethal triad" (sometimes extended to a "diamond" by adding hypocalcaemia from citrate in transfused blood). Breaking the triad is the purpose of damage control resuscitation and surgery.`,
        },
        {
          title: 'Classification of haemorrhage',
          content: `ATLS classifies haemorrhage into four classes according to the estimated percentage of blood volume lost. The adult blood volume is about 7% of ideal body weight (about 5 litres in a 70 kg man); in children it is about 8% of body weight (about 80 mL/kg, and slightly more in infants).

| Parameter | Class I | Class II (mild) | Class III (moderate) | Class IV (severe) |
|---|---|---|---|---|
| Approximate blood loss | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Blood pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Markedly reduced |
| GCS | Normal | Normal | Reduced | Reduced |
| Base deficit (mEq/L) | 0 to −2 | −2 to −6 | −6 to −10 | Worse than −10 |
| Need for blood products | Monitor | Possible | Yes | Massive transfusion protocol |

The table is a teaching guide, not a precise tool. Physiological responses vary with age, medication, fitness and the speed of bleeding, and the **base deficit** and **lactate** are more sensitive markers of hypoperfusion than vital signs. A raised **shock index** (heart rate divided by systolic blood pressure, abnormal above about 0.9–1.0) is another simple early warning.`,
        },
        {
          title: 'Finding the source of bleeding',
          content: `Blood can be lost into five places, often remembered as "**on the floor and four more**":

| Site | How to detect it | Immediate control |
|---|---|---|
| External (the floor, the scene, the clothes) | Inspection, history from the prehospital team, blood-soaked dressings | Direct pressure, packing, tourniquet, suturing of scalp wounds |
| Chest | Examination, chest radiograph, eFAST | Chest drain; thoracotomy if massive |
| Abdomen | Examination (often unreliable), FAST, DPL, CT if stable | Laparotomy |
| Pelvis and retroperitoneum | Pelvic radiograph, signs of pelvic fracture | Pelvic binder, angioembolisation, preperitoneal packing, external fixation |
| Long bones | Swelling and deformity; a closed femoral fracture can lose 1–2 litres | Splintage (traction splint for the femur), reduction |

A **pelvic binder** (or a sheet tied firmly) should be placed at the level of the **greater trochanters**, not the iliac crests, as soon as a pelvic ring injury is suspected in a shocked patient after a high-energy blunt mechanism. Do not "spring" the pelvis repeatedly to look for instability: it can dislodge clot and increase bleeding; a single gentle assessment at most, or none if a binder is already on and imaging is available. Scalp lacerations bleed profusely and can cause shock, especially in children, and should be controlled early with pressure and rapid suturing.`,
        },
        {
          title: 'Vascular access and initial fluids',
          content: `Insert **two large-bore peripheral cannulae** (16 gauge or larger) in the antecubital fossae or forearms. Flow through a cannula is proportional to the fourth power of its radius and inversely proportional to its length (Poiseuille's law), so short, wide peripheral cannulae are better than long, narrow central lines for volume replacement. When peripheral access fails, use **intraosseous** access (proximal tibia, distal femur or proximal humerus), which is quick and reliable in adults as well as children, a peripheral venous cutdown (the long saphenous vein anterior to the medial malleolus is the classic site), or a large-bore central venous catheter in the femoral, subclavian or internal jugular vein.

Take blood at the time of cannulation for full blood count, urea and electrolytes, group and crossmatch, coagulation where available, a pregnancy test in women of childbearing age, and arterial or venous blood gas with lactate. A normal haemoglobin on arrival does not exclude major haemorrhage, because haemodilution takes time.

ATLS recommends an initial bolus of **1 litre of warmed isotonic crystalloid in adults and 20 mL/kg in children**, given rapidly, and then early blood. Large volumes of crystalloid dilute clotting factors, worsen acidosis (particularly with 0.9% saline), cause oedema and are associated with worse outcomes. In a patient with obvious major haemorrhage, blood and blood products should be given as early as possible, without waiting for the crystalloid bolus to fail.`,
        },
        {
          title: 'The response to resuscitation',
          content: `The patient's response to the first fluid bolus guides the next step:

| Response | Rapid responder | Transient responder | Minimal or no response |
|---|---|---|---|
| Vital signs | Return to normal and stay normal | Improve transiently, then tachycardia and hypotension recur | Remain abnormal |
| Estimated blood loss | Minimal (10–20%) | Moderate and ongoing (20–40%) | Severe (over 40%) |
| Need for more crystalloid | Low | Low to moderate | Moderate as a bridge to transfusion |
| Need for blood | Low | Moderate to high | Immediate |
| Blood preparation | Type and crossmatch | Type-specific | Emergency release (group O) |
| Need for operative intervention | Possibly | Likely | Highly likely |
| Early surgical presence | Yes | Yes | Yes |

A **transient or non-responder** is still bleeding and needs control of the bleeding (operation, angioembolisation or pelvic stabilisation), not more fluid. A non-responder who is not bleeding should prompt a search for non-haemorrhagic shock: tension pneumothorax, tamponade, blunt cardiac injury or neurogenic shock. Urine output is a useful monitor of resuscitation: aim for about 0.5 mL/kg/h in adults, 1 mL/kg/h in children and 2 mL/kg/h in infants younger than 1 year.`,
        },
        {
          title: 'Damage control resuscitation',
          content: `**Damage control resuscitation** combines permissive hypotension, early balanced transfusion, limitation of crystalloid, early correction of coagulopathy, prevention of hypothermia and rapid surgical control of bleeding.

- **Permissive (balanced) resuscitation**: in a bleeding patient without brain injury, aim for a systolic blood pressure of about 80–90 mmHg (or a palpable radial pulse and normal mentation) until bleeding is controlled, to avoid dislodging clot and diluting clotting factors. This strategy is supported mainly for penetrating trauma, should be short, and is **contraindicated in traumatic brain injury**, where hypotension doubles mortality; the tenth edition of ATLS, following the Brain Trauma Foundation guideline, suggests a systolic pressure of at least 100 mmHg for patients aged 50–69 years and at least 110 mmHg for those aged 15–49 or over 70 years with brain injury.
- **Balanced transfusion and massive transfusion protocols**: red cells, plasma and platelets in a ratio approaching 1:1:1 (plasma to platelets to red cells). The PROPPR trial compared 1:1:1 with 1:1:2 and found no significant difference in overall mortality at 24 hours or 30 days, but more patients achieved haemostasis and fewer died from exsanguination in the first 24 hours with the 1:1:1 ratio. Fresh whole blood is a reasonable alternative where component therapy is unavailable, as in many Nigerian hospitals.
- **Tranexamic acid**: the CRASH-2 trial showed that tranexamic acid given within 3 hours of injury reduces all-cause mortality and death from bleeding in trauma patients with or at risk of significant haemorrhage. The adult dose is **1 g intravenously over 10 minutes, followed by 1 g over 8 hours**. Benefit is greatest when given early, and when given after 3 hours it was associated with increased death from bleeding, so it should not be started after that window. CRASH-3 found a reduction in head injury-related death in mild to moderate traumatic brain injury when given within 3 hours, but no clear benefit in severe brain injury. In children, a commonly used regimen (for example in UK paediatric guidance) is 15 mg/kg IV (maximum 1 g) over 10 minutes followed by 2 mg/kg/h for 8 hours; paediatric evidence is extrapolated from adult trials, and some military and prehospital protocols use a single 2 g IV dose instead.
- **Calcium**: monitor ionised calcium and give calcium during massive transfusion, because citrate binds calcium.
- **Temperature**: warm all fluids and blood, cover the patient and warm the room.

Guidelines differ in detail (for example the European guideline on management of major bleeding recommends early fibrinogen replacement and goal-directed therapy using viscoelastic tests where available), but the principles are shared.`,
        },
      ],
    },
    {
      title: 'Primary Survey: Disability and Exposure',
      content: `The **D** of the primary survey is a rapid neurological evaluation: level of consciousness using the Glasgow Coma Scale, pupil size and reaction, lateralising signs and the level of any spinal cord injury. A capillary glucose should be checked in every patient with altered consciousness, because hypoglycaemia is easily treated and easily missed in the intoxicated or diabetic patient. Altered consciousness should be attributed to head injury only after hypoxia, hypotension, hypoglycaemia, alcohol and drugs have been considered and corrected; but intoxication must never be assumed to be the explanation.

| Component | Response | Score |
|---|---|---|
| Eye opening | Spontaneous | 4 |
| Eye opening | To sound | 3 |
| Eye opening | To pressure | 2 |
| Eye opening | None | 1 |
| Verbal | Orientated | 5 |
| Verbal | Confused | 4 |
| Verbal | Words | 3 |
| Verbal | Sounds | 2 |
| Verbal | None | 1 |
| Motor | Obeys commands | 6 |
| Motor | Localising | 5 |
| Motor | Normal flexion (withdrawal) | 4 |
| Motor | Abnormal flexion | 3 |
| Motor | Extension | 2 |
| Motor | None | 1 |

Head injury is classified by GCS as mild (13–15), moderate (9–12) and severe (3–8). Report the components separately ("E2 V2 M4, GCS 8"), because the motor score carries most prognostic information and the verbal score cannot be tested in an intubated patient.`,
      subsections: [
        {
          title: 'Preventing secondary brain injury',
          content: `The primary brain injury happens at the moment of impact and cannot be reversed. **Secondary brain injury** is caused by events after injury, above all hypoxia and hypotension, and also hypercapnia, hypoglycaemia, hyperthermia, seizures and raised intracranial pressure. A single episode of hypotension or hypoxia is associated with a substantial increase in mortality after severe head injury. The best neuroprotective treatment in the emergency room is therefore a good primary survey: a secure airway, normal oxygenation (saturation over 94%), normocapnia (PaCO2 about 35–40 mmHg, or 4.7–5.3 kPa), and an adequate blood pressure.

Signs of rising intracranial pressure and impending herniation include a falling GCS, a unilaterally dilated and unreactive pupil, contralateral hemiparesis, and the Cushing response (hypertension with bradycardia and irregular breathing). These require urgent neurosurgical consultation and CT. Temporary measures include head-up positioning (30 degrees, with spinal precautions), brief hyperventilation to a PaCO2 of about 30–35 mmHg as a bridge only, and osmotic therapy with mannitol (0.5–1 g/kg intravenously) or hypertonic saline, given on senior or neurosurgical advice. Prophylactic hyperventilation is harmful because it reduces cerebral blood flow.

Where neurosurgical services are distant, the decision to transfer, and the occasional need for an emergency burr hole for a rapidly deteriorating patient with an extradural haematoma when transfer is impossible, should follow local guidance and telephone advice from a neurosurgeon.`,
        },
        {
          title: 'Spinal cord injury and neurogenic shock',
          content: `Examine the limbs for movement and sensation, and look for signs of cord injury: flaccid areflexic limbs, a sensory level, diaphragmatic breathing, priapism and loss of anal tone. **Neurogenic shock** results from loss of sympathetic outflow after cervical or high thoracic cord injury: hypotension with **bradycardia** or a normal heart rate, and warm, pink, well-perfused peripheries. It is distinct from **spinal shock**, which is the temporary loss of reflexes and tone below the level of injury.

Neurogenic shock should be diagnosed only after haemorrhage has been excluded, because many patients with spinal cord injury have other bleeding injuries. Treatment includes cautious fluid, vasopressors and atropine for symptomatic bradycardia. Methylprednisolone is not recommended routinely for acute spinal cord injury in current guidelines.`,
        },
        {
          title: 'Exposure and environmental control',
          content: `The patient must be completely undressed, usually by cutting off the clothes, so that every injury can be seen, including the back, axillae, perineum and scalp. The patient is then **log-rolled** with in-line stabilisation, typically by four people with the airway person in control of the head and the timing, to examine the back and spine, remove debris and remove the spinal board.

Exposure creates a risk: **hypothermia**. Injured patients lose heat rapidly, especially when wet, shocked, intoxicated or old, and hypothermia worsens coagulopathy and mortality. Even in a tropical climate, a patient lying undressed under an air-conditioner after hours on the road becomes cold. Prevent it by covering the patient with warm blankets as soon as the examination is finished, warming the room, warming intravenous fluids (to about 39 degrees Celsius; a fluid warmer, or crystalloid stored in a warming cabinet), using forced-air warming devices where available, and measuring the core temperature. Blood products should be warmed with an approved device, never in a microwave oven or in hot water of unknown temperature.`,
        },
      ],
    },
    {
      title: 'Adjuncts to the Primary Survey',
      content: `Adjuncts are monitoring and investigations performed during the primary survey to support decisions. They must not interrupt resuscitation or delay transfer, and the unstable patient must not be sent away from the resuscitation room (for example to the CT scanner) for investigations.

| Adjunct | What it adds | Cautions |
|---|---|---|
| ECG monitoring | Dysrhythmias (blunt cardiac injury, hypoxia, hypothermia), pulseless electrical activity (tamponade, tension, hypovolaemia) | Tachycardia is a sign of shock until proven otherwise |
| Pulse oximetry | Continuous oxygen saturation | Unreliable with poor perfusion, cold extremities and carbon monoxide poisoning |
| Capnography | Confirms tracheal tube position, guides ventilation | Low end-tidal CO2 may reflect low cardiac output |
| Arterial blood gas and lactate | Oxygenation, ventilation, base deficit, lactate | Trends matter more than single values |
| Urinary catheter | Urine output as a marker of perfusion; haematuria | Contraindicated before urethral assessment when urethral injury is suspected |
| Gastric tube | Decompresses the stomach, reduces aspiration, detects blood | Use the oral route if a base of skull or midface fracture is suspected |
| Chest radiograph (AP) | Pneumothorax, haemothorax, widened mediastinum, rib fractures, tube positions | Supine films underestimate pneumothorax and haemothorax |
| Pelvic radiograph (AP) | Pelvic ring fracture as a source of bleeding | May be omitted if CT is planned and the patient is stable |
| eFAST | Free fluid in the abdomen, pericardium and pleura; pneumothorax | Operator dependent; does not exclude retroperitoneal or hollow viscus injury |`,
      subsections: [
        {
          title: 'Urinary and gastric catheters',
          content: `A urinary catheter is one of the best monitors of resuscitation, but inserting one blindly into a torn urethra converts a partial tear into a complete one. Before urethral catheterisation in a male with pelvic or perineal trauma, look for the signs of **urethral injury**:

- Blood at the urethral meatus.
- Perineal or scrotal bruising or haematoma (butterfly bruising in bulbar urethral injury).
- A high-riding or impalpable prostate on rectal examination (an unreliable sign).
- Inability to void with a palpable bladder.

If any is present, a retrograde urethrogram is performed first where possible; if catheterisation fails or is contraindicated, a suprapubic catheter is placed by a surgeon or urologist.

A gastric tube decompresses the stomach, which is commonly distended in children and after bag–mask ventilation, and reduces the risk of aspiration. In suspected fractures of the cribriform plate (periorbital bruising, CSF rhinorrhoea), the tube must be passed by mouth to avoid intracranial placement.`,
        },
        {
          title: 'eFAST and diagnostic peritoneal lavage',
          content: `**Focused Assessment with Sonography for Trauma (FAST)** examines four windows for free fluid: the pericardial sac (subxiphoid), the hepatorenal space (Morison's pouch), the splenorenal space and the pelvis (pouch of Douglas or rectovesical pouch). The **extended FAST (eFAST)** adds views of both pleural spaces for haemothorax and of the anterior chest for pneumothorax (absence of lung sliding). FAST can be done at the bedside in a few minutes, repeated as often as needed and done without moving the patient, which makes it ideal in the resuscitation room.

Interpretation in the unstable patient:

- Positive abdominal FAST in a patient with shock and no other explanation means laparotomy.
- Positive pericardial view means operative exploration for tamponade.
- Negative FAST does not exclude injury: it may miss small volumes, retroperitoneal bleeding, pancreatic, diaphragmatic and hollow-viscus injury, and is less reliable in the obese and in the presence of subcutaneous air. Repeat it if the patient's condition changes.

**Diagnostic peritoneal lavage (DPL)**, an open infraumbilical approach to the peritoneal cavity with aspiration of blood (10 mL or more of frank blood is positive) or lavage with 1 litre of warmed saline (10 mL/kg in children) and analysis of the effluent, is rarely used where ultrasound is available, but it remains a valid, cheap and sensitive test for intraperitoneal bleeding in an unstable patient where FAST is unavailable or equivocal. A supraumbilical approach is used in pelvic fracture (to avoid entering a pelvic haematoma) and in advanced pregnancy, and the stomach and bladder are decompressed first. Its main limitations are that it is invasive, over-sensitive (leading to non-therapeutic laparotomy), and blind to the retroperitoneum.`,
        },
        {
          title: 'CT scanning and the stable patient',
          content: `In the haemodynamically normal patient, **CT** with intravenous contrast (often a whole-body trauma scan from head to pelvis in high-energy multisystem trauma) is the most accurate investigation for intracranial, spinal, thoracic, abdominal and pelvic injury, and it allows non-operative management of many solid organ injuries. The rule is "CT is for the stable patient": an unstable patient should go to the operating theatre (or for angioembolisation in a hybrid suite) rather than to the scanner.

In many Nigerian hospitals CT is available but may be in another building, not staffed at night, or unaffordable for the patient at the moment of need. Decisions must then rest on clinical examination, plain films, ultrasound and repeated assessment, and families should be counselled early about costs so that payment does not delay essential imaging.`,
        },
      ],
    },
    {
      title: 'The Secondary Survey and Re-evaluation',
      content: `The **secondary survey** begins only when the primary survey is complete, resuscitation is under way and the patient is showing normalisation of vital functions. It is a head-to-toe evaluation, including a complete history and physical examination and reassessment of all vital signs. If the patient deteriorates at any point, the secondary survey is stopped and the primary survey repeated. If the patient needs an operation for haemorrhage, the secondary survey is done after the operation, and this must be clearly documented and handed over so it is not forgotten.`,
      subsections: [
        {
          title: 'History: AMPLE and mechanism',
          content: `The history is obtained from the patient, relatives, the prehospital team or witnesses, using the **AMPLE** mnemonic:

- **A**llergies.
- **M**edications currently used, especially anticoagulants, antiplatelet agents, beta-blockers, insulin and antihypertensives.
- **P**ast illnesses and pregnancy.
- **L**ast meal (relevant to aspiration risk and anaesthesia).
- **E**vents and environment related to the injury.

The **mechanism** predicts the pattern of injury. In blunt trauma, ask about the type of vehicle, speed, seat-belt and helmet use, airbag deployment, ejection, deformation of the vehicle, death of another occupant, and height of a fall. A motorcycle rider thrown over the handlebars commonly injures the head, chest, pelvis and femurs; a pedestrian struck by a car has injuries at bumper height (tibia and fibula), on the bonnet (pelvis, chest) and on landing (head). In penetrating trauma ask about the weapon, the number of shots or stabs, distance and direction. High-velocity gunshot wounds cause extensive cavitation and tissue destruction far beyond the visible track.`,
        },
        {
          title: 'The head-to-toe examination',
          content: `Examine systematically and record everything:

1. Head and scalp: lacerations, haematomas, depressed fractures, eyes (visual acuity, pupils, haemorrhage, penetrating injury, contact lenses), ears (haemotympanum, CSF otorrhoea) and the signs of base of skull fracture.
2. Maxillofacial: midface stability, malocclusion, mandibular fractures, intraoral bleeding.
3. Neck: wounds penetrating the platysma (which must not be probed), expanding haematoma, bruits, subcutaneous emphysema, tracheal position, cervical tenderness; collar replaced afterwards.
4. Chest: inspection, palpation of each rib, clavicle and sternum, auscultation, and review of the chest radiograph.
5. Abdomen and flanks: tenderness, distension, seat-belt marks, penetrating wounds; serial examination is essential because early examination is often unreliable, especially with head injury or intoxication.
6. Perineum, rectum and vagina: bruising, lacerations, urethral bleeding, rectal blood, anal tone; vaginal examination in women with pelvic fractures or perineal injury.
7. Pelvis and musculoskeletal system: deformity, wounds over fractures (open fractures), compartment pressures, peripheral pulses and neurology of every limb.
8. Neurological: repeat GCS, pupils, full motor and sensory examination.
9. Back: on log roll, tenderness, step-offs and wounds.

Further investigations follow: CT, limb radiographs, contrast studies and specialist consultation as indicated. Tetanus immunisation is given according to the patient's status and the nature of the wound, and antibiotics are started early for open fractures.`,
        },
        {
          title: 'Re-evaluation, analgesia and the tertiary survey',
          content: `The injured patient must be **re-evaluated constantly**: vital signs, urine output, GCS, and response to treatment. Changes are often subtle at first, such as a rising heart rate or a falling urine output.

**Analgesia** is part of resuscitation, not a reward for finishing the assessment. Small titrated intravenous doses of an opioid such as morphine (for example 1–2 mg increments in adults, titrated to effect) or low-dose ketamine relieve pain without masking signs significantly, and splinting fractures is itself effective analgesia. Intramuscular injections are absorbed unpredictably in shocked patients and should be avoided.

Missed injuries are common in multiply injured patients, particularly fractures of the hands, feet and spine, and injuries to hollow viscera and the diaphragm. A **tertiary survey**, a repeat complete head-to-toe examination with review of all imaging and results, usually within 24 hours and again when the patient is awake and mobile, detects many of these. It is good practice for the admitting team to document "tertiary survey completed" in the notes.`,
        },
      ],
    },
    {
      title: 'Traumatic Cardiac Arrest and Resuscitative Procedures',
      content: `Cardiac arrest after trauma has a different cause, and therefore a different treatment, from medical cardiac arrest. Chest compressions are of limited value in an empty heart or a heart compressed by tamponade or tension pneumothorax; survival depends on rapidly treating the reversible causes. These are often summarised as **HOTT**:

- **H**ypovolaemia: control external haemorrhage, apply a pelvic binder, give blood rapidly.
- **O**xygenation: open the airway and ventilate with oxygen.
- **T**ension pneumothorax: bilateral decompression (finger thoracostomies in a patient with a secure airway).
- **T**amponade: FAST, then pericardial decompression by thoracotomy.

These interventions take priority over chest compressions, which should not delay them. European Resuscitation Council guidelines follow this approach, and survival from traumatic arrest is better than was once believed when reversible causes are treated rapidly, although it remains poor after blunt trauma with prolonged arrest.`,
      subsections: [
        {
          title: 'Resuscitative thoracotomy',
          content: `An **emergency department (resuscitative) thoracotomy**, usually a left anterolateral thoracotomy that can be extended to a clamshell incision, allows release of cardiac tamponade, control of cardiac and lung hilar bleeding, open cardiac massage and cross-clamping of the descending aorta. Outcomes are best after penetrating chest injury, particularly stab wounds causing tamponade, when signs of life are present or were lost only a short time before arrival. Results after blunt trauma with no signs of life are very poor.

Indications are set by local protocol and by guidelines such as those of the Eastern Association for the Surgery of Trauma (EAST). In general:

| Situation | Approach |
|---|---|
| Penetrating thoracic injury, pulseless with signs of life | Strongly recommended |
| Penetrating thoracic injury, pulseless without signs of life | Conditionally recommended |
| Penetrating extrathoracic injury, pulseless with or without signs of life | Conditionally recommended |
| Blunt trauma, pulseless with signs of life | Conditionally recommended, with low expectation of survival |
| Blunt trauma, pulseless without signs of life | Not recommended |

The wording in this table follows the EAST practice management guideline (2015); signs of life include pupillary response, spontaneous ventilation, a carotid pulse, measurable blood pressure, limb movement and cardiac electrical activity.

The procedure is only worthwhile where a surgeon is immediately available to take the patient to theatre for definitive repair. In our setting, where theatre and blood may not be available within minutes, the decision requires senior judgement, but a doctor who can release tamponade with a thoracotomy may save a young patient with a stab wound who would otherwise certainly die.`,
        },
        {
          title: 'Other emergency procedures',
          content: `Other emergency procedures that every surgical trainee should understand include:

- Chest drain insertion in the "triangle of safety": bounded by the anterior border of latissimus dorsi, the lateral border of pectoralis major, a horizontal line at the level of the nipple (fifth intercostal space) and the apex below the axilla. Use blunt dissection over the upper border of the rib to avoid the neurovascular bundle, a finger sweep before inserting the tube, and an underwater seal.
- Needle pericardiocentesis as a temporising measure for tamponade.
- Venous cutdown and intraosseous access when peripheral cannulation fails.
- Resuscitative endovascular balloon occlusion of the aorta (REBOA), an endovascular technique for non-compressible torso haemorrhage, used in some specialist centres; it is not widely available and is not a substitute for surgical control.

Every procedure has complications and should be done under supervision until competence is established, but the need for a procedure should not wait for perfect conditions when the patient is dying.`,
        },
      ],
    },
    {
      title: 'Definitive Care, Damage Control and Transfer',
      content: `After the primary survey and initial resuscitation the team must decide what definitive care is needed and where it should be delivered: immediate operation, angioembolisation, admission for observation and serial examination, or transfer to another hospital. The surgeon should be involved early, ideally from the start, in any patient with major trauma.`,
      subsections: [
        {
          title: 'Damage control surgery',
          content: `**Damage control surgery** is an abbreviated operation that controls bleeding and contamination quickly, accepts an anatomically incomplete result, and defers definitive repair until the patient's physiology has been restored. It was developed because severely injured patients often die on the operating table from the lethal triad rather than from the injury itself, despite technically successful prolonged repairs.

Indications include the physiological markers of exhaustion: hypothermia (temperature below about 35 degrees Celsius), acidosis (pH below about 7.2 or a base deficit worse than about −8 to −10), coagulopathy (non-surgical bleeding or abnormal clotting tests), and the need for massive transfusion, together with injuries that cannot be repaired quickly, such as complex liver injuries or combined vascular and visceral injuries.

The classic phases are:

1. Abbreviated operation (often within about 60–90 minutes): control of haemorrhage by packing, ligation, shunting or resection, and control of contamination by stapling or tying off injured bowel without anastomosis, with temporary abdominal closure (for example a vacuum dressing or a sterile plastic "Bogotá bag").
2. Resuscitation in intensive care: rewarming, correction of coagulopathy and acidosis, ventilation and monitoring for abdominal compartment syndrome.
3. Planned re-operation, typically within 24–72 hours, for removal of packs, definitive repair, restoration of bowel continuity and closure of the abdomen.

Damage control principles also apply to orthopaedics (external fixation of long bone and pelvic fractures in the unstable patient, with definitive fixation later) and to vascular injuries (temporary intravascular shunts). The decision for damage control should be made early, at the start of the operation, not when the patient is already cold and bleeding diffusely.`,
        },
        {
          title: 'When to transfer',
          content: `A hospital that cannot provide definitive care must transfer the patient, and the decision to transfer should be made early, as soon as the need is recognised. Investigations that will not change the immediate management and will be repeated at the receiving hospital (for example a CT scan in a hospital without a neurosurgeon) should not delay transfer.

Factors that suggest the need for transfer to a higher-level centre include:

| Category | Examples |
|---|---|
| Physiology | Persistent shock, GCS below 14, respiratory failure, need for ventilation not available locally |
| Anatomy: central nervous system | Penetrating head injury, depressed skull fracture, lateralising signs, spinal cord injury |
| Anatomy: chest and abdomen | Widened mediastinum, major chest wall injury, cardiac injury, injuries needing prolonged ventilation |
| Anatomy: pelvis and limbs | Unstable pelvic ring fracture, open long bone fractures, crush injury, limb ischaemia |
| Burns and complex injuries | Major burns, burns with other trauma |
| Co-morbidity and age | Age over 55 years, children, pregnancy, significant cardiac or respiratory disease, anticoagulation |

The referring doctor is responsible for initiating the transfer and stabilising the patient within the capabilities of the facility; the receiving doctor must agree to accept the patient and should advise on preparation.`,
        },
        {
          title: 'Safe transfer and communication',
          content: `Before transfer:

- Secure the airway (intubate before transfer if there is any doubt, because intubating in a moving ambulance is difficult and dangerous).
- Insert a chest drain for any pneumothorax if the patient is ventilated or will travel by air.
- Secure two large-bore cannulae and take blood products if available.
- Apply a pelvic binder and splints, maintain spinal motion restriction as indicated, and keep the patient warm.
- Insert urinary and gastric catheters as appropriate.
- Send copies of all notes, charts, drug records, imaging and results.
- Ensure that the accompanying staff are competent to manage the airway and resuscitation during the journey, and carry drugs, oxygen (more than the expected journey needs), suction and monitoring.

Doctor-to-doctor communication should be structured. ATLS recommends the **ABC SBAR** format: **A**irway, **B**reathing and **C**irculation problems identified and interventions done, then **S**ituation, **B**ackground, **A**ssessment and **R**ecommendation. Many Nigerian hospitals have no dedicated transfer service; patients may travel in hired vehicles with relatives. Even then, a written referral letter, a phone call to the receiving team, the most stable possible condition and an accompanying health worker make a real difference.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Older Adults, Pregnancy',
      content: `The priorities of the primary survey are the same at every age, but anatomy, physiology and the pattern of injury differ. Recognising these differences prevents some of the commonest errors in trauma care.`,
      subsections: [
        {
          title: 'Children',
          content: `Injury is a leading cause of death and disability in children. Important differences include:

- **Size and estimation of weight**: drug doses, fluids and equipment depend on weight. A length-based tape (such as the Broselow tape) or an age-based formula is used; a common formula for ages 1–10 years is weight in kilograms = (age in years + 4) × 2.
- **Airway**: the occiput is large (it flexes the neck when supine, so a pad under the shoulders helps keep the airway neutral), the tongue is large relative to the mouth, the larynx is higher and more anterior and the trachea is short, so a tube can easily pass into the right main bronchus. Surgical cricothyroidotomy is avoided in young children, as discussed above.
- **Breathing**: the chest wall is compliant, so serious lung contusion can occur without rib fractures. Rib fractures in a child imply a large force.
- **Circulation**: children compensate well and can lose up to about 30% of blood volume before the blood pressure falls. Tachycardia and poor capillary refill are the early signs; hypotension is a late and ominous sign of decompensation. A useful estimate of the lower limit of normal systolic pressure in children over 1 year is 70 mmHg + (2 × age in years).
- **Fluids**: the initial bolus is 20 mL/kg of warmed isotonic crystalloid, followed by blood at 10–20 mL/kg if the child does not respond (ATLS suggests moving to blood after one or two crystalloid boluses). Intraosseous access is quick and reliable.
- **Temperature**: the large surface area relative to body mass makes hypothermia very common.
- **Solid organ injury**: most splenic and liver injuries in stable children are managed non-operatively in a setting with surgical and paediatric support and close observation.
- **Non-accidental injury**: consider it when the history is inconsistent with the injury, presentation is delayed, injuries of different ages are present, or there are patterned bruises, burns or fractures in non-mobile infants.`,
        },
        {
          title: 'Older adults',
          content: `Older patients are injured by lower-energy mechanisms (falls from standing height cause many serious injuries) and tolerate injury badly. Key points:

- Reduced physiological reserve: cardiac output cannot rise easily, and beta-blockers and calcium-channel blockers blunt tachycardia, so a "normal" pulse and blood pressure can conceal significant haemorrhage. A systolic pressure below about 110 mmHg may represent shock in an older adult.
- Anticoagulant and antiplatelet drugs increase bleeding, especially intracranial haemorrhage after apparently minor head injury; ask about them early, check clotting and plan reversal with senior and haematology advice.
- Brain atrophy stretches bridging veins, making subdural haematoma more likely, and a large haematoma can accumulate before symptoms appear.
- Osteoporosis increases the risk of rib, hip, wrist and spinal fractures; rib fractures carry a particularly high risk of pneumonia and death in older patients, so analgesia and physiotherapy are crucial.
- Co-morbidities, frailty and cognitive impairment affect assessment and outcome; elder abuse should be considered.

A lower threshold for triage to a trauma centre, early CT of the head and cervical spine, and early senior involvement improve care.`,
        },
        {
          title: 'Pregnancy',
          content: `Trauma in pregnancy involves two patients, but the best treatment for the fetus is optimal resuscitation of the mother. Changes in anatomy and physiology alter assessment:

- **Aortocaval compression**: after about 20 weeks, the gravid uterus compresses the inferior vena cava in the supine position and can reduce cardiac output substantially. Manually displace the uterus to the left, or tilt the patient on a spinal board about 15–30 degrees to the left.
- **Blood volume** increases by up to about 50% by the third trimester, and heart rate rises by 10–15 beats/min, so a pregnant woman may lose a large volume of blood before showing signs of shock, while uterine blood flow is already reduced and the fetus is compromised. Fetal distress may be the first sign of maternal hypovolaemia.
- A mild physiological anaemia, a raised white cell count and a lower PaCO2 (around 30 mmHg) are normal; a "normal" PaCO2 of 40 mmHg may indicate impending respiratory failure.
- Increased risk of aspiration (delayed gastric emptying) and difficult intubation.
- Specific injuries: placental abruption (abdominal pain, vaginal bleeding, uterine tenderness and irritability, fetal distress), uterine rupture and feto-maternal haemorrhage.

Management points: ask about and assess gestation (a fundus at the umbilicus suggests about 20 weeks); involve an obstetrician early; monitor the fetal heart and uterine activity by cardiotocography in viable pregnancies (from about 20–24 weeks, depending on local practice) for at least 4–6 hours after significant trauma (ATLS advises a minimum of 6 hours), remembering that the threshold of viability in many Nigerian units is higher than in high-income centres; give anti-D immunoglobulin to Rhesus-negative women, with a Kleihauer–Betke test where available to size the dose; and use radiological investigations that are clinically needed, because the risk of missing a maternal injury outweighs the small radiation risk. In maternal cardiac arrest beyond about 20 weeks, a **perimortem caesarean section** (resuscitative hysterotomy) should be performed if there is no return of circulation within about 4 minutes of arrest, primarily to improve maternal resuscitation.`,
        },
      ],
    },
    {
      title: 'Complications, Outcome and Resource-Limited Practice',
      content: `Trauma resuscitation can itself cause harm, and the outcome of injured patients depends on what happens after the first hour as well as during it. This final section deals with complications, prognosis and how to provide good trauma care in a hospital like ours.`,
      subsections: [
        {
          title: 'Complications of injury and resuscitation',
          content: `Common and important complications include:

| Complication | Mechanism | Prevention and management |
|---|---|---|
| Missed injury | Distracting injuries, altered consciousness, incomplete examination | Systematic secondary and tertiary surveys, repeated examination |
| Hypothermia and coagulopathy | Exposure, cold fluids, massive transfusion | Warming, balanced transfusion, early haemorrhage control |
| Abdominal compartment syndrome | Bowel oedema, packing, large-volume resuscitation | Measure bladder pressure, avoid excess crystalloid, decompressive laparotomy |
| Acute respiratory distress syndrome | Lung contusion, transfusion, sepsis, fat embolism | Lung-protective ventilation, judicious fluids |
| Transfusion reactions and TRALI | Incompatible or large-volume transfusion | Correct identification, haemovigilance, early recognition |
| Acute kidney injury | Hypotension, rhabdomyolysis in crush injury, contrast | Restore perfusion, maintain urine output, avoid nephrotoxins |
| Limb compartment syndrome | Fractures, crush injury, reperfusion | Recognise pain on passive stretch, measure pressures, early fasciotomy |
| Venous thromboembolism | Immobility, endothelial injury, hypercoagulability | Early mechanical and pharmacological prophylaxis when bleeding risk allows |
| Infection and sepsis | Open wounds, contamination, invasive devices | Debridement, early antibiotics for open fractures, tetanus prophylaxis |

Psychological consequences, including post-traumatic stress disorder, are common and underdiagnosed among survivors of road crashes and violence.`,
        },
        {
          title: 'Scoring and prognosis',
          content: `Injury severity scores are used for triage, audit, research and comparison between hospitals rather than for decisions about individual patients:

- The **Abbreviated Injury Scale (AIS)** grades each injury from 1 (minor) to 6 (currently untreatable).
- The **Injury Severity Score (ISS)** is the sum of the squares of the highest AIS scores in the three most severely injured of six body regions, ranging from 1–75; an ISS over 15 is a common definition of major trauma.
- The **Revised Trauma Score (RTS)** uses GCS, systolic blood pressure and respiratory rate.
- **TRISS** combines RTS, ISS, age and mechanism to estimate the probability of survival and to identify unexpected deaths for audit.
- The **Kampala Trauma Score**, developed in Uganda, combines age, number of serious injuries, systolic blood pressure, respiratory rate and neurological status. It is simple and has been studied in several African hospitals, including in Nigeria, as a practical tool where AIS coding is not feasible.

Prognosis is affected by age, severity and number of injuries, the presence of severe head injury, shock on arrival, delay to definitive care and co-morbidity. Preventable death reviews in low- and middle-income countries consistently identify delays, airway problems, unrecognised haemorrhage and lack of blood as the commonest avoidable factors.`,
        },
        {
          title: 'Adapting ATLS in a resource-limited setting',
          content: `The ATLS sequence costs nothing. Most of what saves lives in the first hour (opening the airway, oxygen, decompressing a tension pneumothorax, a chest drain, pressure on a bleeding wound, a pelvic sheet, splinting a femur, warmed fluids, keeping the patient covered, and recognising the need for an operation) can be done in any Nigerian hospital. Practical adaptations include:

- A prepared resuscitation bay with a checked trauma trolley, oxygen cylinder, working suction, chest drain sets and a fluid warming cabinet.
- A short written protocol and a standard trauma chart that prompts the primary survey and adjuncts.
- Emergency drug and consumable "trauma packs" so that treatment is not delayed while relatives buy items from a pharmacy; payment can follow.
- A reliable source of blood: an organised donor panel, family replacement donors, and fresh whole blood where components are unavailable, with group O blood held for emergency release.
- Training of doctors and nurses in courses such as ATLS, PTC and BEC, and regular simulation drills.
- Point-of-care ultrasound training for FAST in place of CT when CT is unavailable or the patient is unstable.
- A trauma registry and morbidity and mortality meetings to learn from deaths.`,
        },
        {
          title: 'Legal and ethical duties in Nigeria',
          content: `The **National Health Act 2014** states that a health care provider, health worker or health establishment shall not refuse a person emergency medical treatment for any reason. The **Compulsory Treatment and Care for Victims of Gunshots Act 2017** requires hospitals to accept and treat victims of gunshot wounds immediately, without first demanding a police report or a deposit, and to report the case to the police within a set time. Doctors should know these laws, because the demand for a deposit or a police clearance before treatment remains a cause of preventable trauma death in Nigeria.

Other ethical issues include consent in the unconscious patient (treatment in the patient's best interests is justified in an emergency), documentation (careful, timed notes are essential because many trauma cases become legal cases), confidentiality, the preservation of forensic evidence in assault and gunshot cases, and fair allocation of scarce resources such as ventilators and blood during mass casualty incidents. Communication with relatives, who are often frightened and sometimes angry, is part of good trauma care and should be done by a senior member of the team when possible.`,
        },
      ],
    },
  ],

  keyPoints: [
    'ATLS gives the whole team one language and one order of priorities: treat the greatest threat to life first, and never let the lack of a diagnosis delay an indicated treatment.',
    'The primary survey is xABCDE: control exsanguinating external haemorrhage, then airway with cervical spine protection, breathing, circulation, disability and exposure, fixing each problem as it is found.',
    'Basic trauma life support at the scene means safety, calling for help, direct pressure or a tourniquet for major bleeding, jaw thrust, keeping the patient warm and rapid transport to definitive care.',
    'A definitive airway is a cuffed tube in the trachea; indications include GCS of 8 or less, airway threat, inadequate ventilation and inhalation injury. Confirm placement with capnography.',
    'Tension pneumothorax is a clinical diagnosis: decompress immediately (adults: fourth or fifth intercostal space anterior to the mid-axillary line, or finger thoracostomy), then insert a chest drain.',
    'Shock in a trauma patient is haemorrhagic until proven otherwise; hypotension is a late sign, and base deficit and lactate are more sensitive markers of hypoperfusion.',
    'Blood is lost on the floor and into four more places: chest, abdomen, pelvis and retroperitoneum, and long bones. A pelvic binder belongs at the greater trochanters.',
    'Limit crystalloid (1 litre in adults, 20 mL/kg in children), give blood early in a balanced ratio, and give tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours within 3 hours of injury.',
    'Permissive hypotension (systolic about 80–90 mmHg) is for bleeding patients without brain injury; hypotension and hypoxia must be avoided in traumatic brain injury.',
    'eFAST is a quick bedside test for free fluid and pneumothorax in the unstable patient; CT is for the stable patient only.',
    'Transient and non-responders to fluid need haemorrhage control, not more fluid; damage control surgery is chosen early in patients developing the lethal triad.',
    'The secondary survey (AMPLE history and head-to-toe examination) starts only after the primary survey; a tertiary survey within 24 hours detects missed injuries.',
    'Children, older adults and pregnant women hide shock well: children and pregnant women compensate until late, and older adults on beta-blockers may not become tachycardic.',
    'Nigerian law requires emergency treatment without demanding a deposit, and gunshot victims must be treated without a prior police report.',
  ],

  examTips: [
    'In any trauma vignette, begin your answer with the primary survey and structure it as xABCDE; examiners penalise candidates who start with investigations or a detailed history.',
    'Know the four classes of haemorrhagic shock and the three responses to initial fluid resuscitation in table form; they are favourite short-answer and viva questions.',
    'Be able to list the immediately life-threatening chest injuries found in the primary survey and contrast them with the potentially life-threatening injuries found in the secondary survey.',
    'Quote the thresholds for thoracotomy in haemothorax (1,500 mL immediately or about 200 mL/h for 2–4 hours) as guides, and add that physiology drives the decision.',
    'State the CRASH-2 dose and timing of tranexamic acid exactly, and mention that late administration (after 3 hours) was associated with harm.',
    'In paediatric trauma questions, remember weight estimation, the 20 mL/kg bolus, intraosseous access and why surgical cricothyroidotomy is avoided under about 12 years.',
    'For pregnancy, always mention left uterine displacement, early obstetric involvement, fetal monitoring and anti-D for Rhesus-negative mothers.',
  ],

  clinicalPearls: [
    'Ask the patient a question as you introduce yourself: a clear answer tells you the airway, breathing and brain perfusion are adequate for now.',
    'Agitation and aggression in a trauma patient are hypoxia or hypovolaemia until proven otherwise, not simply alcohol.',
    'A hypotensive adult with a head injury is bleeding somewhere else; look in the chest, abdomen, pelvis, long bones and on the floor.',
    'The first sign of trouble in a young patient is often a rising heart rate or a falling urine output, long before the blood pressure falls.',
    'Distended neck veins may be absent in tension pneumothorax or tamponade when the patient is also hypovolaemic.',
    'If the patient deteriorates at any point, stop what you are doing and go back to A.',
    'Tie a sheet around the pelvis at the level of the greater trochanters; it costs nothing and can buy time for a bleeding pelvic fracture.',
    'Cover the patient after every examination; a tropical climate does not prevent hypothermia in a shocked, wet, undressed patient.',
  ],

  commonMistakes: [
    'Waiting for a chest radiograph before decompressing a clinically obvious tension pneumothorax.',
    'Giving several litres of crystalloid to a patient who is still bleeding instead of giving blood early and arranging haemorrhage control.',
    'Sending an unstable patient to the CT scanner, where monitoring and resuscitation are limited.',
    'Attributing confusion or a low GCS to alcohol without excluding hypoxia, hypotension, hypoglycaemia and head injury.',
    'Inserting a urethral catheter in a patient with blood at the meatus or a perineal haematoma after pelvic trauma.',
    'Placing a pelvic binder over the iliac crests instead of the greater trochanters, or repeatedly springing an unstable pelvis.',
    'Forgetting the secondary or tertiary survey after an emergency operation, leading to missed fractures and visceral injuries.',
    'Delaying transfer to arrange investigations that will be repeated at the receiving hospital.',
  ],

  references: [
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'ATLS Subcommittee, American College of Surgeons Committee on Trauma, International ATLS working group. Advanced trauma life support (ATLS): the ninth edition. J Trauma Acute Care Surg. 2013;74(5):1363–1366.',
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Section on trauma.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'Trunkey DD. Trauma. Accidental and intentional injuries account for more years of life lost in the U.S. than cancer and heart disease. Sci Am. 1983;249(2):28–35.',
    'Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.',
    'Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94–99.',
    'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.',
    'Mock C, Lormand JD, Goosen J, Joshipura M, Peden M. Guidelines for Essential Trauma Care. Geneva: World Health Organization; 2004.',
    'World Health Organization. Global Status Report on Road Safety 2023. Geneva: World Health Organization; 2023.',
    'World Health Organization, International Committee of the Red Cross. Basic Emergency Care: Approach to the Acutely Ill and Injured. Geneva: World Health Organization; 2018.',
    'Federal Republic of Nigeria. National Health Act, 2014. Official Gazette; 2014.',
    'Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshots Act, 2017.',
    'Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159–173.',
    'Carney N, Totten AM, O\'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old commercial motorcyclist is brought in after colliding with a lorry. He is groaning, his respiratory rate is 34/min, pulse 128/min and blood pressure 86/50 mmHg. Breath sounds are absent on the left, the left chest is hyper-resonant and his neck veins are distended. Oxygen is running. What is the most appropriate next step?`,
      options: [
        `Request an urgent portable chest radiograph`,
        `Perform rapid sequence intubation`,
        `Decompress the left chest immediately`,
        `Give 1 litre of warmed crystalloid and reassess`,
        `Perform an eFAST examination first`,
      ],
      correctAnswer: 2,
      explanation: `The combination of respiratory distress, hypotension, distended neck veins, absent breath sounds and hyper-resonance is tension pneumothorax, a clinical diagnosis that needs immediate decompression by needle or finger thoracostomy followed by a chest drain. Waiting for a radiograph or ultrasound is a classic fatal error. Intubating and starting positive-pressure ventilation before decompression may worsen the tension and precipitate arrest. Fluid will not correct an obstructive cause of shock, although it may be given once the chest has been decompressed.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old man is brought in 30 minutes after a road traffic crash. His GCS is E1 V2 M4, he is snoring, and his saturation is 89% on a non-rebreathing mask after a jaw thrust and oropharyngeal airway. There is no obvious facial injury. What is the most appropriate airway management?`,
      options: [
        `Rapid sequence orotracheal intubation with manual in-line stabilisation`,
        `Insert a nasopharyngeal airway in addition to the oropharyngeal airway`,
        `Insert a laryngeal mask airway and transfer to the CT scanner`,
        `Perform an immediate surgical cricothyroidotomy`,
        `Continue bag–mask ventilation until the cervical spine is cleared radiologically`,
      ],
      correctAnswer: 0,
      explanation: `A GCS of 7 with failure to maintain oxygenation despite basic manoeuvres is a clear indication for a definitive airway. Orotracheal intubation by rapid sequence induction with manual in-line stabilisation is standard. A nasopharyngeal airway or laryngeal mask does not protect against aspiration and is not definitive. Surgical cricothyroidotomy is reserved for failure to intubate and oxygenate or for severe facial and airway injury. Waiting for radiological clearance of the spine before securing the airway puts airway priority behind spinal protection, which is wrong.`,
    },
    {
      id: 'q3',
      question: `A 24-year-old man was stabbed in the right chest. After chest drain insertion 1,700 mL of blood drains immediately. His blood pressure is 78/40 mmHg despite 2 units of blood. What is the most appropriate next step?`,
      options: [
        `Clamp the chest drain to tamponade the bleeding`,
        `Observe the drain hourly for the next 4 hours`,
        `Request CT angiography of the chest`,
        `Insert a second chest drain in the same hemithorax`,
        `Proceed to urgent thoracotomy while continuing transfusion`,
      ],
      correctAnswer: 4,
      explanation: `Immediate drainage of 1,500 mL or more, together with persistent shock despite transfusion, indicates massive haemothorax with ongoing bleeding and is an indication for urgent thoracotomy. Observing for 4 hours applies to continued drainage over about 200 mL/h in a patient who is otherwise stabilising, not to this unstable man. CT is only for stable patients. Clamping the drain does not stop the bleeding and risks tension physiology. A second drain adds nothing when the problem is a bleeding vessel needing surgical control.`,
    },
    {
      id: 'q4',
      question: `A 40-year-old man has a closed femoral shaft fracture and a pelvic fracture after a crash. His pulse is 132/min, blood pressure 82/56 mmHg, respiratory rate 32/min, he is confused and his urine output is minimal. Which class of haemorrhage best fits these findings?`,
      options: [
        `Class I`,
        `Class III or IV`,
        `Class II`,
        `Neurogenic shock rather than haemorrhage`,
        `Compensated shock with no transfusion requirement`,
      ],
      correctAnswer: 1,
      explanation: `Marked tachycardia, hypotension, tachypnoea, confusion and minimal urine output indicate loss of more than 30% of blood volume, which is class III moving to class IV haemorrhage and needs immediate transfusion and haemorrhage control. Class I and II haemorrhage do not cause hypotension or a fall in conscious level. Neurogenic shock produces hypotension with bradycardia and warm peripheries, and in any case haemorrhage must be excluded first in a patient with two major bleeding fractures. This patient is clearly decompensated.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old woman injured in a bus crash has a pulse of 124/min and blood pressure 88/60 mmHg. After 1 litre of warmed crystalloid, her pulse falls to 96/min and her blood pressure rises to 110/70 mmHg, but 20 minutes later her pulse is 125/min and her blood pressure 85/55 mmHg. What does this response most likely indicate?`,
      options: [
        `Minimal blood loss requiring only crystalloid maintenance`,
        `Neurogenic shock requiring vasopressors`,
        `A non-haemorrhagic cause of shock`,
        `Ongoing haemorrhage needing blood and haemorrhage control`,
        `Adequate resuscitation with no further intervention needed`,
      ],
      correctAnswer: 3,
      explanation: `Improvement followed by recurrence of tachycardia and hypotension is a transient response, which indicates continuing haemorrhage, typically of 20–40% of blood volume. She needs blood, early surgical involvement and identification and control of the source. A rapid responder stays stable after the bolus and has minimal loss. A non-haemorrhagic cause such as tamponade or tension pneumothorax usually shows no response at all. Neurogenic shock is diagnosed only after bleeding has been excluded and is suggested by bradycardia with warm peripheries.`,
    },
    {
      id: 'q6',
      question: `A 26-year-old man arrives 90 minutes after a gunshot wound to the abdomen. His blood pressure is 80/50 mmHg and theatre is being prepared. Which dosing of tranexamic acid is most appropriate?`,
      options: [
        `1 g IV over 10 minutes, then 1 g IV over 8 hours`,
        `250 mg IV bolus only, once`,
        `1 g orally every 8 hours for 3 days`,
        `Not indicated because more than 1 hour has passed`,
        `10 mg/kg IV over 1 minute repeated every 30 minutes`,
      ],
      correctAnswer: 0,
      explanation: `CRASH-2 showed that tranexamic acid reduces death from bleeding when given within 3 hours of injury, using 1 g intravenously over 10 minutes followed by 1 g infused over 8 hours. At 90 minutes he is within the window, so it should be given now. The benefit is greatest when given early but extends to 3 hours, so 1 hour is not the cut-off. A 250 mg bolus is far below the trial dose, and oral or repeated small doses are not the evidence-based trauma regimen; giving it after 3 hours was associated with increased death from bleeding.`,
    },
    {
      id: 'q7',
      question: `A 19-year-old man with a stab wound to the right thigh is bleeding briskly from the wound. He is talking but pale, and his radial pulse is weak. Firm direct pressure has not controlled the bleeding. What is the most appropriate immediate step?`,
      options: [
        `Secure the airway with an oropharyngeal airway first`,
        `Obtain intravenous access before addressing the bleeding`,
        `Apply a tourniquet proximal to the wound and record the time`,
        `Probe the wound to identify the bleeding vessel`,
        `Elevate the limb and give oral fluids`,
      ],
      correctAnswer: 2,
      explanation: `Exsanguinating external haemorrhage is controlled first in the xABCDE sequence because it can kill within minutes. When direct pressure fails, a tourniquet applied proximal to the wound, tightened until bleeding stops, with the time recorded, is the correct step. He is talking, so an airway adjunct is not the priority. Access is needed but should not delay haemorrhage control. Probing the wound in the resuscitation room causes further bleeding and should be done in theatre. Elevation alone is ineffective and oral fluids are inappropriate.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old woman with blunt abdominal trauma has a blood pressure of 82/50 mmHg despite 2 units of blood. Her chest and pelvic radiographs are normal and there is no external bleeding. A bedside FAST shows free fluid in Morison's pouch. What is the most appropriate next step?`,
      options: [
        `CT scan of the abdomen with contrast`,
        `Diagnostic peritoneal lavage to confirm the finding`,
        `Repeat FAST in 30 minutes`,
        `Non-operative management with serial examinations`,
        `Urgent laparotomy`,
      ],
      correctAnswer: 4,
      explanation: `A positive FAST in a patient with persistent shock and no other source of bleeding indicates intraperitoneal haemorrhage needing urgent laparotomy. CT is for stable patients only, and transferring her to the scanner risks death outside the resuscitation room. DPL adds nothing once FAST has shown free fluid. Repeating FAST delays definitive treatment. Non-operative management of solid organ injury is reserved for haemodynamically normal patients in a setting with monitoring and immediate access to theatre.`,
    },
    {
      id: 'q9',
      question: `A 33-year-old man was knocked down by a car and has a pelvic fracture on radiograph. He has blood at the urethral meatus and a perineal haematoma. He needs his urine output monitored. What is the most appropriate action?`,
      options: [
        `Insert a urethral catheter gently using lubricant gel`,
        `Avoid catheterisation and monitor clinically only`,
        `Insert a urethral catheter with a smaller-gauge tube`,
        `Perform a retrograde urethrogram, and place a suprapubic catheter if injury is confirmed`,
        `Insert a coudé-tipped catheter under local anaesthesia`,
      ],
      correctAnswer: 3,
      explanation: `Blood at the meatus and perineal haematoma after pelvic fracture suggest urethral injury. Blind urethral catheterisation, whatever the catheter type or size, may convert a partial tear into a complete one, so a retrograde urethrogram should be done first where possible, and urine drained by a suprapubic catheter if injury is confirmed or catheterisation is unsafe. Monitoring without any urine output measurement deprives the team of a key marker of perfusion in a shocked patient with a pelvic fracture.`,
    },
    {
      id: 'q10',
      question: `A 22-year-old man has an isolated severe head injury after a fall from a palm tree. His GCS is 7 and he is intubated. His blood pressure is 92/60 mmHg and his abdomen and chest are clear on eFAST. The registrar suggests permissive hypotension. What blood pressure target is most appropriate?`,
      options: [
        `Systolic 80–90 mmHg until CT is done`,
        `Systolic at least 110 mmHg`,
        `Mean arterial pressure 50 mmHg`,
        `Any pressure that maintains a palpable radial pulse`,
        `Systolic 70 mmHg to reduce intracranial bleeding`,
      ],
      correctAnswer: 1,
      explanation: `Permissive hypotension is contraindicated in traumatic brain injury, because hypotension reduces cerebral perfusion and greatly increases mortality from secondary brain injury. For a patient aged 15–49 years with brain injury, ATLS suggests keeping systolic pressure at least 110 mmHg. Targets of 80–90 mmHg systolic, a palpable radial pulse or a mean pressure of 50 mmHg are for bleeding patients without brain injury and would be harmful here. Lowering pressure to reduce intracranial bleeding has no supporting evidence.`,
    },
    {
      id: 'q11',
      question: `A 6-year-old boy hit by a car is pale with a heart rate of 160/min, capillary refill of 4 seconds and a blood pressure of 90/60 mmHg. Two attempts at peripheral cannulation have failed. What is the most appropriate next step?`,
      options: [
        `Further attempts at peripheral cannulation`,
        `Insertion of a subclavian central venous catheter`,
        `Oral rehydration solution while awaiting senior help`,
        `Observe because his blood pressure is normal`,
        `Intraosseous access and a 20 mL/kg bolus of warmed crystalloid`,
      ],
      correctAnswer: 4,
      explanation: `Tachycardia and prolonged capillary refill indicate shock in a child even when the blood pressure is normal, because children compensate well until late. When peripheral access fails, intraosseous access in the proximal tibia is quick and reliable, and the initial bolus is 20 mL/kg of warmed isotonic crystalloid, followed by blood if there is no response. Repeated peripheral attempts waste time. Subclavian lines in a shocked child are difficult and risky. Observing because of a normal blood pressure misses compensated shock.`,
    },
    {
      id: 'q12',
      question: `A 29-year-old woman who is 32 weeks pregnant is brought in after a car crash, lying supine on a spinal board. Her blood pressure is 84/50 mmHg and pulse 118/min. What is the most appropriate immediate step?`,
      options: [
        `Manually displace the uterus to the left or tilt the board to the left`,
        `Perform an immediate caesarean section`,
        `Commence cardiotocography before any other intervention`,
        `Start a vasopressor infusion`,
        `Raise the legs and give no fluids until the obstetrician arrives`,
      ],
      correctAnswer: 0,
      explanation: `After about 20 weeks, the uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and cardiac output. Manual left uterine displacement or a left tilt of the spinal board is an immediate, simple step, along with full resuscitation of the mother, which is the best treatment for the fetus. Caesarean section is not indicated unless there is maternal arrest or a separate obstetric indication. Fetal monitoring is important but must not delay maternal resuscitation, and vasopressors do not treat hypovolaemia.`,
    },
    {
      id: 'q13',
      question: `A 31-year-old man who was stabbed in the left parasternal region has a blood pressure of 76/50 mmHg, distended neck veins, quiet heart sounds and normal bilateral breath sounds. The pericardial view on FAST shows fluid. A surgeon is available in the hospital. What is the most appropriate management?`,
      options: [
        `Bilateral needle decompression of the chest`,
        `Insert a left chest drain and observe`,
        `Rapid infusion of 2 litres of crystalloid`,
        `Immediate operative exploration to relieve tamponade and repair the heart`,
        `CT scan of the chest before deciding`,
      ],
      correctAnswer: 3,
      explanation: `Hypotension, distended neck veins and muffled heart sounds with pericardial fluid on FAST after a precordial stab wound indicate cardiac tamponade. Definitive treatment is operative, by thoracotomy or sternotomy, relieving the tamponade and repairing the cardiac wound; pericardiocentesis is only temporising when surgery is unavailable. Normal breath sounds argue against tension pneumothorax, so needle decompression and a chest drain miss the problem. Large volumes of fluid only buy minutes, and CT is inappropriate in an unstable patient.`,
    },
    {
      id: 'q14',
      question: `A 25-year-old man fell from a building and landed on his feet. He is alert with a GCS of 15, but has severe pain from bilateral calcaneal fractures. He has no neck pain, but you notice that he was drinking alcohol. Which statement about his cervical spine is most accurate?`,
      options: [
        `It can be cleared clinically because he has no neck pain`,
        `It can be cleared once he can rotate his neck 45 degrees`,
        `It cannot be cleared clinically and requires imaging`,
        `It does not need assessment because the injury was to the feet`,
        `It can be cleared because his GCS is 15`,
      ],
      correctAnswer: 2,
      explanation: `The NEXUS criteria require the absence of intoxication and of a painful distracting injury before the cervical spine can be cleared clinically; this patient has both, and a fall from height is also a dangerous mechanism in the Canadian C-spine rule. He therefore needs spinal motion restriction and imaging, ideally CT. Absence of neck pain, a GCS of 15 or ability to rotate the neck are not sufficient here. Falls onto the feet transmit axial forces up the spine and are associated with spinal fractures.`,
    },
    {
      id: 'q15',
      question: `A 68-year-old man on bisoprolol for hypertension fell down a flight of stairs. His pulse is 72/min and blood pressure 108/70 mmHg. He has left lower rib fractures and left upper quadrant tenderness. Which statement best guides his management?`,
      options: [
        `His vital signs are normal so significant bleeding is unlikely`,
        `His beta-blocker may mask tachycardia, so occult haemorrhage must be actively sought`,
        `His rib fractures are minor and need no specific care`,
        `Older patients tolerate haemorrhage better than younger patients`,
        `He can be discharged with oral analgesia after a normal chest radiograph`,
      ],
      correctAnswer: 1,
      explanation: `Beta-blockers blunt the tachycardic response to haemorrhage, and in an older adult a systolic pressure around 110 mmHg may already represent shock. Left lower rib fractures with left upper quadrant tenderness suggest splenic injury, so occult haemorrhage must be actively sought with FAST, lactate or base deficit and CT if stable. Older patients tolerate bleeding worse, not better. Rib fractures in older adults carry a high risk of pneumonia and death and need careful analgesia, and discharge is unsafe.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old man has been in a crash. A pelvic radiograph shows an open-book pelvic fracture and his blood pressure is 80/50 mmHg. Which is the most appropriate immediate measure to reduce pelvic bleeding?`,
      options: [
        `Repeated springing of the pelvis to assess stability`,
        `A binder placed around the iliac crests`,
        `Insertion of a urinary catheter to decompress the bladder`,
        `A pelvic binder or sheet placed at the level of the greater trochanters`,
        `Immediate laparotomy to pack the pelvis`,
      ],
      correctAnswer: 3,
      explanation: `In a shocked patient with an open-book pelvic fracture, a binder or tightly tied sheet at the level of the greater trochanters reduces pelvic volume and helps tamponade venous and bony bleeding. A binder over the iliac crests is ineffective and can widen the fracture. Repeated springing dislodges clot and increases bleeding. A urinary catheter does not control bleeding and may be contraindicated by urethral injury. Laparotomy does not control extraperitoneal pelvic bleeding and may make it worse; preperitoneal packing or angioembolisation are later options.`,
    },
    {
      id: 'q17',
      question: `A 37-year-old man with a GCS of 7 and left rib fractures after a crash is intubated for transfer to a neurosurgical centre two hours away. Tube depth was confirmed on a chest radiograph. Twenty minutes later his saturation falls to 82%, his blood pressure to 78/40 mmHg, and breath sounds are absent on the left. The end-tidal carbon dioxide trace is present. What is the most likely cause?`,
      options: [
        `Tension pneumothorax`,
        `Oesophageal intubation`,
        `Cardiac tamponade`,
        `Aspiration of gastric contents into the right lung`,
        `Hypovolaemic shock`,
      ],
      correctAnswer: 0,
      explanation: `Sudden desaturation and hypotension with absent breath sounds on the side of rib fractures after starting positive-pressure ventilation is typical of tension pneumothorax, commonly caused in hospital by ventilating a patient with an occult lung injury. It needs immediate decompression. A persisting end-tidal carbon dioxide trace makes oesophageal intubation unlikely, and confirmed tube depth argues against right main bronchus intubation. Tamponade and hypovolaemia cause shock but not unilateral absent breath sounds. Aspiration would usually affect the right lung.`,
    },
    {
      id: 'q18',
      question: `A 23-year-old man is brought in after a gunshot wound to the chest. He lost his pulse 3 minutes before arrival in the emergency room. A surgeon is present and a theatre is available. What is the most appropriate immediate management?`,
      options: [
        `Continue standard chest compressions and adrenaline for 20 minutes`,
        `Declare death because traumatic cardiac arrest is not survivable`,
        `Transfer to the CT scanner to identify the injury`,
        `Give 2 litres of crystalloid and reassess for a pulse`,
        `Resuscitative thoracotomy, addressing tamponade and haemorrhage`,
      ],
      correctAnswer: 4,
      explanation: `In penetrating chest trauma with recent loss of signs of life, resuscitative thoracotomy can release tamponade, control cardiac and hilar bleeding and allow aortic cross-clamping; outcomes are best in this group when a surgeon is present. Standard compressions and adrenaline do not treat the likely causes, which are hypovolaemia, tamponade and tension pneumothorax. Traumatic arrest is survivable when reversible causes are treated quickly. CT is inappropriate, and crystalloid alone will not save a patient with a bleeding cardiac wound.`,
    },
    {
      id: 'q19',
      question: `A 34-year-old man has a liver laceration, a mesenteric tear and a small bowel perforation at laparotomy. After 2 hours of surgery his temperature is 34.2 °C, his arterial pH is 7.12 and the wound edges ooze diffusely. What is the most appropriate operative strategy?`,
      options: [
        `Complete formal hepatic resection and bowel anastomosis now`,
        `Close the abdomen primarily and transfer to the ward`,
        `Abbreviate the operation with packing, control of contamination and temporary abdominal closure`,
        `Give 3 litres of crystalloid and continue the definitive repair`,
        `Perform a right hemicolectomy to prevent later leaks`,
      ],
      correctAnswer: 2,
      explanation: `Hypothermia, acidosis and coagulopathy (diffuse oozing) form the lethal triad and are indications for damage control surgery: pack the liver, control contamination by stapling or tying off injured bowel without anastomosis, apply a temporary abdominal closure, and resuscitate in intensive care before a planned return to theatre. Prolonged definitive repair at this point risks death on the table. Primary closure risks abdominal compartment syndrome. More crystalloid worsens coagulopathy, and an unnecessary resection lengthens the operation.`,
    },
    {
      id: 'q20',
      question: `A 47-year-old woman was struck by a motorcycle. During the secondary survey her pulse rises from 98/min to 130/min and her blood pressure falls to 84/50 mmHg. What should the doctor do next?`,
      options: [
        `Complete the secondary survey quickly, then deal with the shock`,
        `Stop the secondary survey and repeat the primary survey`,
        `Send her for CT to find the cause`,
        `Give intramuscular morphine for pain, which may explain the tachycardia`,
        `Start a vasopressor infusion and continue the examination`,
      ],
      correctAnswer: 1,
      explanation: `Any deterioration during the secondary survey means stopping and returning to the primary survey, reassessing airway, breathing and circulation to find and treat the cause, such as ongoing haemorrhage or a developing tension pneumothorax. Completing the head-to-toe examination first delays life-saving treatment. CT is inappropriate in an unstable patient. Pain may cause tachycardia but not hypotension, and intramuscular drugs are poorly absorbed in shock. Vasopressors do not treat hypovolaemia and may mask ongoing bleeding.`,
    },
    {
      id: 'q21',
      question: `Ten casualties arrive at a district hospital after a bus crash. Using START triage, a man who cannot walk is breathing at 36 breaths/min with a radial pulse present and obeys commands. Which category should he be assigned?`,
      options: [
        `Minor (green)`,
        `Delayed (yellow)`,
        `Expectant (black)`,
        `Not triaged until the walking wounded are seen`,
        `Immediate (red)`,
      ],
      correctAnswer: 4,
      explanation: `In START triage, any non-walking patient whose respiratory rate is over 30 per minute is categorised as immediate (red), whatever the perfusion and mental status. He would be delayed (yellow) only if his breathing, perfusion and mental status were all within limits. Minor (green) is for the walking wounded. Expectant (black) is for patients not breathing after the airway is opened. Triage applies to every casualty, in order of assessment, not after the walking wounded have been seen.`,
    },
    {
      id: 'q22',
      question: `A 27-year-old man with a fractured femur was in a crash 3 hours ago. His blood pressure is 120/80 mmHg and pulse 92/min after splinting and 1 litre of crystalloid. An arterial blood gas shows a base deficit of −9 mEq/L and lactate of 5.2 mmol/L. How should these results be interpreted?`,
      options: [
        `They are normal after a crash and need no action`,
        `They reflect alcohol use and can be ignored`,
        `They indicate respiratory acidosis requiring intubation`,
        `They suggest ongoing hypoperfusion despite normal vital signs`,
        `They are caused by the crystalloid infusion alone`,
      ],
      correctAnswer: 3,
      explanation: `Base deficit and lactate are more sensitive markers of tissue hypoperfusion than pulse and blood pressure. A base deficit of −9 and lactate above 4 mmol/L suggest ongoing occult shock, as in class III haemorrhage, despite apparently normal vital signs, prompting a search for bleeding and early blood transfusion. These are metabolic, not respiratory, changes. Alcohol can raise lactate modestly but must never be assumed to be the cause. Crystalloid may cause a mild hyperchloraemic acidosis but not this degree with a raised lactate.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man has severe facial injuries after an assault, with a mobile midface, heavy bleeding into the mouth and stridor. Two attempts at orotracheal intubation fail and his saturation is falling despite bag–mask ventilation. What is the most appropriate next step?`,
      options: [
        `A third attempt at orotracheal intubation by the same operator`,
        `Surgical cricothyroidotomy`,
        `Insertion of a nasopharyngeal airway`,
        `Blind nasotracheal intubation`,
        `Needle cricothyroidotomy and transfer for formal tracheostomy the next day`,
      ],
      correctAnswer: 1,
      explanation: `This is a can't-intubate, can't-oxygenate situation in an adult with severe maxillofacial trauma, which is the classic indication for a surgical cricothyroidotomy. Repeated attempts by the same operator waste time and worsen trauma and hypoxia. A nasopharyngeal airway and blind nasal intubation are dangerous in midface fractures and are unlikely to work in heavy bleeding. Needle cricothyroidotomy is the choice for young children and gives poor ventilation, usable only for a limited time, not until the next day.`,
    },
    {
      id: 'q24',
      question: `A 39-year-old man with a fractured femur and a GCS of 15 has been resuscitated after a crash. He was immediately taken for an orthopaedic damage control procedure. On the ward the next day he complains of pain in his left wrist. Which process is designed to detect this kind of injury?`,
      options: [
        `A tertiary survey within 24 hours, with review of all imaging`,
        `A repeat primary survey every hour`,
        `A second FAST scan`,
        `A full trauma CT for every patient on admission`,
        `Discharge with outpatient review`,
      ],
      correctAnswer: 0,
      explanation: `Missed injuries, especially of the hands, feet and spine, are common in multiply injured patients and in those who go straight to theatre before a full secondary survey. A tertiary survey, a repeat complete examination with review of all results and imaging within about 24 hours and again when the patient is awake and mobile, detects many of them. Repeated primary surveys look for threats to life, not peripheral fractures. FAST does not detect fractures. CT for every patient is neither feasible nor sufficient for distal limb injuries.`,
    },
    {
      id: 'q25',
      question: `A 20-year-old student with a gunshot wound to the thigh is brought to a Nigerian private hospital. The accompanying police have not yet written a report and the family has no money for a deposit. He is bleeding and hypotensive. What is the most appropriate action by the doctor on duty?`,
      options: [
        `Refuse admission until a police report is obtained`,
        `Refer him to a government hospital without treatment`,
        `Begin emergency treatment immediately and report the case to the police as required`,
        `Wait for the family to pay a deposit, then start treatment`,
        `Give oral analgesia and ask the family to buy consumables first`,
      ],
      correctAnswer: 2,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires hospitals to treat gunshot victims immediately, without demanding a police report or a deposit, and to report the case to the police. The National Health Act 2014 also forbids refusing emergency treatment. Refusing, delaying for payment or transferring an unstable bleeding patient without treatment exposes him to preventable death. Asking the family to buy consumables before treatment causes the same delay; payment issues are resolved after resuscitation.`,
    },
  ],
};

export default article;
