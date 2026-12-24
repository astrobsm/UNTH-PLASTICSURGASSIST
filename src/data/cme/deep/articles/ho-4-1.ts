import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Primary and Secondary Survey in Trauma: The Structured Initial Assessment of the Injured Patient`,

  overview: `Injury is one of the great killers of young adults everywhere, and it kills them in a predictable way. Most preventable trauma deaths are caused by a small number of problems: an obstructed airway, a chest injury that stops ventilation, bleeding that nobody controlled or replaced, and a brain starved of oxygen and blood while the team was distracted by something more dramatic. The primary and secondary survey is the method that the trauma community has built to make sure those problems are found and treated first, in the right order, by anybody on duty, at any hour.

The method was popularised by the American College of Surgeons Advanced Trauma Life Support (ATLS) programme, which grew out of a surgeon's experience of poor care after a plane crash in rural Nebraska in 1976. Its central idea is simple: treat the greatest threat to life first, do not wait for a definitive diagnosis before treating, and do not let the absence of a complete history delay care. The same principles are taught in the Primary Trauma Care (PTC) course, which was designed for hospitals with limited resources and has been widely run in Nigeria and across sub-Saharan Africa.

For a house officer at a Nigerian teaching hospital this is not abstract. The intern is often the first doctor to see the motorcyclist brought in by a commercial bus driver, the child scalded at home, the man with a machete wound from a communal clash, or the pregnant woman thrown from a tricycle. Senior help may be in theatre, CT may be unavailable or unaffordable at 2 a.m., and blood may need to be found from relatives. In that setting a disciplined primary survey, done with nothing more than eyes, ears, hands, oxygen, a cannula and a bag of fluid, saves lives.

This lecture covers the reasons the system exists and the evidence behind it, preparation and triage, each step of the primary survey (catastrophic haemorrhage, airway with cervical spine protection, breathing, circulation, disability and exposure), the adjuncts to the primary survey, the AMPLE history and mechanism of injury, the head-to-toe secondary survey and its adjuncts, reassessment, the tertiary survey, documentation and transfer. It ends with special groups (children, older adults and pregnant women) and with practical advice for running a resuscitation where staff, imaging and blood are scarce. Throughout, the aim is that you can lead the first ten minutes of a trauma resuscitation safely and know exactly when to call for help.`,

  learningObjectives: [
    `Explain the trimodal distribution of trauma deaths and why a priority-based primary survey reduces preventable death`,
    `Prepare a resuscitation area and team, take a structured prehospital handover, and triage multiple casualties`,
    `Perform the primary survey in the correct order, recognising and immediately treating each life-threatening condition as it is found`,
    `Classify haemorrhagic shock, start balanced resuscitation including tranexamic acid, and interpret the response to initial fluid`,
    `Use the adjuncts to the primary survey (monitoring, blood gases, catheters, chest and pelvic X-rays, eFAST) and recognise their limitations`,
    `Take an AMPLE history, use the mechanism of injury to predict injuries, and perform a complete head-to-toe secondary survey including log roll`,
    `Apply clinical decision rules for cervical spine imaging and know when CT is needed`,
    `Adapt the assessment for children, older adults and pregnant women, and for a hospital with limited imaging and blood`,
    `Recognise when the patient needs theatre, specialist care or transfer, and document and hand over accurately`
  ],

  sections: [
    {
      title: `Why a Structured Survey Is Needed`,
      content: `Trauma care differs from most of medicine because the usual sequence of history, examination, investigation, diagnosis and treatment is too slow. A patient with a tension pneumothorax will die before the history is finished. The primary survey therefore reverses the order: it looks for physiological failure in the sequence in which it kills, and treats each problem the moment it is found.`,
      subsections: [
        {
          title: `The burden of injury`,
          content: `The World Health Organization estimates that injuries kill about 4.4 million people a year worldwide, close to one in twelve of all deaths, and that road traffic crashes alone kill about 1.19 million people a year. Road traffic injury is the leading cause of death for children and young people aged 5–29 years. More than nine in ten road deaths occur in low- and middle-income countries, which have a much smaller share of the world's vehicles.

In Nigeria, published hospital series repeatedly identify road traffic crashes as the commonest cause of major injury presenting to emergency departments, with motorcycles and tricycles prominent among urban and peri-urban casualties. Assault, including gunshot and machete injuries, falls (from trees, buildings and in the home), burns and industrial injuries make up most of the remainder. Victims are overwhelmingly young, economically productive men. Many arrive without formal prehospital care, transported by bystanders or commercial drivers, often hours after injury and sometimes after referral through one or more facilities. These realities make the initial hospital assessment even more important.`
        },
        {
          title: `The trimodal distribution of death`,
          content: `Classical teaching describes three peaks of trauma death.

| Peak | Timing | Typical causes | What can change it |
| --- | --- | --- | --- |
| First | Seconds to minutes | Brainstem or high cord injury, rupture of heart or aorta, massive brain injury | Injury prevention (helmets, seat belts, speed limits) |
| Second | Minutes to several hours | Airway obstruction, tension pneumothorax, haemothorax, splenic or liver bleeding, pelvic and long-bone haemorrhage, expanding intracranial haematoma | Rapid primary survey and resuscitation: the focus of ATLS |
| Third | Days to weeks | Sepsis, multiple organ failure, pulmonary embolism | Good resuscitation, early definitive surgery, critical care |

Modern trauma systems in high-income countries have flattened the second and third peaks, and some recent data show a more bimodal pattern. In settings with long transport times and limited critical care, the second peak remains large and is where a house officer has the greatest effect. The so-called "golden hour" is not a precise time limit; it is a reminder that the chance of survival falls steadily while haemorrhage and hypoxia go uncorrected.`
        },
        {
          title: `Core principles of the ATLS approach`,
          content: `- Treat the greatest threat to life first.
- The lack of a definitive diagnosis must never delay a needed treatment.
- A detailed history is not essential to begin evaluation and treatment.
- Do no further harm: protect the spine, prevent hypothermia, avoid hypoxia and hypotension.
- Reassess constantly: trauma is dynamic, and a patient who was stable can deteriorate within minutes.
- Know your limits and call for help early; plan transfer as soon as the patient's needs exceed local capability.

The survey is taught as a sequence for one person, but in a well-staffed resuscitation room the steps happen in parallel ("horizontal" resuscitation): one person manages the airway, another examines the chest, a third places cannulas and takes blood, while the team leader stands back, directs and keeps the overall picture.`
        }
      ]
    },
    {
      title: `Preparation, Handover and Triage`,
      content: `A good resuscitation begins before the patient arrives. When the emergency unit receives warning of an incoming casualty, the team should prepare equipment, assign roles and anticipate injuries from the reported mechanism.`,
      subsections: [
        {
          title: `Preparing the resuscitation area`,
          content: `- Airway equipment checked and laid out: suction (working, with a rigid Yankauer sucker), oxygen with non-rebreathing mask, bag-valve-mask, oropharyngeal and nasopharyngeal airways, laryngoscope, tracheal tubes, bougie, supraglottic airways and a surgical airway set.
- Breathing: chest drain set, large-bore cannulas or decompression needles, underwater seal bottles.
- Circulation: large-bore cannulas (14–16 gauge), intraosseous needles, warmed crystalloid, blood sample bottles including group and crossmatch, pressure bags, pelvic binder or a folded sheet, tourniquets, dressings.
- Monitoring: pulse oximeter, ECG, non-invasive blood pressure, thermometer, glucose meter.
- Warmth: blankets, a warmed room and warmed fluids.
- Personal protective equipment for every team member: gloves, apron or gown, eye protection and mask. Blood-borne viruses are common in the trauma population.

In many Nigerian units the team will be small: perhaps one house officer, one nurse and a resident on call elsewhere. Even then, decide in advance who will do what, and phone the senior early when the handover suggests a serious injury.`
        },
        {
          title: `Structured handover: ATMIST`,
          content: `Prehospital handover is best given in a fixed format, with the team silent and listening, before the patient is moved from the stretcher (unless the patient is in extremis).

| Letter | Content |
| --- | --- |
| A | Age and sex of the patient |
| T | Time of injury |
| M | Mechanism of injury |
| I | Injuries found or suspected |
| S | Signs: pulse, blood pressure, respiratory rate, oxygen saturation, GCS |
| T | Treatment given so far, and response |

When patients arrive with relatives or bystanders rather than an ambulance crew, ask the same questions. The person who brought the patient may be the only witness to the mechanism, the time of injury and the level of consciousness at the scene, so do not let them leave before you have spoken to them.`
        },
        {
          title: `Triage of multiple casualties`,
          content: `Triage means sorting patients according to their need for treatment and the resources available. When the number of patients and the severity of their injuries do not exceed the hospital's capability, the most seriously injured are treated first. When they do exceed it (a mass-casualty incident such as a bus crash, a tanker explosion or a building collapse), the priority shifts to treating those with the greatest chance of survival with the least use of time and resources.

Most systems use a simple, physiology-based sieve: a patient who can walk is in the lowest priority group; a patient who is not breathing after the airway is opened is dead or expectant; respiratory rate, a palpable pulse or capillary refill and the ability to obey commands then separate immediate from urgent casualties. Hospitals should have a major-incident plan, and every house officer should know where it is kept and what their own role is.`
        },
        {
          title: `The sequence: <C>ABCDE`,
          content: `The traditional sequence is ABCDE. Many military and civilian systems now place catastrophic external haemorrhage first (written <C>ABCDE or CABCDE), because a person bleeding from a limb or junctional wound can lose a lethal volume of blood in minutes, faster than they will die from an airway problem. ATLS 10th edition adopted the same idea as "xABCDE", where x stands for exsanguinating external haemorrhage.

| Step | Assessment | Key life threats |
| --- | --- | --- |
| <C> | Visible exsanguinating haemorrhage | Limb, junctional or scalp bleeding |
| A | Airway patency with cervical spine protection | Obstruction from tongue, blood, vomit, teeth, facial or laryngeal injury, burns |
| B | Breathing and ventilation | Tension pneumothorax, open pneumothorax, massive haemothorax, flail chest |
| C | Circulation with haemorrhage control | Haemorrhagic shock, cardiac tamponade |
| D | Disability (neurological status) | Expanding intracranial haematoma, hypoglycaemia |
| E | Exposure and environmental control | Hidden injuries, hypothermia |

The rule is that a problem found at one step is treated before moving to the next, and that any deterioration sends you back to A.`
        }
      ]
    },
    {
      title: `Catastrophic Haemorrhage and the Airway`,
      content: `In the first seconds, ask the patient their name and what happened. A clear, appropriate answer tells you that the airway is patent, that there is enough breath to speak, and that the brain is perfused well enough to function. It does not tell you that the airway will stay safe, but it buys time. While asking, look for a pool of blood under the patient.`,
      subsections: [
        {
          title: `Control of catastrophic external bleeding`,
          content: `- Apply firm, direct pressure to the bleeding point with a gloved hand and a pad. Most bleeding stops with pressure applied properly for long enough.
- For uncontrollable limb bleeding, apply a tourniquet high on the limb, tighten until the bleeding stops and the distal pulse disappears, and record the time of application. A commercial windlass tourniquet is best; an improvised one (a broad band and a stick) is acceptable in an emergency. Narrow cords cause tissue damage and are less effective.
- For junctional wounds (groin, axilla, neck) where a tourniquet cannot be applied, pack the wound firmly with gauze (haemostatic gauze if available) and hold pressure for several minutes.
- Bleeding scalp lacerations can cause shock, especially in children. Control them with pressure and rapid deep sutures or staples.
- Do not blindly clamp in a wound: you may crush nerves and other vessels. Leave exploration to theatre.`
        },
        {
          title: `Assessing the airway`,
          content: `Look, listen and feel.

- **Look** for agitation (a sign of hypoxia), obtundation (hypercarbia), cyanosis, use of accessory muscles, blood, vomit, broken teeth or foreign bodies in the mouth, facial fractures, neck swelling and burns to the face or soot in the mouth.
- **Listen** for abnormal sounds: snoring and gurgling suggest partial obstruction of the pharynx; stridor suggests laryngeal or upper tracheal obstruction; hoarseness suggests laryngeal injury. A silent patient who is making respiratory effort may have complete obstruction.
- **Feel** for air movement and for tracheal position.

Patients at particular risk of airway loss include those with a reduced level of consciousness (a GCS of 8 or less), maxillofacial fractures, neck injuries with expanding haematoma, laryngeal fractures (hoarseness, subcutaneous emphysema, palpable fracture) and inhalation burns.`
        },
        {
          title: `Basic airway manoeuvres and adjuncts`,
          content: `1. Suction the mouth and pharynx under direct vision with a rigid sucker.
2. Perform a jaw thrust (or chin lift) while a second person holds the head in neutral alignment. Head tilt is avoided in trauma because it extends the cervical spine.
3. Insert an oropharyngeal airway in an unconscious patient without a gag reflex; insert a nasopharyngeal airway if the patient is semi-conscious, but avoid it when a base-of-skull fracture is suspected (racoon eyes, Battle's sign, CSF rhinorrhoea).
4. Give high-flow oxygen at 15 L/min through a non-rebreathing mask with reservoir.
5. If the patient is not breathing adequately, ventilate with a bag-valve-mask, ideally with two people (one holding the mask seal with a jaw thrust, one squeezing the bag).

These simple steps are effective in most patients and are within the competence of every house officer.`
        },
        {
          title: `Definitive airway`,
          content: `A definitive airway is a cuffed tube in the trachea, connected to oxygen and secured. It may be orotracheal, nasotracheal or surgical (cricothyroidotomy or tracheostomy).

Indications include:
- Inability to maintain or protect the airway (GCS 8 or less, severe maxillofacial injury, risk of aspiration from bleeding or vomiting).
- Inability to oxygenate or ventilate adequately despite basic measures.
- Anticipated loss of the airway (inhalation injury, expanding neck haematoma, facial burns, laryngeal injury).
- Need to control ventilation (severe head injury with signs of herniation, combative patient who needs CT and cannot be managed otherwise).

Rapid sequence intubation in trauma should be performed by the most experienced person available, usually an anaesthetist, with manual in-line stabilisation of the neck (the front of the collar opened). The house officer's role is to maintain oxygenation with basic techniques until that person arrives, to prepare equipment and drugs, and to apply in-line stabilisation correctly. If the patient can neither be intubated nor oxygenated (the "can't intubate, can't oxygenate" situation), an emergency front-of-neck airway through the cricothyroid membrane is required. Needle cricothyroidotomy is a temporising technique only and is preferred in young children (ATLS advises against surgical cricothyroidotomy under about 12 years of age), in whom the cricoid is the narrowest and only circumferential support of the airway.`
        },
        {
          title: `Protecting the cervical spine`,
          content: `Assume that every patient with a significant blunt injury above the clavicles, a high-energy mechanism, an altered level of consciousness or neurological symptoms has a cervical spine injury until it has been excluded. Protection means manual in-line stabilisation, or a correctly sized semi-rigid collar with head blocks and tape. Recent guidance has moved away from routine long spinal boards, which cause pain and pressure sores; they are extraction devices and the patient should be moved off them early by log roll or scoop.

A collar must never take priority over the airway. If the collar obstructs mouth opening or airway management, open its front and hold the head manually. A distressed, agitated patient fighting a collar may move the neck more than an unprotected patient would, and in such cases a cooperative patient may be better held by gentle manual support. Remember also that a tight collar can raise intracranial pressure by obstructing venous return in a head-injured patient.`
        }
      ]
    },
    {
      title: `Breathing: Life-Threatening Chest Injuries`,
      content: `A patent airway does not guarantee adequate ventilation. Expose the chest fully and assess respiratory rate, effort, symmetry of chest movement and oxygen saturation. Look for wounds, bruising (including seat-belt marks), paradoxical movement and distended neck veins. Palpate for tracheal position, tenderness, crepitus and subcutaneous emphysema. Percuss both sides and auscultate high in the axillae for air entry.`,
      subsections: [
        {
          title: `The immediately life-threatening injuries`,
          content: `| Condition | Key signs | Immediate action |
| --- | --- | --- |
| Tension pneumothorax | Respiratory distress, tachycardia, hypotension, absent breath sounds and hyperresonance on one side, distended neck veins, late tracheal deviation | Immediate decompression (needle or finger thoracostomy), then chest drain |
| Open pneumothorax | Chest wall defect, sucking wound, hypoxia | Three-sided occlusive or valved dressing, then chest drain away from the wound |
| Massive haemothorax | Shock, absent breath sounds, dullness to percussion on one side, flat neck veins | Restore volume, chest drain; thoracotomy if large initial or continuing loss |
| Flail chest with pulmonary contusion | Paradoxical segment, crepitus, pain, hypoxia | Oxygen, analgesia, careful fluids, ventilation if hypoxic |
| Cardiac tamponade | Hypotension, distended neck veins, muffled heart sounds (Beck's triad, often incomplete), pulseless electrical activity, penetrating wound in the "box" | Rapid diagnosis by FAST; surgical drainage (thoracotomy); pericardiocentesis only as a temporising measure |
| Airway or tracheobronchial injury | Haemoptysis, massive surgical emphysema, persistent large air leak after drain | Senior and anaesthetic help, definitive airway, thoracic surgery |

Tension pneumothorax is a clinical diagnosis. Do not request a chest X-ray to confirm it in a shocked patient: decompress first.`
        },
        {
          title: `Decompression and chest drainage`,
          content: `ATLS 10th edition recommends needle decompression in adults at the fourth or fifth intercostal space just anterior to the midaxillary line, because the chest wall there is thinner than at the traditional second intercostal space in the midclavicular line, and a standard cannula often fails to reach the pleura anteriorly, especially in muscular or obese patients. In children the second intercostal space in the midclavicular line remains the recommended site. A finger thoracostomy (a small incision and blunt dissection into the pleura in the fifth intercostal space) is more reliable in a ventilated patient and is performed by trained clinicians.

Needle decompression converts a tension pneumothorax into a simple one; it must be followed by a chest drain. Insert the drain in the "triangle of safety": bounded by the anterior border of latissimus dorsi, the lateral border of pectoralis major, a line at the level of the nipple (fifth intercostal space) and the apex below the axilla. Use blunt dissection over the upper border of the rib, sweep a finger inside to confirm pleural entry and free adhesions, and never use a trocar. A size of 28–32 French is traditional for haemothorax, although smaller tubes are increasingly used.

Thoracotomy should be considered when the initial drainage is about 1,500 mL of blood, or when bleeding continues at about 200 mL per hour for 2–4 hours, or when the patient needs persistent transfusion. These figures are guides; the patient's physiology matters more than a single number.`
        },
        {
          title: `Ventilation and oxygen targets`,
          content: `Give oxygen to every seriously injured patient. Aim for oxygen saturation above 94% in most patients. Watch the respiratory rate, which is one of the most sensitive early signs of deterioration and is often not recorded. A rising rate may herald hypoxia, pain, metabolic acidosis from shock or a developing pneumothorax.

Positive-pressure ventilation can turn a small, unrecognised pneumothorax into a tension pneumothorax. After intubation of a chest-injured patient, listen again to both sides of the chest, and be ready to decompress if blood pressure falls or airway pressures rise.`
        }
      ]
    },
    {
      title: `Circulation and Haemorrhage Control`,
      content: `Haemorrhage is the leading cause of preventable death after injury. Any injured patient who is cool and tachycardic should be considered to be in haemorrhagic shock until proved otherwise. The goals of the circulation step are to stop the bleeding, restore enough perfusion to keep vital organs alive, and get the patient to definitive haemorrhage control (theatre, angioembolisation or pelvic stabilisation) as quickly as possible.`,
      subsections: [
        {
          title: `Recognising shock`,
          content: `Assess level of consciousness, skin colour and temperature, capillary refill, pulse rate and character, blood pressure and pulse pressure. Do not rely on blood pressure: a young adult can lose up to about 30% of blood volume before systolic pressure falls. Tachycardia, a narrowed pulse pressure, cool peripheries, prolonged capillary refill and anxiety are earlier signs. Beta-blockers, pacemakers, athletic fitness, pregnancy and old age all blunt or alter the tachycardic response.

ATLS describes four classes of haemorrhage as a teaching tool. Real patients do not fit neatly into classes, and the table should be used to estimate the scale of loss, not as a basis for exact replacement.

| Parameter | Class I | Class II | Class III | Class IV |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Under 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Raised or greatly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Very reduced |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit | 0 to −2 mEq/L | −2 to −6 mEq/L | −6 to −10 mEq/L | −10 mEq/L or worse |
| Need for blood | Monitor | Possible | Yes | Massive transfusion protocol |

An adult's blood volume is about 7% of ideal body weight (around 70 mL/kg); a child's is about 80 mL/kg.`
        },
        {
          title: `Where is the blood?`,
          content: `Bleeding that causes shock is either visible or in one of five places. A useful phrase is "on the floor and four more".

- **On the floor**: external bleeding from wounds, scalp, and losses at the scene and in transit (ask the bystanders, look at the clothes and stretcher).
- **Chest**: haemothorax, found by examination, chest X-ray or eFAST.
- **Abdomen**: liver, spleen, mesentery, found by examination and FAST.
- **Pelvis and retroperitoneum**: pelvic fractures, found by pelvic X-ray and examination of the pelvis (without repeated springing).
- **Long bones**: a closed femoral shaft fracture can lose 1–1.5 litres; a tibial fracture about 0.5–0.75 litre.

Hypotension is very rarely caused by an isolated head injury in adults. If a head-injured adult is shocked, look for bleeding elsewhere. Infants with open fontanelles and large scalp wounds are the exception.

Non-haemorrhagic causes of shock in trauma include tension pneumothorax, cardiac tamponade, blunt cardiac injury, neurogenic shock (hypotension with bradycardia and warm peripheries from cervical or high thoracic cord injury) and, later, septic shock. Neurogenic shock is diagnosed only after haemorrhage has been sought and excluded.`
        },
        {
          title: `Vascular access and blood samples`,
          content: `Place two large-bore peripheral cannulas (14–16 gauge) in the antecubital fossae or forearms. Flow is governed by the radius and length of the cannula, so a short, wide peripheral cannula delivers fluid faster than a long central line. If peripheral access fails within a short time, use intraosseous access (proximal tibia, distal femur or proximal humerus), which is reliable in adults as well as children. Central venous access and venous cut-down (long saphenous vein at the ankle) are alternatives for trained clinicians.

When the first cannula is placed, take blood for group and crossmatch, full blood count, urea and electrolytes, glucose, a venous or arterial blood gas with lactate, coagulation tests if available, and a pregnancy test in every woman of childbearing age. Send the crossmatch sample first; in many hospitals it is the step that most often delays transfusion. In Nigerian practice, identify and counsel potential blood donors among the relatives early, before the blood is urgently needed.`
        },
        {
          title: `Fluids, blood and permissive hypotension`,
          content: `ATLS 10th edition recommends an initial bolus of 1 litre of warmed isotonic crystalloid for adults (20 mL/kg for children), followed by blood if the patient does not respond or responds only transiently. Large volumes of crystalloid dilute clotting factors and red cells, worsen acidosis and hypothermia, and are associated with worse outcomes; they should be avoided. Normal saline in large amounts causes hyperchloraemic acidosis, so a balanced solution such as Hartmann's (Ringer's lactate) is preferred where available.

In patients with major haemorrhage, the modern approach is damage control resuscitation:
- Early blood products in a balanced ratio of packed red cells, fresh frozen plasma and platelets approaching 1:1:1, as tested in the PROPPR trial. Where component therapy is not available, fresh whole blood is an effective alternative and has long been used in African and military practice.
- Permissive hypotension: in torso haemorrhage without head injury, aim for a palpable radial pulse and a systolic pressure of around 80–90 mmHg until haemorrhage is controlled, because pushing pressure higher can dislodge clots and increase bleeding. The trial evidence is strongest for penetrating torso injury, but guidelines apply the same targets to blunt haemorrhage without brain injury; use it cautiously and for as short a time as possible in older patients and those with chronic hypertension. This strategy is contraindicated in traumatic brain injury and spinal cord injury, in which hypotension is very harmful; aim for a systolic pressure of at least 100–110 mmHg in those patients.
- Rapid surgical or radiological haemorrhage control: fluids are a bridge, not a treatment.
- Watch calcium during massive transfusion: citrate in stored blood binds calcium, and low ionised calcium worsens clotting and cardiac contractility. The European guideline recommends keeping ionised calcium in the normal range; a common replacement is 10 mL of 10% calcium chloride (or 30 mL of 10% calcium gluconate) IV, guided by blood gas results and local protocol.

Guidelines differ slightly on targets: the European guideline on bleeding after trauma suggests a systolic target of 80–90 mmHg (or a mean arterial pressure of 50–60 mmHg) until bleeding is controlled in patients without brain injury, and a mean arterial pressure of at least 80 mmHg in severe brain injury.`
        },
        {
          title: `Tranexamic acid`,
          content: `The CRASH-2 trial of more than 20,000 trauma patients with, or at risk of, significant bleeding showed that tranexamic acid reduced all-cause mortality and death due to bleeding, without an increase in vascular occlusive events. The benefit was greatest when the drug was given within 1 hour of injury and it remained significant up to 3 hours; given after 3 hours it appeared to increase death from bleeding.

**Adult dose**: tranexamic acid 1 g intravenously over 10 minutes, followed by 1 g by infusion over 8 hours, started within 3 hours of injury. Paediatric doses are weight-based (commonly 15 mg/kg loading, up to 1 g, followed by 2 mg/kg per hour); follow your local protocol.

The CRASH-3 trial later showed that tranexamic acid given within 3 hours reduced head injury-related death in patients with mild to moderate traumatic brain injury. Tranexamic acid is cheap, stable at room temperature and on the WHO essential medicines list, which makes it particularly valuable in Nigerian emergency units.`
        },
        {
          title: `Response to initial fluid`,
          content: `The response to the first bolus helps decide the next step.

| Response | Vital signs | Probable ongoing loss | Need for blood | Need for intervention |
| --- | --- | --- | --- | --- |
| Rapid response | Return to and stay normal | Minimal (10–20%) | Low | Possible |
| Transient response | Improve, then deteriorate again | Moderate and ongoing (20–40%) | Moderate to high | Likely |
| Minimal or no response | Remain abnormal | Severe (over 40%) | Immediate, massive transfusion protocol | Highly likely, immediate |

A transient responder is still bleeding and needs surgical assessment now, not more crystalloid. A non-responder needs immediate haemorrhage control; if no source is found, think again of tension pneumothorax, tamponade, blunt cardiac injury and, rarely, neurogenic shock.`
        },
        {
          title: `Pelvic and limb haemorrhage`,
          content: `Unstable pelvic ring fractures (especially "open book" injuries from anterior-posterior compression) can bleed massively from venous plexuses and fracture surfaces. If the mechanism suggests a pelvic injury and the patient is shocked, apply a pelvic binder (or a folded sheet tied tightly) centred over the greater trochanters, not over the iliac crests. Do not repeatedly spring the pelvis to look for instability: this dislodges clot. Internally rotating the legs and strapping the knees and ankles together helps reduce the pelvic volume.

Long-bone fractures should be splinted and aligned early: traction splints for femoral shaft fractures reduce bleeding and pain. Check and document the distal pulses and neurological function before and after splinting.`
        }
      ]
    },
    {
      title: `Disability: Rapid Neurological Assessment`,
      content: `The disability step is a rapid assessment of the level of consciousness, pupils and lateralising signs, and a check of blood glucose. The aim is to identify patients with a significant brain or spinal cord injury and, above all, to prevent secondary brain injury by correcting hypoxia, hypotension, hypoglycaemia and hypercarbia.`,
      subsections: [
        {
          title: `The Glasgow Coma Scale`,
          content: `The Glasgow Coma Scale (GCS), introduced by Teasdale and Jennett in 1974, is the standard measure. Record the score as its three components (for example "E2 V3 M5 = 10"), not just the total, because the components carry different prognostic meaning and the motor score is the most reliable.

| Component | Response | Score |
| --- | --- | --- |
| Eye opening | Spontaneous | 4 |
| Eye opening | To sound (voice) | 3 |
| Eye opening | To pressure (pain) | 2 |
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

If a component cannot be tested (for example the eyes are closed by swelling, or the patient is intubated), record it as "not testable" rather than giving it the lowest score. Head injury severity is usually classified as mild (GCS 13–15), moderate (GCS 9–12) or severe (GCS 3–8).

When time is short, AVPU (Alert, responds to Voice, responds to Pain, Unresponsive) gives a quick estimate. A patient responding only to pain usually has a GCS of about 8 or less and is at risk of losing the airway.`
        },
        {
          title: `Pupils, lateralising signs and the cord`,
          content: `Check pupil size, symmetry and reaction to light. A unilaterally dilated, sluggish or fixed pupil in a patient with a falling level of consciousness suggests transtentorial herniation from an expanding mass lesion on the same side (for example an extradural haematoma) and is a neurosurgical emergency. Remember that direct eye trauma and drugs also affect the pupils.

Look for asymmetry of limb movement (hemiparesis), and quickly check whether all four limbs move. Weakness or loss of sensation in both legs, or all four limbs, priapism, diaphragmatic breathing and loss of anal tone suggest spinal cord injury. Record the level of any deficit, because change over time matters.

Check blood glucose in every patient with an altered level of consciousness. Hypoglycaemia (in diabetics, alcohol users, children and the malnourished) mimics head injury and is easily treated. Alcohol and drugs may contribute to a reduced GCS, but never attribute a low GCS to intoxication until head injury has been excluded.`
        },
        {
          title: `Preventing secondary brain injury`,
          content: `The primary brain injury happens at the moment of impact and cannot be reversed. Secondary injury, caused by hypoxia, hypotension, hypercarbia, hypoglycaemia, raised intracranial pressure and seizures, develops over the following hours and is largely preventable. Even a single episode of hypotension or hypoxia substantially worsens outcome after severe head injury.

- Maintain oxygenation and ventilation; avoid both hypoxia and inappropriate hyperventilation.
- Maintain a systolic blood pressure of at least 100–110 mmHg in adults with brain injury.
- Nurse with the head raised about 30 degrees when the spine has been protected and the patient is not shocked, and keep the neck in neutral without a tight collar.
- Treat seizures promptly.
- Discuss early with neurosurgery and arrange CT of the head. Signs of herniation (falling GCS, a dilated pupil, contralateral weakness, bradycardia and hypertension) need urgent senior help; osmotic therapy (mannitol or hypertonic saline) is a temporising measure while definitive care is arranged.`
        }
      ]
    },
    {
      title: `Exposure and Environmental Control`,
      content: `The patient must be completely undressed so that every injury can be seen. Cut clothing off rather than pulling it over injured limbs or the neck. Then cover the patient again immediately with warm blankets, because hypothermia develops quickly in an exposed, bleeding patient, even in a warm climate.`,
      subsections: [
        {
          title: `Hypothermia and the lethal triad`,
          content: `Hypothermia, acidosis and coagulopathy reinforce one another in a vicious circle often called the "lethal triad" (some authors add hypocalcaemia as a fourth element). Cold impairs clotting enzymes and platelet function; poor perfusion causes lactic acidosis, which further impairs clotting; and continued bleeding worsens shock. Even mild hypothermia (below 35 °C) is associated with higher mortality in trauma.

- Measure the core temperature early and repeatedly.
- Warm the resuscitation room, cover the patient, and remove wet clothing and sheets.
- Warm intravenous fluids and blood (a fluid warmer, or at minimum bags stored in a warming cabinet; never microwave blood).
- Minimise time on cold surfaces and limit exposure to what is necessary.

Traditional prehospital practices may cause harm in Nigerian patients: patients are sometimes soaked with water at the scene, or burns are covered with cold substances or traditional remedies. Ask about this and correct it.`
        },
        {
          title: `The log roll`,
          content: `The back is a common site of missed injury: stab wounds, gunshot exit wounds, spinal tenderness and step-offs, and pressure areas. A log roll allows the back to be examined while the spine is kept aligned. It needs at least four people: one controlling the head and neck who gives the commands, two rolling the trunk and pelvis, one supporting the legs, and the examiner.

During the log roll, examine the whole back from the occiput to the heels, palpate each spinous process, remove debris and the spinal board if present, and examine the perineum. A digital rectal examination is no longer done routinely, but it should be performed when spinal cord injury (to assess anal tone and perianal sensation), rectal injury or urethral injury is suspected. In a patient with an unstable pelvic fracture, keep the roll to a minimum; a 15–20 degree tilt or a scoop stretcher may be safer.`
        }
      ]
    },
    {
      title: `Adjuncts to the Primary Survey`,
      content: `Adjuncts are tests and procedures carried out during the primary survey to support it. They should not delay resuscitation, and they should be chosen according to the patient's condition.`,
      subsections: [
        {
          title: `Monitoring and blood gases`,
          content: `- Continuous ECG monitoring: dysrhythmias (unexplained tachycardia, atrial fibrillation, ectopics, ST changes) may indicate blunt cardiac injury; pulseless electrical activity suggests tamponade, tension pneumothorax or profound hypovolaemia.
- Pulse oximetry: unreliable in cold, shocked or vasoconstricted patients.
- Blood pressure: measure frequently; automated cuffs may over-read in hypotension.
- Respiratory rate and, in intubated patients, end-tidal carbon dioxide to confirm tube position and guide ventilation.
- Arterial or venous blood gas: pH, base deficit and lactate measure the severity of shock and the response to resuscitation. A base deficit worse than about −6 mEq/L, or a rising lactate, indicates significant hypoperfusion even when the blood pressure looks reassuring.`
        },
        {
          title: `Urinary and gastric catheters`,
          content: `Urine output is a good marker of renal perfusion. Aim for at least 0.5 mL/kg per hour in adults, 1 mL/kg per hour in children and 2 mL/kg per hour in infants under one year.

A urethral catheter should not be passed blindly when a urethral injury is suspected. Warning signs are blood at the urethral meatus, perineal or scrotal bruising, and inability to void in a patient with a pelvic fracture. In these patients a retrograde urethrogram should be performed first, or a urologist should place the catheter, or a suprapubic catheter should be inserted.

A gastric tube decompresses the stomach, reduces the risk of aspiration and can reveal blood. Pass it through the mouth (orogastric) rather than the nose when a cribriform plate or midface fracture is suspected, because a nasogastric tube can pass into the cranial cavity.`
        },
        {
          title: `Chest and pelvic X-rays`,
          content: `A portable anteroposterior chest X-ray in the resuscitation room identifies haemothorax, pneumothorax, rib fractures, flail segments, mediastinal widening (which may suggest aortic injury), diaphragmatic rupture and the positions of tubes and lines. A pelvic X-ray identifies pelvic ring fractures that may be the source of haemorrhage. These two films are particularly important in hospitals without immediate CT.

The lateral cervical spine X-ray is no longer a routine primary survey adjunct where CT is available. Where CT is not available, cervical spine radiographs (lateral, anteroposterior and open-mouth odontoid views, showing from the occiput to the top of the first thoracic vertebra) remain useful, but they miss a proportion of injuries, and a normal film does not clear the spine in a patient with neurological signs or significant pain.`
        },
        {
          title: `FAST and eFAST`,
          content: `Focused Assessment with Sonography for Trauma (FAST) is a rapid bedside ultrasound performed in the resuscitation room. It examines four windows for free fluid, which is assumed to be blood in trauma:
1. The pericardium (subxiphoid view) for haemopericardium.
2. The right upper quadrant (hepatorenal pouch, Morison's pouch).
3. The left upper quadrant (splenorenal space).
4. The pelvis (rectovesical or rectouterine pouch).

The extended FAST (eFAST) adds views of both hemithoraces to detect pneumothorax (loss of lung sliding) and haemothorax.

FAST is fast, repeatable, non-invasive and cheap, but it is operator-dependent and it detects free fluid, not organ injury. It may miss small volumes of fluid, injuries to hollow viscera, the pancreas, diaphragm and retroperitoneum. A positive FAST in a haemodynamically unstable patient is an indication for laparotomy (or for treatment of tamponade); a negative FAST in an unstable patient does not exclude abdominal bleeding and should be repeated, and other sources (chest, pelvis, long bones, floor) sought. In stable patients a positive FAST should lead to CT where available.

Diagnostic peritoneal lavage (DPL) is largely obsolete where ultrasound is available but can still be useful in an unstable patient where no ultrasound is available.`
        }
      ]
    },
    {
      title: `Mechanism of Injury and the AMPLE History`,
      content: `Once the primary survey is complete, resuscitation is under way and vital signs are stabilising, take a fuller history. In practice much of this information is collected during the primary survey by other team members, but the team leader must make sure it has been obtained.`,
      subsections: [
        {
          title: `The AMPLE history`,
          content: `| Letter | Content | Why it matters |
| --- | --- | --- |
| A | Allergies | Drugs, latex, contrast media |
| M | Medications currently used | Anticoagulants and antiplatelets (bleeding), beta-blockers (masked tachycardia), insulin and oral hypoglycaemics, steroids, antihypertensives, traditional and herbal medicines |
| P | Past illnesses and pregnancy | Cardiac, respiratory, renal and liver disease, diabetes, sickle cell disease, HIV, epilepsy (cause of the fall?), previous surgery; pregnancy in all women of childbearing age |
| L | Last meal | Aspiration risk at induction of anaesthesia |
| E | Events and environment related to the injury | Mechanism, time, scene, exposure to cold, smoke, chemicals, prolonged entrapment |

Ask also about tetanus immunisation status, because tetanus remains a real risk in Nigeria and prophylaxis depends on the wound and the vaccination history.`
        },
        {
          title: `Blunt injury and predicted patterns`,
          content: `Knowing how the patient was injured allows you to predict likely injuries and to look harder for them. High-energy mechanisms raise the probability of serious injury even if the patient looks well.

| Mechanism | Injuries to look for |
| --- | --- |
| Frontal car impact, unrestrained | Head and facial injury, cervical spine, sternal and rib fractures, cardiac and aortic injury, liver and spleen, "dashboard" knee, femur and posterior hip dislocation |
| Side impact | Contralateral neck sprain, cervical spine, lateral flail chest, liver or spleen, pelvic and acetabular fracture |
| Ejection from vehicle or rollover | Every injury; mortality rises sharply |
| Lap-belt only | Hollow viscus and mesenteric injury, lumbar flexion-distraction (Chance) fracture |
| Pedestrian struck by vehicle | Head, thoracic and abdominal injury, lower limb fractures (tibia and fibula at bumper height) |
| Motorcycle crash | Head injury (worse without a helmet), facial, chest and abdominal injuries, open lower limb fractures, degloving |
| Fall from height | Calcaneal, tibial plateau and pelvic fractures, thoracolumbar spine injury, head injury, aortic and visceral injury |
| Blast injury | Primary blast to air-filled organs (ears, lungs, bowel), penetrating fragments, burns, crush |

Markers of high energy include ejection, death of another occupant in the same vehicle, a fall from more than about twice the patient's height, prolonged extrication, significant vehicle intrusion and pedestrian or motorcyclist struck at speed.`
        },
        {
          title: `Penetrating, burn and crush injuries`,
          content: `For penetrating injuries, ask about the weapon (knife, machete, arrow, firearm), its length, the direction of the blow and the number of wounds. With firearms, ask about the type of weapon and distance; low- and high-velocity missiles cause very different damage. The path of a missile is unpredictable, so do not assume that the visible wounds define the tract. Count the wounds: an odd number suggests a retained bullet or a missed wound. Machete wounds, common in Nigerian practice, often cause deep tendon, nerve and vessel injuries and open skull fractures.

For burns, ask about closed-space exposure (smoke inhalation and carbon monoxide), the agent (flame, scald, petrol, chemical, electricity) and associated trauma (jumping from a burning building, explosion). Tanker and fuel-scavenging fires produce mass casualties with combined burns and blast.

For crush and entrapment, ask about the duration; prolonged crush raises the risk of compartment syndrome, rhabdomyolysis, hyperkalaemia and acute kidney injury.`
        }
      ]
    },
    {
      title: `The Secondary Survey: Head-to-Toe Examination`,
      content: `The secondary survey is a complete examination from head to toe, combined with the history and a review of all investigations, to identify every injury. It begins only when the primary survey is complete, resuscitation is established and the patient is showing signs of normalising vital functions. If the patient deteriorates at any point, stop and return to the primary survey. In a patient who needs immediate surgery for haemorrhage, the secondary survey may have to be completed after the operation, and this must be explicitly handed over.`,
      subsections: [
        {
          title: `Head and maxillofacial region`,
          content: `- Inspect and palpate the entire scalp for lacerations, haematomas, depressions and open fractures. Scalp wounds can hide underneath hair and blood: part the hair and feel with gloved fingers.
- Re-examine the eyes before swelling closes them: visual acuity (even "can count fingers"), pupils, conjunctival haemorrhage, penetrating injury, lens dislocation and contact lenses (remove them).
- Look for signs of base of skull fracture: periorbital bruising ("racoon eyes"), mastoid bruising (Battle's sign), haemotympanum, CSF leak from nose or ear.
- Examine the ears and nose; drain a septal haematoma.
- Examine the face for asymmetry, step-offs, mobility of the midface and malocclusion; check facial nerve function and sensation in the trigeminal territory.
- Inspect the mouth for loose or missing teeth (a missing tooth may have been inhaled) and intraoral lacerations.

Maxillofacial injuries that do not compromise the airway or cause major bleeding can be treated after the patient is stabilised, but their effect on the airway must be anticipated.`
        },
        {
          title: `Neck and cervical spine`,
          content: `With the front of the collar opened and the head held in neutral, inspect and palpate the neck for wounds, bruising (a seat-belt sign across the neck suggests carotid injury), swelling, subcutaneous emphysema, tracheal deviation and laryngeal crepitus. Palpate the cervical spine for midline tenderness and step-off. Auscultate the carotids for bruits.

Penetrating wounds that breach the platysma should not be probed or explored in the emergency department, because doing so may dislodge clot and cause catastrophic bleeding or air embolism. Hard signs of vascular or aerodigestive injury (active bleeding, expanding haematoma, bruit or thrill, air bubbling from the wound, stridor or haemoptysis) mean the patient needs theatre. Absence of neurological deficit does not exclude a cervical spine injury, and a collar should stay on until the spine has been cleared clinically or radiologically.`
        },
        {
          title: `Chest`,
          content: `Inspect the front and back of the chest for bruising, deformity and wounds; palpate the whole chest wall including clavicles, ribs and sternum; auscultate and percuss again. Look for the potentially life-threatening injuries that are often missed on initial assessment:

| Injury | Clues | Confirmation |
| --- | --- | --- |
| Simple pneumothorax | Reduced breath sounds, surgical emphysema | Chest X-ray, eFAST or CT |
| Haemothorax | Dullness, reduced breath sounds | Chest X-ray, eFAST |
| Flail chest and pulmonary contusion | Paradoxical movement, hypoxia that worsens over 24–48 hours | Clinical, X-ray, CT |
| Blunt cardiac injury | Dysrhythmia, hypotension, sternal fracture | ECG, troponin, echocardiography |
| Traumatic aortic disruption | Deceleration mechanism, widened mediastinum, loss of the aortic knob, deviation of trachea or nasogastric tube to the right, first and second rib fractures | CT angiography |
| Traumatic diaphragmatic injury | Bowel gas in the chest, raised hemidiaphragm, nasogastric tube in the chest; commoner on the left | X-ray, CT, laparoscopy |
| Oesophageal rupture | Pneumomediastinum, left haemothorax or pneumothorax without rib fractures | Contrast study, CT, endoscopy |

Rib fractures are painful and impair breathing and coughing, particularly in older adults, in whom mortality rises with each additional fractured rib. Adequate analgesia, sometimes with regional blocks, is part of treatment.`
        },
        {
          title: `Abdomen and pelvis`,
          content: `The abdomen is a common site of missed injury. The initial examination may be normal even with serious injury, especially in patients with a reduced level of consciousness, intoxication, spinal cord injury or distracting injuries. Inspect for bruising (including seat-belt or tyre marks), distension and wounds, front and back. Palpate for tenderness, guarding and rigidity. Serial examination by the same clinician is more valuable than a single examination.

- Abdominal tenderness with shock: assume intra-abdominal bleeding (spleen, liver, mesentery) and involve the surgical team at once.
- Peritonitis developing over hours suggests hollow viscus injury.
- Penetrating abdominal wounds with shock, peritonitis or evisceration need laparotomy; stable patients with stab wounds may be selectively managed by experienced surgeons, but this decision is not for a house officer.

Assess the pelvis by inspection (shortening, rotation, perineal bruising) and gentle compression only once, if at all. Examine the perineum, the urethral meatus and the vagina for blood or lacerations, because open pelvic fractures through the perineum or vagina carry a high mortality.`
        },
        {
          title: `Musculoskeletal system`,
          content: `Examine each limb in turn: inspect for deformity, swelling, wounds and bruising; palpate the bones and joints for tenderness, crepitus and abnormal movement; assess active movement where possible; and examine the distal circulation (pulses, capillary refill, colour, temperature), motor function and sensation.

- **Open fractures**: photograph the wound, remove gross contamination, cover with a saline-soaked dressing, splint, give intravenous antibiotics as early as possible (ideally within 1 hour) and tetanus prophylaxis, and refer for urgent debridement.
- **Vascular injury**: hard signs (absent pulses, pulsatile bleeding, expanding haematoma, bruit or thrill, distal ischaemia) need urgent surgical attention; the ankle-brachial pressure index helps where signs are soft (an index below 0.9 is abnormal).
- **Compartment syndrome**: pain out of proportion to the injury and pain on passive stretching are early features; loss of pulse is a very late sign. Compartment syndrome may occur in an open fracture.
- **Dislocations**: reduce urgently where there is neurovascular compromise.

Splinting and analgesia are part of resuscitation, not optional extras.`
        },
        {
          title: `Neurological re-examination`,
          content: `Repeat the GCS and pupils and carry out a more complete neurological examination: tone, power, reflexes and sensation in all limbs, using dermatomes and myotomes to define the level of any spinal cord injury. Look for signs of incomplete cord syndromes (central, anterior, Brown-Séquard). A falling GCS of 2 or more points, a new pupillary abnormality or a new focal deficit mean urgent CT and neurosurgical discussion.

Remember that a patient with spinal cord injury may not feel pain from other injuries, so abdominal and limb examination is unreliable, and imaging should be more liberal.`
        }
      ]
    },
    {
      title: `Adjuncts to the Secondary Survey and Spine Clearance`,
      content: `After the secondary survey, further investigations are selected according to the injuries suspected. They should be done only when the patient is stable enough to leave the resuscitation room, accompanied by a team member able to manage deterioration. CT is "the doughnut of death" for an unstable patient: never send a shocked patient to the scanner to look for a cause that could be managed in theatre.`,
      subsections: [
        {
          title: `CT and other imaging`,
          content: `- CT of the head: indicated after head injury with a GCS below 15 at 2 hours after injury, GCS below 13 at any time, suspected open or depressed fracture, signs of base of skull fracture, post-traumatic seizure, focal neurological deficit, more than one episode of vomiting, or loss of consciousness or amnesia with risk factors such as age 65 years or over, a bleeding disorder or a dangerous mechanism. Current NICE guidance (NG232, 2023) also advises CT within 8 hours for patients taking anticoagulants even when there is no other indication. These criteria come from the Canadian CT head rule and NICE guidance; local versions differ slightly.
- Whole-body CT ("trauma CT": a vertex-to-toes scout image followed by contrast CT from the vertex to mid-thigh) is now standard for many major trauma patients in high-income settings, and NICE recommends it for adults with blunt major trauma and suspected multiple injuries.
- CT angiography for suspected vascular injury, including the aorta.
- Plain radiographs of injured limbs and spine.
- Contrast studies (urethrogram, cystogram) and endoscopy where indicated.

Where CT is not available or affordable, careful serial clinical examination, plain films, ultrasound and early referral to a centre with neurosurgical and imaging capacity are the alternatives. In Nigeria, cost frequently delays imaging; involve the senior early and the social welfare team if needed, and never let the delay hide a deteriorating patient in a corner.`
        },
        {
          title: `Clinical clearance of the cervical spine`,
          content: `Two validated decision rules identify alert, stable patients who do not need cervical spine imaging.

| NEXUS low-risk criteria | Canadian C-spine rule |
| --- | --- |
| No posterior midline cervical tenderness | Any high-risk factor (age 65 years or over, dangerous mechanism, paraesthesia in the limbs) means imaging |
| No evidence of intoxication | If no high-risk factor, look for a low-risk factor that allows assessment of range of motion |
| Normal level of alertness | Low-risk factors: simple rear-end crash, sitting position in the emergency department, ambulatory at any time, delayed onset of neck pain, absence of midline tenderness |
| No focal neurological deficit | If such a factor is present, the patient must be able to rotate the neck actively 45 degrees left and right |
| No painful distracting injury | If the patient cannot rotate, imaging is required |

If all five NEXUS criteria are met, imaging is not needed. The Canadian rule applies only to alert (GCS 15), stable patients, and was more sensitive and specific than NEXUS in a head-to-head prospective comparison (Stiell and colleagues, 2003). A dangerous mechanism means a fall from 1 metre or five stairs or more, an axial load to the head (diving), a high-speed or rollover crash or ejection, a motorised recreational vehicle crash, or a bicycle collision.

Patients who are not alert, who are intoxicated or who have distracting injuries cannot be cleared clinically and need imaging (CT is preferred where available) and senior review.`
        },
        {
          title: `The tertiary survey`,
          content: `Missed injuries are common in multiply injured patients, particularly fractures of the hands, feet and small bones, and injuries in patients who were unconscious, intubated or taken straight to theatre. The tertiary survey is a repeat complete head-to-toe examination and review of all imaging and results, usually within 24 hours of admission and again when the patient is awake and able to report pain. It is a simple, cheap and effective way to reduce missed injuries, and is a good task for the house officer on the ward round after a major trauma admission.`
        }
      ]
    },
    {
      title: `Reassessment, Definitive Care, Documentation and Transfer`,
      content: `The trauma patient must be reassessed continuously. Repeat the vital signs, the ABCDE and the GCS frequently, and look at the trends rather than single values. A patient who fails to improve with resuscitation, or who improves and then deteriorates, has an ongoing problem (usually bleeding) or a missed injury.`,
      subsections: [
        {
          title: `Damage control and definitive care`,
          content: `Severely injured patients with physiological exhaustion (persistent acidosis, hypothermia and coagulopathy) do not tolerate long operations. Damage control surgery consists of a short initial operation to stop bleeding and control contamination (packing, shunts, ligation, temporary closure), followed by correction of physiology in intensive care, and planned return to theatre for definitive repair after 24–48 hours. The decision is made by the senior surgeon and anaesthetist, but the house officer must understand why the patient is coming back with packs in place and an open abdomen.

Definitive care may also include angioembolisation of pelvic or solid-organ bleeding, external fixation of pelvic and long-bone fractures, neurosurgical evacuation of haematomas and specialist reconstruction of soft tissue and limbs.`
        },
        {
          title: `When to call and when to transfer`,
          content: `Call the senior registrar or consultant early, ideally at the time of the pre-alert, for any patient who meets major trauma criteria: abnormal physiology (systolic pressure below 90 mmHg, respiratory rate below 10 or above 29 per minute, GCS of 13 or less), penetrating injury to the head, neck, torso or proximal limbs, flail chest, two or more proximal long-bone fractures, crushed or mangled limbs, amputation proximal to the wrist or ankle, unstable pelvic fractures, open or depressed skull fracture, paralysis, or a high-risk mechanism.

Transfer is needed when the patient's injuries exceed the capability of the receiving hospital. Decide early and do not delay transfer for investigations that will not change immediate management. Before transfer:
- Secure the airway if it may deteriorate during transport.
- Insert chest drains for pneumothorax, especially before air transfer.
- Ensure two working intravenous lines, splint fractures and protect the spine.
- Speak doctor-to-doctor with the receiving team.
- Send a written summary, all imaging, the results, blood if available, and an escort able to manage the airway and circulation.`
        },
        {
          title: `Analgesia, tetanus and antibiotics`,
          content: `Pain relief is part of resuscitation. Untreated pain raises heart rate and blood pressure (masking or mimicking shock), stops a patient breathing deeply with rib fractures and makes examination unreliable. Analgesia does not hide surgical signs enough to justify withholding it.

- **Opioids**: give intravenous morphine in small, titrated increments (for adults, typically 1–2 mg every few minutes up to an initial total of about 0.1 mg/kg), watching respiratory rate, blood pressure and conscious level. Intramuscular injections are absorbed unpredictably in a shocked patient and should be avoided.
- **Ketamine**: low-dose IV ketamine (commonly 0.1–0.3 mg/kg) is a useful analgesic that preserves airway reflexes and blood pressure; it is widely available in Nigerian hospitals.
- **Splinting and regional blocks**: splinting a fracture is itself a strong analgesic; a fascia iliaca or femoral nerve block for a femoral fracture is safe and effective in trained hands.
- **Paracetamol** IV or oral is a useful background analgesic. Avoid non-steroidal anti-inflammatory drugs in the bleeding, hypovolaemic or kidney-injured patient.

**Tetanus**: tetanus remains common and often fatal in Nigeria. For every wound, establish immunisation history. Give a tetanus toxoid-containing vaccine if the patient is not fully immunised or the history is unknown. For a tetanus-prone wound (soil or manure contamination, puncture, devitalised tissue, burns, open fractures, delay beyond 6 hours) in a patient who is not fully immunised, also give human tetanus immunoglobulin, commonly 250 IU intramuscularly (500 IU if heavily contaminated or more than 24 hours old), at a different site from the vaccine. Thorough wound cleaning and debridement matter as much as the injections.

**Antibiotics**: give IV antibiotics promptly for open fractures, penetrating abdominal injury, and heavily contaminated or bite wounds, following the local protocol (for open fractures, regimens such as co-amoxiclav or a cephalosporin, ideally within 1 hour of injury). Antibiotics never replace surgical debridement.`
        },
        {
          title: `Documentation and handover`,
          content: `Contemporaneous notes protect the patient and the doctor. Record the time of arrival, the handover, the findings at each step of the primary survey with the time, each intervention and the response, the GCS components, drug doses and times (including tranexamic acid and antibiotics), fluids and blood given, results, the secondary survey findings, the outstanding investigations and the plan. If any part of the survey could not be completed, say so clearly so that it is done later.

Trauma also has medicolegal and forensic consequences, particularly with assault, gunshot wounds and road crashes. Describe wounds accurately (site, size, shape, edges), preserve clothing and bullets where possible, and inform the police according to local policy. Use structured handover (for example SBAR) when passing care to another team.`
        }
      ]
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `The priorities of the primary survey are the same in every patient, but anatomy, physiology and the patterns of injury differ. These differences are frequent sources of error.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Anatomy**: a large head and occiput (which flexes the neck when supine; a pad under the shoulders restores neutral), a relatively large tongue, a floppy epiglottis and a short trachea. Uncuffed or carefully inflated cuffed tubes are used. The flexible ribcage means that serious lung contusion can occur without rib fractures, and the abdominal organs are less protected.
- **Physiology**: children compensate for blood loss very well and then decompensate suddenly. Tachycardia and poor peripheral perfusion are the important early signs; hypotension is a late and ominous sign. Circulating volume is about 80 mL/kg.
- **Estimating weight**: use a length-based tape (such as the Broselow tape) or a formula. The older formula for children aged 1–10 years is (age in years + 4) × 2 kg; current APLS teaching uses (age × 2) + 8 kg for ages 1–5 years and (age × 3) + 7 kg for ages 6–12 years. Formulas tend to overestimate weight in undernourished children.
- **Fluids**: ATLS recommends an initial bolus of 20 mL/kg warmed isotonic crystalloid, followed by blood (10–20 mL/kg packed red cells) if the child does not respond. Intraosseous access should be used early if intravenous access is difficult.
- **Glucose and temperature**: young children become hypoglycaemic and hypothermic quickly.
- **Non-accidental injury**: be alert to injuries inconsistent with the history, delay in presentation, multiple injuries of different ages and certain patterns (scalds with clear immersion lines, bruises in non-mobile infants). Follow safeguarding procedures.

In Nigeria, burns, falls, road crashes (often as pedestrians) and domestic accidents dominate paediatric trauma.`
        },
        {
          title: `Older adults`,
          content: `Older patients are injured by lower-energy mechanisms (falls from standing height are the commonest), and they have less physiological reserve. Mortality is higher for a given injury severity.

- Normal vital signs can be misleading: beta-blockers and pacemakers prevent tachycardia, and a "normal" blood pressure may represent hypotension in a patient whose usual systolic is 170 mmHg.
- Anticoagulants and antiplatelets increase the risk of intracranial haemorrhage, even after minor head injury; have a low threshold for CT and know how to reverse common anticoagulants.
- Rib fractures, cervical spine injuries (including odontoid fractures) and hip fractures are common.
- Osteoporosis, arthritis and kyphosis complicate spinal immobilisation and imaging.
- Consider the cause of the fall: syncope, arrhythmia, stroke, hypoglycaemia, infection.
- Delirium, dementia and hearing or visual impairment make assessment harder; ask a relative about usual function.`
        },
        {
          title: `Pregnancy`,
          content: `There are two patients, but the best treatment for the fetus is effective resuscitation of the mother. Fetal distress may be the first sign of maternal hypovolaemia.

- **Physiology**: blood volume increases by up to about 50%, heart rate rises by 10–15 beats per minute and blood pressure falls in the second trimester, so signs of shock appear late; the mother may lose a large volume before becoming hypotensive while the placenta is already underperfused. Respiratory reserve is reduced and the risk of aspiration is increased.
- **Aortocaval compression**: from about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and cardiac output. Manually displace the uterus to the left, or tilt the patient 15–30 degrees to the left on a spinal board or with a wedge, while protecting the spine.
- Give high-flow oxygen and resuscitate early with fluid and blood. Avoid vasopressors before volume has been restored.
- Assess the uterus (fundal height, tenderness, contractions), look for vaginal bleeding or amniotic fluid, and monitor the fetal heart (ATLS advises cardiotocography for at least 6 hours after significant injury when the fetus is viable, longer if there are contractions, tenderness or bleeding). Placental abruption can follow even minor abdominal trauma.
- Give anti-D immunoglobulin to rhesus-negative women with abdominal trauma; a Kleihauer test helps estimate the dose.
- Necessary radiographs and CT should not be withheld because of pregnancy; shield where practical.
- In maternal cardiac arrest from about 20 weeks, a resuscitative hysterotomy (perimortem caesarean delivery) should be started within 4 minutes of arrest, with the aim of delivery by 5 minutes, primarily to improve maternal resuscitation.

Involve the obstetric team early, and remember domestic violence as a mechanism.`
        }
      ]
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `The principles of the primary survey were designed to need very little equipment, which is why they translate well to district and teaching hospitals in Nigeria. The PTC course explicitly teaches the ABCDE approach using only the resources reliably available in such hospitals. What differs is the need to anticipate shortages and to improvise safely.`,
      subsections: [
        {
          title: `Common constraints and practical responses`,
          content: `| Constraint | Practical response |
| --- | --- |
| No ambulance or prehospital care; late arrival | Assume hypothermia, dehydration and established shock; ask bystanders about the scene; look for prehospital harm (tight improvised tourniquets, traditional remedies) |
| Few staff at night | Allocate roles to every available person (nurse, porter, relative for holding fluids or pressure); call seniors early |
| No CT or CT unaffordable | Serial clinical examination, chest and pelvic X-rays, ultrasound; early referral to a centre with neurosurgery; written criteria for transfer |
| Blood shortage | Send group and crossmatch early; mobilise relatives as donors; use fresh whole blood; give tranexamic acid early; minimise crystalloid; operate early to stop bleeding |
| No monitoring equipment | Count the pulse and respiratory rate yourself, check capillary refill and urine output, record every 15 minutes |
| Payment required before treatment | Life-saving resuscitation must not wait for payment; national policy on emergency care supports this; involve the senior and hospital management if necessary |
| Oxygen shortage | Prioritise patients with hypoxia, chest and head injuries; know where cylinders and concentrators are kept |

The National Health Act 2014 states that no health care provider shall refuse a person emergency medical treatment for any reason. Nigeria's Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires hospitals to receive and treat gunshot victims without first demanding police clearance or a deposit, and also requires the hospital to notify the police promptly once treatment has begun (the Act sets a short deadline, commonly quoted as two hours). Know these laws, and check your hospital's procedure for police notification: they protect both the patient and the doctor.`
        },
        {
          title: `Building a trauma culture`,
          content: `The best results come from systems, not individuals. Practical improvements that a unit can make include a trauma checklist on the resuscitation room wall, a pre-packed trauma trolley checked each shift, a simple massive transfusion protocol with the blood bank, a trauma register to audit outcomes, regular simulation drills and team training (including PTC and ATLS courses), and morbidity and mortality reviews that focus on system failures rather than blame. The WHO Guidelines for Essential Trauma Care set out the minimum equipment and skills that should be available at each level of facility, and are a useful framework for planning.`
        }
      ]
    }
  ],

  keyPoints: [
    `The primary survey treats the greatest threat to life first; a lack of definitive diagnosis or history must never delay life-saving treatment`,
    `Use the sequence <C>ABCDE: control catastrophic external bleeding first, then airway with cervical spine protection, breathing, circulation, disability and exposure`,
    `Treat each problem as it is found, and go back to A whenever the patient deteriorates`,
    `Tension pneumothorax is a clinical diagnosis: decompress immediately (fourth or fifth intercostal space just anterior to the midaxillary line in adults) and follow with a chest drain`,
    `Blood pressure is a late sign of haemorrhage; tachycardia, narrowed pulse pressure, cool peripheries and a rising lactate or base deficit come first`,
    `Look for bleeding "on the floor and four more": chest, abdomen, pelvis and retroperitoneum, and long bones`,
    `Limit crystalloid, give blood products early in a balanced ratio, and give tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours within 3 hours of injury`,
    `Permissive hypotension (systolic about 80–90 mmHg) is used for torso haemorrhage without brain injury, but is contraindicated in traumatic brain and spinal cord injury`,
    `Transient and non-responders to initial fluid are still bleeding and need definitive haemorrhage control, not more fluid`,
    `Record the GCS as its components; prevent secondary brain injury by avoiding hypoxia, hypotension, hypoglycaemia and hypercarbia`,
    `Expose fully, log roll to examine the back, then keep the patient warm: hypothermia, acidosis and coagulopathy form a lethal triad`,
    `A negative FAST does not exclude abdominal injury; a positive FAST in an unstable patient means theatre`,
    `The secondary survey starts only after the primary survey and resuscitation, and must be completed later (and handed over) if the patient goes straight to theatre`,
    `Children, older adults and pregnant women compensate differently and show shock late; adjust your interpretation of vital signs`,
    `Perform a tertiary survey within 24 hours to find missed injuries, and document every step with times`
  ],

  examTips: [
    `Be able to list the life-threatening chest injuries of the primary survey with their signs and immediate treatment; tension pneumothorax treated before X-ray is a favourite question`,
    `Learn the ATLS classes of haemorrhage table, particularly that systolic pressure is usually maintained until class III (over 30% loss)`,
    `Know the three patterns of response to initial fluid resuscitation and the action for each`,
    `Know the GCS scoring in full, the components, how to score untestable components, and the severity bands of head injury`,
    `Know the contraindications to urethral catheterisation and nasogastric tube insertion in trauma`,
    `Know the four FAST windows, what FAST can and cannot detect, and how the result guides management in stable and unstable patients`,
    `Learn the AMPLE mnemonic and be able to explain why each item matters`,
    `Be able to state the NEXUS criteria and the structure of the Canadian C-spine rule`,
    `In OSCE stations, verbalise each step, say "I would treat this now before moving on", and reassess after every intervention`
  ],

  clinicalPearls: [
    `A patient who answers your question clearly has, for the moment, a patent airway, adequate breathing and cerebral perfusion: use those first seconds well`,
    `The respiratory rate is the vital sign most often omitted and one of the earliest to change; count it yourself`,
    `In a shocked head-injured adult, look for bleeding elsewhere: isolated head injury rarely causes hypotension except in infants`,
    `A short, wide peripheral cannula delivers fluid faster than a long central line; intraosseous access is quick and reliable in adults too`,
    `Send the crossmatch sample with the very first cannula, and identify blood donors among relatives early`,
    `Bind a suspected unstable pelvis over the greater trochanters, not the iliac crests, and do not spring it repeatedly`,
    `Count the wounds in gunshot injury: an odd number means a retained bullet or a missed wound`,
    `A falling GCS by 2 points or more, or a new dilated pupil, is an emergency for CT and neurosurgical discussion, not a reason to wait and see`,
    `Pregnant patients look stable while the fetus is already hypoperfused; tilt or displace the uterus to the left and resuscitate the mother aggressively`,
    `If the patient goes straight to theatre, write "secondary survey not completed" in the notes so that someone finishes it`
  ],

  commonMistakes: [
    `Moving on to the secondary survey, or sending the patient to CT, before the primary survey problems have been treated and the patient is stable`,
    `Waiting for a chest X-ray to confirm a tension pneumothorax in a shocked patient`,
    `Being reassured by a normal blood pressure in a tachycardic, cool young patient, an older patient on beta-blockers, or a pregnant woman`,
    `Giving several litres of crystalloid instead of blood and early haemorrhage control, worsening coagulopathy and hypothermia`,
    `Forgetting tranexamic acid, or giving it after the 3-hour window`,
    `Using permissive hypotension in a patient with a head injury`,
    `Attributing a reduced GCS to alcohol without excluding head injury and hypoglycaemia`,
    `Passing a urethral catheter despite blood at the meatus, or a nasogastric tube in a patient with a base of skull or midface fracture`,
    `Not exposing the patient fully or not log rolling, so that back, perineal and axillary wounds are missed`,
    `Leaving the patient exposed and cold after examination, and infusing unwarmed fluids`,
    `Failing to reassess, or failing to document the times of findings and interventions`
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `National Institute for Health and Care Excellence. Major trauma: assessment and initial management (NG39). London: NICE; 2016.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Critical Care. 2023;27:80.`,
    `Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.`,
    `Hoffman JR, Mower WR, Wolfson AB, et al. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma (NEXUS). New England Journal of Medicine. 2000;343(2):94–99.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `World Health Organization. Global status report on road safety 2023. Geneva: WHO; 2023.`,
    `Mock C, Lormand JD, Goosen J, Joshipura M, Peden M. Guidelines for Essential Trauma Care. Geneva: World Health Organization; 2004.`,
    `Primary Trauma Care Foundation. Primary Trauma Care Manual: a manual for trauma management in district and remote locations. Oxford: Primary Trauma Care Foundation.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Stiell IG, Clement CM, McKnight RD, et al. The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. New England Journal of Medicine. 2003;349(26):2510–2518.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in after a collision with a lorry. He is groaning but not answering questions. There is a pool of blood under his right thigh from a deep laceration that is pumping bright red blood, and he has gurgling respiration. Two staff are available. What should be done first?`,
      options: [
        `Insert two large-bore cannulas and give 1 litre of warmed crystalloid`,
        `Apply direct pressure or a tourniquet to the thigh wound while a second person suctions and opens the airway`,
        `Apply a cervical collar before any other intervention`,
        `Request a chest X-ray and pelvic X-ray`,
        `Calculate the GCS and examine the pupils`
      ],
      correctAnswer: 1,
      explanation: `Catastrophic external haemorrhage can kill within minutes, so the <C>ABCDE approach controls it first, and with two people the airway is managed simultaneously (horizontal resuscitation). Cannulation and fluid without stopping the bleeding simply replace blood that keeps pouring out. A collar must not take priority over airway and bleeding control; manual in-line stabilisation is enough initially. Imaging and the GCS belong later in the sequence and do nothing for the immediate threats.`
    },
    {
      id: 'q2',
      question: `A 35-year-old man was stabbed in the left chest. He is agitated, with respiratory rate 36/min, pulse 132/min, BP 78/50 mmHg, distended neck veins, absent breath sounds and hyperresonance on the left. The X-ray machine is being brought from the ward. What is the most appropriate next step?`,
      options: [
        `Wait for the chest X-ray to confirm the diagnosis`,
        `Perform pericardiocentesis`,
        `Give a 2-litre crystalloid bolus and reassess`,
        `Decompress the left chest immediately, then insert a chest drain`,
        `Intubate and ventilate before any chest procedure`
      ],
      correctAnswer: 3,
      explanation: `Unilateral absent breath sounds, hyperresonance, distended neck veins and shock are tension pneumothorax, a clinical diagnosis that must be decompressed immediately and followed by a chest drain. Waiting for an X-ray risks cardiac arrest. Tamponade also causes distended neck veins and shock, but not hyperresonance with absent breath sounds. Fluid will not relieve obstructive shock, and positive-pressure ventilation before decompression worsens the tension.`
    },
    {
      id: 'q3',
      question: `According to ATLS 10th edition, which site is recommended for needle decompression of a tension pneumothorax in an adult?`,
      options: [
        `Fourth or fifth intercostal space just anterior to the midaxillary line`,
        `Second intercostal space in the midclavicular line in all patients`,
        `Seventh intercostal space in the posterior axillary line`,
        `Subxiphoid, directed towards the left shoulder`,
        `Second intercostal space in the anterior axillary line`
      ],
      correctAnswer: 0,
      explanation: `ATLS 10th edition moved the adult site to the fourth or fifth intercostal space just anterior to the midaxillary line because the chest wall is thinner there and a standard cannula is more likely to reach the pleura. The second intercostal space in the midclavicular line remains the site in children but often fails in adults with thick chest walls. The seventh space posteriorly risks the diaphragm and abdominal organs, and the subxiphoid approach is for pericardiocentesis.`
    },
    {
      id: 'q4',
      question: `A 24-year-old man who fell from a mango tree has a closed femoral shaft fracture. Pulse is 112/min, BP 118/96 mmHg, respiratory rate 22/min, capillary refill 3 seconds, and he is mildly anxious but fully orientated. Urine output is not yet known. Which estimate of his blood loss best fits these signs?`,
      options: [
        `Under 15% of blood volume (class I)`,
        `Over 40% of blood volume (class IV)`,
        `15–30% of blood volume (class II)`,
        `None, the signs are due to pain alone`,
        `31–40% of blood volume (class III)`
      ],
      correctAnswer: 2,
      explanation: `Moderate tachycardia, a narrowed pulse pressure (118/96), a slightly raised respiratory rate and mild anxiety with a preserved systolic pressure and normal mentation fit class II haemorrhage (15–30%), consistent with a femoral fracture. Class I produces almost no change in vital signs. Class III adds a reduced conscious level and urine output, often with a falling systolic pressure, and class IV marked hypotension. Attributing tachycardia in an injured patient to pain is a dangerous error until haemorrhage has been excluded.`
    },
    {
      id: 'q5',
      question: `A 30-year-old woman injured in a bus crash has pulse 128/min and BP 84/60 mmHg. After 1 litre of warmed Hartmann's her pulse falls to 100/min and BP rises to 112/70 mmHg, but 15 minutes later the pulse is 126/min and BP 88/58 mmHg. What does this pattern indicate and what should follow?`,
      options: [
        `Rapid responder; continue maintenance fluids and observe`,
        `Neurogenic shock; start a vasopressor`,
        `Non-responder; the cause is unlikely to be haemorrhage`,
        `Rapid responder; arrange elective CT in the morning`,
        `Transient responder with ongoing bleeding; give blood and arrange urgent haemorrhage control`
      ],
      correctAnswer: 4,
      explanation: `Improvement followed by deterioration is a transient response, which indicates ongoing moderate bleeding of roughly 20–40% of blood volume. She needs blood products and urgent surgical assessment for haemorrhage control, not more crystalloid. A rapid responder remains stable after the bolus. Neurogenic shock causes hypotension with bradycardia and warm peripheries and is diagnosed only after haemorrhage is excluded. She did respond, briefly, so she is not a non-responder.`
    },
    {
      id: 'q6',
      question: `A 26-year-old man arrives 90 minutes after a gunshot wound to the abdomen. He is hypotensive and tachycardic and theatre is being prepared. What is the correct tranexamic acid regimen?`,
      options: [
        `Tranexamic acid is not indicated because more than 1 hour has passed`,
        `2 g orally now, repeated every 8 hours`,
        `1 g IV over 10 minutes, then 1 g by infusion over 8 hours`,
        `1 g IV bolus only after the operation, if bleeding continues`,
        `500 mg IV over 1 minute, repeated every 6 hours for 3 days`
      ],
      correctAnswer: 2,
      explanation: `CRASH-2 showed that tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours reduces death from bleeding when started within 3 hours of injury, with greatest benefit within the first hour. At 90 minutes he is still within the window, so it should be given now, not delayed until after surgery. Oral dosing and other regimens are not the evidence-based trauma regimen, and treatment after 3 hours appeared harmful.`
    },
    {
      id: 'q7',
      question: `A 40-year-old man with a GCS of 7 after a motorcycle crash has a BP of 86/50 mmHg from a fractured femur and a splenic injury. Which blood pressure strategy is most appropriate during resuscitation?`,
      options: [
        `Aim for a systolic pressure of at least 100–110 mmHg because of the brain injury`,
        `Permissive hypotension with a target systolic of 70 mmHg until the spleen is controlled`,
        `No blood pressure target; give crystalloid until the pulse is normal`,
        `Aim for a systolic pressure of about 80 mmHg using vasopressors alone`,
        `Withhold fluids until CT of the head is done`
      ],
      correctAnswer: 0,
      explanation: `Hypotension greatly worsens outcome after traumatic brain injury, so permissive hypotension is contraindicated and a systolic pressure of at least 100–110 mmHg is targeted, ideally with blood products and urgent haemorrhage control. A target of about 80–90 mmHg is used only for torso haemorrhage without brain injury, and 70 mmHg is below any accepted target. Unlimited crystalloid worsens coagulopathy, vasopressors do not replace lost volume, and withholding fluid for CT is dangerous in a shocked patient.`
    },
    {
      id: 'q8',
      question: `A 22-year-old man with a GCS of 13 after a car crash has hypotension and tachycardia. His abdomen is soft, FAST is negative and the chest X-ray is clear. The pelvic X-ray shows a widened symphysis pubis. What is the most appropriate immediate step?`,
      options: [
        `Spring the pelvis repeatedly to confirm instability`,
        `Pass a urethral catheter to monitor urine output`,
        `Attribute the shock to the head injury and request CT of the head`,
        `Proceed to immediate laparotomy`,
        `Apply a pelvic binder centred over the greater trochanters and give blood`
      ],
      correctAnswer: 4,
      explanation: `An open-book pelvic injury is a likely source of retroperitoneal bleeding in a shocked patient with a negative FAST, so a binder over the greater trochanters reduces pelvic volume and bleeding while blood is given and definitive control (angioembolisation, external fixation or packing) is arranged. Repeated springing dislodges clot. Catheterisation risks a urethral injury in pelvic fracture. Head injury rarely causes adult hypotension, and laparotomy is not indicated with a negative FAST and pelvic bleeding.`
    },
    {
      id: 'q9',
      question: `A 33-year-old man was hit by a car. His eyes open only to pressure on the fingernail, he makes incomprehensible sounds and he withdraws his arm from pain. What is his GCS?`,
      options: [
        `E2 V3 M5 = 10`,
        `E2 V2 M4 = 8`,
        `E1 V2 M4 = 7`,
        `E2 V2 M5 = 9`,
        `E3 V2 M3 = 8`
      ],
      correctAnswer: 1,
      explanation: `Eye opening to pressure scores 2, incomprehensible sounds score 2, and normal flexion or withdrawal scores 4, giving E2 V2 M4 = 8. A score of 8 indicates severe head injury and a high risk of losing the airway. V3 is for inappropriate words, M5 is localising to the stimulus, M3 is abnormal (decorticate) flexion, and E1 would mean no eye opening at all, so the other options misscore one or more components.`
    },
    {
      id: 'q10',
      question: `A 50-year-old man was found unconscious beside a palm wine bar after a fall. He smells strongly of alcohol, his GCS is 9 and the left pupil is larger than the right. What is the most appropriate interpretation and action?`,
      options: [
        `Alcohol intoxication explains the findings; observe until sober`,
        `The pupil asymmetry is physiological; repeat GCS in 4 hours`,
        `Give naloxone and discharge if he wakes`,
        `Check glucose, protect the airway and arrange urgent CT of the head with neurosurgical discussion`,
        `Give a sedative to allow a full neurological examination`
      ],
      correctAnswer: 3,
      explanation: `A reduced GCS must never be attributed to alcohol until head injury and hypoglycaemia have been excluded. Unequal pupils with a GCS of 9 suggest an expanding intracranial haematoma, which needs urgent CT and neurosurgical input while the airway, oxygenation and blood pressure are protected. Waiting for him to sober up, assuming physiological anisocoria or giving sedatives risks missing a treatable lesion. Naloxone does not address the pupil sign or the head injury.`
    },
    {
      id: 'q11',
      question: `A 45-year-old man with a pelvic fracture after a tricycle crash is stable after resuscitation. There is blood at the urethral meatus and scrotal bruising. Urine output needs to be monitored. What should be done?`,
      options: [
        `Pass a Foley catheter with extra lubrication`,
        `Pass a smaller catheter, size 10 French`,
        `Avoid monitoring urine output until the next day`,
        `Insert a three-way irrigation catheter`,
        `Perform a retrograde urethrogram or ask a urologist to place a suprapubic catheter`
      ],
      correctAnswer: 4,
      explanation: `Blood at the meatus and perineal or scrotal bruising with a pelvic fracture suggest a urethral injury. A blind urethral catheter can convert a partial tear into a complete one or create a false passage, so the urethra should be imaged with a retrograde urethrogram first, or a suprapubic catheter placed. A smaller, lubricated or three-way catheter carries the same risk. Urine output is important for monitoring resuscitation and should not simply be abandoned.`
    },
    {
      id: 'q12',
      question: `A 19-year-old man has a GCS of 14, periorbital bruising around both eyes and clear fluid from the nose after an assault. A gastric tube is required. What is the safest approach?`,
      options: [
        `Nasogastric tube, because it is more comfortable`,
        `Orogastric tube`,
        `Nasogastric tube passed under sedation`,
        `Avoid gastric decompression in all head injuries`,
        `Nasogastric tube with the neck flexed`
      ],
      correctAnswer: 1,
      explanation: `Racoon eyes and CSF rhinorrhoea suggest a fracture of the anterior cranial fossa. A nasal tube can pass through a fractured cribriform plate into the cranial cavity, so the gastric tube should be passed orally. Sedation or neck flexion does not remove the risk, and neck flexion is also unsafe when cervical injury has not been excluded. Gastric decompression is still useful in head injury to reduce aspiration risk.`
    },
    {
      id: 'q13',
      question: `A 27-year-old man with a stab wound to the left upper abdomen has BP 72/40 mmHg despite 1 litre of crystalloid and two units of blood. FAST shows free fluid in the splenorenal space. CT is available in the next building. What is the next step?`,
      options: [
        `CT of the abdomen with contrast to grade the splenic injury`,
        `Diagnostic peritoneal lavage to confirm the FAST finding`,
        `Two more litres of crystalloid and repeat FAST in 1 hour`,
        `Immediate laparotomy`,
        `Admit to the ward for serial examinations`
      ],
      correctAnswer: 3,
      explanation: `A haemodynamically unstable patient with a positive FAST needs immediate surgical haemorrhage control. Sending an unstable patient to CT delays treatment and exposes him to arrest away from the resuscitation room. DPL adds nothing once FAST is positive. More crystalloid worsens dilutional coagulopathy without stopping the bleeding, and ward observation is suitable only for stable patients selected by a senior surgeon.`
    },
    {
      id: 'q14',
      question: `A 31-year-old woman is hypotensive after a car crash. The FAST examination is negative. Which statement about her abdominal assessment is correct?`,
      options: [
        `A negative FAST does not exclude intra-abdominal injury; repeat it and look for other sources of bleeding`,
        `A negative FAST excludes hollow viscus injury`,
        `A negative FAST excludes retroperitoneal haemorrhage`,
        `A negative FAST means the patient can be discharged after observation`,
        `A negative FAST means laparotomy must be performed immediately`
      ],
      correctAnswer: 0,
      explanation: `FAST detects free fluid, not organ injury, and is operator-dependent. It may miss small volumes of blood, hollow viscus, pancreatic, diaphragmatic and retroperitoneal injuries. In an unstable patient a negative FAST should be repeated, and the chest, pelvis, long bones and external losses examined as alternative sources. It certainly does not justify discharge, and a negative scan alone is not an indication for laparotomy.`
    },
    {
      id: 'q15',
      question: `You are completing the AMPLE history of a 68-year-old man who fell down stairs and hit his head. His GCS is 15. Which piece of information most changes the immediate management?`,
      options: [
        `He last ate four hours ago`,
        `He has an allergy to penicillin`,
        `He takes warfarin for atrial fibrillation`,
        `He fell because he missed a step in poor light`,
        `He had an appendicectomy 30 years ago`
      ],
      correctAnswer: 2,
      explanation: `Anticoagulation greatly increases the risk of intracranial haemorrhage even when the GCS is 15, so it lowers the threshold for urgent CT of the head, prompts measurement of the INR and may require reversal. The last meal matters for anaesthesia and the penicillin allergy for antibiotic choice, but neither changes the immediate approach to a possible bleed. The mechanism is low energy, and a remote appendicectomy is irrelevant here.`
    },
    {
      id: 'q16',
      question: `A 25-year-old restrained driver was in a frontal crash at high speed, and the front passenger died at the scene. He is alert, with a pulse of 96/min and a BP of 128/80 mmHg. The chest X-ray shows a widened mediastinum. What is the most appropriate approach?`,
      options: [
        `Suspect traumatic aortic injury and arrange CT angiography with senior involvement`,
        `Discharge after observation because vital signs are normal`,
        `Perform needle decompression of the left chest`,
        `Insert bilateral chest drains`,
        `Perform pericardiocentesis`
      ],
      correctAnswer: 0,
      explanation: `High-speed deceleration, a dead occupant in the same vehicle and a widened mediastinum strongly suggest traumatic aortic disruption, which may present with normal vital signs because the haematoma is contained. CT angiography confirms the diagnosis, and blood pressure and heart rate control may be needed while surgery or stenting is arranged. Normal vital signs do not exclude it. There is no evidence of pneumothorax, haemothorax or tamponade to justify drains or pericardiocentesis.`
    },
    {
      id: 'q17',
      question: `An alert 34-year-old woman (GCS 15) was in a low-speed rear-end crash. She has been walking around the emergency unit, has no midline neck tenderness, no neurological symptoms and is not intoxicated. She can actively rotate her neck 45 degrees to each side. What is the correct decision about imaging?`,
      options: [
        `CT of the cervical spine because all road crashes need imaging`,
        `Lateral cervical spine X-ray before removing the collar`,
        `MRI of the cervical spine`,
        `No imaging is needed; the cervical spine can be cleared clinically`,
        `Keep the collar on for 6 weeks without imaging`
      ],
      correctAnswer: 3,
      explanation: `She has no high-risk factors under the Canadian C-spine rule (not 65 or over, no dangerous mechanism, no paraesthesia), has low-risk factors (simple rear-end crash, ambulatory) and can rotate 45 degrees each way, so she can be cleared without imaging. She also meets all five NEXUS criteria. Routine imaging of every crash victim exposes patients to unnecessary radiation and cost, and prolonged collar use without a diagnosis is unjustified.`
    },
    {
      id: 'q18',
      question: `A 29-year-old woman, 32 weeks pregnant, was involved in a tricycle crash. She is lying supine on a spinal board with pulse 118/min and BP 92/58 mmHg. What is the most important immediate measure, alongside oxygen and intravenous access?`,
      options: [
        `Start a vasopressor infusion to raise the blood pressure`,
        `Arrange immediate caesarean section`,
        `Displace the uterus manually to the left or tilt the board to the left`,
        `Withhold X-rays to protect the fetus`,
        `Give anti-D immunoglobulin before any other treatment`
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava when the woman is supine, reducing venous return and cardiac output. Left uterine displacement or a 15–30 degree left tilt while protecting the spine is an immediate, simple measure, combined with volume resuscitation. Vasopressors before volume replacement reduce uterine perfusion. Caesarean section is not the first step in a living mother. Necessary imaging should not be withheld, and anti-D is important but not immediate.`
    },
    {
      id: 'q19',
      question: `A 4-year-old boy was knocked down by a motorcycle. He is pale, with pulse 170/min, capillary refill 4 seconds and BP 94/60 mmHg. Two attempts at peripheral cannulation have failed. What is the best next step?`,
      options: [
        `Wait for the anaesthetist to place a central line`,
        `Give oral rehydration solution`,
        `Accept the normal blood pressure as evidence of stability and observe`,
        `Perform a venous cut-down at the ankle as the first alternative`,
        `Insert an intraosseous needle and give 20 mL/kg warmed isotonic crystalloid`
      ],
      correctAnswer: 4,
      explanation: `Children maintain blood pressure until late, so marked tachycardia and prolonged capillary refill indicate significant shock despite a normal systolic pressure. When peripheral access fails, intraosseous access is fast and reliable, and ATLS recommends a 20 mL/kg bolus of warmed crystalloid followed by blood if he does not respond. Waiting for a central line delays treatment, cut-down is slower and needs more skill, and oral fluids are inappropriate in a shocked injured child.`
    },
    {
      id: 'q20',
      question: `A 72-year-old woman who takes bisoprolol fell in her kitchen and has fractured several ribs. Pulse is 78/min and BP 118/70 mmHg; her usual blood pressure is 170/95 mmHg. Lactate is 4.5 mmol/L. How should these findings be interpreted?`,
      options: [
        `She is stable; the normal heart rate excludes shock`,
        `She is likely to be in shock, masked by the beta-blocker and her usual hypertension`,
        `The lactate is raised only because of pain`,
        `The findings indicate neurogenic shock from cervical injury`,
        `The rib fractures are minor and she can be discharged with analgesia`
      ],
      correctAnswer: 1,
      explanation: `In older adults, beta-blockers blunt tachycardia, and a "normal" pressure may be relative hypotension in someone whose usual systolic is 170 mmHg. A raised lactate indicates tissue hypoperfusion, so she should be treated as bleeding until proved otherwise. Pain does not typically produce a lactate of 4.5 mmol/L. Neurogenic shock requires a cord injury and is a diagnosis of exclusion. Multiple rib fractures carry significant mortality in the elderly and need admission.`
    },
    {
      id: 'q21',
      question: `A 23-year-old man with a GCS of 15 has an obvious deformity of the left forearm after a fall. The primary survey is complete and normal. A nurse asks you to send him to X-ray now. What should happen first?`,
      options: [
        `Send him to X-ray immediately; the secondary survey can wait`,
        `Discharge him with a sling and fracture clinic follow-up`,
        `Reduce the fracture without imaging`,
        `Complete the secondary survey with an AMPLE history, splint the arm and give analgesia`,
        `Request CT of the whole body`
      ],
      correctAnswer: 3,
      explanation: `Once the primary survey is complete and the patient is stable, the secondary survey must be done to find all injuries; an obvious deformity can distract from less visible but more serious ones. Splinting and analgesia are part of care and should precede transfer to radiology. Sending him straight to X-ray risks missed injuries. Reduction without imaging or neurovascular assessment is unsafe, and whole-body CT is not indicated for a low-energy fall with an isolated injury.`
    },
    {
      id: 'q22',
      question: `A 37-year-old man with multiple injuries is going straight to theatre for a laparotomy after the primary survey. The theatre team calls for him now. Which is the most important action regarding the secondary survey?`,
      options: [
        `Delay surgery until the secondary survey is complete`,
        `Skip the secondary survey because the operation will reveal all injuries`,
        `Ask the anaesthetist to perform the secondary survey during induction`,
        `Document that the secondary survey was not performed, without handover`,
        `Document clearly that it is incomplete and hand over that it must be done after surgery, followed by a tertiary survey`
      ],
      correctAnswer: 4,
      explanation: `Haemorrhage control takes priority, so the secondary survey may have to wait until after the operation. Because missed injuries are common in such patients, the gap must be documented and explicitly handed over, and a tertiary survey performed within 24 hours. Delaying surgery for the secondary survey risks death from bleeding. The laparotomy will not reveal limb, spine or head injuries, and simply writing it down without handover leaves no one responsible.`
    },
    {
      id: 'q23',
      question: `A 41-year-old man has a GCS of 15 and severe lower limb fractures after a crash. During the secondary survey his GCS falls to 12, and his right pupil becomes larger and sluggish. Oxygen saturation is 97% and BP 136/82 mmHg. What is the most appropriate response?`,
      options: [
        `Continue the secondary survey and reassess the GCS in 1 hour`,
        `Return to the primary survey, protect the airway, oxygenation and blood pressure, call senior help and arrange urgent CT and neurosurgical review`,
        `Give a sedative because he is restless`,
        `Splint the fractures first, then reconsider`,
        `Attribute the change to fat embolism and give steroids`
      ],
      correctAnswer: 1,
      explanation: `A fall in GCS of 2 or more points with a new unilateral pupillary abnormality suggests an expanding intracranial haematoma, such as an extradural, and is an emergency. The rule is to stop the secondary survey, return to the primary survey, protect the airway and oxygenation, and arrange urgent CT and neurosurgical input. Waiting an hour or sedating him delays recognition. Fat embolism can cause confusion but not a lateralising pupil, and steroids are not a treatment.`
    },
    {
      id: 'q24',
      question: `A 26-year-old man has an open fracture of the tibia with a contaminated wound after a motorcycle crash. He is otherwise stable after the primary and secondary surveys. Which set of immediate actions is correct?`,
      options: [
        `Close the wound primarily in the emergency unit to reduce infection`,
        `Irrigate and probe the wound deeply at the bedside to explore the fracture`,
        `Photograph the wound, remove gross contamination, apply a saline dressing, splint, and give intravenous antibiotics and tetanus prophylaxis`,
        `Delay antibiotics until the wound has been debrided in theatre`,
        `Apply a tourniquet to prevent infection spreading`
      ],
      correctAnswer: 2,
      explanation: `Early intravenous antibiotics, ideally within 1 hour, reduce deep infection in open fractures. The wound should be photographed (to avoid repeated exposure), grossly cleaned and covered with a saline dressing, the limb splinted and neurovascular status checked, tetanus addressed and the patient referred for urgent debridement. Primary closure in the emergency unit and deep probing increase contamination and infection. Delaying antibiotics until theatre is wrong, and a tourniquet has no role in infection control.`
    },
    {
      id: 'q25',
      question: `A 30-year-old woman with a femoral fracture and splenic injury is in theatre after receiving 4 litres of crystalloid in the referring hospital. Her temperature is 34.6 °C, pH is 7.12 and the wound is oozing from every surface. Which statement best explains her condition and the priority?`,
      options: [
        `She has the lethal triad of hypothermia, acidosis and coagulopathy; abbreviate surgery, warm her and give balanced blood products`,
        `She has an allergic reaction to the anaesthetic agent`,
        `She has isolated thrombocytopenia that will correct with one unit of platelets`,
        `Her oozing is due to the tranexamic acid she received`,
        `She needs a long definitive operation to repair every injury now`
      ],
      correctAnswer: 0,
      explanation: `Hypothermia, acidosis and coagulopathy reinforce one another, worsened by large crystalloid volumes that dilute clotting factors and cool the patient. The priority is damage control: a short operation to stop bleeding and control contamination, active warming and balanced blood products, with definitive repair after physiology has been corrected. A long definitive operation would deepen the triad. Tranexamic acid reduces rather than causes bleeding, and the picture is not simply allergy or isolated thrombocytopenia.`
    }
  ]
};

export default article;
