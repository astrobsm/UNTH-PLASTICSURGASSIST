import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Intraoperative Monitoring: Principles and Practice`,

  overview: `Every patient who is anaesthetised for surgery hands over control of the most basic functions of life. Under general anaesthesia the patient cannot protect the airway, cannot breathe adequately without help once muscle relaxants are given, cannot defend the blood pressure against bleeding or vasodilatation, cannot shiver against cold and cannot tell anyone that something is wrong. Intraoperative monitoring is how the theatre team replaces those lost defences: it is the continuous, deliberate watching of the patient, by people and by machines, so that a dangerous change is noticed early enough to be corrected before it causes harm.

Monitoring is usually thought of as the anaesthetist's job, and the anaesthetist does carry primary responsibility. But a medical student scrubbed at the table and a house officer assisting or running a minor theatre list are part of the same safety system. The surgeon sees the colour of the blood, the brisk ooze that has suddenly stopped, the bowel that has turned dusky, the field that is filling faster than the suction can clear it. The house officer often performs procedures under local anaesthesia with sedation, where nobody else is watching the oximeter. Every member of the team must know what the numbers mean, what the alarms are saying, and when to stop and speak up.

This lecture builds intraoperative monitoring from first principles. It starts with definitions, the evidence that monitoring saves lives and the scale of perioperative risk in Africa. It then sets out the international and national standards that define the minimum acceptable monitoring, and the clinical skills that no machine replaces. The core sections take each physiological system in turn: oxygenation and pulse oximetry, ventilation and capnography, the circulation from the electrocardiogram to invasive pressures, blood loss and urine output, temperature, neuromuscular function, and the depth of anaesthesia and the nervous system. Later sections deal with monitoring during regional anaesthesia and sedation, the special needs of children, older patients, pregnant women and the obese, how to integrate the data into a response when an alarm sounds, and how to practise safe monitoring in a Nigerian hospital where power, oxygen and equipment cannot be taken for granted.

One idea runs through everything that follows. A monitor is a tool that extends the senses of a vigilant clinician; it is never a substitute for one. The numbers are only as good as the probe placement, the alarm limits and the person who looks at them, and every reading must be checked against the patient.`,

  learningObjectives: [
    `Define intraoperative monitoring and explain why it reduces anaesthetic and surgical morbidity and mortality, with reference to perioperative outcomes in Africa.`,
    `State the minimum monitoring standards set by the WHO-WFSA International Standards, the Association of Anaesthetists and the American Society of Anesthesiologists, and the role of the WHO Surgical Safety Checklist.`,
    `Explain the physical principles, normal values, limitations and common errors of pulse oximetry, including the effect of skin pigmentation, dyshaemoglobins and surgical dyes.`,
    `Interpret the normal capnogram and recognise the waveform patterns of oesophageal intubation, disconnection, bronchospasm, rebreathing, falling cardiac output and malignant hyperthermia.`,
    `Describe non-invasive and invasive blood pressure measurement, ECG lead selection, central venous pressure and dynamic indices of fluid responsiveness, and the indications for each.`,
    `Monitor blood loss, urine output and point-of-care laboratory values during surgery and use them to guide replacement.`,
    `Explain the physiology of perioperative hypothermia, choose an appropriate core temperature site and plan warming, and recognise malignant hyperthermia early.`,
    `Use peripheral nerve stimulation (train-of-four, post-tetanic count) to guide neuromuscular blockade and its reversal, and explain why residual blockade is dangerous.`,
    `Outline monitoring of anaesthetic depth and intraoperative nerve monitoring relevant to surgical practice.`,
    `Apply a structured approach to intraoperative crises (hypoxaemia, hypotension, high airway pressure, falling end-tidal carbon dioxide) and adapt monitoring practice to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Foundations: What Monitoring Is and Why It Matters`,
      content: `To monitor (from the Latin monere, to warn) means to watch continuously so as to give warning. In the operating theatre the word covers three things that must work together: the **vigilant clinician** who is present throughout, the **devices** that measure physiological variables, and the **record** that turns isolated readings into a trend.`,
      subsections: [
        {
          title: `Definitions`,
          content: `**Intraoperative monitoring** is the continuous or regular, frequent measurement and interpretation of a patient's physiological variables, and of the function of the anaesthetic equipment, from the start of anaesthesia until the patient has recovered safely enough to leave the recovery area.

**Continuous monitoring** means a variable is measured without interruption (pulse oximetry, capnography, the ECG, invasive arterial pressure). **Intermittent monitoring** means repeated measurements at set intervals (non-invasive blood pressure, usually every 3–5 minutes, arterial blood gases, haemoglobin).

**Physiological monitoring** measures the patient: oxygenation, ventilation, circulation, temperature, neuromuscular function and the brain. **Equipment monitoring** measures the machine: inspired oxygen concentration, airway pressure, the disconnection alarm and anaesthetic vapour concentration. Both are needed, because many disasters start in the machine (a disconnected breathing circuit, an empty oxygen cylinder, a vaporiser left on) and only later show up in the patient.

A **critical incident** is any event that led, or could have led, to harm if not detected and corrected. Much of what we know about monitoring comes from studying these incidents: classic reviews of anaesthetic mishaps found that most were caused by human error, especially problems with the airway, breathing circuit and drug administration, and that many would have been detected earlier with pulse oximetry and capnography.`,
        },
        {
          title: `Why monitoring saves lives`,
          content: `General anaesthesia removes protective reflexes, depresses breathing and the circulation, and causes vasodilatation and heat loss. Surgery adds bleeding, fluid shifts, pain stimulation, positioning hazards and occasionally embolism. The common pathway to death or brain damage in theatre is unrecognised **hypoxaemia**: a misplaced or blocked tube, a disconnection, hypoventilation, aspiration or a failing circulation. The brain tolerates only a few minutes of severe hypoxia.

Monitoring works by shortening the time between the onset of a problem and its recognition. A pulse oximeter detects desaturation before cyanosis is visible; capnography detects an oesophageal intubation or disconnection within a breath or two, before the saturation falls at all. The arrival of these two monitors in the 1980s coincided with a large fall in anaesthesia-related deaths in high-income countries, which is why they are now regarded as essential. Randomised trials have never shown that pulse oximetry alone reduces mortality, partly because such deaths are now rare, but no anaesthetist would accept being anaesthetised without it, and every international standard requires it.

Monitoring also guides treatment (titrating fluids, vasopressors, muscle relaxants and anaesthetic depth), confirms that a treatment worked, documents the course of the anaesthetic for later care and medicolegal review, and supports audit and quality improvement.`,
        },
        {
          title: `The size of the problem in Africa`,
          content: `Surgical care in sub-Saharan Africa carries more risk than the same operations elsewhere. The **African Surgical Outcomes Study (ASOS)**, a prospective seven-day cohort of adults having inpatient surgery in 25 African countries including Nigeria, published in 2018, found that patients were about twice as likely to die after surgery as the global average, even though they were younger and had a lower risk profile. Most deaths followed complications, and many occurred after patients had left theatre, which suggests failure to recognise and rescue deterioration rather than unavoidable disease.

Equipment gaps contribute. A widely cited 2010 analysis estimated that tens of thousands of operating theatres worldwide, mostly in low- and middle-income countries, had no pulse oximeter. Programmes such as the Lifebox initiative, set up with the World Federation of Societies of Anaesthesiologists (WFSA), have since distributed robust, low-cost oximeters widely, including in Nigeria. Shortages of capnographs, reliable oxygen, trained anaesthetists and electricity remain common in many Nigerian hospitals, which is why this lecture gives clinical monitoring and resource-limited practice as much weight as advanced technology.`,
        },
      ],
    },
    {
      title: `Standards of Monitoring and the Team`,
      content: `Monitoring standards define the minimum that every anaesthetised patient must receive, regardless of how short or minor the operation seems. They are deliberately simple so that they can be applied everywhere. The three most relevant to Nigerian practice are summarised below; they agree closely on the essentials.`,
      subsections: [
        {
          title: `The international standards compared`,
          content: `| Element | WHO-WFSA International Standards (2018) | Association of Anaesthetists (2021) | ASA Basic Standards |
|---|---|---|---|
| Trained anaesthesia provider present throughout | Mandatory | Mandatory | Mandatory |
| Pulse oximetry | Mandatory | Mandatory | Mandatory |
| Capnography during general anaesthesia | Highly recommended for all general anaesthesia (2018 text) | Mandatory for all general anaesthesia and for moderate or deep sedation | Mandatory, also for moderate or deep sedation |
| Blood pressure | Mandatory, non-invasive at regular intervals | Mandatory | Mandatory, at least every 5 minutes |
| ECG | Highly recommended | Mandatory | Mandatory |
| Inspired oxygen concentration | Highly recommended | Mandatory | Mandatory |
| Temperature | A means of measuring must be available and used when indicated | Required, especially for anaesthesia over 30 minutes | When changes are intended, anticipated or suspected |
| Peripheral nerve stimulator | Highly recommended when muscle relaxants used | Quantitative monitor whenever relaxants are used | Recommended (separate 2023 guideline) |
| Continuous clinical observation | Pulse, colour, breathing | Required | Required |

The WHO-WFSA standards grade items as "highly recommended" (the equivalent of a "should") or "mandatory" (a "must"), and accept that some hospitals cannot yet meet every recommendation; the gradings of individual items (capnography in particular) have been strengthened over time, so check the current version. The aim is to raise every theatre to the mandatory level and then beyond. Hospitals should treat the absence of a mandatory monitor as a reason not to start elective surgery.`,
        },
        {
          title: `The WHO Surgical Safety Checklist`,
          content: `The WHO Surgical Safety Checklist, tested in eight cities including hospitals in low-income countries, was associated with substantial falls in complications and deaths in its pilot study (Haynes and colleagues, 2009). Monitoring is built into its first phase, **Sign In**, before induction of anaesthesia:

- Is the pulse oximeter on the patient and functioning?
- Is the anaesthesia machine and medication check complete?
- Does the patient have a known allergy, a difficult airway or aspiration risk, or a risk of more than 500 mL blood loss (7 mL/kg in children)?

The Time Out phase then asks the anaesthetist to state any patient-specific concerns and the surgeon to state the expected blood loss and critical steps. These questions exist to make the team plan its monitoring: a predicted large blood loss means large-bore access, cross-matched blood and perhaps invasive pressure monitoring before the knife touches the skin.`,
        },
        {
          title: `Roles of the surgical team`,
          content: `The anaesthetist leads physiological monitoring, but monitoring is a team activity. The surgeon and assistants contribute information that no device provides:

- The colour and rate of bleeding in the field (dark blood suggests hypoxaemia or venous congestion; a field that suddenly stops bleeding may mean profound hypotension)
- Retraction or packing that compresses the inferior vena cava or heart and drops the blood pressure
- Traction on the mesentery, peritoneum, eye or carotid sinus, which can cause sudden bradycardia
- Insufflation of the abdomen at laparoscopy, which raises airway pressure and end-tidal carbon dioxide
- Application or release of a tourniquet or aortic clamp
- Injection of adrenaline, local anaesthetic or dyes into the field

A student or house officer who notices something unusual should say so plainly and immediately ("the blood looks very dark", "the oximeter has been alarming for a minute"). Theatre culture should welcome this. Closed-loop communication (stating the concern, receiving an acknowledgement, and confirming the action) prevents the common failure in which everybody hears an alarm and everybody assumes somebody else is dealing with it.`,
        },
        {
          title: `Alarms and their pitfalls`,
          content: `Alarms are only useful if they are switched on, set to sensible limits and audible. **Alarm fatigue** occurs when so many false or trivial alarms sound that staff silence or ignore them. Good practice is to:

- Check that alarms are enabled at the start of every case and never switch them off permanently
- Set limits for the individual patient (for example, a lower SpO2 limit of about 90–92% in most adults; tighter blood pressure limits in a patient with ischaemic heart disease)
- Treat every alarm as real until proved otherwise, by looking at the patient first and the probe second
- Use the variable pulse-tone of the oximeter, whose pitch falls as saturation falls, so the whole team can hear desaturation without looking at a screen`,
        },
      ],
    },
    {
      title: `Clinical Monitoring: The Senses Come First`,
      content: `Before monitors existed, anaesthetists kept a finger on the pulse, watched the chest and the reservoir bag, listened with a stethoscope and looked at the patient's colour. These skills remain essential: they work during power failures, they detect problems that machines miss, and they allow the clinician to recognise when a monitor is giving a false reading. The rule is simple: when the monitor and the patient disagree, believe the patient until the monitor has been checked.`,
      subsections: [
        {
          title: `Look, listen and feel`,
          content: `**Look:** chest movement (symmetrical, adequate), the movement of the reservoir bag in spontaneous breathing, the colour of the lips, tongue, nail beds and blood in the field, sweating, lacrimation, pupil size, the surgical field, the drains, the urine bag and the suction bottles.

**Listen:** breath sounds on both sides after intubation and after any change of position, the precordial or oesophageal stethoscope, the pitch of the oximeter tone, the rhythm of the ventilator, and the surgeon's comments.

**Feel:** the radial, carotid or femoral pulse (rate, rhythm, volume), the temperature and capillary refill of the skin, the compliance of the reservoir bag when hand-ventilating (a stiff bag suggests bronchospasm, tube obstruction or pneumothorax), and muscle tone.

Capillary refill time is measured by pressing the skin of a fingertip or the sternum for 5 seconds and timing the return of colour; more than 2–3 seconds suggests poor perfusion, although cold theatre temperatures prolong it.`,
        },
        {
          title: `Signs of light anaesthesia and pain`,
          content: `Under general anaesthesia the patient cannot speak, but the sympathetic nervous system still reacts to surgical stimulation if anaesthesia or analgesia is inadequate. Signs include:

- Rising heart rate and blood pressure, often at a moment of strong stimulation (incision, traction, sternotomy)
- Sweating, lacrimation and pupil dilatation
- Movement, coughing or "bucking" on the tube, or breathing against the ventilator (unless the patient is paralysed)
- In the spontaneously breathing patient, an increase in respiratory rate and depth

These signs are not specific: tachycardia can be due to hypovolaemia, hypercapnia, sepsis, thyroid crisis or malignant hyperthermia, and a fully paralysed patient can be awake without moving. They must be interpreted together with the drugs given and the other monitored values.`,
        },
        {
          title: `The anaesthetic record`,
          content: `The anaesthetic chart is a monitoring tool in its own right. Recording pulse, blood pressure, SpO2 and end-tidal carbon dioxide at least every 5 minutes, together with drugs, fluids, blood loss and events, turns individual numbers into trends. A blood pressure that has fallen from 140/90 to 100/60 mmHg over 40 minutes may still be "normal", but the trend demands an explanation. Many modern monitors store trends electronically; where they do not, the handwritten chart remains the legal and clinical record and must be accurate and contemporaneous.`,
        },
      ],
    },
    {
      title: `Oxygenation and Pulse Oximetry`,
      content: `Oxygenation monitoring has two parts: confirming that the gas delivered to the patient contains enough oxygen, and confirming that the arterial blood is adequately saturated. Neither, on its own, proves that the tissues are receiving enough oxygen; that also depends on haemoglobin concentration and cardiac output.`,
      subsections: [
        {
          title: `Physiology of oxygen delivery`,
          content: `Oxygen delivery (DO2) is the product of cardiac output and arterial oxygen content. Arterial oxygen content is almost entirely oxygen bound to haemoglobin: each gram of fully saturated haemoglobin carries about 1.34 mL of oxygen, while dissolved oxygen contributes only about 0.003 mL per 100 mL of blood per mmHg of PaO2.

| Determinant | How it fails in theatre | What monitors it |
|---|---|---|
| Inspired oxygen | Hypoxic gas mixture, empty cylinder, pipeline failure | Oxygen analyser |
| Ventilation | Disconnection, oesophageal tube, hypoventilation | Capnography, airway pressure, clinical |
| Gas exchange | Atelectasis, aspiration, pulmonary oedema, bronchospasm | Pulse oximetry, arterial blood gas |
| Haemoglobin | Haemorrhage, haemodilution, pre-existing anaemia | Point-of-care haemoglobin, laboratory |
| Cardiac output | Hypovolaemia, myocardial depression, arrhythmia, embolism | Blood pressure, ECG, capnography, lactate |

The **oxyhaemoglobin dissociation curve** is sigmoid. On its flat upper part, large falls in PaO2 cause only small falls in saturation; once saturation falls below about 90% (PaO2 about 60 mmHg or 8 kPa), the curve is steep and saturation drops rapidly. A saturation of 90% is therefore not a comfortable margin: it is the edge of a cliff. Venous blood is about 75% saturated at a PO2 of about 40 mmHg (5.3 kPa). Acidosis, hypercapnia, raised temperature and raised 2,3-DPG shift the curve to the right (oxygen is released more easily to tissues); alkalosis, hypothermia and fetal haemoglobin shift it to the left.`,
        },
        {
          title: `How the pulse oximeter works`,
          content: `A pulse oximeter probe shines two wavelengths of light, red (about 660 nm) and infrared (about 940 nm), through a pulsatile tissue bed such as a finger, toe or earlobe, onto a photodetector. Deoxygenated haemoglobin absorbs more red light; oxygenated haemoglobin absorbs more infrared light. The device isolates the pulsatile (arterial) component of absorption from the constant background of tissue, venous blood and skin, and calculates the ratio of red to infrared absorption. This ratio is converted to a saturation (SpO2) using a calibration curve obtained from healthy volunteers.

Two consequences follow. First, the oximeter needs a pulse: if peripheral perfusion is poor, the signal fails or becomes unreliable. Second, the calibration was derived from volunteers breathing gas mixtures down to saturations of only about 70–80%, so readings below that range are extrapolated and less accurate.

The **plethysmograph** waveform displayed with the number is an essential check. A clean, regular waveform that matches the ECG rate means the reading is probably trustworthy; a flat, noisy or irregular waveform means the number should not be believed until the probe and perfusion have been checked. Variation of the waveform height with ventilation can also suggest hypovolaemia.`,
        },
        {
          title: `Limitations and sources of error`,
          content: `| Factor | Effect on SpO2 | Explanation and action |
|---|---|---|
| Motion, shivering | Erratic or falsely low | Signal artefact; check waveform, resite probe |
| Poor perfusion (hypothermia, shock, vasopressors) | No reading or unreliable | Weak pulse; warm the limb, try ear or forehead probe, treat the cause |
| Carbon monoxide (smoke inhalation, burns) | Falsely normal or high | COHb absorbs like oxyhaemoglobin; measure co-oximetry |
| Methaemoglobinaemia (dapsone, nitrates, local anaesthetics such as prilocaine or benzocaine) | Tends towards about 85% | MetHb absorbs both wavelengths; co-oximetry, methylene blue |
| Methylene blue, isosulfan or patent blue dye | Transient falsely low | Dye in blood absorbs red light; common at sentinel node biopsy |
| Dark nail varnish, henna | Falsely low or no reading | Remove, or place the probe sideways across the finger |
| Darker skin pigmentation | Tends to over-read | Occult hypoxaemia; act on borderline values, check ABG |
| Severe anaemia | Accurate saturation but low oxygen content | Normal SpO2 does not mean adequate delivery |
| Venous pulsation (tricuspid regurgitation, tight probe) | Falsely low | Venous blood sensed as pulsatile |
| Bright ambient or theatre lights | Erratic | Shield the probe |
| Electrocautery | Interference | Usually transient |

The effect of skin pigmentation deserves emphasis in Nigeria. Studies, including a widely cited 2020 analysis by Sjoding and colleagues, showed that oximeters more often over-estimate saturation in patients with darker skin, so that a reading in the low 90s may hide a true arterial saturation in the 80s. In practice this means treating borderline readings seriously, keeping a margin above the alarm limit, and checking an arterial blood gas when the clinical picture and the number disagree.`,
        },
        {
          title: `What SpO2 does not tell you`,
          content: `- **It is a late indicator of ventilatory failure.** A patient preoxygenated with 100% oxygen has a large reservoir of oxygen in the lungs and may remain fully saturated for several minutes after becoming apnoeic or after a disconnection. Capnography detects apnoea immediately.
- **It is delayed.** Most finger probes report a fall in saturation 30 seconds to over a minute after it happens centrally, longer when the patient is cold or vasoconstricted; ear and forehead probes respond faster.
- **It does not measure carbon dioxide.** A patient receiving supplemental oxygen can retain carbon dioxide to the point of narcosis while maintaining a normal SpO2.
- **It does not measure oxygen content or delivery.** A patient with a haemoglobin of 5 g/dL and an SpO2 of 99% may still have dangerously low tissue oxygen delivery.`,
        },
        {
          title: `Inspired oxygen and the arterial blood gas`,
          content: `An **oxygen analyser** in the inspiratory limb of the breathing system measures the fraction of inspired oxygen (FiO2) and alarms if it falls below a set limit, usually around 21–30%. It protects against hypoxic gas mixtures, pipeline cross-connections and empty cylinders. Most anaesthetic machines also have an oxygen failure alarm and a minimum oxygen ratio system that prevents nitrous oxide being delivered without oxygen.

The **arterial blood gas** (ABG) measures PaO2 directly and also gives PaCO2, pH, base excess, lactate, haemoglobin, electrolytes and glucose. It is indicated whenever oximetry is unreliable, in long or major operations, in sick patients and in suspected acid–base disturbance. The ratio of PaO2 to FiO2 (P/F ratio) is a useful index of gas exchange: a healthy lung gives a ratio above about 400 mmHg (53 kPa), and values below 300 mmHg (40 kPa) indicate significant impairment.`,
        },
      ],
    },
    {
      title: `Ventilation and Capnography`,
      content: `Ventilation is the movement of gas in and out of the lungs to remove carbon dioxide. Under general anaesthesia it is either spontaneous (depressed by anaesthetic drugs and opioids) or controlled by a ventilator or hand bag. Capnography is the single most valuable ventilation monitor, but it also gives information about the circulation and metabolism, and it is the most reliable way to confirm that a tracheal tube is in the trachea.`,
      subsections: [
        {
          title: `Principle and the normal capnogram`,
          content: `A **capnometer** measures the partial pressure of carbon dioxide in respired gas, usually by infrared absorption, either in a side-stream sample drawn from the breathing circuit or in a main-stream sensor at the airway. A **capnograph** displays the waveform over time. The value at the end of expiration, the **end-tidal carbon dioxide** (ETCO2), approximates alveolar PCO2.

The normal capnogram has four phases:

1. Phase I, the inspiratory baseline and the start of expiration, when dead-space gas free of carbon dioxide is exhaled; the reading should be zero.
2. Phase II, the steep expiratory upstroke as alveolar gas mixes with dead-space gas.
3. Phase III, the alveolar plateau, nearly flat with a slight upward slope; its end is the ETCO2.
4. Phase 0, the rapid inspiratory downstroke as fresh gas is inhaled (some texts call this phase IV, while others keep that name for a terminal upswing of the plateau seen in pregnancy and obesity).

Normal ETCO2 in a healthy ventilated adult is about 35–40 mmHg (4.7–5.3 kPa). It is usually 2–5 mmHg (0.3–0.7 kPa) lower than the arterial PaCO2 because of alveolar dead space. This gradient widens whenever dead space increases: low cardiac output, pulmonary embolism, hypovolaemia, chronic lung disease, the lateral position and older age. A low ETCO2 therefore does not always mean hyperventilation; check an arterial blood gas if the two might differ.`,
        },
        {
          title: `Recognising abnormal capnograms`,
          content: `| Pattern | Likely causes | Immediate response |
|---|---|---|
| No trace after intubation | Oesophageal intubation, disconnection, blocked tube, sampling failure | "No trace = wrong place" until proved otherwise, even during CPR; remove the tube or prove its position |
| Trace present then lost | Disconnection, extubation, ventilator failure, sampling line blocked | Check patient and circuit from end to end; hand-ventilate |
| Gradual rise in ETCO2 | Hypoventilation, absorbent exhausted, laparoscopic CO2 absorption, fever, sepsis | Increase ventilation, check soda lime, consider causes |
| Rapid unexplained rise with tachycardia | Malignant hyperthermia, thyroid storm, release of a tourniquet or clamp | Look for rigidity and acidosis; follow MH protocol if suspected |
| Gradual fall in ETCO2 | Hyperventilation, hypothermia, falling cardiac output | Reduce ventilation if appropriate; check blood pressure |
| Sudden fall in ETCO2 | Massive pulmonary or air embolism, sudden fall in cardiac output, near-disconnection | Check pulse and pressure; give 100% oxygen; treat cause |
| Sloping plateau (shark fin) | Bronchospasm, COPD, kinked or partly blocked tube | Check tube, auscultate, deepen anaesthesia, bronchodilator |
| Baseline does not return to zero | Rebreathing: exhausted absorbent, faulty valve, inadequate fresh gas flow | Increase fresh gas flow, change absorbent, check valves |
| Cleft in plateau (curare cleft) | Spontaneous breath against ventilator as relaxant wears off | Assess depth and neuromuscular block |
| Ripples on downslope | Cardiogenic oscillations at low respiratory rates | Normal finding, no action |
| Very small persistent trace in arrest | Low-flow state during CPR | Use to judge compression quality |

An important trap: after an oesophageal intubation, a few small capnogram waves may appear if gas containing carbon dioxide was forced into the stomach during bag-mask ventilation (or after carbonated drinks), but they fade within a few breaths. A sustained, normal-shaped capnogram over at least several breaths is required to confirm tracheal placement. The rule still applies in cardiac arrest: effective chest compressions almost always generate a small but definite capnogram, so a completely flat trace during CPR must be treated as oesophageal intubation until the tube has been proved to be in the trachea.`,
        },
        {
          title: `Capnography beyond intubation`,
          content: `The Association of Anaesthetists and the Difficult Airway Society advise continuous capnography for every patient with a tracheal tube or supraglottic airway, wherever they are (theatre, recovery, intensive care, the emergency department and during transfer), and during deep sedation. UK national audits of airway complications found that failure to use or to correctly interpret capnography contributed to many deaths, especially outside theatre.

During cardiopulmonary resuscitation, ETCO2 reflects pulmonary blood flow generated by compressions: a rising value suggests better compressions, and a sudden large rise often heralds return of spontaneous circulation. During sedation with a nasal cannula sampling line, capnography detects airway obstruction and apnoea before oximetry does.`,
        },
        {
          title: `Ventilator and airway pressure monitoring`,
          content: `Modern anaesthetic machines measure tidal volume, respiratory rate, minute volume, peak and plateau airway pressures and positive end-expiratory pressure (PEEP). A **disconnection alarm** (low airway pressure or low expired volume) is mandatory whenever a ventilator is used.

- **Tidal volume:** lung-protective practice uses about 6–8 mL/kg of predicted (ideal) body weight, not actual weight, with PEEP of about 5 cmH2O.
- **Peak airway pressure:** the pressure needed to overcome airway resistance plus elastic recoil of lung and chest wall. A sudden rise suggests tube kinking, biting, secretions, bronchospasm, endobronchial intubation, pneumothorax or inadequate relaxation; a sudden fall suggests a leak or disconnection.
- **Plateau pressure:** measured during an inspiratory pause; reflects alveolar pressure. Keeping it below about 30 cmH2O reduces ventilator-induced lung injury.
- **Compliance:** tidal volume divided by the difference between plateau pressure and PEEP. A falling compliance suggests atelectasis, pulmonary oedema, pneumothorax, abdominal insufflation or steep head-down tilt.

If peak pressure rises while plateau pressure stays the same, the problem is resistance (tube or bronchi). If both rise together, compliance has fallen (lung, pleura or chest wall).`,
        },
      ],
    },
    {
      title: `Cardiovascular Monitoring`,
      content: `The aim of circulatory monitoring is to ensure that the organs, above all the brain, heart and kidneys, are perfused adequately. No single number measures perfusion directly. Instead, heart rate and rhythm, blood pressure, indices of preload and cardiac output, and evidence of organ function (urine output, lactate, consciousness after surgery) are combined.`,
      subsections: [
        {
          title: `The electrocardiogram`,
          content: `The ECG monitors heart rate, rhythm, conduction and myocardial ischaemia. It does not show that the heart is pumping: pulseless electrical activity can display a near-normal ECG.

**Lead selection.** A three-lead system (right arm, left arm, left leg) displays leads I, II or III. **Lead II** shows the P wave best and is used for rhythm monitoring. A five-lead system allows a precordial lead; **V5** (fifth intercostal space, anterior axillary line) is the single most sensitive lead for left ventricular ischaemia, and the combination of II and V5 detects most intraoperative ischaemic episodes. Where only three leads are available, the CM5 configuration (right arm electrode on the manubrium, left arm electrode at V5, monitor set to lead I) approximates V5.

**Ischaemia.** New horizontal or downsloping ST depression of at least 1 mm, or ST elevation, compared with the baseline recorded before induction, suggests ischaemia. The response is to correct its causes: tachycardia, hypotension, hypertension, anaemia and hypoxaemia.

**Artefacts.** Diathermy, shivering, poor electrode contact and patient movement cause interference. Place electrodes on dry skin over bone, away from the surgical field.`,
        },
        {
          title: `Common intraoperative arrhythmias`,
          content: `| Rhythm | Typical intraoperative causes | First response |
|---|---|---|
| Sinus bradycardia | Vagal reflexes (peritoneal traction, eye surgery, carotid sinus, laryngoscopy), opioids, neostigmine, high spinal block, hypoxaemia in children | Stop the stimulus, check oxygenation; atropine 0.5 mg IV (adult) or glycopyrrolate if persistent |
| Sinus tachycardia | Light anaesthesia, pain, hypovolaemia, hypercapnia, sepsis, anaemia, drugs | Find and treat the cause before rate-controlling |
| Ventricular ectopics | Hypercapnia, hypoxaemia, hypokalaemia, light anaesthesia, adrenaline, central line in ventricle | Correct cause; usually benign |
| New atrial fibrillation | Thoracic surgery, sepsis, electrolyte disturbance, hypovolaemia | Correct electrolytes and volume; rate control; synchronised cardioversion if unstable |
| Ventricular tachycardia or fibrillation | Ischaemia, hyperkalaemia, local anaesthetic toxicity, MH | Advanced life support; defibrillate VF or pulseless VT |
| Asystole or PEA | Hypoxia, haemorrhage, tension pneumothorax, embolism, severe vagal reflex | CPR, adrenaline, find reversible causes |

In children, bradycardia is most often a sign of hypoxaemia and must be treated by oxygenating first.`,
        },
        {
          title: `Non-invasive blood pressure`,
          content: `Most theatres use automated **oscillometric** non-invasive blood pressure (NIBP). The cuff inflates above systolic pressure and deflates in steps; the arterial wall transmits oscillations to the cuff, which are greatest at the **mean arterial pressure (MAP)**. MAP is measured directly; systolic and diastolic pressures are calculated by algorithms and are less reliable. MAP is the main driving pressure for organ perfusion.

**Cuff size** matters. The bladder width should be about 40% of the arm circumference and its length should encircle about 80% of the arm. A cuff that is too small over-reads (falsely high pressure); a cuff that is too large under-reads. Obese patients and children need appropriately sized cuffs.

**Limitations:** intermittent measurement (usually every 3–5 minutes, more often at induction or in instability); inaccuracy in arrhythmias such as atrial fibrillation, in shivering and movement, and at extremes of pressure; nerve injury, petechiae and compartment problems with very frequent cycling; and failure to read in severe hypotension, precisely when the number matters most.

**Targets.** There is no universal "safe" blood pressure, but observational studies consistently associate intraoperative MAP below about 65 mmHg, or a fall of more than about 20–30% from the patient's baseline, with acute kidney injury, myocardial injury and stroke, and the risk rises with the depth and duration of hypotension. Hypertensive and elderly patients often need higher targets. Recording a true baseline on the ward is part of good monitoring.`,
        },
        {
          title: `Invasive arterial pressure`,
          content: `An arterial cannula connected through a fluid-filled, non-compliant line to a pressure transducer gives continuous, beat-to-beat pressure and allows repeated blood sampling.

**Indications:** major surgery with expected rapid blood loss or fluid shifts; haemodynamically unstable or shocked patients; severe cardiac, respiratory or cerebrovascular disease; need for deliberate hypotension or vasoactive infusions; frequent arterial blood gases; and situations where NIBP is unreliable (morbid obesity, burns of all limbs, arrhythmia).

**Sites:** the radial artery is used most, because it is superficial and the hand has a collateral supply from the ulnar artery. Alternatives are the brachial, femoral and dorsalis pedis arteries. The modified **Allen's test** (compressing both radial and ulnar arteries, letting the hand blanch, then releasing the ulnar artery and watching for return of colour within about 5–10 seconds) is still taught, but it predicts ischaemic complications poorly; careful technique and watching the hand afterwards matter more.

**Getting an accurate reading:**

- **Level** the transducer to the phlebostatic axis (fourth intercostal space, mid-axillary line, approximating the right atrium), or to the external auditory meatus when cerebral perfusion pressure is the concern in a sitting patient.
- **Zero** the transducer to atmospheric pressure before use and after any change of position.
- Check **damping** with a fast-flush test: one or two oscillations before the trace settles indicates optimal damping. An over-damped trace (air bubbles, clot, kinks, soft tubing) under-reads systolic pressure; an under-damped trace (long or stiff tubing, resonance) over-reads systolic pressure. MAP is affected least by damping.

**The waveform** shows the systolic upstroke (contractility), the dicrotic notch (aortic valve closure), and the diastolic runoff. Variation of the systolic or pulse pressure with mechanical ventilation (pulse pressure variation, PPV) can predict fluid responsiveness (see below).

**Complications:** thrombosis and distal ischaemia, haematoma, infection, inadvertent intra-arterial injection of drugs (label the line clearly and never inject into it), disconnection with rapid blood loss, and pseudoaneurysm.`,
        },
        {
          title: `Central venous pressure and cardiac output`,
          content: `A **central venous catheter**, usually inserted into the internal jugular or subclavian vein under ultrasound guidance, measures **central venous pressure (CVP)**, normally about 2–8 mmHg (3–10 cmH2O) in a spontaneously breathing patient, and allows infusion of vasopressors, irritant drugs and parenteral nutrition. CVP reflects right atrial pressure, which depends on blood volume, venous tone, right heart function, intrathoracic pressure and tricuspid valve function. A single CVP value is a poor predictor of whether a patient will respond to fluid; trends and the response to a fluid challenge are more informative. Complications include pneumothorax, arterial puncture, air embolism, arrhythmia, infection and thrombosis.

**Fluid responsiveness** means that a fluid bolus will increase stroke volume. Dynamic indices are better predictors than static pressures:

- **Pulse pressure variation (PPV)** or stroke volume variation (SVV) greater than about 12–13% in a fully ventilated patient in sinus rhythm with tidal volumes of at least 8 mL/kg, closed chest, suggests fluid responsiveness. These indices are invalid in spontaneous breathing, arrhythmia, small tidal volumes and open chest.
- A **fluid challenge** (for example 250 mL of crystalloid over 5–10 minutes) with observation of stroke volume, blood pressure and heart rate.

**Cardiac output monitors** include pulse contour analysis from the arterial line, oesophageal Doppler, thermodilution with a pulmonary artery catheter (now used mainly in cardiac surgery and complex shock) and **transoesophageal echocardiography (TOE)**, which directly shows filling, contractility, valves, and air or thrombus. These devices support goal-directed fluid therapy in major surgery but are rarely available in Nigerian hospitals outside specialist cardiac units.`,
        },
      ],
    },
    {
      title: `Blood Loss, Urine Output and Point-of-Care Tests`,
      content: `For the surgeon, the most important cardiovascular "monitor" is often the operative field itself. Blood loss must be measured, not guessed, and its effects on the circulation and on haemoglobin must be followed. The general principles of fluid and transfusion therapy are covered in other library articles; this section deals with the monitoring that guides them.`,
      subsections: [
        {
          title: `Measuring blood loss`,
          content: `Visual estimation of blood loss is notoriously inaccurate and usually underestimates large losses. Better methods:

- **Weighing swabs and packs:** weigh soaked swabs and subtract their dry weight; 1 g of weight is approximately 1 mL of blood. A soaked large abdominal pack can hold well over 100 mL.
- **Suction bottles:** read the volume, then subtract the irrigation fluid used (keep a running record of irrigation).
- **Drapes, floor and the patient:** blood on the drapes, gowns and floor adds to the total, especially in trauma, burns excision and caesarean section.
- **Serial haemoglobin or haematocrit:** a point-of-care haemoglobin meter gives rapid trends, but early after acute haemorrhage the haemoglobin may be near normal until dilution occurs.

The **estimated blood volume** (EBV) is about 70 mL/kg in adult men, 65 mL/kg in adult women, 75–80 mL/kg in children and 85–90 mL/kg in neonates. The **maximum allowable blood loss** before transfusion can be estimated as EBV multiplied by (starting haematocrit minus lowest acceptable haematocrit), divided by the starting haematocrit. Calculating this before a major operation tells the team when to start worrying.

The surgeon should announce significant blood loss to the anaesthetist rather than assuming it has been seen, and the anaesthetist should tell the surgeon when the circulation is struggling, so that the surgeon can pack and pause.`,
        },
        {
          title: `Urine output`,
          content: `Hourly urine output via a urinary catheter is a simple, cheap measure of renal perfusion and an indirect index of overall perfusion. Typical minimum targets are about 0.5 mL/kg/h in adults and about 1 mL/kg/h in children. Indications for catheterisation and hourly measurement include long operations, major blood loss or fluid shifts, shock, sepsis, cardiac or renal disease, and pelvic surgery.

Interpret urine output with caution during surgery: the stress response (antidiuretic hormone and aldosterone release) reduces urine output even when the circulation is adequate, so a single hour of oliguria does not automatically demand fluid. Persistent oliguria, especially with hypotension, tachycardia or rising lactate, does. Haematuria may indicate bladder injury, haemolytic transfusion reaction or rhabdomyolysis.`,
        },
        {
          title: `Point-of-care laboratory monitoring`,
          content: `| Test | When to check | Interpretation |
|---|---|---|
| Arterial blood gas | Major or long surgery, shock, lung disease, suspected MH | pH, PaCO2 and base excess define acid–base state; PaO2 gas exchange |
| Lactate | Shock, major bleeding, sepsis | Above about 2 mmol/L suggests tissue hypoperfusion; a falling trend means resuscitation is working |
| Haemoglobin | Blood loss, before and after transfusion | Guides transfusion together with the clinical picture |
| Blood glucose | Diabetics, children, prolonged fasting, insulin infusion | Hypoglycaemia is masked by anaesthesia; aim to avoid both hypo- and severe hyperglycaemia |
| Potassium | Massive transfusion, renal failure, crush injury, succinylcholine in burns | Hyperkalaemia causes arrhythmia and arrest |
| Ionised calcium | Massive transfusion (citrate binds calcium) | Low calcium causes hypotension and coagulopathy |
| Coagulation (clotting screen, viscoelastic tests where available) | Massive haemorrhage, liver disease | Guides plasma, platelet and cryoprecipitate use |

Glucose monitoring is particularly important because the classic warning signs of hypoglycaemia (confusion, sweating, tremor) are hidden or confused by anaesthesia.`,
        },
        {
          title: `Tourniquets, positioning and pressure areas`,
          content: `Some of the most avoidable harms of surgery are caused not by drugs or bleeding but by equipment and posture, and they are the surgical team's responsibility to monitor.

**Pneumatic tourniquets** are used widely in limb, hand and plastic surgery. Safe practice includes:

- Choosing the widest cuff that fits, padding beneath it and protecting it from skin preparation fluid, which can pool and cause chemical burns
- Setting the pressure in relation to the patient's systolic pressure; commonly quoted settings are about 50–100 mmHg above systolic for the arm and about 100–150 mmHg above systolic for the thigh, or a limb occlusion pressure measured by the device, rather than a single fixed number for everyone
- Announcing and recording the time of inflation, and reminding the surgeon at intervals; about 2 hours is widely taught as the usual upper limit for continuous inflation, after which the cuff should be released for a period before reinflation
- Anticipating the effects of release: a fall in blood pressure, a transient rise in ETCO2 and potassium, and a fall in core temperature as cold, acidotic blood returns to the circulation

**Positioning injuries** include peripheral nerve injury (the ulnar nerve at the elbow, the brachial plexus with excessive arm abduction, the common peroneal nerve in lithotomy), pressure sores over the sacrum, heels and occiput, corneal abrasion, and, in the prone position, pressure on the eyes, which can cause blindness. Long operations, low blood pressure, hypothermia, obesity, diabetes and malnutrition increase the risk. Pressure points should be padded and checked after positioning, after every change of position and at intervals during long cases, and the checks should be recorded. Compartment syndrome in a leg held in lithotomy for many hours is a rare but serious complication that should be looked for in recovery.`,
        },
      ],
    },
    {
      title: `Temperature Monitoring and Thermal Management`,
      content: `Body temperature is one of the most neglected variables in surgery, even though inadvertent hypothermia is common and harmful and its prevention is cheap. Temperature monitoring also detects rarer but lethal hyperthermic states such as malignant hyperthermia.`,
      subsections: [
        {
          title: `Why patients get cold`,
          content: `Normally the hypothalamus keeps core temperature within a narrow range of about 36.5–37.5 °C, using vasoconstriction and shivering against cold. General anaesthesia widens this thermoregulatory threshold range: vasoconstriction is not triggered until core temperature has fallen to about 34–35 °C, so the patient cools passively without any defence. Neuraxial (spinal and epidural) anaesthesia also blocks vasoconstriction and shivering below the level of the block.

Core temperature falls in three phases:

1. **Redistribution** in the first hour: anaesthesia-induced vasodilatation lets heat flow from the warm core to the cooler peripheries, so core temperature falls by about 1–1.5 °C even though total body heat barely changes. This is why pre-warming (warming the peripheries before induction) is effective.
2. **Linear decline** over the next few hours, as heat loss to the environment exceeds metabolic heat production (which falls by about a fifth to a third under anaesthesia).
3. **Plateau**, when vasoconstriction eventually returns or heat loss equals production.

Heat is lost by **radiation** (the largest component, to cold walls and surfaces), **convection** (air currents, especially with laminar flow ventilation), **evaporation** (skin preparation solutions, open body cavities and the respiratory tract) and **conduction** (cold mattresses, cold fluids). Long operations, open abdomen or chest, extensive burns surgery, large volumes of cold fluid or blood, the elderly, neonates and thin patients are at highest risk. Theatres in Nigeria are often air-conditioned to cold temperatures for the comfort of gowned staff, which increases risk.`,
        },
        {
          title: `Consequences of hypothermia`,
          content: `Inadvertent perioperative hypothermia is usually defined as a core temperature below 36.0 °C. Even mild hypothermia (about 1–2 °C below normal) has been linked in trials and meta-analyses to harm:

| System | Effect of hypothermia |
|---|---|
| Coagulation | Reduced platelet function and clotting enzyme activity; increased blood loss and transfusion |
| Wound | Vasoconstriction reduces tissue oxygen and impairs immune function; more surgical site infection |
| Heart | Sympathetic activation, myocardial ischaemia and arrhythmias in at-risk patients |
| Drugs | Slower metabolism; prolonged action of muscle relaxants and anaesthetics |
| Recovery | Shivering raises oxygen consumption, discomfort, delayed discharge from recovery |
| Monitoring | Vasoconstriction makes pulse oximetry and NIBP unreliable |

The UK National Institute for Health and Care Excellence (NICE CG65) recommends measuring temperature before induction, every 30 minutes during surgery and in recovery; not starting anaesthesia unless temperature is at least 36.0 °C (unless the surgery is urgent); warming intravenous fluids and blood products when 500 mL or more is given; and forced-air warming from induction for patients having anaesthesia longer than 30 minutes, and for higher-risk patients even when the anaesthetic is shorter.`,
        },
        {
          title: `Where to measure temperature`,
          content: `| Site | Accuracy for core | Comments |
|---|---|---|
| Pulmonary artery (catheter) | Reference standard | Only with a pulmonary artery catheter |
| Distal oesophagus | Excellent | Probe in lower third; intubated patients; standard under GA |
| Nasopharynx | Good | Easy; risk of epistaxis; affected by leak around tube |
| Bladder (catheter probe) | Good | Lags during rapid change and with low urine flow |
| Tympanic membrane (contact probe) | Good | Infrared ear thermometers are less reliable |
| Rectum | Fair | Slow response; affected by faeces and pelvic surgery |
| Axilla | Fair to poor | Several tenths of a degree below core; arm must be adducted |
| Skin or forehead strip | Poor | Reflects skin, not core; trend only |

Under general anaesthesia an oesophageal or nasopharyngeal probe is ideal. In awake patients under regional anaesthesia, tympanic or carefully measured axillary temperatures are practical.`,
        },
        {
          title: `Keeping the patient warm`,
          content: `- **Pre-warm** high-risk patients with forced-air warming for about 10–30 minutes before induction where possible.
- Keep the theatre at a reasonable temperature until the patient is draped, and keep the patient covered except where access is needed.
- Use **forced-air warming**, the most effective widely available method, over the upper or lower body.
- **Warm all intravenous fluids and blood** when large volumes are given, and warm irrigation fluids for body cavities.
- Use warming mattresses, warm blankets and heat-and-moisture exchangers in the breathing circuit.
- Continue warming in recovery until the temperature is at least 36 °C.

Where forced-air warmers are unavailable, simple measures still help: blankets, wrapping the head and limbs (a large proportion of heat is lost from the head in infants), warmed fluids in a clean warming cabinet or water bath, reducing exposure time and switching off the air conditioner before the patient arrives.`,
        },
        {
          title: `Hyperthermia and malignant hyperthermia`,
          content: `Rising temperature during surgery is most often caused by over-warming, sepsis, blood transfusion reaction or thyroid storm. **Malignant hyperthermia (MH)** is a rare, inherited disorder of skeletal muscle calcium regulation (most often involving the ryanodine receptor gene RYR1) in which volatile anaesthetic agents and succinylcholine trigger uncontrolled muscle metabolism. It is lethal if not treated quickly.

**Early signs** are an unexplained rise in ETCO2 despite increased ventilation, tachycardia, masseter spasm after succinylcholine, generalised rigidity, rapid exhaustion of the soda lime and arrhythmia. Hyperthermia is often a **late** sign. Later features are metabolic and respiratory acidosis, hyperkalaemia, rhabdomyolysis with dark urine, disseminated intravascular coagulation and cardiac arrest.

**Management** (following the Association of Anaesthetists MH guideline):

1. Call for help and declare the emergency; stop all volatile agents and succinylcholine.
2. Hyperventilate with 100% oxygen at high fresh gas flow; maintain anaesthesia with intravenous drugs.
3. Give **dantrolene 2.5 mg/kg IV** immediately, repeating 1 mg/kg doses every 5 minutes as needed until signs settle; total doses above 10 mg/kg are occasionally required. Each 20 mg vial of the standard preparation is reconstituted with 60 mL of sterile water, so an adult needs many vials and several helpers.
4. Treat hyperkalaemia, acidosis and arrhythmias (avoid calcium channel blockers with dantrolene); cool the patient actively (cold fluids, ice packs, surface cooling) while core temperature is high, stopping at about 38.5 °C. Remove the vaporisers and, if available, fit activated charcoal filters to the breathing circuit.
5. Insert an arterial line and urinary catheter; monitor core temperature, ABG, potassium, creatine kinase and urine; transfer to intensive care.

Every theatre that uses volatile agents or succinylcholine should know where its dantrolene is kept. Where dantrolene is not stocked, this must be recognised as a safety gap, and patients with a personal or family history of MH must be anaesthetised with a trigger-free technique.`,
        },
      ],
    },
    {
      title: `Neuromuscular Monitoring`,
      content: `Neuromuscular blocking drugs (muscle relaxants) are used to facilitate tracheal intubation, to provide surgical relaxation in abdominal and other operations, and to stop the patient moving during delicate surgery. They also remove the patient's ability to breathe, cough, swallow and signal awareness. Neuromuscular monitoring measures the degree of block so that the drugs can be given in the right amount and, above all, so that the patient is not woken and extubated while still partly paralysed.`,
      subsections: [
        {
          title: `Physiology of the neuromuscular junction`,
          content: `A nerve impulse releases acetylcholine at the motor end plate, which binds nicotinic receptors and depolarises the muscle. There is a large safety margin: a twitch can still appear when most receptors are blocked. **Non-depolarising** relaxants (rocuronium, vecuronium and pancuronium, which are aminosteroids; atracurium and cisatracurium, which are benzylisoquinoliniums) compete with acetylcholine for the receptor. **Succinylcholine** (suxamethonium) is a depolarising agent that causes initial fasciculation followed by a block that does not fade.

Different muscles have different sensitivity. The diaphragm and laryngeal muscles recover earlier than the adductor pollicis of the thumb, while the muscles of the upper airway and pharynx, which keep the airway open and protect against aspiration, are among the most sensitive and recover late. This is why a patient who is breathing adequately can still obstruct and aspirate.`,
        },
        {
          title: `Stimulation patterns`,
          content: `A peripheral nerve stimulator delivers supramaximal electrical stimuli through two electrodes over a nerve, most commonly the **ulnar nerve at the wrist**, while the response of the **adductor pollicis** (thumb adduction) is observed or measured. Alternatives are the facial nerve (orbicularis oculi or corrugator supercilii, which reflect the diaphragm and larynx better and so over-estimate recovery of the airway muscles) and the posterior tibial nerve (flexor hallucis brevis) when the arms are inaccessible.

- **Train-of-four (TOF):** four stimuli at 2 Hz. The **TOF count** is the number of twitches seen; the **TOF ratio** is the height of the fourth twitch divided by the first. With non-depolarising block the twitches fade progressively; with succinylcholine all four are equally reduced (no fade).
- **Post-tetanic count (PTC):** a 5-second 50 Hz tetanic stimulus followed by single twitches at 1 Hz; the number of twitches seen indicates how deep a block is when the TOF count is zero.
- **Double-burst stimulation (DBS):** two short bursts of tetanic stimulation; fade is easier to feel than with TOF, but still misses moderate residual block.
- **Tetanus:** sustained 50 Hz stimulation; fade indicates non-depolarising block. It is painful in the awake patient.

| Response | Approximate depth of block | Clinical meaning |
|---|---|---|
| PTC 0 | Intense | Cannot be reversed with neostigmine |
| TOF count 0, PTC 1 or more | Deep | Profound surgical relaxation |
| TOF count 1–3 | Moderate | Adequate for most abdominal surgery |
| TOF count 4, ratio below 0.4 | Shallow | Fade can be felt; neostigmine effective |
| TOF ratio 0.4–0.9 | Minimal | Fade cannot be detected by eye or touch; still unsafe for extubation |
| TOF ratio 0.9 or more | Adequate recovery | Acceptable for extubation |`,
        },
        {
          title: `Qualitative versus quantitative monitoring`,
          content: `**Qualitative** monitoring means looking at or feeling the thumb. Experienced clinicians cannot reliably detect fade once the TOF ratio is above about 0.4, so a patient with a TOF ratio of 0.5 has four apparently equal twitches but significant residual paralysis.

**Quantitative** monitors measure the response objectively: acceleromyography (thumb acceleration), electromyography (compound muscle action potential) and kinemyography. They display the TOF ratio as a number. The 2021 Association of Anaesthetists standards and the 2023 American Society of Anesthesiologists practice guideline on neuromuscular blockade both recommend quantitative monitoring whenever neuromuscular blocking drugs are used, and confirmation of a TOF ratio of at least 0.9 before extubation. Clinical tests such as head lift for 5 seconds, hand grip and tidal volume are insensitive and should not be relied on.`,
        },
        {
          title: `Residual block and reversal`,
          content: `**Residual neuromuscular block** (TOF ratio below 0.9 after surgery) is common when monitoring is qualitative or absent. It impairs pharyngeal function, causing upper airway obstruction, aspiration, hypoxaemia, reintubation and postoperative pulmonary complications, and it is frightening for an awake patient who cannot move or breathe properly.

**Neostigmine** inhibits acetylcholinesterase, increasing acetylcholine at the junction. It is given only once spontaneous recovery has begun (ideally TOF count of 4), typically at about 0.04–0.05 mg/kg IV (usual adult maximum 5 mg), with **glycopyrrolate** (about 0.2 mg per 1 mg neostigmine) or atropine to block its muscarinic effects (bradycardia, salivation, bronchospasm). It has a ceiling effect, takes up to 10 minutes to act fully, and cannot reverse deep block.

**Sugammadex** encapsulates rocuronium (and, less avidly, vecuronium) molecules, rapidly removing them from the junction. Typical doses are 2 mg/kg IV for moderate block (TOF count of 2 or more), 4 mg/kg for deep block (PTC 1–2) and 16 mg/kg for immediate reversal after a large intubating dose of rocuronium. It does not reverse atracurium, cisatracurium or succinylcholine. It is expensive and not universally stocked in Nigeria, which makes careful dosing and monitoring of relaxants more important, not less.

Even after reversal, the TOF ratio should be measured before extubation where possible; neither drug guarantees full recovery.`,
        },
      ],
    },
    {
      title: `Depth of Anaesthesia and Neuromonitoring`,
      content: `The brain is the target organ of general anaesthesia and the organ most at risk from hypoxia and hypotension, yet it is the hardest to monitor. This section covers the monitoring of anaesthetic depth, to prevent both awareness and excessive anaesthesia, and the specialised monitoring of nerves and spinal cord that surgeons increasingly request.`,
      subsections: [
        {
          title: `Accidental awareness under general anaesthesia`,
          content: `**Accidental awareness under general anaesthesia (AAGA)** means the patient becomes conscious during the operation and later recalls it. The UK Fifth National Audit Project (NAP5, 2014) found that spontaneously reported awareness was rare (about 1 in 19,000 general anaesthetics overall) but considerably more common with neuromuscular blockade, at caesarean section under general anaesthesia and in cardiothoracic surgery. Many episodes occurred around induction and emergence, or during transfer when the volatile agent was interrupted. The experience of being paralysed and awake caused lasting psychological harm in a substantial proportion, including post-traumatic stress.

Risk factors include the use of muscle relaxants, total intravenous anaesthesia without depth monitoring, obstetric and emergency surgery, difficult airway management, obesity, and drug errors (for example a syringe swap or an empty vaporiser). Monitoring the end-tidal concentration of volatile agent, expressed as a fraction of the **minimum alveolar concentration (MAC)**, is the basic safeguard: keeping above about 0.7 MAC of volatile agent is generally associated with a low risk of awareness. MAC is reduced in the elderly, pregnancy, hypothermia and with opioids, and increased in children and chronic alcohol users.`,
        },
        {
          title: `Processed EEG monitors`,
          content: `Processed electroencephalogram (EEG) monitors such as the **bispectral index (BIS)** analyse frontal EEG from a forehead sensor and display a number between 0 (isoelectric EEG) and 100 (fully awake). Values of about 40–60 are generally taken as appropriate for general anaesthesia. Other devices include entropy and the patient state index.

They are most useful during total intravenous anaesthesia (TIVA) with neuromuscular blockade, where there is no end-tidal agent concentration to monitor, which is why the Association of Anaesthetists recommends them in that setting. They also help avoid excessive depth in frail elderly patients. Limitations include artefact from muscle activity and diathermy, inaccuracy with ketamine (which may raise the value) and nitrous oxide, and individual variation; the number must be interpreted with the clinical picture. Processed EEG monitors are rarely available in Nigerian public hospitals, so clinical signs and end-tidal agent concentration remain the usual guides.`,
        },
        {
          title: `Intraoperative nerve and spinal cord monitoring`,
          content: `**Intraoperative neurophysiological monitoring (IONM)** detects threatened neural structures in real time so that the surgeon can change course before permanent injury.

| Modality | What it monitors | Typical surgery |
|---|---|---|
| Somatosensory evoked potentials (SSEP) | Dorsal columns and sensory cortex | Spinal surgery, scoliosis correction, some aortic surgery |
| Motor evoked potentials (MEP) | Corticospinal tracts | Spinal cord and brain tumour surgery |
| Free-running and triggered EMG | Individual nerves and nerve roots | Thyroid (recurrent laryngeal nerve), parotid (facial nerve), pedicle screw placement |
| EEG | Cortical function | Carotid endarterectomy, cerebral aneurysm surgery |
| Cerebral oximetry (near-infrared spectroscopy) | Regional cerebral oxygen saturation | Cardiac and carotid surgery |

For the general and plastic surgeon, the most relevant are nerve integrity monitors during thyroidectomy and parotidectomy. They help locate the nerve and confirm its function, but they do not replace careful anatomical identification. Nerve monitoring requires the anaesthetist to avoid neuromuscular blockade after intubation (or to use only a small, short-acting dose), and MEP and SSEP monitoring is degraded by volatile agents, so TIVA is often chosen. The surgeon must tell the anaesthetist in advance when nerve monitoring is planned.`,
        },
      ],
    },
    {
      title: `Monitoring During Regional Anaesthesia and Sedation`,
      content: `Many operations in Nigerian hospitals are done under spinal anaesthesia, peripheral nerve blocks, local infiltration or sedation, often in minor theatres or procedure rooms where the house officer may be both operator and the only clinician present. The same principle applies as under general anaesthesia: a patient who has received drugs that can depress breathing or the circulation must be monitored by someone whose attention is on the patient, not on the operation.`,
      subsections: [
        {
          title: `Spinal and epidural anaesthesia`,
          content: `Neuraxial anaesthesia blocks sympathetic nerves as well as sensory and motor nerves, causing vasodilatation and, if the block is high, bradycardia (cardioaccelerator fibres at T1–T4). Hypotension is common in the first 10–20 minutes, especially in hypovolaemic patients, the elderly and at caesarean section.

Minimum monitoring is pulse oximetry, blood pressure every 2–5 minutes during the onset of the block (every 1–2 minutes at caesarean section), ECG and continuous verbal contact with the patient. The **height of the block** is checked with cold (ethyl chloride or ice) or light touch and recorded by dermatome. Warning signs of a high or total spinal include difficulty breathing or speaking, weakness of the hands and arms, nausea, bradycardia and profound hypotension, progressing to loss of consciousness and apnoea; the response is airway support, ventilation, vasopressors, atropine and, if needed, intubation. Temperature should also be monitored, because neuraxial blocks impair thermoregulation and patients become hypothermic without feeling cold.`,
        },
        {
          title: `Local anaesthetic systemic toxicity`,
          content: `**Local anaesthetic systemic toxicity (LAST)** follows accidental intravascular injection or absorption of an excessive dose. It matters greatly to surgeons and house officers, who give large volumes of local anaesthetic for infiltration, tumescent techniques, wound repair and nerve blocks.

Commonly quoted maximum doses (guidelines vary, and the safe dose depends on site, speed of absorption and patient factors):

| Drug | Maximum dose plain | Maximum dose with adrenaline |
|---|---|---|
| Lidocaine | 3 mg/kg (often quoted up to 4.5 mg/kg) | 7 mg/kg |
| Bupivacaine | 2 mg/kg | 2 mg/kg (adrenaline does not substantially increase the safe dose) |
| Levobupivacaine | 2 mg/kg | about 2–2.5 mg/kg (little gain from adrenaline) |

Remember that 1% means 10 mg/mL, so 20 mL of 1% lidocaine contains 200 mg.

**Early warning signs** are circumoral numbness and tingling, metallic taste, tinnitus, light-headedness, slurred speech, agitation and muscle twitching; they may progress to seizures, loss of consciousness, arrhythmias and cardiovascular collapse. Bupivacaine cardiotoxicity can occur with little warning. Anyone injecting large doses must have the patient on pulse oximetry and ECG, maintain verbal contact, aspirate and inject incrementally, and have resuscitation equipment and **20% lipid emulsion** available.

**Management** (Association of Anaesthetists safety guideline): stop injecting, call for help, maintain the airway and give 100% oxygen, control seizures with a benzodiazepine, start CPR if there is cardiac arrest, and give 20% lipid emulsion as an initial bolus of 1.5 mL/kg IV over 1 minute followed by an infusion of 15 mL/kg/h, with up to two further boluses at 5-minute intervals and doubling of the infusion rate if instability persists (maximum cumulative dose 12 mL/kg). The American Society of Regional Anesthesia checklist uses a slightly different regimen (for adults over 70 kg, a 100 mL bolus over 2–3 minutes followed by about 200–250 mL over 15–20 minutes); follow the local protocol, but do not delay lipid while debating doses. Resuscitation may need to be prolonged, and propofol is not a substitute for lipid emulsion.`,
        },
        {
          title: `Procedural sedation`,
          content: `Sedation is a continuum from minimal (anxiolysis) through moderate ("conscious") sedation to deep sedation and general anaesthesia. Patients can slide unintentionally into a deeper state than intended, especially with combinations of opioids and benzodiazepines, in the elderly and in patients with sleep apnoea or obesity.

| Level | Response to stimulation | Airway | Breathing | Circulation |
|---|---|---|---|---|
| Minimal | Normal response to voice | Unaffected | Unaffected | Unaffected |
| Moderate | Purposeful response to voice or light touch | No intervention needed | Adequate | Usually maintained |
| Deep | Purposeful response only to repeated or painful stimulation | Intervention may be needed | May be inadequate | Usually maintained |
| General anaesthesia | Not rousable even to pain | Intervention often needed | Frequently inadequate | May be impaired |

For moderate sedation, monitor pulse oximetry, blood pressure and level of consciousness continuously, with a dedicated person (not the operator) watching the patient. The Association of Anaesthetists and the ASA now expect capnography during moderate as well as deep sedation; it is especially valuable when the patient's face is hidden under drapes. Have oxygen, suction, a bag-valve-mask, airway adjuncts and reversal agents (naloxone, flumazenil) to hand. Discharge only when the patient has returned to baseline and meets set criteria.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Normal values, physiological reserve and the behaviour of monitors all differ in children, older people, pregnant women and the obese. Monitoring must be adapted to the patient, not simply copied from the healthy adult.`,
      subsections: [
        {
          title: `Neonates, infants and children`,
          content: `Children have a higher metabolic rate and oxygen consumption, a smaller functional residual capacity and therefore desaturate much faster during apnoea than adults. Their cardiac output depends largely on heart rate, so **bradycardia is dangerous and is usually caused by hypoxaemia**. They have a large surface area relative to weight and lose heat rapidly, especially from the head. Small absolute blood losses represent large proportions of blood volume.

Approximate normal values (Advanced Paediatric Life Support ranges; they vary between sources):

| Age | Heart rate (per min) | Respiratory rate (per min) | Systolic BP (mmHg) |
|---|---|---|---|
| Under 1 year | 110–160 | 30–40 | 70–90 |
| 1–2 years | 100–150 | 25–35 | 80–95 |
| 2–5 years | 95–140 | 25–30 | 80–100 |
| 5–12 years | 80–120 | 20–25 | 90–110 |
| Over 12 years | 60–100 | 15–20 | 100–120 |

Practical points: use correctly sized cuffs and paediatric probes; a precordial stethoscope gives continuous heart and breath sounds; monitor temperature in every child under general anaesthesia; measure blood loss by weighing swabs and using small graduated suction bottles; and check glucose in neonates and in children fasted for long periods. In neonates, place the oximeter probe on the right hand (pre-ductal) when ductal shunting is possible, and avoid hyperoxia in preterm infants because of the risk of retinopathy.`,
        },
        {
          title: `Older patients`,
          content: `Older people have less physiological reserve, stiffer arteries, more labile blood pressure, more coronary and cerebrovascular disease and impaired thermoregulation. They are sensitive to hypotension, which is associated with myocardial injury, stroke, kidney injury and postoperative delirium, and many have chronic hypertension that shifts their autoregulatory range upward, so blood pressure should be kept near their own baseline. Anaesthetic requirements (MAC) fall with age, so standard doses can produce excessive depth and hypotension; processed EEG monitoring, where available, helps. Baseline cognition should be recorded before surgery so that postoperative delirium can be recognised. Beta blockers and pacemakers may blunt the heart rate response to hypovolaemia, so a normal heart rate does not exclude bleeding.`,
        },
        {
          title: `Pregnant women`,
          content: `Pregnancy changes nearly every monitored variable:

- Heart rate rises by about 10–20 beats per minute, cardiac output by about 30–50%, and systemic vascular resistance and blood pressure fall in the second trimester.
- From about 20 weeks, the gravid uterus compresses the aorta and inferior vena cava in the supine position (**aortocaval compression**), causing hypotension and reduced uteroplacental flow; left lateral tilt or manual uterine displacement is essential.
- Minute ventilation increases, so normal PaCO2 falls to about 30–32 mmHg (4.0–4.3 kPa); ventilation should be set to keep ETCO2 in this lower range.
- Functional residual capacity falls and oxygen consumption rises, so desaturation during apnoea is rapid; the airway is more difficult and aspiration risk is higher.
- MAC is reduced.

For non-obstetric surgery during pregnancy, the fetus is monitored according to gestation and local practice: at minimum, document the fetal heart rate before and after surgery once the fetus is viable, and involve the obstetric team when intraoperative fetal monitoring is feasible and delivery would be an option. Maternal oxygenation, blood pressure and normocapnia are the best protection for the fetus.`,
        },
        {
          title: `Obese patients`,
          content: `Obesity reduces functional residual capacity, so desaturation is rapid after induction and atelectasis is common. NIBP cuffs often do not fit the conical upper arm and over-read; a correctly sized cuff on the forearm, or invasive arterial monitoring, may be needed. Ventilator settings should be based on predicted (ideal) body weight with PEEP. Pressure injury, rhabdomyolysis and venous thromboembolism are more likely in long operations, and drug doses must be calculated on the correct weight scalar.`,
        },
      ],
    },
    {
      title: `Integrating the Data: Responding to Alarms and Crises`,
      content: `Monitoring has value only when it leads to the right action. Intraoperative crises usually announce themselves through a single changed number, and the team must quickly decide whether it is artefact or real, and what is causing it. A structured approach prevents fixation on one explanation while the patient deteriorates.`,
      subsections: [
        {
          title: `A general approach`,
          content: `1. **Look at the patient first, then the monitor.** Is the patient pink, is the chest moving, is there a pulse, what is happening in the surgical field?
2. **Check the reading.** Is the waveform good? Has the probe moved? Is the cuff the right size? Has the transducer been zeroed and levelled?
3. **Think ABC.** Airway and breathing problems are the most rapidly lethal and are checked first.
4. **Ask what has just changed.** A new drug, a change of position, insufflation, retraction, blood loss, release of a tourniquet, injection of local anaesthetic or dye.
5. **Communicate.** Tell the surgeon, call for help early, and assign tasks clearly.
6. **Treat and reassess.** Each intervention should be followed by checking its effect.

Cognitive aids such as the Association of Anaesthetists Quick Reference Handbook and the Stanford Emergency Manual provide checklists for common crises and are recommended for use in theatre, especially in rare events where memory fails.`,
        },
        {
          title: `Hypoxaemia during anaesthesia`,
          content: `When SpO2 falls, increase FiO2 to 100% and work systematically from the gas supply to the patient's cells:

| Level | Causes to check |
|---|---|
| Oxygen supply and machine | Low FiO2, empty cylinder, pipeline failure, oxygen concentrator failure during power cut |
| Breathing circuit | Disconnection, leak, kink, valve failure |
| Airway | Oesophageal or endobronchial intubation, tube blocked, kinked or dislodged, laryngospasm |
| Breathing | Hypoventilation, bronchospasm, pneumothorax, aspiration, atelectasis, pulmonary oedema |
| Circulation | Low cardiac output, embolism, sepsis, anaphylaxis |
| Monitor | Probe displaced, poor perfusion, dye, motion, nail varnish |

Hand-ventilate with 100% oxygen to feel compliance, listen to both lungs, pass a suction catheter down the tube, and look at the capnogram. If there is any doubt about the tube position, remember the rule "if in doubt, take it out" and oxygenate with a face mask or supraglottic airway.`,
        },
        {
          title: `Hypotension during anaesthesia`,
          content: `Hypotension is the most common intraoperative circulatory problem. A useful way to think about causes is in terms of the determinants of blood pressure (heart rate, preload, contractility and afterload):

- **Preload falls:** blood loss, under-replacement of fasting deficit, venous pooling from anaesthetic vasodilatation, aortocaval or caval compression by retractors or packs, pneumoperitoneum, positive pressure ventilation with high PEEP, tension pneumothorax, tamponade
- **Contractility falls:** anaesthetic drugs, ischaemia, local anaesthetic toxicity, acidosis, hypocalcaemia
- **Afterload falls:** anaesthetic agents, high spinal block, sepsis, anaphylaxis, release of a tourniquet or aortic clamp
- **Rate or rhythm:** severe bradycardia from vagal reflexes, arrhythmias

Initial actions are to tell the surgeon (and stop traction or compression), reduce anaesthetic depth if appropriate, raise the legs, give a fluid bolus if hypovolaemia is likely, give a vasopressor (for example phenylephrine or ephedrine in small IV boluses, according to local protocol) to restore pressure while the cause is sought, and look for the signs of anaphylaxis (rash, bronchospasm, oedema) if a drug, antibiotic, latex or blood product was recently given.`,
        },
        {
          title: `Falling ETCO2 and embolism`,
          content: `A sudden fall in ETCO2 with hypotension, while ventilation is unchanged, means less blood is reaching the lungs: a severe fall in cardiac output from haemorrhage or arrhythmia, or embolism. **Venous air embolism** is a particular risk when the operative site is above the heart (sitting craniotomy, head and neck surgery, some shoulder surgery), in laparoscopy (carbon dioxide embolism), and during insertion or removal of central lines. The surgeon should flood the field with saline and cover open veins, the patient should be placed head-down and, where possible, left side down, and air may be aspirated through a central line. **Fat embolism** may follow long bone fracture fixation, and **pulmonary thromboembolism** may occur at any time in high-risk patients. Cardiac arrest from any of these causes is managed with advanced life support while the cause is treated.`,
        },
        {
          title: `Handover to recovery`,
          content: `Monitoring does not end when the drapes come off. The period of emergence, extubation and transfer is high risk. Minimum monitoring in the recovery room is pulse oximetry, blood pressure, and observation of airway, breathing and consciousness by a trained person in a one-to-one ratio until the patient can maintain the airway; capnography is required while a tracheal tube or supraglottic airway remains in place. The handover should state the operation, anaesthetic, drugs given (including local anaesthetic and opioids), estimated blood loss and fluids, any intraoperative problems, the monitoring values to aim for and the plan for analgesia, fluids and thromboprophylaxis. Patients should leave recovery only when they meet documented discharge criteria. Many of the deaths after surgery in Africa occur on the wards, so the house officer's postoperative observations are a direct continuation of intraoperative monitoring.`,
        },
      ],
    },
    {
      title: `Resource-Limited Settings and a Practical Summary`,
      content: `Most Nigerian operating theatres can provide the essentials, but power interruption, faulty equipment, shortages of consumables and too few trained anaesthetists are common. Safe practice in this environment depends on knowing what is truly essential, maintaining what is available, and using clinical skills to fill the gaps.`,
      subsections: [
        {
          title: `What is truly essential`,
          content: `The WHO-WFSA standards are designed for exactly this situation. Even in the most basic theatre, every anaesthetised patient must have a trained provider present throughout, continuous clinical observation, a functioning pulse oximeter and regular blood pressure measurement. Where the electronic monitor fails, a manual sphygmomanometer and stethoscope, a finger on the pulse and a precordial stethoscope allow anaesthesia to continue safely while the problem is fixed.

Priorities in planning purchases are, broadly: a pulse oximeter for every theatre and recovery bed (robust, battery-powered models with audible tones are ideal); a reliable oxygen source with backup (cylinder plus concentrator); suction; capnography for every intubated patient; an oxygen analyser; ECG; a thermometer and warming devices; and a peripheral nerve stimulator. Advanced monitors such as cardiac output devices and processed EEG come later.`,
        },
        {
          title: `Power, oxygen and equipment`,
          content: `Power failure during surgery is common in Nigeria. Every theatre should have uninterrupted power supply units for monitors and anaesthetic machines, charged batteries, torches or headlamps, a manual sphygmomanometer and self-inflating bags. Oxygen concentrators stop when the power fails, so a full oxygen cylinder must always be connected or immediately available, and the team should know how to switch over. Draw-over anaesthetic systems, still used in some settings, need no compressed gas but must be monitored with the same attention.

Equipment fails quietly. A daily machine check, a monitor check before each list (alarms on, probes working, cuffs of appropriate sizes, spare sensors), a logbook of faults, and a biomedical engineering service are simple ways to prevent surprises. Reusable probes and cables should be cleaned and stored carefully; damaged cables are a common cause of false readings.`,
        },
        {
          title: `People, training and culture`,
          content: `In many Nigerian hospitals anaesthesia is provided by nurse anaesthetists or by small numbers of physician anaesthetists covering several theatres. The surgical team's contribution to monitoring is therefore even more important. Practical measures include:

- Using the WHO Surgical Safety Checklist for every case, including confirmation that the oximeter is on and working
- Never starting an elective case without a pulse oximeter, oxygen and suction
- Ensuring that someone other than the operator monitors patients given sedation in minor theatres
- Regular simulation drills for power failure, oxygen failure, hypoxaemia, anaphylaxis, LAST and haemorrhage
- Clear, contemporaneous anaesthetic charts and recovery observations
- Auditing critical incidents without blame, so that lessons are shared

Monitoring also continues on the ward. Early warning scores, regular observations and prompt escalation by house officers are the link between the protected environment of theatre and the patient's safe recovery.`,
        },
        {
          title: `A practical checklist for the theatre team`,
          content: `Bringing the lecture together, the following checklist covers what a medical student or house officer should be able to confirm, understand or do in relation to intraoperative monitoring.

**Before induction:** the patient has a recorded baseline of pulse, blood pressure, SpO2 on air, temperature, weight and, where relevant, glucose and haemoglobin; the oximeter is on and showing a good waveform; cuff size is correct; alarms are on; the expected blood loss and the need for invasive monitoring, catheter, warming and blood have been discussed at the Sign In and Time Out.

**During the operation:** oxygenation (SpO2, FiO2), ventilation (capnogram, airway pressures, tidal volume), circulation (ECG, blood pressure, heart rate), temperature, neuromuscular block, depth of anaesthesia, blood loss, urine output and glucose are followed and recorded at least every 5 minutes; the surgeon announces bleeding, traction, insufflation, tourniquet and clamp events; abnormal values are checked against the patient and acted on.

**At the end:** neuromuscular recovery is confirmed (ideally a TOF ratio of 0.9 or more), the patient is warm, oxygenated, breathing adequately and haemodynamically stable, and a structured handover is given to recovery, followed by appropriate observations on the ward.

| System | Core monitor | Typical target in a healthy adult | Key pitfall |
|---|---|---|---|
| Oxygenation | Pulse oximeter, FiO2 analyser | SpO2 at least 94–96% | Late sign of apnoea; over-reads in dark skin |
| Ventilation | Capnography | ETCO2 about 35–40 mmHg (4.7–5.3 kPa) | Low ETCO2 may mean low cardiac output |
| Circulation | ECG, NIBP or arterial line | MAP at least 65 mmHg and near baseline | Wrong cuff size; unzeroed transducer |
| Volume and perfusion | Blood loss, urine, lactate | Urine at least 0.5 mL/kg/h; falling lactate | Visual underestimation of blood loss |
| Temperature | Oesophageal or nasopharyngeal probe | At least 36.0 °C | Skin readings do not reflect core |
| Neuromuscular | Quantitative TOF monitor | TOF ratio at least 0.9 before extubation | Fade invisible above ratio 0.4 |
| Brain | Clinical signs, end-tidal agent, BIS | About 0.7 MAC or more; BIS 40–60 | Paralysed patients can be aware |`,
        },
      ],
    },
  ],

  keyPoints: [
    `Intraoperative monitoring combines a vigilant trained person present throughout, physiological and equipment monitors, and a contemporaneous record; the monitor extends the clinician's senses but never replaces them.`,
    `The WHO-WFSA International Standards, the Association of Anaesthetists and the ASA all require continuous clinical observation, pulse oximetry and regular blood pressure for every anaesthetic, with capnography, ECG and FiO2 monitoring as standard for general anaesthesia.`,
    `The WHO Surgical Safety Checklist asks at Sign In whether the pulse oximeter is on and working and whether there is a risk of more than 500 mL (7 mL/kg in children) blood loss.`,
    `Pulse oximetry measures arterial haemoglobin saturation from red and infrared light absorption of pulsatile blood; trust the number only when the plethysmograph waveform is good.`,
    `SpO2 is a late sign of apnoea in a preoxygenated patient, does not measure carbon dioxide or oxygen content, over-reads with carbon monoxide and in darker skin, tends to 85% with methaemoglobin, and falls transiently with blue dyes.`,
    `A sustained normal capnogram confirms tracheal intubation; no trace means oesophageal intubation, disconnection, obstruction or cardiac arrest until proved otherwise.`,
    `A sudden fall in ETCO2 with hypotension suggests a severe fall in cardiac output or embolism; an unexplained rise with tachycardia should prompt consideration of malignant hyperthermia, in which dantrolene 2.5 mg/kg IV is the specific treatment.`,
    `Lead II is best for rhythm and V5 for ischaemia; oscillometric NIBP measures mean arterial pressure directly, and a cuff that is too small over-reads.`,
    `Arterial transducers must be levelled to the phlebostatic axis, zeroed and checked for damping; a single CVP value predicts fluid responsiveness poorly, whereas dynamic indices and fluid challenges do better.`,
    `Blood loss must be measured by weighing swabs and reading suction minus irrigation, and the maximum allowable blood loss should be calculated before major surgery.`,
    `Inadvertent hypothermia (core below 36.0 °C) increases bleeding, wound infection, cardiac events and drug duration; measure core temperature and use forced-air warming and warmed fluids.`,
    `Qualitative assessment of the thumb cannot detect fade above a TOF ratio of about 0.4; quantitative monitoring and a TOF ratio of at least 0.9 before extubation prevent residual block.`,
    `Anyone giving large doses of local anaesthetic or sedation must monitor the patient (oximetry, ECG, blood pressure, verbal contact) and have 20% lipid emulsion and resuscitation equipment available.`,
    `In resource-limited settings, a pulse oximeter, a reliable oxygen source with cylinder backup, suction, a manual sphygmomanometer and clinical vigilance are the non-negotiable minimum.`,
  ],

  examTips: [
    `When asked for the minimum monitoring for anaesthesia, start with the trained person present throughout, then list oxygenation (SpO2, FiO2), ventilation (capnography), circulation (ECG, blood pressure) and temperature, and name the standard you are quoting.`,
    `Examiners like the causes of falsely high and falsely low SpO2: carbon monoxide and dark skin over-read; methaemoglobin tends to 85%; methylene blue and patent blue dyes, nail varnish, poor perfusion and motion under-read or fail.`,
    `Be able to draw the normal capnogram with its phases and sketch the oesophageal intubation, shark-fin bronchospasm, rebreathing and curare cleft patterns, giving one cause for each.`,
    `For questions on hypoxaemia or hypotension in theatre, use a structured scheme (machine, circuit, airway, breathing, circulation, monitor; or rate, preload, contractility, afterload) rather than a random list.`,
    `Know the TOF table: count 0 means deep block, a count of 4 with a ratio below 0.4 means palpable fade, a ratio of 0.4–0.9 cannot be felt, and 0.9 or more is the threshold for extubation; state that sugammadex reverses rocuronium but not atracurium.`,
    `In a viva on hypothermia, describe redistribution, linear and plateau phases, list the four mechanisms of heat loss with radiation as the largest, and name the consequences on coagulation, infection and the heart.`,
    `Quote local anaesthetic maximum doses with units (lidocaine 3 mg/kg plain, 7 mg/kg with adrenaline; bupivacaine 2 mg/kg) and the lipid emulsion regimen of 1.5 mL/kg bolus then 15 mL/kg/h.`,
  ],

  clinicalPearls: [
    `When the monitor and the patient disagree, believe the patient first: look at the colour, the chest and the pulse, then check the probe.`,
    `"No trace, wrong place": an absent capnogram after intubation is an oesophageal tube until proved otherwise, even if the SpO2 is still 100% from preoxygenation.`,
    `A surgical field that suddenly stops bleeding, or blood that has turned dark, may be the first sign of profound hypotension or hypoxaemia; say so at once.`,
    `In a Nigerian patient with dark skin, an SpO2 of 92% may hide a true saturation in the 80s; act on borderline values and confirm with a blood gas when in doubt.`,
    `During sentinel node biopsy or parathyroid surgery with methylene blue, a sudden fall in SpO2 is often dye artefact, but check the patient before assuming so.`,
    `Bradycardia in an anaesthetised child is hypoxaemia until proved otherwise; oxygenate and ventilate before reaching for atropine.`,
    `Four twitches that look equal on a nerve stimulator do not mean the patient is fully reversed; fade becomes invisible long before the airway muscles have recovered.`,
    `Tell the anaesthetist before you inject local anaesthetic with adrenaline, insufflate the abdomen, release a tourniquet or apply traction to the mesentery; each predictably changes the monitored values.`,
    `Keep a full oxygen cylinder connected or beside every machine that relies on a concentrator; when the power fails, the concentrator stops but the patient still needs oxygen.`,
  ],

  commonMistakes: [
    `Assuming that a normal SpO2 means the patient is ventilating adequately, especially during sedation with supplemental oxygen, when carbon dioxide can rise to dangerous levels unseen.`,
    `Silencing or ignoring alarms, or setting limits so wide that they never sound, so that a genuine deterioration goes unnoticed.`,
    `Using the wrong size of blood pressure cuff, or reading an arterial line that has not been zeroed and levelled, and then treating a false number.`,
    `Estimating blood loss by eye rather than weighing swabs and accounting for irrigation in the suction bottles, so that large losses are underestimated.`,
    `Not measuring temperature in long operations, children and the elderly, and discovering hypothermia only in recovery when the patient shivers and bleeds.`,
    `Extubating on the basis of four visible twitches, a head lift or a hand grip without confirming a TOF ratio of at least 0.9, leading to postoperative airway obstruction and hypoxaemia.`,
    `Giving local anaesthetic infiltration or sedation in a minor theatre with nobody monitoring the patient and without lipid emulsion or resuscitation equipment available.`,
    `Interpreting a low ETCO2 as hyperventilation and reducing ventilation, when the cause is a falling cardiac output or embolism.`,
  ],

  references: [
    `Klein AA, Meek T, Allcock E, et al. Recommendations for standards of monitoring during anaesthesia and recovery 2021: Guideline from the Association of Anaesthetists. Anaesthesia. 2021;76(9):1212–1223.`,
    `Gelb AW, Morriss WW, Johnson W, Merry AF, et al. World Health Organization–World Federation of Societies of Anaesthesiologists (WHO-WFSA) International Standards for a Safe Practice of Anesthesia. Canadian Journal of Anesthesia. 2018;65(6):698–708.`,
    `American Society of Anesthesiologists. Standards for Basic Anesthetic Monitoring. Committee of Origin: Standards and Practice Parameters. Last amended 2020.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. New England Journal of Medicine. 2009;360(5):491–499.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `Funk LM, Weiser TG, Berry WR, et al. Global operating theatre distribution and pulse oximetry supply: an estimation from reported data. Lancet. 2010;376(9746):1055–1061.`,
    `Sjoding MW, Dickson RP, Iwashyna TJ, Gay SE, Valley TS. Racial bias in pulse oximetry measurement. New England Journal of Medicine. 2020;383(25):2477–2478.`,
    `Thilen SR, Weigel WA, Todd MM, et al. 2023 American Society of Anesthesiologists Practice Guidelines for Monitoring and Antagonism of Neuromuscular Blockade. Anesthesiology. 2023;138(1):13–41.`,
    `Murphy GS, Szokol JW, Marymont JH, et al. Residual neuromuscular blockade and critical respiratory events in the postanesthesia care unit. Anesthesia and Analgesia. 2008;107(1):130–137.`,
    `Sessler DI. Perioperative thermoregulation and heat balance. Lancet. 2016;387(10038):2655–2664.`,
    `National Institute for Health and Care Excellence. Hypothermia: prevention and management in adults having surgery. Clinical guideline CG65. London: NICE; 2008 (updated 2016).`,
    `Hopkins PM, Girard T, Dalay S, et al. Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists. Anaesthesia. 2021;76(5):655–664.`,
    `Pandit JJ, Andrade J, Bogod DG, et al. 5th National Audit Project (NAP5) on accidental awareness during general anaesthesia: summary of main findings and risk factors. British Journal of Anaesthesia. 2014;113(4):549–559.`,
    `Association of Anaesthetists of Great Britain and Ireland. AAGBI Safety Guideline: Management of Severe Local Anaesthetic Toxicity. London: AAGBI; 2010.`,
    `Neal JM, Neal EJ, Weinberg GL. American Society of Regional Anesthesia and Pain Medicine Local Anesthetic Systemic Toxicity checklist: 2020 version. Regional Anesthesia and Pain Medicine. 2021;46(1):81–82.`,
    `Jubran A. Pulse oximetry. Critical Care. 2015;19:272.`,
    `Gropper MA, ed. Miller's Anesthesia. 9th ed. Philadelphia: Elsevier; 2020.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old woman is intubated for an emergency laparotomy after rapid sequence induction. Her SpO2 is 100% after preoxygenation. On ventilating, the capnograph shows three small waves that rapidly diminish to a flat line. Breath sounds are difficult to hear because of the theatre noise. What is the most appropriate immediate action?`,
      options: [
        `Continue ventilating and recheck the capnograph sampling line in five minutes`,
        `Increase the fresh gas flow because the soda lime is likely exhausted`,
        `Treat this as oesophageal intubation, remove the tube and oxygenate by mask`,
        `Give salbutamol through the tube for presumed severe bronchospasm`,
        `Order a chest radiograph to confirm the tube position before surgery starts`,
      ],
      correctAnswer: 2,
      explanation: `A few small capnogram waves that fade to a flat line are typical of oesophageal intubation, the early waves coming from carbon dioxide forced into the stomach during mask ventilation. The saturation is still high because of preoxygenation and will fall later. "No trace, wrong place": remove the tube and oxygenate. Waiting, checking the sampling line or ordering a radiograph wastes critical time. Severe bronchospasm produces a sloping trace, rarely a fading one, and exhausted soda lime raises the baseline rather than abolishing the waveform.`,
    },
    {
      id: `q2`,
      question: `A 30-year-old man rescued from a burning house is brought to theatre for escharotomy. He is drowsy with a headache. His pulse oximeter reads 99% on 40% oxygen, although his lips look cherry-red and he is confused. Which test best clarifies his true oxygenation?`,
      options: [
        `Arterial blood gas analysis with co-oximetry`,
        `Repeating the pulse oximetry with an ear probe`,
        `Measuring end-tidal carbon dioxide`,
        `A chest radiograph to look for inhalational injury`,
        `Measuring haemoglobin with a point-of-care meter`,
      ],
      correctAnswer: 0,
      explanation: `Carboxyhaemoglobin absorbs light like oxyhaemoglobin, so standard two-wavelength pulse oximetry reads falsely normal in carbon monoxide poisoning. Co-oximetry on an arterial sample measures carboxyhaemoglobin and true oxyhaemoglobin saturation. Changing the probe site does not remove the error. Capnography assesses ventilation, not saturation. A chest radiograph may be normal early in inhalational injury and does not measure oxygenation. A haemoglobin meter measures total haemoglobin, not the fraction that is carrying oxygen.`,
    },
    {
      id: `q3`,
      question: `During a sentinel lymph node biopsy for breast cancer, the surgeon injects methylene blue dye. Within two minutes the SpO2 falls from 99% to 89%. The capnogram, airway pressures, blood pressure and heart rate are unchanged, and the patient's colour is good. What is the most likely explanation?`,
      options: [
        `Anaphylaxis to the dye causing bronchospasm`,
        `Pulmonary embolism from tumour cells`,
        `Endobronchial migration of the tracheal tube`,
        `Methaemoglobinaemia from the general anaesthetic`,
        `Artefact from dye in the circulation absorbing red light`,
      ],
      correctAnswer: 4,
      explanation: `Intravenous or absorbed blue dyes absorb red light and cause a transient fall in displayed SpO2 without true desaturation. With unchanged capnography, airway pressure and haemodynamics and good colour, artefact is most likely, though the patient must be checked first. Anaphylaxis would cause hypotension, rash or raised airway pressure. Embolism would reduce ETCO2 and blood pressure. Endobronchial intubation raises airway pressure and changes breath sounds. Methaemoglobinaemia is not caused by routine anaesthetic agents and tends to give readings around 85%.`,
    },
    {
      id: `q4`,
      question: `A 60-year-old man is undergoing a 4-hour open colectomy under general anaesthesia with controlled ventilation. Over 20 minutes his ETCO2 rises from 36 to 52 mmHg. The capnogram baseline no longer returns to zero between breaths. His temperature, heart rate and blood pressure are normal. What is the most likely cause?`,
      options: [
        `Malignant hyperthermia`,
        `Rebreathing because the carbon dioxide absorbent is exhausted`,
        `A sudden fall in cardiac output`,
        `Oesophageal intubation`,
        `Bronchospasm from light anaesthesia`,
      ],
      correctAnswer: 1,
      explanation: `A raised inspiratory baseline means the patient is inhaling carbon dioxide, which is rebreathing, most commonly from exhausted soda lime in a circle system or an incompetent valve. Changing the absorbent or increasing fresh gas flow corrects it. Malignant hyperthermia raises ETCO2 but with tachycardia, rigidity and a normal baseline initially. Falling cardiac output lowers the end-tidal value, and oesophageal intubation gives no trace. Bronchospasm produces a sloping plateau, not a raised baseline.`,
    },
    {
      id: `q5`,
      question: `During a laparotomy for a ruptured ectopic pregnancy, a 28-year-old woman's ETCO2 suddenly falls from 35 to 15 mmHg. Ventilator settings are unchanged, the SpO2 trace has become poor, and the surgeon reports torrential bleeding from the pelvis. What does the fall in ETCO2 most likely indicate?`,
      options: [
        `Hyperventilation from the ventilator`,
        `Disconnection of the capnograph sampling line`,
        `Exhaustion of the soda lime`,
        `A severe fall in cardiac output reducing pulmonary blood flow`,
        `Bronchospasm caused by the anaesthetic agent`,
      ],
      correctAnswer: 3,
      explanation: `With unchanged ventilation, a sudden fall in ETCO2 means less carbon dioxide is being delivered to the lungs, which reflects falling pulmonary blood flow from catastrophic haemorrhage. It is a sensitive sign of reduced cardiac output and should prompt immediate resuscitation, packing and blood. Hyperventilation lowers ETCO2 gradually and only if ventilation has changed. A disconnected sampling line abolishes the trace. Exhausted soda lime raises ETCO2 and the baseline. Bronchospasm causes a shark-fin trace and high airway pressure.`,
    },
    {
      id: `q6`,
      question: `A 35-year-old man with a body mass index of 42 kg/m2 has his blood pressure measured preoperatively with the standard adult cuff, which covers only part of his upper arm. The reading is 170/100 mmHg, although previous readings in clinic were normal. What is the most likely explanation?`,
      options: [
        `The cuff is too small and over-reads the blood pressure`,
        `The cuff is too small and under-reads the blood pressure`,
        `Anxiety-related hypertension that will settle with premedication`,
        `Undiagnosed phaeochromocytoma`,
        `Oscillometric devices over-read in all obese patients regardless of cuff`,
      ],
      correctAnswer: 0,
      explanation: `A cuff bladder that is too narrow or short for the arm needs a higher pressure to occlude the artery, so it over-reads. The bladder should be about 40% of arm circumference in width and encircle about 80% of the arm. Before attributing hypertension to anxiety or a rare tumour, the measurement must be repeated with the correct cuff. A cuff that is too large under-reads, not one that is too small. Correctly sized cuffs give acceptable readings in obese patients.`,
    },
    {
      id: `q7`,
      question: `A radial arterial line is inserted for a patient having a Whipple procedure. The patient is supine and the transducer has been fixed to a drip stand at the level of the theatre table edge, about 15 cm below the mid-axillary line. What effect will this have on the displayed pressure?`,
      options: [
        `It will read lower than the true pressure`,
        `It will under-damp the trace and exaggerate the systolic pressure only`,
        `It will read higher than the true pressure`,
        `It will have no effect if the transducer was zeroed`,
        `It will flatten the dicrotic notch and lower the mean pressure only`,
      ],
      correctAnswer: 2,
      explanation: `The transducer must be levelled to the phlebostatic axis (fourth intercostal space, mid-axillary line). If it is below this point, the column of fluid between the heart and transducer adds hydrostatic pressure (about 11 mmHg for 15 cm of water), so all readings are falsely high. Zeroing does not correct a levelling error. Damping problems relate to bubbles, clots or tubing and mainly affect systolic and diastolic readings, not a uniform offset. A falsely high reading may mask true hypotension.`,
    },
    {
      id: `q8`,
      question: `During a craniotomy performed with the patient in the sitting position, the ETCO2 falls abruptly from 34 to 20 mmHg, the blood pressure drops and a "mill-wheel" murmur is heard through the precordial stethoscope. What is the most appropriate first surgical action?`,
      options: [
        `Raise the head further to reduce venous bleeding`,
        `Increase the tidal volume to restore the ETCO2`,
        `Continue operating while vasopressors are started`,
        `Give intravenous furosemide to reduce brain swelling`,
        `Flood the field with saline and cover open veins`,
      ],
      correctAnswer: 4,
      explanation: `Sudden falling ETCO2 with hypotension in a sitting craniotomy strongly suggests venous air embolism, and a mill-wheel murmur is a late sign of a large embolus. The surgeon should flood the field with saline and cover or wax open veins and bone edges to stop further entry, while the anaesthetist gives 100% oxygen, lowers the head and supports the circulation. Raising the head increases entrainment. Increasing ventilation does not treat reduced pulmonary blood flow. Continuing to operate allows more air in.`,
    },
    {
      id: `q9`,
      question: `A 50-year-old woman has a total thyroidectomy lasting 3 hours in a cold, air-conditioned theatre without warming. In recovery her core temperature is 34.8 °C, she is shivering, and her wound is oozing more than expected. Which mechanism best explains the oozing?`,
      options: [
        `Hypothermia-induced thrombocytosis`,
        `Impaired platelet function and clotting enzyme activity from hypothermia`,
        `Rebound hypertension from shivering alone`,
        `Residual neuromuscular block delaying clot formation`,
        `Dilutional thrombocytopenia from crystalloid infusion`,
      ],
      correctAnswer: 1,
      explanation: `Even mild hypothermia impairs platelet function and slows the enzymatic clotting cascade, increasing blood loss and transfusion; standard laboratory clotting tests, performed at 37 °C, may look normal. Shivering raises oxygen consumption and may increase blood pressure, but that does not best explain diffuse ooze. Hypothermia does not cause thrombocytosis. Residual block has no effect on haemostasis. Dilutional thrombocytopenia requires large volume replacement, unlikely in an uncomplicated thyroidectomy. Warming the patient is part of treatment.`,
    },
    {
      id: `q10`,
      question: `Ten minutes after induction with suxamethonium and isoflurane for an appendicectomy, a 19-year-old man develops a heart rate of 130 per minute and an ETCO2 that rises from 38 to 65 mmHg despite doubling the minute ventilation. His jaw was rigid at intubation. His temperature is 37.6 °C. What is the most appropriate specific treatment?`,
      options: [
        `Paracetamol 1 g IV and surface cooling`,
        `Changing the soda lime and continuing isoflurane`,
        `Deepening anaesthesia with more isoflurane`,
        `Dantrolene 2.5 mg/kg IV after stopping the volatile agent`,
        `Intravenous beta blocker to control the tachycardia`,
      ],
      correctAnswer: 3,
      explanation: `Masseter rigidity after suxamethonium, tachycardia and a rapidly rising ETCO2 despite increased ventilation are early features of malignant hyperthermia; temperature often rises late. The volatile agent must be stopped, the patient hyperventilated with 100% oxygen, and dantrolene 2.5 mg/kg IV given, repeated as needed. Paracetamol and cooling alone do not stop the muscle hypermetabolism. Continuing or deepening the volatile agent worsens the crisis. A beta blocker treats a symptom, not the cause.`,
    },
    {
      id: `q11`,
      question: `At the end of a laparotomy, the anaesthetist assesses the response to train-of-four stimulation of the ulnar nerve by feeling the thumb and reports four equal twitches with no fade. Rocuronium was last given 40 minutes earlier and no reversal agent has been given. What is the most accurate interpretation?`,
      options: [
        `The block has fully worn off and extubation is safe`,
        `Significant residual block may persist, because fade is not detectable by touch above a ratio of about 0.4`,
        `The patient has developed a phase II block`,
        `The nerve stimulator is faulty because four twitches should always show fade`,
        `Sugammadex would be ineffective at this depth of block`,
      ],
      correctAnswer: 1,
      explanation: `Clinicians cannot reliably detect fade by sight or touch once the TOF ratio exceeds about 0.4, so four apparently equal twitches may still represent a ratio of 0.5–0.8, which is inadequate for safe extubation. Quantitative monitoring or reversal and reassessment are needed. Phase II block follows large doses of suxamethonium, not rocuronium. A working stimulator shows no visible fade at shallow block. Sugammadex reverses shallow rocuronium block readily, at a dose of about 2 mg/kg.`,
    },
    {
      id: `q12`,
      question: `A 40-year-old woman needs a deep neuromuscular block for a laparoscopic procedure. There is no response to train-of-four stimulation. Which test best quantifies how deep the block is?`,
      options: [
        `Double-burst stimulation`,
        `Sustained head lift for five seconds`,
        `Single twitch at 0.1 Hz`,
        `Train-of-four ratio`,
        `Post-tetanic count`,
      ],
      correctAnswer: 4,
      explanation: `When the TOF count is zero, the post-tetanic count quantifies the depth of block: a 50 Hz tetanus for 5 seconds is followed by single twitches at 1 Hz, and the number of responses indicates how close recovery is. A TOF ratio cannot be calculated without twitches. Double-burst stimulation and single twitch also give no response at this depth. Head lift is a clinical test of recovery in an awake patient and is both insensitive and impossible during anaesthesia.`,
    },
    {
      id: `q13`,
      question: `A house officer is repairing a large scalp laceration under local infiltration in a 70 kg man. After injecting 40 mL of 1% plain lidocaine, the patient complains of tingling around his mouth and ringing in his ears, then begins to twitch. What is the most appropriate immediate step?`,
      options: [
        `Stop injecting, call for help, give oxygen and prepare 20% lipid emulsion`,
        `Continue injecting slowly because these are anxiety symptoms`,
        `Give intramuscular adrenaline for anaphylaxis`,
        `Give flumazenil to reverse the effects of the anaesthetic`,
        `Infiltrate the remaining wound with bupivacaine instead`,
      ],
      correctAnswer: 0,
      explanation: `Forty millilitres of 1% lidocaine is 400 mg, about 5.7 mg/kg, well above the plain maximum of about 3 mg/kg. Circumoral tingling, tinnitus and twitching are early signs of local anaesthetic systemic toxicity, which may progress to seizures and cardiac arrest. Stop injecting, call for help, give oxygen, treat seizures with a benzodiazepine and give 20% lipid emulsion if toxicity is severe. The symptoms are not anxiety or anaphylaxis. Flumazenil reverses benzodiazepines, not lidocaine. Adding bupivacaine increases toxicity.`,
    },
    {
      id: `q14`,
      question: `A 4-year-old child under general anaesthesia for a cleft palate repair develops a heart rate that falls from 120 to 60 per minute. The SpO2 has fallen to 85% and the surgeon has just repositioned the mouth gag. What should be done first?`,
      options: [
        `Give atropine 20 micrograms/kg IV immediately`,
        `Start chest compressions`,
        `Ask the surgeon to continue while the gag is adjusted later`,
        `Check the tube for kinking or displacement and ventilate with 100% oxygen`,
        `Reduce the volatile agent and give a fluid bolus`,
      ],
      correctAnswer: 3,
      explanation: `In children, bradycardia is most often caused by hypoxaemia, and repositioning a mouth gag commonly kinks, compresses or dislodges the tracheal tube. The priority is to correct oxygenation: give 100% oxygen, check the tube and gag, and ventilate. Atropine may be needed if bradycardia persists after oxygenation, but it does not treat the cause. Chest compressions are indicated if the rate falls below 60 per minute with poor perfusion despite oxygenation. Continuing surgery delays treatment. Fluid and reduced anaesthetic do not address hypoxaemia.`,
    },
    {
      id: `q15`,
      question: `A 34-year-old woman at 32 weeks' gestation is having an emergency appendicectomy under general anaesthesia. She is lying flat on her back. Shortly after induction her blood pressure falls to 75/40 mmHg and her heart rate rises to 125 per minute. What is the most appropriate first manoeuvre?`,
      options: [
        `Increase the tidal volume to raise venous return`,
        `Place her in a head-down position`,
        `Apply left lateral tilt or manual left uterine displacement`,
        `Increase the volatile agent to blunt sympathetic response`,
        `Insert a central venous catheter to measure CVP`,
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks, the supine gravid uterus compresses the inferior vena cava and aorta, reducing venous return and cardiac output, an effect worsened by anaesthetic vasodilatation. Left lateral tilt or manual displacement of the uterus relieves compression and is the immediate step, together with fluids and vasopressors. Increasing tidal volume reduces venous return. Head-down positioning does not relieve caval compression. More volatile agent worsens hypotension. A central line delays treatment and a single CVP value adds little.`,
    },
    {
      id: `q16`,
      question: `A 65-year-old man is undergoing a 5-hour open abdominal aortic aneurysm repair. Which temperature monitoring site is most appropriate during the operation?`,
      options: [
        `Distal oesophageal probe`,
        `Forehead liquid crystal strip`,
        `Axillary thermometer`,
        `Infrared tympanic thermometer at intervals`,
        `Skin probe on the lower leg`,
      ],
      correctAnswer: 0,
      explanation: `In an intubated patient, a probe in the lower third of the oesophagus gives an accurate, continuous estimate of core temperature, which is needed in long operations with large exposure and fluid shifts. Skin and forehead strips reflect peripheral temperature, especially misleading during vasoconstriction. Axillary measurement requires an adducted arm and reads below core. Infrared tympanic thermometers are less reliable than contact tympanic probes and give only intermittent readings. Leg skin temperature will be affected by aortic clamping.`,
    },
    {
      id: `q17`,
      question: `During a laparoscopic cholecystectomy, the anaesthetist notes that the peak airway pressure has risen from 22 to 38 cmH2O while the plateau pressure remains 18 cmH2O. Which of the following is the most likely cause?`,
      options: [
        `Abdominal insufflation reducing chest wall compliance`,
        `Right-sided tension pneumothorax`,
        `Pulmonary oedema from fluid overload`,
        `Kinking or obstruction of the tracheal tube`,
        `Steep head-down tilt pushing the diaphragm up`,
      ],
      correctAnswer: 3,
      explanation: `Peak pressure reflects both airway resistance and compliance, while plateau pressure, measured during an inspiratory pause, reflects compliance alone. A rising peak with an unchanged plateau means increased resistance, from a kinked, bitten or blocked tube, secretions or bronchospasm. Insufflation, head-down tilt, pneumothorax and pulmonary oedema all reduce compliance, raising both peak and plateau pressures together. The tube should be checked and a suction catheter passed.`,
    },
    {
      id: `q18`,
      question: `A 72-year-old man with treated hypertension (usual blood pressure 160/90 mmHg) is having a hip hemiarthroplasty under spinal anaesthesia. Twenty minutes after the block his blood pressure is 95/55 mmHg (MAP about 68 mmHg) and he is becoming confused. What is the best interpretation?`,
      options: [
        `This MAP is above 65 mmHg so no treatment is needed`,
        `This is significant hypotension relative to his baseline and needs treatment`,
        `Confusion is due to anxiety and needs sedation`,
        `This indicates the block is too low for surgery`,
        `The NIBP is inaccurate and should be ignored in the elderly`,
      ],
      correctAnswer: 1,
      explanation: `A fixed threshold such as a MAP of 65 mmHg is a minimum, not a target, for every patient. In an older hypertensive man whose baseline MAP is about 113 mmHg, a fall of about 40% with new confusion suggests cerebral hypoperfusion. He needs vasopressor and fluid treatment to restore pressure toward his baseline. Sedating him could worsen hypoperfusion and mask deterioration. A high, not low, block causes more hypotension. NIBP is not inherently inaccurate in the elderly.`,
    },
    {
      id: `q19`,
      question: `A 25-year-old man is having a laparotomy for a perforated typhoid ileum. Swabs and suction suggest a blood loss of about 1,200 mL. The anaesthetist asks for an estimate of blood loss in the weighed swabs. One dry large swab weighs 20 g and the 10 soaked large swabs together weigh 900 g. How much blood do the swabs contain?`,
      options: [
        `About 200 mL`,
        `About 450 mL`,
        `About 900 mL`,
        `About 1,100 mL`,
        `About 700 mL`,
      ],
      correctAnswer: 4,
      explanation: `Blood loss in swabs is estimated by subtracting the dry weight from the wet weight, taking 1 g as about 1 mL of blood. Ten dry swabs weigh 200 g, so 900 g minus 200 g leaves about 700 mL. Using the wet weight alone (900 mL) ignores the swabs' own weight, and the larger figure ignores the measurement altogether. Smaller figures underestimate the loss. Adding this to the suction volume (after subtracting irrigation) gives the total measured loss, which visual estimation usually underestimates.`,
    },
    {
      id: `q20`,
      question: `A 55-year-old woman having a mastectomy under total intravenous anaesthesia (propofol and remifentanil infusions) with rocuronium has no volatile agent running. The infusion pump has been alarming intermittently. Which monitor is most useful in reducing her risk of accidental awareness?`,
      options: [
        `Pulse oximetry`,
        `End-tidal agent concentration`,
        `A processed EEG monitor such as the bispectral index`,
        `Invasive arterial pressure`,
        `Peripheral nerve stimulation`,
      ],
      correctAnswer: 2,
      explanation: `NAP5 found awareness more common with neuromuscular blockade and with total intravenous anaesthesia, where there is no end-tidal agent concentration to confirm anaesthetic delivery. Processed EEG monitoring is recommended in this setting. End-tidal agent monitoring is valuable only when a volatile agent is used. Pulse oximetry and arterial pressure do not measure depth. A nerve stimulator shows the degree of paralysis, which explains why she cannot move if aware, but not whether she is conscious.`,
    },
    {
      id: `q21`,
      question: `A house officer is performing an abscess drainage in the minor theatre using intravenous midazolam and pethidine for sedation, with the patient receiving oxygen by nasal cannula. The SpO2 is 98%. The patient is no longer responding to voice and his chest movements look shallow. Which monitor would have detected the problem earliest?`,
      options: [
        `Non-invasive blood pressure every 5 minutes`,
        `Three-lead ECG`,
        `A forehead temperature strip`,
        `Hourly urine output`,
        `Nasal sampling capnography`,
      ],
      correctAnswer: 4,
      explanation: `Supplemental oxygen keeps the SpO2 high for minutes while sedation-induced hypoventilation raises carbon dioxide, so oximetry is a late sign. Nasal sampling capnography detects falling respiratory rate, airway obstruction and apnoea immediately and is recommended for moderate and deep sedation. Blood pressure and ECG show circulatory changes that occur late in respiratory depression. Temperature and urine output are irrelevant here. The patient needs airway support, stimulation and naloxone, and a separate person should have been monitoring him.`,
    },
    {
      id: `q22`,
      question: `A 26-year-old woman with dark skin is recovering from a myomectomy. On 2 L/min of oxygen by nasal prongs her SpO2 reads 92% with a good waveform. She is breathing at 28 per minute and is restless. What is the most appropriate interpretation and action?`,
      options: [
        `Her true saturation may be lower than displayed; assess her clinically and check an arterial blood gas`,
        `A saturation of 92% is acceptable after surgery and needs no further assessment`,
        `Skin pigmentation causes pulse oximeters to under-read, so her true saturation is higher`,
        `Restlessness is pain, so she should receive more opioid first`,
        `The probe should be moved to a toe because fingers are unreliable in dark skin`,
      ],
      correctAnswer: 0,
      explanation: `Pulse oximeters more often over-estimate saturation in patients with darker skin, so a reading of 92% may hide occult hypoxaemia. Combined with tachypnoea and restlessness, it demands clinical assessment, review of causes (atelectasis, opioid effect, bleeding, embolism) and an arterial blood gas. Accepting the number ignores the clinical signs. Saying pigmentation causes under-reading is the opposite of the evidence. Giving opioid to a hypoxic, restless patient is dangerous. Moving the probe to a toe does not correct pigmentation bias.`,
    },
    {
      id: `q23`,
      question: `In the middle of a caesarean section under spinal anaesthesia at a Nigerian district hospital, the electricity fails. The monitor goes blank and the oxygen concentrator stops. The generator will take several minutes to start. What is the most important immediate action?`,
      options: [
        `Ask the surgeon to stop operating until the power returns`,
        `Wait for the generator because the patient is breathing spontaneously`,
        `Connect a full oxygen cylinder and monitor the pulse, breathing and blood pressure manually`,
        `Convert to general anaesthesia so the patient's airway is secured`,
        `Give a vasopressor to prevent hypotension during the outage`,
      ],
      correctAnswer: 2,
      explanation: `When the power fails, oxygen and monitoring must continue by other means. A full oxygen cylinder should always be immediately available because concentrators stop with the electricity. A finger on the pulse, observation of breathing and colour, and a manual sphygmomanometer allow safe continuation under spinal anaesthesia. Stopping the operation mid-caesarean endangers mother and baby. Simply waiting leaves the patient unmonitored. Converting to general anaesthesia without monitoring adds risk. Vasopressors should be given for measured hypotension, not blindly.`,
    },
    {
      id: `q24`,
      question: `A 58-year-old man is ventilated during a long laparotomy. His radial arterial trace shows a pulse pressure variation of 18% with each breath. He is in sinus rhythm, the abdomen is closed and tidal volume is 8 mL/kg predicted body weight. His MAP is 62 mmHg and urine output has been low. What does this finding most likely indicate?`,
      options: [
        `Over-damping of the arterial line`,
        `He is likely to increase his stroke volume in response to a fluid bolus`,
        `Cardiac tamponade requiring urgent drainage`,
        `He is fluid overloaded and needs diuretics`,
        `The measurement is invalid because he is mechanically ventilated`,
      ],
      correctAnswer: 1,
      explanation: `In a fully ventilated patient in sinus rhythm with adequate tidal volumes and a closed chest, a pulse pressure variation above about 12–13% predicts fluid responsiveness, so a fluid challenge is reasonable while monitoring the response. Over-damping flattens the waveform but does not produce cyclical variation. Tamponade may cause pulsus paradoxus but has other signs and is unlikely here. Fluid overload is suggested by low, not high, variation. The index is valid precisely because he is mechanically ventilated; it is invalid during spontaneous breathing.`,
    },
    {
      id: `q25`,
      question: `A 46-year-old woman is having a total thyroidectomy with recurrent laryngeal nerve monitoring using an EMG tracheal tube. At the end of the operation, stimulation of the vagus nerve gives no signal on the left side. The surgeon wants to know what to do. Which factor should be considered first as a cause of loss of signal unrelated to nerve injury?`,
      options: [
        `Use of a volatile anaesthetic agent`,
        `Hypothermia to 36.0 °C`,
        `Pulse oximetry probe on the left hand`,
        `Displacement of the tube electrodes away from the vocal cords or residual muscle relaxant`,
        `Raised ETCO2 from laparoscopic insufflation`,
      ],
      correctAnswer: 3,
      explanation: `Loss of signal during recurrent laryngeal nerve monitoring may reflect true nerve injury, but technical causes must be excluded first: the tube electrodes may have moved away from the vocal cords, the ground electrode may be faulty, or neuromuscular blockade may not have worn off. The anaesthetist should check tube position and neuromuscular function. Volatile agents mainly affect evoked potentials rather than EMG. A core temperature of 36.0 °C is normothermia. The oximeter has no effect, and no insufflation is used in open thyroidectomy.`,
    },
  ],
};

export default article;
