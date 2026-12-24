import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Chest Trauma: Emergency Assessment and Management`,

  overview: `Chest injury is one of the commonest reasons an injured patient dies, and one of the commonest reasons an injured patient who should have lived dies. About a quarter of trauma deaths worldwide are attributed directly to thoracic injury, and chest injury contributes to many more deaths in patients with multiple injuries. Yet the striking fact that every trainee must hold on to is this: **most chest injuries are treated without a thoracotomy**. The great majority of patients who reach hospital alive need nothing more than oxygen, good analgesia, a correctly placed chest drain and careful observation. Fewer than about one in ten patients with blunt chest trauma, and somewhere between 15% and 30% of those with penetrating chest trauma, need an operation on the chest.

The deaths that occur are therefore often preventable. Tension pneumothorax is decompressed too late; a massive haemothorax is drained in a patient with no blood available; cardiac tamponade is missed because the neck veins are flat in a hypovolaemic patient; an elderly man with four broken ribs is sent home with oral paracetamol and returns three days later with pneumonia and respiratory failure. Each of these failures is a failure of a systematic approach, not of advanced technology.

This lecture is written for final-year students on the advanced surgery posting (Surgery 4) and for senior residents preparing for the Part II fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It follows the structure of the Advanced Trauma Life Support (ATLS) approach. It begins with epidemiology and the applied anatomy and physiology of the chest, then classifies chest injuries by mechanism and by threat to life. It works through the primary survey and the immediately life-threatening injuries (airway obstruction, tension pneumothorax, open pneumothorax, massive haemothorax, cardiac tamponade and flail chest with severe contusion), the investigations and their interpretation, the procedures every surgeon must master (needle and finger decompression and tube thoracostomy), and then the potentially life-threatening injuries found in the secondary survey: simple pneumothorax and haemothorax, rib fractures and flail chest, pulmonary contusion, blunt cardiac injury, blunt aortic injury, tracheobronchial, oesophageal and diaphragmatic injury. It closes with the indications for and conduct of thoracotomy, including resuscitative thoracotomy in the emergency department, complications, special groups and practice in a resource-limited hospital such as ours.

Abdominal trauma, head injury and the general principles of the trauma primary survey have their own articles in this library; they are referred to here only where they change the management of the chest.`,

  learningObjectives: [
    `Describe the epidemiology and mechanisms of blunt and penetrating chest trauma, and explain why most chest injuries need only a chest drain and supportive care.`,
    `Apply the applied anatomy of the chest wall, pleura, mediastinum and diaphragm to the safe performance of needle decompression, finger thoracostomy and tube thoracostomy.`,
    `Recognise and immediately treat the life-threatening chest injuries of the primary survey: airway obstruction, tension pneumothorax, open pneumothorax, massive haemothorax, cardiac tamponade and flail chest with pulmonary contusion.`,
    `Select and interpret investigations in chest trauma, including the supine chest radiograph, extended FAST, CT angiography, ECG, troponin, arterial blood gas and bronchoscopy.`,
    `Manage rib fractures and flail chest with multimodal analgesia and regional anaesthesia, and state the current place of surgical stabilisation of rib fractures.`,
    `Diagnose and outline the management of blunt cardiac injury, penetrating cardiac injury, blunt thoracic aortic injury, and tracheobronchial, oesophageal and diaphragmatic injuries.`,
    `State the indications for urgent thoracotomy and for resuscitative (emergency department) thoracotomy, and describe the incisions and immediate manoeuvres used.`,
    `Adapt the management of chest trauma to children, the elderly, pregnant women and to a hospital with limited imaging, blood and intensive care.`,
  ],

  sections: [
    {
      title: `Introduction, Definitions and Epidemiology`,
      content: `**Chest (thoracic) trauma** is injury to the chest wall, pleura, lungs, airways, heart, great vessels, oesophagus or diaphragm caused by external energy. It is broadly divided by mechanism into **blunt** trauma, in which energy is transferred over a wide area without breach of the skin into the pleura (road traffic crashes, falls, assaults, crush), and **penetrating** trauma, in which an object enters the chest (stab wounds, gunshot wounds, impalement, blast fragments). A third group, **blast injury**, combines primary blast (pressure wave), secondary (fragments), tertiary (the patient thrown against objects) and quaternary (burns, inhalation) effects.

Chest injury rarely occurs alone in blunt trauma. Most patients with significant blunt chest injury also have head, abdominal, pelvic or limb injuries, and the chest injury frequently decides whether the patient survives the next 72 hours through its effect on oxygenation.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Injury kills more than four million people a year, and the burden falls disproportionately on low- and middle-income countries. Thoracic trauma is directly responsible for about 20–25% of trauma deaths in published series from high-income countries. Deaths cluster in three periods:

- **Immediate deaths** (at the scene, within minutes): rupture of the heart, aorta or great vessels, and major airway disruption. Few of these patients can be saved, and prevention (road safety, seat belts, violence reduction) is the only real treatment.
- **Early deaths** (minutes to hours): tension pneumothorax, cardiac tamponade, massive haemothorax, airway obstruction and hypoxia from flail chest and contusion. These are the deaths that a good primary survey prevents.
- **Late deaths** (days to weeks): pneumonia, acute respiratory distress syndrome, sepsis, empyema and multiorgan failure, particularly in the elderly with rib fractures.

The figure quoted in ATLS is that fewer than 10% of blunt chest injuries and only 15–30% of penetrating chest injuries require operative intervention. The rest are managed with simple procedures that any trained doctor can perform.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Hospital series from teaching hospitals across Nigeria, including those in the south-east, consistently describe a similar pattern, although exact figures vary between centres and should be read from the individual studies rather than generalised:

- Patients are mostly young men in their economically productive years.
- **Road traffic crashes** (including motorcycle and tricycle crashes, and pedestrians struck by vehicles) are the leading cause of blunt chest injury.
- **Penetrating injury** from stab wounds, machete cuts and gunshot wounds (armed robbery, communal clashes, insurgency and kidnapping) forms a substantial and, in some regions, growing proportion.
- Most patients are treated with tube thoracostomy alone, and thoracotomy rates are low.
- **Late presentation** is common, because of distance, lack of organised prehospital care, cost and first contact with traditional or unqualified practitioners. Patients therefore arrive with clotted haemothorax, established empyema, infected wounds and pneumonia far more often than in high-income settings.

These realities shape practice: the surgeon must be expert in clinical diagnosis, in chest drains and their complications, and in the management of retained haemothorax and empyema, while making good use of ultrasound where CT is not immediately available.`,
        },
        {
          title: `Mechanisms of injury`,
          content: `| Mechanism | Typical scenario | Injuries to anticipate |
|---|---|---|
| Direct blow | Assault, steering wheel, fall onto object | Rib and sternal fractures, contusion, pneumothorax, blunt cardiac injury |
| Rapid deceleration | High-speed crash, fall from height | Blunt thoracic aortic injury, tracheobronchial tear, pulmonary laceration |
| Compression or crush | Pinned under vehicle, building collapse, crowd crush | Flail chest, traumatic asphyxia, cardiac rupture |
| Low-energy penetration | Stab, machete | Pneumothorax, haemothorax, cardiac wound if in the "cardiac box" |
| High-energy penetration | Rifle or military gunshot | Extensive cavitation, transmediastinal injury, chest wall loss |
| Blast | Explosive devices | Blast lung, air embolism, fragment wounds, burns |

The **cardiac box** (precordial box) is the area bounded by the clavicles above, the costal margins below and the midclavicular lines on each side. Any penetrating wound in this area, and any transmediastinal gunshot track, must be assumed to have injured the heart or great vessels until proven otherwise. The **thoracoabdominal region** (below the nipple line anteriorly, below the tip of the scapula posteriorly, and above the costal margin) carries a high risk of diaphragmatic and intra-abdominal injury, because the diaphragm can rise to the fourth or fifth intercostal space in full expiration.`,
        },
      ],
    },
    {
      title: `Applied Anatomy, Physiology and Classification`,
      content: `Good emergency chest surgery is applied anatomy. Almost every complication of needle decompression and chest drain insertion comes from ignoring a landmark. Once the anatomy and physiology are clear, the classification of chest injuries follows naturally from the structures injured and the way they kill.`,
      subsections: [
        {
          title: `Chest wall and intercostal bundle`,
          content: `The bony thorax consists of 12 pairs of ribs, the sternum and the thoracic vertebrae. Ribs 1–3 are short, thick and protected by the shoulder girdle, so fracture of these ribs (and of the scapula) indicates high energy and should prompt a search for great vessel and brachial plexus injury. Ribs 4–9 are the ribs most commonly fractured. Fractures of the lower ribs (9–12) should raise suspicion of liver, spleen or kidney injury.

The **intercostal neurovascular bundle** (vein, artery and nerve from above downwards: "VAN") runs in the costal groove along the **inferior border** of each rib, between the internal and innermost intercostal muscles. All instruments entering the pleura must therefore pass immediately **over the upper border of the rib below**. The internal thoracic (internal mammary) artery runs vertically about 1–2 cm lateral to the sternal edge; needles placed too medially in the second intercostal space can injure it.

The **safe triangle** for chest drain insertion is bounded by:

- the lateral border of pectoralis major anteriorly,
- the anterior border of latissimus dorsi posteriorly,
- a horizontal line at the level of the nipple (approximately the fifth intercostal space) inferiorly,
- with the apex just below the axilla.

Within this triangle the chest wall is thin, there are no major vessels or thick muscles to traverse. The long thoracic nerve runs on serratus anterior close to the midaxillary line, so the incision should stay just anterior to that line.`,
        },
        {
          title: `Pleura, mediastinum and diaphragm`,
          content: `Each pleural cavity in an adult can hold well over 2–3 litres of blood, which is why a patient can exsanguinate into one hemithorax with little external evidence. The two pleural cavities are usually separate, but the anterior mediastinal reflections lie close together behind the sternum.

The **mediastinum** contains the heart in its fibrous pericardium, the aorta and its arch vessels, the venae cavae, the trachea and main bronchi, the oesophagus and the thoracic duct. The adult fibrous pericardium is relatively inelastic: as little as 100–150 mL of blood accumulating acutely can cause tamponade, whereas a slowly accumulating effusion can reach a litre or more before compromising the circulation.

The **aorta** is fixed at three points: the aortic root, the ligamentum arteriosum at the isthmus (just distal to the left subclavian artery) and the diaphragmatic hiatus. In rapid deceleration the mobile arch and heart continue moving while the descending aorta is held, so shear stress concentrates at the **isthmus**, the site of most blunt aortic injuries seen in survivors.

The **diaphragm** rises to the fourth intercostal space anteriorly on the right and the fifth on the left in expiration. A drain inserted too low, or a knife entering below the nipple line, can therefore enter the abdomen.`,
        },
        {
          title: `Physiology: why chest injury kills`,
          content: `Chest injury kills through four interacting mechanisms:

1. **Hypoxia** from airway obstruction, collapse of lung (pneumothorax, haemothorax), ventilation–perfusion mismatch in contused lung, and hypoventilation from pain.
2. **Hypovolaemia** from bleeding into the pleura, mediastinum or chest wall.
3. **Obstructive shock** from tension pneumothorax (raised intrathoracic pressure reducing venous return, with mediastinal shift) or tamponade (impaired diastolic filling).
4. **Hypercarbia and acidosis** from inadequate ventilation, which worsen cardiac function and coagulopathy.

Normal ventilation depends on an intact, rigid chest wall, a functioning diaphragm and a sealed pleural space with negative pressure. A flail segment breaks the rigidity; an open wound breaks the seal; pain from fractured ribs stops the patient breathing deeply and coughing, leading to atelectasis, sputum retention and pneumonia. Contused lung leaks blood and fluid into alveoli and interstitium, increasing shunt, and the contusion characteristically worsens over the first 24–72 hours.

The physiology explains a crucial clinical point: **shock in chest trauma may be obstructive rather than hypovolaemic**. A hypotensive patient with distended neck veins has tension pneumothorax or tamponade until proven otherwise, and fluid alone will not save them.`,
        },
        {
          title: `Classification by threat to life`,
          content: `Chest injuries can be classified in several complementary ways. For clinical practice the most useful is the ATLS division into injuries found in the primary survey, which must be treated as soon as they are found, and those found in the secondary survey, which are potentially life-threatening but allow time for investigation.

| Primary survey: treat immediately | Secondary survey: potentially lethal |
|---|---|
| Airway obstruction | Simple pneumothorax |
| Tracheobronchial tree injury with airway compromise | Haemothorax (non-massive) |
| Tension pneumothorax | Flail chest without immediate respiratory failure |
| Open pneumothorax | Pulmonary contusion |
| Massive haemothorax | Blunt cardiac injury |
| Cardiac tamponade | Traumatic aortic disruption |
| Traumatic circulatory arrest | Traumatic diaphragmatic injury |
| Flail chest with respiratory failure (see note below) | Blunt oesophageal rupture |

The ATLS 10th edition lists flail chest and pulmonary contusion among the secondary survey injuries; earlier editions placed flail chest in the primary survey. In practice, a flail segment with severe contusion that is causing hypoxia or respiratory failure is treated under B, at once, whatever list it appears in.

Older teaching refers to the **"lethal six"** found in the primary survey and the **"hidden six"** found in the secondary survey. The labels are less important than the principle: some injuries kill in minutes and are diagnosed clinically, while others kill in hours or days and need active searching.`,
        },
        {
          title: `Classification by mechanism and anatomy`,
          content: `| Basis | Categories |
|---|---|
| Mechanism | Blunt, penetrating (low or high energy), blast, iatrogenic |
| Anatomical structure | Chest wall, pleural space, lung parenchyma, airway, heart, great vessels, oesophagus, diaphragm, thoracic duct |
| Pleural integrity | Closed (pleura intact to the outside) or open (communicating with the atmosphere) |
| Physiological effect | Ventilatory failure, hypovolaemic shock, obstructive shock |

For research and audit, injury severity is scored with the **Abbreviated Injury Scale (AIS)** for the thorax and the **Injury Severity Score (ISS)**. The American Association for the Surgery of Trauma (AAST) publishes organ injury scales for the chest wall, lung, heart, thoracic vessels, diaphragm and oesophagus. In the examination you should know that these scales exist and that they grade injuries from I (minor) to V or VI (most severe).`,
        },
      ],
    },
    {
      title: `The Primary Survey: Immediately Lethal Injuries`,
      content: `The primary survey follows the familiar sequence: catastrophic haemorrhage control, **A**irway with cervical spine protection, **B**reathing, **C**irculation, **D**isability, **E**xposure. The chest is assessed under A, B and C. The examination is clinical: **look** (respiratory rate, effort, symmetry, wounds, bruising such as a seat-belt mark, paradoxical movement, distended neck veins), **feel** (trachea, crepitus, tenderness, chest expansion), **percuss** and **listen**. Life-threatening findings are treated as they are found, without waiting for imaging.

All patients receive high-flow oxygen through a non-rebreathing mask with reservoir (15 L/min), continuous monitoring (pulse oximetry, ECG, blood pressure) and two large-bore intravenous cannulae, with blood taken for crossmatch.`,
      subsections: [
        {
          title: `Airway obstruction and laryngeal injury`,
          content: `Airway compromise in chest trauma arises from laryngeal fracture, tracheal transection, aspiration of blood or teeth, or posterior dislocation of the sternoclavicular joint compressing the trachea. Signs include hoarseness, stridor, subcutaneous emphysema in the neck and palpable laryngeal fracture.

Management is a secure definitive airway. Orotracheal intubation by the most experienced operator is preferred; in laryngeal fracture with an unintubatable airway, a surgical airway (tracheostomy rather than cricothyroidotomy if the larynx itself is fractured) is needed. A posteriorly dislocated sternoclavicular joint can be reduced by abducting and extending the shoulder with traction, pulling the medial clavicle forward with a towel clip if necessary, ideally with a cardiothoracic surgeon available.`,
        },
        {
          title: `Tension pneumothorax`,
          content: `Tension pneumothorax develops when a one-way valve allows air to enter the pleural space on each breath but not to leave. Intrapleural pressure rises, the lung collapses completely, the mediastinum is pushed to the opposite side, venous return falls and the patient develops obstructive shock. It is most common in patients on positive-pressure ventilation and in those with a lung laceration.

**Clinical features**

- Respiratory distress, tachypnoea, falling oxygen saturation
- Tachycardia and hypotension
- Absent or reduced breath sounds and hyper-resonance on the affected side
- Tracheal deviation away from the affected side (a late sign, and hard to detect)
- Distended neck veins (may be absent in hypovolaemia)
- In a ventilated patient: rising airway pressures and sudden haemodynamic collapse

**Tension pneumothorax is a clinical diagnosis.** Delaying decompression to obtain a chest radiograph is a classic cause of preventable death. Ultrasound, if immediately at hand, can confirm absence of lung sliding, but must not delay treatment.

**Immediate decompression**

- **Needle decompression**: ATLS 10th edition recommends, in adults, the **fourth or fifth intercostal space just anterior to the midaxillary line**, because the chest wall there is thinner and a standard 5 cm cannula more often reaches the pleura. The **second intercostal space in the midclavicular line** remains an acceptable alternative and is still the recommended site in children. A longer cannula (8 cm) is advisable in adults with a thick chest wall.
- **Finger thoracostomy** (simple thoracostomy): incision and blunt dissection into the pleura in the safe triangle, with a finger sweep, without a tube. It is more reliable than a needle and is the preferred method in ventilated patients, especially in prehospital and resuscitation settings.
- **Definitive treatment** is always a **chest drain** in the safe triangle, placed as soon as possible after decompression.

Needle decompression fails in a substantial proportion of adults because the cannula is too short, kinks or dislodges. If the patient does not improve, proceed to finger thoracostomy without delay.`,
        },
        {
          title: `Open pneumothorax`,
          content: `An open pneumothorax ("sucking chest wound") occurs when a chest wall defect remains open. If the defect is larger than about **two-thirds of the diameter of the trachea**, air passes preferentially through the wound (the path of least resistance) on each inspiration, the lung collapses and effective ventilation fails.

**Management**

1. High-flow oxygen.
2. Cover the defect with a sterile occlusive dressing taped on **three sides only**, creating a flutter valve that lets air escape on expiration but not enter on inspiration. Commercial vented chest seals serve the same purpose. Taping all four sides risks converting the wound into a tension pneumothorax.
3. Insert a chest drain through a **separate incision** away from the wound, as soon as possible.
4. Definitive closure of the wound, usually in theatre, with debridement; large defects may need muscle flaps or prosthetic reconstruction.

Intubation and positive-pressure ventilation also overcome the physiology of an open pneumothorax, but a drain is still required.`,
        },
        {
          title: `Massive haemothorax`,
          content: `Massive haemothorax is defined in ATLS as the rapid accumulation of **more than 1,500 mL of blood**, or one-third or more of the patient's blood volume, in the pleural cavity. It is most often caused by penetrating injury to systemic or hilar vessels (intercostal, internal thoracic, pulmonary hilum, great vessels) but can follow blunt trauma.

**Clinical features**: shock with absent breath sounds and **dullness to percussion** on the affected side. Neck veins are usually flat because of hypovolaemia, but may be distended if there is coexisting mediastinal compression or tension.

**Management**

1. Restore circulating volume with blood products in a balanced ratio, activating the massive transfusion protocol where one exists; give **tranexamic acid 1 g intravenously over 10 minutes, then 1 g over 8 hours**, if within 3 hours of injury (CRASH-2).
2. Insert a large-bore chest drain (ATLS suggests 28–32 Fr) in the safe triangle. Prepare an autotransfusion system if available.
3. Prepare for thoracotomy. Indications for urgent thoracotomy include an **initial drainage of 1,500 mL or more**, **continued drainage of more than 200 mL per hour for 2–4 hours**, a need for ongoing blood transfusion, and persistent haemodynamic instability.

The decision to operate is driven by the **patient's physiology**, not by drain volumes alone. A drain that stops draining in a patient who remains shocked may be clotted or malpositioned, and the haemothorax may still be accumulating.`,
        },
        {
          title: `Cardiac tamponade`,
          content: `Tamponade is compression of the heart by blood in the pericardial sac. It most often follows penetrating wounds in the cardiac box but also complicates blunt rupture of a cardiac chamber.

**Clinical features**

- **Beck's triad**: hypotension, distended neck veins and muffled heart sounds. The full triad is present in only a minority of patients; muffled sounds are hard to hear in a noisy resuscitation room, and neck veins may be flat if the patient is also hypovolaemic.
- **Pulsus paradoxus**: a fall in systolic pressure of more than 10 mmHg on inspiration.
- **Kussmaul's sign**: a rise in venous pressure on inspiration.
- Pulseless electrical activity in the absence of hypovolaemia or tension pneumothorax.

**Diagnosis**: the pericardial view of the **FAST** examination is highly sensitive and specific in experienced hands, but can be falsely negative when a pericardial wound decompresses into the pleura (a large left haemothorax may be the only clue). Echocardiography and a subxiphoid pericardial window are alternatives.

**Management**

- Fluids and blood buy minutes by raising filling pressure.
- **Definitive treatment is operative**: median sternotomy or left anterolateral thoracotomy, opening the pericardium, and repair of the cardiac wound.
- **Pericardiocentesis** (subxiphoid needle aspiration, ideally ultrasound-guided) is a temporising measure when a surgeon is not immediately available; clotted blood often cannot be aspirated, and the definitive operation must follow.`,
        },
        {
          title: `Traumatic circulatory arrest`,
          content: `Cardiac arrest after trauma differs from medical arrest. The reversible causes are hypoxia, hypovolaemia, tension pneumothorax and tamponade, and chest compressions are of limited value in an empty or compressed heart. The priorities are simultaneous treatment of reversible causes: secure the airway and oxygenate, decompress both pleural cavities (bilateral finger thoracostomies), control external haemorrhage and transfuse, and relieve tamponade. Resuscitative thoracotomy is considered in selected patients (see the section on operative management).`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations follow the primary survey and must never delay treatment of an immediately life-threatening injury. In the resuscitation room the essential adjuncts are pulse oximetry, ECG, arterial blood gas, chest radiograph and extended FAST. CT is reserved for the haemodynamically stable patient.`,
      subsections: [
        {
          title: `Chest radiograph`,
          content: `The supine anteroposterior chest radiograph is the first image in most injured patients. It is quick but insensitive: a supine pneumothorax collects anteriorly and may show only a **deep sulcus sign** or hyperlucency over the upper abdomen, and a supine haemothorax of several hundred millilitres may appear only as a diffuse haze over one hemithorax rather than a fluid level.

A systematic approach covers:

| Area | Look for |
|---|---|
| Tubes and lines | Position of endotracheal tube, nasogastric tube, chest drains |
| Airway | Tracheal deviation, air in mediastinum, "fallen lung" sign |
| Bones | Rib fractures (count them, including first and second ribs), clavicle, scapula, sternum, spine |
| Pleura | Pneumothorax, deep sulcus, haemothorax, haziness |
| Lungs | Contusion (patchy, non-segmental opacity), laceration, aspiration |
| Mediastinum | Width, aortic knuckle contour, pneumomediastinum, cardiac size |
| Diaphragm | Elevation, loss of contour, bowel or nasogastric tube in the chest |
| Soft tissues | Subcutaneous emphysema, foreign bodies (bullets, fragments) |

Radiographic signs suggesting **blunt thoracic aortic injury** include a widened mediastinum (above about 8 cm on a supine film, or a mediastinal-to-chest width ratio above 0.25), obliteration of the aortic knuckle, deviation of the trachea or nasogastric tube to the right, depression of the left main bronchus, a left apical cap, widened paratracheal stripes, and fractures of the first or second ribs or scapula. None is specific; a normal mediastinum on a supine film does not exclude aortic injury in a high-risk mechanism.`,
        },
        {
          title: `Extended FAST and thoracic ultrasound`,
          content: `**Extended focused assessment with sonography for trauma (eFAST)** adds bilateral anterior chest views for pneumothorax to the standard pericardial, hepatorenal, splenorenal and pelvic views. In skilled hands thoracic ultrasound is more sensitive than the supine chest radiograph for both pneumothorax and haemothorax.

- **Pneumothorax**: absence of lung sliding, absence of B-lines, and the **lung point** (the junction of sliding and non-sliding lung), which is highly specific. On M-mode the "barcode" (stratosphere) sign replaces the normal "seashore" sign.
- **Haemothorax**: anechoic or echogenic fluid above the diaphragm in the right and left upper quadrant views.
- **Pericardial fluid**: anechoic stripe between the heart and pericardium on the subxiphoid view; right ventricular diastolic collapse suggests tamponade.

Ultrasound is cheap, portable, repeatable and well suited to Nigerian practice where CT is not available out of hours. Its limitations are operator dependence, subcutaneous emphysema (which blocks the view), and false-negative pericardial views when the pericardium has decompressed into the pleura.`,
        },
        {
          title: `CT, ECG, blood tests and endoscopy`,
          content: `**Contrast-enhanced CT of the chest** (CT angiography) is the investigation of choice in the stable patient with significant blunt trauma. It detects occult pneumothorax and haemothorax, contusion, laceration, rib and spinal fractures, and is highly sensitive for blunt aortic injury, effectively replacing catheter aortography for diagnosis. In penetrating transmediastinal gunshot wounds in stable patients, CT defines the track and directs further tests.

**ECG**: performed in every patient with significant blunt chest trauma. Abnormalities suggesting blunt cardiac injury include unexplained sinus tachycardia, atrial fibrillation, ventricular ectopics, bundle branch block (especially right) and ST changes.

**Troponin**: combined with a normal ECG, a normal troponin I effectively excludes clinically significant blunt cardiac injury (Eastern Association for the Surgery of Trauma guideline).

**Arterial blood gas**: assesses oxygenation (PaO2/FiO2 ratio), ventilation (PaCO2) and perfusion (base deficit, lactate). A PaO2 below about 8 kPa (60 mmHg) on high-flow oxygen indicates the need for ventilatory support.

**Echocardiography**: for haemodynamic instability or arrhythmia after blunt trauma, to look for wall motion abnormality, valve injury, septal rupture or effusion.

**Bronchoscopy**: diagnoses tracheobronchial injury and is used for therapeutic toilet in sputum retention.

**Oesophagoscopy and contrast swallow**: used together to exclude oesophageal injury after transmediastinal penetrating trauma, because either alone may miss an injury.`,
        },
      ],
    },
    {
      title: `Procedures: Decompression and Tube Thoracostomy`,
      content: `Every surgical resident, and every final-year student who will soon work as a house officer in an emergency room, must be able to perform needle decompression and tube thoracostomy safely. Chest drain complications are common, and many are avoidable by following a consistent technique.`,
      subsections: [
        {
          title: `Indications for a chest drain in trauma`,
          content: `- Pneumothorax that is tension (after decompression), large, symptomatic or enlarging
- Any pneumothorax in a patient who needs positive-pressure ventilation or air transport, unless a carefully monitored observation policy for a small occult pneumothorax is in place
- Haemothorax visible on chest radiograph or more than a small rim on ultrasound
- Open pneumothorax (through a separate incision)
- After needle or finger decompression
- Traumatic arrest, as part of bilateral decompression

Relative contraindications include coagulopathy and adhesions, but in trauma the indication usually outweighs these. Where the diaphragm may be ruptured, finger exploration before passing the tube is essential to avoid placing it in herniated stomach or colon.`,
        },
        {
          title: `Step-by-step insertion technique`,
          content: `1. Explain the procedure and obtain consent where possible; ensure monitoring, oxygen and intravenous access.
2. Position the patient supine with the arm on the affected side abducted behind the head (or sitting at 45 degrees if the spine is cleared).
3. Identify the **fifth intercostal space** in the safe triangle, just anterior to the midaxillary line, usually at the level of the nipple in men.
4. Prepare the skin with antiseptic and drape widely using full aseptic technique.
5. Infiltrate local anaesthetic generously into skin, intercostal muscle and parietal pleura (for example **lidocaine 1%, maximum 3 mg/kg** plain). Aspiration of air or blood confirms the pleura.
6. Make a 2–3 cm transverse skin incision along the line of the rib below the intended space.
7. Bluntly dissect with curved artery forceps over the **upper border of the rib**, and puncture the parietal pleura in a controlled way.
8. Insert a gloved finger into the pleural cavity and sweep to confirm entry, feel for adhesions, lung and diaphragm, and exclude abdominal viscera.
9. Insert the drain (without the trocar) with forceps guiding the tip posteriorly and superiorly for blood, or apically for air, until all side holes are within the chest.
10. Connect to an **underwater seal drain** with the bottle below the level of the chest; confirm swinging of the fluid level with respiration and bubbling or drainage.
11. Secure the drain with a stay suture and a mesentery dressing; avoid purse-string sutures that leave an ugly scar.
12. Obtain a chest radiograph to confirm position and lung re-expansion, and document the initial drainage.

**Never use a trocar** to force the drain into the chest; it is the commonest cause of lung, liver, spleen and heart injury from chest drains.`,
        },
        {
          title: `Drain size, care and removal`,
          content: `Traditional teaching, reflected in ATLS, is to use a large-bore drain (28–32 Fr) for haemothorax so that blood does not clot in the tube. Randomised evidence suggests that small-bore 14 Fr pigtail catheters inserted by Seldinger technique are as effective as large drains for traumatic pneumothorax and probably for many stable haemothoraces, with less pain. Practice varies; in our setting, where retained clot and empyema are common, a large drain for a haemothorax remains a sound default.

**Care of the drain**

- Keep the bottle below the chest and never clamp a bubbling drain (risk of tension).
- Record drainage hourly initially; mark the level on the bottle.
- Observe for swinging (patency), bubbling (air leak) and the colour of drainage (blood, chyle, food or bile suggest further injury).
- Encourage deep breathing, coughing, mobilisation and adequate analgesia; physiotherapy is essential.
- Suction (typically low pressure, about −20 cm water) may help a persistent air leak or incompletely expanded lung.

**Removal**: when the air leak has stopped, the lung is fully expanded and drainage is small (thresholds of under 100–200 mL per 24 hours are commonly used). Remove at end-inspiration or end-expiration with a Valsalva manoeuvre, seal the wound and take a radiograph if clinically indicated.

**Antibiotics**: evidence on presumptive antibiotics for trauma chest drains is mixed. Some guidelines suggest a short course of a first-generation cephalosporin (for example, cefazolin) for no more than 24 hours to reduce empyema, while others find insufficient evidence; follow local protocol.`,
        },
        {
          title: `Complications of tube thoracostomy`,
          content: `| Complication | Cause | Prevention or management |
|---|---|---|
| Malposition (subcutaneous, fissural, intra-abdominal) | Poor technique, obesity, no finger sweep | Finger sweep, check radiograph, reposition through new incision |
| Lung, liver, spleen, heart or great vessel injury | Trocar use, low insertion | Blunt dissection, never trocar, stay above the nipple line |
| Intercostal vessel bleeding | Insertion along lower border of rib | Pass over upper border of rib below |
| Empyema | Contamination, retained haemothorax | Asepsis, adequate drainage, early evacuation of retained clot |
| Surgical emphysema | Blocked or dislodged drain, large air leak | Check patency and position, consider second drain |
| Re-expansion pulmonary oedema | Rapid drainage of a chronic collection | Rare in acute trauma; drain chronic effusions slowly |
| Recurrent pneumothorax after removal | Removal before leak has stopped | Confirm no air leak before removal |
| Dislodgement | Poor fixation | Secure suture and dressing; teach the patient and nurses |`,
        },
      ],
    },
    {
      title: `Pneumothorax and Haemothorax`,
      content: `Simple pneumothorax and non-massive haemothorax are the commonest pleural injuries. Their management appears simple, but neglect of the retained haemothorax is a major cause of morbidity, prolonged stay and empyema in Nigerian hospitals.`,
      subsections: [
        {
          title: `Simple and occult pneumothorax`,
          content: `A **simple pneumothorax** is air in the pleural space without the physiological consequences of tension. It results from lung laceration (by rib fragments or penetration) or alveolar rupture from a sudden rise in airway pressure. Breath sounds are reduced and the chest is hyper-resonant.

Management is with a chest drain in most cases. A small pneumothorax in a stable, spontaneously breathing patient may be observed with repeated imaging. An **occult pneumothorax** is one seen on CT but not on the chest radiograph. Many can be safely observed, even in some ventilated patients, provided close monitoring and immediate drainage capability exist; practice varies, and any patient who deteriorates should have a drain without delay.`,
        },
        {
          title: `Haemothorax and its sources`,
          content: `The commonest source of a traumatic haemothorax is bleeding from the lung parenchyma, which is a low-pressure system and usually stops once the lung re-expands against the chest wall. Bleeding from **systemic arteries** (intercostal and internal thoracic arteries) is at systemic pressure and more likely to continue, as is bleeding from the hilum, heart or great vessels.

Every haemothorax visible on a chest radiograph should be drained, both to monitor ongoing bleeding and to prevent retained clot, fibrothorax and empyema. Drain output, haemodynamic response and repeated imaging determine whether surgery is needed.`,
        },
        {
          title: `Retained haemothorax, empyema, fibrothorax`,
          content: `**Retained haemothorax** is blood that remains in the pleural cavity despite a chest drain, typically more than about 300–500 mL estimated on CT, or a persistent opacity after drainage. Retained clot is an excellent culture medium and, if left, organises into a fibrous peel that traps the lung.

**Management options**

- A second drain is rarely effective for clotted blood, and repeated drains increase infection risk.
- **Video-assisted thoracoscopic surgery (VATS)** is the preferred treatment, ideally within the first 3–7 days, before the clot organises. A large prospective study by the American Association for the Surgery of Trauma found early VATS to be the most successful single intervention and showed that delay was associated with more empyema and more thoracotomies.
- **Intrapleural fibrinolytics** (for example, streptokinase or alteplase, sometimes with dornase alfa) are an alternative where VATS is unavailable or the patient is unfit, with variable success.
- **Thoracotomy and decortication** is needed for established fibrothorax or organised empyema with a trapped lung.

**Post-traumatic empyema** presents with fever, persistent pleural collection, raised inflammatory markers and purulent or loculated fluid. Treatment follows the principles of empyema management: appropriate antibiotics guided by culture, adequate drainage, and early decortication if the lung is trapped. In our setting, empyema after late-presenting haemothorax is one of the commonest reasons for thoracotomy after blunt trauma.`,
        },
      ],
    },
    {
      title: `Rib Fractures, Flail Chest and Pulmonary Contusion`,
      content: `Rib fractures are the commonest injury in blunt chest trauma. In the young they are a marker of energy transfer; in the elderly they are a major cause of death in their own right. Pain is the central problem: a patient who cannot breathe deeply or cough will develop atelectasis, sputum retention and pneumonia.`,
      subsections: [
        {
          title: `Rib and sternal fractures`,
          content: `**Clinical features**: localised tenderness, pain on breathing and coughing, crepitus, and springing pain on anteroposterior compression of the chest. Up to half of rib fractures are missed on the chest radiograph; CT is more sensitive, but in a stable young patient with no complications clinical diagnosis is often enough because management is the same.

**Markers of severity and associated injury**

- Fractures of ribs 1–2: high energy; look for great vessel, brachial plexus and spinal injury.
- Fractures of ribs 9–12: associated liver, spleen and kidney injury.
- Multiple fractures, bilateral fractures and age over 65 years are associated with pneumonia and death.
- **Sternal fracture** results from direct anterior impact (steering wheel, seat belt). Isolated sternal fracture with a normal ECG and troponin carries a low risk, but associated blunt cardiac injury and thoracic spine fractures must be sought.

**Elderly patients**: a classic study of elderly patients with rib fractures found that each additional broken rib increased the risk of death and of pneumonia (Bulger and colleagues, 2000). Elderly patients with three or more rib fractures, or with reduced respiratory function, should be admitted, ideally to a high-dependency area, even if they appear well on arrival.`,
        },
        {
          title: `Flail chest: definition and physiology`,
          content: `**Flail chest** occurs when a segment of the chest wall loses continuity with the rest of the thoracic cage. ATLS defines it as two or more adjacent ribs fractured in two or more places; some authors and scoring systems require three or more adjacent ribs. A flail segment may also result from costochondral separation or a sternal fracture with bilateral rib fractures (anterior or sternal flail).

The flail segment moves **paradoxically**: inwards on inspiration and outwards on expiration. In the conscious patient, splinting from pain may hide paradoxical movement initially; it becomes visible as the patient tires. Paradoxical movement can also be masked by positive-pressure ventilation.

Modern understanding is that the **hypoxia in flail chest is caused mainly by the underlying pulmonary contusion and by pain-related hypoventilation**, not by the paradoxical movement itself (the old "pendelluft" theory of air moving between lungs is no longer accepted as the main mechanism). Treatment therefore targets the lung and pain, not the flail segment alone.`,
        },
        {
          title: `Pulmonary contusion`,
          content: `Pulmonary contusion is bruising of the lung parenchyma: haemorrhage and oedema in alveoli and interstitium without laceration. It is common in blunt trauma and especially in children, whose compliant chest wall transmits energy to the lung without fracturing ribs.

- The chest radiograph may be normal initially; patchy, non-segmental opacities appear and evolve over **24–72 hours**.
- CT is more sensitive and shows the extent, which correlates with risk of respiratory failure.
- Hypoxia, increased shunt and reduced compliance develop progressively, and contusion predisposes to pneumonia and ARDS.

**Management**

- Oxygen, physiotherapy and excellent analgesia.
- **Judicious fluid therapy**: avoid fluid overload, which worsens oedema in contused lung, while maintaining adequate perfusion. Euvolaemia, not dehydration, is the goal.
- Non-invasive ventilation (CPAP or BiPAP) may avoid intubation in selected alert, cooperative patients with good analgesia.
- Intubation and lung-protective ventilation for those with progressive hypoxia, exhaustion or other indications (head injury, shock).
- Steroids and prophylactic antibiotics are not indicated.`,
        },
        {
          title: `Analgesia for chest wall injury`,
          content: `Analgesia is the most important single treatment for rib fractures and flail chest. A **multimodal** approach is used:

| Level | Options | Notes |
|---|---|---|
| Simple | Paracetamol 1 g orally or IV 6-hourly (maximum 4 g per day in adults; reduce in low body weight or liver disease) | Regular, not as required |
| Anti-inflammatory | NSAIDs such as ibuprofen or diclofenac | Avoid in renal impairment, bleeding, elderly with risk factors |
| Opioid | Morphine titrated IV (for example 1–2 mg increments), or patient-controlled analgesia | Monitor sedation and respiratory rate; may cause hypoventilation in elderly |
| Adjuncts | Low-dose ketamine infusion; gabapentinoids in some protocols | Ketamine preserves respiratory drive |
| Regional | Thoracic epidural; paravertebral block; erector spinae plane block; serratus anterior plane block; intercostal nerve blocks | Indicated for multiple fractures, elderly and failing simple analgesia |

The joint Eastern Association for the Surgery of Trauma and Trauma Anesthesiology Society guideline (Galvagno and colleagues, 2016) conditionally recommends epidural analgesia over non-regional methods in adults with blunt chest wall injury, on low-quality evidence. Many units use four or more fractures, or three or more in the elderly, as a practical trigger for a regional technique. The guideline notes limited mortality benefit and practical contraindications (coagulopathy, spinal fractures, anticoagulation, sepsis). Fascial plane blocks such as erector spinae and serratus anterior blocks, with catheters for continuous infusion, are easier and safer to perform and increasingly used. Local anaesthetic doses must respect maximum limits (for example, plain bupivacaine about 2 mg/kg), especially with bilateral catheters.`,
        },
        {
          title: `Ventilation and rib fixation in flail chest`,
          content: `**Indications for intubation and ventilation** in flail chest are those of respiratory failure from any cause: progressive hypoxia despite oxygen and analgesia, rising PaCO2, exhaustion, reduced consciousness, shock, or the need for surgery for other injuries. Routine "internal pneumatic stabilisation" with prolonged ventilation is no longer recommended for every flail chest because of the complications of ventilation (pneumonia, barotrauma).

**Surgical stabilisation of rib fractures (SSRF)** uses plates or intramedullary devices to fix the fractured ribs. Randomised trials in patients with flail chest needing ventilation (Tanaka and colleagues, 2002; Marasco and colleagues, 2013) showed shorter ventilation or intensive care stay, less pneumonia, and better long-term chest wall function in some outcomes. A later randomised trial (Pieracci and colleagues, 2020) extended the benefit to selected patients with severe non-flail fractures, and the EAST practice management guideline (Kasotakis and colleagues, 2017) conditionally recommends SSRF in adults with flail chest to reduce mortality, duration of ventilation, intensive care stay, pneumonia and tracheostomy. Current indications, which vary between guidelines, include:

- Flail chest in a patient who cannot be weaned from the ventilator
- Severe chest wall deformity or loss of chest wall volume
- Uncontrollable pain from grossly displaced fractures despite optimal analgesia
- Fractures being fixed during thoracotomy for another reason

Ideally SSRF is performed within the first 72 hours. Availability of plating systems is limited in many Nigerian centres; where they are unavailable, excellent analgesia, physiotherapy and timely ventilation remain the mainstay.`,
        },
      ],
    },
    {
      title: `Cardiac Injuries`,
      content: `Cardiac injury ranges from a minor bruise detectable only by a raised troponin to rupture of a chamber that is almost always fatal at the scene. The management of blunt and penetrating cardiac injury is quite different and is considered separately.`,
      subsections: [
        {
          title: `Blunt cardiac injury`,
          content: `**Blunt cardiac injury** (the term now preferred to "myocardial contusion") includes myocardial contusion, free wall rupture, septal rupture, valvular injury (aortic, mitral or tricuspid; reports differ on which is commonest), coronary artery dissection or thrombosis, and **commotio cordis** (ventricular fibrillation from a blow to the precordium at a vulnerable moment of the cardiac cycle, classically in young people struck by a ball).

The right ventricle, lying immediately behind the sternum, is most often contused.

**Clinical presentation**: chest pain (often attributed to chest wall injury), unexplained hypotension, arrhythmias (sinus tachycardia, atrial fibrillation, ventricular ectopics, bundle branch block) and, in severe cases, cardiac failure.

**Screening and management** (based on the EAST guideline)

1. ECG on admission for all patients with suspected blunt cardiac injury.
2. If the ECG is normal and troponin I is normal, significant blunt cardiac injury is excluded and no further cardiac workup is needed.
3. If the ECG is abnormal or troponin raised, admit for continuous cardiac monitoring, usually for 24–48 hours.
4. Echocardiography for haemodynamic instability or persistent arrhythmia, to look for wall motion abnormality, effusion, valve or septal injury.
5. Treat arrhythmias and cardiac failure on standard lines; structural injuries need cardiac surgery.`,
        },
        {
          title: `Penetrating cardiac injury`,
          content: `Penetrating wounds of the heart most often involve the **right ventricle** (most anterior), followed by the left ventricle, right atrium and left atrium. Stab wounds have a better prognosis than gunshot wounds because the small pericardial wound often clots and contains the bleeding, producing tamponade that temporarily limits haemorrhage (but eventually kills by compression). Gunshot wounds tend to cause larger, multiple-chamber injuries and free bleeding into the pleura.

**Presentation**

- Tamponade (shock with distended neck veins)
- Haemorrhagic shock with massive left haemothorax
- Stability with a wound in the cardiac box and a positive pericardial FAST
- Arrest

**Management principles**

1. Any patient with a penetrating wound in the cardiac box who is unstable goes directly to theatre (or has resuscitative thoracotomy if arrested).
2. In the stable patient, pericardial ultrasound (FAST or echocardiography) is the key investigation; if equivocal, a **subxiphoid pericardial window** under general anaesthesia gives a definitive answer.
3. A randomised trial from Cape Town (Nicol and colleagues, 2014) showed that in stable patients with a haemopericardium found at pericardial window, pericardial lavage and drainage without sternotomy was safe in selected cases, because many wounds have stopped bleeding. This is practised in specialised centres; most surgeons still proceed to sternotomy if blood is found.
4. **Repair**: control by digital pressure; for larger wounds, a Foley catheter inserted through the wound and inflated with gentle traction; repair with pledgeted 3/0 or 4/0 polypropylene sutures, or skin staples temporarily; wounds near a coronary artery are repaired with horizontal mattress sutures placed beneath the vessel to avoid occluding it. Atrial wounds can often be controlled with a side-biting (Satinsky) clamp.`,
        },
      ],
    },
    {
      title: `Great Vessel and Blunt Aortic Injury`,
      content: `Blunt thoracic aortic injury (BTAI) is one of the commonest causes of immediate death in high-speed road crashes; most victims die at the scene. Those who reach hospital alive usually have a contained injury held by the adventitia and periaortic tissues, and they are at risk of free rupture in the following hours and days. Prompt recognition and blood pressure control save lives.`,
      subsections: [
        {
          title: `Mechanism, grading and diagnosis`,
          content: `The mechanism is sudden deceleration (frontal or side impact, falls from height) producing shear at the aortic isthmus. Clinical signs are often absent; suspicion is raised by the mechanism, the chest radiograph signs already described, upper limb hypertension relative to the legs ("pseudo-coarctation"), an interscapular murmur or back pain, and associated fractures of the first rib, sternum or scapula.

**CT angiography** is the diagnostic test of choice. Injuries are commonly graded as follows (Society for Vascular Surgery classification):

| Grade | Description | Typical management |
|---|---|---|
| I | Intimal tear | Medical (blood pressure control, antiplatelet therapy in some protocols), surveillance imaging |
| II | Intramural haematoma | The 2011 SVS guideline suggested repair; many centres now manage medically with surveillance |
| III | Pseudoaneurysm | Repair, usually endovascular |
| IV | Free rupture | Emergency repair, if the patient survives to hospital |`,
        },
        {
          title: `Management of blunt aortic injury`,
          content: `**Immediate medical management** (anti-impulse therapy) reduces the risk of rupture while other injuries are treated:

- Target a heart rate below about 100 per minute and a systolic blood pressure of about 100–120 mmHg (exact targets vary between guidelines and must be balanced against head injury and other bleeding).
- A short-acting beta-blocker such as **esmolol** (commonly a loading dose of 500 micrograms/kg IV over one minute followed by an infusion of 50–300 micrograms/kg per minute) is used first; a vasodilator is added only after adequate beta-blockade to avoid reflex tachycardia.
- Good analgesia is part of blood pressure control.

**Definitive repair**: **thoracic endovascular aortic repair (TEVAR)** is now preferred over open repair for suitable anatomy, as recommended by the Society for Vascular Surgery clinical practice guideline (2011), because it has lower mortality and paraplegia rates. Open repair through a left posterolateral thoracotomy, with or without distal perfusion (left heart bypass), is used where TEVAR is not available or anatomy is unsuitable. Repair can be **delayed** in stable patients with other life-threatening injuries, provided blood pressure is controlled.

In much of Nigeria, CT angiography is available in tertiary centres but endovascular stent grafts are scarce and expensive. A stable patient with a contained injury should be started on anti-impulse therapy and transferred, after discussion, to a centre with cardiothoracic and vascular capability.`,
        },
        {
          title: `Other great vessel injuries`,
          content: `Penetrating injuries of the subclavian, innominate and carotid vessels at the thoracic outlet present with haemorrhage, expanding haematoma, absent pulses, haemothorax or neurological deficit. Unstable patients need immediate operation; access depends on the vessel:

| Vessel | Usual access |
|---|---|
| Innominate artery, proximal right subclavian and carotid | Median sternotomy with cervical extension |
| Proximal left subclavian artery | Left anterolateral thoracotomy (third or fourth space) for control, with supraclavicular incision; or "trapdoor" incision |
| Distal subclavian artery | Supraclavicular incision, sometimes with clavicle resection |
| Descending thoracic aorta | Left posterolateral thoracotomy (fourth space) |

A temporising manoeuvre for bleeding from a thoracic outlet wound is insertion and inflation of a **Foley catheter balloon** into the wound track. Endovascular stenting and balloon occlusion are increasingly used in stable patients in centres that have them.`,
        },
      ],
    },
    {
      title: `Airway, Oesophageal and Diaphragmatic Injuries`,
      content: `These three injuries are uncommon but are notorious for being missed. Each has a characteristic set of clinical and radiological clues that the examiner will expect you to know.`,
      subsections: [
        {
          title: `Tracheobronchial injury`,
          content: `Most blunt tracheobronchial injuries occur within about 2.5 cm of the carina, from a combination of sudden compression against the spine with the glottis closed, and deceleration shear. Penetrating injuries more often involve the cervical trachea.

**Clues**

- Large, persistent air leak despite a correctly placed chest drain
- Lung that fails to re-expand, or pneumothorax that recurs
- Pneumomediastinum and extensive subcutaneous emphysema
- Haemoptysis, stridor or hoarseness
- The **"fallen lung" sign** on chest radiograph or CT: the collapsed lung falls away from the hilum towards the floor of the hemithorax instead of collapsing towards the hilum

**Diagnosis** is by bronchoscopy. **Management**: a second chest drain may help maintain lung expansion; selective intubation of the uninjured main bronchus (guided by bronchoscopy) may be necessary to ventilate; small injuries with good lung expansion may be managed non-operatively; larger injuries need early primary repair through a thoracotomy (right posterolateral for the trachea and right main bronchus, left for the left main bronchus). Delayed diagnosis leads to bronchial stenosis and distal collapse or infection.`,
        },
        {
          title: `Oesophageal injury`,
          content: `Traumatic oesophageal injury is most often penetrating (gunshot more than stab). Blunt rupture is rare and usually results from a forceful blow to the upper abdomen that ejects gastric contents into the oesophagus. The injury is easily missed and **mortality rises steeply with delay** because of mediastinitis and sepsis.

**Suspect it** with transmediastinal wounds, pneumothorax or haemothorax without rib fracture, pneumomediastinum, a left haemothorax or pneumothorax after a blow to the epigastrium, and particulate matter or food in the chest drain.

**Diagnosis**: water-soluble contrast swallow followed by barium if negative, combined with oesophagoscopy, or CT with oral contrast.

**Management**: early primary repair, ideally within 24 hours, buttressed with a pleural or intercostal muscle flap, with wide pleural drainage. Late or extensive injuries may need drainage, oesophageal exclusion and a feeding jejunostomy or gastrostomy, with later reconstruction. Broad-spectrum antibiotics covering oral flora and anaerobes are required.`,
        },
        {
          title: `Diaphragmatic injury`,
          content: `Blunt diaphragmatic rupture results from a sudden rise in intra-abdominal pressure (lap-belt or crush) and is diagnosed more often on the **left** because the liver protects the right hemidiaphragm and because left-sided defects are more often recognised on imaging. Blunt tears are often large and radial. Penetrating injuries create small defects that may remain silent for years before presenting with incarcerated or strangulated viscera.

**Clues**: elevated or indistinct hemidiaphragm, bowel gas or the **nasogastric tube coiled in the left chest**, bowel sounds in the chest, and loculated "haemothorax" that is actually stomach. CT is moderately sensitive, but small penetrating injuries are easily missed.

**Laparoscopy** is the recommended investigation for left thoracoabdominal stab wounds in stable patients, because a missed small defect will allow herniation later. Repair of acute injuries is usually through the abdomen (laparotomy or laparoscopy) with non-absorbable sutures, since associated intra-abdominal injuries are common; chronic herniation is often best repaired through the chest because of adhesions.`,
        },
        {
          title: `Traumatic asphyxia and thoracic duct injury`,
          content: `**Traumatic asphyxia** (Perthes syndrome) follows severe crush of the chest with the glottis closed. The sudden rise in intrathoracic pressure forces blood backwards into the valveless veins of the head and neck, producing striking cervicofacial cyanosis, subconjunctival haemorrhage and petechiae. The appearance is dramatic, but the outcome depends on the associated injuries and the duration of compression; management is supportive.

**Chylothorax** after trauma results from injury to the thoracic duct, usually from penetrating trauma or hyperextension injury of the spine. It presents days later with milky drain fluid rich in triglycerides (above about 1.24 mmol/L, or 110 mg/dL). Most respond to drainage, a fat-free diet with medium-chain triglycerides or total parenteral nutrition, and sometimes octreotide; persistent high-volume leaks need ligation of the duct.`,
        },
      ],
    },
    {
      title: `Operative Management and Resuscitative Thoracotomy`,
      content: `Thoracotomy in trauma is performed in three settings: **resuscitative (emergency department) thoracotomy** in the patient in or near arrest; **urgent thoracotomy** in theatre for ongoing bleeding or specific injuries; and **delayed thoracotomy** for complications such as retained haemothorax, empyema, missed diaphragmatic injury or persistent air leak.`,
      subsections: [
        {
          title: `Indications for urgent thoracotomy`,
          content: `| Indication | Comment |
|---|---|
| Initial chest drain output of 1,500 mL or more | Especially in penetrating trauma; consider physiology |
| Continued drainage above 200 mL per hour for 2–4 hours | Or persistent need for transfusion |
| Persistent haemodynamic instability attributable to the chest | After exclusion of other bleeding sources |
| Cardiac tamponade | Sternotomy or thoracotomy for repair |
| Large or persistent air leak with failure of lung expansion | Suggests major airway injury |
| Oesophageal injury | Repair and drainage |
| Great vessel injury | Open or endovascular repair |
| Large open chest wall defect | Debridement and reconstruction |
| Retained haemothorax or empyema not controlled by VATS | Decortication |

These figures are guides. A young patient with a stab wound who drains 1,200 mL and remains shocked needs an operation; a stable patient who drains 1,600 mL of old blood several hours after injury, then stops, may not.`,
        },
        {
          title: `Resuscitative thoracotomy`,
          content: `Resuscitative thoracotomy (RT) is performed in the emergency department in a patient who has lost, or is about to lose, cardiac output after injury. Its aims are to:

1. Release cardiac tamponade.
2. Control intrathoracic haemorrhage (cardiac wounds, hilar or great vessel bleeding).
3. Perform open cardiac massage.
4. Cross-clamp the descending aorta to redistribute blood to the heart and brain and limit subdiaphragmatic bleeding.
5. Control massive air embolism or bronchovenous air embolism.

**Outcomes depend heavily on mechanism.** Survival is best in penetrating cardiac stab wounds with signs of life, much lower after gunshot wounds, and very poor (around 1–2% or lower) after blunt trauma.

**EAST practice management guideline (Seamon and colleagues, 2015)**

| Presentation | Recommendation |
|---|---|
| Pulseless, signs of life present, penetrating thoracic injury | Strongly recommend RT |
| Pulseless, no signs of life, penetrating thoracic injury | Conditionally recommend RT |
| Pulseless, signs of life present, penetrating extrathoracic injury | Conditionally recommend RT |
| Pulseless, no signs of life, penetrating extrathoracic injury | Conditionally recommend RT |
| Pulseless, signs of life present, blunt injury | Conditionally recommend RT |
| Pulseless, no signs of life, blunt injury | Conditionally recommend against RT |

**Signs of life** include pupillary response, spontaneous ventilation, carotid pulse, measurable blood pressure, limb movement and cardiac electrical activity. Other groups (for example, the Western Trauma Association) describe futility limits based on the duration of prehospital CPR (commonly more than about 15 minutes for penetrating and 10 minutes for blunt injury without response) and asystole without tamponade.

RT should be performed only where a surgeon able to deal with what is found, and a theatre to continue in, are available. It is an aerosol- and blood-generating procedure with real risk of needlestick injury to staff; full personal protection is essential.`,
        },
        {
          title: `Incisions and immediate manoeuvres`,
          content: `**Left anterolateral thoracotomy** is the standard resuscitative incision. With the patient supine and the left arm abducted, the incision runs in the fourth or fifth intercostal space (below the nipple in men, in the inframammary fold in women) from the sternal edge to the midaxillary line. The intercostal muscles are divided, a rib spreader inserted (handle towards the axilla), and the lung retracted.

- **Pericardiotomy**: open the pericardium longitudinally **anterior to the phrenic nerve** to avoid injuring it; evacuate clot and deliver the heart.
- **Cardiac wounds**: digital control, then suture or staples as above.
- **Aortic cross-clamp**: the descending aorta is identified by feeling just anterior to the vertebral bodies, separated from the oesophagus (a nasogastric tube helps identification), and clamped above the diaphragm. Clamp time should be minimised because of ischaemia of the spinal cord and abdominal organs.
- **Hilar control**: a hilar clamp or the **hilar twist** (rotating the lung 180 degrees about the hilum after dividing the inferior pulmonary ligament) controls massive pulmonary bleeding or air embolism.
- **Open cardiac massage**: two-handed compression of the heart from the apex towards the base, avoiding the fingertips perforating the myocardium.

**Clamshell (bilateral anterolateral) thoracotomy**: extension across the sternum to the right side gives excellent exposure of both pleural cavities, the heart and the anterior mediastinum; the internal thoracic arteries must be ligated when the patient regains a pressure.

**Median sternotomy**: the incision of choice for stable or semi-stable patients with anterior "cardiac box" wounds, giving access to the heart and the great vessels of the superior mediastinum, but poor access to the posterior mediastinum and left lower lobe.

**Posterolateral thoracotomy**: the standard elective incision for the lung, descending aorta and oesophagus; poorly suited to the unstable trauma patient because of the lateral position.`,
        },
        {
          title: `Lung injury and damage control in the chest`,
          content: `Most bleeding from the lung is controlled by simple suture. Deeper through-and-through tracts are best managed by **pulmonary tractotomy**: dividing the bridge of lung over the track with a linear stapler (or between clamps) and ligating bleeding vessels and air leaks in its floor, preserving lung tissue. Formal lobectomy is occasionally necessary. **Pneumonectomy** in trauma carries a very high mortality, largely from acute right heart failure, and should be a last resort.

**Damage control thoracic surgery** applies the same principles as abdominal damage control in the patient with the lethal triad of hypothermia, acidosis and coagulopathy: control haemorrhage and contamination quickly (stapled non-anatomical resections, temporary shunts, packing with caution), perform a rapid temporary closure of the chest (skin only, or a vacuum-assisted dressing), correct physiology in intensive care, and return for definitive repair after 24–48 hours.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `Complications after chest trauma are common and largely respiratory. Their prevention depends on analgesia, physiotherapy, early mobilisation and complete drainage of the pleural space.`,
      subsections: [
        {
          title: `Early and late complications`,
          content: `| Complication | Typical timing | Management principles |
|---|---|---|
| Atelectasis and sputum retention | Days 1–3 | Analgesia, physiotherapy, incentive spirometry, bronchoscopic toilet |
| Pneumonia | Days 2–7 | Antibiotics by local guideline, physiotherapy, ventilatory support if needed |
| ARDS | Days 1–7 | Lung-protective ventilation, conservative fluids, prone positioning |
| Retained haemothorax | Days 1–7 | Early VATS (within 3–7 days) |
| Empyema | Days 5–21 | Drainage, antibiotics, decortication if trapped lung |
| Persistent air leak (bronchopleural fistula) | Beyond 5–7 days | Suction, reposition drain, VATS or open repair, endobronchial valves |
| Fibrothorax and trapped lung | Weeks | Decortication |
| Chylothorax | Days 3–10 | Diet, drainage, ligation if persistent |
| Chronic chest wall pain and deformity | Months | Analgesia, physiotherapy, rib fixation in selected cases |
| Missed diaphragmatic hernia | Months to years | Repair, emergency surgery if strangulated |
| Venous thromboembolism | Days to weeks | Mechanical and pharmacological prophylaxis when bleeding risk allows |`,
        },
        {
          title: `Prognostic factors`,
          content: `Outcome after chest trauma is determined by:

- **Physiology at presentation**: shock, hypoxia and reduced consciousness on arrival predict death.
- **Mechanism**: gunshot wounds carry a higher mortality than stab wounds; blunt arrest has the worst outcome.
- **Injury burden**: associated head, abdominal and pelvic injuries; Injury Severity Score.
- **Age and comorbidity**: elderly patients with rib fractures have markedly higher rates of pneumonia and death than younger patients with the same injuries.
- **Number of rib fractures, bilateral fractures and flail chest**.
- **Extent of pulmonary contusion**.
- **Delay to definitive care**: particularly relevant in our environment, where late presentation drives empyema and fibrothorax.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Elderly, Pregnancy`,
      content: `Anatomical and physiological differences change both the injuries seen and the way they are managed.`,
      subsections: [
        {
          title: `Children`,
          content: `- The paediatric chest wall is **highly compliant**, so significant energy can be transferred to the lungs, heart and mediastinum **without rib fractures**. Pulmonary contusion is common; rib fractures indicate very high energy.
- **Rib fractures in infants and young children without a credible history of major trauma** (especially posterior fractures) are strongly suggestive of **non-accidental injury**, and child protection procedures must be followed.
- The mediastinum is mobile, so tension pneumothorax causes cardiovascular collapse earlier.
- Children compensate for blood loss well and then deteriorate suddenly; hypotension is a late sign.
- Needle decompression in children is at the **second intercostal space in the midclavicular line**; drain size is chosen by weight, and length-based tapes help.
- Analgesia is weight-based, for example paracetamol 15 mg/kg per dose.
- Aortic injury and thoracotomy are rare in children; most paediatric chest injuries are managed without operation.`,
        },
        {
          title: `The elderly`,
          content: `- Reduced physiological reserve, osteoporotic ribs, pre-existing lung and heart disease and frequent anticoagulant or antiplatelet use make chest trauma far more dangerous.
- Even low-energy falls cause multiple rib fractures.
- A normal blood pressure may represent shock in a patient with chronic hypertension, and beta-blockers mask tachycardia.
- Admit elderly patients with multiple rib fractures, monitor respiratory function (for example by repeated peak flow, incentive spirometry volume or simple bedside respiratory scores), and use regional analgesia early.
- Delirium, pneumonia and loss of independence are common; early mobilisation and geriatric input improve outcomes. Discuss goals of care with the patient and family where injuries are severe.`,
        },
        {
          title: `Pregnancy`,
          content: `- **The best treatment for the fetus is effective resuscitation of the mother.**
- Physiological changes: increased blood volume and heart rate, reduced functional residual capacity and increased oxygen consumption (rapid desaturation), elevated diaphragm, and aortocaval compression after about 20 weeks.
- Use **manual left uterine displacement** or a left lateral tilt (with spinal precautions) to relieve aortocaval compression.
- Because the diaphragm is elevated, a chest drain may need to be placed **one or two intercostal spaces higher** than usual to avoid abdominal entry.
- Necessary imaging, including chest radiograph and CT, should not be withheld; shield the abdomen where possible.
- Give anti-D immunoglobulin to Rhesus-negative women with abdominal or significant torso trauma, after a Kleihauer test where available.
- In maternal cardiac arrest beyond about 20 weeks, **resuscitative hysterotomy (perimortem caesarean section)** should be started within 4 minutes of arrest, aiming for delivery by 5 minutes, to improve maternal resuscitation.
- Involve obstetricians early and monitor the fetus once the mother is stable.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most chest trauma in Nigeria is treated in hospitals that lack some of what high-income guidelines assume: round-the-clock CT, an adequate blood bank, intensive care beds, cardiothoracic surgeons, endovascular stents and VATS equipment. Good outcomes remain possible, because the life-saving interventions in chest trauma are simple.`,
      subsections: [
        {
          title: `Making the essentials reliable`,
          content: `- **Training**: every doctor in the emergency room should be competent in airway management, needle and finger decompression, tube thoracostomy and eFAST. Simulation on animal ribs or manikins is cheap and effective.
- **Equipment**: keep pre-packed chest drain sets, a range of drain sizes, underwater seal bottles and sterile water ready. Where commercial bottles are scarce, a sterile glass bottle with a tube submerged about 2 cm under sterile water makes a functional underwater seal; a Heimlich flutter valve allows mobilisation.
- **Blood**: a functioning blood bank and a walking donor programme save lives; **autotransfusion** of uncontaminated blood from a haemothorax (collected through the chest drain into a sterile anticoagulated bag and returned through a filter) is a valuable option where banked blood is short, provided there is no hollow viscus injury.
- **Ultrasound**: a portable ultrasound machine with a trained user replaces much of what CT offers in the resuscitation room.
- **Tranexamic acid** is cheap, effective if given early, and should be in every emergency room.`,
        },
        {
          title: `Late presentation and transfer`,
          content: `Patients who arrive days after injury often have clotted haemothorax, pneumonia or empyema. A drain alone will rarely clear organised clot; early referral for thoracoscopy or open evacuation prevents fibrothorax. Where VATS is unavailable, a limited thoracotomy for evacuation within the first week is preferable to repeated drains and months of chronic empyema.

**Transfer** to a centre with cardiothoracic capability is appropriate for stable patients with suspected aortic, tracheobronchial or oesophageal injury, or with complex chest wall injury. Before transfer: secure the airway if in doubt, drain any pneumothorax (especially before air transport), start anti-impulse therapy for suspected aortic injury, ensure good analgesia, send copies of imaging and documentation, and speak directly to the receiving surgeon. The patient should be accompanied by a clinician able to manage the airway and the drains.`,
        },
        {
          title: `A practical emergency room algorithm`,
          content: `1. Call for help; apply high-flow oxygen and monitoring; obtain two large-bore IV lines and send blood for crossmatch.
2. Airway: clear and secure; consider early intubation for falling consciousness, airway injury or severe hypoxia.
3. Breathing: if tension pneumothorax is suspected, decompress immediately, then insert a chest drain. Seal open wounds on three sides and drain through a separate incision.
4. Circulation: control external bleeding; give blood early; tranexamic acid within 3 hours of injury; eFAST for haemothorax and pericardial fluid.
5. Haemothorax: drain; measure initial output; prepare for thoracotomy if 1,500 mL or more, or continued bleeding with instability.
6. Pericardial fluid with shock: theatre for sternotomy or thoracotomy; pericardiocentesis only as a bridge.
7. Arrest after penetrating chest injury with recent signs of life: resuscitative thoracotomy if a capable surgeon is present.
8. Secondary survey: full examination, chest radiograph, ECG, ABG, CT when stable; search for aortic, airway, oesophageal and diaphragmatic injury.
9. Analgesia, physiotherapy and drain care for all; regional anaesthesia for multiple rib fractures and the elderly.
10. Plan for complications: daily review of drains, chest radiographs, early VATS or evacuation for retained haemothorax.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Chest injury causes about a quarter of trauma deaths, but fewer than 10% of blunt and 15–30% of penetrating chest injuries need a thoracotomy; most need only oxygen, analgesia and a chest drain.`,
    `Tension pneumothorax is a clinical diagnosis: decompress before imaging, then insert a chest drain.`,
    `ATLS 10th edition places adult needle decompression in the fourth or fifth intercostal space just anterior to the midaxillary line; the second space in the midclavicular line remains the site in children. Finger thoracostomy is more reliable than a needle.`,
    `An open pneumothorax is managed with a three-sided occlusive dressing and a chest drain through a separate incision.`,
    `Massive haemothorax is more than 1,500 mL; thoracotomy is indicated for an initial output of 1,500 mL or more, continued drainage above 200 mL per hour for 2–4 hours, or persistent instability, but physiology governs the decision.`,
    `Beck's triad is present in only a minority of patients with tamponade; the pericardial FAST view is the key test, and definitive treatment is operative.`,
    `The hypoxia of flail chest is due mainly to the underlying pulmonary contusion and pain; treat with analgesia, physiotherapy, judicious fluids and ventilation when indicated.`,
    `Multimodal analgesia, including regional techniques, is the most important treatment for rib fractures, especially in the elderly.`,
    `A normal ECG and normal troponin I exclude clinically significant blunt cardiac injury.`,
    `Blunt aortic injury is diagnosed by CT angiography; control heart rate and blood pressure first, and repair (preferably endovascularly) in suitable injuries.`,
    `A persistent air leak with a lung that will not expand suggests tracheobronchial injury; food or particulate matter in a chest drain suggests oesophageal injury.`,
    `Retained haemothorax should be evacuated early, preferably by VATS within 3–7 days, to prevent empyema and fibrothorax.`,
    `Resuscitative thoracotomy has its best results in penetrating cardiac stab wounds with signs of life and its worst in blunt arrest without signs of life.`,
  ],

  examTips: [
    `In any clinical scenario of hypotension with distended neck veins after chest injury, name tension pneumothorax and cardiac tamponade first, then distinguish them by breath sounds, percussion and trachea, and state the immediate treatment for each.`,
    `Quote the current ATLS site for adult needle decompression (fourth or fifth intercostal space just anterior to the midaxillary line) and acknowledge the older second-space midclavicular site; examiners reward awareness of the change and the reason for it.`,
    `When asked about chest drain insertion, describe the safe triangle, passing over the upper border of the rib, finger sweep, no trocar and the underwater seal; these are the points examiners listen for.`,
    `For indications for thoracotomy, give the numbers (1,500 mL initially, 200 mL per hour for 2–4 hours) but then add that the patient's physiology and transfusion needs matter more than the volume alone.`,
    `In a viva on flail chest, explain why the contusion rather than the paradoxical segment causes hypoxia, then outline analgesia, ventilation indications and the current place of rib fixation.`,
    `List the chest radiograph signs of aortic injury in a structured order and state clearly that CT angiography is the diagnostic test of choice.`,
    `In a long case or short case with a healed chest drain scar and a dull hemithorax, discuss retained haemothorax, empyema and fibrothorax, and the role of VATS and decortication.`,
  ],

  clinicalPearls: [
    `Flat neck veins do not exclude tamponade or tension: the hypovolaemic patient cannot distend them. Look again after blood is given.`,
    `A chest drain that suddenly stops draining in a patient who is still bleeding is blocked, kinked or malpositioned; do not take the silence as reassurance.`,
    `If a needle decompression "works" briefly and the patient deteriorates again, the cannula has kinked or dislodged; proceed to finger thoracostomy.`,
    `A nasogastric tube coiled in the left hemithorax on the chest radiograph is diaphragmatic rupture until proven otherwise; never insert a chest drain there without a finger sweep.`,
    `A large left haemothorax with a negative pericardial FAST in a patient with a precordial stab wound may mean the pericardium has decompressed into the pleura; the heart may still be injured.`,
    `In the elderly, the patient with four broken ribs who looks well on day one is the one who is in respiratory failure on day three; admit and give regional analgesia early.`,
    `Before ventilating any patient with chest trauma, think about the pneumothorax you may not have seen: positive pressure converts a simple pneumothorax into a tension pneumothorax.`,
    `Bleeding from the lung parenchyma usually stops once the lung re-expands; continued brisk bleeding suggests a systemic vessel such as an intercostal or internal thoracic artery.`,
  ],

  commonMistakes: [
    `Requesting a chest radiograph to confirm a suspected tension pneumothorax in a shocked patient instead of decompressing immediately.`,
    `Taping an occlusive dressing on all four sides over an open pneumothorax, converting it into a tension pneumothorax.`,
    `Using a trocar to insert a chest drain, or inserting it too low, resulting in injury to the lung, liver, spleen or heart.`,
    `Clamping a bubbling chest drain during transfer or for a radiograph, precipitating tension pneumothorax.`,
    `Discharging elderly patients with multiple rib fractures on inadequate oral analgesia, leading to pneumonia and respiratory failure.`,
    `Giving large volumes of crystalloid to a patient with pulmonary contusion, worsening hypoxia.`,
    `Relying on pericardiocentesis as definitive treatment for traumatic tamponade rather than as a bridge to operation.`,
    `Leaving a clotted haemothorax to "resolve" with a second or third drain until it becomes an empyema or fibrothorax.`,
    `Missing a left diaphragmatic injury after a thoracoabdominal stab wound because the initial chest radiograph and CT looked normal.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Kasotakis G, Hasenboehler EA, Streib EW, et al. Operative fixation of rib fractures after blunt trauma: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2017;82(3):618–626.`,
    `Nicol AJ, Navsaria PH, Hommes M, et al. Sternotomy or drainage for a hemopericardium after penetrating trauma: a randomized controlled trial. Ann Surg. 2014;259(3):438–442.`,
    `Moore EE, Feliciano DV, Mattox KL, editors. Trauma. 9th ed. New York: McGraw-Hill Education; 2021.`,
    `Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159–173.`,
    `Clancy K, Velopulos C, Bilaniuk JW, et al. Screening for blunt cardiac injury: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S301–S306.`,
    `Lee WA, Matsumura JS, Mitchell RS, et al. Endovascular repair of traumatic thoracic aortic injury: clinical practice guidelines of the Society for Vascular Surgery. J Vasc Surg. 2011;53(1):187–192.`,
    `Galvagno SM, Smith CE, Varon AJ, et al. Pain management for blunt thoracic trauma: a joint practice management guideline from the Eastern Association for the Surgery of Trauma and Trauma Anesthesiology Society. J Trauma Acute Care Surg. 2016;81(5):936–951.`,
    `Tanaka H, Yukioka T, Yamaguti Y, et al. Surgical stabilization or internal pneumatic stabilization? A prospective randomized study of management of severe flail chest patients. J Trauma. 2002;52(4):727–732.`,
    `Marasco SF, Davies AR, Cooper J, et al. Prospective randomized controlled trial of operative rib fixation in traumatic flail chest. J Am Coll Surg. 2013;216(5):924–932.`,
    `Bulger EM, Arneson MA, Mock CN, Jurkovich GJ. Rib fractures in the elderly. J Trauma. 2000;48(6):1040–1046.`,
    `DuBose J, Inaba K, Demetriades D, et al. Management of post-traumatic retained hemothorax: a prospective, observational, multicenter AAST study. J Trauma Acute Care Surg. 2012;72(1):11–22.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Kulvatunyou N, Erickson L, Vijayasekaran A, et al. Randomized clinical trial of pigtail catheter versus chest tube in injured patients with uncomplicated traumatic pneumothorax. Br J Surg. 2014;101(2):17–22.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in after a collision. He is agitated, with respiratory rate 36 per minute, SpO2 82% on high-flow oxygen, pulse 140 per minute and blood pressure 70/40 mmHg. The right hemithorax is hyper-resonant with absent breath sounds and his neck veins are distended. What is the most appropriate immediate action?`,
      options: [
        `Decompress the right chest by needle or finger thoracostomy`,
        `Obtain an urgent portable chest radiograph`,
        `Give a 1 litre crystalloid bolus and reassess`,
        `Perform pericardiocentesis`,
        `Intubate and begin positive-pressure ventilation`,
      ],
      correctAnswer: 0,
      explanation: `Hypotension, distended neck veins, hyper-resonance and absent breath sounds on one side indicate tension pneumothorax, a clinical diagnosis requiring immediate decompression followed by a chest drain. Waiting for a radiograph delays life-saving treatment. Fluid alone will not reverse obstructive shock. Pericardiocentesis treats tamponade, which does not cause unilateral hyper-resonance and absent breath sounds. Intubation and positive-pressure ventilation before decompression increase intrapleural pressure further and may precipitate cardiac arrest.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old man has a stab wound to the left chest at the sixth intercostal space in the midaxillary line. He is pale, pulse 128 per minute, blood pressure 84/50 mmHg, with dullness and absent breath sounds over the left lower chest. His neck veins are flat. A chest drain immediately produces 1,700 mL of blood. Which is the most appropriate next step?`,
      options: [
        `Clamp the drain to tamponade the bleeding`,
        `Insert a second chest drain higher in the chest`,
        `Proceed to urgent thoracotomy while resuscitating with blood`,
        `Arrange CT angiography of the chest`,
        `Observe hourly drainage for the next 4 hours`,
      ],
      correctAnswer: 2,
      explanation: `An initial drainage of 1,500 mL or more with ongoing shock defines massive haemothorax needing urgent thoracotomy, with blood resuscitation in parallel. Clamping the drain does not stop the bleeding source and may cause tension physiology. A second drain adds nothing when the source requires surgical control. CT is inappropriate in an unstable patient. Observing for 200 mL per hour over 2–4 hours applies to patients who are stable after a smaller initial drainage, not to a shocked patient who has already lost this volume.`,
    },
    {
      id: 'q3',
      question: `A 22-year-old man has a stab wound just left of the sternum at the fourth intercostal space. His blood pressure is 80/60 mmHg, pulse 130 per minute, and his neck veins are distended. Breath sounds are equal and the trachea is central. A FAST shows fluid in the pericardium. Theatre is ready and a surgeon is present. What is the definitive management?`,
      options: [
        `Ultrasound-guided pericardiocentesis and observation`,
        `Bilateral chest drains`,
        `Subxiphoid pericardial window under local anaesthetic`,
        `Rapid infusion of 2 litres of crystalloid`,
        `Median sternotomy and repair of the cardiac wound`,
      ],
      correctAnswer: 4,
      explanation: `This is traumatic cardiac tamponade from a penetrating wound in the cardiac box. With a surgeon and theatre available, the definitive treatment is median sternotomy (or left anterolateral thoracotomy), pericardiotomy and repair of the cardiac wound. Pericardiocentesis is only a bridge and often fails because blood clots. Chest drains are not indicated when breath sounds are equal and the trachea is central. A pericardial window is diagnostic in stable patients but does not treat the injury. Fluids buy minutes but are not definitive.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old woman falls at home and fractures the left fifth to eighth ribs. She is alert, SpO2 95% on air, and cannot take a deep breath because of pain. Her chest radiograph shows no pneumothorax or haemothorax. What is the most appropriate management?`,
      options: [
        `Discharge with oral paracetamol and review in clinic in two weeks`,
        `Admit for multimodal analgesia including a regional block, physiotherapy and monitoring`,
        `Elective intubation and ventilation for internal pneumatic stabilisation`,
        `Strap the chest firmly with adhesive bandages`,
        `Insert a prophylactic left chest drain`,
      ],
      correctAnswer: 1,
      explanation: `Elderly patients with multiple rib fractures have high rates of pneumonia and death, rising with each additional fracture. She should be admitted for multimodal analgesia, including a regional technique (epidural, paravertebral, erector spinae or serratus anterior block), physiotherapy and monitoring. Discharge on oral paracetamol risks sputum retention and respiratory failure. Routine ventilation for stabilisation is obsolete. Chest strapping restricts ventilation and increases atelectasis. A prophylactic drain without pneumothorax or haemothorax adds risk without benefit.`,
    },
    {
      id: 'q5',
      question: `A 40-year-old driver involved in a high-speed frontal collision is haemodynamically stable. His supine chest radiograph shows a widened mediastinum and loss of the aortic knuckle contour. Which investigation should be performed next?`,
      options: [
        `Erect posteroanterior chest radiograph`,
        `Transthoracic echocardiography`,
        `Catheter aortography`,
        `CT angiography of the chest`,
        `Barium swallow`,
      ],
      correctAnswer: 3,
      explanation: `A deceleration injury with a widened mediastinum and an abnormal aortic knuckle raises suspicion of blunt thoracic aortic injury. In a stable patient, CT angiography is the investigation of choice: it is highly sensitive, quick and shows other injuries too. Catheter aortography has largely been replaced for diagnosis. An erect film is often impossible in multiple trauma and cannot exclude injury. Transthoracic echocardiography does not adequately image the aortic isthmus. A barium swallow evaluates the oesophagus, not the aorta.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old man was crushed by a truck. He has paradoxical movement of a segment of the right chest wall, with fractures of ribs 4–7 each in two places. His SpO2 is 86% on high-flow oxygen and arterial PaCO2 is rising. What is the main cause of his hypoxia?`,
      options: [
        `Underlying pulmonary contusion and pain-limited ventilation`,
        `Pendelluft movement of air between the two lungs`,
        `Paradoxical motion of the flail segment itself`,
        `Mediastinal flutter with reduced venous return`,
        `Pneumothorax from the rib fragments`,
      ],
      correctAnswer: 0,
      explanation: `Current understanding is that hypoxia in flail chest is caused mainly by the contused lung beneath the segment (shunt and reduced compliance) and by hypoventilation due to pain. Treatment therefore targets the lung and analgesia. The pendelluft theory of air shuttling between lungs is no longer accepted as the main mechanism. The paradoxical movement itself contributes relatively little. Mediastinal flutter is a feature of open pneumothorax. A pneumothorax may coexist but would be identified and drained; it is not the inherent mechanism of flail chest hypoxia.`,
    },
    {
      id: 'q7',
      question: `A 25-year-old man has a gaping wound in the right chest wall from a machete attack, about 4 cm across, through which air is heard moving with each breath. He is distressed and hypoxic. Which immediate step is correct?`,
      options: [
        `Close the wound primarily with interrupted sutures in the emergency room`,
        `Pack the wound tightly with gauze and tape it on all four sides`,
        `Insert a chest drain directly through the wound`,
        `Apply a sterile occlusive dressing taped on three sides, then insert a drain through a separate incision`,
        `Perform needle decompression in the second intercostal space`,
      ],
      correctAnswer: 3,
      explanation: `An open pneumothorax with a defect larger than about two-thirds of the tracheal diameter is treated with a three-sided occlusive dressing (or vented seal) that acts as a flutter valve, followed by a chest drain through a separate incision. Closing or sealing the wound on four sides before a drain is in place risks tension pneumothorax. Inserting the drain through the wound increases infection and malposition. Needle decompression does not address the open wound.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old man who was in a car crash had a chest drain inserted for a right pneumothorax. Despite the drain being correctly positioned, there is continuous heavy bubbling, extensive subcutaneous emphysema, and the lung remains collapsed. CT shows the collapsed lung lying dependently away from the hilum. What is the most likely diagnosis?`,
      options: [
        `Oesophageal rupture`,
        `Main bronchus disruption`,
        `Diaphragmatic rupture`,
        `Drain side hole outside the chest wall`,
        `Simple lung laceration`,
      ],
      correctAnswer: 1,
      explanation: `A large persistent air leak, failure of lung re-expansion despite a correctly placed drain, subcutaneous emphysema and the "fallen lung" sign (the lung dropping away from the hilum) indicate tracheobronchial disruption, usually within 2.5 cm of the carina. Bronchoscopy confirms it. Oesophageal rupture causes pneumomediastinum and pleural contamination but not a fallen lung. A drain hole outside the chest causes leak and emphysema, but the drain was confirmed in position. A simple lung laceration normally seals once the lung re-expands.`,
    },
    {
      id: 'q9',
      question: `A 50-year-old woman is struck on the sternum by a steering wheel. She is stable. Her ECG shows sinus rhythm with no abnormality, and her troponin I is normal. Which statement best describes her cardiac management?`,
      options: [
        `Admit to coronary care for 48 hours of telemetry`,
        `Perform transthoracic echocardiography before discharge`,
        `Repeat troponin daily for three days`,
        `Start a beta-blocker to prevent arrhythmia`,
        `Clinically significant blunt cardiac injury is excluded; no further cardiac workup is needed`,
      ],
      correctAnswer: 4,
      explanation: `The EAST guideline states that a normal ECG together with a normal troponin I excludes clinically significant blunt cardiac injury, so no further cardiac investigation is required on cardiac grounds. Admission for telemetry is indicated if the ECG is abnormal or troponin is raised. Echocardiography is reserved for haemodynamic instability or persistent arrhythmia. Serial daily troponin adds nothing when initial tests are normal. Prophylactic beta-blockade has no role in blunt cardiac injury screening.`,
    },
    {
      id: 'q10',
      question: `A 19-year-old man with a stab wound to the left fifth intercostal space in the anterior axillary line was found pulseless 5 minutes before arrival. On arrival there is pupillary reaction and organised electrical activity but no palpable pulse. A trauma surgeon is present. What is the most appropriate management?`,
      options: [
        `Continue closed chest compressions and give adrenaline`,
        `Declare death because of absent pulse`,
        `Resuscitative left anterolateral thoracotomy`,
        `Pericardiocentesis followed by CT`,
        `Bilateral needle decompression only`,
      ],
      correctAnswer: 2,
      explanation: `A pulseless patient with signs of life after penetrating thoracic injury is the group in whom the EAST guideline strongly recommends resuscitative thoracotomy, with the best survival rates of any group. A left anterolateral thoracotomy allows release of tamponade, control of haemorrhage, cardiac massage and aortic cross-clamping. Closed compressions are ineffective in an empty or compressed heart. Declaring death ignores clear signs of life. Pericardiocentesis is a weak bridge and CT is irrelevant in arrest. Decompression alone does not address cardiac or vascular injury.`,
    },
    {
      id: 'q11',
      question: `A 32-year-old man had a chest drain inserted 5 days ago for a traumatic haemothorax. The drain has stopped draining, but chest radiograph and ultrasound show a persistent, loculated collection estimated at about 600 mL. He is afebrile. What is the best management?`,
      options: [
        `Remove the drain and repeat imaging in six weeks`,
        `Video-assisted thoracoscopic evacuation now`,
        `Insert a second and third chest drain`,
        `Commence a six-week course of oral antibiotics`,
        `Plan decortication after three months`,
      ],
      correctAnswer: 1,
      explanation: `This is a retained haemothorax. Early VATS evacuation, ideally within 3–7 days, is the most effective intervention and reduces later empyema and fibrothorax, as shown by the AAST multicentre study. Leaving the clot risks infection and a trapped lung. Additional drains rarely clear clotted blood and add infection risk. Antibiotics do not remove the clot and there is no infection yet. Delayed decortication is reserved for established fibrothorax and accepts months of morbidity that early evacuation could prevent.`,
    },
    {
      id: 'q12',
      question: `A 26-year-old man has a stab wound to the left lower chest at the seventh intercostal space in the anterior axillary line, below the nipple line. He is stable, with mild local tenderness, no peritonitis and normal breath sounds. Chest radiograph and CT are normal. What is the most appropriate step to exclude a significant occult injury?`,
      options: [
        `Diagnostic laparoscopy`,
        `Discharge with advice to return if symptoms develop`,
        `Repeat chest radiograph in 24 hours only`,
        `Insert a prophylactic left chest drain`,
        `Barium meal and follow-through`,
      ],
      correctAnswer: 0,
      explanation: `Left thoracoabdominal stab wounds carry a significant risk of small diaphragmatic injury, which CT frequently misses. Left untreated, such defects enlarge and present later with herniation and strangulation. Diagnostic laparoscopy is recommended in stable patients to detect and repair the defect. Discharge or a single repeat radiograph will miss it. A prophylactic chest drain is not indicated without pneumothorax or haemothorax. A barium study is insensitive for a small diaphragmatic tear and is not used in acute evaluation.`,
    },
    {
      id: 'q13',
      question: `A 34-year-old man has a gunshot wound entering the right chest and exiting the left chest. He is haemodynamically stable after bilateral chest drains. Later, particulate matter appears in the left drain. Which injury must be excluded urgently?`,
      options: [
        `Thoracic duct injury`,
        `Tracheal injury`,
        `Diaphragmatic rupture with gastric herniation only`,
        `Blunt cardiac injury`,
        `Oesophageal perforation`,
      ],
      correctAnswer: 4,
      explanation: `A transmediastinal gunshot wound and particulate matter or food in the drain strongly suggest oesophageal perforation, which carries high mortality if repair is delayed. Contrast swallow and oesophagoscopy are used together, and early repair with buttressing and drainage is needed. Thoracic duct injury causes milky chyle, not particulate matter. Tracheal injury causes air leak. Diaphragmatic injury with gastric injury is possible but less consistent with a transmediastinal track. Blunt cardiac injury is not the mechanism here.`,
    },
    {
      id: 'q14',
      question: `A 6-year-old boy is hit by a car. He is tachypnoeic and hypoxic. His chest radiograph shows a patchy opacity in the right lung but no rib fractures. Which statement is most accurate?`,
      options: [
        `Absence of rib fractures means significant chest injury is unlikely`,
        `The opacity is aspiration and needs immediate bronchoscopy`,
        `He should receive generous crystalloid to prevent renal injury`,
        `Pulmonary contusion is likely because the compliant chest wall transmits energy without fracture`,
        `High-dose corticosteroids should be started to limit contusion`,
      ],
      correctAnswer: 3,
      explanation: `Children have a compliant chest wall, so significant energy can cause pulmonary contusion without rib fractures. The patchy, non-segmental opacity in a hypoxic child after a crash is most consistent with contusion, which may worsen over 24–72 hours. Absence of fractures is falsely reassuring. Aspiration is possible but does not need routine bronchoscopy. Liberal crystalloid worsens contused lung; judicious fluids are advised. Corticosteroids have no proven benefit in pulmonary contusion and are not recommended.`,
    },
    {
      id: 'q15',
      question: `A trauma patient's chest drain was inserted by a house officer using a trocar at the level of the eighth intercostal space in the midaxillary line. Shortly after, blood-stained fluid with bile appears in the bottle and the patient becomes peritonitic. What is the most likely explanation?`,
      options: [
        `Massive haemothorax from the intercostal artery`,
        `Oesophageal rupture`,
        `Intra-abdominal placement with liver or bowel injury`,
        `Thoracic duct injury`,
        `Re-expansion pulmonary oedema`,
      ],
      correctAnswer: 2,
      explanation: `A drain inserted too low (eighth space) with a trocar can easily pass through the diaphragm, which rises to the fourth or fifth space in expiration, and injure the liver, spleen or bowel. Bile and peritonitis confirm intra-abdominal placement. Intercostal bleeding gives blood without bile or peritonitis. Oesophageal rupture causes gastric content in the chest but not peritonism from a drain. Thoracic duct injury produces chyle. Re-expansion oedema causes hypoxia and frothy sputum, not bile in the bottle.`,
    },
    {
      id: 'q16',
      question: `A 38-year-old man with a stable, contained grade III blunt thoracic aortic injury on CT also has a splenic injury being managed non-operatively. His blood pressure is 160/90 mmHg and pulse 110 per minute. What is the most appropriate immediate medical therapy?`,
      options: [
        `Sodium nitroprusside infusion alone`,
        `Oral amlodipine`,
        `Intravenous esmolol infusion to control heart rate and blood pressure`,
        `Fluid restriction only`,
        `Intravenous furosemide`,
      ],
      correctAnswer: 2,
      explanation: `Anti-impulse therapy reduces shear stress on the injured aorta and the risk of rupture until repair. A short-acting intravenous beta-blocker such as esmolol is used first to lower heart rate below about 100 per minute and systolic pressure to roughly 100–120 mmHg. A vasodilator such as nitroprusside used alone causes reflex tachycardia and increased shear. Oral amlodipine is too slow and imprecise. Fluid restriction and furosemide do not control the rate of pressure rise and may be harmful with splenic injury.`,
    },
    {
      id: 'q17',
      question: `A 31-year-old woman, 32 weeks pregnant, sustains blunt chest trauma with a left pneumothorax requiring a chest drain. Which modification of the usual technique is most appropriate?`,
      options: [
        `Use the second intercostal space in the midclavicular line for the drain`,
        `Avoid chest drains in pregnancy and aspirate repeatedly`,
        `Insert the drain lower, at the seventh space, to avoid the uterus`,
        `Place the patient flat supine for the procedure`,
        `Insert the drain one or two intercostal spaces higher than usual, with left uterine displacement`,
      ],
      correctAnswer: 4,
      explanation: `In late pregnancy the diaphragm is elevated, so a drain should be placed one or two intercostal spaces higher than usual to avoid entering the abdomen, and aortocaval compression is relieved by manual left uterine displacement or tilt. The second space midclavicular line is used for needle decompression in children, not for drains here. Drains are not contraindicated in pregnancy. A lower insertion risks abdominal entry. Lying flat supine worsens aortocaval compression and reduces cardiac output.`,
    },
    {
      id: 'q18',
      question: `A 24-year-old man arrives 10 days after a stab wound to the right chest, treated initially at a private clinic. He has fever, pleuritic pain and a right pleural collection. Ultrasound shows a loculated, echogenic collection with septations, and aspiration yields thick pus. Which is the most appropriate management?`,
      options: [
        `Drainage with antibiotics, and VATS or thoracotomy for decortication if the lung remains trapped`,
        `Oral antibiotics and review in two weeks`,
        `Repeated needle aspiration twice weekly`,
        `Bronchoscopy to exclude a bronchial foreign body`,
        `Immediate pneumonectomy`,
      ],
      correctAnswer: 0,
      explanation: `This is post-traumatic empyema, a common complication of late presentation. Management is adequate drainage and antibiotics guided by culture, with early VATS or open decortication when septations or a trapped lung prevent full drainage and re-expansion. Oral antibiotics alone cannot clear an established collection of pus. Repeated aspiration fails in loculated empyema. Bronchoscopy does not address the pleural infection. Pneumonectomy is never the treatment of uncomplicated empyema and carries very high mortality.`,
    },
    {
      id: 'q19',
      question: `During a resuscitative left anterolateral thoracotomy for a stab wound, the pericardium is tense and blue. When opening it, which technique is correct?`,
      options: [
        `Incise transversely across the phrenic nerve to maximise exposure`,
        `Aspirate with a needle only, leaving the pericardium closed`,
        `Open the pericardium posterior to the phrenic nerve near the hilum`,
        `Open longitudinally anterior to the phrenic nerve and evacuate the clot`,
        `Delay opening until the aorta has been cross-clamped for 30 minutes`,
      ],
      correctAnswer: 3,
      explanation: `The pericardium is opened longitudinally, anterior to and parallel with the phrenic nerve, so that the nerve is preserved; clot is evacuated and the heart delivered for repair. A transverse incision across the nerve causes diaphragmatic paralysis. Needle aspiration in an open chest is pointless and often fails with clot. Opening posterior to the nerve near the hilum gives poor access and risks the pulmonary vessels. Delaying relief of tamponade while clamping the aorta wastes the most time-critical step.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old ventilated patient in intensive care after a road crash has six right rib fractures with a flail segment and cannot be weaned after 5 days despite optimal analgesia. Rib plating is available. What is the most appropriate consideration?`,
      options: [
        `Continue ventilation until the fractures heal naturally over 6–8 weeks`,
        `Surgical stabilisation of the rib fractures`,
        `External chest wall traction with towel clips`,
        `Tracheostomy and discharge to a long-term ventilation unit`,
        `Strapping the flail segment with adhesive tape`,
      ],
      correctAnswer: 1,
      explanation: `Flail chest with failure to wean from the ventilator is a recognised indication for surgical stabilisation of rib fractures. Randomised trials showed shorter ventilation and intensive care stay and less pneumonia after fixation in ventilated flail chest. Prolonged internal pneumatic stabilisation exposes the patient to ventilator-associated pneumonia and is no longer standard. External traction is historical. Tracheostomy may be required but does not address the chest wall. Strapping restricts ventilation and does not stabilise fractures.`,
    },
    {
      id: 'q21',
      question: `A 29-year-old man after a crash is hypotensive. FAST shows no intraperitoneal or pericardial fluid, and there is no pelvic or long-bone injury. His neck veins are flat and the left chest is dull with reduced breath sounds. Chest radiograph shows a white-out of the left hemithorax. Ultrasound confirms a large left pleural collection. What is the most likely cause of his shock?`,
      options: [
        `Tension pneumothorax`,
        `Cardiac tamponade`,
        `Neurogenic shock`,
        `Blunt cardiac injury`,
        `Haemothorax`,
      ],
      correctAnswer: 4,
      explanation: `A white-out of the left hemithorax with a large fluid collection, flat neck veins and hypotension indicates haemorrhagic shock from a large haemothorax, with no abdominal or pelvic source to compete with it. It needs a large-bore drain and preparation for thoracotomy. Tension pneumothorax gives hyper-resonance and distended veins. Tamponade gives distended veins and pericardial fluid, and the FAST pericardial view is normal. Neurogenic shock causes bradycardia and warm peripheries without a pleural collection. Blunt cardiac injury does not produce a pleural white-out.`,
    },
    {
      id: 'q22',
      question: `A 44-year-old man has a chest drain for a traumatic haemothorax. Five days later the drain fluid becomes milky white. Fluid analysis shows a high triglyceride level. What is the first-line management?`,
      options: [
        `Immediate thoracic duct ligation by thoracotomy`,
        `Continued drainage with a fat-free diet supplemented by medium-chain triglycerides`,
        `Remove the drain and observe`,
        `Start broad-spectrum antibiotics for empyema`,
        `Intrapleural fibrinolytic therapy`,
      ],
      correctAnswer: 1,
      explanation: `Milky drain fluid rich in triglycerides indicates chylothorax from thoracic duct injury. Most traumatic chylothoraces respond to conservative management: continued drainage, a fat-free diet with medium-chain triglycerides (absorbed directly into the portal circulation) or parenteral nutrition, and sometimes octreotide. Duct ligation is reserved for persistent high-volume leaks. Removing the drain allows re-accumulation. Chyle is not pus, so antibiotics for empyema are not indicated. Fibrinolytics are used for clotted haemothorax, not chyle.`,
    },
    {
      id: 'q23',
      question: `A 23-year-old man has a stab wound in the left parasternal region. He is fully stable, with no distended neck veins and a normal blood pressure. Bedside FAST is equivocal for pericardial fluid because of subcutaneous emphysema. What is the most appropriate next step?`,
      options: [
        `Subxiphoid pericardial window under general anaesthesia`,
        `Discharge with outpatient echocardiography`,
        `Emergency department thoracotomy`,
        `Blind pericardiocentesis`,
        `Insert a right chest drain`,
      ],
      correctAnswer: 0,
      explanation: `A stable patient with a wound in the cardiac box and an equivocal pericardial ultrasound needs a definitive test for haemopericardium. A subxiphoid pericardial window under general anaesthesia, with readiness to proceed to sternotomy, provides it. Discharge risks missing a cardiac injury that can cause sudden tamponade. Emergency department thoracotomy is for patients in or near arrest, not stable ones. Blind pericardiocentesis has high false-negative and complication rates. A right chest drain addresses neither the left-sided wound nor the pericardium.`,
    },
    {
      id: 'q24',
      question: `A 2-year-old child is brought by a caregiver who reports a fall from a sofa. Chest radiograph shows multiple posterior rib fractures of different ages. The child is otherwise stable. What is the most important next step in addition to medical care?`,
      options: [
        `Reassure the caregiver that falls from furniture commonly cause rib fractures`,
        `Arrange bone densitometry as the priority`,
        `Initiate child protection procedures for suspected non-accidental injury`,
        `Discharge home with analgesia and clinic follow-up`,
        `Perform surgical stabilisation of the rib fractures`,
      ],
      correctAnswer: 2,
      explanation: `Posterior rib fractures, especially of different ages, in a young child with a trivial mechanism are highly suspicious of non-accidental injury because the compliant paediatric chest rarely fractures without major force. Child protection procedures, a skeletal survey and multidisciplinary assessment are required. Falls from a sofa do not explain multiple posterior fractures. Bone disease may be considered later but is not the priority. Discharge may return the child to danger. Rib fixation is not indicated in children with such fractures.`,
    },
    {
      id: 'q25',
      question: `A 36-year-old man has a right chest drain after a stab wound. The initial drainage was 600 mL. Over the next 3 hours the drain produces 250 mL, 240 mL and 260 mL of fresh blood, and he needs ongoing transfusion to maintain blood pressure. What is the most appropriate management?`,
      options: [
        `Clamp the drain for one hour and reassess`,
        `Insert a second chest drain`,
        `Continue observation until drainage exceeds 1,500 mL in total`,
        `Urgent thoracotomy`,
        `Start intrapleural fibrinolytics`,
      ],
      correctAnswer: 3,
      explanation: `Continued drainage above 200 mL per hour for 2–4 hours with an ongoing transfusion requirement indicates persistent bleeding, usually from a systemic vessel, and is an indication for urgent thoracotomy. Clamping the drain hides the bleeding and risks tension physiology. A second drain does not control the source. Waiting for an arbitrary cumulative total ignores the patient's physiology and transfusion needs. Fibrinolytics are used for retained clot after bleeding has stopped and are contraindicated with active haemorrhage.`,
    },
  ],
};

export default article;
