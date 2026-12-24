import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Chest Trauma and Pericardial Lesions: Assessment and Management',

  overview: `It is late evening in the emergency room. A 24-year-old man is carried in by friends after being stabbed in the left chest during a fight. He is pale, restless and sweating, his pulse is 136 per minute and his blood pressure is 78/50 mmHg. There is a 2 cm wound just to the left of the sternum at the level of the fourth intercostal space. His neck veins are full, the breath sounds are present on both sides, and the heart sounds are hard to hear above the noise of the room. The doctors who receive him have perhaps ten minutes in which to recognise cardiac tamponade, decide that a needle is not the answer, and get him to an operating table with a sternotomy saw or a thoracotomy set. A few beds away a 60-year-old woman who fell from a ladder has four fractured ribs and is talking comfortably; within three days she may be in respiratory failure from pneumonia. Chest trauma spans both ends of this spectrum, and the skill lies in knowing which patient is which.

Thoracic injury is directly responsible for roughly a quarter of trauma deaths and contributes to many more. Yet the great majority of chest injuries, blunt or penetrating, are managed with nothing more than good resuscitation, effective analgesia and a correctly placed chest drain. The classic teaching, repeated in the Advanced Trauma Life Support (ATLS) programme, is that fewer than one in ten blunt chest injuries and only a minority of penetrating chest injuries need an operation. The deaths that are preventable are those from hypoxia, haemorrhage and obstructive shock (tension pneumothorax and tamponade) that were not recognised in the primary survey, and those from injuries such as aortic transection, oesophageal perforation and diaphragmatic rupture that were not looked for in the secondary survey.

The second half of this title, pericardial lesions, deserves particular attention. Traumatic haemopericardium is the commonest pericardial emergency a surgeon meets, but the general surgeon in West Africa is also called to drain large tuberculous, purulent and malignant pericardial effusions, to make pericardial windows, and occasionally to strip a constricting pericardium. These conditions share the same physiology, the same bedside signs and the same procedures, so they are taught together here.

This lecture takes you from the anatomy and physiology of the chest through the primary survey threats, the procedures you must be able to perform (needle and finger decompression, chest drain, pericardiocentesis, subxiphoid pericardial window and resuscitative thoracotomy), the hidden injuries of the secondary survey, the management of rib fractures and flail chest, and finally non-traumatic pericardial disease, special groups and practice where resources are limited.`,

  learningObjectives: [
    "Describe the applied anatomy and physiology of the thorax and pericardium that explain the presentation of chest injuries and tamponade",
    "Recognise and treat immediately the life-threatening chest injuries of the primary survey: airway obstruction, tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with contusion and cardiac tamponade",
    "Insert, manage and remove an intercostal chest drain safely, and explain the indications for thoracotomy based on drain output and physiology",
    "Diagnose and manage traumatic haemopericardium, including the place of FAST, pericardiocentesis, subxiphoid pericardial window, sternotomy and resuscitative thoracotomy",
    "Identify the potentially life-threatening injuries of the secondary survey (aortic, tracheobronchial, oesophageal, diaphragmatic, blunt cardiac and pulmonary contusion) and select appropriate investigations",
    "Plan analgesia and respiratory care for rib fractures and flail chest, with particular attention to the elderly",
    "Outline the surgical management of non-traumatic pericardial effusion, purulent and tuberculous pericarditis and constrictive pericarditis as seen in Nigerian practice",
    "Adapt the management of chest trauma to children, pregnant women, the elderly and resource-limited settings"
  ],

  sections: [
    {
      title: 'Definitions, Epidemiology and Mechanisms',
      content: `Chest (thoracic) trauma is any injury to the chest wall, pleura, lungs, airways, heart, great vessels, oesophagus, thoracic duct or diaphragm. It is classified first by mechanism, because mechanism predicts the pattern of injury.

| Mechanism | Typical causes | Typical injuries |
|---|---|---|
| Blunt: direct impact | Steering wheel, assault, fall onto an object | Rib and sternal fractures, pulmonary contusion, blunt cardiac injury |
| Blunt: deceleration | High-speed road crash, fall from height | Aortic isthmus tear, tracheobronchial disruption, cardiac rupture |
| Blunt: compression or crush | Collapsed building, crowd crush, run over | Flail chest, traumatic asphyxia, diaphragmatic rupture |
| Penetrating: low energy | Knife, machete, broken bottle, arrow | Injury limited to the track: haemothorax, pneumothorax, cardiac wound |
| Penetrating: high energy | Rifle and high-velocity gunshot, blast fragments | Cavitation, extensive lung laceration, multiple cavity injury |
| Iatrogenic | Central line insertion, CPR, endoscopy, chest drain | Pneumothorax, oesophageal perforation, rib fractures |

**Global picture.** Thoracic injury is present in a large proportion of patients with multiple trauma and is the primary cause of death in about a quarter of trauma deaths. Deaths cluster in three periods: at the scene (aortic transection, cardiac rupture, major airway disruption), within the first hours (tension pneumothorax, tamponade, haemorrhage, airway compromise), and days later (pneumonia, ARDS, sepsis from missed oesophageal injury, multiple organ failure). Good trauma care has its greatest effect on the second and third groups.

**Nigerian and West African picture.** Published series from Nigerian teaching hospitals consistently describe a young, predominantly male population, with road traffic crashes (motorcycle crashes in particular) the leading cause of blunt chest injury, and assault with knives, machetes and firearms the leading cause of penetrating injury. Falls from trees and buildings are an important rural mechanism. A recurring theme of these series is that most patients are managed successfully with tube thoracostomy alone, and that delayed presentation, long prehospital transfer without a formal ambulance system, scarce blood and limited intensive care are major contributors to mortality. Precise local incidence figures vary widely between centres, and you should quote the general pattern rather than a single number.

**Why the young male predominance matters.** These are patients with good physiological reserve who can compensate for large blood losses and then decompensate suddenly. A normal blood pressure on arrival does not exclude a large haemothorax or a slowly accumulating tamponade.`,
      subsections: [
        {
          title: 'Markers of high-energy chest trauma',
          content: `Some findings tell you that a great deal of energy has been transferred to the chest, and should raise your suspicion of hidden mediastinal and great vessel injury even when the patient looks well:

- Fracture of the first or second rib, or of the scapula
- Sternal fracture, especially with a displaced fragment
- Multiple rib fractures or a flail segment
- Ejection from a vehicle, death of another occupant in the same vehicle, a fall from more than about three metres
- Seat-belt sign across the chest or neck
- Steering wheel deformity or intrusion into the passenger compartment

Historically, first rib fracture was taught as a strong marker of aortic injury. Modern CT series show the association is weaker than once thought, but a first rib fracture still marks a high-energy mechanism and justifies a low threshold for CT angiography.`
        },
        {
          title: 'The cardiac box and the transition zone',
          content: `For penetrating trauma, the surface location of the wound guides suspicion.

- **The cardiac box** is bounded above by the clavicles, laterally by the midclavicular lines (some definitions use the nipples) and below by the costal margins. A wound in this box must be assumed to have injured the heart until proved otherwise.
- **The thoracoabdominal (transition) zone** lies between the nipple line (fourth intercostal space) anteriorly, the tip of the scapula (seventh intercostal space) posteriorly, and the costal margins below. Because the diaphragm rises to the nipple line in full expiration, a wound here may enter the chest, the abdomen or both, and may injure the diaphragm.

Gunshot wounds do not respect these zones: the bullet track is unpredictable, and any gunshot wound of the trunk can cross the mediastinum.`
        },
        {
          title: 'Classification of chest injuries',
          content: `The ATLS programme organises thoracic injuries by the urgency with which they kill. This is the most useful classification for the clinician, and the one examiners expect.

| Group | Injuries | When found |
|---|---|---|
| Immediately life-threatening | Airway obstruction, tracheobronchial tree injury with airway compromise, tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with pulmonary contusion, cardiac tamponade, traumatic circulatory arrest | Primary survey: treat as found |
| Potentially life-threatening | Simple pneumothorax, haemothorax, pulmonary contusion, blunt cardiac injury, traumatic aortic disruption, traumatic diaphragmatic injury, blunt oesophageal rupture, tracheobronchial injury without immediate compromise | Secondary survey and adjuncts |
| Other important injuries | Rib, sternal, clavicular and scapular fractures, subcutaneous emphysema, traumatic asphyxia, thoracic duct injury (chylothorax) | Secondary survey |

**Simple, useful working classification for the ward.** Some surgeons find it helpful to group injuries by the anatomical compartment: chest wall (fractures, flail, open wound), pleural space (pneumothorax, haemothorax, chylothorax, empyema), lung parenchyma (contusion, laceration, haematoma, pneumatocele), airway (trachea, bronchi), mediastinum (heart, pericardium, great vessels, oesophagus, thoracic duct) and diaphragm. This helps when writing a complete secondary survey or a discharge summary.

**Organ injury scales.** The American Association for the Surgery of Trauma (AAST) publishes organ injury scales for the chest wall, lung, heart, thoracic vessels and diaphragm. These are mainly research and audit tools; in an examination it is enough to know they exist and that higher grades carry higher mortality. The Abbreviated Injury Scale and Injury Severity Score are used for overall severity.`
        }
      ]
    },
    {
      title: 'Applied Anatomy and Physiology',
      content: `Understanding a handful of anatomical and physiological facts allows you to predict nearly every sign in chest trauma.

**The chest wall.** The intercostal neurovascular bundle (vein, artery, nerve, from above downwards) runs in the costal groove on the lower border of each rib, between the internal and innermost intercostal muscles. Instruments passed through an intercostal space must therefore pass over the upper border of the rib below. The internal thoracic (internal mammary) arteries run vertically about 1–2 cm lateral to the sternal edge; injury to them can produce a massive haemothorax from an apparently minor parasternal stab. Intercostal arteries arise from the aorta and bleed at systemic pressure, which is why chest wall bleeding can require thoracotomy.

**The pleura and lungs.** Each hemithorax can hold 3 litres or more of blood, enough to exsanguinate an adult without any external sign. The pulmonary circulation is a low-pressure system, so most lung parenchymal bleeding stops once the lung is re-expanded against the chest wall; ongoing heavy bleeding usually comes from systemic vessels (intercostal, internal thoracic, bronchial, great vessels) or the heart.

**The mediastinum.** In adults the mediastinum is relatively fixed; in children it is mobile, so a tension pneumothorax shifts it early and severely. The thoracic aorta is fixed at the aortic root, at the isthmus by the ligamentum arteriosum just beyond the origin of the left subclavian artery, and at the diaphragmatic hiatus. Sudden deceleration creates shear at these points, which is why the isthmus is the commonest site of blunt aortic injury in patients who reach hospital.

**The diaphragm.** The dome rises to the fourth or fifth intercostal space anteriorly in expiration. A chest drain inserted too low may enter the abdomen, the liver or the spleen. The liver buffers the right hemidiaphragm, so blunt rupture is diagnosed more often on the left.`,
      subsections: [
        {
          title: 'The pericardium',
          content: `The pericardium has a tough outer fibrous layer and an inner serous sac whose parietal and visceral (epicardial) layers enclose the pericardial cavity, which normally contains 15–50 mL of serous fluid. The fibrous pericardium is fused to the central tendon of the diaphragm below and blends with the adventitia of the great vessels above. It is inelastic in the short term.

The phrenic nerves run vertically on the lateral surfaces of the fibrous pericardium, anterior to the lung hila. Any incision in the pericardium, at thoracotomy or for a window, must be made anterior and parallel to the phrenic nerve to avoid paralysing the hemidiaphragm.

The **pericardial pressure–volume curve** is the key to tamponade. Because the fibrous pericardium cannot stretch quickly, the curve is flat for small volumes and then rises almost vertically. In acute trauma as little as 100–200 mL of blood can cause life-threatening tamponade, and removal of a small volume (even 15–20 mL) can produce a dramatic improvement. In chronic effusions (tuberculosis, malignancy, uraemia, hypothyroidism) the pericardium stretches slowly, and a litre or more may accumulate before tamponade develops.`
        },
        {
          title: 'Physiology of tamponade',
          content: `Tamponade is a form of obstructive shock. Rising intrapericardial pressure is transmitted to the heart chambers and first compresses the thin-walled, low-pressure right atrium and right ventricle. Diastolic filling falls, stroke volume falls and cardiac output falls. Compensation occurs through tachycardia and intense vasoconstriction; once these are exhausted, the patient arrests, often with pulseless electrical activity.

**Pulsus paradoxus** is an exaggeration of the normal inspiratory fall in systolic pressure to more than 10 mmHg. In inspiration venous return to the right heart rises; because the total cardiac volume is fixed by the tense pericardium, the interventricular septum bulges to the left (ventricular interdependence), left ventricular filling falls and systolic pressure drops.

**Kussmaul sign** (a paradoxical rise in jugular venous pressure on inspiration) is more typical of constrictive pericarditis than of acute tamponade.

The clinical consequence: anything that lowers venous return (positive-pressure ventilation, induction agents, hypovolaemia) can precipitate arrest in a patient with tamponade. Never anaesthetise such a patient until the surgeon is scrubbed and ready to open the chest.`
        },
        {
          title: 'Physiology of tension pneumothorax',
          content: `A tension pneumothorax develops when a one-way valve allows air into the pleural space on each breath but not out. Intrapleural pressure rises, the ipsilateral lung collapses, the mediastinum shifts away, and the venae cavae are kinked and compressed. Venous return falls and the patient develops obstructive shock with hypoxia.

Spontaneously breathing patients usually show progressive respiratory distress and hypoxia before cardiovascular collapse. Patients on positive-pressure ventilation decompensate much faster, often presenting as sudden hypotension and rising airway pressures soon after intubation. This is why a simple pneumothorax should be drained before positive-pressure ventilation or before air transfer whenever possible.`
        }
      ]
    },
    {
      title: 'Initial Assessment: Primary Survey of the Chest',
      content: `Assessment follows the ATLS sequence, with catastrophic external haemorrhage controlled first in the military-derived cABCDE approach. The chest is assessed principally under B (breathing) and C (circulation), but chest injuries also threaten A (airway).

**Airway with cervical spine protection.** Listen for stridor, hoarseness and gurgling. Laryngeal fracture (hoarseness, subcutaneous emphysema, palpable fracture) and posterior dislocation of the sternoclavicular joint (which can compress the trachea) are rare but treatable causes of airway obstruction. Expanding neck haematoma from a great vessel injury may distort the airway.

**Breathing.** Expose the whole chest, front and back (log roll). Look, feel, listen and percuss:

- Look: respiratory rate, effort, symmetry of movement, paradoxical segments, wounds, bruising, seat-belt marks
- Feel: tracheal position, surgical emphysema, crepitus, tenderness, instability
- Listen: air entry on both sides, added sounds, heart sounds
- Percuss: hyper-resonance (air) or dullness (blood)

Attach pulse oximetry, give high-flow oxygen (15 L/min via a reservoir mask) and count the respiratory rate; a rate above 30 per minute, or a falling saturation, is a red flag.

**Circulation.** Pulse rate and volume, blood pressure, skin colour, capillary refill, neck veins (distended in tension and tamponade, flat in hypovolaemia, and possibly flat in tamponade with coexisting haemorrhage). Insert two large-bore cannulae, send blood for group and crossmatch, full blood count and blood gas including lactate, and start warmed blood products in the shocked patient. Use the principles of damage control resuscitation: early blood and plasma, limit crystalloid, avoid hypothermia and consider tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours if given within 3 hours of injury.

**Adjuncts to the primary survey.** A supine chest radiograph, extended FAST (eFAST) including pleural and pericardial windows, ECG monitoring and arterial blood gas. None of these should delay treatment of a tension pneumothorax recognised clinically.`,
      subsections: [
        {
          title: 'Distinguishing the causes of shock in chest trauma',
          content: `A shocked patient with a chest injury usually has one of four problems, and the bedside signs separate them.

| Feature | Tension pneumothorax | Massive haemothorax | Cardiac tamponade | Hypovolaemia elsewhere |
|---|---|---|---|---|
| Neck veins | Distended | Flat | Distended | Flat |
| Trachea | Deviated away (late sign) | Usually central or away | Central | Central |
| Breath sounds | Absent on affected side | Reduced on affected side | Present both sides | Present both sides |
| Percussion | Hyper-resonant | Dull | Normal | Normal |
| Heart sounds | Normal or displaced | Normal | Muffled | Normal |
| eFAST | Absent lung sliding | Pleural fluid | Pericardial fluid | Abdominal fluid or none |
| Immediate action | Needle or finger decompression | Chest drain plus blood | Surgical decompression | Find and control the source |

Two caveats. First, a patient with tamponade who is also bleeding may have flat neck veins. Second, both tension pneumothorax and tamponade can coexist with haemorrhage, so treat the obstructive cause and continue to search for bleeding.`
        },
        {
          title: 'eFAST in chest trauma',
          content: `Ultrasound in the resuscitation bay has transformed chest trauma care.

- **Pericardial (subxiphoid or parasternal) view**: an anechoic stripe between the heart and pericardium indicates fluid; right ventricular diastolic collapse supports tamponade. In penetrating precordial wounds, a positive pericardial FAST in a hypotensive patient is an indication for immediate surgery.
- **Pleural views for pneumothorax**: absence of lung sliding and absence of B-lines, with the lung point confirming the diagnosis. Ultrasound is more sensitive than a supine chest radiograph for pneumothorax.
- **Pleural views for haemothorax**: fluid above the diaphragm in the upper quadrant views.

Pitfalls: a large left haemothorax can obscure or mimic a pericardial collection; a pericardial wound that drains freely into the pleural cavity may produce a false-negative pericardial FAST while the patient bleeds into the chest; and an epicardial fat pad can be mistaken for fluid. A negative scan does not exclude cardiac injury in a patient with a wound in the cardiac box and a large haemothorax; repeat the scan or proceed to a subxiphoid window.`
        },
        {
          title: 'Reading the trauma chest radiograph and CT',
          content: `The chest radiograph is still the most widely available imaging test in Nigerian emergency rooms. Read it systematically so that nothing is missed.

| Area | What to look for |
|---|---|
| Airway | Tracheal position, tracheal or bronchial disruption, endotracheal tube position |
| Breathing | Pneumothorax (including deep sulcus sign on a supine film), haemothorax, contusion, laceration |
| Cardiac and mediastinum | Width and contour, aortic knob, apical cap, pneumomediastinum, cardiac size |
| Diaphragm | Height, contour, bowel gas or nasogastric tube above it, free gas below it |
| Bones and soft tissue | Ribs (especially first and second), clavicles, scapulae, sternum, spine, surgical emphysema |
| Tubes and lines | Chest drain position and side holes, nasogastric tube, central lines |

**Limits of the supine film.** On a supine radiograph about 1 litre of blood may show only as a diffuse haze over the whole hemithorax, and air collects anteriorly, so a moderate pneumothorax may be invisible apart from a deep costophrenic sulcus. The mediastinum looks wider on an anteroposterior supine film.

**CT of the chest** with intravenous contrast is the reference standard in the stable patient. It shows occult pneumothorax and haemothorax, contusion, rib and spinal fractures, aortic injury and mediastinal haematoma, and guides retained haemothorax treatment. The unstable patient must never be sent to the scanner: the CT room is a dangerous place to arrest.`
        }
      ]
    },
    {
      title: 'Pneumothorax: Tension, Open and Simple',
      content: `Pneumothorax is air in the pleural space. In trauma it arises from lung laceration by a rib fragment or weapon, from alveolar rupture with the glottis closed at impact, from airway injury, or from an open chest wall wound.`,
      subsections: [
        {
          title: 'Tension pneumothorax',
          content: `Tension pneumothorax is a **clinical diagnosis**. Waiting for a radiograph in a patient with the classical signs is a recognised cause of preventable death.

**Features.** Air hunger, tachypnoea, tachycardia, hypotension, distended neck veins, absent breath sounds and hyper-resonance on the affected side, and (late) tracheal deviation away from that side. In ventilated patients: sudden hypoxia, rising airway pressure and hypotension.

**Immediate decompression.**

- **Needle decompression.** ATLS 10th edition recommends, in adults, the fourth or fifth intercostal space just anterior to the midaxillary line, because the chest wall there is thinner than at the second space and a standard cannula more often reaches the pleura. The second intercostal space in the midclavicular line remains acceptable and is preferred in children. Use a long (at least 5 cm, ideally 8 cm in larger adults) large-bore cannula.
- **Finger thoracostomy.** A 2–3 cm incision over the fifth space in the safe triangle, blunt dissection over the upper border of the rib into the pleura and a finger sweep. This is more reliable than a needle, and is the standard in ventilated patients and in prehospital physician-led systems.

**Definitive treatment** is a chest drain in the safe triangle, inserted as soon as possible after decompression. A needle that has been placed must never be the last intervention: cannulae kink, dislodge and block.`
        },
        {
          title: 'Open pneumothorax (sucking chest wound)',
          content: `When a chest wall defect is larger than about two-thirds of the diameter of the trachea, air follows the path of least resistance through the wound rather than the airway on each inspiration. Effective ventilation fails and the lung collapses.

**Management.**

- Cover the wound promptly with a sterile occlusive dressing taped on three sides, which acts as a flutter valve, or with a commercial vented chest seal. A dressing sealed on all four sides can convert the wound into a tension pneumothorax.
- Insert a chest drain through a separate incision in the safe triangle, remote from the wound. Never put the drain through the wound itself.
- Close or debride the wound formally in theatre. Large chest wall defects from high-energy injury may require muscle flaps or prosthetic reconstruction, often in conjunction with plastic surgery.`
        },
        {
          title: 'Simple pneumothorax',
          content: `A simple pneumothorax is one without tension physiology. Many small traumatic pneumothoraces are found only on CT (occult pneumothorax).

**Indications for drainage** include a pneumothorax visible on chest radiograph that is more than small, any pneumothorax with symptoms, one that is enlarging, bilateral pneumothoraces, and any pneumothorax in a patient who needs positive-pressure ventilation or air transfer. Small, stable occult pneumothoraces in patients who do not need ventilation can often be observed with a repeat radiograph, provided the patient is closely watched and a drain can be placed at once if needed.

**Choice of tube.** For pneumothorax without blood, smaller tubes (including 14 Fr pigtail catheters inserted by the Seldinger technique) have been shown to work as well as large-bore tubes with less pain. For haemothorax or haemopneumothorax, ATLS 10th edition recommends a 28–32 Fr tube, although some recent evidence supports smaller tubes for haemothorax too. Guidelines differ, and in a bleeding patient a large tube remains the safe choice.`
        }
      ]
    },
    {
      title: 'Haemothorax and the Chest Drain',
      content: `Haemothorax is blood in the pleural cavity. Sources are the lung parenchyma (most common and usually self-limiting), the intercostal and internal thoracic arteries, the heart and great vessels, and occasionally intra-abdominal organs through a diaphragmatic tear.

**Massive haemothorax** is defined by ATLS as the rapid accumulation of more than 1500 mL of blood, or one-third or more of the patient's blood volume, in the chest cavity. It presents with shock, flat neck veins (because of hypovolaemia), absent breath sounds and dullness to percussion on the affected side.

**Initial management.** Restore circulating volume with blood products while inserting a large-bore chest drain in the safe triangle. Prepare for autotransfusion if a device is available (see resource-limited practice below).

**Indications for urgent thoracotomy** (ATLS and standard surgical teaching):

- Immediate drainage of 1500 mL or more of blood
- Continuing drainage of about 200 mL per hour for 2–4 hours
- Persistent need for blood transfusion to maintain haemodynamic stability
- Haemodynamic instability attributable to the chest despite resuscitation

These numbers are guides, not absolutes. The patient's physiology matters more: a patient who drains 1200 mL and remains shocked needs an operation; a patient who drains 1600 mL from a delayed presentation of old, clotted blood and is stable may not. A penetrating wound medial to the nipple line or scapula in an unstable patient should prompt a search for great vessel or cardiac injury.`,
      subsections: [
        {
          title: 'Chest drain insertion step by step',
          content: `Chest drain insertion is a core competency for every house officer on a surgical rotation. Use the blunt dissection technique; trocar insertion is associated with lung, heart and abdominal organ injury and should not be used.

**The safe triangle** is bounded anteriorly by the lateral border of pectoralis major, posteriorly by the lateral border of latissimus dorsi, inferiorly by a horizontal line at the level of the nipple (the fifth intercostal space), with the apex just below the axilla.

1. Obtain consent if possible, check the side against the clinical findings and imaging, and give systemic analgesia.
2. Position the patient supine or semi-recumbent with the arm abducted behind the head.
3. Prepare and drape the skin widely, and infiltrate local anaesthetic (for example up to 3 mg/kg of plain lidocaine) into skin, muscle and the periosteum of the rib and pleura; aspiration of air or blood confirms the space.
4. Make a 2–3 cm incision parallel to the rib in the fifth space, just anterior to the midaxillary line.
5. Dissect bluntly with curved artery forceps over the upper border of the rib below, and puncture the parietal pleura.
6. Insert a gloved finger and sweep to confirm entry into the pleural cavity and to exclude adhesions, the diaphragm and abdominal viscera.
7. Guide the tube in with the forceps or finger, directed posteriorly and apically for a haemothorax; make sure the last side hole lies inside the chest.
8. Connect to an underwater seal drain below the level of the chest, and look for fogging, swinging and bubbling.
9. Secure the tube with a strong anchoring suture, close the rest of the incision around it, apply a dressing, and obtain a chest radiograph.
10. Record the volume drained at insertion and hourly thereafter.

The evidence on antibiotic prophylaxis for trauma chest drains is mixed. Many units give a single dose of a first-generation cephalosporin at insertion, particularly after penetrating injury, and some trials and meta-analyses suggest fewer empyemas, but guidelines differ and some find the evidence insufficient. Prolonged courses are not recommended. Asepsis and early removal matter more than the antibiotic.`
        },
        {
          title: 'Managing the drain on the ward',
          content: `**Observe and record**: the swing (tidal movement of the fluid column, which confirms the tube communicates with the pleural space), bubbling (air leak), and the volume and character of the drainage.

| Observation | Meaning | Action |
|---|---|---|
| No swing, lung expanded | Tube kinked, blocked or lung fully re-expanded | Check tubing, obtain chest radiograph |
| No swing, lung collapsed | Tube blocked or outside the pleura | Reposition or replace through a fresh site |
| Continuous bubbling | Persistent air leak or leak at the connections | Check system; large leaks suggest bronchial injury |
| Bubbling only on coughing | Small resolving leak | Continue, review daily |
| Heavy blood loss | Ongoing haemorrhage | Apply the thoracotomy criteria |
| Milky fluid | Chylothorax | Check triglycerides; nil by mouth or medium-chain triglyceride feeds |

**Never clamp a bubbling drain**: this can produce a tension pneumothorax. Keep the bottle below the patient. Encourage mobilisation, deep breathing and physiotherapy.

**Removal.** Remove when there is no air leak, the lung is expanded and drainage is low (many units use less than 100–200 mL in 24 hours of non-bloody fluid). Remove at end-inspiration or end-expiration with a Valsalva manoeuvre, seal the wound and obtain a radiograph if there is clinical concern. Units differ on whether a routine post-removal radiograph is needed.`
        },
        {
          title: 'Complications of chest drains',
          content: `Complications are common and largely avoidable with good technique.

- **Malposition**: subcutaneous, fissural, intra-abdominal or too deep against the mediastinum
- **Organ injury**: lung, liver, spleen, stomach, heart, oesophagus; most are linked to trocars and to insertion too low
- **Bleeding**: intercostal or internal thoracic vessel injury, particularly when the tube passes under the rib or too medially
- **Infection**: wound infection and empyema, more likely with poor asepsis and long tube duration
- **Subcutaneous emphysema**: from a side hole outside the chest, or from a large air leak
- **Re-expansion pulmonary oedema**: after rapid drainage of a long-standing large collection
- **Dislodgement and disconnection**: from inadequate anchoring
- **Retained haemothorax**: the most important late complication, described below`
        },
        {
          title: 'Retained haemothorax and empyema',
          content: `Blood that remains in the chest after drainage can clot, become infected (empyema) or organise into a fibrous peel that traps the lung (fibrothorax).

**Diagnosis** is by chest radiograph, ultrasound or, best, CT. A significant retained collection (many guidelines suggest more than about 300 mL, or one that is visible on a plain film despite a functioning drain) needs active treatment.

**Management.** Inserting a second tube is often ineffective once blood has clotted. Video-assisted thoracoscopic surgery (VATS) evacuation, ideally within the first week of injury, is the preferred treatment where available and reduces empyema and the need for later decortication. Intrapleural fibrinolytic therapy is an alternative, especially where VATS is not available. Established empyema or fibrothorax requires decortication by thoracotomy or VATS.`
        }
      ]
    },
    {
      title: 'Traumatic Haemopericardium and Cardiac Tamponade',
      content: `Traumatic haemopericardium is blood in the pericardial sac after injury. Most cases in Nigerian practice follow stab wounds of the precordium; gunshot wounds produce more extensive cardiac injury and more patients die before reaching hospital. Blunt cardiac rupture is usually fatal at the scene.

**Which chambers are injured?** Because of its anterior position, the right ventricle is the chamber most frequently injured by anterior penetrating wounds, followed by the left ventricle. Right-sided and atrial wounds, being lower pressure, are more likely to seal with clot and present with tamponade rather than exsanguination.

**The protective paradox.** Tamponade can be life-saving in the short term: by raising pericardial pressure it slows bleeding from a cardiac wound. Patients with stab wounds who arrive with tamponade have better survival than those whose pericardial wound decompresses into the pleura and who arrive exsanguinating. The window is short; tamponade must be relieved surgically, with the cardiac wound controlled at the same time.

**Clinical features.**

- **Beck triad**: hypotension, distended neck veins and muffled heart sounds. It is present in only a minority of patients, and distended neck veins may be absent if the patient is also hypovolaemic. Muffled heart sounds are hard to hear in a noisy resuscitation room.
- **Pulsus paradoxus** and, rarely, Kussmaul sign
- Tachycardia, cold peripheries, agitation, narrow pulse pressure, and in late cases pulseless electrical activity
- A wound in the cardiac box, epigastrium or (for gunshots) anywhere on the trunk

**Investigations.** Focused ultrasound (pericardial FAST or a formal echocardiogram) is the investigation of choice and can be done at the bedside within a minute. The chest radiograph is usually unhelpful in acute tamponade because the pericardium has not had time to distend; a globular heart suggests a chronic effusion. The ECG may show low voltage or electrical alternans in large effusions but is insensitive in acute trauma. Raised central venous pressure supports the diagnosis.`,
      subsections: [
        {
          title: 'Management algorithm for suspected tamponade',
          content: `1. Resuscitate with oxygen and blood, accepting a modest volume load to support filling, while summoning the most senior surgeon available and preparing the operating theatre.
2. Confirm pericardial fluid with ultrasound if this can be done without delay.
3. If the patient is unstable with confirmed or strongly suspected tamponade, proceed to surgical decompression (median sternotomy or left anterolateral thoracotomy) and repair of the cardiac wound in theatre.
4. If the patient arrests or is in extremis with recent signs of life, perform a resuscitative thoracotomy in the emergency room, opening the pericardium anterior to the phrenic nerve.
5. If the patient is stable but there is doubt about the diagnosis (an equivocal ultrasound, or a wound in the cardiac box with an unclear examination), perform a subxiphoid pericardial window in theatre under general anaesthesia with the chest prepared for sternotomy.
6. Use pericardiocentesis only as a temporising measure when no surgeon capable of opening the chest is immediately available, for instance while arranging transfer.

**Induction of anaesthesia** must be done with the patient prepped and draped and the surgeon scrubbed, using agents that preserve sympathetic tone (ketamine is commonly chosen), because the loss of sympathetic drive and the start of positive-pressure ventilation may cause cardiac arrest.`
        },
        {
          title: 'Pericardiocentesis: technique and limits',
          content: `In trauma, the blood in the pericardium is often clotted, and a needle may fail to aspirate. ATLS 10th edition describes pericardiocentesis as a temporising measure only, and not a substitute for surgical decompression. It still has a role where a surgeon is not available, and it is the definitive first-line treatment for many non-traumatic effusions (where it is performed under echocardiographic guidance).

**Subxiphoid technique.**

1. Monitor the ECG, and ideally use ultrasound guidance.
2. Clean the skin and infiltrate local anaesthetic if the patient is conscious.
3. Insert a long (15 cm or more) 16–18 gauge cannula over needle attached to a syringe 1–2 cm below and to the left of the xiphisternal junction, at 45 degrees to the skin.
4. Advance towards the tip of the left scapula (some texts teach the left shoulder), aspirating continuously.
5. Stop when blood or fluid is aspirated; ECG changes such as ST elevation or ventricular ectopics indicate contact with the myocardium, and the needle should be withdrawn slightly.
6. Aspirate as much as possible, then leave a cannula or a pigtail catheter in place (Seldinger technique) for repeated aspiration.

**Complications** include laceration of a coronary artery or ventricle, arrhythmias, pneumothorax, puncture of the liver, stomach or colon, and false reassurance when a clotted haemopericardium yields nothing. Blood that has lain in the pericardium is partly defibrinated and tends not to clot in the syringe, whereas blood drawn from an inadvertent ventricular puncture clots; this old bedside test is unreliable, and ultrasound guidance is far better. A rapid reaccumulation after aspiration means continuing bleeding and the need for surgery.`
        },
        {
          title: 'Subxiphoid pericardial window',
          content: `The subxiphoid pericardial window is both a diagnostic and therapeutic procedure. In trauma it answers the question: is there blood in the pericardium?

**Technique.** Under general anaesthesia (with the chest prepared for sternotomy), make a vertical midline incision of 6–8 cm over the xiphoid and upper linea alba. Excise the xiphoid if needed, keep the peritoneum intact if possible, and dissect bluntly upwards behind the sternum to reach the inferior pericardium. Grasp the pericardium with two Allis forceps and open it between them.

- If clear straw-coloured fluid emerges, the window is negative and the wound can be closed.
- If blood is found, the surgeon proceeds immediately to median sternotomy to inspect and repair the heart.

Laparoscopic transdiaphragmatic windows and thoracoscopic windows are alternatives in stable patients in centres with the expertise. In stable patients with a positive window after penetrating injury, some experienced centres have shown that pericardial drainage and lavage alone can be safe when bleeding has stopped, but this is not yet standard practice and should not be adopted outside a trauma centre with the relevant protocols.

The same subxiphoid approach, with excision of a patch of pericardium and a drain left in the sac, is the standard surgical drainage for large non-traumatic effusions.`
        },
        {
          title: 'Repair of cardiac wounds',
          content: `**Access.** Median sternotomy gives the best exposure of the anterior heart and the great vessels, and is preferred in the stable or semi-stable patient with an anterior wound. The left anterolateral thoracotomy, through the fourth or fifth intercostal space, is the incision for the arrested or near-arrested patient, because it can be made quickly with minimal instruments; it can be extended across the sternum into the right chest (clamshell incision) for full exposure.

**Principles.**

- Open the pericardium widely anterior to the phrenic nerve, evacuate clot, and control the cardiac wound first with a finger
- Repair ventricular wounds with non-absorbable sutures (for example 2/0 or 3/0 polypropylene), using horizontal mattress sutures, with or without felt pledgets, passed beneath any adjacent coronary artery
- Atrial wounds can often be controlled with a side-biting vascular clamp and oversewn
- A Foley catheter inserted into the wound and gently inflated is a valuable temporary control measure; avoid pulling hard, which enlarges the hole
- Skin staplers have been used for rapid temporary closure of ventricular lacerations
- Avoid ligation of large coronary arteries; injuries to the proximal left anterior descending artery may require bypass, which is rarely available in the emergency setting

After repair, look for an exit wound on the posterior surface of the heart (lifting the heart can cause arrest, so do so briefly), close the pericardium loosely or leave it open to prevent recurrent tamponade, and drain the mediastinum and pleural spaces. Post-operative echocardiography identifies septal defects and valvular injuries that may have been missed.`
        }
      ]
    },
    {
      title: 'Resuscitative (Emergency Department) Thoracotomy',
      content: `Resuscitative thoracotomy is the opening of the chest in a patient who is in, or close to, traumatic cardiac arrest. Its purposes are to relieve tamponade, control intrathoracic and cardiac haemorrhage, perform internal cardiac massage, cross-clamp the descending aorta to redistribute the remaining blood volume to the brain and heart, and control massive air embolism or bronchovenous fistula.

**Who benefits.** Outcomes depend heavily on mechanism and on the presence of signs of life. The Eastern Association for the Surgery of Trauma (EAST) guideline of 2015 synthesised the evidence:

| Patient group | Recommendation |
|---|---|
| Penetrating thoracic injury, pulseless, with signs of life on arrival | Strongly recommended |
| Penetrating thoracic injury, pulseless, without signs of life | Conditionally recommended |
| Penetrating extrathoracic injury, pulseless | Conditionally recommended |
| Blunt injury, pulseless, with signs of life | Conditionally recommended |
| Blunt injury, pulseless, without signs of life | Conditionally recommended against |

Signs of life include pupillary response, spontaneous breathing, carotid pulse, measurable blood pressure, movement of the limbs and cardiac electrical activity. Survival is best in isolated stab wounds of the heart with tamponade, and very poor after blunt trauma with no signs of life. Western Trauma Association guidance uses similar thresholds based on the duration of CPR (for example, CPR of more than about 15 minutes after penetrating injury or more than about 10 minutes after blunt injury without response is regarded as futile).

**Technique of the left anterolateral thoracotomy.**

1. Place the patient supine with the left arm raised above the head.
2. Make a curved incision in the fifth intercostal space from the sternal edge to the midaxillary line, following the inframammary fold in women.
3. Cut through the intercostal muscles with scissors over the upper border of the sixth rib, and open the space with a rib spreader with the handle towards the axilla.
4. Open the pericardium vertically anterior to and parallel with the phrenic nerve, evacuate clot and control any cardiac wound.
5. If indicated, cross-clamp the descending aorta just above the diaphragm, after separating it from the oesophagus (a nasogastric tube helps identify the oesophagus).
6. Perform internal cardiac massage with two hands, and defibrillate with internal paddles (about 10–50 J) if needed.

**Risks to staff.** Resuscitative thoracotomy is a high-risk procedure for needlestick and sharp injuries in patients whose blood-borne virus status is unknown. Wear full protection and be disciplined with sharps. Internal thoracic arteries, which stop bleeding during arrest, must be ligated if the circulation returns.`
    },
    {
      title: 'Flail Chest, Rib and Sternal Fractures',
      content: `Rib fractures are the commonest chest injury. Their significance lies less in the fracture itself than in the pain, which stops the patient from breathing deeply and coughing, and in the underlying injury to the lung.

**Rib fractures.** Ribs 4–9 are the most frequently broken. Fractures of ribs 1–3 indicate high energy (see above). Fractures of ribs 10–12 should prompt a search for liver, spleen and kidney injury. Clinical features are localised pain worse on breathing, point tenderness and crepitus, and pain on anteroposterior compression of the chest. The chest radiograph misses many rib fractures; its main purpose is to detect pneumothorax, haemothorax and contusion. CT is far more sensitive.

**Flail chest** occurs when a segment of the chest wall loses continuity with the rest of the thoracic cage, usually when two or more adjacent ribs are fractured in two or more places, or when ribs are fractured with costochondral separation or sternal fracture. The flail segment moves paradoxically, inwards on inspiration and outwards on expiration. Muscle spasm may splint the segment initially, so paradoxical movement can appear only hours later or when the patient tires.

**Why flail chest causes hypoxia.** Older teaching attributed hypoxia to paradoxical movement and pendelluft. It is now clear that the main causes are the underlying **pulmonary contusion**, pain with splinting and hypoventilation, and atelectasis. Management is therefore aimed at the lung and at pain.`,
      subsections: [
        {
          title: 'Analgesia: the central treatment',
          content: `Effective analgesia allows deep breathing, coughing and early mobilisation, and prevents atelectasis and pneumonia. Use a multimodal ladder:

- Regular paracetamol 1 g orally or IV every 6 hours (adjusted for weight under 50 kg and for liver disease)
- A non-steroidal anti-inflammatory drug where there is no contraindication (renal impairment, bleeding, peptic ulcer, the elderly with care)
- Opioids, ideally by patient-controlled analgesia, titrated to effect with monitoring of sedation and respiratory rate
- Regional anaesthesia for moderate and severe injuries: thoracic epidural analgesia (often regarded as the gold standard for multiple fractures, though guidelines differ about its superiority), paravertebral block, or fascial plane blocks such as the erector spinae and serratus anterior plane blocks, which can be performed safely in anticoagulated or spinally injured patients
- Intercostal nerve blocks for a few fractures, recognising their short duration

Assess pain by asking the patient to cough and take a deep breath, not by asking about pain at rest. Incentive spirometry and early chest physiotherapy are integral, not optional.`
        },
        {
          title: 'Ventilation and surgical rib fixation',
          content: `**Ventilatory support.** Most patients with flail chest do not need intubation. Give oxygen, analgesia and physiotherapy, and consider non-invasive ventilation in the alert, cooperative patient with good analgesia who remains hypoxic. Intubate and ventilate patients who are tiring, who have persistent hypoxia or hypercapnia despite these measures, who have a reduced conscious level, or who need surgery for other injuries. Internal pneumatic stabilisation (prolonged ventilation to splint the chest) is no longer favoured.

**Surgical stabilisation of rib fractures (SSRF).** Plate fixation of flail segments has been shown in randomised trials and meta-analyses to reduce ventilator days, pneumonia and intensive care stay in selected patients. The EAST guideline of 2017 conditionally recommends SSRF for adults with flail chest to decrease mortality, ventilator days, ICU and hospital stay, pneumonia and the need for tracheostomy. Other indications include severe chest wall deformity, persistent pain or non-union, and fixation during a thoracotomy for another indication. Availability in Nigeria is limited, but it is increasingly offered in larger centres.`
        },
        {
          title: 'Rib fractures in the elderly',
          content: `The elderly tolerate rib fractures badly. A classic study by Bulger and colleagues (2000) found that in patients aged 65 and over, morbidity and mortality rose with the number of fractured ribs, with each additional rib fracture increasing the risk of death and of pneumonia. Older patients with three or more fractures should be considered for high-dependency care, early regional analgesia and close respiratory monitoring.

Warning signs that predict deterioration include a falling oxygen saturation, a rising respiratory rate, a weak cough, a reduced incentive spirometry volume, chronic lung disease, anticoagulation and frailty. Do not discharge an elderly patient with multiple rib fractures simply because the first radiograph shows no pneumothorax.`
        },
        {
          title: 'Sternal and scapular fractures',
          content: `**Sternal fractures** follow direct blows, classically from the steering wheel or seat belt. Isolated, undisplaced sternal fractures with a normal ECG generally have a good prognosis and do not by themselves require admission for cardiac monitoring. They are associated, however, with blunt cardiac injury, spinal fractures and mediastinal haematoma, so an ECG is mandatory and the threshold for further investigation should be low. Displaced or unstable fractures, or those with severe pain, may need operative fixation.

**Scapular fractures** require considerable force and should prompt a search for associated pulmonary contusion, rib fractures, brachial plexus and subclavian vessel injury. Scapulothoracic dissociation is a rare, devastating injury combining scapular displacement with neurovascular disruption.

**Posterior sternoclavicular dislocation** may compress the trachea, oesophagus or great vessels and needs urgent reduction, usually with a cardiothoracic surgeon available.`
        }
      ]
    },
    {
      title: 'Lung Parenchymal and Airway Injuries',
      content: `**Pulmonary contusion** is bruising of the lung: haemorrhage and oedema in the alveoli and interstitium, without a major laceration. It is the most common potentially lethal chest injury and can occur without rib fractures, especially in children, whose ribs are compliant. Hypoxia develops progressively over 24–48 hours as oedema and inflammation increase, and the contused lung is susceptible to pneumonia and acute respiratory distress syndrome.

- **Chest radiograph**: patchy or confluent opacification not confined to anatomical segments; it may be normal at first and become abnormal over the first 6 hours or more
- **CT**: more sensitive and shows the extent; large contusions predict a need for ventilation
- **Management**: oxygen, analgesia, physiotherapy, judicious fluids (avoid both under-resuscitation and fluid overload, rather than strict fluid restriction), and ventilation when needed with lung-protective settings. Steroids and prophylactic antibiotics are not indicated.

**Pulmonary laceration** produces haemopneumothorax and, sometimes, a traumatic pneumatocele or haematoma. Most respond to drainage. Deep lacerations that bleed persistently may need tractotomy (opening the track with a stapler and ligating vessels), wedge resection or, rarely, lobectomy. Pneumonectomy for trauma carries a very high mortality.

**Systemic air embolism** occurs when a lung injury creates a communication between an airway and a pulmonary vein, classically after a penetrating injury when positive-pressure ventilation is started. Sudden cardiovascular collapse or neurological deficit soon after intubation should raise the possibility. Treatment is thoracotomy with clamping of the pulmonary hilum and aspiration of air from the heart.`,
      subsections: [
        {
          title: 'Tracheobronchial injury',
          content: `Tracheobronchial injury is uncommon in patients who reach hospital, because many die of airway obstruction or associated injuries. In blunt trauma most injuries lie within about 2.5 cm of the carina, often in the right main bronchus.

**Features**:

- Haemoptysis, dyspnoea and extensive subcutaneous or mediastinal emphysema
- A pneumothorax with a large, continuous air leak, or a lung that fails to re-expand despite a well-placed and functioning drain
- The **fallen lung sign** on radiograph or CT: the collapsed lung falls away from the hilum towards the floor of the hemithorax
- Cervical tracheal injuries may present with hoarseness, stridor and air escaping through a neck wound

**Diagnosis** is by bronchoscopy, which also guides intubation.

**Management**: secure the airway, if necessary by intubating past the injury or into the opposite main bronchus under bronchoscopic guidance; insert a second drain if the air leak overwhelms one; and repair the injury surgically through the appropriate incision (right posterolateral thoracotomy gives access to the trachea, carina and right main bronchus). Small, well-controlled tears may be managed conservatively in selected cases. Delayed diagnosis results in bronchial stenosis and distal lung collapse or infection.`
        },
        {
          title: 'Traumatic asphyxia',
          content: `Traumatic asphyxia (Perthes syndrome) follows sudden severe compression of the chest or upper abdomen with the glottis closed, as in crush beneath a vehicle or in a crowd. The sudden rise in intrathoracic pressure is transmitted to the valveless veins of the head and neck, producing striking facial and upper body cyanosis or plethora, petechiae, subconjunctival haemorrhage and facial oedema. The appearance is alarming, but the prognosis is determined by associated injuries and the duration of compression rather than by the skin changes. Management is supportive, with the patient nursed head-up and associated injuries treated.`
        }
      ]
    },
    {
      title: 'Hidden Mediastinal Injuries: Aorta, Heart and Oesophagus',
      content: `These injuries are easily missed in the secondary survey and kill hours or days later. Look for them deliberately in every patient with a high-energy mechanism.`,
      subsections: [
        {
          title: 'Blunt thoracic aortic injury',
          content: `Blunt aortic injury follows rapid deceleration in road crashes and falls. Most victims with complete transection die at the scene; those who reach hospital alive usually have a contained injury, held by the adventitia and a periaortic haematoma, and are at risk of free rupture.

**Chest radiograph signs** (supine films are less reliable):

- Widened mediastinum (traditionally more than 8 cm on an erect film)
- Obliteration or loss of the aortic knob
- Deviation of the trachea or the nasogastric tube to the right
- Depression of the left main bronchus
- Widening of the right paratracheal stripe or the paraspinal lines
- Left apical pleural cap, left haemothorax
- Fractures of the first or second rib or scapula

A normal chest radiograph does not exclude aortic injury. **CT angiography** of the chest is the investigation of choice and is now the standard screening test for patients with a suitable mechanism. Transoesophageal echocardiography is an alternative in unstable patients in theatre.

**Management**:

- **Anti-impulse therapy** to reduce shear stress while awaiting repair: ATLS suggests a heart rate below about 80 per minute and a mean arterial pressure of about 60–70 mmHg (many units quote a systolic pressure of about 100–120 mmHg), using a short-acting beta-blocker (for example esmolol) first, then a vasodilator if needed. Do not do this in a patient who is bleeding from other injuries.
- **Thoracic endovascular aortic repair (TEVAR)** is preferred over open repair where available, as recommended by the Society for Vascular Surgery guideline of 2011, because of lower mortality and paraplegia rates.
- **Open repair** via left posterolateral thoracotomy, with or without bypass or shunt, when endovascular repair is unavailable or unsuitable.
- Minimal intimal injuries may be managed with observation and repeat imaging.

In much of Nigeria TEVAR is not widely available; early recognition, blood pressure control and referral to a cardiothoracic centre remain the realistic standard.`
        },
        {
          title: 'Blunt cardiac injury',
          content: `Blunt cardiac injury (previously myocardial contusion) ranges from a clinically silent bruise to free wall rupture, septal rupture, valvular disruption and coronary dissection. It follows direct anterior impacts, often with a sternal fracture.

**Presentation**: unexplained tachycardia, arrhythmias (sinus tachycardia, ventricular ectopics, atrial fibrillation, bundle branch block, particularly right bundle branch block), hypotension out of proportion to blood loss, or heart failure.

**Screening (EAST guideline, 2012)**:

- Obtain an admission ECG in every patient with suspected blunt cardiac injury
- Measure troponin I; a normal ECG together with a normal troponin I effectively rules out significant blunt cardiac injury
- Admit for continuous ECG monitoring if the ECG is abnormal or troponin is raised
- Perform echocardiography if the patient is haemodynamically unstable or has an arrhythmia that cannot be explained
- A sternal fracture alone does not predict blunt cardiac injury and does not on its own require monitoring

**Commotio cordis** is sudden cardiac arrest from a blow to the precordium during the vulnerable phase of repolarisation (for example a cricket or football strike to the chest). Immediate CPR and defibrillation are life-saving.`
        },
        {
          title: 'Oesophageal injury',
          content: `Traumatic oesophageal perforation is usually penetrating (stab or gunshot wounds crossing the mediastinum), and rarely blunt, from a forceful blow to the upper abdomen expelling gastric contents against a closed glottis. Iatrogenic perforation during endoscopy or dilatation is the commonest overall cause.

**Suspect it** with a left pneumothorax or haemothorax without a rib fracture, a history of a blow to the lower sternum or epigastrium with pain or shock out of proportion to the injury, particulate matter or gastric contents in the chest drain, mediastinal air on the radiograph, or a transmediastinal gunshot wound.

**Diagnosis**: CT with oral water-soluble contrast, contrast oesophagography (water-soluble first, then dilute barium if negative), and flexible oesophagoscopy, which in combination give high sensitivity.

**Management**: early primary repair in two layers, buttressed with a pleural, intercostal muscle or pericardial flap, with wide drainage and nutritional access, is the standard when diagnosed early (within about 24 hours). Late presentations with mediastinitis may need drainage, diversion (cervical oesophagostomy with gastrostomy) or endoscopic stenting in selected cases. Broad-spectrum antibiotics and antifungal cover are commonly used. Mortality rises sharply with delay in diagnosis.`
        },
        {
          title: 'Traumatic diaphragmatic injury',
          content: `Blunt diaphragmatic rupture follows a sudden rise in intra-abdominal pressure, producing a long radial tear, usually in the posterolateral left hemidiaphragm; penetrating injury produces small holes that are easily missed. Left-sided injuries are diagnosed more often than right.

**Diagnosis**: the chest radiograph may show an elevated or indistinct hemidiaphragm, bowel gas in the chest, or the nasogastric tube curling above the diaphragm, but it is often normal. CT with multiplanar reconstruction is helpful, but small penetrating injuries are often occult and are best diagnosed by laparoscopy or thoracoscopy in stable patients with left thoracoabdominal stab wounds.

**Management**: acute injuries are repaired, usually through a laparotomy (which allows inspection and treatment of associated abdominal injuries), with non-absorbable sutures. Chronic hernias presenting months or years later may be approached through the chest because of adhesions. A missed diaphragmatic injury can present much later with strangulated stomach or colon in the chest, which carries a high mortality.`
        }
      ]
    },
    {
      title: 'Non-traumatic Pericardial Lesions in Surgical Practice',
      content: `Surgeons are called to deal with pericardial disease when drainage, biopsy or pericardiectomy is needed. The commonest situations in Nigerian practice are large pericardial effusions (tuberculous, purulent, malignant, uraemic and idiopathic) and constrictive pericarditis.

| Lesion | Typical cause in West Africa | Key features | Surgical role |
|---|---|---|---|
| Tuberculous pericarditis | Mycobacterium tuberculosis, often with HIV | Large effusion, fever, weight loss, risk of constriction | Pericardiocentesis or window for diagnosis and drainage; pericardiectomy for constriction |
| Purulent pericarditis | Staphylococcus aureus, streptococci, often in children | Toxic patient, tamponade, rapid onset | Urgent drainage; subxiphoid window or pericardiectomy; antibiotics |
| Malignant effusion | Breast and lung cancer, lymphoma, Kaposi sarcoma | Recurrent effusion, poor prognosis | Pericardiocentesis, window for recurrence |
| Uraemic or dialysis effusion | Chronic kidney disease | Often responds to dialysis | Drainage if tamponade or failure of dialysis |
| Constrictive pericarditis | Tuberculosis is the leading cause in Africa | Raised JVP, ascites, oedema, Kussmaul sign, pericardial knock | Pericardiectomy |
| Pericardial cyst | Congenital | Asymptomatic mass at the right cardiophrenic angle | Observation or excision if symptomatic |

**Diagnostic approach to a large effusion.** Echocardiography confirms the effusion and assesses haemodynamic effect. Pericardial fluid should be sent for cell count, protein, glucose, Gram and Ziehl–Neelsen stains, culture including mycobacterial culture, Xpert MTB/RIF, cytology and, where available, adenosine deaminase or unstimulated interferon-gamma. Pericardial biopsy obtained at a window increases the diagnostic yield in tuberculosis and malignancy.`,
      subsections: [
        {
          title: 'Tuberculous pericarditis',
          content: `In sub-Saharan Africa tuberculosis is the leading cause of large pericardial effusion, and the association with HIV infection is strong. It presents as an effusion, sometimes with tamponade, and in a proportion of patients progresses to effusive-constrictive or constrictive pericarditis.

**Treatment** is standard anti-tuberculous chemotherapy for six months. The role of adjunctive corticosteroids was tested in the IMPI trial (Mayosi and colleagues, New England Journal of Medicine, 2014): prednisolone did not reduce the composite of death, tamponade or constriction overall, but did reduce constriction and hospitalisation, and was associated with an increased risk of HIV-associated cancers. The European Society of Cardiology 2015 guideline suggests that adjunctive steroids may be considered in HIV-negative patients, and should be avoided in HIV-positive patients. Drainage is indicated for tamponade and for diagnosis; complete drainage of large effusions may reduce the risk of later constriction, but the evidence is limited.`
        },
        {
          title: 'Purulent pericarditis',
          content: `Purulent pericarditis is a surgical emergency. In Nigeria it is seen particularly in children, often secondary to staphylococcal pneumonia, osteomyelitis, pyomyositis or septicaemia, and in adults with immunosuppression. Patients are toxic, febrile and may have tamponade.

**Management** combines urgent, complete drainage with intravenous antibiotics guided by culture (initially with cover for Staphylococcus aureus). Needle drainage alone is often inadequate because pus is thick and loculated; a subxiphoid window with a drain is usually needed, and intrapericardial fibrinolysis or pericardiectomy may be required for loculated or recurrent collections. Untreated, the mortality is very high; even with treatment, constriction can follow.`
        },
        {
          title: 'Constrictive pericarditis and pericardiectomy',
          content: `Constrictive pericarditis results when a thickened, fibrotic and sometimes calcified pericardium restricts diastolic filling of all four chambers. The patient presents with features of right heart failure: raised jugular venous pressure with a prominent y descent, Kussmaul sign, hepatomegaly, gross ascites (often out of proportion to the peripheral oedema), pleural effusions and fatigue. A pericardial knock may be heard in early diastole.

**Investigations**: chest radiograph (pericardial calcification in some), echocardiography (septal bounce, respiratory variation in mitral inflow, a dilated inferior vena cava), CT or MRI (pericardial thickness and calcification), and cardiac catheterisation when the diagnosis is uncertain (equalisation of diastolic pressures, the dip and plateau, or square root, sign).

**Differential diagnosis** is restrictive cardiomyopathy and, in Africa, endomyocardial fibrosis, which is treated differently.

**Treatment** of established chronic constriction is surgical pericardiectomy, usually through a median sternotomy or left anterolateral thoracotomy, removing as much pericardium as safely possible between the phrenic nerves, freeing the left ventricle first in many units to avoid pulmonary oedema. Transient constriction after recent pericarditis may resolve with anti-inflammatory and anti-tuberculous treatment, so surgery is reserved for persistent constriction. Operative mortality is significant, particularly in patients with advanced disease, and outcomes are better when surgery is not delayed.`
        }
      ]
    },
    {
      title: 'Special Groups: Children, Pregnancy and the Elderly',
      content: `**Children.** The paediatric chest wall is compliant, so severe internal injury (pulmonary contusion, cardiac injury) can occur without rib fractures. A child with rib fractures has absorbed a great deal of energy and, in the absence of a credible mechanism, the possibility of non-accidental injury must be considered, especially with posterior rib fractures in infants. The mobile mediastinum makes tension pneumothorax more rapidly fatal. Needle decompression is performed in the second intercostal space in the midclavicular line, and chest drain size is chosen according to the child's size. Blood volume is about 80 mL/kg, so modest blood losses are significant. Commotio cordis is typically a paediatric sports injury.

**Pregnancy.** The gravid uterus raises the diaphragm, so a chest drain should be inserted one or two intercostal spaces higher than usual to avoid the abdomen. Physiological hyperventilation lowers the normal PaCO2 to about 4 kPa (30 mmHg), so a "normal" PaCO2 may indicate impending respiratory failure. Aortocaval compression after about 20 weeks reduces venous return; perform manual left uterine displacement or a left lateral tilt during resuscitation. The best treatment for the fetus is optimal resuscitation of the mother. In maternal cardiac arrest from the second half of pregnancy, perimortem caesarean section should be started within four minutes if resuscitation is not successful, to aid maternal resuscitation.

**The elderly.** Reduced respiratory reserve, osteoporosis, comorbidities and anticoagulants make relatively minor chest trauma dangerous. Rib fractures in the elderly carry a substantially higher risk of pneumonia and death, as discussed above. Beta-blockers may mask tachycardia, and baseline hypertension means that a "normal" blood pressure may represent shock. Use a low threshold for CT, high-dependency admission and regional analgesia, and involve a geriatrician early.`
    },
    {
      title: 'Practice in Resource-limited Settings',
      content: `Much of the evidence for chest trauma care comes from high-income trauma systems. Good outcomes are still achievable where CT, cardiothoracic surgeons and intensive care are scarce, because most chest injuries need simple interventions done well.

**Prehospital and transfer.** Many patients arrive by private car or commercial motorcycle, often hours after injury. Teach referring centres to give oxygen, cover open wounds with a three-sided dressing, decompress a suspected tension pneumothorax and insert a chest drain before transfer when the skills are available. A chest drain should be in place before any long road transfer of a patient with pneumothorax who may deteriorate.

**Equipment.** A clean underwater seal bottle can be improvised from a sterile bottle with a rigid tube submerged about 2 cm below the water level, with an open vent. Heimlich flutter valves allow ambulation and transfer without a bottle. Where suction is unavailable, gravity drainage is adequate for most cases.

**Imaging without CT.** The erect chest radiograph (if the spine permits) is more informative than the supine film. Point-of-care ultrasound is cheap, portable and repeatable, and every trauma unit should train its doctors to perform eFAST. Clinical examination remains the primary diagnostic tool.

**Blood.** Blood shortage is common. Autotransfusion of blood drained from an uncontaminated haemothorax is a valuable strategy in a patient with a massive haemothorax; simple collection systems with filters and anticoagulant have been used in low-resource settings. Blood from a chest with a possible hollow viscus (oesophageal or bowel) injury should not be reinfused. Tranexamic acid is inexpensive and widely available.

**Surgical capability.** General surgeons in district and teaching hospitals must be able to perform a left anterolateral thoracotomy, repair a cardiac stab wound, perform a subxiphoid pericardial window and drain a pericardial effusion. These procedures need only standard instruments, a rib spreader and non-absorbable sutures. Regular simulation and skills training (for example in ATLS, Primary Trauma Care and similar courses) maintain competence. Early discussion with a cardiothoracic centre is appropriate for aortic, oesophageal and complex airway injuries, but transfer must not delay life-saving procedures that the local surgeon can perform.

**Systems.** Trauma registries, morbidity and mortality meetings and protocols for chest drain care, analgesia and physiotherapy improve outcomes at minimal cost. Most preventable deaths in published Nigerian series reflect delayed presentation, missed tension physiology or tamponade, inadequate analgesia leading to pneumonia, and retained haemothorax progressing to empyema, all of which are amenable to protocol-driven care.`
    },
    {
      title: 'Complications, Outcomes and Prognosis',
      content: `**Early complications**

- Hypoxia and respiratory failure from contusion, flail and atelectasis
- Haemorrhagic shock and the lethal triad of hypothermia, acidosis and coagulopathy
- Recurrent tamponade after cardiac repair, especially if the pericardium is closed tightly
- Re-expansion pulmonary oedema
- Systemic air embolism after penetrating lung injury and positive-pressure ventilation

**Intermediate complications**

- Pneumonia, the commonest complication of rib fractures, especially in the elderly
- Acute respiratory distress syndrome
- Retained haemothorax and empyema
- Persistent air leak and bronchopleural fistula
- Chylothorax from thoracic duct injury
- Wound and chest drain site infection
- Post-pericardiotomy syndrome (fever, pericardial and pleural effusion and pericarditic pain days to weeks after opening the pericardium), usually treated with anti-inflammatory drugs

**Late complications**

- Chronic chest wall pain and intercostal neuralgia
- Fibrothorax and trapped lung requiring decortication
- Missed diaphragmatic hernia with later strangulation
- Bronchial stenosis after missed airway injury
- Constrictive pericarditis after haemopericardium (uncommon) and after infective pericarditis
- Ventricular septal defects, valvular injuries and ventricular aneurysms after cardiac injury
- Post-traumatic stress and reduced quality of life

**Prognosis.** Most patients with isolated chest injuries managed by drainage and analgesia recover fully. Mortality is driven by associated injuries (head, abdominal, pelvic), age, the number of rib fractures in older patients, the severity of pulmonary contusion, and delay in treatment of haemorrhage and obstructive shock. For penetrating cardiac injuries, the best outcomes are in stab wounds with tamponade in patients who reach the operating room alive; gunshot wounds of the heart carry a much higher mortality.`
    }
  ],

  keyPoints: [
    "Thoracic injury causes about a quarter of trauma deaths, yet most chest injuries need only resuscitation, analgesia and a chest drain; a small minority need thoracotomy",
    "Tension pneumothorax is a clinical diagnosis: decompress immediately (adult needle site fourth or fifth space anterior to the midaxillary line, or finger thoracostomy) and follow with a chest drain",
    "An open pneumothorax is covered with a three-sided dressing or vented seal and drained through a separate incision, never through the wound",
    "Massive haemothorax is more than 1500 mL or one-third of blood volume; thoracotomy is indicated for an initial 1500 mL, about 200 mL per hour for 2–4 hours, or persistent instability",
    "Insert chest drains in the safe triangle by blunt dissection over the upper border of the rib; never use a trocar and never clamp a bubbling drain",
    "Beck triad is present in only a minority of patients with tamponade; ultrasound is the key investigation, and hypovolaemia may flatten the neck veins",
    "Traumatic tamponade needs surgical decompression and cardiac repair; pericardiocentesis is a temporising measure only when no surgeon is available",
    "The subxiphoid pericardial window diagnoses haemopericardium in stable patients with a doubtful picture; a positive window leads straight to sternotomy",
    "Resuscitative thoracotomy gives the best results in penetrating thoracic injury with signs of life, and is rarely successful after blunt trauma without signs of life",
    "In flail chest the underlying pulmonary contusion and pain cause hypoxia; treatment is analgesia, oxygen, physiotherapy and selective ventilation, with rib fixation in selected patients",
    "A normal ECG and a normal troponin I effectively exclude significant blunt cardiac injury",
    "CT angiography is the investigation for suspected blunt aortic injury; control blood pressure and heart rate and prefer endovascular repair where available",
    "Suspect oesophageal injury with a left pneumothorax or haemothorax without rib fracture, or gastric contents in the chest drain",
    "Tuberculosis is the leading cause of large pericardial effusion and constrictive pericarditis in Africa; constriction is treated by pericardiectomy"
  ],

  clinicalPearls: [
    "If you are thinking about a tension pneumothorax and the patient is deteriorating, decompress: a finger thoracostomy is safer and more reliable than a needle in a large adult",
    "A stab wound inside the cardiac box with hypotension is a cardiac injury until proved otherwise; prepare the theatre while you scan",
    "Small volumes matter in acute tamponade: removing 15–20 mL of blood can restore the pulse, because the pericardial pressure–volume curve is so steep",
    "Do not let the anaesthetist induce a patient with tamponade until the surgeon is scrubbed, gowned and holding the knife",
    "A drain that stops draining in a patient who is still shocked has probably clotted; it has not necessarily stopped bleeding, so re-examine and scan the chest",
    "Ask the patient with rib fractures to cough: if they cannot cough effectively, the analgesia is inadequate however comfortable they look at rest",
    "A persistent large air leak with a lung that will not re-expand despite a working drain suggests a bronchial injury; call for bronchoscopy",
    "Always open the pericardium anterior and parallel to the phrenic nerve",
    "In pregnancy, insert the chest drain one or two spaces higher than usual, because the diaphragm is elevated",
    "Food particles or bile in a chest drain mean oesophageal or gastric injury through the diaphragm until proved otherwise"
  ],

  examTips: [
    "When asked about immediately life-threatening chest injuries, list them in ATLS order and state the immediate intervention for each in the same sentence",
    "Never say you would request a chest radiograph before decompressing a clinical tension pneumothorax; examiners treat this as a fail point",
    "Know the boundaries of the safe triangle, the order of the intercostal neurovascular bundle (vein, artery, nerve) and why the drain goes over the upper border of the rib",
    "For tamponade, explain the physiology (steep pressure–volume curve, ventricular interdependence, pulsus paradoxus) and state clearly that the definitive treatment is surgical",
    "Quote the thoracotomy criteria for haemothorax, but add that physiology overrides the numbers; this shows judgement",
    "Be able to list at least six chest radiograph signs of blunt aortic injury and state that CT angiography is the investigation of choice",
    "In viva questions on flail chest, emphasise pulmonary contusion and analgesia rather than paradoxical movement, and mention the place of rib fixation",
    "For pericardial disease in Nigeria, mention tuberculosis and HIV, the investigations on pericardial fluid, and the place of pericardiectomy for constriction"
  ],

  commonMistakes: [
    "Delaying decompression of a tension pneumothorax to obtain a chest radiograph",
    "Leaving a needle decompression cannula as the definitive treatment instead of inserting a chest drain promptly",
    "Inserting a chest drain with a trocar, too low (below the fifth space) or under the rib, injuring the liver, spleen or intercostal vessels",
    "Inserting the chest drain through the wound of an open pneumothorax, or sealing a sucking wound on all four sides",
    "Clamping a bubbling chest drain during transfer or when the bottle is changed",
    "Relying on Beck triad and dismissing tamponade because the neck veins are flat in a bleeding patient",
    "Treating traumatic tamponade with repeated pericardiocentesis instead of surgical decompression when a surgeon is available",
    "Discharging an elderly patient with multiple rib fractures and poor analgesia because the radiograph shows no pneumothorax",
    "Excluding aortic injury on the basis of a normal supine chest radiograph in a high-energy deceleration injury",
    "Failing to look for oesophageal and diaphragmatic injury in transmediastinal and left thoracoabdominal penetrating wounds"
  ],

  references: [
    "American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.",
    "O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Feliciano DV, Mattox KL, Moore EE, editors. Trauma. 9th ed. New York: McGraw Hill; 2021.",
    "Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.",
    "Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159–173.",
    "Clancy K, Velopulos C, Bilaniuk JW, et al. Screening for blunt cardiac injury: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S301–S306.",
    "Kasotakis G, Hasenboehler EA, Streib EW, et al. Operative fixation of rib fractures after blunt trauma: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2017;82(3):618–626.",
    "Bulger EM, Arneson MA, Mock CN, Jurkovich GJ. Rib fractures in the elderly. J Trauma. 2000;48(6):1040–1046.",
    "Lee WA, Matsumura JS, Mitchell RS, et al. Endovascular repair of traumatic thoracic aortic injury: clinical practice guidelines of the Society for Vascular Surgery. J Vasc Surg. 2011;53(1):187–192.",
    "Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921–2964.",
    "Mayosi BM, Ntsekhe M, Bosch J, et al. Prednisolone and Mycobacterium indicus pranii in tuberculous pericarditis. N Engl J Med. 2014;371(12):1121–1130.",
    "Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1–s42."
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: "A 26-year-old man is brought in 20 minutes after a stab wound just left of the sternum in the fourth intercostal space. Pulse 132/min, BP 80/56 mmHg, neck veins distended, breath sounds equal on both sides. Bedside ultrasound shows pericardial fluid with right ventricular diastolic collapse. A general surgeon is present and the theatre is free. What is the most appropriate next step?",
      options: [
        "Ultrasound-guided pericardiocentesis in the resuscitation room, then observation",
        "Insertion of a left chest drain and reassessment",
        "Immediate transfer to theatre for median sternotomy and repair of the cardiac wound",
        "CT angiography of the chest to define the injury",
        "Subxiphoid pericardial window under local anaesthesia to confirm the diagnosis"
      ],
      correctAnswer: 2,
      explanation: "This is traumatic tamponade from a penetrating cardiac wound in a shocked patient, and a surgeon and theatre are available, so the definitive treatment is surgical decompression and repair, usually by sternotomy. Pericardiocentesis is a temporising measure only and often fails with clotted blood. A chest drain treats a haemothorax he does not have. CT would delay surgery in an unstable patient. A diagnostic window is for stable patients with diagnostic doubt; here the diagnosis is already confirmed."
    },
    {
      id: 'q2',
      question: "A 34-year-old motorcyclist arrives with severe respiratory distress after a crash. SpO2 is 82% on oxygen, pulse 140/min, BP 76/40 mmHg. The right chest is hyper-resonant with absent breath sounds, the neck veins are distended and the trachea is deviated to the left. What should be done first?",
      options: [
        "Immediate decompression of the right chest by needle or finger thoracostomy",
        "Portable chest radiograph to confirm the diagnosis",
        "Endotracheal intubation and positive-pressure ventilation",
        "Pericardiocentesis",
        "Rapid infusion of 2 litres of warmed crystalloid"
      ],
      correctAnswer: 0,
      explanation: "The signs of tension pneumothorax are present and the diagnosis is clinical, so the chest must be decompressed at once, followed by a chest drain. Waiting for a radiograph is a recognised cause of preventable death. Intubating and ventilating before decompression would worsen the tension and could precipitate arrest. Pericardiocentesis is wrong because the breath sounds and percussion localise the problem to the pleura. Fluid will not relieve obstructive shock."
    },
    {
      id: 'q3',
      question: "A house officer is inserting a chest drain for a traumatic haemopneumothorax in an adult. Which technique is the safest?",
      options: [
        "Insertion through the second intercostal space in the midclavicular line using a trocar",
        "Insertion through the seventh intercostal space in the posterior axillary line, aiming downwards",
        "Insertion just below the lower border of the fifth rib by sharp dissection",
        "Insertion through the wound if a penetrating wound is present in the lateral chest wall",
        "Blunt dissection over the upper border of the sixth rib in the fifth space, anterior to the midaxillary line, with a finger sweep"
      ],
      correctAnswer: 4,
      explanation: "The drain should enter the safe triangle in the fifth intercostal space just anterior to the midaxillary line, passing over the upper border of the rib below to avoid the neurovascular bundle in the costal groove, with blunt dissection and a finger sweep. A trocar risks organ injury, and the second space is not used for drains in trauma. The seventh space risks entering the abdomen. Passing under the rib injures the intercostal vessels. Drains must not be placed through wounds."
    },
    {
      id: 'q4',
      question: "A 29-year-old man with a gunshot wound to the right chest has 1700 mL of blood drained immediately after chest drain insertion. After 2 units of blood, pulse is 128/min and BP 88/60 mmHg. What is the most appropriate management?",
      options: [
        "Insert a second chest drain and continue transfusion",
        "Urgent thoracotomy for control of haemorrhage",
        "Clamp the chest drain to tamponade the bleeding",
        "CT angiography of the chest to localise the bleeding vessel",
        "Observe hourly drainage for four hours before deciding"
      ],
      correctAnswer: 1,
      explanation: "An immediate drainage of more than 1500 mL with persisting haemodynamic instability meets the criteria for urgent thoracotomy for massive haemothorax. A second drain will not control bleeding from a systemic vessel. Clamping the drain may cause tension physiology and only hides ongoing haemorrhage. CT in an unstable patient risks arrest in the scanner. Waiting for 2–4 hours of hourly drainage applies to stable patients with ongoing moderate losses, not to a patient who is shocked now."
    },
    {
      id: 'q5',
      question: "A 72-year-old woman fell down stairs and has fractures of the left 5th to 8th ribs without pneumothorax. She is on warfarin for atrial fibrillation. She says she is comfortable lying still but cannot cough. SpO2 is 93% on room air. What is the best plan?",
      options: [
        "Discharge with oral codeine and paracetamol and review in clinic in one week",
        "Admit to a general ward with intramuscular pethidine as required",
        "Elective intubation and ventilation to splint the chest wall",
        "Admit to high dependency, give multimodal analgesia with a regional technique such as a serratus anterior or erector spinae plane block, and start physiotherapy",
        "Arrange surgical rib fixation within 24 hours as the first-line treatment"
      ],
      correctAnswer: 3,
      explanation: "Elderly patients with several rib fractures have a high risk of pneumonia and death, and inability to cough shows inadequate analgesia. High-dependency care with multimodal and regional analgesia is appropriate; fascial plane blocks are suitable despite anticoagulation, when an epidural would be contraindicated. Discharge is unsafe. Intermittent intramuscular pethidine gives poor analgesia. Prophylactic ventilation is not indicated. Rib fixation is reserved mainly for flail chest and selected cases, not routine first-line care."
    },
    {
      id: 'q6',
      question: "A 40-year-old driver has a flail segment of the right chest after a frontal crash. Despite oxygen and good analgesia, his SpO2 falls over 24 hours and CT shows extensive right lung opacification not confined to segments. What is the main cause of his hypoxia?",
      options: [
        "Pulmonary contusion of the underlying lung",
        "Paradoxical movement of the flail segment causing pendelluft",
        "Fat embolism from the rib fractures",
        "Tension pneumothorax",
        "Aspiration pneumonitis at the time of the crash"
      ],
      correctAnswer: 0,
      explanation: "In flail chest, the underlying pulmonary contusion is the main cause of hypoxia, worsening over the first 24–48 hours as oedema and inflammation increase, with non-segmental opacification on imaging. Pendelluft from paradoxical movement was the older explanation and contributes little. Fat embolism usually follows long bone fractures and produces diffuse bilateral changes. A tension pneumothorax would be obvious on CT and examination. Aspiration typically affects dependent segments and is less likely after this mechanism."
    },
    {
      id: 'q7',
      question: "A 25-year-old man has a 5 cm open wound of the left lateral chest wall from a machete attack. Air is heard moving through the wound on inspiration and he is breathless. What is the correct immediate management?",
      options: [
        "Suture the wound closed in the emergency room",
        "Seal the wound with an occlusive dressing taped on all four sides",
        "Apply a three-sided occlusive dressing and insert a chest drain through a separate incision",
        "Insert a chest drain through the wound",
        "Leave the wound open and give high-flow oxygen only"
      ],
      correctAnswer: 2,
      explanation: "A sucking chest wound larger than about two-thirds of the tracheal diameter is an open pneumothorax. A dressing sealed on three sides acts as a flutter valve, and a chest drain is placed through a separate site in the safe triangle. Suturing or sealing on four sides without a drain can create a tension pneumothorax. Placing a drain through the contaminated wound risks infection and malposition. Oxygen alone does not correct the ventilatory failure."
    },
    {
      id: 'q8',
      question: "A 45-year-old man was the driver in a high-speed head-on collision. He is stable. The erect chest radiograph shows a mediastinal width of 9.5 cm, loss of the aortic knob and deviation of the nasogastric tube to the right. What is the most appropriate investigation?",
      options: [
        "Repeat chest radiograph in six hours",
        "Barium swallow",
        "Bronchoscopy",
        "Transthoracic echocardiography",
        "CT angiography of the chest"
      ],
      correctAnswer: 4,
      explanation: "A widened mediastinum, loss of the aortic knob and rightward deviation of the nasogastric tube after deceleration strongly suggest blunt aortic injury, and CT angiography is the investigation of choice in a stable patient. Waiting for a repeat radiograph risks free rupture. Barium swallow investigates the oesophagus and bronchoscopy the airway, neither of which is suggested here. Transthoracic echocardiography views the isthmus poorly; transoesophageal echocardiography is the alternative for unstable patients in theatre."
    },
    {
      id: 'q9',
      question: "A 50-year-old man with a confirmed contained blunt injury of the aortic isthmus on CT has a pulse of 110/min and BP 160/95 mmHg. He has no other bleeding injury. Endovascular repair is available the next morning. What should be done meanwhile?",
      options: [
        "Give intravenous fluids to keep systolic BP above 140 mmHg",
        "Start heparin infusion to prevent thrombosis of the false lumen",
        "Perform immediate open repair through a median sternotomy",
        "Start anti-impulse therapy with a short-acting beta-blocker such as esmolol to reduce heart rate and systolic pressure",
        "Insert a left chest drain prophylactically"
      ],
      correctAnswer: 3,
      explanation: "While awaiting repair of a contained aortic injury, heart rate and blood pressure are lowered with a short-acting beta-blocker first, then a vasodilator if needed, to reduce shear stress, provided there is no other bleeding. Raising the pressure increases the risk of rupture. Systemic heparin is dangerous in a trauma patient. Open repair of the isthmus is through a left posterolateral thoracotomy, not a sternotomy, and endovascular repair is preferred when available. There is no indication for a chest drain."
    },
    {
      id: 'q10',
      question: "A 30-year-old woman is struck on the anterior chest by a steering wheel. She is stable. ECG shows sinus rhythm with no abnormality, and troponin I is within normal limits. A non-displaced sternal fracture is seen. What is the most appropriate statement about blunt cardiac injury?",
      options: [
        "She needs 48 hours of continuous ECG monitoring because of the sternal fracture",
        "Significant blunt cardiac injury is effectively excluded by the normal ECG and troponin I",
        "Transthoracic echocardiography is mandatory before discharge",
        "Coronary angiography should be arranged to exclude dissection",
        "Serial creatine kinase measurements are needed for 24 hours"
      ],
      correctAnswer: 1,
      explanation: "The EAST guideline states that a normal ECG combined with a normal troponin I effectively rules out significant blunt cardiac injury. A sternal fracture alone does not predict cardiac injury and does not mandate monitoring. Echocardiography is reserved for unstable patients or unexplained arrhythmias. Angiography is not a screening test. Creatine kinase is non-specific in trauma because of skeletal muscle injury and has no place in screening."
    },
    {
      id: 'q11',
      question: "A 22-year-old man has a right pneumothorax after a fall. A 28 Fr chest drain is correctly placed but there is continuous vigorous bubbling, increasing subcutaneous emphysema and the lung remains collapsed on the radiograph. What is the most likely diagnosis?",
      options: [
        "Blocked chest drain",
        "Tracheobronchial injury",
        "Oesophageal perforation",
        "Diaphragmatic rupture",
        "Drain side hole lying in the subcutaneous tissue"
      ],
      correctAnswer: 1,
      explanation: "A large continuous air leak with a lung that fails to re-expand despite a correctly positioned, functioning drain, together with spreading surgical emphysema, suggests a major bronchial injury; bronchoscopy is the diagnostic test. A blocked drain would not bubble. Oesophageal perforation causes mediastinitis and contamination rather than a massive air leak. Diaphragmatic rupture produces viscera in the chest. A side hole outside the chest causes emphysema but the lung would still expand once the tube is properly placed."
    },
    {
      id: 'q12',
      question: "A 31-year-old man is stabbed in the left parasternal region and arrives with a pulse of 92/min and BP 124/78 mmHg. Breath sounds are normal and the chest radiograph is normal. Pericardial ultrasound is equivocal because of poor windows. What is the most appropriate next step?",
      options: [
        "Discharge with oral antibiotics and wound dressing",
        "Emergency department resuscitative thoracotomy",
        "Blind pericardiocentesis to aspirate any blood",
        "Admission for observation without further investigation",
        "Subxiphoid pericardial window in theatre with preparation for sternotomy"
      ],
      correctAnswer: 4,
      explanation: "A stable patient with a wound in the cardiac box and an equivocal pericardial ultrasound needs a definitive answer, and a subxiphoid window under general anaesthesia, with the chest prepared for sternotomy, provides it. Discharge or observation alone risks missing a cardiac injury that later decompensates. Resuscitative thoracotomy is for patients in or near arrest. Blind pericardiocentesis has a high false-negative rate with clotted blood and risks injury to the heart."
    },
    {
      id: 'q13',
      question: "A 19-year-old man with a stab wound to the left chest loses his pulse in the emergency room, 3 minutes after arrival with a measurable blood pressure. The monitor shows organised electrical activity. A surgeon is present. What is the most appropriate action?",
      options: [
        "Left anterolateral resuscitative thoracotomy with pericardiotomy",
        "Continue closed chest compressions and give adrenaline for 20 minutes",
        "Bilateral needle decompression and declare death if no response",
        "Pericardiocentesis followed by external compressions",
        "Transfer to the CT scanner to identify the injury"
      ],
      correctAnswer: 0,
      explanation: "Penetrating thoracic injury with loss of pulse after witnessed signs of life is the strongest indication for resuscitative thoracotomy, which allows release of tamponade, control of cardiac bleeding and internal massage. Closed chest compressions are ineffective in tamponade and hypovolaemia. Bilateral decompression is reasonable as part of arrest management but does not address tamponade and should not end the resuscitation. Pericardiocentesis is unreliable in clotted haemopericardium. CT is inappropriate in arrest."
    },
    {
      id: 'q14',
      question: "During a resuscitative thoracotomy, the surgeon opens the pericardium to relieve tamponade. Which approach to the pericardium is correct?",
      options: [
        "A transverse incision across the front of the heart just above the diaphragm extending to both phrenic nerves",
        "A longitudinal incision posterior to the phrenic nerve",
        "Needle aspiration through the intact pericardium to avoid opening it",
        "A longitudinal incision anterior to and parallel with the phrenic nerve",
        "Incision only after the descending aorta has been cross-clamped"
      ],
      correctAnswer: 3,
      explanation: "The pericardium is opened longitudinally anterior to and parallel with the phrenic nerve, which runs on its lateral surface, so that the nerve is preserved. A transverse incision or one posterior to the nerve risks dividing it and paralysing the hemidiaphragm. Needle aspiration is unreliable when blood has clotted and wastes time in arrest. Relief of tamponade is the priority and should not wait for aortic cross-clamping, which is performed afterwards if needed."
    },
    {
      id: 'q15',
      question: "A 38-year-old man is punched forcefully in the epigastrium after a heavy meal and develops severe chest pain. Twelve hours later he is febrile and tachycardic. Chest radiograph shows a left pleural effusion and pneumomediastinum but no rib fracture. A chest drain yields cloudy fluid with food particles. What is the most likely diagnosis?",
      options: [
        "Left main bronchus rupture",
        "Traumatic diaphragmatic rupture with herniated colon",
        "Oesophageal perforation",
        "Infected haemothorax",
        "Chylothorax from thoracic duct injury"
      ],
      correctAnswer: 2,
      explanation: "A forceful blow to the epigastrium can expel gastric contents against a closed glottis and rupture the oesophagus. Pneumomediastinum, a left pleural collection without rib fracture and food particles in the drain are classic. Bronchial rupture causes a large air leak, not food in the drain. Colonic herniation would show bowel loops in the chest and faeculent rather than food content. An infected haemothorax would not contain food. Chyle is milky and rich in triglycerides."
    },
    {
      id: 'q16',
      question: "A 27-year-old man has a stab wound in the left seventh intercostal space in the anterior axillary line. He is stable, abdominal examination is benign, and the chest radiograph and CT are normal. What is the most appropriate way to exclude a diaphragmatic injury?",
      options: [
        "Repeat chest radiograph in 24 hours",
        "Contrast swallow",
        "Ultrasound of the abdomen",
        "Diagnostic laparoscopy",
        "Discharge with advice to return if breathless"
      ],
      correctAnswer: 3,
      explanation: "Left thoracoabdominal stab wounds frequently cause small diaphragmatic holes that are invisible on radiographs and CT; if missed they can present later with strangulated herniation. Diagnostic laparoscopy (or thoracoscopy) is the most accurate way to detect and repair them in a stable patient. Repeat radiographs and ultrasound are insensitive. A contrast swallow assesses the oesophagus. Discharge risks a late, potentially fatal visceral herniation."
    },
    {
      id: 'q17',
      question: "A 32-year-old HIV-positive woman on antiretroviral therapy presents with three months of fever, weight loss and breathlessness. Pulse 118/min, BP 90/70 mmHg with pulsus paradoxus, raised JVP. Echocardiography shows a large pericardial effusion with right atrial collapse. What is the most appropriate management?",
      options: [
        "Drain the effusion (pericardiocentesis or subxiphoid window), send fluid for Xpert MTB/RIF, culture and cytology, and start appropriate treatment",
        "Start high-dose prednisolone and observe the effusion",
        "Start diuretics for heart failure",
        "Arrange urgent pericardiectomy",
        "Begin empirical anti-tuberculous therapy and avoid drainage"
      ],
      correctAnswer: 0,
      explanation: "This patient has tamponade, most likely from tuberculous pericarditis given the setting and HIV infection, so the effusion must be drained both to relieve tamponade and to obtain fluid for diagnosis. Corticosteroids are not advised in HIV-positive patients, given the cancer signal in the IMPI trial, and would not relieve tamponade. Diuretics reduce preload and can precipitate collapse. Pericardiectomy is for constriction, not an acute effusion. Treatment without drainage leaves the tamponade untreated."
    },
    {
      id: 'q18',
      question: "A 45-year-old man treated for tuberculous pericarditis two years ago now has gross ascites, a raised JVP that rises on inspiration, hepatomegaly and an early diastolic sound. CT shows a thickened, partly calcified pericardium. What is the definitive treatment?",
      options: [
        "Repeat pericardiocentesis",
        "Subxiphoid pericardial window",
        "Pericardiectomy",
        "Long-term diuretics alone",
        "Repeat six-month course of anti-tuberculous therapy"
      ],
      correctAnswer: 2,
      explanation: "The features (raised JVP with Kussmaul sign, pericardial knock, ascites out of proportion and a thickened calcified pericardium after tuberculosis) indicate chronic constrictive pericarditis, for which pericardiectomy is the definitive treatment. There is no effusion to aspirate, and a window does not free the constricted heart. Diuretics relieve congestion only temporarily and cannot reverse constriction. A repeat course of anti-tuberculous treatment is not indicated without evidence of active disease."
    },
    {
      id: 'q19',
      question: "A 4-year-old child is run over by a slow-moving car. There is no external chest bruising and no rib fracture on radiograph, but she is hypoxic, and there is patchy opacification of the right lung. Which statement best explains the findings?",
      options: [
        "Absence of rib fractures excludes significant intrathoracic injury in children",
        "The findings are most likely from aspiration and need antibiotics only",
        "A tension pneumothorax is the likely cause and needs drainage at the fifth space",
        "The mediastinum is fixed in children, so contusion is uncommon",
        "The compliant paediatric chest wall allows pulmonary contusion without rib fracture"
      ],
      correctAnswer: 4,
      explanation: "Children have compliant chest walls that transmit energy to the lung without breaking ribs, so pulmonary contusion without rib fracture is typical, and the absence of fractures does not exclude serious injury. Aspiration is less likely with this mechanism and antibiotics alone miss the point. Nothing here indicates tension pneumothorax. The paediatric mediastinum is mobile, not fixed, which is why tension develops quickly in children; this does not make contusion uncommon."
    },
    {
      id: 'q20',
      question: "A woman at 32 weeks of gestation has a left haemopneumothorax after a road crash. She is stable on oxygen. Where should the chest drain be inserted?",
      options: [
        "The second intercostal space in the midclavicular line",
        "One or two intercostal spaces higher than the usual fifth space, anterior to the midaxillary line",
        "The seventh intercostal space in the posterior axillary line",
        "Through the subxiphoid route",
        "The usual fifth space, but aimed downwards towards the diaphragm"
      ],
      correctAnswer: 1,
      explanation: "In late pregnancy the gravid uterus elevates the diaphragm, so the drain should be inserted one or two spaces above the usual site to avoid entering the abdomen. The second space in the midclavicular line is used for needle decompression in children, not drains for haemothorax, and risks the internal thoracic vessels if medial. The seventh space and a downward direction both risk abdominal injury. A subxiphoid approach accesses the pericardium, not the pleura."
    },
    {
      id: 'q21',
      question: "A 28-year-old man had a right chest drain for a traumatic haemothorax five days ago. The drain has stopped draining, he is afebrile, and CT shows about 600 mL of clotted blood in the posterior right chest with partial lung collapse. Thoracoscopic surgery is available. What is the best management?",
      options: [
        "Remove the drain and repeat the radiograph in a month",
        "Insert a second chest drain at the same site",
        "Start a six-week course of antibiotics",
        "Thoracotomy and decortication immediately",
        "Video-assisted thoracoscopic evacuation of the retained haemothorax"
      ],
      correctAnswer: 4,
      explanation: "A significant retained haemothorax within the first week is best treated by early VATS evacuation, which reduces the risk of empyema and fibrothorax and avoids later thoracotomy. Removing the drain and waiting leaves clot that may become infected or organise. A second tube rarely clears clotted blood. Prolonged antibiotics do not remove the collection. Formal decortication by thoracotomy is for established fibrothorax or empyema and is more invasive than needed at this stage."
    },
    {
      id: 'q22',
      question: "In a patient with suspected cardiac tamponade after a stab wound, the anaesthetist plans to induce anaesthesia in the anaesthetic room before the surgeon arrives. What is the main danger?",
      options: [
        "Malignant hyperthermia from volatile agents",
        "Aspiration of gastric contents into the pericardium",
        "Cardiac arrest from loss of sympathetic tone and reduced venous return with positive-pressure ventilation",
        "Tension pneumothorax from high airway pressures",
        "Hyperkalaemia from suxamethonium in trauma"
      ],
      correctAnswer: 2,
      explanation: "Patients with tamponade depend on high venous pressure and intense sympathetic drive to fill the compressed heart. Induction agents remove sympathetic tone and positive-pressure ventilation lowers venous return, which can cause immediate arrest, so induction should occur only when the patient is prepped and the surgeon is ready to open the chest. Malignant hyperthermia is rare and unrelated. Gastric contents cannot reach the pericardium. Tension is not the main risk. Suxamethonium hyperkalaemia is a later problem in burns and denervation."
    },
    {
      id: 'q23',
      question: "A 33-year-old man has a stab wound to the left chest. After chest drain insertion, the drainage is 400 mL and then 50 mL per hour. He remains stable, but a repeat ultrasound now shows a moderate pericardial effusion that was absent on arrival. What does this sequence suggest?",
      options: [
        "A reactive serous effusion that can be ignored",
        "A cardiac or pericardial injury whose bleeding initially decompressed into the pleura and now accumulates in the pericardium",
        "Re-expansion pulmonary oedema",
        "A false-positive scan caused by the chest drain",
        "Post-pericardiotomy syndrome"
      ],
      correctAnswer: 1,
      explanation: "A pericardial wound may initially drain freely into the pleural cavity, giving a negative first pericardial scan, and then seal with clot so that blood accumulates in the pericardium. A new effusion after a penetrating wound indicates cardiac injury until proved otherwise and needs surgical exploration. A reactive effusion would not appear so quickly. Re-expansion oedema affects the lung. A chest drain does not create pericardial fluid. Post-pericardiotomy syndrome follows surgery on the pericardium days to weeks later."
    },
    {
      id: 'q24',
      question: "A rural hospital receives a man with a massive right haemothorax after a stab wound. Only one unit of blood is available, and the surgeon is preparing for thoracotomy. Which measure is most useful to support his circulation?",
      options: [
        "Autotransfusion of blood collected from the chest drain, using a sterile collection system with filter and anticoagulant",
        "Clamping the chest drain to reduce blood loss",
        "Infusion of 4 litres of crystalloid before surgery",
        "Pericardiocentesis to improve cardiac filling",
        "Delaying surgery until more donor blood arrives"
      ],
      correctAnswer: 0,
      explanation: "Blood from an uncontaminated haemothorax can be collected and reinfused, which is a valuable strategy when donor blood is scarce. Clamping the drain hides bleeding and may cause tension. Large-volume crystalloid dilutes clotting factors and worsens coagulopathy and acidosis. Pericardiocentesis is irrelevant without tamponade. Delaying haemorrhage control while waiting for blood allows the patient to exsanguinate; surgery should proceed while resuscitation continues."
    },
    {
      id: 'q25',
      question: "A 6-year-old child presents with fever, tachycardia and breathlessness three weeks after a staphylococcal thigh abscess. Echocardiography shows a large loculated pericardial effusion with features of tamponade. Needle aspiration yields only a few millilitres of thick pus. What is the most appropriate management?",
      options: [
        "Repeat needle aspirations daily",
        "Oral antibiotics and outpatient review",
        "Corticosteroids to reduce pericardial inflammation",
        "Surgical drainage through a subxiphoid pericardial window with a drain, plus intravenous antistaphylococcal antibiotics",
        "Pericardiectomy only after the infection has fully resolved"
      ],
      correctAnswer: 3,
      explanation: "Purulent pericarditis is a surgical emergency. Thick, loculated pus is not adequately drained by needle, so open drainage through a subxiphoid window with a drain is needed, combined with intravenous antibiotics covering Staphylococcus aureus. Repeated aspiration fails with loculated pus. Oral antibiotics and outpatient care are unsafe in a child with tamponade. Steroids do not treat infection. Deferring all drainage until infection resolves leaves tamponade untreated; pericardiectomy may later be needed for recurrence or constriction."
    }
  ]
};

export default article;
