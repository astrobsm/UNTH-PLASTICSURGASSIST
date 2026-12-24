import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Minimally Invasive Surgery: Laparoscopic and Robotic Principles',

  overview: `Minimally invasive surgery (MIS) has changed the way abdominal, pelvic and thoracic operations are done in the last four decades. An operation that once needed a long laparotomy wound, a week in hospital and six weeks off work can now often be done through three or four small incisions, with the patient home within a day or two. Laparoscopic cholecystectomy became the standard operation for symptomatic gallstones within a few years of its introduction in the late 1980s, and laparoscopic appendicectomy, hernia repair, fundoplication, colectomy, nephrectomy, hysterectomy and bariatric surgery followed. Robotic platforms, which place computer-controlled wristed instruments between the surgeon's hands and the patient, are now widely used in high-income countries for pelvic and other complex operations.

The benefits are real but they are not free. MIS changes the physiology of the patient (through the pneumoperitoneum and the steep positions it requires), changes the hazards of the operation (blind access, stray electrosurgical energy, loss of touch and of three-dimensional vision) and depends heavily on equipment, maintenance, training and teamwork. The complications most feared in laparoscopy, such as major vascular injury at entry, unrecognised bowel injury, gas embolism and bile duct injury, are uncommon, but they are severe and in many cases preventable by sound technique.

This lecture sets out the principles that apply to every laparoscopic and robotic operation, whatever the specialty. It covers definitions and history, the advantages and limitations of MIS and the evidence behind them, the equipment and the imaging chain, the physiology of the pneumoperitoneum and of positioning, patient selection and preparation, the techniques of safe peritoneal access, port placement and ergonomics, energy devices and their dangers, intraoperative and postoperative complications and how to manage them, the safe cholecystectomy as the model operation, special groups (pregnancy, children, the elderly, the obese), the principles of robotic surgery, and training and practice in resource-limited settings such as ours.

For the final-year student the aim is to understand what laparoscopy does to the patient, to know its contraindications and complications, and to recognise the postoperative patient who is not recovering as expected. For the resident the aim is deeper: to be able to obtain access safely, to troubleshoot the equipment, to use energy without causing harm, to manage a crisis such as haemorrhage or gas embolism, to know when to convert, and to answer the principles questions that appear regularly in the WACS and NPMCN Part I and Part II examinations.`,

  learningObjectives: [
    'Define minimally invasive surgery, laparoscopy, thoracoscopy, endoscopic and robotic surgery, and describe their advantages and limitations with reference to the main comparative trials.',
    'Describe the components of the laparoscopic imaging chain and insufflation system, and troubleshoot common equipment failures during an operation.',
    'Explain the cardiovascular, respiratory, renal and cerebral effects of carbon dioxide pneumoperitoneum and of patient positioning, and apply them to patient selection and anaesthetic planning.',
    'Compare the closed (Veress), open (Hasson), optical and direct trocar entry techniques, list the tests that confirm Veress placement, and choose an entry site for a patient with previous surgery.',
    'Apply the principles of port placement, triangulation and ergonomics to plan the ports for a given operation.',
    'Explain how monopolar, bipolar, advanced bipolar and ultrasonic energy work, and describe the mechanisms of stray energy injury (insulation failure, direct coupling and capacitive coupling) and how to prevent them.',
    'Recognise and manage the intraoperative complications of laparoscopy, including major vascular injury, bowel and bladder injury, gas embolism, surgical emphysema, capnothorax and hypercarbia.',
    'Recognise the postoperative complications of laparoscopy, particularly delayed presentation of bowel injury and port-site hernia, and plan investigation and treatment.',
    'Describe the critical view of safety and the bail-out options in difficult laparoscopic cholecystectomy.',
    'Adapt laparoscopic technique for pregnancy, children, the elderly and the obese patient.',
    'Describe the principles, advantages, limitations and evidence base of robotic surgery.',
    'Discuss training, simulation, the learning curve, and the delivery of safe MIS in resource-limited settings, including gasless laparoscopy and the maintenance of equipment.',
  ],

  sections: [
    {
      title: 'Definitions, history and scope',
      content: `**Minimally invasive surgery** is the performance of an operation through small incisions or natural orifices, using a camera and long instruments, with the aim of reducing the trauma of access while achieving the same operation inside. The term is about the access, not the operation: a laparoscopic colectomy removes the same bowel and lymph nodes as an open one. Its family includes laparoscopy (abdomen and pelvis), thoracoscopy or video-assisted thoracoscopic surgery (VATS), retroperitoneoscopy, arthroscopy, endoscopic extraperitoneal surgery (for example totally extraperitoneal hernia repair), flexible endoscopic surgery and robot-assisted surgery.

Several related terms are used in examinations and in operation notes, and they are not interchangeable.`,
      subsections: [
        {
          title: 'Terms you must be able to define',
          content: `| Term | Meaning |
|---|---|
| Laparoscopy | Inspection and operation in the peritoneal cavity through ports, usually with a gas pneumoperitoneum |
| Diagnostic laparoscopy | Laparoscopy to establish a diagnosis or stage disease, with or without biopsy |
| Hand-assisted laparoscopic surgery | A hand is placed inside through a sealed port while laparoscopy continues |
| Laparoscopic-assisted surgery | Part of the operation (often an anastomosis or extraction) is done through a small open incision |
| Conversion | Changing from a laparoscopic to an open approach before the operation is complete |
| Single-incision laparoscopic surgery | All instruments pass through one (usually umbilical) incision |
| NOTES | Natural orifice transluminal endoscopic surgery through the stomach, vagina or rectum |
| Robot-assisted surgery | The surgeon controls wristed instruments and a camera from a console, through a computer |
| Gasless laparoscopy | The abdominal wall is lifted mechanically instead of with gas |

Conversion should be recorded as a decision, not as a failure. A timely conversion made for safety, for lack of progress or for bleeding that cannot be controlled is good surgery. A conversion forced by an injury after a long struggle is a different event and should be described as such.`,
        },
        {
          title: 'A brief history',
          content: `Kelling in Germany examined the abdomen of a dog with a cystoscope and air insufflation in 1901, and Jacobaeus in Sweden reported laparoscopy and thoracoscopy in humans in 1910, and Veress described his spring-loaded needle in 1938 for producing therapeutic pneumothorax in tuberculosis; the needle was later adopted for pneumoperitoneum. Gynaecologists, particularly Kurt Semm in Germany, developed operative laparoscopy and many of the instruments still used. The rod-lens system of Hopkins and the cold-light fibre-optic source made clear images possible, and the solid-state video camera in the 1980s allowed the whole team to see the operation on a monitor, which was the true turning point.

Mühe in Germany performed a laparoscopic cholecystectomy in 1985 and Mouret in France performed a video-laparoscopic cholecystectomy in 1987, and the operation spread around the world within a few years, and early experience showed a rise in bile duct injury during the learning curve, which led Strasberg in 1995 to describe the critical view of safety. Laparoscopic colorectal surgery, meanwhile, was held back by early reports of port-site metastases until randomised trials (COST, COLOR, CLASICC) in the 2000s showed oncological equivalence. Robotic systems were developed from military telesurgery research, and the da Vinci system received regulatory approval in the United States in 2000.`,
        },
      ],
    },
    {
      title: 'Advantages, limitations and evidence',
      content: `The benefits of MIS come mainly from reducing the size of the abdominal wall wound. Pain is less, so the patient breathes and mobilises earlier, needs fewer opioids and has fewer chest complications. The small incisions mean fewer wound infections, less dehiscence and much less incisional hernia. Bowel handling and exposure to air are reduced, so ileus is shorter and adhesions are fewer. The patient returns to normal activity and work sooner, which matters in an economy where many people are self-employed and paid by the day. The magnified view helps fine dissection in deep, narrow spaces such as the pelvis and the hiatus, and the whole team sees what the surgeon sees, which is valuable for teaching.

The limitations are equally important. The surgeon loses direct touch and the ability to palpate, sees a two-dimensional image unless a 3D system is used, works with long rigid instruments that pivot at the abdominal wall (the fulcrum effect, so the tip moves in the opposite direction to the hand) and has a limited range of movement. Bleeding is harder to control because the field is small and suction removes gas and the view. Operations take longer during the learning curve. The equipment is expensive, needs maintenance and a steady power supply, and disposable instruments add cost per case. Above all, MIS adds its own complications: access injuries, physiological effects of the pneumoperitoneum and stray energy injuries.`,
      subsections: [
        {
          title: 'Open versus laparoscopic surgery',
          content: `| Feature | Open surgery | Laparoscopic surgery |
|---|---|---|
| Wound pain and analgesic need | Greater | Less |
| Wound infection and incisional hernia | More common | Less common |
| Hospital stay and return to work | Longer | Shorter |
| Postoperative pulmonary function | More impaired | Better preserved |
| Tactile feedback | Full | Reduced, indirect |
| Vision | Three-dimensional, wide | Magnified, usually 2D, narrow field |
| Control of major bleeding | Direct pressure, wide exposure | More difficult; may need conversion |
| Access hazards | Few | Veress and trocar injuries |
| Physiological stress from access | Large wound | Pneumoperitoneum and positioning |
| Equipment and cost | Low | High capital and running costs |
| Learning curve | Shorter | Longer |`,
        },
        {
          title: 'What the evidence shows',
          content: `The evidence base is strongest for a handful of common operations.

- Cholecystectomy: laparoscopic cholecystectomy gives less pain, a shorter stay and faster return to work than open cholecystectomy, and is the standard of care for symptomatic gallstones. Bile duct injury was more frequent in the early laparoscopic era, and safe technique is the answer rather than a return to open surgery.
- Appendicectomy: laparoscopy gives fewer wound infections, less pain and a shorter stay, with a small increase in intra-abdominal abscess in some older trials. It is particularly helpful in women of reproductive age, where it allows the pelvis to be inspected, and in the obese.
- Colorectal cancer: the COST trial in North America, the COLOR trial in Europe and the CLASICC trial in the United Kingdom showed that laparoscopic colectomy for colon cancer gives equivalent survival and recurrence with faster short-term recovery. Laparoscopic rectal cancer surgery is more demanding, and trials such as COLOR II supported it in experienced hands, while ACOSOG Z6051 and ALaCaRT did not show non-inferiority for pathological outcomes.
- Inguinal hernia: laparoscopic (TAPP or TEP) repair gives less chronic pain and faster return to work than open mesh repair, with similar recurrence in experienced hands, and is especially useful for bilateral and recurrent hernias.
- Antireflux and bariatric surgery: laparoscopy is the standard approach.

Benefits found in trials from specialist centres do not automatically transfer to every hospital. Outcome depends on case selection, training, equipment and the team.`,
        },
      ],
    },
    {
      title: 'Equipment and the operating room',
      content: `Laparoscopy is equipment-dependent surgery, and every member of the team should know how the system fits together and what to do when it fails. The usual stack (tower) holds the camera control unit, the light source, the insufflator, the electrosurgical generator and the recorder, with one or two monitors positioned in line with the surgeon's view.`,
      subsections: [
        {
          title: 'The imaging chain',
          content: `The image passes through a chain, and a fault anywhere in it degrades the picture.

1. Light source: xenon or LED, producing intense cold light.
2. Light cable: a bundle of glass fibres; broken fibres (seen as dark spots when the cable end is held to the light) reduce brightness. The tip becomes very hot and can burn drapes or the patient if left lying on them.
3. Telescope (laparoscope): a Hopkins rod-lens system, usually 10 mm or 5 mm, with a viewing angle of 0 or 30 degrees. The 30-degree telescope lets the surgeon look around structures by rotating the scope, and is the usual choice for cholecystectomy and hiatal surgery.
4. Camera head and control unit: converts the image to a video signal; it must be white-balanced against a white swab before use, and focused.
5. Monitor: high-definition or 4K, ideally positioned directly in front of the operating surgeon at or slightly below eye level.

Fogging is the commonest nuisance. It occurs when a cold lens enters the warm, humid abdomen and is prevented by warming the scope in warm saline, using anti-fog solution and keeping the insufflation port away from the camera port. A dark picture suggests a light-source or cable fault, a blood-stained lens or a wrong camera setting. A red or blue tint suggests a missed white balance.`,
        },
        {
          title: 'Insufflator and gases',
          content: `The insufflator delivers gas at a set pressure and flow, measures the intra-abdominal pressure and stops flow when the set pressure is reached. The usual set pressure for adults is 12–15 mmHg, and lower pressures are used where possible. A high-flow insufflator (up to 40 L/min or more) compensates for leaks and suction.

Carbon dioxide is the standard gas because it is non-combustible, cheap, colourless and highly soluble in blood, so that small amounts entering a vessel are absorbed quickly and cleared by the lungs, making gas embolism less dangerous than with air. Its drawbacks are absorption causing hypercarbia and acidosis, and peritoneal irritation that contributes to shoulder-tip pain.

| Gas | Advantages | Disadvantages |
|---|---|---|
| Carbon dioxide | Non-flammable, highly soluble, cheap | Hypercarbia, acidosis, peritoneal irritation |
| Nitrous oxide | Less peritoneal irritation, less pain | Supports combustion, bowel distension |
| Helium or argon | No hypercarbia | Poorly soluble, so embolism is more dangerous |
| Air | Free | Supports combustion, poorly soluble |

Warmed, humidified CO2 has been used to reduce hypothermia in long operations, with modest benefit. Smoke evacuation systems reduce the exposure of theatre staff to surgical plume.`,
        },
        {
          title: 'Instruments and ports',
          content: `Ports (trocars and cannulas) range from 3 to 15 mm and carry a valve to prevent gas leak and a side tap for insufflation. Trocars may be bladed, bladeless (dilating), conical or optical (with a clear tip through which the layers can be seen as the trocar is advanced). Reusable metal ports and disposable plastic ports are both used; hybrid ports, a metal cannula held in a plastic anchoring collar, are dangerous with monopolar energy because of capacitive coupling.

Working instruments include atraumatic graspers, toothed graspers, Maryland dissectors, scissors, hook diathermy, needle holders, clip applicators, staplers, suction-irrigation devices, retractors (for example the liver retractor) and specimen retrieval bags. Rotating, insulated instruments with a connection for monopolar current are standard. Every instrument should be inspected for insulation defects before use.`,
        },
        {
          title: 'Theatre layout and ergonomics',
          content: `The surgeon, the target organ and the monitor should lie in a straight line (the coaxial alignment), so that the surgeon looks straight ahead rather than twisting the neck. The monitor should be about 1–2 metres away at, or slightly below, eye level. The table height should allow the surgeon's elbows to stay close to the body at about 90–120 degrees, which usually means the table is lower than for open surgery. Foot pedals for diathermy should be placed where they can be found without looking.

Poor ergonomics causes neck, shoulder and back pain in laparoscopic surgeons, and musculoskeletal symptoms are reported by a large proportion of surgeons in surveys. Planning the room is part of the operation and is a good habit to teach the whole team from the start.`,
        },
      ],
    },
    {
      title: 'Physiology of the pneumoperitoneum',
      content: `The pneumoperitoneum affects the patient in two ways: mechanically, through the raised intra-abdominal pressure (IAP), and chemically, through the absorption of carbon dioxide. Positioning adds a third set of effects. Most healthy patients tolerate a pressure of 12–15 mmHg well, but the effects are clinically important in patients with heart failure, ischaemic heart disease, chronic lung disease, renal impairment, raised intracranial pressure, hypovolaemia or obesity, and in pregnancy. The European Association for Endoscopic Surgery (EAES) guideline recommends using the lowest pressure that gives adequate exposure.`,
      subsections: [
        {
          title: 'Cardiovascular effects',
          content: `- Venous return falls when the IAP compresses the inferior vena cava, especially in a hypovolaemic patient or in the head-up (reverse Trendelenburg) position. Preload and cardiac output fall.
- Systemic vascular resistance rises, through mechanical compression of the aorta and splanchnic vessels and through release of vasopressin, catecholamines and activation of the renin–angiotensin system. Mean arterial pressure therefore usually rises while cardiac output falls.
- Cardiac output typically falls at the start of insufflation and partly recovers; adequate preload (fluid loading) and modest pressures reduce the fall.
- Arrhythmias occur. Peritoneal stretch during rapid insufflation can cause a vagal bradycardia and even asystole, which is treated by releasing the gas and giving an anticholinergic. Hypercarbia and catecholamines can cause tachyarrhythmias.
- In a healthy patient these changes are of little consequence. In a patient with poor ventricular function, the combined rise in afterload and fall in preload can precipitate failure or ischaemia.`,
        },
        {
          title: 'Respiratory effects and carbon dioxide',
          content: `The diaphragm is pushed upwards, so functional residual capacity and lung compliance fall, airway pressures rise and basal atelectasis increases, worsening ventilation–perfusion mismatch. The steep head-down position adds to this. The carina moves upwards relative to the tracheal tube, and a tube placed correctly in the supine patient can slip into the right main bronchus after insufflation and head-down tilt, presenting as a fall in oxygen saturation and a rise in airway pressure.

Carbon dioxide is absorbed across the peritoneum and the arterial CO2 (PaCO2) rises, causing respiratory acidosis unless the anaesthetist increases minute ventilation. Absorption is greater with extraperitoneal insufflation (hernia, retroperitoneal and pelvic surgery), with subcutaneous emphysema and during long operations. The end-tidal CO2 (ETCO2) is monitored continuously; the gap between ETCO2 and PaCO2 widens in patients with lung disease, so a normal ETCO2 can hide significant hypercarbia in a patient with chronic obstructive pulmonary disease, and arterial blood gas measurement is advisable in long cases.

A sudden rise in ETCO2 suggests increased absorption (subcutaneous emphysema, extraperitoneal gas, capnothorax) or malignant hyperthermia. A sudden fall in ETCO2 with hypotension suggests gas embolism, a fall in cardiac output, or a disconnected circuit.`,
        },
        {
          title: 'Renal, splanchnic and cerebral effects',
          content: `- Renal: raised IAP reduces renal blood flow and glomerular filtration through compression of the renal veins and parenchyma and through raised antidiuretic hormone. Intraoperative oliguria is common and usually reverses when the gas is released; it is not by itself a reason to give large volumes of fluid.
- Splanchnic: mesenteric and hepatic blood flow fall at higher pressures, which may matter in patients with mesenteric vascular disease or cirrhosis.
- Cerebral: raised IAP and hypercarbia raise intracranial pressure, and the head-down position adds further. Laparoscopy is best avoided or performed with great care in patients with head injury, intracranial space-occupying lesions or ventriculoperitoneal shunts (where a shunt valve can usually tolerate the pressure, but the team should be aware).
- Intraocular pressure rises in steep Trendelenburg, which is relevant in long robotic prostatectomy.
- Immune and metabolic: the stress response (cortisol, interleukin-6, C-reactive protein) is smaller after laparoscopy than after the equivalent open operation, which is one explanation for the faster recovery.`,
        },
        {
          title: 'Effects of position',
          content: `| Position | Used for | Main physiological effects | Precautions |
|---|---|---|---|
| Reverse Trendelenburg (head-up) | Upper abdominal surgery, cholecystectomy, fundoplication | Reduced venous return and cardiac output, pooling in the legs | Adequate preload, calf compression devices |
| Trendelenburg (head-down) | Pelvic surgery, colorectal, gynaecology, prostatectomy | Raised central venous, intracranial and intraocular pressure; reduced lung compliance; endobronchial intubation | Shoulder support without brachial plexus stretch, limit tilt and duration |
| Lateral | Nephrectomy, adrenalectomy, splenectomy | Ventilation–perfusion mismatch, pressure points | Padding, axillary roll |
| Lithotomy | Pelvic and perineal work | Compartment syndrome of the leg in long cases, common peroneal nerve injury | Limit duration, padding, check calves |

Patients must be secured to the table with non-slip mats, straps or shoulder supports before steep tilting, and pressure areas checked at the end of the case. Well-leg compartment syndrome after prolonged lithotomy and head-down positioning is rare but devastating.`,
        },
      ],
    },
    {
      title: 'Patient selection and preparation',
      content: `Almost every abdominal operation can now be done laparoscopically by someone, so the question is not whether laparoscopy is possible but whether it is wise for this patient, with this surgeon, in this hospital, today. Many former contraindications are now relative. The decision weighs the patient's ability to tolerate the pneumoperitoneum and position, the expected difficulty of the operation, the surgeon's experience and the equipment and support available, including the ability to convert safely.`,
      subsections: [
        {
          title: 'Contraindications',
          content: `| Category | Examples | Comment |
|---|---|---|
| Absolute (in most units) | Haemodynamic instability from haemorrhage or shock; inability to tolerate general anaesthesia; uncorrected coagulopathy | The stable trauma patient can be assessed by laparoscopy, the unstable patient needs laparotomy |
| Relative, cardiorespiratory | Severe heart failure, severe valvular disease, severe COPD, pulmonary hypertension | Use low pressures, consider gasless or open approach, invasive monitoring |
| Relative, abdominal | Previous laparotomy and dense adhesions, gross bowel distension, generalised peritonitis, very large masses | Open or alternative-site entry; low threshold to convert |
| Relative, other | Raised intracranial pressure, advanced pregnancy, portal hypertension with abdominal wall varices, morbid obesity | Technique modified rather than abandoned |
| Resource-related | No working insufflator, no camera, no trained assistant, no means to convert | Do not start what cannot be finished safely |

Previous abdominal surgery and obesity are no longer contraindications; they change the technique of entry and the expected difficulty.`,
        },
        {
          title: 'Consent and preoperative preparation',
          content: `Consent for laparoscopy should always include the possibility of conversion to open surgery, the general risks of the procedure (bleeding, infection, thromboembolism) and the specific risks of laparoscopy: injury to bowel, bladder or blood vessels at entry, shoulder-tip pain, port-site infection and hernia, and, for cholecystectomy, bile duct injury and bile leak. For diagnostic laparoscopy, explain that the findings may lead to a further procedure under the same anaesthetic.

Preparation includes the usual assessment of fitness for anaesthesia, correction of anaemia and electrolytes, venous thromboembolism risk assessment and prophylaxis (pneumoperitoneum and reverse Trendelenburg reduce femoral venous flow), antibiotic prophylaxis where indicated by the operation, and emptying of the bladder (by voiding or catheter) before pelvic or lower abdominal port placement. A nasogastric or orogastric tube decompresses a stomach distended by mask ventilation before upper abdominal entry. The equipment should be checked before the patient is anaesthetised: the camera, light, insufflator gas supply and pressure, suction and diathermy, and the open instrument set must be immediately available.`,
        },
        {
          title: 'Anaesthesia, analgesia and enhanced recovery',
          content: `Laparoscopy is usually performed under general anaesthesia with tracheal intubation and controlled ventilation, because the pneumoperitoneum and the head-down position raise airway pressures, increase the risk of regurgitation and require the anaesthetist to remove absorbed CO2 by increasing minute ventilation. Short procedures in fit patients are sometimes done with a supraglottic airway, and gasless or low-pressure laparoscopy has been performed under spinal anaesthesia, but these are choices for experienced teams.

Points of shared surgical and anaesthetic practice:

- Good muscle relaxation improves the working space at a given pressure. Deep neuromuscular blockade has been studied as a way of allowing lower pressures (around 8–10 mmHg); trials suggest modest benefits in pain and surgical conditions, and practice varies.
- Multimodal analgesia reduces opioid use and nausea: regular paracetamol, a non-steroidal anti-inflammatory drug where not contraindicated, local anaesthetic infiltration of port sites, and in some operations intraperitoneal local anaesthetic or a transversus abdominis plane block. The total dose of local anaesthetic from all routes must stay within the maximum safe dose (for plain bupivacaine about 2 mg/kg).
- Postoperative nausea and vomiting is common after laparoscopy, particularly in young women and non-smokers, and risk-based prophylaxis (for example dexamethasone and a 5-HT3 antagonist) is standard in many units.
- Enhanced recovery after surgery (ERAS) pathways combine MIS with short fasting, carbohydrate loading where available, avoidance of routine drains and nasogastric tubes, early oral intake and early mobilisation. Laparoscopy and ERAS are complementary, and many patients can go home on the day of surgery after uncomplicated cholecystectomy or hernia repair if the support at home is adequate.`,
        },
        {
          title: 'Laparoscopy in the acute abdomen',
          content: `Laparoscopy is increasingly used in emergency general surgery, where it can both diagnose and treat.

| Situation | Role of laparoscopy | Caution |
|---|---|---|
| Suspected appendicitis | Diagnosis and appendicectomy in one procedure; inspection of the pelvis in women | Do not remove a normal-looking appendix without looking for another cause |
| Acute cholecystitis | Early laparoscopic cholecystectomy (ideally within a week of symptom onset) is preferred to delayed surgery in fit patients | Inflammation makes the critical view harder; plan a bail-out |
| Perforated peptic ulcer | Laparoscopic omental patch repair and lavage in stable patients | Shock, delayed presentation and large perforations favour open surgery |
| Non-specific abdominal pain | Diagnostic laparoscopy may reach a diagnosis and shorten stay | Imaging first where available |
| Adhesive small bowel obstruction | Laparoscopic adhesiolysis in selected patients with few adhesions | Distended bowel is fragile; open entry and a low threshold to convert |
| Penetrating trauma, stable | Detects peritoneal and diaphragmatic breach | Not for the unstable patient; the bowel run is difficult |

Generalised peritonitis with septic shock, gross bowel distension and haemodynamic instability remain strong reasons for laparotomy. In the emergency setting the physiological effects of the pneumoperitoneum fall on a patient who may be hypovolaemic and acidotic, so resuscitation comes before insufflation.`,
        },
      ],
    },
    {
      title: 'Access: establishing the pneumoperitoneum',
      content: `Entry is the most dangerous step in many laparoscopic operations. About half of the major vascular and bowel injuries of laparoscopy are reported to occur at access, and many are caused by the first, blind instrument. No single entry technique has been proven to be safest in all patients; a Cochrane review of laparoscopic entry techniques found no technique superior for preventing major vascular or visceral injury, although open entry reduces failed entry. Every surgeon should be competent in at least the closed and open methods and choose between them for each patient.`,
      subsections: [
        {
          title: 'Closed entry with the Veress needle',
          content: `The Veress needle has a sharp outer needle and a spring-loaded blunt inner stylet that springs forward once the needle passes through the peritoneum, protecting the viscera. The usual site is the umbilicus, where the abdominal wall is thinnest and the layers are fused.

1. Check the needle: the stylet must spring freely and the channel must be patent.
2. Make a small incision in the base of the umbilicus. Lift the abdominal wall to increase the distance from the aorta.
3. With the patient flat (not head-down), insert the needle in the midline, angled towards the pelvis at about 45 degrees in the thin and average patient (a vertical insertion in a thin patient points straight at the aorta), and closer to 90 degrees in the obese, where the umbilicus lies lower than the bifurcation and the wall is thick. Two clicks are usually felt, fascia and peritoneum.
4. Confirm the position with a sequence of tests before insufflating.
5. Insufflate at low flow initially and watch the pressure. The opening pressure should be low and should rise steadily with uniform distension of the abdomen and loss of liver dullness.
6. When the target pressure is reached, insert the first trocar, then the telescope, and inspect immediately under the entry point for injury.

The aorta bifurcates at about the level of L4, close to the umbilicus in the thin patient, and the left common iliac vein crosses the midline just below it; this is why vigorous, deep or misdirected insertion is so dangerous.`,
        },
        {
          title: 'Confirming the Veress position',
          content: `| Test | How it is done | What a correct position shows |
|---|---|---|
| Aspiration | Syringe attached and aspirated | No blood, bowel content or urine |
| Saline injection and re-aspiration | Saline injected, then aspirated | Saline flows in freely and cannot be withdrawn |
| Hanging-drop test | Drop of saline on the open hub, wall lifted | Drop falls into the needle |
| Opening pressure | Insufflation started at low flow | Initial pressure low (generally under 8–10 mmHg) |
| Rising pressure with volume | Gas volume and pressure watched | Steady, proportional rise; symmetrical distension |
| Percussion | Liver area percussed after 1–2 litres | Loss of liver dullness |

A high opening pressure suggests that the needle is preperitoneal, in omentum, in bowel or blocked. Do not keep insufflating; withdraw and reinsert, and after two or three failed attempts change to open or alternative-site entry. Blood or bowel content in the needle means injury; leave the needle in place as a marker and proceed to a different entry (open or at another site) and repair, or convert.`,
        },
        {
          title: 'Open (Hasson) entry',
          content: `In the open technique, the surgeon cuts down at the umbilicus under direct vision, incises the linea alba and opens the peritoneum, confirms entry with a finger, places stay sutures in the fascia and inserts a blunt-tipped cannula, which is secured to the stay sutures (or with a balloon or cone) to seal the gas. Insufflation is then started through the cannula.

Its advantages are that each layer is seen, the risk of major vascular injury from a blind needle is avoided, failed entry and preperitoneal insufflation are less common, and the fascial stay sutures make closure easy at the end. Its disadvantages are a slightly larger incision, gas leak around the cannula and, in the obese, a deep and difficult dissection. Bowel adherent to the umbilicus can still be injured, but such an injury is more likely to be seen at the time. Open entry is preferred by many surgeons for all patients, and by most for children, pregnant women, the very thin patient and those with previous surgery near the umbilicus.`,
        },
        {
          title: 'Optical, direct and alternative-site entry',
          content: `- Optical trocar entry: a clear-tipped trocar is advanced with a 0-degree telescope inside it, so the surgeon watches each layer (fat, fascia, preperitoneal fat, peritoneum) as it is crossed. It is useful in the obese and after previous surgery, though injuries can still happen.
- Direct trocar entry without prior insufflation: practised by some experienced surgeons and gynaecologists, with the wall lifted; it avoids Veress failures but relies on skill and a sharp, controlled insertion.
- Palmer's point: the left upper quadrant site, about 3 cm below the left costal margin in the mid-clavicular line, used when umbilical adhesions are suspected (previous midline laparotomy, umbilical hernia mesh), after failed umbilical entry, or in pregnancy with a large uterus. The stomach must be decompressed first, and the site should be avoided after splenic or gastric surgery and in splenomegaly or portal hypertension.

After any entry, insert subsequent (secondary) ports under direct vision, after transilluminating the abdominal wall to avoid the superficial epigastric vessels, and visualising the inferior epigastric vessels lateral to the umbilical ligaments in the lower abdomen. The trocar tip should be watched all the way into the cavity and directed away from viscera and vessels.`,
        },
      ],
    },
    {
      title: 'Port placement, triangulation and ergonomics',
      content: `Good port placement makes a laparoscopic operation easier, faster and safer; poor port placement makes every step a struggle. The principles are the same whether the target is the gallbladder, the appendix or the hiatus, and they apply to the robotic arms as well.`,
      subsections: [
        {
          title: 'The principles',
          content: `- Plan the ports from the target outwards. Mark the target organ, then place the camera port on a line between the surgeon and the target, usually 15–20 cm from it.
- Triangulation (the baseball-diamond concept): the two working ports are placed on either side of the camera, so that the instruments meet the target at an angle of about 60–90 degrees between them, like the arms of a triangle with the target at the apex. Instruments that are parallel or crossed cannot dissect or suture well.
- The working ports should be far enough apart (about a hand's breadth) to avoid clashing of instruments outside the abdomen (sword-fighting).
- The elevation angle of each instrument with the horizontal should be moderate, about 45–60 degrees; very steep instruments tire the surgeon.
- Keep about half of each instrument inside the abdomen: when too much is outside, the fulcrum effect magnifies tremor; when too little, reach is lost.
- Place additional ports for retraction where they can hold an organ without the assistant fighting the surgeon.
- Ports for staplers and specimen extraction should allow the stapler to reach the target at the right angle, and the extraction site should be chosen for low hernia risk (for example a Pfannenstiel incision rather than an upper midline one).`,
        },
        {
          title: 'Examples of port placement',
          content: `| Operation | Camera | Working and retracting ports | Patient position |
|---|---|---|---|
| Cholecystectomy (four-port, American) | Umbilicus, 10 mm | Epigastric 10 mm (operating), right subcostal mid-clavicular and anterior axillary 5 mm (retraction) | Reverse Trendelenburg, left tilt |
| Appendicectomy | Umbilicus, 10 mm | Suprapubic 5 mm and left iliac fossa 5 mm, or both in the left lower abdomen | Trendelenburg, left tilt |
| Fundoplication | Supraumbilical, left of midline | Left and right subcostal working ports, liver retractor in the epigastrium, assistant port left flank | Reverse Trendelenburg, legs apart, surgeon between the legs |
| Right hemicolectomy | Umbilicus | Left upper and left lower quadrant working ports | Head-down for the ileocaecal phase, head-up for the hepatic flexure |
| Diagnostic laparoscopy | Umbilicus | One or two 5 mm ports as needed | Tilted to bring each quadrant into view |

The surgeon stands opposite the target: on the patient's left for cholecystectomy and appendicectomy (appendicectomy surgeons often stand on the left with the monitor at the patient's right hip) and between the legs for upper abdominal midline operations.`,
        },
      ],
    },
    {
      title: 'Energy devices in laparoscopy',
      content: `Energy devices are used in almost every laparoscopic operation to cut, coagulate and seal. They are also a common cause of serious laparoscopic injury, partly because the energy may act outside the field of view. Studies of surgeons' knowledge have repeatedly shown poor understanding of how these devices work, which is why the SAGES Fundamental Use of Surgical Energy (FUSE) programme was developed. A resident who uses diathermy must understand it.`,
      subsections: [
        {
          title: 'Types of energy device',
          content: `| Device | How it works | Vessel sealing | Lateral thermal spread | Notes |
|---|---|---|---|---|
| Monopolar diathermy | High-frequency current from the active electrode through the patient to a return pad | Coagulates small vessels only | Variable, can be large | Cheap, versatile (hook, spatula, scissors); risk of stray energy |
| Bipolar diathermy | Current passes only between the two jaws | Small vessels | Less than monopolar | No return pad; safer near vital structures |
| Advanced bipolar (vessel sealer) | Bipolar energy with impedance feedback and jaw pressure, fusing collagen and elastin | Vessels up to 7 mm, per manufacturer | Small, controlled | Often with integrated blade |
| Ultrasonic shears | Blade vibrates at about 55 kHz, denaturing protein by friction and cavitation | Vessels up to about 5 mm (some newer devices more) | Small, but the active blade stays hot | No current through the patient |
| Argon beam coagulator | Monopolar current carried by argon gas | Surface haemostasis | Superficial | Adds gas, raising pressure; gas embolism risk |

In the monopolar mode, cutting current is a continuous low-voltage waveform that vaporises tissue, and coagulation current is an interrupted high-voltage waveform that heats and desiccates; the high voltage of coagulation current increases the risk of arcing and capacitive coupling. Blended currents fall between the two.`,
        },
        {
          title: 'Mechanisms of stray energy injury',
          content: `Stray energy injuries are often outside the camera's view, unrecognised at the time and present days later as perforation or peritonitis.

1. Insulation failure: a crack or defect in the insulation of the instrument shaft allows current to pass to adjacent tissue, often bowel lying outside the field of view. Defects are common in reusable instruments and may be invisible to the eye. Active electrode monitoring systems detect them.
2. Direct coupling: the active electrode touches another metal instrument (for example a grasper, a clip or the laparoscope) which then conducts current to tissue it is touching.
3. Capacitive coupling: current is transferred through intact insulation to a nearby conductor by the electrostatic field around the active electrode. It is greatest with high-voltage coagulation current, long activation in open air and narrow ports. With an all-metal port the induced current dissipates harmlessly through the abdominal wall; with a hybrid port (metal cannula with a plastic collar) it cannot dissipate and may discharge into bowel.
4. Residual heat: the blade of an ultrasonic device and the jaws of a sealer stay hot enough to burn bowel or ureter for some seconds after activation.
5. Return electrode burns: a poorly applied or partly detached return pad concentrates current at the skin. Modern generators with contact quality monitoring reduce this risk.`,
        },
        {
          title: 'Safe use of energy',
          content: `- Inspect insulation of every instrument before use and remove damaged instruments from service.
- Use the lowest effective power and prefer cutting or low-voltage modes where they achieve the purpose.
- Activate only when the active tip is in view and in contact with the target tissue; never activate in the air (open circuit).
- Avoid hybrid ports; use all-metal or all-plastic systems with monopolar energy.
- Keep the active electrode away from other instruments, clips and the telescope.
- Use bipolar or ultrasonic energy near the common bile duct, ureter, bowel and nerves.
- Let the jaws or blade cool, or touch them on a neutral surface away from vital structures, before grasping nearby tissue.
- Apply the return pad to dry, well-vascularised skin over a large muscle, away from metal implants, and remove it with care.
- Patients with pacemakers or implanted defibrillators need specific planning (bipolar or ultrasonic energy where possible, pad positioned so the current path avoids the device, cardiology advice).
- Remember that the alcoholic skin preparation and oxygen-enriched atmosphere at the head end are fire hazards; let the preparation dry.`,
        },
      ],
    },
    {
      title: 'Intraoperative complications',
      content: `The overall rate of complications specific to laparoscopic access is low, but the serious ones (major vascular injury, bowel injury and gas embolism) carry real mortality. The theatre team should rehearse what to do, because there is no time to plan in a crisis. The table summarises the main intraoperative complications.

| Complication | Typical cause | Recognition | Immediate management |
|---|---|---|---|
| Major vascular injury | Veress or primary trocar into aorta, iliac vessels or IVC | Blood in Veress, rapid hypotension, retroperitoneal haematoma | Leave instrument in place, call for help, immediate laparotomy, direct pressure, vascular repair |
| Abdominal wall vessel injury | Secondary trocar through inferior epigastric vessels | Blood dripping down the port, haematoma | Pressure with balloon catheter, suture under vision, transfixion stitch |
| Bowel injury | Entry, adhesiolysis, grasping, energy | Faeculent fluid, visible hole, smell, bowel content in Veress | Repair laparoscopically or open; record and inform |
| Bladder injury | Suprapubic port with full bladder | Gas in catheter bag, haematuria, urine in field | Repair and catheterise |
| Gas embolism | Insufflation into a vessel or open vein | Sudden fall in ETCO2, hypotension, hypoxia, millwheel murmur | Stop gas, release pneumoperitoneum, left lateral head-down, 100% oxygen, resuscitate |
| Subcutaneous emphysema | Extraperitoneal insufflation, long case | Crepitus, rising ETCO2 | Usually self-limiting; check ports, lower pressure, ventilate |
| Capnothorax or pneumothorax | Diaphragmatic defect, hiatal dissection | Rising airway pressure, falling saturation, reduced air entry | Lower pressure, inform anaesthetist, chest drain if tension or unstable |
| Hypercarbia and acidosis | CO2 absorption | Rising ETCO2 and PaCO2 | Increase ventilation, lower pressure, pause or convert |`,
      subsections: [
        {
          title: 'Major vascular injury at entry',
          content: `Injury to the aorta, the common or external iliac arteries, the iliac veins or the inferior vena cava is the most lethal complication of laparoscopy, and death is associated with delay in recognition and in laparotomy. Thin young women, an overly vertical or forceful insertion, failure to lift the wall, and the Trendelenburg position at the time of entry (which brings the great vessels nearer the umbilicus) are risk factors.

Management:

1. If blood comes back through the Veress needle or the trocar, leave the instrument in place; it marks the site and partly tamponades it.
2. Tell the anaesthetist and the team at once, call for senior surgical and vascular help, and request blood.
3. Perform an immediate midline laparotomy; do not attempt to manage a major vessel injury laparoscopically unless you are an expert and the bleeding is controlled.
4. Control by direct pressure, then proximal and distal control, and repair, remembering that a trocar often causes a through-and-through injury with a posterior wall hole as well.
5. A retroperitoneal haematoma seen at first inspection after entry should be treated as a major vascular injury until proved otherwise, even if the patient is stable.`,
        },
        {
          title: 'Bowel and bladder injury',
          content: `Bowel injury occurs at entry (especially with adhesions to the anterior abdominal wall), during adhesiolysis, by rough grasping or by thermal injury. Mechanical injuries recognised at the time should be repaired at once, laparoscopically if the surgeon is skilled, or by conversion. A Veress needle puncture of bowel without a leak may not need repair, but a trocar injury always does, and both walls should be checked.

The danger lies in unrecognised injury. Thermal injury may look like a small blanched area at the time and necrose to a perforation 3–7 days later. An injury caused by the first trocar may be hidden because the camera is inside the very port that caused it; for this reason, the first port site should be inspected from a second port at the end of the operation. Surgeons should look for bowel injury before closing whenever adhesiolysis or difficult entry has occurred.

Bladder injury is prevented by emptying the bladder before placing suprapubic ports and by inserting them under vision above the bladder. A bladder injury is suspected if the urinary catheter bag fills with gas or there is haematuria, and is repaired in layers with catheter drainage.`,
        },
        {
          title: 'Gas embolism',
          content: `Clinically significant CO2 embolism is rare, but it can be fatal. It occurs when gas is insufflated directly into a vessel (a Veress needle in a vein or a solid organ such as the liver), or when gas under pressure enters an opened vein, for example the hepatic veins during liver surgery. Large volumes form an airlock in the right ventricle and pulmonary outflow tract.

The signs are a sudden fall in ETCO2 (from loss of pulmonary blood flow; there may be a brief rise first), hypotension, hypoxia, arrhythmia, a millwheel murmur over the heart and cardiovascular collapse. Transoesophageal echocardiography is the most sensitive test but is rarely available.

Treatment:

1. Stop insufflation immediately and release the pneumoperitoneum.
2. Ventilate with 100% oxygen (and stop nitrous oxide if used).
3. Place the patient in the left lateral, head-down position (Durant manoeuvre) to trap gas in the apex of the right ventricle away from the pulmonary outflow.
4. Hyperventilate to increase CO2 elimination, and support the circulation with fluids and inotropes.
5. Aspirate gas through a central venous catheter if one is in place.
6. Start cardiopulmonary resuscitation if cardiac arrest occurs; chest compressions may break up the gas lock.

The best prevention is careful Veress technique and low opening flow until intraperitoneal position is confirmed.`,
        },
        {
          title: 'Emphysema, capnothorax and haemorrhage',
          content: `Subcutaneous emphysema is common after extraperitoneal procedures and long cases, and is recognised by crepitus over the abdomen, chest, neck or face. It is usually harmless and resolves within a day or two, but it increases CO2 absorption and may signal port displacement. Extension into the neck and mediastinum can cause airway concern, and the patient should be extubated only when the ETCO2 is controlled.

Capnothorax follows a breach of the diaphragm or pleura, often during hiatal or oesophageal dissection, or passage of gas along embryological channels. CO2 in the pleura is absorbed rapidly, so many capnothoraces resolve once the gas is released, but a tension capnothorax with haemodynamic compromise needs immediate decompression.

General bleeding during dissection is controlled by grasping and coagulating, clipping, applying pressure with a swab introduced into the abdomen, or raising the pressure briefly. Suction should be used sparingly because it removes the gas and the view. If bleeding cannot be controlled within a reasonable time, apply pressure laparoscopically and convert; the decision to convert should be made by a calm surgeon, not by an exhausted one.`,
        },
        {
          title: 'When to convert',
          content: `Conversion is indicated for:

- Uncontrolled bleeding or a major vascular injury.
- An injury that cannot be repaired laparoscopically with confidence (bowel, bladder, ureter, bile duct).
- Unclear anatomy, such as failure to achieve the critical view of safety in cholecystectomy where a laparoscopic bail-out is not possible.
- Failure to progress after a reasonable time, dense adhesions or a hostile abdomen.
- Physiological intolerance of the pneumoperitoneum: persistent hypercarbia, acidosis, hypotension or hypoxia despite low pressure and adjusted ventilation.
- Equipment failure that cannot be corrected.
- Oncological reasons: a tumour that cannot be removed with a clear margin laparoscopically.

Early elective conversion has a better outcome than late conversion after a complication. Make the decision, tell the team, and keep the open set ready from the start of every case.`,
        },
      ],
    },
    {
      title: 'Postoperative course and complications',
      content: `The normal laparoscopic patient is comfortable, eats within hours, walks on the day of surgery and improves each day. The rule taught to every junior doctor is that a patient who is getting worse after laparoscopic surgery, rather than better, has a complication until proved otherwise, and the most important complication to exclude is an unrecognised bowel injury.`,
      subsections: [
        {
          title: 'Common postoperative problems',
          content: `| Problem | Cause | Management |
|---|---|---|
| Shoulder-tip pain | Diaphragmatic irritation by residual CO2 and peritoneal stretch, referred along the phrenic nerve (C3–C5) | Expel gas at the end, low pressures, simple analgesia; resolves in 1–3 days |
| Port-site pain and haematoma | Abdominal wall vessel bleeding, muscle trauma | Analgesia, pressure; rarely exploration |
| Port-site infection | Contamination, especially at the extraction site | Drainage, antibiotics if cellulitis; use retrieval bags |
| Port-site hernia | Unclosed fascia at sites of 10 mm or more, extraction sites, obesity | Fascial closure; repair if symptomatic or incarcerated |
| Nausea and vomiting | Anaesthesia, opioids, pneumoperitoneum | Antiemetic prophylaxis, opioid-sparing analgesia |
| Urinary retention | Hernia repair, older men, anaesthesia | Catheterise, review medication |
| Venous thromboembolism | Pneumoperitoneum, position, duration | Risk-based prophylaxis and early mobilisation |`,
        },
        {
          title: 'Delayed presentation of bowel injury',
          content: `An unrecognised bowel injury typically presents 2–5 days after surgery, though thermal injuries may present later. The picture is often atypical: the patient is not recovering, has increasing abdominal or port-site pain out of proportion to the operation, a prolonged ileus, diarrhoea, fever, tachycardia, abdominal distension, or a rising white cell count and C-reactive protein. Classical peritonism may be absent, and an increasing amount of free gas is not reliably detectable on plain films because residual CO2 is normal for some days.

Investigation and management:

1. Assess for sepsis and resuscitate (fluids, cultures, antibiotics) following sepsis principles.
2. Obtain a CT scan of the abdomen and pelvis with intravenous and, where possible, oral contrast; free fluid, increasing free gas, contrast leak or a collection near the operative site support the diagnosis.
3. Do not be reassured by a single normal test if the patient is deteriorating. A patient with signs of peritonitis or septic shock needs a laparotomy or relaparoscopy, not further imaging.
4. At re-operation, treat according to findings and the patient's condition: repair, resection with anastomosis, or resection with stoma.

Delayed diagnosis is associated with a substantially higher mortality than immediate recognition. Recording difficult entry or adhesiolysis in the operation note helps the team that sees the patient after the operation.`,
        },
        {
          title: 'Port-site hernia and port-site metastasis',
          content: `Port-site hernias occur most often at sites of 10 mm or larger, especially at the umbilicus and at extraction sites where the fascia has been stretched, and in obese patients, those with diabetes and those with wound infection. Fascial closure is recommended for ports of 10 mm or more in adults; 5 mm ports usually do not need closure in adults, but in children even small port sites are often closed. Bladeless dilating trocars produce smaller fascial defects. Closure is best done under vision, using a port-closure device if needed. A Richter hernia, in which only part of the bowel wall is trapped, can present with obstruction or even perforation without the classical features of complete obstruction, and an early postoperative small bowel obstruction should lead to examination of every port site and a low threshold for CT.

Port-site metastasis was the concern that slowed the acceptance of laparoscopic cancer surgery. Large trials later showed that its incidence after colorectal cancer surgery is similar to wound recurrence after open surgery when good technique is used. The principles are to avoid handling the tumour, to use a retrieval bag or wound protector for extraction, to avoid gas leaks along the ports (the chimney effect) and to release the pneumoperitoneum through the ports rather than by pulling them out. Unexpected gallbladder cancer is a particular concern; any suspicious gallbladder should be removed in a bag without spillage.

Large specimens are removed through an extended port site or a separate small incision, or are fragmented inside a bag. Uncontained power morcellation of the uterus or fibroids can disseminate an occult uterine sarcoma, and regulators (including the United States Food and Drug Administration from 2014) have warned against it; where morcellation is used, it should be contained in a bag and preceded by appropriate counselling and patient selection.

Spilled gallstones should be retrieved as far as practical, because retained stones occasionally cause late abscesses or sinuses at port sites or in the abdominal wall, sometimes months later.`,
        },
      ],
    },
    {
      title: 'Laparoscopic cholecystectomy as the model operation',
      content: `Laparoscopic cholecystectomy is the commonest laparoscopic operation performed by general surgeons in Nigeria and worldwide, and the one in which most residents learn MIS. It also illustrates the principles of safe laparoscopy: correct port placement, retraction to open the hepatocystic triangle, safe use of energy, and above all a strategy to avoid bile duct injury.`,
      subsections: [
        {
          title: 'The critical view of safety',
          content: `Bile duct injury after laparoscopic cholecystectomy is reported in roughly 0.3–0.5% of cases in large series, higher than after open cholecystectomy. Most major injuries result from misidentification: the common bile duct is mistaken for the cystic duct, often because traction aligns the two, or because inflammation obscures the anatomy. Strasberg described the critical view of safety (CVS) in 1995 as a method of conclusive identification.

The three criteria of the CVS are:

1. The hepatocystic triangle (the area bounded by the cystic duct, the common hepatic duct and the inferior edge of the liver) is cleared of fat and fibrous tissue.
2. The lower third of the gallbladder is separated from the liver bed (the cystic plate) so that the plate is visible.
3. Two, and only two, structures are seen entering the gallbladder: the cystic duct and the cystic artery.

The view should be documented by photograph or video, and achieved before any structure is clipped or divided. The infundibulum is retracted laterally and the fundus cephalad to open the triangle. Dissection should stay above Rouvière's sulcus (a cleft in the liver that marks the level of the common bile duct) and close to the gallbladder.`,
        },
        {
          title: 'The difficult gallbladder and bail-out options',
          content: `When the CVS cannot be achieved safely because of inflammation, fibrosis or abnormal anatomy, the surgeon should not persist with blind dissection. The multi-society safe cholecystectomy guidance recommends recognising the difficult case early and choosing a bail-out strategy.

- Call a second, experienced surgeon for advice: a second opinion is a safety tool, not a sign of weakness.
- Subtotal cholecystectomy, either fenestrating (leaving the remnant open, closing the cystic duct from inside if possible, and draining) or reconstituting (closing the remnant). The posterior wall may be left on the liver.
- Fundus-first (top-down) dissection, with caution, as it can lead into the hilum if the plane is lost.
- Cholecystostomy (tube drainage) in the very sick patient.
- Conversion to open surgery, recognising that open dissection in a hostile triangle is also dangerous, and that conversion is useful when it brings more expertise or better control.
- Intraoperative cholangiography, where available, to clarify the anatomy.

A bile duct injury recognised at operation should be managed by a hepatobiliary surgeon where possible, as repair by the operating surgeon who lacks that experience gives worse results. If no expert is available, place drains, avoid clipping or attempting repair of a complex injury, and refer.`,
        },
        {
          title: 'Strasberg classification of bile duct injury',
          content: `| Type | Description |
|---|---|
| A | Bile leak from the cystic duct stump or a minor duct in the liver bed (duct of Luschka) |
| B | Occlusion of an aberrant right hepatic duct |
| C | Transection without ligation of an aberrant right hepatic duct (leak) |
| D | Lateral injury to the common bile or hepatic duct |
| E | Circumferential injury of the main duct, subdivided E1–E5 by level (Bismuth classification) |

Type A leaks are usually managed by endoscopic retrograde cholangiopancreatography (ERCP) with stenting or sphincterotomy and percutaneous drainage of any collection. Major type E injuries usually require hepaticojejunostomy (Roux-en-Y) in a specialist unit after control of sepsis and bile leak.

Postoperative warning signs are the same as for bowel injury: a patient who is not improving, with pain, distension, fever, jaundice or bile in a drain. An ultrasound or CT looking for a collection, and liver function tests, are the first investigations, followed by MRCP or ERCP.`,
        },
      ],
    },
    {
      title: 'Special groups',
      content: `Laparoscopy is used in all age groups and in pregnancy, but each group brings anatomical and physiological differences that change the technique.`,
      subsections: [
        {
          title: 'Pregnancy',
          content: `Appendicitis and symptomatic gallstones are the commonest non-obstetric surgical emergencies in pregnancy. The SAGES guideline for the use of laparoscopy during pregnancy states that laparoscopy can be performed safely in any trimester when indicated, with benefits similar to those in non-pregnant patients, and that indicated surgery should not be delayed because of pregnancy, since delay in appendicitis increases the risk of perforation and fetal loss.

Key modifications:

- Position the patient in the left lateral tilt (or left side down) to reduce aortocaval compression by the uterus.
- Adjust the entry site to the fundal height: open entry, or Veress or optical entry at Palmer's point, rather than blind umbilical entry once the uterus is large.
- Use the lowest pressure that gives exposure; the SAGES guideline suggests 10–15 mmHg.
- Monitor end-tidal CO2 (capnography) and keep maternal CO2 within the physiological range of pregnancy.
- Check the fetal heart before and after surgery; involve the obstetric team. Tocolytics are not given prophylactically but are considered if there are signs of preterm labour.
- Give pneumatic compression and appropriate VTE prophylaxis, since pregnancy is prothrombotic.
- Avoid placing a uterine manipulator, and use energy away from the uterus.

Ultrasound is the first imaging test, MRI without gadolinium is preferred for suspected appendicitis when ultrasound is inconclusive, and CT is acceptable when needed, as the radiation dose of a single CT is below the threshold for fetal harm.`,
        },
        {
          title: 'Children',
          content: `Laparoscopy is widely used in paediatric surgery for appendicectomy, pyloromyotomy, fundoplication, orchidopexy for impalpable testes, inguinal hernia and many neonatal operations. Children differ from adults in ways that change technique.

- The abdominal wall is thin and compliant, so a small amount of gas gives good working space and the distance to the great vessels is short. Open entry is strongly preferred.
- The bladder is an abdominal organ in infants and young children, and the umbilical vessels and urachus may persist in neonates; empty the bladder and place lower ports carefully.
- The liver and spleen extend below the costal margin and are vulnerable to upper ports.
- Pressures are lower: commonly around 6–8 mmHg in neonates and infants and 8–12 mmHg in older children, adjusted to tolerance.
- CO2 absorption is relatively greater because of the large peritoneal surface area relative to body weight, and neonates are prone to hypercarbia and hypothermia; warmed gas, careful ventilation and short operations help.
- Instruments of 3–5 mm are used, and small port sites are often closed because omentum can herniate even through 5 mm sites.`,
        },
        {
          title: 'The elderly',
          content: `Elderly patients often benefit most from MIS, because reduced pain and earlier mobilisation reduce pulmonary complications, delirium and loss of independence. However, they have less physiological reserve: ischaemic heart disease, heart failure, valvular disease, chronic lung disease and renal impairment are common, and they tolerate the pneumoperitoneum and steep positions less well. Preoperative assessment should include frailty, cognition and nutrition as well as cardiorespiratory reserve. Lower pressures, careful fluid management, attention to pressure areas and a low threshold for arterial blood gas monitoring are appropriate. Age alone is not a contraindication to laparoscopic surgery.`,
        },
        {
          title: 'Obesity and cirrhosis',
          content: `In the obese patient, laparoscopy avoids the very large wounds and high wound complication rate of open surgery, and it is the standard approach for bariatric surgery. Difficulties include a thick abdominal wall that resists entry and makes instruments pivot, an umbilicus that lies lower than the aortic bifurcation, a heavy liver and omentum, high airway pressures and difficult ventilation. Optical entry or entry at Palmer's point, longer ports and instruments, a near-perpendicular Veress angle at the umbilicus and higher pressures as tolerated are used.

In cirrhosis, laparoscopic cholecystectomy and hernia repair have lower morbidity than open surgery in compensated (Child–Pugh A and selected B) patients, but bleeding from abdominal wall varices (caput medusae), the liver bed and adhesions is the main hazard; ports should avoid visible varices, and decompensated (Child–Pugh C) patients carry a high risk with any operation.`,
        },
      ],
    },
    {
      title: 'Principles of robotic surgery',
      content: `A surgical robot is a master–slave telemanipulator: the surgeon sits at a console, often away from the table, and moves hand controllers whose movements are translated by a computer into movements of instruments held by robotic arms docked to ports in the patient. The robot does not operate by itself; there is no autonomous decision-making in current clinical systems. The da Vinci system (Intuitive Surgical) has dominated the market since 2000, and newer systems include Versius (CMR Surgical), Hugo (Medtronic), Senhance (Asensus) and several systems developed in Asia.`,
      subsections: [
        {
          title: 'What the robot adds',
          content: `| Feature | Laparoscopy | Robotic surgery |
|---|---|---|
| Vision | Usually 2D, held by an assistant | Stable 3D high-definition image controlled by the surgeon |
| Instrument movement | Rigid, with the fulcrum effect reversing movement | Wristed (EndoWrist) instruments, intuitive movement without reversal |
| Degrees of freedom at the tip | Four (insertion, rotation, two axes of pivot), plus grasp | Usually quoted as seven, including wrist and grasp |
| Tremor | Transmitted and magnified | Filtered |
| Motion scaling | None | Large hand movements scaled down to fine instrument movements |
| Ergonomics | Standing, awkward postures | Seated, head supported |
| Haptic feedback | Some indirect feedback | Largely absent (visual cues instead), though newer systems are introducing it |
| Cost | Moderate | Very high capital, maintenance and per-case instrument costs |
| Set-up and docking | Quick | Longer; team training essential |
| Surgeon's position | At the table | At a console, often away from the patient |

The robot's advantages are greatest in confined, deep spaces where fine dissection and suturing are needed: radical prostatectomy (where it has become the dominant approach in many countries), low rectal surgery, pelvic gynaecological surgery, partial nephrectomy, cardiac and transoral surgery.`,
        },
        {
          title: 'Evidence and limitations',
          content: `For radical prostatectomy, robotic surgery has largely replaced open and laparoscopic surgery in high-income countries, with less blood loss and shorter stay; a randomised trial from Australia comparing robotic and open prostatectomy found similar functional outcomes at early follow-up, suggesting that surgeon experience matters as much as the platform. For rectal cancer, the ROLARR randomised trial did not show a significant reduction in conversion to open surgery with robotic compared with laparoscopic surgery, although subgroup findings suggested a possible benefit in men and the obese. For many general surgical operations such as cholecystectomy and hernia repair, robotic surgery adds cost without proven benefit to the patient.

Limitations and hazards include the cost, the absence of tactile feedback (so the surgeon can tear tissue or break sutures without feeling it), longer set-up times, collisions between arms, the large theatre footprint, the need for a skilled bedside assistant, and the risk of arm-related pressure injuries to the patient. Docking fixes the patient's position, so the table cannot be moved without undocking (except with integrated table motion), and the team must rehearse emergency undocking for haemorrhage or cardiac arrest so that it can be done within a short, practised time (units commonly drill to a target of about a minute or two).

Telesurgery across long distances has been demonstrated, and the development of 5G networks and remote proctoring may in future increase access to expertise, but latency, reliability, regulation and cost remain barriers.`,
        },
        {
          title: 'Robotics in the Nigerian context',
          content: `Robotic surgery is at a very early stage in sub-Saharan Africa, with a small number of systems reported in a few countries, and access in Nigeria remains very limited. The barriers are the capital and maintenance costs, the cost of disposable instruments, the need for manufacturer support and training, reliable power, and the competing priorities of a health system in which many patients still lack access to basic surgery. For the foreseeable future, the greatest gains for Nigerian patients will come from expanding safe, affordable conventional laparoscopy. Residents should nevertheless understand robotic principles for examinations and for future practice, and lower-cost platforms may change the picture.`,
        },
      ],
    },
    {
      title: 'Training, safety culture and resource-limited practice',
      content: `MIS demands new psychomotor skills: operating from a two-dimensional screen, adapting to the fulcrum effect, judging depth without stereoscopic vision and coordinating with a camera assistant. These skills can be learned outside the operating theatre, and should be, because the learning curve on patients is associated with higher complication rates.`,
      subsections: [
        {
          title: 'Simulation and the learning curve',
          content: `Training is progressive:

1. Box trainers (simple boxes with a camera, sometimes built locally with a webcam, a laptop and a cardboard or plastic box) for tasks such as peg transfer, pattern cutting, clip application, loop ligation and intracorporeal knot-tying. The Fundamentals of Laparoscopic Surgery (FLS) programme of SAGES uses standardised tasks of this kind.
2. Virtual reality simulators, which score speed, economy of movement and errors, though they are expensive.
3. Animal tissue models (for example chicken or goat tissue) for dissection and suturing practice.
4. Supervised operating, starting with camera holding, diagnostic laparoscopy, port placement and closure, then appendicectomy and cholecystectomy in selected patients, with graded responsibility.
5. Video review of one's own operations and structured feedback.

Camera holding is a skill in its own right: keeping the horizon level, keeping the instruments in the centre of the view, following the surgeon's working instruments and maintaining a 30-degree telescope's orientation are all taught and should not be left to the most junior person without instruction.`,
        },
        {
          title: 'Safety culture and checklists',
          content: `Laparoscopic safety depends on the team as much as on the surgeon. The WHO Surgical Safety Checklist should include confirmation that the equipment has been checked, that the open set is available, and that the team knows the plan for conversion. Staff should be trained to set up the tower, troubleshoot common faults (no picture, no light, no gas flow, persistent leak) and assist in emergencies such as haemorrhage or gas embolism. Recording the operation (or at least the critical view of safety in cholecystectomy) supports teaching, audit and medicolegal protection. Units should audit their conversion rates, complications and bile duct injuries and discuss them openly at morbidity and mortality meetings.`,
        },
        {
          title: 'Laparoscopy in resource-limited settings',
          content: `Laparoscopic surgery has been introduced in many Nigerian teaching hospitals and private centres over the last two decades, mainly for gynaecological, diagnostic and general surgical procedures, but its spread has been slower than in high-income countries. Published reports from Nigerian and other West African centres describe common barriers: the cost of equipment and disposables, lack of maintenance and spare parts, unreliable electricity, shortage of CO2 cylinders in some areas, limited training opportunities, and patient costs that are mostly paid out of pocket.

Practical approaches that improve access and safety include:

- Reusable instruments and ports, with properly validated cleaning and sterilisation; disposable instruments should not be reused unless the unit has a validated reprocessing method.
- Choosing a standard, reliable equipment set and agreeing a service contract and training for biomedical engineers before purchase.
- Uninterrupted power supply for the tower and backup arrangements for gas supply.
- Low-cost options such as extracorporeal knots and suture ligation instead of clips and staplers, loop ligatures, and retrieval bags made from sterile glove fingers in selected cases.
- Gasless (abdominal wall lift) laparoscopy, which has been described in low-resource settings and in patients who cannot tolerate CO2; it may allow surgery under regional anaesthesia, avoids CO2-related physiological effects and uses conventional instruments, but exposure is generally poorer.
- Diagnostic laparoscopy for selected indications, such as stable penetrating abdominal trauma (to detect peritoneal breach and avoid non-therapeutic laparotomy), staging of intra-abdominal malignancy, chronic pelvic pain and infertility, and suspected abdominal tuberculosis with peritoneal biopsy.
- Structured training, regional training courses, box-trainer practice and partnerships with experienced centres.

Safety must never be traded for access: a unit that cannot convert, cannot sterilise instruments reliably or cannot staff the case with trained people should not start an elective laparoscopic programme until those basics are in place.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Minimally invasive surgery changes the access, not the operation; the benefits (less pain, fewer wound complications, shorter stay, faster recovery) come from avoiding a large wound.',
    'Carbon dioxide is the standard insufflation gas because it is non-flammable and highly soluble; its main disadvantage is absorption causing hypercarbia and acidosis.',
    'Standard adult insufflation pressure is 12–15 mmHg; use the lowest pressure that gives adequate exposure.',
    'Pneumoperitoneum reduces venous return and cardiac output, raises systemic vascular resistance and mean arterial pressure, splints the diaphragm, reduces renal blood flow and raises intracranial pressure.',
    'Haemodynamic instability is the main absolute contraindication to laparoscopy; previous surgery and obesity change the technique but are not contraindications.',
    'No entry technique is proven safest; confirm Veress placement before insufflating, change to open or Palmer\'s point entry after failed attempts, and place every secondary port under vision.',
    'Blood in the Veress needle or a retroperitoneal haematoma at first inspection is a major vascular injury: leave the instrument in, call for help and perform an immediate laparotomy.',
    'Stray energy injury occurs through insulation failure, direct coupling and capacitive coupling, often outside the field of view; avoid hybrid ports and never activate in the air.',
    'A sudden fall in end-tidal CO2 with hypotension during insufflation suggests gas embolism: stop the gas, release the pneumoperitoneum, place the patient left side down and head-down, and give 100% oxygen.',
    'A patient who is getting worse rather than better after laparoscopy has a complication, usually an unrecognised bowel injury, until proved otherwise.',
    'Close the fascia at port sites of 10 mm or more in adults; consider a Richter hernia in early postoperative obstruction.',
    'The critical view of safety and timely bail-out (subtotal cholecystectomy, help, conversion) are the core strategies against bile duct injury.',
    'Laparoscopy can be performed in any trimester of pregnancy with left lateral tilt, adapted entry and low pressures.',
    'Robotic surgery adds 3D vision, wristed instruments, tremor filtration and motion scaling, at high cost and without tactile feedback; proven benefit is clearest in deep pelvic surgery.',
  ],

  examTips: [
    'When asked about the physiology of the pneumoperitoneum, structure your answer by system (cardiovascular, respiratory, renal, cerebral, metabolic) and separate the mechanical effects of pressure from the chemical effects of carbon dioxide.',
    'Be able to list the tests confirming Veress needle placement in order, and know what a high opening pressure means.',
    'Examiners like the three mechanisms of stray energy injury; draw the hybrid port to explain capacitive coupling.',
    'Know the three criteria of the critical view of safety exactly, and list the bail-out options for the difficult gallbladder.',
    'For gas embolism, give the signs (fall in ETCO2, hypotension, hypoxia, millwheel murmur) and a numbered management sequence starting with stopping insufflation.',
    'In the viva, describe conversion as a safe decision and give its indications; never describe it as a failure.',
    'For robotic surgery, compare it with laparoscopy in a table (vision, degrees of freedom, tremor, scaling, haptics, cost, set-up) and cite ROLARR as the key rectal trial.',
    'For laparoscopy in pregnancy, quote the SAGES position: safe in any trimester when indicated, with left lateral tilt, adjusted entry, low pressures and capnography.',
  ],

  clinicalPearls: [
    'Shoulder-tip pain after laparoscopy is referred diaphragmatic pain along the phrenic nerve (C3–C5); squeezing the gas out at the end of the operation reduces it.',
    'If the opening pressure on the insufflator is high, do not keep pumping: the needle is in the wrong place until proved otherwise.',
    'Inspect the first port site from a second port at the end of every case, because the camera inside the primary port cannot see the injury it may have caused.',
    'A urinary catheter bag that suddenly fills with gas means a bladder injury.',
    'A rising ETCO2 with crepitus over the chest wall during hernia or pelvic surgery is usually subcutaneous emphysema; check the port positions and lower the pressure.',
    'Steep head-down tilt can push the tracheal tube into the right main bronchus; a falling saturation with rising airway pressure after positioning should prompt a check of tube position.',
    'If you are struggling to see the critical view of safety after a reasonable time, stop, call a colleague, and consider a subtotal cholecystectomy before anything is clipped.',
    'Leave the Veress needle or trocar in place if blood comes back; it marks the injury and buys time while the abdomen is opened.',
    'Early small bowel obstruction after laparoscopy may be a Richter hernia at a port site; examine every port and get a CT early.',
  ],

  commonMistakes: [
    'Assuming that a normal abdomen on the first postoperative day excludes bowel injury; thermal injuries may perforate several days later.',
    'Continuing to insufflate through a Veress needle despite a high opening pressure, producing preperitoneal or omental insufflation and making safe entry harder.',
    'Using a hybrid (metal cannula, plastic collar) port with monopolar diathermy, risking capacitive coupling burns to bowel.',
    'Activating diathermy with the tip out of view, or in the air, and grasping bowel with the jaws of an ultrasonic device immediately after activation.',
    'Attempting to control a major vascular injury laparoscopically instead of opening the abdomen at once.',
    'Clipping and dividing a structure presumed to be the cystic duct without achieving the critical view of safety.',
    'Failing to close the fascia at 10 mm or larger port sites, particularly the umbilical extraction site in an obese patient.',
    'Delaying indicated surgery in a pregnant woman with appendicitis because of the pregnancy, rather than performing adapted laparoscopy.',
    'Using a normal ETCO2 as proof of normal PaCO2 in a patient with chronic lung disease during a long laparoscopic case.',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on principles of laparoscopic and robotic surgery.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on minimally invasive and robotic surgery.',
    'Neudecker J, Sauerland S, Neugebauer E, et al. The European Association for Endoscopic Surgery clinical practice guideline on the pneumoperitoneum for laparoscopic surgery. Surg Endosc. 2002;16(7):1121–1143.',
    'Ahmad G, Baker J, Finnerty J, Phillips K, Watson A. Laparoscopic entry techniques. Cochrane Database Syst Rev. 2019;(1):CD006583.',
    'Feldman LS, Fuchshuber PR, Jones DB, editors. The SAGES Manual on the Fundamental Use of Surgical Energy (FUSE). New York: Springer; 2012.',
    'Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.',
    'Brunt LM, Deziel DJ, Telem DA, et al. Safe cholecystectomy multi-society practice guideline and state of the art consensus conference on prevention of bile duct injury during cholecystectomy. Ann Surg. 2020;272(1):3–23.',
    'Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.',
    'Clinical Outcomes of Surgical Therapy Study Group. A comparison of laparoscopically assisted and open colectomy for colon cancer. N Engl J Med. 2004;350(20):2050–2059.',
    'Veldkamp R, Kuhry E, Hop WC, et al. Laparoscopic surgery versus open surgery for colon cancer: short-term outcomes of a randomised trial (COLOR). Lancet Oncol. 2005;6(7):477–484.',
    'Jayne D, Pigazzi A, Marshall H, et al. Effect of robotic-assisted vs conventional laparoscopic surgery on risk of conversion to open laparotomy among patients undergoing resection for rectal cancer: the ROLARR randomized clinical trial. JAMA. 2017;318(16):1569–1580.',
    'World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman is undergoing elective laparoscopic cholecystectomy. After Veress needle insertion at the umbilicus, the saline drop test is positive, aspiration is clear, and insufflation is started at low flow. The insufflator shows an opening pressure of 3 mmHg rising steadily with the volume delivered, and the abdomen distends symmetrically. What is the most appropriate next step?`,
      options: [
        `Continue insufflation to the set pressure, then insert the primary trocar`,
        `Withdraw the needle and convert to open (Hasson) entry`,
        `Stop insufflation and obtain a plain abdominal radiograph`,
        `Increase the flow rate to the maximum immediately and insert a second Veress needle at Palmer's point`,
        `Insert all secondary ports blindly before the telescope`,
      ],
      correctAnswer: 0,
      explanation: `A low opening pressure that rises proportionately with volume, symmetrical distension and positive confirmation tests indicate that the needle is intraperitoneal, so insufflation should continue to the set pressure before the primary trocar is inserted and the cavity inspected. Changing to open entry or Palmer's point is reserved for failed or suspicious entry, and a radiograph adds nothing. Secondary ports must always be inserted under direct vision, never blindly.`,
    },
    {
      id: 'q2',
      question: `During laparoscopic fundoplication in reverse Trendelenburg at 14 mmHg, the anaesthetist reports that mean arterial pressure has risen from 85 to 100 mmHg while a cardiac output monitor shows a fall in cardiac output. Which combination of changes best explains these findings?`,
      options: [
        `Increased venous return and reduced systemic vascular resistance`,
        `Vagal bradycardia from peritoneal stretch with vasodilatation`,
        `Reduced venous return with increased systemic vascular resistance`,
        `Hypocarbia causing peripheral vasoconstriction`,
        `Gas embolism obstructing the pulmonary outflow tract`,
      ],
      correctAnswer: 2,
      explanation: `Raised intra-abdominal pressure compresses the inferior vena cava, and the head-up position pools blood in the legs, reducing venous return and cardiac output. At the same time, aortic compression and neurohumoral activation (vasopressin, catecholamines, renin–angiotensin) raise systemic vascular resistance, so mean pressure rises. Vagal bradycardia causes hypotension, not hypertension. CO2 absorption causes hypercarbia, not hypocarbia, and gas embolism presents with sudden hypotension and a fall in ETCO2.`,
    },
    {
      id: 'q3',
      question: `A 52-year-old man with a previous midline laparotomy for perforated typhoid ileitis is listed for laparoscopic cholecystectomy. Ultrasound shows a healed midline scar with adherent bowel below the umbilicus. What is the most appropriate site and technique for initial access?`,
      options: [
        `Veress needle at the umbilicus with the patient in steep Trendelenburg`,
        `Direct blind trocar insertion through the old scar`,
        `Open entry through the lower end of the midline scar`,
        `Suprapubic Veress needle with a full bladder to displace bowel`,
        `Veress needle or optical entry at Palmer's point after gastric decompression`,
      ],
      correctAnswer: 4,
      explanation: `When adhesions are expected under the umbilicus after a midline laparotomy, the left upper quadrant (Palmer's point, about 3 cm below the left costal margin in the mid-clavicular line) is a safer entry site after the stomach is decompressed. Entry through or near the scar risks bowel injury even with an open technique. Trendelenburg at entry brings the great vessels closer to the umbilicus, and a full bladder increases the risk of bladder injury.`,
    },
    {
      id: 'q4',
      question: `Moments after Veress needle insertion in a slim 24-year-old woman for diagnostic laparoscopy, bright red blood fills the hub of the needle and the blood pressure falls to 70/40 mmHg. What is the most appropriate immediate action?`,
      options: [
        `Withdraw the needle and apply pressure to the umbilicus`,
        `Leave the needle in place, alert the team, call for help and perform an immediate midline laparotomy`,
        `Insert the primary trocar to inspect the source laparoscopically`,
        `Insufflate to 20 mmHg to tamponade the bleeding`,
        `Transfuse blood and observe for 30 minutes before deciding`,
      ],
      correctAnswer: 1,
      explanation: `Blood in the Veress needle with hypotension indicates a major vascular injury, most likely to the aorta or iliac vessels in a thin patient. The needle should be left in place as a marker, and the abdomen opened immediately, with help summoned and blood requested. Withdrawing the needle loses the site. Laparoscopic inspection and raised pressure delay definitive control, and they risk gas embolism. Observation while transfusing allows the patient to exsanguinate.`,
    },
    {
      id: 'q5',
      question: `During laparoscopic nephrectomy, as the surgeon divides a renal vein tributary, the end-tidal CO2 falls abruptly from 38 to 15 mmHg, oxygen saturation drops and blood pressure falls to 60/30 mmHg. A churning murmur is heard over the precordium. Which manoeuvre should accompany stopping insufflation and releasing the pneumoperitoneum?`,
      options: [
        `Raise the insufflation pressure to seal the open vein`,
        `Place the patient in the reverse Trendelenburg, right side down position`,
        `Start nitrous oxide to improve analgesia and reduce sympathetic response`,
        `Place the patient left side down and head-down, and ventilate with 100% oxygen`,
        `Give intravenous furosemide to reduce preload`,
      ],
      correctAnswer: 3,
      explanation: `A sudden fall in ETCO2, hypoxia, hypotension and a millwheel murmur indicate CO2 gas embolism. After stopping the gas and releasing the pneumoperitoneum, the left lateral head-down (Durant) position traps gas in the right ventricular apex away from the pulmonary outflow, and 100% oxygen is given. Raising pressure forces more gas into the vein. Head-up right side down worsens the airlock. Nitrous oxide expands gas bubbles, and diuretics worsen the circulatory collapse.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old woman returns 4 days after an uneventful-looking laparoscopic adhesiolysis and cholecystectomy. She has worsening diffuse abdominal pain, temperature 38.4 °C, pulse 118/min, diarrhoea and a raised white cell count. A plain chest radiograph shows a small amount of free subdiaphragmatic gas. What is the most likely diagnosis?`,
      options: [
        `Normal residual CO2 pneumoperitoneum with shoulder-tip pain`,
        `Delayed perforation of an unrecognised bowel injury, possibly thermal`,
        `Port-site hernia without obstruction`,
        `Pulmonary embolism`,
        `Uncomplicated postoperative ileus`,
      ],
      correctAnswer: 1,
      explanation: `A patient who deteriorates rather than improves after laparoscopy, with fever, tachycardia, increasing pain and diarrhoea, has an unrecognised bowel injury until proved otherwise; adhesiolysis and energy use are risk factors, and thermal injuries often perforate after several days. Some residual gas is normal early after laparoscopy, so its presence neither confirms nor excludes perforation, and the clinical picture matters more. Ileus, pulmonary embolism and an uncomplicated port-site hernia do not explain sepsis.`,
    },
    {
      id: 'q7',
      question: `During a laparoscopic appendicectomy with monopolar hook diathermy, the surgeon uses a metal cannula held in the abdominal wall by a plastic anchoring collar. A small bowel burn is later found far from the operative field, though the hook was never seen to touch it and the insulation is intact. What is the most likely mechanism?`,
      options: [
        `Return electrode pad failure`,
        `Insulation failure of the hook`,
        `Direct coupling with the laparoscope`,
        `Capacitive coupling through the hybrid port`,
        `Residual heat from an ultrasonic blade`,
      ],
      correctAnswer: 3,
      explanation: `Capacitive coupling transfers current through intact insulation to a nearby conductor, here the metal cannula. In an all-metal system the induced current disperses safely through the abdominal wall, but a plastic collar prevents this, so the charge discharges into adjacent bowel. Insulation failure requires a defect, which was excluded. Direct coupling needs contact between instruments. Return pad failure burns the skin, and no ultrasonic device was used.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old woman undergoing laparoscopic cholecystectomy has a mildly inflamed gallbladder. The surgeon has retracted the fundus cephalad and the infundibulum laterally. Which finding is required before clipping the presumed cystic duct?`,
      options: [
        `Two structures only seen entering the gallbladder, with the hepatocystic triangle cleared and the lower cystic plate exposed`,
        `The common bile duct dissected circumferentially along its length`,
        `A funnel-shaped junction between the infundibulum and a duct`,
        `Routine intraoperative cholangiography showing a normal biliary tree`,
        `Identification of the cystic artery alone in Calot's triangle`,
      ],
      correctAnswer: 0,
      explanation: `The critical view of safety requires clearance of the hepatocystic triangle, separation of the lower third of the gallbladder from the cystic plate, and two and only two structures entering the gallbladder. The infundibular (funnel) technique is unreliable in inflammation and is the classical route to misidentification. Dissecting the common duct risks injury and devascularisation. Cholangiography can help but is not required or universally available, and seeing the artery alone is insufficient.`,
    },
    {
      id: 'q9',
      question: `Ninety minutes into a laparoscopic cholecystectomy for acute cholecystitis with dense inflammation, the surgeon cannot define the hepatocystic triangle and has not achieved the critical view of safety. The patient is stable. What is the most appropriate course of action?`,
      options: [
        `Clip and divide the largest tubular structure running into the infundibulum`,
        `Continue dissection deep to Rouvière's sulcus to find the common bile duct`,
        `Abandon the operation, close and discharge the patient on antibiotics alone`,
        `Use monopolar diathermy liberally to burn through the inflamed tissue`,
        `Seek a second surgeon's opinion and proceed to a bail-out such as subtotal cholecystectomy`,
      ],
      correctAnswer: 4,
      explanation: `When the critical view cannot be achieved safely, the surgeon should stop and choose a bail-out: calling an experienced colleague, subtotal (fenestrating or reconstituting) cholecystectomy, cholecystostomy or conversion. Clipping an unconfirmed structure is the classic mechanism of bile duct injury. Dissection below Rouvière's sulcus enters the danger zone of the common duct. Liberal monopolar energy near the porta risks thermal injury, and abandoning without drainage leaves the inflamed gallbladder untreated.`,
    },
    {
      id: 'q10',
      question: `A 28-year-old woman at 22 weeks' gestation presents with acute appendicitis confirmed on ultrasound. Which plan best follows current SAGES guidance?`,
      options: [
        `Conservative antibiotic treatment until delivery because surgery is contraindicated in pregnancy`,
        `Open appendicectomy only, since laparoscopy is unsafe after the first trimester`,
        `Laparoscopic appendicectomy with left lateral tilt, entry adjusted to fundal height, pressures of 10–15 mmHg and capnography`,
        `Laparoscopy with steep Trendelenburg and a uterine manipulator to improve the view`,
        `Laparoscopy only after prophylactic tocolysis and immediate caesarean section`,
      ],
      correctAnswer: 2,
      explanation: `SAGES guidance states that laparoscopy can be performed safely in any trimester when indicated, with left lateral tilt to relieve aortocaval compression, open or Palmer's point entry adjusted to the fundal height, pressures of 10–15 mmHg and capnographic monitoring. Delaying surgery increases perforation and fetal loss. Laparoscopy is not restricted to the first trimester, a uterine manipulator must not be used, and prophylactic tocolysis or caesarean section is not indicated.`,
    },
    {
      id: 'q11',
      question: `During a long laparoscopic inguinal hernia repair (TEP), the end-tidal CO2 rises progressively from 35 to 55 mmHg despite an increase in minute ventilation, and crepitus is palpable over the chest wall and neck. The patient is otherwise stable. What is the most likely cause?`,
      options: [
        `Malignant hyperthermia`,
        `Carbon dioxide embolism`,
        `Subcutaneous emphysema with increased CO2 absorption from extraperitoneal insufflation`,
        `Endobronchial intubation`,
        `Tension pneumothorax`,
      ],
      correctAnswer: 2,
      explanation: `Extraperitoneal insufflation and long operations promote CO2 tracking into the subcutaneous tissues, causing crepitus and a large absorbing surface, so ETCO2 rises. Management is to check ports, lower pressure, increase ventilation and, if necessary, pause or finish quickly. Gas embolism causes a fall in ETCO2 with collapse. Malignant hyperthermia includes hyperthermia and rigidity without crepitus. Endobronchial intubation and tension pneumothorax present with hypoxia and raised airway pressure rather than isolated hypercarbia.`,
    },
    {
      id: 'q12',
      question: `A surgeon is planning port positions for laparoscopic suturing of a perforated duodenal ulcer. Which arrangement best applies the principle of triangulation?`,
      options: [
        `Camera port in line with the target, with two working ports on either side so that the instruments meet at about 60–90 degrees`,
        `All three ports placed in a straight line along the midline`,
        `Both working ports placed beside each other close to the camera port`,
        `Working ports placed directly over the target organ`,
        `Camera port placed lateral to both working ports so that the surgeon views from the side`,
      ],
      correctAnswer: 0,
      explanation: `Triangulation places the camera on a line between surgeon and target, with working ports on either side so that the instruments converge at the target at an angle of roughly 60–90 degrees, allowing dissection and suturing. Ports in a line or close together give parallel instruments and clashing outside the abdomen. Ports directly over the target leave too little instrument length inside for control, and a side view loses the coaxial alignment.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old man with severe chronic obstructive pulmonary disease is undergoing a 4-hour laparoscopic colectomy. His end-tidal CO2 has remained at 40 mmHg throughout. What is the most important consideration about his CO2 status?`,
      options: [
        `A normal ETCO2 confirms a normal PaCO2 in all patients`,
        `Nitrous oxide should replace CO2 to avoid absorption`,
        `CO2 is not absorbed during transperitoneal laparoscopy`,
        `The ETCO2–PaCO2 gap may be widened, so an arterial blood gas is needed to exclude hypercarbia`,
        `Hypercarbia is only a problem in children`,
      ],
      correctAnswer: 3,
      explanation: `In chronic lung disease, ventilation–perfusion mismatch widens the gap between end-tidal and arterial CO2, so a normal ETCO2 can hide significant hypercarbia and acidosis, particularly in long cases. Arterial blood gas measurement guides ventilation and the decision to lower pressure or convert. CO2 is absorbed in transperitoneal laparoscopy, more so extraperitoneally. Nitrous oxide supports combustion and is not a routine substitute, and hypercarbia is not confined to children.`,
    },
    {
      id: 'q14',
      question: `A 67-year-old woman who has a cardiac pacemaker requires laparoscopic cholecystectomy. Which energy plan is most appropriate?`,
      options: [
        `High-voltage monopolar coagulation current with the return pad placed on the chest`,
        `Monopolar spray coagulation for the gallbladder bed throughout`,
        `Argon beam coagulation as the main dissection tool`,
        `No energy at all, with sharp dissection and no haemostasis`,
        `Bipolar or ultrasonic energy where possible, with cardiology advice and any return pad sited so the current path avoids the device`,
      ],
      correctAnswer: 4,
      explanation: `Monopolar current can interfere with pacemakers and implanted defibrillators, so bipolar or ultrasonic devices are preferred, the device is assessed with cardiology input, and if monopolar is unavoidable the return pad is sited so that the current path does not cross the device. High-voltage and spray currents, and a pad on the chest, maximise interference. Argon beam adds monopolar current and gas embolism risk, and abandoning haemostasis is unsafe.`,
    },
    {
      id: 'q15',
      question: `Four days after laparoscopic right hemicolectomy with periumbilical extraction, a 70-year-old obese woman develops colicky pain and bilious vomiting without abdominal distension. There is a small tender lump at the left lower quadrant 12 mm port site. What is the most likely diagnosis?`,
      options: [
        `Anastomotic leak`,
        `Richter hernia at a port site`,
        `Prolonged postoperative ileus`,
        `Port-site metastasis`,
        `Rectus sheath haematoma without bowel involvement`,
      ],
      correctAnswer: 1,
      explanation: `A tender lump at a large unclosed port site with obstructive symptoms early after laparoscopy suggests a Richter hernia, in which part of the bowel wall is trapped, causing obstruction or even strangulation without the full features of complete obstruction. It needs urgent repair. Anastomotic leak presents with sepsis and peritonitis. Ileus is painless and not associated with a lump. Port-site metastasis does not appear in four days, and a haematoma alone does not cause bilious vomiting.`,
    },
    {
      id: 'q16',
      question: `A hospital is evaluating a robotic platform. Which feature of the robot directly removes the fulcrum effect of conventional laparoscopy?`,
      options: [
        `Tactile (haptic) feedback through the hand controllers`,
        `Lower capital and per-case costs`,
        `Shorter set-up and docking times`,
        `Use of a lower insufflation pressure`,
        `Computer translation of the surgeon's hand movements so that instruments move intuitively, with wristed tips`,
      ],
      correctAnswer: 4,
      explanation: `In laparoscopy, instruments pivot at the abdominal wall so the tip moves opposite to the hand (the fulcrum effect). The robot's computer translates hand movements so that instruments move in the same direction, and wristed tips add degrees of freedom, with tremor filtration and motion scaling. Current robots largely lack haptic feedback, cost more, take longer to set up, and do not require different insufflation pressures.`,
    },
    {
      id: 'q17',
      question: `A 26-year-old man is stable (pulse 88/min, blood pressure 124/78 mmHg) after a stab wound to the left upper abdomen. There is no peritonism and the CT is equivocal for peritoneal breach. A trained laparoscopic team is available. What is the main advantage of diagnostic laparoscopy in this patient?`,
      options: [
        `It is the best way to examine the retroperitoneum and the entire small bowel`,
        `It can confirm or exclude peritoneal and diaphragmatic breach and avoid a non-therapeutic laparotomy`,
        `It is preferred in haemodynamically unstable trauma patients`,
        `It removes the need for any clinical observation afterwards`,
        `It has no risk of missed injury`,
      ],
      correctAnswer: 1,
      explanation: `In stable penetrating abdominal trauma, laparoscopy can show whether the peritoneum has been breached and is particularly good at assessing the diaphragm, reducing non-therapeutic laparotomies. It is not reliable for the retroperitoneum or a complete bowel run without considerable skill, so missed injuries remain possible and observation is still needed. Haemodynamic instability is a contraindication to laparoscopy and an indication for immediate laparotomy.`,
    },
    {
      id: 'q18',
      question: `A 3-year-old child is listed for laparoscopic appendicectomy. Which technical adaptation is most appropriate?`,
      options: [
        `Blind Veress entry with insufflation to 15 mmHg as in adults`,
        `Suprapubic port placement before emptying the bladder`,
        `Open entry, insufflation pressures around 8–12 mmHg and closure of port sites`,
        `Use of 12 mm ports throughout for better instrument strength`,
        `Avoidance of warmed gas to reduce CO2 absorption`,
      ],
      correctAnswer: 2,
      explanation: `Children have a thin, compliant abdominal wall with the great vessels close beneath, an intra-abdominal bladder and a relatively large peritoneal surface for CO2 absorption. Open entry, lower pressures (about 8–12 mmHg in young children, less in infants), small instruments and closure of port sites (omentum can herniate even through small ones) are appropriate. Adult pressures and blind entry raise the risk, the bladder should be emptied first, and warmed gas helps prevent hypothermia.`,
    },
    {
      id: 'q19',
      question: `During laparoscopic pelvic surgery, the patient is tilted into steep Trendelenburg after insufflation. Oxygen saturation falls from 99% to 91% and peak airway pressure rises. Breath sounds are reduced on the left. What is the most likely cause?`,
      options: [
        `Endobronchial (right main bronchus) intubation from cephalad shift of the carina`,
        `CO2 gas embolism`,
        `Vagal bradycardia from peritoneal stretch`,
        `Inferior vena cava compression reducing cardiac output`,
        `Subcutaneous emphysema`,
      ],
      correctAnswer: 0,
      explanation: `Pneumoperitoneum and head-down tilt push the diaphragm and carina upwards, so a correctly placed tracheal tube can advance into the right main bronchus, causing desaturation, raised airway pressure and reduced breath sounds on the left. The anaesthetist should check and withdraw the tube. Gas embolism causes collapse and a fall in end-tidal CO2, while vagal bradycardia and IVC compression cause cardiovascular changes, and emphysema causes crepitus and hypercarbia.`,
    },
    {
      id: 'q20',
      question: `A unit in a district hospital wishes to start laparoscopic surgery. Electricity supply is unreliable, there is no biomedical engineer and the open instrument set is shared with the maternity theatre. What should be the first priority?`,
      options: [
        `Begin elective laparoscopic cholecystectomy at once to build experience`,
        `Purchase a robotic platform to leapfrog conventional laparoscopy`,
        `Reuse single-use disposable instruments without a validated method`,
        `Secure basic safety: reliable power backup, maintenance support, staff training and an immediately available open set`,
        `Use air instead of CO2 to save the cost of gas`,
      ],
      correctAnswer: 3,
      explanation: `A laparoscopic programme should not start until it can be delivered safely: an uninterrupted power supply, maintenance and spare parts, trained theatre staff, sterilisation capacity and an open set immediately available for conversion. Starting elective cases without these risks harm. A robot adds cost without solving the basic problems. Reusing single-use devices without validated reprocessing risks infection and failure, and air is poorly soluble and supports combustion, so it is dangerous.`,
    },
    {
      id: 'q21',
      question: `Ten minutes into a laparoscopic sigmoid colectomy in steep Trendelenburg, the surgeon notices a large haematoma spreading at the base of the sigmoid mesentery and along the right pelvic sidewall, although the patient is stable. Which is the most appropriate response?`,
      options: [
        `Ignore it as an expected finding after Veress entry`,
        `Continue the colectomy and inspect the haematoma at the end`,
        `Aspirate the haematoma with the suction device`,
        `Treat it as a possible major vascular injury: alert the team, prepare blood and explore promptly, converting if necessary`,
        `Insufflate to 25 mmHg to tamponade it`,
      ],
      correctAnswer: 3,
      explanation: `An expanding retroperitoneal haematoma must be regarded as a major vascular injury until proved otherwise, even in a stable patient, because the retroperitoneum can tamponade temporarily before sudden decompensation. The team is alerted, blood prepared and the area explored by an experienced surgeon, with conversion for control as needed. Ignoring or deferring the finding risks exsanguination, aspiration releases the tamponade, and very high pressure raises gas embolism risk and impairs physiology.`,
    },
    {
      id: 'q22',
      question: `A 38-year-old woman has shoulder-tip pain on the day after laparoscopic cholecystectomy. She is eating, afebrile, with a pulse of 76/min and a soft abdomen. What is the most likely cause?`,
      options: [
        `Subphrenic abscess`,
        `Bile leak from the cystic duct stump`,
        `Myocardial infarction`,
        `Brachial plexus injury from positioning`,
        `Diaphragmatic irritation from residual CO2 referred along the phrenic nerve`,
      ],
      correctAnswer: 4,
      explanation: `Shoulder-tip pain is common after laparoscopy and is caused by diaphragmatic irritation from residual CO2 and peritoneal stretch, referred via the phrenic nerve (C3–C5). It resolves within one to three days with simple analgesia. In a well, afebrile patient with normal pulse and a soft abdomen, an abscess or bile leak is unlikely so early. Myocardial infarction and brachial plexus injury should be considered only if the features point to them.`,
    },
    {
      id: 'q23',
      question: `A 58-year-old man is to undergo resection of a low rectal cancer. He asks whether a robotic operation would reduce his chance of conversion to open surgery compared with conventional laparoscopy. Which statement best reflects the ROLARR trial?`,
      options: [
        `Robotic surgery halved the conversion rate in all patients`,
        `Robotic surgery did not significantly reduce conversion to open surgery overall compared with laparoscopy`,
        `Robotic surgery had significantly worse oncological outcomes`,
        `Laparoscopy was abandoned because of excess mortality`,
        `Robotic surgery was cheaper than laparoscopy`,
      ],
      correctAnswer: 1,
      explanation: `ROLARR randomised patients with rectal cancer to robotic or laparoscopic resection and found no statistically significant reduction in conversion to open laparotomy overall, though subgroup analyses suggested a possible benefit in men and obese patients. The trial did not show worse pathological outcomes or excess mortality in either group, and the robotic operations cost more. Robotic platforms are therefore not proven superior for this outcome.`,
    },
    {
      id: 'q24',
      question: `Two days after laparoscopic cholecystectomy, a 44-year-old woman has right upper quadrant pain, mild fever and bilious fluid in the subhepatic drain. Bilirubin is mildly raised. Ultrasound shows a small subhepatic collection. MRCP shows a leak from the cystic duct stump with an intact common bile duct. What is the most appropriate management?`,
      options: [
        `Immediate Roux-en-Y hepaticojejunostomy`,
        `Observation alone with no intervention`,
        `ERCP with biliary stenting or sphincterotomy and drainage of the collection`,
        `Laparotomy and primary repair of the common bile duct`,
        `Liver transplantation referral`,
      ],
      correctAnswer: 2,
      explanation: `A cystic duct stump leak is a Strasberg type A injury. Reducing the pressure gradient across the sphincter of Oddi by ERCP with stenting or sphincterotomy allows the leak to seal, while the collection is drained percutaneously or through the existing drain. Hepaticojejunostomy is reserved for major (type E) injuries. Laparotomy and duct repair are unnecessary when the common duct is intact, observation risks bile peritonitis, and transplantation is irrelevant.`,
    },
    {
      id: 'q25',
      question: `A 72-year-old man with ischaemic heart disease and an ejection fraction of 30% needs laparoscopic cholecystectomy for recurrent biliary colic. Which intraoperative strategy best reduces his cardiovascular risk from the pneumoperitoneum?`,
      options: [
        `Use the lowest pressure that gives adequate exposure, with careful preload management and avoidance of steep head-up tilt`,
        `Use high pressure (20 mmHg) to shorten the operation`,
        `Avoid all intravenous fluid to protect the failing ventricle`,
        `Use nitrous oxide for insufflation because it is fully inert`,
        `Proceed with rapid high-flow insufflation to reduce the time to target pressure`,
      ],
      correctAnswer: 0,
      explanation: `In poor ventricular function, the pneumoperitoneum raises afterload and reduces preload, which can precipitate failure or ischaemia. Low insufflation pressure, careful fluid management to maintain preload, limited head-up tilt and close monitoring reduce the impact. High pressure worsens all these effects. Withholding fluid exaggerates the fall in venous return. Nitrous oxide supports combustion and is not inert, and rapid insufflation can trigger vagal bradycardia and arrhythmia.`,
    },
  ],
};

export default article;
