import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Management of Trauma Patients: Principles of Care from Arrival to Recovery',

  overview: `A 24-year-old trader is brought to the Children's and Adult Emergency Department at night after a commercial motorcycle he was riding as a passenger was hit by a bus. In the first hour he is resuscitated along familiar lines: airway, breathing, circulation, disability, exposure. But the injured patient does not stop being a trauma patient when the primary survey is finished. Over the next hours and days he will need decisions about whether and when to operate, how much blood to give and in what ratio, which injuries to fix now and which to fix later, how to prevent clots, infection and pressure sores, how to feed him, when to look again for injuries that were missed, and how to return him to work. Many trauma deaths in our hospitals happen not in the first ten minutes but in the hours and days that follow, from bleeding that was not controlled in time, from a missed injury, or from the complications of prolonged shock.

**Trauma** (injury) is physical damage to the body caused by the transfer of energy (mechanical, thermal, chemical, electrical or radiation) at a rate or amount that exceeds the tolerance of tissue, or by the sudden absence of essentials such as oxygen or heat. **Major trauma** is usually defined as injury that is life-threatening or potentially life-changing; for research and audit it is often defined as an Injury Severity Score greater than 15 points. **Polytrauma** describes significant injury to at least two body regions, with a systemic physiological response; definitions vary, and the Berlin consensus requires an Abbreviated Injury Scale score of 3 or more in at least two regions plus at least one physiological derangement such as hypotension, unconsciousness, acidosis, coagulopathy or advanced age.

This lecture deals with **the whole course of care of the injured patient**: the systems that bring the patient to hospital, the organisation of the trauma team, the biology of injury (the metabolic response, the lethal triad and trauma-induced coagulopathy), mechanism and kinematics, injury scoring, the logic of damage control, the priorities for each body region, definitive and ward care, the tertiary survey, complications, special groups, mass casualty incidents, rehabilitation and the legal duties of the doctor in Nigeria. The detail of the primary survey itself, and of chest, abdominal, urological and burn injury, is covered in companion articles in the library; here those topics are placed within the overall plan so that the reader can manage a patient from the door of the emergency department to discharge.

For the medical student on the Surgery 2 posting, the aim is to understand the overall plan of trauma care and to be able to present an injured patient logically. For the house officer, the aim is to keep the patient safe on the ward and in the emergency room: recognising deterioration, ordering the right investigations, giving tetanus prophylaxis, analgesia and thromboprophylaxis, and calling for help early. For the junior resident preparing for the WACS or NPMCN membership examinations, the aim is to understand the physiology that underlies modern practice (damage control resuscitation and surgery, balanced transfusion, tranexamic acid, the avoidance of secondary injury) and to adapt it to a hospital where blood, CT scanning and intensive care beds are limited.`,

  learningObjectives: [
    'Define trauma, major trauma and polytrauma, and summarise the global and Nigerian burden of injury and the trimodal distribution of trauma death.',
    'Describe the components of a trauma system, from prehospital care and triage to rehabilitation, and the organisation and roles of a hospital trauma team.',
    'Explain the metabolic and neuroendocrine response to injury, the lethal triad and the mechanisms of trauma-induced coagulopathy, and relate them to resuscitation.',
    'Use mechanism of injury and kinematics to predict injury patterns, and calculate and interpret common injury severity scores (AIS, ISS, RTS, Kampala Trauma Score).',
    'Apply the principles of damage control resuscitation and damage control surgery, including their indications, phases and endpoints.',
    'Set priorities for the management of head, spinal, maxillofacial, neck, chest, abdominal, pelvic and extremity injuries in the multiply injured patient.',
    'Plan definitive ward and critical care for the trauma patient, including the tertiary survey, analgesia, tetanus and antibiotic prophylaxis, thromboprophylaxis and nutrition.',
    'Recognise and manage the major complications of trauma, including abdominal compartment syndrome, rhabdomyolysis, fat embolism, ARDS, venous thromboembolism and sepsis.',
    'Modify management for children, older adults and pregnant women, triage patients in a mass casualty incident, and adapt care to a resource-limited Nigerian setting within the law.',
  ],

  sections: [
    {
      title: 'Definitions, Burden of Injury and Patterns of Death',
      content: `Injury is one of the great neglected epidemics. The World Health Organization estimates that injuries cause about 4.4 million deaths every year, close to one in twelve of all deaths, and many tens of millions more people are left with temporary or permanent disability. Road traffic injury alone kills about 1.2 million people a year according to the WHO Global Status Report on Road Safety 2023, and it is the leading cause of death for children and young people aged 5–29 years. More than 90% of road traffic deaths occur in low- and middle-income countries, and the African region has the highest road traffic death rate in the world, even though it has a small share of the world's vehicles.

Injury is a disease of the young and economically productive. A single death or permanent disability in a young breadwinner can push an extended family into poverty, and the cost to a country is measured not only in deaths but in disability-adjusted life years lost.`,
      subsections: [
        {
          title: 'The Nigerian and West African picture',
          content: `Reliable national injury data for Nigeria are incomplete because many deaths happen before hospital and are never registered, and few hospitals keep a trauma registry. What is clear from hospital series across the country, including Enugu, is the pattern:

- **Road traffic crashes** are the leading cause of injury admissions in most Nigerian hospitals. Commercial motorcycles (okada) and tricycles (keke) carry a large share of the burden, with head injuries, lower limb fractures and degloving injuries prominent among riders and passengers who do not wear helmets.
- **Interpersonal and communal violence** produces stab wounds, machete (matchet) injuries and gunshot wounds, the latter increasingly from armed robbery, kidnapping and communal conflict.
- **Falls** from height (buildings under construction, trees such as palm trees during harvesting) produce spinal and calcaneal fractures.
- **Burns** include mass casualty events from petrol tanker crashes and pipeline explosions, and domestic burns in children.
- **Occupational and agricultural injuries** and domestic falls in older adults are under-reported.

The Federal Road Safety Corps publishes crash statistics, but these count reported crashes and are known to under-estimate deaths. When you quote figures in an examination, give a source or describe the pattern rather than invent a number.`,
        },
        {
          title: 'The trimodal distribution of death',
          content: `Trunkey's description of trauma deaths (1983) remains the foundation of trauma system design:

| Peak | Timing | Typical causes | What reduces it |
|---|---|---|---|
| First (immediate) | Seconds to minutes | Severe brain or high cervical cord injury, rupture of heart, aorta or great vessels | Injury prevention: helmets, seat belts, speed limits, road design |
| Second (early) | Minutes to a few hours | Extradural and subdural haematoma, haemopneumothorax, splenic and liver injury, pelvic fracture, multiple injuries with blood loss | Rapid prehospital care, a structured primary survey, haemorrhage control and timely operation |
| Third (late) | Days to weeks | Sepsis, multiple organ dysfunction, pulmonary embolism, missed injury | Good critical and ward care, the tertiary survey, prevention of complications |

In mature trauma systems the third peak has shrunk and many deaths cluster in the first hours, giving a more bimodal pattern. In Nigeria, where prehospital care is limited and transfer is slow, the second peak remains the biggest opportunity: most of these deaths are from haemorrhage, airway compromise and expanding intracranial haematomas, and many are preventable.`,
        },
        {
          title: 'Preventable death and the golden hour',
          content: `A **preventable death** is one in which the injuries were survivable and the death followed a recognisable error or delay. Reviews in many countries identify the same failures: delay in controlling haemorrhage, failure to secure the airway, failure to decompress a tension pneumothorax, missed intra-abdominal bleeding, and delayed transfer. The phrase **golden hour** (popularised by R Adams Cowley) captures the idea that the earlier these problems are treated the better the outcome; the evidence does not support a fixed 60-minute cut-off, but the principle that time to haemorrhage control matters is sound. Morbidity and mortality meetings that review every trauma death are one of the most effective tools a department has to reduce preventable death.`,
        },
      ],
    },
    {
      title: 'Trauma Systems, Prehospital Care, Transfer and Disasters',
      content: `A **trauma system** is an organised, coordinated effort in a defined geographical area that delivers the full range of care to all injured patients, integrated with the local public health system. It is far more than a single trauma centre. Systematic reviews of trauma system implementation in high-income countries show reductions in mortality, and the WHO Guidelines for Essential Trauma Care set out the minimum resources that every level of facility should have, from the primary health centre to the tertiary hospital.`,
      subsections: [
        {
          title: 'Components of a trauma system',
          content: `1. Injury prevention: legislation and enforcement (helmets, seat belts, drink driving, speed), road engineering and public education.
2. Prehospital care: bystander first aid, an emergency telephone number, ambulance dispatch, trained responders and protocols for where to take the patient.
3. Field triage and destination policy: the most severely injured patients go directly to the hospital able to treat them, rather than to the nearest facility.
4. Hospital care at designated levels, with written protocols and a trauma team.
5. Inter-facility transfer with agreed criteria and communication.
6. Rehabilitation: physiotherapy, occupational therapy, prosthetics, psychological support and return to work.
7. Data and quality improvement: trauma registries, audit and mortality review.
8. Disaster and mass casualty planning.

In most of Nigeria, components 2, 3 and 7 are weak. Many patients are brought in by bystanders, commercial drivers or police in private vehicles, without spinal precautions, splints or haemorrhage control. Some states run public ambulance services, and the Federal Road Safety Corps operates roadside clinics and ambulances on some highways, but coverage is uneven. Training lay first responders (for example commercial drivers) in basic skills such as bleeding control and safe positioning has been shown in several African countries to be feasible and inexpensive.`,
        },
        {
          title: 'Prehospital priorities',
          content: `The prehospital phase should be short and focused. The key tasks are:

- Make the scene safe for rescuers and the patient.
- Control catastrophic external bleeding with direct pressure, packing and, for limbs, a tourniquet.
- Open the airway (jaw thrust), place the patient on the side if unconscious and the airway is at risk, and give oxygen if available.
- Restrict spinal movement in patients at risk, without delaying life-saving treatment.
- Splint obvious long-bone fractures and apply a pelvic binder (or a folded sheet tied around the greater trochanters) if pelvic injury is suspected.
- Keep the patient warm.
- Transport rapidly to the right hospital and phone ahead.

The prehospital debate between **scoop and run** and **stay and play** has largely been settled for penetrating torso trauma in urban settings: rapid transport to a surgeon is better than prolonged on-scene intervention. Intravenous cannulation and fluids should never delay transport.`,
        },
        {
          title: 'The handover: MIST',
          content: `A structured handover from the people who bring the patient saves time and prevents loss of information. The **MIST** format is widely used:

| Letter | Content |
|---|---|
| M | Mechanism of injury and time of injury |
| I | Injuries found or suspected |
| S | Signs: vital signs and level of consciousness, and their trend |
| T | Treatment given and response to it |

The team should stay silent during the handover (it takes less than a minute), and the receiving doctor should write the time of injury down: it determines eligibility for tranexamic acid and the urgency of surgery.`,
        },
        {
          title: 'Inter-hospital transfer',
          content: `Transfer is indicated when the patient's needs exceed the hospital's resources: neurosurgery, cardiothoracic surgery, CT, intensive care, specialised orthopaedic or burns care. The decision should be made early; do not perform investigations that will not change management before transfer and that will delay it.

Safe transfer requires:

1. Doctor-to-doctor communication with the receiving hospital, using a structured format such as SBAR (situation, background, assessment, recommendation), and agreement to accept the patient.
2. Stabilisation before departure: a secure airway (intubate before leaving if the airway may deteriorate, for example GCS of 8 or less or a deteriorating head injury), chest drains for pneumothorax, two secure intravenous lines, control of external haemorrhage, splinting, a pelvic binder and spinal precautions.
3. A suitably trained escort with drugs, oxygen, suction and monitoring for the journey, and a plan for deterioration.
4. Complete documentation: injuries, treatment, investigations (with images on disc or phone where possible), drugs and fluids given, and the times.

In Nigeria, transfer is often by private vehicle without an escort and over long distances; the referring doctor remains responsible for doing everything possible to make it safe, including phoning ahead.`,
        },
        {
          title: 'Mass casualty triage',
          content: `A **mass casualty incident** occurs when the number and severity of casualties exceed the resources available to treat them in the usual way. The aim changes from doing the best for each patient to doing **the greatest good for the greatest number**. Tanker explosions, building collapses, bus crashes and bomb blasts have repeatedly produced such incidents in Nigeria.

The **START** (Simple Triage and Rapid Treatment) system sorts casualties in under a minute each:

| Step | Finding | Category |
|---|---|---|
| 1 | Able to walk | Minor (green) |
| 2 | Not breathing even after opening the airway | Dead or expectant (black) |
| 3 | Breathing, respiratory rate above 30/min | Immediate (red) |
| 4 | Radial pulse absent or capillary refill over 2 seconds | Immediate (red) |
| 5 | Unable to follow simple commands | Immediate (red) |
| 6 | None of the above | Delayed (yellow) |

Only two interventions are made during START triage: opening the airway and controlling severe bleeding. Triage is dynamic and must be repeated, because patients deteriorate or improve. Other systems include SALT and the military sieve and sort.

Hospital preparedness includes a written major incident plan, a designated incident commander, cancellation of elective activity, a single triage point at the hospital entrance, a staff call-in system, a reserve of supplies and blood, and arrangements for the press and relatives. The plan must be rehearsed.`,
        },
      ],
    },
    {
      title: 'Reception and the Trauma Team',
      content: `When a seriously injured patient is expected, the department should prepare before arrival: call the team, assign roles, check suction, oxygen, airway equipment, warmed fluids and blood, and alert the laboratory, blood bank, radiology and theatre. In a well-organised department, assessment and resuscitation happen **in parallel** (horizontal organisation) rather than one step after another (vertical organisation). In a small hospital at night the same sequence is followed by one doctor and one nurse, working through each step and fixing problems as they are found.`,
      subsections: [
        {
          title: 'Roles in the trauma team',
          content: `| Role | Main responsibilities |
|---|---|
| Team leader | Stands back, directs, integrates information, makes decisions, keeps time, communicates with family and specialists |
| Airway doctor | Airway, cervical spine stabilisation, oxygen, ventilation, intubation if needed |
| Circulation doctor | Vascular access, bloods, fluid and blood, chest decompression, haemorrhage control, FAST |
| Primary nurse | Monitoring, drugs, observations, documentation, catheterisation |
| Scribe | Times, vital signs, drugs, events |
| Runner | Blood samples, blood products, porters, liaison with laboratory and blood bank |

The team leader should be the most experienced person available and should not get personally absorbed in a procedure. Closed-loop communication (instruction, read-back, confirmation of completion) and a short pause every few minutes to summarise ("this is a 30-year-old with a tension pneumothorax now decompressed, still hypotensive, FAST positive; we are going to theatre") are features of effective teams.`,
        },
        {
          title: 'The initial assessment in outline',
          content: `The structured initial assessment is detailed in the companion lecture on ATLS. In outline:

1. Preparation and triage.
2. Primary survey with simultaneous resuscitation: control of exsanguinating haemorrhage, airway with cervical spine protection, breathing, circulation with haemorrhage control, disability, exposure and prevention of hypothermia.
3. Adjuncts to the primary survey: monitoring, arterial blood gas and lactate, chest and pelvic radiographs, extended FAST, urinary and gastric catheters where appropriate.
4. Consideration of the need for transfer or immediate operation.
5. Secondary survey: AMPLE history and a head-to-toe examination, once the patient is stable or the immediate threats have been controlled.
6. Adjuncts to the secondary survey: CT, further radiographs, specialised tests.
7. Continuous re-evaluation, and a return to the start of the primary survey at any deterioration.
8. Definitive care, or transfer to it.

The rest of this lecture concentrates on what happens around and after this sequence: understanding the physiology, making the operative decision, and caring for the patient until recovery.`,
        },
        {
          title: 'Communicating with the family',
          content: `Families arrive frightened and often in large numbers. A named member of the team should speak to the next of kin early, give honest information about the seriousness of the injury and the plan, and obtain consent where the patient cannot. Emergency life-saving treatment must never be delayed for consent or for a deposit; where the patient lacks capacity and no relative is available, the doctor acts in the patient's best interests and documents the reasons. Breaking bad news should be done in a private place, sitting down, in plain language, with a nurse present.`,
        },
      ],
    },
    {
      title: 'The Biology of Injury',
      content: `To manage the trauma patient well beyond the first hour, the clinician must understand what injury does to the body. Three overlapping processes matter most: the metabolic and neuroendocrine response to injury, the effect of shock on cells and organs, and trauma-induced coagulopathy.`,
      subsections: [
        {
          title: 'The metabolic response to injury',
          content: `Cuthbertson described two phases after injury:

- **The ebb phase** (the first 24–48 hours) is a state of reduced metabolic rate, reduced cardiac output, poor tissue perfusion and hypothermia tendency, corresponding to shock.
- **The flow phase** follows successful resuscitation. It has a **catabolic** part, lasting days to weeks, with increased metabolic rate, increased oxygen consumption, protein breakdown, negative nitrogen balance, hyperglycaemia and fluid retention, and an **anabolic** part in which protein and fat stores are slowly restored.

The response is driven by afferent nerve signals from injured tissue and by cytokines (interleukin 1, interleukin 6 and tumour necrosis factor alpha) released from damaged tissue and immune cells. The hypothalamic–pituitary axis and sympathetic system respond with:

| Hormone | Change | Main effect |
|---|---|---|
| Catecholamines | Rise | Tachycardia, vasoconstriction, glycogenolysis, lipolysis |
| Cortisol | Rise | Gluconeogenesis, protein breakdown, anti-inflammatory effects |
| Glucagon | Rise | Glycogenolysis and gluconeogenesis |
| Antidiuretic hormone | Rise | Water retention, concentrated urine |
| Aldosterone (via renin–angiotensin) | Rise | Sodium retention, potassium loss |
| Insulin | Relative resistance | Hyperglycaemia despite normal or high levels |
| Growth hormone | Rise | Lipolysis, insulin antagonism |

The practical consequences are that after major injury the patient retains salt and water (urine output falls even when well filled), loses muscle protein rapidly, becomes hyperglycaemic and is prone to infection. Hepatic synthesis shifts towards acute phase proteins such as C-reactive protein and fibrinogen, and albumin falls. These changes are proportional to the severity of injury and are amplified by sepsis, starvation, pain, hypothermia and repeated operations; good analgesia, early feeding, warmth and minimising surgical insult all blunt them.`,
        },
        {
          title: 'Shock and the cellular response',
          content: `Shock is inadequate tissue perfusion and oxygen delivery for cellular needs. In trauma the commonest cause is **haemorrhage**, but obstructive shock (tension pneumothorax, cardiac tamponade), neurogenic shock (cervical or high thoracic cord injury) and, later, septic shock also occur. Cells deprived of oxygen switch to anaerobic metabolism, producing lactate and a metabolic acidosis, and failing ion pumps lead to cellular swelling. When perfusion is restored, **ischaemia–reperfusion injury** releases oxygen free radicals and activates neutrophils, damaging endothelium in distant organs. This is the bridge from shock to the **systemic inflammatory response** and **multiple organ dysfunction syndrome**, the main cause of the third peak of death.

Hypotension is a late sign. Young adults compensate for losses of up to about 30% of blood volume with tachycardia and vasoconstriction while the blood pressure remains normal; a narrowed pulse pressure, cool peripheries, anxiety and a rising respiratory rate are earlier clues. Serum **lactate** and **base deficit** are sensitive markers of occult hypoperfusion, and their clearance is a better guide to adequate resuscitation than blood pressure alone. The **shock index** (heart rate divided by systolic blood pressure) above 1 suggests significant blood loss even when the blood pressure looks acceptable.

The ATLS classification of haemorrhage, for a 70 kg adult, links estimated loss to physical signs. It is a teaching guide: individual patients, especially the young, the old and those on beta-blockers, do not follow it exactly.

| Feature | Class I | Class II (mild) | Class III (moderate) | Class IV (severe) |
|---|---|---|---|---|
| Blood volume lost | Under 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Raised or greatly raised |
| Systolic pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Greatly reduced |
| GCS | Normal | Normal | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to minus 2 | Minus 2 to minus 6 | Minus 6 to minus 10 | Minus 10 or worse |
| Need for blood | Monitor | Possible | Yes | Massive transfusion protocol |

The key teaching point is that the systolic pressure usually falls only in class III, after more than 30% of the blood volume has been lost.`,
        },
        {
          title: 'The lethal triad and coagulopathy',
          content: `The **lethal triad** of trauma is hypothermia, acidosis and coagulopathy. Each worsens the others:

- **Hypothermia** (core temperature below 35 °C) slows the enzymes of the coagulation cascade and impairs platelet function. It is caused by exposure, cold fluids, open body cavities and the body's reduced heat production in shock.
- **Acidosis** from hypoperfusion (and from large volumes of 0.9% saline) reduces the activity of coagulation factor complexes and depresses myocardial contractility.
- **Coagulopathy** causes further bleeding, which deepens shock and acidosis.

Many authors now add **hypocalcaemia** to make a lethal diamond: ionised calcium falls with haemorrhage and with the citrate in transfused blood, and calcium is essential for coagulation and cardiac contraction.

**Trauma-induced coagulopathy** is not simply dilution. Brohi and colleagues showed in 2003 that about a quarter of severely injured patients are already coagulopathic on arrival, before significant fluid has been given, and that these patients have a much higher mortality. This **acute traumatic coagulopathy** results from the combination of tissue injury and hypoperfusion, which activates protein C (inhibiting factors V and VIII and promoting fibrinolysis), sheds the endothelial glycocalyx, depletes fibrinogen and causes hyperfibrinolysis. It is then made worse by dilution with crystalloid, hypothermia, acidosis and hypocalcaemia. This understanding is the basis of modern damage control resuscitation.`,
        },
      ],
    },
    {
      title: 'Mechanism of Injury and Kinematics',
      content: `The mechanism of injury predicts the injuries the patient is likely to have and alerts the team to injuries that are not yet obvious. Kinetic energy equals half the mass multiplied by the square of the velocity, so velocity matters far more than mass: doubling the speed of a crash quadruples the energy delivered. Injury results from the rate at which that energy is transferred to tissue (rapid deceleration, compression, shearing or penetration).`,
      subsections: [
        {
          title: 'Blunt injury patterns',
          content: `| Mechanism | Injuries to suspect |
|---|---|
| Frontal impact, unrestrained driver, bent steering wheel | Cervical spine injury, flail chest, blunt cardiac injury, pneumothorax, blunt aortic injury, liver or spleen injury, posterior hip dislocation or knee injury from the dashboard |
| Lateral (side) impact | Contralateral neck sprain, cervical fracture, lateral flail chest, pneumothorax, aortic injury, diaphragmatic rupture, spleen (driver side) or liver (passenger side) injury, pelvic and acetabular fracture |
| Rear impact | Cervical spine (whiplash) injury, soft-tissue neck injury |
| Ejection from vehicle | Greatly increased risk of all injuries and of death |
| Motorcycle crash | Head injury (especially without a helmet), open tibial and femoral fractures, pelvic injury, degloving of the limbs |
| Pedestrian struck by vehicle | Head injury, thoracic and abdominal injury, pelvic fracture, tibial fractures (bumper level) |
| Fall from height | Calcaneal fractures, tibial plateau fractures, spinal (thoracolumbar) fractures, pelvic fractures, head injury; deceleration injury to the aorta |
| Seat belt sign on abdomen | Small bowel and mesenteric injury, Chance fracture of the lumbar spine, pancreatic injury |

A seat belt sign, a bent steering wheel, a death in the same vehicle, prolonged extrication, ejection and a fall from more than about twice the patient's height are all markers of high energy and justify a high index of suspicion even when the patient looks well.`,
        },
        {
          title: 'Penetrating injury',
          content: `**Stab wounds** cause damage along the track of the blade. The depth and direction are unknown from the skin wound, and a small wound can hide a lethal injury to the heart, a great vessel or the bowel. Stab wounds of the "cardiac box" (between the nipples, from the clavicles to the costal margins) are cardiac injuries until proved otherwise.

**Gunshot wounds** depend on the energy of the missile. Low-velocity handgun bullets damage mainly the tissue they pass through. High-velocity rifle bullets create a temporary cavity many times their diameter, causing extensive damage to tissue some distance from the track, and carry clothing and debris into the wound. Shotgun wounds at close range cause massive tissue destruction. The track of a bullet is unpredictable: it can tumble, fragment and be deflected by bone, so an entry wound in the thigh may be associated with an abdominal injury. Most gunshot wounds of the abdomen that penetrate the peritoneum injure viscera, which is why laparotomy is usual for abdominal gunshot wounds, whereas many anterior abdominal stab wounds can be managed selectively.

**Machete (matchet) injuries** are common in Nigeria. They produce long, clean incised wounds with a high incidence of open skull fractures, tendon and nerve division in the forearm and hand, and open fractures. They need careful exploration and staged repair.`,
        },
        {
          title: 'Blast and crush injury',
          content: `Blast injuries are classified as **primary** (the pressure wave damages air-containing organs: tympanic membrane, lungs and bowel), **secondary** (fragments and debris), **tertiary** (the victim is thrown against objects), **quaternary** (burns, inhalation, crush) and **quinary** (contamination, for example chemical). Blast lung can appear hours after the event, so victims of explosions should be observed.

**Crush injury** follows prolonged compression of muscle, for example under a collapsed building or in an overturned vehicle. Release of the compression allows potassium, myoglobin and phosphate to enter the circulation, causing **crush syndrome**: hyperkalaemia (with arrhythmia and sudden death soon after release), hypovolaemia, acute kidney injury from myoglobinuria and compartment syndrome. Where possible, intravenous fluid should be started before the patient is freed.`,
        },
      ],
    },
    {
      title: 'Injury Severity Scoring',
      content: `Scoring systems describe the severity of injury in numbers. They are used for triage, for comparing outcomes between hospitals, for research and for audit, and they appear frequently in examinations. They help predict outcome for groups of patients but should never replace clinical judgement for an individual.`,
      subsections: [
        {
          title: 'Anatomical scores: AIS and ISS',
          content: `The **Abbreviated Injury Scale (AIS)** grades each individual injury from 1 (minor) to 6 (currently untreatable, virtually unsurvivable):

| AIS | Severity | Example |
|---|---|---|
| 1 | Minor | Superficial abrasion |
| 2 | Moderate | Simple fracture of a long bone of the upper limb |
| 3 | Serious | Open femoral fracture; several rib fractures |
| 4 | Severe | Major (deep, extensive) liver laceration; severe lung contusion |
| 5 | Critical | Large extradural haematoma; grade V liver injury |
| 6 | Maximal | Massive crush of the skull and brain; complete cord transection at C3 or above |

The exact code for a given injury depends on the version of the AIS dictionary used (1998, 2005 or later updates); flail chest, for example, is coded differently in different versions. In examinations the AIS values are usually given to you.

The **Injury Severity Score (ISS)** (Baker, 1974) divides the body into six regions: head and neck, face, chest, abdomen and pelvic contents, extremities including the pelvic girdle, and external (skin). The highest AIS in each region is noted, and the squares of the three highest regional scores are added together. The range is 0–75, and any AIS of 6 automatically gives the maximum ISS of 75 points. An ISS above 15 is the usual definition of major trauma. Its weakness is that it counts only one injury per region, so a patient with several severe injuries in the same region is under-scored; the **New Injury Severity Score** uses the three most severe injuries regardless of region to overcome this.

For example, a patient with a severe head injury (AIS 4), a severe lung contusion (AIS 4) and an open femoral fracture (AIS 3) has an ISS of 16 + 16 + 9, which is 41.`,
        },
        {
          title: 'Physiological and combined scores',
          content: `The **Revised Trauma Score (RTS)** uses the Glasgow Coma Scale, systolic blood pressure and respiratory rate, each coded from 0 to 4:

| Code | GCS | Systolic BP (mmHg) | Respiratory rate (per min) |
|---|---|---|---|
| 4 | 13–15 | Above 89 | 10–29 |
| 3 | 9–12 | 76–89 | Above 29 |
| 2 | 6–8 | 50–75 | 6–9 |
| 1 | 4–5 | 1–49 | 1–5 |
| 0 | 3 | 0 | 0 |

For triage, the three coded values are simply added (range 0–12; lower is worse). For outcome research, the coded values are weighted to give a score from 0 to about 7.84.

**TRISS** combines the RTS, the ISS, the patient's age and whether the injury was blunt or penetrating to calculate a probability of survival. Patients who die despite a high predicted probability of survival (unexpected deaths) are selected for peer review in audit.`,
        },
        {
          title: 'The Kampala Trauma Score',
          content: `The **Kampala Trauma Score (KTS)** was developed in Uganda (Kobusingye and Lett, 2000) for low-resource settings where the full AIS coding is impractical. It combines age, systolic blood pressure, respiratory rate, neurological status (alert, responds to voice, responds to pain, unresponsive) and the number of serious injuries. A simplified version (KTS II) is widely used. Lower scores indicate more severe injury, and the score has been shown in several African studies, including Nigerian ones, to predict mortality and the need for admission reasonably well. It can be calculated at the bedside in under a minute without imaging, which makes it a practical tool for hospital trauma registries in Nigeria.

**Other scores** you may meet include the Glasgow Coma Scale itself (a component of almost every score), the Paediatric Trauma Score, the Mangled Extremity Severity Score (used to inform, but not to make, the decision to amputate a severely injured limb), and organ injury scales such as the American Association for the Surgery of Trauma (AAST) grades for liver, spleen and kidney.`,
        },
      ],
    },
    {
      title: 'Damage Control Resuscitation',
      content: `**Damage control resuscitation (DCR)** is the strategy for the patient who is bleeding heavily. It aims to keep the patient alive until the bleeding is stopped, while preventing or reversing the lethal triad. It has replaced the older practice of giving large volumes of crystalloid to restore a normal blood pressure, which diluted clotting factors, worsened acidosis and oedema, and raised the blood pressure enough to dislodge fragile clots. Its components are:

1. Rapid control of the source of bleeding (surgery, angiographic embolisation, pelvic binder, tourniquet, packing).
2. Permissive hypotension until bleeding is controlled.
3. Minimal crystalloid.
4. Early use of blood and blood products in a balanced ratio, through a massive transfusion protocol.
5. Early tranexamic acid.
6. Prevention and correction of hypothermia, acidosis and hypocalcaemia.`,
      subsections: [
        {
          title: 'Permissive hypotension',
          content: `In the bleeding patient without head injury, a systolic blood pressure of about 80–90 mmHg (or a palpable radial pulse and preserved mentation) is accepted until the bleeding is surgically controlled. This limits further blood loss and dilution. It is a short bridge to haemorrhage control, not a destination: prolonged hypotension causes organ injury.

Permissive hypotension is **contraindicated in traumatic brain injury**, in which a single episode of hypotension substantially increases mortality; here the systolic pressure should be kept at or above about 100–110 mmHg depending on age and guideline. It should also be used with caution in older patients with chronic hypertension and in pregnancy.`,
        },
        {
          title: 'Fluid response and blood transfusion',
          content: `The response to an initial bolus of fluid or blood helps to decide what happens next:

| Response | Vital signs after bolus | Likely blood loss | Need for blood | Need for intervention |
|---|---|---|---|---|
| Rapid responder | Return to normal and stay normal | Minimal (10–20%) | Low | Possible |
| Transient responder | Improve, then deteriorate | Ongoing (20–40%) | Moderate to high | Likely |
| Minimal or no response | Remain abnormal | Severe (above 40%) | Immediate | Highly likely, urgent |

Current ATLS teaching limits the initial crystalloid to about 1 litre in adults (20 mL/kg in children) and moves early to blood. A transient or non-responder has ongoing haemorrhage and needs a surgeon and a source of bleeding identified now.

A **massive transfusion protocol (MTP)** is a pre-agreed package that the blood bank releases on a single call, so the team does not have to order each component. Older definitions of massive transfusion (10 or more units of red cells in 24 hours) are retrospective and of little bedside use; more practical definitions include 3 or more units in one hour (the "critical administration threshold"). Tools such as the **ABC score** (Assessment of Blood Consumption) help predict the need: one point each for penetrating mechanism, systolic pressure 90 mmHg or less, heart rate 120/min or more, and a positive FAST, with a score of 2 or more suggesting the need for massive transfusion.

The PROPPR trial (2015) compared plasma, platelets and red cells in a 1:1:1 ratio with a 1:1:2 ratio. There was no significant difference in mortality at 24 hours or 30 days, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination in the first 24 hours. Most protocols now aim for a ratio of plasma to red cells close to 1:1. Where component therapy is not available, as in many Nigerian hospitals at night, **fresh whole blood** from screened donors provides red cells, plasma and functioning platelets together and is a reasonable alternative; it is widely used in military practice. Fibrinogen replacement (cryoprecipitate or fibrinogen concentrate) is recommended by the European guideline when there is significant bleeding with a plasma fibrinogen below 1.5 g/L or a viscoelastic sign of functional fibrinogen deficit.

Ionised calcium should be checked and kept in the normal range during massive transfusion; calcium chloride 10% 10 mL (or calcium gluconate 10% 30 mL) intravenously is a common replacement dose, but protocols vary.`,
        },
        {
          title: 'Tranexamic acid',
          content: `The CRASH-2 trial (2010), which enrolled more than 20,000 bleeding trauma patients in 40 countries including Nigeria, showed that **tranexamic acid** reduced all-cause mortality and death due to bleeding, with no increase in vascular occlusive events. The benefit was greatest when it was given early, and a later analysis showed that treatment given more than 3 hours after injury increased the risk of death from bleeding. The adult regimen is:

- 1 g intravenously over 10 minutes, as soon as possible and **within 3 hours of injury**, then
- 1 g intravenously infused over 8 hours.

CRASH-3 (2019) showed that early tranexamic acid reduced head-injury related death in patients with mild to moderate traumatic brain injury, but not in those with severe injury. Tranexamic acid is inexpensive and on the WHO Essential Medicines List; it should be stocked in every emergency department and theatre. The time of injury therefore has to be known and recorded.`,
        },
        {
          title: 'Endpoints and monitoring of resuscitation',
          content: `Useful targets during active resuscitation include:

| Parameter | Target |
|---|---|
| Systolic blood pressure | About 80–90 mmHg until bleeding controlled (at least 100–110 mmHg with brain injury) |
| Heart rate | Falling towards normal |
| Urine output | At least 0.5 mL/kg/h in adults, 1 mL/kg/h in children, 2 mL/kg/h in infants |
| Lactate | Falling, ideally below 2 mmol/L |
| Base deficit | Improving towards normal |
| Haemoglobin | About 70–90 g/L once bleeding is controlled (higher if ongoing bleeding) |
| Core temperature | Above 35 °C, ideally normothermia |
| Ionised calcium | Above about 1.1 mmol/L |
| INR and fibrinogen | INR below 1.5; fibrinogen at least 1.5 g/L |

Viscoelastic tests (TEG and ROTEM) allow targeted replacement where available. In their absence, clinical oozing, the clotting time and standard laboratory tests guide therapy.`,
        },
      ],
    },
    {
      title: 'Damage Control Surgery',
      content: `**Damage control surgery (DCS)** applies the same philosophy to the operating theatre. Rotondo and colleagues (1993) described an abbreviated laparotomy for exsanguinating penetrating abdominal injury, showing improved survival in patients with combined major vascular and visceral injuries. Instead of a long definitive operation in a cold, acidotic, coagulopathic patient, the surgeon performs a short operation to stop bleeding and contamination, takes the patient to intensive care to correct the physiology, and returns later for definitive repair. The principle is that the patient dies of the physiological insult, not of the anatomical injury.`,
      subsections: [
        {
          title: 'Indications for damage control',
          content: `The decision should be made early, ideally before or at the start of the operation, not after hours of unsuccessful surgery. Common triggers are:

- Core temperature below about 35 °C.
- Arterial pH below about 7.2, or a base deficit worse than about minus 8 to minus 15.
- Clinical coagulopathy (diffuse oozing from raw surfaces) or an INR above 1.5.
- Massive transfusion (for example more than 10 units of red cells).
- Inaccessible major venous injury (retrohepatic vena cava, pelvic veins).
- Multiple high-priority injuries in different cavities, or an injury that requires a long, complex repair.
- Inability to close the abdomen without tension.
- Limited resources: a surgeon working alone, limited blood, or a patient who must be transferred for definitive care.

Not every injured patient needs damage control; a stable patient with a single injury should have a definitive operation.`,
        },
        {
          title: 'The phases of damage control',
          content: `| Phase | Location | Aims |
|---|---|---|
| Ground zero (phase 0) | Prehospital and emergency room | Rapid transfer, haemorrhage control, start damage control resuscitation, warming, decision to operate |
| Phase I: initial operation | Theatre | Control haemorrhage (packing, ligation, shunts, splenectomy), control contamination (stapling or tying off bowel without anastomosis), temporary abdominal closure; aim for about 60–90 minutes |
| Phase II: physiological restoration | Intensive care | Rewarming, correction of coagulopathy and acidosis, ventilation, monitoring for abdominal compartment syndrome, tertiary survey |
| Phase III: definitive operation | Theatre | Planned relook usually at 24–48 hours: remove packs, definitive repair, bowel anastomosis or stoma, vascular reconstruction, closure of the abdomen if possible |
| Phase IV: abdominal wall reconstruction | Theatre, later | Closure of the abdominal wall if it could not be closed earlier, sometimes months later |

Techniques used in phase I include perihepatic packing for liver injuries, ligation of injured veins, temporary intravascular shunts for major arteries, rapid splenectomy, and closure of bowel ends with staples or tapes. The abdomen is left open and covered with a temporary closure, such as a sterile plastic sheet (for example a sterile intravenous fluid bag sutured to the skin, the Bogotá bag) or a vacuum-assisted dressing, to prevent abdominal compartment syndrome and allow early return.

An unplanned early return to theatre is needed if bleeding continues despite correction of coagulopathy (more than about 2 units of blood an hour) or if abdominal compartment syndrome develops.`,
        },
        {
          title: 'Damage control beyond the abdomen',
          content: `The same philosophy applies elsewhere:

- **Damage control orthopaedics**: unstable multiply injured patients have long-bone and pelvic fractures stabilised quickly with external fixators, with definitive internal fixation delayed until physiology has recovered (often in a window around days 5–10). This reduces the "second hit" of a long operation and has been associated with less ARDS and multiple organ failure in high-risk patients. Stable patients do well with early definitive fixation (early total care).
- **Damage control thoracotomy**: rapid control of lung bleeding by stapling or tractotomy rather than formal lobectomy.
- **Vascular damage control**: temporary shunts in limb arteries to maintain perfusion while fractures are fixed.
- **Neurosurgical**: evacuation of an expanding haematoma, with definitive reconstruction later.
- **Resuscitative thoracotomy** in the emergency department (release of tamponade, control of cardiac or lung bleeding, cross-clamping of the descending aorta) has its best results after penetrating chest injury with signs of life recently lost; survival after blunt trauma with arrest is very poor. **REBOA** (resuscitative endovascular balloon occlusion of the aorta) is an endovascular alternative in a few specialised centres; its benefit is not proven and it is not available in most Nigerian hospitals.

The common thread is: do the minimum necessary to save life and limb, restore physiology, and then do the rest.`,
        },
      ],
    },
    {
      title: 'Setting Priorities by Body Region',
      content: `The multiply injured patient presents competing priorities. The primary survey deals with the immediate threats to life. After that, decisions about which injury to treat first are based on which injury is most likely to kill or disable the patient, how fast, and whether treating one injury will prevent treatment of another. The companion articles on chest, abdominal and urological trauma, burns and compartment syndrome describe each area in detail; this section gives the overall priorities.`,
      subsections: [
        {
          title: 'Head injury',
          content: `Head injury is the commonest cause of trauma death, and in Nigeria a large proportion of head injuries come from motorcycle crashes. The aim of management is to prevent **secondary brain injury**, which is caused by hypoxia, hypotension, hypercapnia, raised intracranial pressure, hypoglycaemia or hyperglycaemia, seizures and infection. A single episode of hypoxia or hypotension markedly worsens outcome, so oxygenation and blood pressure are the first priorities.

Classify severity by the best GCS after resuscitation: mild 13–15, moderate 9–12, severe 3–8. Patients with a GCS of 8 or less generally need a definitive airway. The NICE head injury guideline is a useful framework for imaging adults:

- **CT within 1 hour**: GCS below 13 at first assessment, GCS below 15 two hours after injury, suspected open or depressed skull fracture, signs of a base of skull fracture, post-traumatic seizure, focal neurological deficit, or more than one episode of vomiting.
- **CT within 8 hours**: loss of consciousness or amnesia together with age 65 years or over, a bleeding or clotting disorder, a dangerous mechanism, or more than 30 minutes of retrograde amnesia; and any patient taking anticoagulant treatment, even with no other indication. An expanding extradural haematoma is a neurosurgical emergency. In a hypotensive patient with a head injury, look elsewhere for the bleeding: isolated head injury rarely causes shock in adults, except in infants or from a scalp laceration.`,
        },
        {
          title: 'Spine and spinal cord',
          content: `Assume spinal injury in any patient with significant blunt trauma, especially with head injury, intoxication or distracting injury, until it has been excluded. Spinal motion restriction (manual in-line stabilisation, a collar where appropriate, and log rolling) protects the cord; prolonged immobilisation on a hard board causes pressure sores and should be avoided. Clinical clearance of the cervical spine using the NEXUS criteria or the Canadian C-spine rule avoids unnecessary imaging in alert patients.

**Neurogenic shock** (hypotension with bradycardia and warm peripheries, from loss of sympathetic tone in injuries above about T6) must be distinguished from haemorrhagic shock; it is treated with cautious fluids, vasopressors and atropine for bradycardia, but haemorrhage must always be excluded first. High-dose methylprednisolone is no longer recommended for acute spinal cord injury by most guidelines. Early prevention of pressure sores, urinary retention (catheterisation) and venous thromboembolism is essential.`,
        },
        {
          title: 'Face and neck',
          content: `Maxillofacial injuries threaten the airway through bleeding, swelling, loss of support of the tongue in bilateral mandibular fractures, and aspiration of teeth and blood. Sitting the patient up and forward (if the spine allows) may protect the airway; an early definitive or surgical airway may be needed. Severe midface bleeding can be controlled with nasal packs, posterior balloon tamponade and bite blocks. Definitive repair of facial fractures can usually wait days, provided the airway is secure.

Penetrating neck wounds that breach the platysma can injure the airway, the great vessels, the oesophagus and the spinal cord. Patients with "hard signs" (expanding or pulsatile haematoma, active bleeding, bruit or thrill, air bubbling from the wound, airway compromise) need immediate operation. Stable patients are increasingly assessed by CT angiography rather than by mandatory exploration. Never probe a neck wound in the emergency department.`,
        },
        {
          title: 'Chest, abdomen and pelvis',
          content: `**Chest**: most chest injuries are managed with oxygen, analgesia and a chest drain; fewer than about 10% of blunt and 15–30% of penetrating chest injuries need thoracotomy. Thoracotomy is indicated for an initial drainage of 1,500 mL of blood, continued drainage of more than 200 mL per hour for 2–4 hours, cardiac tamponade, and some great vessel, tracheobronchial and oesophageal injuries. Rib fractures in older adults carry a substantial risk of pneumonia and death, and good analgesia (including regional blocks) is a priority.

**Abdomen**: the haemodynamically unstable patient with a positive FAST, peritonitis or evisceration needs a laparotomy. Stable patients with blunt solid organ injury (liver, spleen, kidney) are often managed non-operatively, provided there is CT imaging, close monitoring by the surgical team, blood available and a theatre ready for immediate laparotomy if they deteriorate. Where CT is unavailable, serial examination by the same senior surgeon and serial haemoglobin and FAST can support careful non-operative management in selected stable patients, but the threshold for laparotomy should be lower.

**Pelvis**: an unstable pelvic fracture can lose several litres of blood, mostly from the venous plexus and fracture surfaces. Apply a pelvic binder centred over the greater trochanters (not the iliac crests), avoid repeated springing of the pelvis, and look for urethral, bladder and rectal injury. Bleeding that continues despite a binder and resuscitation is controlled by preperitoneal pelvic packing, angiographic embolisation or external fixation, depending on local resources; in most Nigerian centres, packing and external fixation are the available options.`,
        },
        {
          title: 'Extremity injuries',
          content: `Limb injuries are rarely immediately life-threatening, with the important exceptions of **exsanguinating haemorrhage** (controlled by direct pressure or tourniquet) and **bilateral femoral fractures** or crush injuries. The priorities are life, then limb, then function.

- **Vascular injury**: hard signs (pulsatile bleeding, expanding haematoma, absent distal pulses, bruit or thrill, signs of distal ischaemia) require urgent exploration or angiography. Warm ischaemia beyond about 6 hours greatly reduces the chance of limb salvage; a temporary shunt can buy time.
- **Open fractures**: give intravenous antibiotics as soon as possible, ideally within 1 hour of injury; give tetanus prophylaxis; photograph the wound, cover it with a saline-soaked dressing, splint the limb and arrange early debridement in theatre. The Gustilo–Anderson classification (types I, II, IIIA, IIIB, IIIC) guides antibiotic duration and prognosis. Antibiotic choice varies between guidelines (for example a first-generation cephalosporin, co-amoxiclav or cefuroxime, with additional Gram-negative cover for severe wounds); follow local policy.
- **Compartment syndrome**: pain out of proportion to the injury and pain on passive stretch are the early signs; loss of pulses is late. Treat with urgent fasciotomy.
- **Dislocations** of the hip and knee need early reduction to protect the femoral head blood supply and the popliteal artery respectively.
- **Mangled extremity**: the decision between salvage and primary amputation should be made by two senior surgeons, considering the patient's physiology, the injuries to nerve, vessel, bone and soft tissue, and the realistic prospects of function. Scores such as the MESS inform but do not decide.`,
        },
      ],
    },
    {
      title: 'Definitive Care on the Ward and in Intensive Care',
      content: `After the emergency phase the trauma patient enters a period of definitive care in which most of the third-peak deaths, and most avoidable morbidity, can be prevented. Good ward care is as important as good resuscitation. Each patient needs a named consultant responsible for overall care, even when several specialties are involved, so that decisions are coordinated and nothing falls between teams.`,
      subsections: [
        {
          title: 'The tertiary survey',
          content: `Missed injuries are common in multiply injured patients. Reported rates vary widely between studies, and many missed injuries are discovered only when the patient wakes up or starts to mobilise. The commonest missed injuries are **musculoskeletal**: fractures of the hands, feet, wrist, ankle, spine and ribs, and ligamentous knee injuries. Missed abdominal hollow viscus injuries, though less common, are the most dangerous.

The **tertiary survey** is a repeat, complete head-to-toe examination with a review of all imaging and results, performed within about 24 hours of admission and repeated when the patient becomes awake and able to report symptoms. It should be a formal, documented step, ideally on a checklist, and should include:

- Review of the mechanism and of all injuries found so far.
- Full examination including the back, perineum, all joints, hands and feet.
- Review of all imaging by a senior clinician or radiologist, and further imaging where there is pain, swelling or bruising.
- Review of results (haemoglobin trend, amylase, liver function, urine for blood, creatine kinase).
- Communication of any new finding to the relevant team and to the patient.

Patients at highest risk of missed injury are those who were intubated, intoxicated, head-injured or rushed to theatre.`,
        },
        {
          title: 'Analgesia',
          content: `Pain worsens the stress response, impairs breathing and coughing, and is distressing. Analgesia should be given early and should never be withheld to "preserve the signs" of an abdominal injury; adequate analgesia does not mask peritonitis. A multimodal approach is best:

- **Paracetamol** 1 g intravenously or orally every 6 hours in adults (lower doses in those under 50 kg or with liver disease).
- **Opioids** such as morphine titrated intravenously in small increments (for example 1–2 mg every few minutes in adults, about 0.1 mg/kg in total initially) until pain is controlled, with monitoring of sedation and respiration.
- **Ketamine** in sub-anaesthetic doses is useful for painful procedures and in hypotensive patients.
- **Regional anaesthesia**: femoral or fascia iliaca blocks for femoral fractures, and serratus anterior, erector spinae or epidural analgesia for multiple rib fractures.
- **NSAIDs** are avoided in the early phase in patients with bleeding, hypovolaemia or kidney injury.

Splinting fractures is itself one of the most effective analgesics.`,
        },
        {
          title: 'Infection prevention and tetanus',
          content: `**Tetanus** remains a cause of death in Nigeria, and many adults have not completed a primary course of immunisation. Every patient with a wound should have tetanus prophylaxis considered:

| Immunisation history | Clean, minor wound | Tetanus-prone wound |
|---|---|---|
| Fully immunised, last dose within 10 years | Nothing needed | Nothing needed (booster if high-risk wound and over 5 years in some guidelines) |
| Fully immunised, last dose over 10 years ago | Tetanus toxoid booster | Tetanus toxoid booster |
| Incomplete, unknown or never immunised | Tetanus toxoid, and complete the course | Tetanus toxoid plus human tetanus immunoglobulin (commonly 250 IU intramuscularly at a different site; UK guidance uses 500 IU for heavy contamination or wounds over 24 hours old) |

Tetanus-prone wounds include those with devitalised tissue, soil or manure contamination, puncture wounds, burns, open fractures, delayed presentation (over about 6 hours) and wounds in patients with systemic sepsis. Guidelines differ slightly on booster intervals; follow national policy.

Other infection measures include thorough debridement of devitalised tissue (the most important measure in contaminated wounds), prophylactic antibiotics for open fractures and penetrating abdominal injuries (a short course is sufficient when there is no established infection), hand hygiene, early removal of unnecessary cannulae and catheters, and good care of ventilated patients. Rabies prophylaxis is needed after dog bites.`,
        },
        {
          title: 'Thromboprophylaxis and nutrition',
          content: `Major trauma is one of the highest-risk states for **venous thromboembolism**, especially with pelvic and long-bone fractures, spinal cord injury, head injury and immobility. Mechanical prophylaxis (intermittent pneumatic compression where available, early mobilisation) should start on admission. Pharmacological prophylaxis with low molecular weight heparin (for example enoxaparin 40 mg subcutaneously once daily, or 30 mg twice daily in some trauma guidelines) should start as soon as bleeding is controlled, usually within 24–72 hours of injury. In patients with brain injury or solid organ injury managed non-operatively, the timing is decided with the neurosurgeon or surgeon, but most guidelines now support starting within about 24–72 hours once imaging shows stability. Delaying prophylaxis for many days is a common error.

**Nutrition**: the catabolic flow phase causes rapid loss of muscle. Enteral feeding should start early, ideally within 24–48 hours once the patient is resuscitated, through the mouth, a nasogastric tube or, after laparotomy, a feeding jejunostomy where needed. Enteral feeding preserves gut mucosa and reduces infectious complications compared with parenteral feeding. Patients with severe burns, head injury and multiple injuries have high energy and protein requirements.`,
        },
        {
          title: 'Other ward essentials',
          content: `- **Pressure area care**: turning, pressure-relieving mattresses and early removal from spinal boards. Pressure sores developing in a young patient with a spinal injury are a major cause of prolonged admission.
- **Stress ulcer prophylaxis** in ventilated patients and those with coagulopathy, burns or head injury.
- **Glycaemic control**: avoid both hypoglycaemia and severe hyperglycaemia.
- **Physiotherapy** from the first day: chest physiotherapy, positioning and early mobilisation.
- **Psychological care**: acute stress reactions and post-traumatic stress disorder are common, especially after violence; screen and refer.
- **Alcohol and drug withdrawal**: anticipate in patients with a history of heavy use.
- **Documentation**: a clear record of injuries, treatment, times and communication, which also serves medico-legal purposes.`,
        },
      ],
    },
    {
      title: 'Complications of Trauma',
      content: `Complications are best prevented, recognised early and treated promptly. Many arise from prolonged shock and the inflammatory response; others from the injuries themselves or from treatment.`,
      subsections: [
        {
          title: 'Abdominal compartment syndrome',
          content: `**Intra-abdominal hypertension** is a sustained intra-abdominal pressure of 12 mmHg or more. **Abdominal compartment syndrome** is a sustained pressure above 20 mmHg associated with new organ dysfunction (World Society of the Abdominal Compartment Syndrome definitions). It follows massive resuscitation, bowel oedema, retroperitoneal haematoma, intra-abdominal packing and tight abdominal closure. The raised pressure reduces venous return and cardiac output, splints the diaphragm (raising airway pressures and causing hypoxia and hypercapnia), reduces renal perfusion (oliguria) and can raise intracranial pressure.

Intra-abdominal pressure is measured through a urinary catheter: with the patient supine, 25 mL of sterile saline is instilled into the bladder and the pressure is read with a transducer zeroed at the mid-axillary line at end-expiration. Treatment includes sedation and analgesia, gastric and rectal decompression, avoiding excess fluid, drainage of ascites and, for established abdominal compartment syndrome, **decompressive laparotomy** with a temporary abdominal closure.`,
        },
        {
          title: 'Rhabdomyolysis and crush syndrome',
          content: `Muscle breakdown releases myoglobin, potassium, phosphate and creatine kinase. Clinical features are dark (cola-coloured) urine that tests positive for blood on dipstick but shows few red cells on microscopy, muscle pain and swelling, oliguria and arrhythmias from hyperkalaemia. Creatine kinase is markedly raised (often over 5,000 U/L in significant cases).

Management is **early, aggressive intravenous fluid** with isotonic crystalloid, aiming for a high urine output (commonly about 200–300 mL/h in adults, though targets vary between guidelines), treatment of hyperkalaemia (calcium, insulin with glucose, salbutamol), avoidance of nephrotoxic drugs and early dialysis if acute kidney injury does not respond. The role of bicarbonate and mannitol is not established. Fasciotomy is needed for associated compartment syndrome, and amputation is occasionally needed for a non-viable crushed limb.`,
        },
        {
          title: 'Fat embolism syndrome',
          content: `Fat embolism syndrome typically presents 24–72 hours after long-bone (especially femoral) or pelvic fractures, or after intramedullary nailing. Gurd's criteria describe the classical features:

- **Major**: respiratory insufficiency (hypoxaemia), cerebral involvement (confusion, drowsiness, seizures) and a petechial rash over the axillae, chest, conjunctivae and oral mucosa.
- **Minor**: tachycardia, fever, retinal changes (fat or petechiae), jaundice, renal changes, anaemia, thrombocytopenia, raised ESR and fat globules in the sputum or urine.

Treatment is supportive: oxygen, ventilation if needed and fluid management. Early stabilisation of long-bone fractures reduces the risk. Corticosteroids have been studied but are not routinely recommended.`,
        },
        {
          title: 'ARDS, sepsis and organ failure',
          content: `**Acute respiratory distress syndrome** (ARDS) results from direct lung injury (contusion, aspiration) or the systemic inflammatory response (shock, massive transfusion, sepsis, fat embolism). The Berlin definition requires onset within one week, bilateral opacities not explained by effusion or collapse, respiratory failure not fully explained by cardiac failure or fluid overload, and a PaO2/FiO2 ratio of 300 mmHg or less on positive end-expiratory pressure of at least 5 cmH2O. Management is lung-protective ventilation (tidal volume about 6 mL/kg of predicted body weight, plateau pressure below 30 cmH2O), prone positioning in severe cases and conservative fluid management.

**Sepsis** arises from wounds, the chest, the urinary tract, intravascular lines and missed bowel injury. Any trauma patient who deteriorates after the third day should be examined for a source, and a missed injury or anastomotic leak considered.

**Multiple organ dysfunction syndrome** follows the "one-hit" (overwhelming initial injury and shock) or "two-hit" model (a primed inflammatory system hit again by sepsis, a long operation or transfusion). It is the end result of many complications; its prevention lies in rapid haemorrhage control, balanced resuscitation, damage control and avoidance of further insults.`,
        },
        {
          title: 'Other important complications',
          content: `| Complication | Key features | Management principle |
|---|---|---|
| Deep vein thrombosis and pulmonary embolism | Leg swelling; sudden breathlessness, hypoxia, tachycardia | Prevention; therapeutic anticoagulation; IVC filter if anticoagulation is contraindicated |
| Acute kidney injury | Oliguria, rising creatinine | Restore perfusion, stop nephrotoxins, treat rhabdomyolysis, dialysis if needed |
| Transfusion-related complications | Hypocalcaemia, hyperkalaemia, hypothermia, TRALI, TACO, infection | Warm products, monitor calcium and potassium, transfuse only when needed |
| Acute compartment syndrome | Disproportionate pain, pain on passive stretch | Urgent fasciotomy |
| Wound infection and osteomyelitis | Fever, discharge, wound breakdown | Debridement, cultures, targeted antibiotics |
| Pressure ulcers | Sacrum, heels, occiput | Prevention by turning and padding |
| Post-traumatic stress disorder | Flashbacks, avoidance, hyperarousal | Screening and psychological therapy |`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Older Adults and Pregnancy',
      content: `The principles of trauma care are the same at every age, but anatomy, physiology and injury patterns differ, and the commonest errors in these groups arise from failing to recognise those differences.`,
      subsections: [
        {
          title: 'Children',
          content: `Injury is a leading cause of death in children beyond infancy. Key differences are:

- **Physiology**: children compensate for hypovolaemia remarkably well, with tachycardia and poor peripheral perfusion; hypotension appears only after a large loss (ATLS quotes more than about 45% of blood volume) and indicates decompensated shock and imminent arrest.
- **Size**: a large surface area relative to body mass causes rapid heat loss; drug doses and fluid volumes are weight-based. In an emergency, a child's weight can be estimated from age, for example (age in years + 4) × 2 kg for ages 1–10 years; current APLS teaching uses (age × 2) + 8 kg for ages 1–5 years and (age × 3) + 7 kg for ages 6–12 years. A length-based tape (Broselow) is an alternative.
- **Anatomy**: a large occiput flexes the neck in the supine position (a pad under the shoulders helps), a relatively large tongue and floppy epiglottis complicate airway management, and the compliant chest wall means that serious lung contusion can occur without rib fractures.
- **Injury patterns**: solid organ injuries are mostly managed non-operatively in stable children; spinal cord injury without radiographic abnormality (SCIWORA) occurs.
- **Fluids**: an initial bolus of 10–20 mL/kg of warmed isotonic fluid is given (guidelines differ), with early transition to blood at 10–20 mL/kg.
- **Intraosseous access** is used early if intravenous access fails.
- **Non-accidental injury** must be considered when the history is inconsistent with the injury, presentation is delayed, or there are injuries of different ages, patterned bruises, burns or fractures in non-ambulant infants.`,
        },
        {
          title: 'Older adults',
          content: `Older adults suffer serious injury from low-energy mechanisms, particularly falls from standing height. Physiology is deceptive:

- Beta-blockers and pacemakers prevent tachycardia, and chronic hypertension means a "normal" blood pressure may represent shock; a systolic blood pressure below about 110 mmHg may indicate shock in patients over 65 years.
- Anticoagulants and antiplatelet drugs increase the risk of intracranial bleeding after even minor head injury, so CT of the head and urgent reversal of anticoagulation (vitamin K and prothrombin complex concentrate or fresh frozen plasma for warfarin; specific reversal agents for direct oral anticoagulants where available) are needed.
- Rib fractures cause disproportionate mortality from pneumonia; each additional rib fracture adds risk.
- Reduced physiological reserve means a lower threshold for admission, intensive care, early senior review and geriatric input.
- Frailty, cognitive impairment, falls history and advance wishes should be assessed; outcome depends more on frailty than on age alone.`,
        },
        {
          title: 'Pregnancy',
          content: `The best way to treat the fetus is to resuscitate the mother. Physiological changes of pregnancy alter the picture:

| Change | Consequence |
|---|---|
| Blood volume rises by up to about 50% | Mother may lose 30–35% of her blood volume before showing signs of shock, while the fetus is already hypoperfused |
| Aortocaval compression by the uterus after about 20 weeks when supine | Hypotension; relieved by manual left displacement of the uterus or left lateral tilt |
| Reduced functional residual capacity, raised oxygen consumption | Rapid desaturation; give oxygen early |
| Delayed gastric emptying | Higher risk of aspiration |
| Physiological fall in PaCO2 | A "normal" PaCO2 may indicate impending respiratory failure |
| Enlarged uterus and stretched abdominal wall | Abdominal signs are less reliable; the uterus is vulnerable to direct injury and placental abruption |

Specific measures include early obstetric involvement, fetal monitoring (cardiotocography for at least 4–6 hours in viable pregnancies, longer if contractions, bleeding or uterine tenderness), anti-D immunoglobulin for rhesus-negative mothers, and a Kleihauer–Betke test where available to estimate fetomaternal haemorrhage. Necessary radiographs and CT should never be withheld because of pregnancy. In maternal cardiac arrest beyond about 20 weeks, a **resuscitative hysterotomy (perimortem caesarean section)** should begin within about 4 minutes of arrest, with delivery by about 5 minutes, to improve the chances of maternal and fetal survival.`,
        },
      ],
    },
    {
      title: 'Trauma Care in Resource-Limited Settings',
      content: `Most Nigerian hospitals face real constraints: intermittent electricity, limited blood (especially plasma and platelets), CT that is unavailable at night or must be paid for first, few intensive care beds, and patients who arrive late after informal transport. Good trauma care is still possible, because most of the life-saving interventions are cheap: clearing an airway, decompressing a chest, pressing on a bleeding wound, applying a pelvic sheet, giving tranexamic acid, and operating early.`,
      subsections: [
        {
          title: 'Practical adaptations',
          content: `| Constraint | Practical adaptation |
|---|---|
| No CT at night | Clinical examination, eFAST, chest and pelvic radiographs; laparotomy on clinical grounds for unstable patients; early transfer for head injury needing CT |
| No component therapy | Fresh whole blood from screened walking donors; tranexamic acid; keep the patient warm |
| No blood warmer | Keep the room warm, cover the patient, warm fluids in a water bath or warming cabinet |
| No intensive care bed | High-dependency nursing on the ward with frequent observations; early warning scores; prioritise beds |
| No interventional radiology | Pelvic packing and external fixation; splenectomy rather than embolisation for the unstable patient |
| Payment before treatment | Treat emergencies first, as required by law; involve hospital management and social welfare |
| Late presentation | Expect established sepsis, acidosis and kidney injury; resuscitate, debride and plan staged surgery |
| No registry | Keep a simple logbook of trauma admissions with mechanism, KTS, injuries, operations and outcome |

The WHO Guidelines for Essential Trauma Care list the knowledge, skills, equipment and supplies needed at each level of facility; using them as a checklist in a department is a practical way to identify gaps.`,
        },
        {
          title: 'The legal framework in Nigeria',
          content: `Two laws are directly relevant to the trauma surgeon in Nigeria:

- The **National Health Act 2014** provides that a health care provider, health worker or health establishment shall not refuse a person emergency medical treatment for any reason.
- The **Compulsory Treatment and Care for Victims of Gunshots Act 2017** requires every hospital to accept and treat a person with a gunshot wound immediately, without first demanding a police report or a deposit, and to report the case to the police within a specified short period after treatment has begun. It also protects the patient and the health worker.

In practice this means that the doctor's first duty is to resuscitate and treat; documentation, payment and police notification follow. Careful records, accurate description of wounds (without speculating on entry and exit when uncertain), preservation of clothing and foreign bodies, and timely communication with the police protect both the patient and the doctor in later legal proceedings.`,
        },
      ],
    },
    {
      title: 'Outcome, Rehabilitation and Quality Improvement',
      content: `Survival is not the only outcome that matters. Many survivors of major trauma live with pain, disability, unemployment and psychological illness. Rehabilitation begins on the day of admission and continues for months or years.`,
      subsections: [
        {
          title: 'Rehabilitation',
          content: `- **Early mobilisation** and physiotherapy prevent chest infection, thromboembolism, pressure sores and joint stiffness.
- **Occupational therapy** helps patients regain independence in daily activities and plan a return to work.
- **Prosthetic and orthotic services** for amputees and patients with spinal injury.
- **Neurological rehabilitation** after head and spinal cord injury, including cognitive and behavioural therapy, bladder and bowel training and family education.
- **Psychological support** for acute stress, depression and post-traumatic stress disorder.
- **Social and vocational support**: many patients are self-employed traders, farmers or commercial drivers whose livelihood depends on their physical function.

Functional outcome can be measured with tools such as the Glasgow Outcome Scale (Extended) for head injury and generic measures of quality of life. A clear discharge plan, with follow-up in a fracture or surgical clinic and written instructions, reduces late complications.`,
        },
        {
          title: 'Prognosis',
          content: `Outcome depends on the severity of injury (ISS, KTS), physiological derangement on arrival (GCS, blood pressure, lactate, base deficit), age and comorbidity, the presence of severe head injury, the time to definitive care and the quality of care received. Severe traumatic brain injury remains the commonest cause of death and long-term disability after trauma. Delays in reaching hospital and in obtaining blood and surgery are associated with worse outcomes in African studies, which supports investment in prehospital care, blood banks and theatre access.`,
        },
        {
          title: 'Audit and quality improvement',
          content: `Every trauma service should know its own results. Practical steps are:

1. Keep a trauma registry, however simple.
2. Hold regular morbidity and mortality meetings that review all trauma deaths and unexpected outcomes, asking whether each death was preventable, potentially preventable or non-preventable and what system changes are needed.
3. Use scores such as TRISS or KTS to identify unexpected deaths for review.
4. Audit key process measures: time to CT for head injury, time to laparotomy for unstable abdominal injury, proportion of eligible patients receiving tranexamic acid within 3 hours, time to antibiotics for open fractures, completion of the tertiary survey, and thromboprophylaxis rates.
5. Feed results back to staff and repeat the audit after changes.

The WHO Trauma Care Checklist, modelled on the Surgical Safety Checklist, has been shown to improve the performance of key steps in emergency trauma care across many countries, and is a simple tool any Nigerian emergency department can adopt.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Injury kills about 4.4 million people a year worldwide, is the leading cause of death in young people, and in Nigeria is dominated by road traffic crashes (especially motorcycles), violence, falls and burns.',
    'The second peak of the trimodal distribution, deaths in the first hours from haemorrhage, airway compromise and expanding haematomas, is the main target for improvement in Nigerian hospitals.',
    'A trauma system includes prevention, prehospital care, triage, hospital care, transfer, rehabilitation and audit; a trauma centre alone is not a system.',
    'Trauma teams work in parallel under a leader who stands back, uses closed-loop communication and summarises regularly.',
    'The lethal triad of hypothermia, acidosis and coagulopathy (with hypocalcaemia as a fourth element) drives death in the bleeding patient; about a quarter of severely injured patients are coagulopathic on arrival.',
    'Damage control resuscitation means rapid haemorrhage control, permissive hypotension (not in head injury), minimal crystalloid, balanced blood products, early tranexamic acid and active warming.',
    'Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours must be given within 3 hours of injury; given later it may increase death from bleeding.',
    'Damage control surgery is chosen early for the physiologically exhausted patient: stop bleeding and contamination, close temporarily, restore physiology in ICU and return at 24–48 hours.',
    'The ISS is the sum of the squares of the highest AIS in the three most severely injured body regions; an ISS above 15 defines major trauma, and the Kampala Trauma Score is a practical bedside alternative in low-resource settings.',
    'In head injury, preventing hypoxia and hypotension is the most important measure against secondary brain injury.',
    'A formal tertiary survey within 24 hours, repeated when the patient is awake, detects missed injuries, most of which are musculoskeletal.',
    'Every injured patient needs analgesia, tetanus prophylaxis, early thromboprophylaxis once bleeding is controlled, early enteral nutrition and early mobilisation.',
    'Children, older adults and pregnant women hide shock until late; adjust thresholds, dosing and positioning accordingly.',
    'Nigerian law requires emergency treatment without a demand for a deposit or, for gunshot wounds, a police report.',
  ],

  examTips: [
    'When asked "how would you manage this injured patient?", start with preparation and the primary survey with simultaneous resuscitation, then adjuncts, secondary survey, tertiary survey and definitive care; show the examiner you think in that order.',
    'Know how to calculate the ISS from given AIS values and remember the traps: only the highest AIS per region counts, only three regions are used, and any AIS of 6 gives 75.',
    'Be able to list the phases of damage control surgery and the physiological triggers (temperature, pH, coagulopathy, transfusion volume) that justify it; examiners like candidates who make the decision early.',
    'For any question on bleeding trauma, mention tranexamic acid with its dose and the 3-hour limit, permissive hypotension with its head-injury exception, and balanced transfusion with PROPPR as the evidence.',
    'Distinguish clearly between neurogenic shock (warm, bradycardic, hypotensive) and haemorrhagic shock (cold, tachycardic), and state that haemorrhage must be excluded first.',
    'Learn the START triage categories and the two interventions allowed during triage; mass casualty scenarios are popular in Part I clinical examinations.',
    'In a local-context question, show awareness of Nigerian realities (late presentation, whole blood, no CT at night) and the National Health Act and Gunshots Act; this distinguishes a thoughtful candidate.',
  ],

  clinicalPearls: [
    'Hypotension in a head-injured adult is almost never due to the head injury: look for bleeding in the chest, abdomen, pelvis, long bones and on the floor (scalp wounds).',
    'A normal blood pressure does not mean a normal circulation: tachycardia, a narrowed pulse pressure, cool skin, a raised lactate and a shock index above 1 are earlier warnings.',
    'Write down the time of injury on arrival; it decides tranexamic acid eligibility and the urgency of surgery, and it is often impossible to find out later.',
    'Put a pelvic binder over the greater trochanters, not the iliac crests; a binder that is too high is ineffective.',
    'A patient who was intubated, drunk or rushed to theatre on admission has injuries you have not yet found; plan the tertiary survey before they leave intensive care.',
    'Rhabdomyolysis gives a dipstick positive for blood with few red cells on microscopy; check creatine kinase in every crush injury and long extrication.',
    'In late pregnancy, a supine patient may be hypotensive purely from aortocaval compression; displace the uterus to the left before concluding that she is bleeding.',
    'Fresh whole blood from screened donors, warmth and tranexamic acid can be life-saving in a hospital without plasma or platelets.',
    'In an older patient on warfarin with any head injury, the CT scan and INR are urgent even if the GCS is 15.',
  ],

  commonMistakes: [
    'Giving several litres of crystalloid to a bleeding patient to "normalise" the blood pressure, causing dilutional coagulopathy, hypothermia and rebleeding.',
    'Continuing a long definitive operation in a cold, acidotic, coagulopathic patient instead of converting early to damage control.',
    'Applying permissive hypotension to a patient with a severe head injury.',
    'Delaying transfer for investigations (such as CT) that the receiving hospital will repeat, or transferring an unstable patient without securing the airway first.',
    'Omitting tetanus prophylaxis, open fracture antibiotics or thromboprophylaxis because each team assumed another team had ordered them.',
    'Failing to perform and document a tertiary survey, so that hand, foot and spinal fractures are discovered only at discharge.',
    'Withholding analgesia for fear of masking abdominal signs.',
    'Refusing or delaying emergency treatment until a deposit is paid or a police report is produced, which is unlawful in Nigeria.',
    'Assuming an older patient with a "normal" heart rate is not in shock when they are on beta-blockers.',
  ],

  references: [
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Part on trauma.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.',
    'Moore EE, Feliciano DV, Mattox KL, editors. Trauma. 9th ed. New York: McGraw-Hill; 2021.',
    'World Health Organization. Global status report on road safety 2023. Geneva: WHO; 2023.',
    'Mock C, Lormand JD, Goosen J, Joshipura M, Peden M. Guidelines for essential trauma care. Geneva: World Health Organization; 2004.',
    'Trunkey DD. Trauma. Accidental and intentional injuries account for more years of life lost in the U.S. than cancer and heart disease. Sci Am. 1983;249(2):28–35.',
    'Baker SP, O\'Neill B, Haddon W, Long WB. The injury severity score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187–196.',
    'Champion HR, Sacco WJ, Copes WS, et al. A revision of the Trauma Score. J Trauma. 1989;29(5):623–629.',
    'Kobusingye OC, Lett RR. Hospital-based trauma registries in Uganda. J Trauma. 2000;48(3):498–502.',
    'Brohi K, Singh J, Heron M, Coats T. Acute traumatic coagulopathy. J Trauma. 2003;54(6):1127–1130.',
    'Rotondo MF, Schwab CW, McGonigal MD, et al. "Damage control": an approach for improved survival in exsanguinating penetrating abdominal injury. J Trauma. 1993;35(3):375–382.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'CRASH-2 collaborators. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011;377(9771):1096–1101.',
    'National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.',
    'CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.',
    'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.',
    'Federal Republic of Nigeria. National Health Act, 2014. Official Gazette; 2014.',
    'Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshots Act, 2017.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 30-year-old man with a gunshot wound to the abdomen is at laparotomy. He has a shattered right lobe of liver, two small bowel perforations and a colonic injury. After 70 minutes he has received 12 units of blood; his core temperature is 34.2 °C, arterial pH 7.08, and there is diffuse oozing from all raw surfaces. What is the most appropriate next step?`,
      options: [
        `Formal right hepatectomy followed by bowel resection and anastomosis`,
        `Repair of the bowel injuries and primary closure of the abdomen`,
        `Perihepatic packing, rapid closure of bowel ends and temporary abdominal closure`,
        `Continue the operation while giving sodium bicarbonate to correct the pH`,
        `Close the abdomen and arrange urgent angiographic embolisation of the liver`,
      ],
      correctAnswer: 2,
      explanation: `This patient has the lethal triad (hypothermia, acidosis and coagulopathy) after massive transfusion, which are classic triggers for damage control. The correct approach is to stop haemorrhage by packing, control contamination by closing the bowel ends without anastomosis, and leave the abdomen open with a temporary closure, then restore physiology in intensive care. A hepatectomy or anastomoses would prolong surgery in a dying patient. Bicarbonate does not correct the cause of acidosis. Primary closure risks abdominal compartment syndrome, and embolisation is rarely available and does not control contamination.`,
    },
    {
      id: 'q2',
      question: `A 22-year-old motorcyclist was admitted 20 hours ago with a severe head injury, a splenic laceration managed non-operatively and a femoral shaft fracture. He was intubated on arrival and is now awake and extubated. Which step is most likely to identify injuries that have so far been missed?`,
      options: [
        `A formal tertiary survey with full examination and review of all imaging`,
        `Repeat FAST examination of the abdomen`,
        `Repeat CT of the head`,
        `Serial haemoglobin measurement every 6 hours`,
        `Repeat chest radiograph`,
      ],
      correctAnswer: 0,
      explanation: `Patients who were intubated, head-injured or rushed through the initial assessment are at highest risk of missed injury, most often musculoskeletal injuries of the hands, feet and spine. The tertiary survey, a complete head-to-toe re-examination with review of all imaging and results within 24 hours and again when the patient can report symptoms, is the step designed to find them. Repeat FAST, haemoglobin, chest radiograph and head CT each monitor a known injury but do not systematically search the whole body for new ones.`,
    },
    {
      id: 'q3',
      question: `A pedestrian struck by a car has a large subdural haematoma (AIS 4), a flail chest (AIS 4), a liver laceration (AIS 3), a splenic laceration (AIS 2) and an open tibial fracture (AIS 3). What is his Injury Severity Score?`,
      options: [
        `29`,
        `32`,
        `38`,
        `41`,
        `54`,
      ],
      correctAnswer: 3,
      explanation: `The ISS uses the highest AIS in each of six body regions and adds the squares of the three highest regions. Here the head is 4, the chest is 4, the abdomen is 3 (the liver; the spleen at 2 is in the same region and is ignored) and the extremity is 3. The three highest are 4, 4 and 3, giving 16 + 16 + 9, which is 41. A total of 54 wrongly counts four regions; 38 or lower values come from mixing regions or adding the AIS values without squaring them.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man is brought to the emergency department 5 hours after a road traffic crash with a pelvic fracture. He is hypotensive (BP 84/50 mmHg, pulse 128/min) despite a binder and 2 units of blood. Regarding tranexamic acid, which statement is correct?`,
      options: [
        `Give 1 g IV over 10 minutes followed by 1 g over 8 hours`,
        `Do not start tranexamic acid because more than 3 hours have passed since injury`,
        `Give 2 g IV as a single bolus because of the delay`,
        `Give tranexamic acid only if the INR is above 1.5`,
        `Give tranexamic acid only after the bleeding has been controlled surgically`,
      ],
      correctAnswer: 1,
      explanation: `CRASH-2 showed that tranexamic acid reduced death from bleeding when given within 3 hours of injury, and that treatment started after 3 hours was associated with an increased risk of death from bleeding. At 5 hours it should not be started; management must focus on haemorrhage control (packing, external fixation or embolisation) and balanced transfusion. The standard regimen in option A is correct only within 3 hours. Tranexamic acid is not dosed on the INR, and it is given early to prevent bleeding, not after control.`,
    },
    {
      id: 'q5',
      question: `After a bus crash on the expressway, 23 casualties arrive at a district hospital. You are using START triage. A woman is lying on the ground, is not walking, is breathing at 36 breaths per minute, has a palpable radial pulse and follows commands. How should she be categorised?`,
      options: [
        `Minor (green)`,
        `Delayed (yellow)`,
        `Expectant (black)`,
        `Delayed (yellow), to be re-triaged in 30 minutes`,
        `Immediate (red)`,
      ],
      correctAnswer: 4,
      explanation: `In START, a casualty who cannot walk and is breathing is next assessed by respiratory rate: a rate above 30 per minute places the casualty in the immediate (red) category regardless of the other findings. Delayed (yellow) applies only when the respiratory rate, perfusion and mental status are all satisfactory. Green is for walking wounded, and black for those not breathing after the airway is opened. Re-triage is always needed, but it does not change her current category.`,
    },
    {
      id: 'q6',
      question: `A 76-year-old woman on warfarin for atrial fibrillation tripped at home and struck her forehead. She has a small laceration, no loss of consciousness and a GCS of 15. Her pulse is 72/min and BP 150/85 mmHg. What is the most appropriate management?`,
      options: [
        `Urgent CT of the head and check of the INR`,
        `Suture the laceration and discharge with head injury advice`,
        `Admit for neurological observations without imaging`,
        `Skull radiograph and discharge if normal`,
        `Stop warfarin for one week and review in clinic`,
      ],
      correctAnswer: 0,
      explanation: `Anticoagulated patients have a high risk of intracranial haemorrhage even after minor head injury and a normal GCS, and older adults often deteriorate late. Guidelines recommend CT of the head (within 8 hours in NICE guidance, sooner if any concern) and an urgent INR, with reversal if bleeding is found. Discharge without imaging is unsafe. Observation alone delays diagnosis. A skull radiograph does not exclude intracranial bleeding. Simply stopping warfarin ignores the immediate risk and the thromboembolic risk.`,
    },
    {
      id: 'q7',
      question: `A woman at 34 weeks' gestation is brought in after a car crash. She is lying flat on a spinal board. Her pulse is 110/min and BP 82/50 mmHg. There is no external bleeding and the FAST is negative. What is the most appropriate immediate action?`,
      options: [
        `Immediate caesarean section`,
        `Start a noradrenaline infusion`,
        `Manually displace the uterus to the left`,
        `Give 3 litres of crystalloid rapidly`,
        `Request urgent CT of the abdomen before any further treatment`,
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava and aorta when the mother lies supine, reducing venous return and causing hypotension. While the spine is protected, manual left displacement of the uterus (or tilting the board) should be done at once, with oxygen and fluid or blood, before concluding that the cause is haemorrhage. Caesarean section is for maternal arrest or obstetric indications. Vasopressors and large crystalloid volumes are inappropriate first steps, and imaging should not precede simple resuscitation.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old man had a damage control laparotomy with liver packing 14 hours ago and has received 9 litres of fluid and blood. He is ventilated, his peak airway pressure has risen sharply, urine output has fallen to 5 mL/h and his abdomen is tense. Bladder pressure is 28 mmHg. What is the most appropriate treatment?`,
      options: [
        `Furosemide infusion to promote diuresis`,
        `A further 2-litre fluid challenge`,
        `Increase the positive end-expiratory pressure`,
        `Insert a nasogastric tube and observe for 24 hours`,
        `Decompressive laparotomy with temporary abdominal closure`,
      ],
      correctAnswer: 4,
      explanation: `A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria, rising airway pressures) defines abdominal compartment syndrome. With a pressure of 28 mmHg after massive resuscitation and packing, the definitive treatment is decompressive laparotomy with a temporary closure. Furosemide will not work in a patient whose kidneys are compressed and underperfused. More fluid worsens bowel oedema. Increasing PEEP does not relieve the cause, and gastric decompression alone is inadequate for established compartment syndrome.`,
    },
    {
      id: 'q9',
      question: `A 25-year-old man with multiple injuries is being resuscitated in a cool emergency room. His core temperature is 34.8 °C. Which measure most effectively prevents further heat loss and its effect on coagulation?`,
      options: [
        `Giving sodium bicarbonate to correct acidosis`,
        `Warming all fluids and blood, covering the patient and warming the room`,
        `Giving a dose of vitamin K`,
        `Removing all blankets so that the patient can be fully examined`,
        `Giving room-temperature crystalloid rapidly to restore blood pressure`,
      ],
      correctAnswer: 1,
      explanation: `Hypothermia impairs coagulation enzymes and platelet function and is part of the lethal triad. Prevention depends on active and passive warming: warmed fluids and blood products, covering the patient after exposure, warm blankets or forced-air warmers, and a warm room. Bicarbonate does not address temperature. Vitamin K has no role in acute trauma coagulopathy without warfarin. Exposure is necessary but brief and must be followed by covering. Rapid cold crystalloid worsens hypothermia and dilutes clotting factors.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old man was trapped under a collapsed building for 9 hours with his right thigh compressed. Two hours after rescue his urine is dark brown, dipstick shows 3+ blood, microscopy shows few red cells, and creatine kinase is 48,000 U/L. Potassium is 5.6 mmol/L. What is the most important initial treatment?`,
      options: [
        `Immediate haemodialysis`,
        `Intravenous furosemide to maintain urine output`,
        `Fluid restriction to prevent pulmonary oedema`,
        `Aggressive intravenous isotonic crystalloid aiming for a high urine output`,
        `Oral sodium bicarbonate and observation`,
      ],
      correctAnswer: 3,
      explanation: `The picture is rhabdomyolysis from crush injury: myoglobinuria gives a positive dipstick with few red cells, and the creatine kinase is very high. Early aggressive intravenous isotonic fluid to achieve a high urine output (often around 200–300 mL/h) is the key measure to prevent acute kidney injury, with treatment of hyperkalaemia and monitoring. Dialysis is reserved for established kidney failure or refractory hyperkalaemia. Furosemide can worsen hypovolaemia. Fluid restriction is the opposite of what is needed, and oral bicarbonate is unproven.`,
    },
    {
      id: 'q11',
      question: `A 19-year-old man with a closed femoral shaft fracture on skin traction becomes confused and breathless 48 hours after injury. His oxygen saturation is 86% on air, pulse 124/min and temperature 38.2 °C. There are petechiae over his axillae and conjunctivae. What is the most likely diagnosis?`,
      options: [
        `Pulmonary embolism`,
        `Fat embolism syndrome`,
        `Hospital-acquired pneumonia`,
        `Delayed extradural haematoma`,
        `Alcohol withdrawal`,
      ],
      correctAnswer: 1,
      explanation: `The triad of respiratory insufficiency, cerebral involvement and a petechial rash over the axillae and conjunctivae 24–72 hours after a long-bone fracture is the classical presentation of fat embolism syndrome (Gurd's major criteria). Pulmonary embolism causes hypoxia and tachycardia but not petechiae. Pneumonia does not explain the rash and confusion together. An extradural haematoma would not cause hypoxia and petechiae. Alcohol withdrawal does not cause hypoxaemia or a petechial rash. Early fracture stabilisation reduces the risk.`,
    },
    {
      id: 'q12',
      question: `A 27-year-old man with a stab wound to the left upper abdomen arrives with BP 86/60 mmHg and pulse 126/min. FAST shows free fluid in the left upper quadrant. Using the ABC (Assessment of Blood Consumption) score, which conclusion is correct?`,
      options: [
        `His score is 1, so massive transfusion is unlikely`,
        `His score is 2, so he should first receive 2 litres of crystalloid`,
        `The score cannot be calculated without a haemoglobin result`,
        `The score applies only to blunt trauma`,
        `His score is 4, and he is likely to need massive transfusion`,
      ],
      correctAnswer: 4,
      explanation: `The ABC score gives one point each for penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120/min or more and a positive FAST. This patient scores all four, and a score of 2 or more predicts the need for massive transfusion, so the protocol should be activated and he should go to theatre. The score uses no laboratory tests, which is its advantage, and it includes penetrating trauma. Large volumes of crystalloid are inappropriate in a bleeding patient.`,
    },
    {
      id: 'q13',
      question: `During massive transfusion for a ruptured spleen and pelvic fracture, a 32-year-old woman develops worsening hypotension and prolonged QT on the monitor despite blood replacement. She has received 10 units of red cells and 8 units of plasma. Which laboratory abnormality is most likely to be responsible and should be corrected immediately?`,
      options: [
        `Low ionised calcium`,
        `Low sodium`,
        `High glucose`,
        `Low magnesium from dilution alone`,
        `High phosphate`,
      ],
      correctAnswer: 0,
      explanation: `Stored blood products contain citrate, which binds calcium; during rapid massive transfusion, ionised calcium falls, causing myocardial depression, hypotension, QT prolongation and impaired coagulation. Hypocalcaemia is now considered part of a lethal diamond with hypothermia, acidosis and coagulopathy. It is corrected with intravenous calcium chloride or gluconate guided by ionised calcium. Hyponatraemia and hyperglycaemia do not explain the findings. Hypomagnesaemia can prolong the QT but is less common and less important here, and phosphate is not raised by transfusion.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old girl is brought in after being hit by a motorcycle. No scale is available. Using a standard age-based formula, what is her estimated weight?`,
      options: [
        `8 kg`,
        `12 kg`,
        `14 kg`,
        `16 kg`,
        `20 kg`,
      ],
      correctAnswer: 3,
      explanation: `A commonly used formula for children aged 1–10 years is weight in kilograms equals (age in years plus 4) multiplied by 2, which gives (4 + 4) × 2 = 16 kg for this child. Weight estimation allows rapid calculation of fluid boluses, blood, drug doses and equipment sizes. The current APLS formula for ages 1–5 years, (age × 2) + 8, gives the same 16 kg. The other values come from errors such as multiplying age by 2 alone, using infant formulas or adding without doubling. A length-based tape is a useful alternative.`,
    },
    {
      id: 'q15',
      question: `A 29-year-old man with a fractured pelvis and femur receives 1 litre of warmed crystalloid and 1 unit of blood. His pulse falls from 130/min to 100/min and BP rises to 110/70 mmHg, but 20 minutes later the pulse is 128/min and BP 88/56 mmHg. How should this response be interpreted?`,
      options: [
        `Rapid responder; continue observation on the ward`,
        `Non-responder with likely obstructive shock`,
        `Transient responder with ongoing bleeding needing blood and haemorrhage control`,
        `Neurogenic shock needing vasopressors`,
        `Normal response; repeat the crystalloid bolus`,
      ],
      correctAnswer: 2,
      explanation: `An initial improvement followed by deterioration is the pattern of a transient responder. It indicates ongoing haemorrhage, typically 20–40% of blood volume, and the patient needs continued blood products through a massive transfusion protocol and urgent control of the bleeding source (here likely the pelvis and femur: binder, splinting, packing or fixation). A rapid responder stays stable. A non-responder fails to improve at all. Neurogenic shock is associated with bradycardia and warm skin. Repeated crystalloid boluses dilute clotting factors.`,
    },
    {
      id: 'q16',
      question: `A 38-year-old farmer has a deep laceration of the leg contaminated with soil from a fall in his farm, presenting 10 hours later. He does not know whether he was ever immunised against tetanus. What tetanus prophylaxis is most appropriate in addition to debridement?`,
      options: [
        `No prophylaxis is needed once the wound is debrided`,
        `Oral metronidazole alone`,
        `Tetanus toxoid only`,
        `Human tetanus immunoglobulin only`,
        `Tetanus toxoid and human tetanus immunoglobulin at separate sites`,
      ],
      correctAnswer: 4,
      explanation: `A soil-contaminated wound presenting late is tetanus-prone. In a patient whose immunisation status is unknown or incomplete, he needs both passive protection with human tetanus immunoglobulin (commonly 250 IU intramuscularly) and active immunisation with tetanus toxoid given at a different site, followed by completion of the primary course. Debridement is essential but not sufficient. Toxoid alone takes too long to produce protective antibodies. Immunoglobulin alone leaves him unprotected in future. Antibiotics do not replace immunisation.`,
    },
    {
      id: 'q17',
      question: `A 50-year-old man is on the second day after admission with a stable pelvic fracture treated with an external fixator and a femoral fracture awaiting nailing. His haemoglobin has been stable for 24 hours with no signs of bleeding. Which approach to venous thromboembolism prophylaxis is most appropriate?`,
      options: [
        `Withhold all prophylaxis until the femur has been fixed`,
        `Start low molecular weight heparin now, with mechanical measures`,
        `Start therapeutic-dose anticoagulation`,
        `Insert a prophylactic inferior vena cava filter`,
        `Wait until he is fully mobile before starting prophylaxis`,
      ],
      correctAnswer: 1,
      explanation: `Pelvic and femoral fractures place this patient at very high risk of venous thromboembolism. Once bleeding is controlled, usually within 24–72 hours, pharmacological prophylaxis with low molecular weight heparin should start, with mechanical measures such as compression devices and early mobilisation. Delaying for surgery or until full mobility is a common error. Therapeutic anticoagulation is for established thrombosis. Prophylactic filters are reserved for high-risk patients in whom anticoagulation is contraindicated.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old man with a gunshot wound to the thigh is brought to a private hospital in Enugu by friends. The bleeding is controlled with pressure. The hospital administrator says he cannot be treated until a police report is obtained and a deposit is paid. What is the correct action under Nigerian law?`,
      options: [
        `Treat him immediately and notify the police after treatment has begun`,
        `Refer him to a government hospital because private hospitals are exempt`,
        `Wait for the police report before starting treatment`,
        `Treat him only after the family pays the deposit`,
        `Dress the wound and discharge him to report to the police himself`,
      ],
      correctAnswer: 0,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires every hospital, public or private, to accept and treat a person with a gunshot wound immediately, without demanding a police report or a deposit, and to report to the police within a short period after treatment starts. The National Health Act 2014 also forbids refusal of emergency treatment. Private hospitals are not exempt, and delaying for paperwork or payment is unlawful. Discharging him without definitive assessment is unsafe.`,
    },
    {
      id: 'q19',
      question: `An unrestrained driver hit a tree head-on at high speed. The steering wheel is bent. He is alert, with a pulse of 96/min and BP 130/80 mmHg, and complains only of chest wall pain. Apart from rib fractures, which injury should particularly be sought because of the mechanism?`,
      options: [
        `Calcaneal fracture`,
        `Chance fracture of the lumbar spine`,
        `Blunt thoracic aortic injury and blunt cardiac injury`,
        `Scaphoid fracture`,
        `Lateral flail chest on the side opposite the impact`,
      ],
      correctAnswer: 2,
      explanation: `A frontal impact with a bent steering wheel transfers great energy to the anterior chest and causes rapid deceleration, so blunt cardiac injury and thoracic aortic injury must be sought (ECG, troponin where available, chest radiograph looking for a widened mediastinum, and CT angiography). The patient may look well initially. Calcaneal fractures follow falls from height. Chance fractures follow lap-belt flexion injuries. Scaphoid fractures follow falls on the outstretched hand. A lateral flail chest is typical of side impact.`,
    },
    {
      id: 'q20',
      question: `A 33-year-old man with a head injury is to be transferred 120 km to a neurosurgical centre. His GCS has fallen from 12 to 7 over the past hour, and he is snoring with intermittent desaturation. CT shows an extradural haematoma. What should be done before transfer?`,
      options: [
        `Transfer at once in the back of a car to save time`,
        `Insert a nasopharyngeal airway and transfer without an escort`,
        `Give mannitol and transfer with the patient supine and unmonitored`,
        `Intubate and ventilate, secure lines and transfer with a trained escort`,
        `Wait for the GCS to improve before transferring`,
      ],
      correctAnswer: 3,
      explanation: `A GCS of 8 or less with a falling trend and airway obstruction is an indication for a definitive airway, and transfer guidelines require the airway to be secured before departure, because intubation in a moving vehicle is dangerous. The patient also needs secure intravenous access, monitoring, control of oxygenation and blood pressure, and a trained escort. Transferring without these risks death from hypoxia en route. An adjunct airway is insufficient. Mannitol may be used, but not instead of airway protection. Delay is inappropriate with an expanding haematoma.`,
    },
    {
      id: 'q21',
      question: `A 24-year-old with a severe traumatic brain injury (GCS 6) and a splenic injury is being resuscitated. Which target is most appropriate for his blood pressure until the bleeding is controlled?`,
      options: [
        `Systolic pressure of 70 mmHg to minimise blood loss`,
        `Systolic pressure of 80 mmHg, as for any bleeding patient`,
        `Mean arterial pressure of 50 mmHg`,
        `Systolic pressure of at least 100–110 mmHg`,
        `No specific target; treat the spleen first`,
      ],
      correctAnswer: 3,
      explanation: `Permissive hypotension is contraindicated in traumatic brain injury, because cerebral perfusion depends on mean arterial pressure and even a single episode of hypotension worsens outcome by causing secondary brain injury. Guidelines recommend a systolic pressure of at least 100–110 mmHg depending on age. A systolic of 70–80 mmHg or a MAP of 50 mmHg is suitable only in bleeding patients without brain injury. Splenic bleeding must be controlled urgently, but blood pressure targets cannot be ignored meanwhile.`,
    },
    {
      id: 'q22',
      question: `A 31-year-old woman involved in a motorcycle crash has a heart rate of 120/min and a systolic blood pressure of 100 mmHg. She is alert and her skin is cool. How should these findings be interpreted?`,
      options: [
        `A shock index of 1.2, suggesting significant blood loss despite the acceptable blood pressure`,
        `A shock index of 0.8, which is normal`,
        `She is not in shock because her systolic pressure is above 90 mmHg`,
        `The tachycardia is due to anxiety and needs no treatment`,
        `She has neurogenic shock`,
      ],
      correctAnswer: 0,
      explanation: `The shock index is the heart rate divided by the systolic pressure: 120 divided by 100 is 1.2. A value above 1 suggests significant hypovolaemia and is associated with the need for transfusion, even when the blood pressure appears acceptable. Young adults maintain their pressure until large losses have occurred, so relying on a systolic above 90 mmHg is a common error. Anxiety should never be assumed as the cause of tachycardia in trauma. Neurogenic shock causes bradycardia and warm skin.`,
    },
    {
      id: 'q23',
      question: `A 36-year-old man underwent damage control laparotomy with perihepatic packing and stapled bowel ends. In intensive care over 30 hours he has been rewarmed to 36.8 °C, his lactate has normalised and his INR is 1.3. There is no ongoing bleeding. What is the most appropriate next step?`,
      options: [
        `Leave the packs in place for 7 days to prevent rebleeding`,
        `Remove the packs at the bedside in intensive care`,
        `Transfer to the ward and plan surgery in 2 weeks`,
        `Close the abdominal wall without re-exploration`,
        `Planned return to theatre for pack removal and definitive repair`,
      ],
      correctAnswer: 4,
      explanation: `Phase III of damage control is a planned return to theatre once physiology has been restored, typically at 24–48 hours: removal of packs, definitive repair of injuries, restoration of bowel continuity or stoma formation, and closure of the abdomen if possible. Leaving packs too long increases abdominal sepsis. Bedside pack removal is unsafe. Delaying surgery for weeks leaves the bowel in discontinuity. Closing without re-exploration ignores the packs and unrepaired bowel.`,
    },
    {
      id: 'q24',
      question: `A trauma audit at a Nigerian teaching hospital reviews injuries that were missed during the initial assessment of multiply injured patients. Which group of injuries is most frequently missed?`,
      options: [
        `Major intracranial haematomas`,
        `Musculoskeletal injuries of the hands, feet and spine`,
        `Tension pneumothorax`,
        `Solid organ injuries in unstable patients`,
        `Open femoral fractures`,
      ],
      correctAnswer: 1,
      explanation: `Studies of missed injury consistently show that musculoskeletal injuries (fractures of the hands, wrists, feet, ankles and spine, and ligamentous injuries) are the commonest missed injuries, particularly in patients who are intubated, intoxicated or head-injured. They are found when the patient wakes and mobilises, which is why the tertiary survey matters. Intracranial haematomas, tension pneumothorax and open femoral fractures are usually obvious or detected by the primary survey and imaging, and unstable solid organ injuries usually declare themselves early.`,
    },
    {
      id: 'q25',
      question: `A 28-year-old man arrives with an open tibial fracture after a motorcycle crash. The wound is 8 cm long and contaminated with road debris, and the distal pulses are present. When should intravenous antibiotics ideally be started?`,
      options: [
        `After the wound has been swabbed and culture results are available`,
        `At the time of debridement in theatre`,
        `As soon as possible, ideally within 1 hour of injury`,
        `Only if signs of infection develop`,
        `At the time of definitive fixation`,
      ],
      correctAnswer: 2,
      explanation: `Delay in giving antibiotics is one of the strongest predictors of infection after an open fracture, and guidelines such as BOAST recommend intravenous antibiotics as soon as possible, ideally within 1 hour of injury, together with tetanus prophylaxis, wound photography, a sterile saline dressing and splinting. Waiting for cultures is wrong because initial swabs do not predict later infection. Waiting for theatre or definitive fixation delays treatment by hours. Giving antibiotics only once infection develops misses the window for prevention.`,
    },
  ],
};

export default article;
