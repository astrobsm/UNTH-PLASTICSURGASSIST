import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Mechanical Ventilation Principles for the Surgeon',
  overview: `Mechanical ventilation is the most frequently used form of organ support in intensive care and one of the commonest reasons a surgical patient is admitted to a critical care bed. It is used every day in the operating theatre, in the emergency room after major trauma and burns, after prolonged or complicated surgery, and in patients who develop sepsis, pneumonia, aspiration or the acute respiratory distress syndrome (ARDS) on the surgical ward. It buys time: the ventilator does not cure the underlying disease, but it takes over the work of breathing, improves gas exchange and protects the airway while the surgeon, the anaesthetist and the intensivist deal with the cause. At the same time, positive pressure ventilation is unphysiological. It reverses the normal intrathoracic pressure swings, reduces venous return and cardiac output, can injure the lung it is meant to support, invites infection through the endotracheal tube, and usually requires sedation that has consequences of its own.

The surgical resident does not need to be an intensivist, but must be able to recognise when a patient needs ventilatory support, prepare and assist with safe intubation, understand what the ventilator settings mean, read the basic numbers and waveforms, respond correctly when an alarm sounds at night, know the principles of lung-protective ventilation, and recognise when a patient is ready to come off the ventilator. These are also favourite examination themes: the WACS and NPMCN Part I examiners expect candidates to explain the physiology behind each setting, interpret an arterial blood gas on the ventilator, and justify a management plan rather than recite numbers.

International data show how common and how serious ventilator-dependent lung failure is. In the LUNG SAFE study of 459 intensive care units in 50 countries, ARDS accounted for about one in ten ICU admissions and nearly a quarter of patients receiving mechanical ventilation, and it was frequently unrecognised by the treating clinicians. In West Africa the problem is shaped by limited critical care capacity: surveys of sub-Saharan African hospitals consistently describe few ventilator-equipped beds, interrupted oxygen and electricity supplies, scarce blood gas analysis and shortages of trained critical care nurses. Patients often reach the ICU late, after aspiration, prolonged shock or peritonitis. Good ventilator practice therefore matters even more where resources are scarce, because every avoidable day on the ventilator blocks a bed that another patient needs.

This lecture begins with definitions and the indications for ventilation, then reviews the respiratory physiology and pathophysiology on which every setting depends. It describes airway preparation, the classification of ventilator breaths and modes, initial settings and titration, monitoring and waveform interpretation, the response to alarms and sudden deterioration, lung-protective ventilation and ARDS, ventilation in specific surgical conditions, sedation and care bundles, complications, weaning, extubation and tracheostomy, non-invasive support, special groups, and practice in resource-limited settings.`,
  learningObjectives: [
    'Define acute respiratory failure, classify it by mechanism and list the clinical and blood gas indications for invasive and non-invasive ventilation',
    'Explain the equation of motion, compliance, resistance, dead space and shunt, and relate each to the ventilator settings that control oxygenation and carbon dioxide clearance',
    'Describe the common ventilator modes (volume control, pressure control, pressure support, SIMV and CPAP) and choose initial settings using predicted body weight',
    'Interpret peak, plateau and driving pressures, basic pressure and flow waveforms and arterial blood gases in a ventilated patient, including recognition of auto-PEEP',
    'Apply a structured approach (DOPES) to the ventilated patient who suddenly desaturates or triggers a high-pressure alarm',
    'Apply the Berlin definition of ARDS and the evidence-based components of lung-protective ventilation, including PEEP/FiO2 tables, prone positioning and permissive hypercapnia',
    'Plan ventilation for surgical scenarios including head injury, chest trauma, burns with inhalation injury, laparoscopy and abdominal compartment syndrome',
    'Describe ventilator-associated complications and the bundle measures that prevent them, and assess readiness for weaning, extubation and tracheostomy',
    'Adapt ventilator practice for children, older adults, pregnant women and resource-limited settings'
  ],
  sections: [
    {
      title: 'Definitions, Indications and the Decision to Ventilate',
      content: `**Mechanical ventilation** is the use of a machine to move gas into and out of the lungs, wholly or partly replacing the work of the respiratory muscles. In modern practice this almost always means **positive pressure ventilation**: gas is pushed into the lungs by raising airway pressure above alveolar pressure, and expiration is passive as the elastic lung and chest wall recoil. Negative pressure devices (the historical iron lung) are now rarely used. Ventilation may be **invasive**, through an endotracheal tube or tracheostomy, or **non-invasive** (NIV), through a tight-fitting face or nasal mask or helmet.

**Acute respiratory failure** is failure of the respiratory system to maintain adequate gas exchange. In blood gas terms it is conventionally defined as a PaO2 below 8 kPa (60 mmHg) breathing room air, with or without a PaCO2 above 6.5 kPa (about 50 mmHg). These are working thresholds, not absolute triggers: a young man with a flail chest may be in grave danger with a normal PaO2 because he is exhausted, while a patient with chronic obstructive pulmonary disease (COPD) may tolerate a PaCO2 of 8 kPa if the pH is compensated.

The decision to intubate is clinical. The question to ask is not "what is the blood gas?" but "is this patient going to be able to maintain gas exchange and protect the airway over the next few hours, and what happens if I wait?" Delayed intubation of a deteriorating patient converts a controlled procedure into a crash intubation in a hypoxic, acidotic, hypotensive patient, which carries a much higher risk of cardiac arrest.`,
      subsections: [
        {
          title: 'Indications for invasive ventilation',
          content: `The indications fall into five groups, and several often coexist.

1. Failure of oxygenation: hypoxaemia that persists despite high-flow oxygen, CPAP or NIV, for example in severe pneumonia, ARDS, pulmonary oedema or massive aspiration.
2. Failure of ventilation: rising PaCO2 with respiratory acidosis (pH below about 7.25) from exhaustion, neuromuscular weakness, chest wall injury, opioid excess or severe bronchospasm.
3. Inability to protect or maintain the airway: depressed consciousness (a GCS of 8 or less is a common threshold), absent protective reflexes, active upper gastrointestinal bleeding with obtundation, or a threatened airway from facial burns, inhalation injury, expanding neck haematoma, angioedema or deep neck space infection.
4. Excessive work of breathing or anticipated deterioration: a respiratory rate persistently above 35 per minute, use of accessory muscles, paradoxical abdominal movement, inability to speak in sentences, or a patient whose course (for example a major burn with fluid resuscitation pending) is predictably going to worsen.
5. Non-respiratory indications: controlled ventilation to manage intracranial pressure after head injury, to reduce oxygen consumption in refractory shock, to allow safe transfer of a critically ill patient, and after major surgery when early extubation is unsafe.`
        },
        {
          title: 'Clinical warning signs of impending failure',
          content: `Blood gases are late and occasionally misleading; the clinical picture usually declares itself first. Signs that should prompt senior review and preparation for intubation include:

- Rising respiratory rate, often the earliest and most sensitive sign
- Agitation, confusion or new drowsiness (hypoxia and hypercapnia both affect the brain)
- Sweating, tachycardia, hypertension followed by hypotension
- Paradoxical (see-saw) breathing, tracheal tug and intercostal recession
- Falling SpO2 despite escalating oxygen, or a normal SpO2 in a patient on high FiO2 who is visibly tiring
- A "normal" PaCO2 in an acute asthmatic or a tachypnoeic patient, which suggests the patient can no longer hyperventilate

A useful rule in the surgical ward is that a patient who needs more and more oxygen to keep the same saturation is getting worse, even if the saturation number looks reassuring.`
        },
        {
          title: 'Goals of mechanical ventilation',
          content: `Every ventilated patient should have explicit goals written in the chart and reviewed daily:

- Adequate oxygenation, usually a target SpO2 of about 92–96% (88–92% in chronic hypercapnic patients); guidelines differ slightly, but avoiding both hypoxaemia and sustained hyperoxia is the common message
- Acceptable carbon dioxide clearance, judged by pH rather than PaCO2 alone; a pH above about 7.20–7.25 is usually tolerated in lung-protective ventilation
- Reduced work of breathing and oxygen consumption
- Avoidance of ventilator-induced lung injury, haemodynamic compromise and infection
- The shortest safe duration of ventilation, with weaning considered from the first day`
        }
      ]
    },
    {
      title: 'Applied Respiratory Physiology',
      content: `Every ventilator setting manipulates a small number of physiological relationships. Understanding them allows the resident to predict what a change will do instead of guessing.

The **equation of motion** of the respiratory system states that the pressure applied at the airway must overcome the elastic recoil of the lung and chest wall, the resistance to airflow, and any pressure already present at end-expiration:

Airway pressure = (tidal volume ÷ compliance) + (flow × resistance) + PEEP

The first term is the **elastic** load, the second is the **resistive** load, and the third is the end-expiratory pressure, whether set by the clinician (extrinsic PEEP) or generated by gas trapping (intrinsic PEEP or auto-PEEP). This single relationship explains peak and plateau pressures, the behaviour of volume and pressure modes, and how to localise a problem when the pressure alarm sounds.`,
      subsections: [
        {
          title: 'Compliance and resistance',
          content: `**Compliance** is the change in volume per unit change in pressure (mL/cmH2O). Static compliance of the respiratory system in a healthy ventilated adult is around 50–100 mL/cmH2O; in severe ARDS it may fall below 30 mL/cmH2O. Compliance falls when the lung is stiff (ARDS, pulmonary oedema, fibrosis, consolidation), when the lung is partly excluded (pneumothorax, endobronchial intubation, large effusion, atelectasis), or when the chest wall and abdomen are stiff (circumferential chest burns, obesity, abdominal distension, raised intra-abdominal pressure, prone or Trendelenburg positioning).

**Resistance** is the pressure required to drive a given flow (cmH2O/L/s). It rises with bronchospasm, secretions, a kinked, bitten or narrow endotracheal tube, and with water or blockage in the circuit or heat-moisture exchanger. Because resistance is flow-dependent, it shows up in the peak pressure during inspiratory flow but not in the plateau pressure measured during a no-flow pause.

The **time constant** (resistance × compliance) describes how quickly a lung unit fills and empties. Units with high resistance, as in asthma and COPD, empty slowly and need a long expiratory time; if the next breath arrives before emptying is complete, gas is trapped and auto-PEEP develops.`
        },
        {
          title: 'Ventilation, dead space and carbon dioxide',
          content: `The PaCO2 is determined by carbon dioxide production and alveolar ventilation:

PaCO2 ∝ CO2 production ÷ alveolar ventilation

Alveolar ventilation equals (tidal volume − dead space) × respiratory rate. Dead space comprises the anatomical dead space (about 2 mL/kg, roughly 150 mL in an adult), the apparatus dead space added by the circuit beyond the Y-piece, catheter mount and filter, and alveolar dead space from ventilated but poorly perfused alveoli, which rises in pulmonary embolism, low cardiac output, hypovolaemia and overdistension.

Two practical consequences follow. First, reducing tidal volume increases the proportion of each breath wasted on dead space, so lung-protective ventilation almost always requires a higher respiratory rate. Second, for a stable patient the rate needed to reach a target PaCO2 can be estimated: new rate ≈ current rate × current PaCO2 ÷ target PaCO2. Carbon dioxide production rises with fever, sepsis, shivering, overfeeding with carbohydrate and burns, and the ventilation required rises with it.`
        },
        {
          title: 'Oxygenation, shunt and V/Q mismatch',
          content: `Oxygenation depends on the inspired oxygen fraction (FiO2), the mean airway pressure (which keeps alveoli open) and the matching of ventilation to perfusion. The alveolar gas equation gives the expected alveolar oxygen tension:

PAO2 = FiO2 × (barometric pressure − water vapour pressure) − PaCO2 ÷ 0.8

At sea level breathing air with a normal PaCO2 of 5.3 kPa this is roughly 13.3 kPa (100 mmHg). The alveolar–arterial (A–a) gradient is normally small and widens with age.

The causes of hypoxaemia are hypoventilation, low inspired oxygen (altitude), ventilation–perfusion (V/Q) mismatch, true shunt and diffusion impairment. V/Q mismatch responds well to increasing FiO2. True shunt, perfusion of alveoli that are completely collapsed or flooded, responds poorly to oxygen because the shunted blood never meets the inspired gas; it responds instead to recruiting those alveoli with PEEP and mean airway pressure, to prone positioning, or to treating the cause. This is why the ARDS patient whose SpO2 barely changes as FiO2 is raised from 0.6 to 1.0 needs more PEEP or proning rather than more oxygen.

The **PaO2/FiO2 ratio** (P/F ratio) is the standard bedside index of oxygenation. A PaO2 of 12 kPa (90 mmHg) on FiO2 0.5 gives a ratio of 180 mmHg (24 kPa). Where blood gases are unavailable, the SpO2/FiO2 ratio is a validated surrogate when SpO2 is 97% or less.`
        },
        {
          title: 'Cardiopulmonary interactions',
          content: `In spontaneous breathing, inspiration lowers intrathoracic pressure and draws venous blood into the chest. Positive pressure ventilation does the opposite: it raises intrathoracic pressure, which reduces venous return and right ventricular preload, and high alveolar pressures increase pulmonary vascular resistance and right ventricular afterload. The left ventricle, in contrast, benefits from positive pressure because its afterload falls.

The net effect depends on volume status and ventricular function. The hypovolaemic surgical patient (bleeding trauma, peritonitis, burns, bowel obstruction) commonly becomes profoundly hypotensive immediately after intubation and the start of positive pressure ventilation, especially when induction drugs have also abolished sympathetic tone. The patient in left ventricular failure with pulmonary oedema, by contrast, often improves with CPAP or PEEP. Large swings in arterial pressure with each ventilator breath suggest that the patient is likely to respond to fluid.`
        }
      ]
    },
    {
      title: 'Respiratory Failure: Classification and Causes',
      content: `Classifying respiratory failure guides both the choice of support and the search for a cause. The classic division is into hypoxaemic (type 1) and hypercapnic (type 2) failure; many clinicians add perioperative (type 3) failure from atelectasis and shock-related (type 4) failure from hypoperfusion of the respiratory muscles, which are particularly relevant to surgical patients.

| Type | Mechanism | Blood gas | Typical surgical causes | Usual support |
|---|---|---|---|---|
| Type 1 (hypoxaemic) | V/Q mismatch, shunt | Low PaO2, normal or low PaCO2 | Pneumonia, aspiration, ARDS from sepsis or pancreatitis, pulmonary oedema, pulmonary embolism, fat embolism | Oxygen, HFNO, CPAP, PEEP |
| Type 2 (hypercapnic) | Alveolar hypoventilation | High PaCO2, low pH, low PaO2 | Opioid excess, head injury, high spinal injury, flail chest, COPD exacerbation, neuromuscular blockade residue | NIV or invasive ventilation |
| Type 3 (perioperative) | Atelectasis, reduced FRC | Low PaO2, often mild | Upper abdominal and thoracic incisions, obesity, pain limiting cough, abdominal distension | Analgesia, physiotherapy, CPAP |
| Type 4 (shock) | Respiratory muscle hypoperfusion | Variable, with metabolic acidosis | Septic or haemorrhagic shock, major burns | Ventilation to unload muscles while shock is treated |

### Acute versus chronic hypercapnia

Acute hypercapnia produces acidaemia because the kidneys have not had time to retain bicarbonate: as a rough guide, the pH falls by about 0.08 for every 1.3 kPa (10 mmHg) rise in PaCO2. In chronic hypercapnia the bicarbonate is raised and the pH falls by only about 0.03 per 10 mmHg. A patient with a high PaCO2, a near-normal pH and a high bicarbonate has chronic disease; an acute-on-chronic picture shows a high bicarbonate with an inappropriately low pH. This distinction matters when deciding on NIV and when setting targets: ventilating a chronic retainer to a "normal" PaCO2 produces a severe metabolic alkalosis and makes weaning harder.

### Surgical patients at particular risk

Postoperative pulmonary complications are common after upper abdominal, thoracic, emergency and prolonged surgery, in smokers, the elderly, the obese, patients with obstructive sleep apnoea, malnutrition or chronic lung disease, and after large-volume fluid resuscitation. Inadequate analgesia after a laparotomy or rib fractures leads to shallow breathing, retained secretions, atelectasis and pneumonia, which is one reason good epidural, regional or multimodal analgesia is a respiratory intervention as much as a comfort measure.`,
      subsections: [
        {
          title: 'Reading a blood gas on the ventilator',
          content: `A structured approach avoids errors:

1. Look at the oxygenation: PaO2 in relation to the FiO2 (calculate the P/F ratio) and the PEEP.
2. Look at the pH: acidaemia or alkalaemia.
3. Identify the primary process: respiratory (PaCO2) or metabolic (bicarbonate, base excess).
4. Check compensation and look for a mixed disorder.
5. Calculate the anion gap if there is a metabolic acidosis, and check the lactate.
6. Relate the findings to the ventilator settings and the clinical picture before changing anything.

For example, a patient on FiO2 0.6 with PEEP 10 cmH2O has a PaO2 of 9 kPa (68 mmHg), PaCO2 of 7.5 kPa (56 mmHg), pH 7.28 and bicarbonate of 26 mmol/L. The P/F ratio is about 113 mmHg, consistent with moderate ARDS if the other criteria are met, and there is an acute respiratory acidosis that is acceptable in a lung-protective strategy as long as the pH stays above about 7.20 and there is no raised intracranial pressure.`
        }
      ]
    },
    {
      title: 'Securing the Airway and Starting Ventilation',
      content: `Intubation of the critically ill surgical patient is one of the most dangerous procedures performed in the hospital. Physiological reserve is low, the stomach is often full, the airway may be distorted by burns, trauma or infection, and induction drugs combined with positive pressure can precipitate cardiovascular collapse. The surgical resident is often the person who first recognises the need, prepares the patient and assists the anaesthetist; in some hospitals, out of hours, the resident may have to act alone until help arrives.`,
      subsections: [
        {
          title: 'Preparation before induction',
          content: `- Call for experienced help early and agree a plan, including a failed-intubation plan (supraglottic airway, then front-of-neck access)
- Check equipment: suction, two working laryngoscopes, bougie, a range of tubes, supraglottic airways, a scalpel cricothyroidotomy set, and a tested ventilator or self-inflating bag with PEEP valve
- Ensure reliable intravenous access, monitoring (ECG, non-invasive blood pressure, SpO2) and, wherever available, waveform capnography
- Preoxygenate for at least 3 minutes with a tight-fitting mask, ideally with the head up 20–30°; consider NIV or high-flow nasal oxygen for preoxygenation and apnoeic oxygenation in hypoxaemic patients
- Optimise haemodynamics: give a fluid bolus where appropriate and have a vasopressor drawn up (for example dilute adrenaline or a metaraminol or ephedrine bolus, according to local practice)
- Decompress the stomach with a nasogastric tube in bowel obstruction where feasible, accepting that this does not empty the stomach completely`
        },
        {
          title: 'Rapid sequence induction drugs',
          content: `Rapid sequence induction is the default for emergency surgical patients. Doses are reduced in the elderly and in shock, and the choice depends on local practice and availability.

| Drug | Typical IV dose | Notes |
|---|---|---|
| Ketamine | 1–2 mg/kg | Preserves blood pressure and airway reflexes better than most agents; widely available and useful in shock and burns |
| Propofol | 1–2.5 mg/kg (much less in shock) | Marked hypotension in hypovolaemia |
| Etomidate | 0.3 mg/kg | Haemodynamically stable; single dose causes transient adrenal suppression |
| Thiopentone | 3–5 mg/kg | Classic RSI agent; hypotension, extravasation injury |
| Suxamethonium | 1–1.5 mg/kg | Fast onset and offset; avoid in hyperkalaemia and from about 24–48 hours after major burns, crush or denervation injury until recovery (often many months) |
| Rocuronium | 1–1.2 mg/kg | Rapid onset at this dose; reversible with sugammadex where available |

Cricoid pressure remains widely taught in West Africa and elsewhere, but its benefit is debated and it should be released if it impedes laryngoscopy or ventilation.`
        },
        {
          title: 'Confirming and securing the tube',
          content: `The only reliable confirmation of tracheal placement is a sustained capnography trace over several breaths; "no trace, wrong place" is a universal rule, including in cardiac arrest, where a low but present trace is usually seen. Auscultation of both axillae and the epigastrium, chest movement and misting of the tube are supportive but can mislead.

In adults the tube tip should lie about 3–5 cm above the carina; a common starting point is 21 cm at the teeth in women and 23 cm in men. A chest radiograph confirms position and excludes endobronchial intubation, which is commonly right-sided because the right main bronchus is shorter, wider and more vertical. The cuff pressure should be kept at about 20–30 cmH2O: lower pressures allow microaspiration, and higher pressures impair tracheal mucosal perfusion and cause ischaemic injury, stenosis or tracheo-oesophageal fistula. In burns of the face the tube should never be cut short, because facial and airway oedema will increase over the next 24–48 hours.`
        },
        {
          title: 'Post-intubation hypotension',
          content: `Hypotension after intubation is common and should be anticipated. Causes include loss of sympathetic drive from induction drugs, reduced venous return from positive pressure, hypovolaemia, auto-PEEP from overenthusiastic bagging of an obstructed patient, and tension pneumothorax. Management is to reduce the rate and tidal volume of manual or ventilator breaths, give fluid if the patient is volume-responsive, start a vasopressor, and actively exclude tension pneumothorax and gas trapping. Briefly disconnecting the patient from the ventilator to allow trapped gas to escape is both diagnostic and therapeutic when auto-PEEP is suspected.`
        }
      ]
    },
    {
      title: 'Ventilator Breaths and Modes',
      content: `Ventilator terminology varies between manufacturers, which confuses trainees. It becomes simple if every breath is described by three questions: what starts the breath (the **trigger**), what is controlled during inspiration (the **target** or control variable), and what ends inspiration (the **cycle**).

- Trigger: time (the machine delivers a breath at a set rate) or patient effort, detected as a fall in pressure or, more commonly now, a change in flow
- Target: volume (a set tidal volume is delivered at a set flow) or pressure (a set inspiratory pressure is applied and the volume depends on compliance, resistance and effort)
- Cycle: time (a set inspiratory time), volume, or flow (inspiration ends when flow falls to a set percentage of its peak, as in pressure support)

Breaths are **mandatory** when the machine controls their timing or size, and **spontaneous** when the patient both triggers and cycles them. A **mode** is the pattern in which mandatory and spontaneous breaths are combined.`,
      subsections: [
        {
          title: 'Comparison of the common modes',
          content: `| Mode | Trigger | Target | Cycle | Main advantage | Main drawback |
|---|---|---|---|---|---|
| Volume assist-control (VC, CMV) | Time or patient | Volume, set flow | Volume or time | Guaranteed tidal volume and minute ventilation | Airway pressure rises if compliance falls; flow may not match demand |
| Pressure assist-control (PC) | Time or patient | Pressure | Time | Limits peak pressure; decelerating flow may improve distribution | Tidal volume falls if compliance falls or resistance rises |
| Pressure-regulated volume control (PRVC and similar) | Time or patient | Pressure adjusted to reach a target volume | Time | Combines a volume target with decelerating flow | Can reduce support when the patient breathes hard |
| SIMV | Time or patient | Volume or pressure for mandatory breaths | Volume or time | Allows spontaneous breaths between mandatory breaths | Spontaneous breaths may be unsupported; not a better weaning mode |
| Pressure support (PSV) | Patient only | Pressure | Flow | Comfortable, patient sets rate and pattern; used for weaning | No backup rate unless apnoea ventilation is set |
| CPAP | Patient only | Constant airway pressure | Not applicable | Maintains recruitment, used in weaning and in NIV | Gives no inspiratory assistance on its own |

In **assist-control** modes every breath, whether triggered by the machine or the patient, is a full mandatory breath. A patient breathing at 30 per minute on assist-control will receive 30 full breaths, which can cause hyperventilation and gas trapping; this needs sedation, analgesia or a change of mode rather than a lower set rate, which would have no effect.`
        },
        {
          title: 'Volume control in practice',
          content: `In volume control the clinician sets the tidal volume, rate, inspiratory flow (or inspiratory time) and flow pattern, PEEP and FiO2. Because tidal volume is fixed, airway pressure is the dependent variable and becomes the monitor of the lung: a rise in pressure means the lung has become stiffer or the airway more obstructed. Volume control is the mode used in the landmark ARDS Network trial and remains a good default for the sedated, paralysed or newly intubated patient, because the plateau and driving pressures can be measured directly with an inspiratory hold.

The main risk is that a fixed volume pushed into a lung whose compliance has suddenly fallen (a pneumothorax, a mucus plug causing lobar collapse, endobronchial migration of the tube) generates high pressures. The high-pressure alarm limit, usually set around 10 cmH2O above the usual peak, protects the patient by ending the breath.`
        },
        {
          title: 'Pressure control and pressure support',
          content: `In pressure control the clinician sets the inspiratory pressure above PEEP, the inspiratory time, rate, PEEP and FiO2. The delivered tidal volume is the dependent variable and must be monitored, with low and high tidal volume and minute volume alarms set. Peak and plateau pressures are approximately equal at the end of a long enough inspiration, so pressure control intrinsically limits the alveolar pressure. However, pressure control does not by itself protect the lung: if the patient makes strong inspiratory efforts, the transpulmonary pressure and tidal volume may still be large.

**Pressure support** is a spontaneous mode: every breath is triggered by the patient, supported with a set pressure, and cycled off when inspiratory flow falls to a set fraction (often 25%) of peak flow. The patient therefore controls the rate, tidal volume and inspiratory time. It is the most widely used weaning mode. A pressure support of 5–8 cmH2O above PEEP is roughly sufficient to overcome the resistance of the endotracheal tube and circuit, which is why it is used for spontaneous breathing trials.`
        },
        {
          title: 'Other modes the resident may meet',
          content: `- **Airway pressure release ventilation (APRV)**: a high continuous pressure with brief releases, allowing spontaneous breathing throughout; used as a rescue in some units, but without convincing outcome benefit over conventional protective ventilation
- **High-frequency oscillatory ventilation (HFOV)**: very small tidal volumes at very high rates; two large trials in adult ARDS (OSCILLATE and OSCAR) showed no benefit and, in OSCILLATE, possible harm, so it is now rarely used in adults, although it remains in use in neonatal and paediatric practice
- **Proportional assist ventilation and neurally adjusted ventilatory assist (NAVA)**: support proportional to the patient's effort or diaphragmatic electrical activity; promising for synchrony but not widely available in Nigerian units
- **Automated weaning modes** of various brand names, which adjust pressure support to keep the patient within a target zone`
        }
      ]
    },
    {
      title: 'Initial Settings and Titration',
      content: `The first settings after intubation should be deliberate, written down and reviewed within 30–60 minutes with a blood gas. A safe default in an adult without a specific indication for another strategy is volume or pressure assist-control with lung-protective settings.

### Predicted body weight

Tidal volume is always calculated from **predicted (ideal) body weight**, not actual weight, because lung size relates to height and sex, not to fat or oedema. The ARDS Network formulas are:

- Men: predicted body weight (kg) = 50 + 0.91 × (height in cm − 152.4)
- Women: predicted body weight (kg) = 45.5 + 0.91 × (height in cm − 152.4)

A woman of 160 cm therefore has a predicted body weight of about 52 kg, whatever her actual weight, and 6 mL/kg is about 310 mL. Setting tidal volume by actual weight in an obese patient delivers a dangerously large breath to normal-sized lungs. Measure height (or estimate it from ulna length or knee height in the bedbound patient) and record predicted body weight on the ventilator chart.`,
      subsections: [
        {
          title: 'A practical set of starting settings',
          content: `| Setting | Usual starting value | Comment |
|---|---|---|
| Mode | Volume or pressure assist-control | Switch to pressure support when the patient breathes reliably |
| Tidal volume | 6–8 mL/kg predicted body weight | 6 mL/kg in ARDS; never routinely above 8 mL/kg |
| Respiratory rate | 14–20 breaths/min | Higher (up to about 35) in ARDS and metabolic acidosis; lower in obstructive disease |
| PEEP | 5 cmH2O | Higher in ARDS, obesity and pneumoperitoneum, guided by PEEP/FiO2 table |
| FiO2 | 1.0 immediately after intubation | Reduce promptly to the lowest value achieving the SpO2 target |
| Inspiratory time / I:E ratio | About 1 second; I:E 1:2 | 1:3 to 1:5 in asthma and COPD |
| Trigger sensitivity | Flow trigger 1–3 L/min | Too sensitive causes auto-triggering; too insensitive increases effort |
| Plateau pressure limit | 30 cmH2O or less | Check with an inspiratory hold |
| Driving pressure | Ideally 15 cmH2O or less | Plateau minus PEEP |

These values are a starting point, not a prescription; the patient's response and the underlying disease determine subsequent adjustments.`
        },
        {
          title: 'Adjusting oxygenation',
          content: `Oxygenation is controlled mainly by FiO2 and mean airway pressure, of which PEEP is the main determinant. Other contributors are inspiratory time and the I:E ratio.

1. Start at FiO2 1.0 and reduce in steps while watching SpO2.
2. If FiO2 above 0.5–0.6 is needed, increase PEEP in steps of 2 cmH2O, watching blood pressure, plateau pressure and SpO2.
3. Treat the cause: drain a pneumothorax or large effusion, clear secretions, reposition the tube, treat pulmonary oedema with diuresis where blood pressure permits.
4. In moderate to severe ARDS, use the PEEP/FiO2 table, consider neuromuscular blockade and prone positioning.

Prolonged exposure to FiO2 above about 0.6 is undesirable because of absorption atelectasis and oxygen toxicity, but hypoxaemia is never acceptable in order to avoid oxygen; the priority is always adequate oxygen delivery.`
        },
        {
          title: 'Adjusting carbon dioxide clearance',
          content: `Carbon dioxide is controlled by minute ventilation, the product of tidal volume and rate, and by dead space.

- To lower PaCO2, increase the rate first, then the tidal volume if plateau and driving pressure allow
- Check that the expiratory time is long enough, especially in obstructive disease; increasing the rate shortens expiration and can paradoxically raise PaCO2 by causing gas trapping
- Remove unnecessary apparatus dead space (long catheter mounts, extra connectors) in patients on small tidal volumes
- Treat increased CO2 production from fever, shivering and excessive carbohydrate feeding

In most patients a mild respiratory acidosis is acceptable (**permissive hypercapnia**) in order to keep plateau and driving pressures low. The main exceptions are raised intracranial pressure, severe pulmonary hypertension or right ventricular failure, and some cardiac arrhythmias, where hypercapnia is harmful.`
        }
      ]
    },
    {
      title: 'Monitoring the Ventilated Patient',
      content: `Monitoring combines clinical examination, ventilator measurements, gas exchange and imaging. A ventilator review should be part of every surgical ward round on a ventilated patient, not left to the anaesthetist.

### The daily ventilator review

- Clinical: chest movement and symmetry, air entry, added sounds, tube position at the teeth, cuff leak, secretion volume and character, patient comfort and synchrony
- Settings: mode, set and measured tidal volume in mL/kg predicted body weight, rate, PEEP, FiO2, pressure support
- Mechanics: peak pressure, plateau pressure, driving pressure, auto-PEEP, compliance
- Gas exchange: SpO2, blood gas with P/F ratio, end-tidal CO2 trend
- Haemodynamics: blood pressure, vasopressor requirement, fluid balance
- Bundle items: head elevation, sedation level and target, sedation hold, spontaneous breathing trial readiness, thromboprophylaxis, stress ulcer prophylaxis where indicated, nutrition, glucose control, cuff pressure`,
      subsections: [
        {
          title: 'Peak, plateau and driving pressure',
          content: `During a volume-controlled breath with constant flow, airway pressure rises to a **peak** at the end of inspiration. If the ventilator then holds the breath for 0.5–1 second with no flow (an inspiratory pause or hold), the pressure falls to a **plateau**, which approximates the alveolar pressure because flow-dependent resistive pressure disappears.

- Peak pressure = resistive pressure + elastic pressure + PEEP
- Plateau pressure = elastic pressure + PEEP
- Peak minus plateau reflects resistance (normally less than about 10 cmH2O)
- **Driving pressure** = plateau pressure − PEEP = tidal volume ÷ respiratory system compliance

Driving pressure scales the tidal volume to the size of the functional, aerated lung (the "baby lung" of ARDS). In a large secondary analysis of ARDS trials (Amato and colleagues, 2015), driving pressure was the ventilation variable most strongly associated with survival, and a driving pressure above about 15 cmH2O was associated with higher mortality. Plateau pressure should be kept at 30 cmH2O or less; in patients with a stiff chest wall (obesity, abdominal hypertension, chest burns) a higher plateau may be tolerated because the transpulmonary pressure is lower, but this judgement belongs to the senior team, ideally with oesophageal pressure measurement.`
        },
        {
          title: 'Localising a pressure problem',
          content: `| Finding | Mechanism | Causes to look for |
|---|---|---|
| Peak rises, plateau unchanged | Increased resistance | Kinked or bitten tube, secretions, mucus plug in the tube, bronchospasm, wet filter, small tube |
| Peak and plateau both rise | Reduced compliance | Pneumothorax, endobronchial intubation, lobar collapse, pulmonary oedema, ARDS progression, abdominal distension, chest wall burn eschar, patient fighting the ventilator |
| Peak and plateau both fall, low tidal volume | Leak or disconnection | Circuit disconnection, cuff leak, tube displaced into the pharynx, bronchopleural fistula, chest drain air leak |
| Total PEEP higher than set PEEP | Gas trapping | Asthma, COPD, high rate, long inspiratory time, high minute ventilation |

This table is the core of answering a high-pressure alarm safely and is a frequent viva question.`
        },
        {
          title: 'Basic waveforms',
          content: `Most ventilators display pressure, flow and volume against time.

- In volume control with constant flow, the flow trace is square in inspiration, and the pressure trace rises steadily to a peak, falling to a plateau during an inspiratory hold
- In pressure control, the pressure trace is square, and inspiratory flow is high at first and decelerates as the lung fills
- Normal expiratory flow is a negative deflection that returns smoothly to zero before the next breath
- **Auto-PEEP** is shown by expiratory flow that has not returned to zero when the next breath starts; it is quantified with an end-expiratory hold, which reveals total PEEP
- A "scooped out" pressure trace in volume control suggests the patient is pulling harder than the set flow, a form of flow starvation
- A saw-tooth pattern on the expiratory flow trace suggests secretions or water in the circuit
- Deflections in flow or pressure that do not lead to a breath indicate **ineffective triggering**, common with auto-PEEP and excessive pressure support

**Patient–ventilator asynchrony** (ineffective efforts, double triggering, auto-triggering, flow starvation) increases discomfort, work of breathing, sedation requirements and duration of ventilation. The first steps are to treat pain and distress, match the settings to the patient's demand, and address gas trapping, before increasing sedation.`
        },
        {
          title: 'Capnography, oximetry and imaging',
          content: `Continuous waveform capnography confirms tube position, detects disconnection and accidental extubation instantly, and trends ventilation. The end-tidal CO2 is normally a little below the PaCO2; the gap widens with increased dead space (low cardiac output, pulmonary embolism, hypovolaemia, overdistension), so end-tidal CO2 should be calibrated against a blood gas. A sudden fall in end-tidal CO2 with hypotension suggests a fall in cardiac output, massive pulmonary embolism or impending arrest.

Pulse oximetry is less accurate at low saturations, with poor peripheral perfusion, and in carbon monoxide poisoning, when the SpO2 is falsely normal. There is also evidence that oximeters can overestimate saturation in patients with darker skin pigmentation, which is relevant to most patients in Nigerian practice: a borderline SpO2 should be checked with a blood gas where possible.

A daily chest radiograph is no longer recommended routinely, but a film is needed after intubation, after central line or chest drain insertion, and when the clinical picture changes. Point-of-care lung ultrasound is increasingly available and detects pneumothorax (absent lung sliding, lung point), consolidation, effusion and interstitial oedema (B-lines) quickly at the bedside.`
        }
      ]
    },
    {
      title: 'Alarms and the Acutely Deteriorating Patient',
      content: `The most important skill for the surgical resident on call is the safe response to a ventilated patient who suddenly desaturates, becomes hypotensive or triggers a high-pressure alarm. The approach is the same whatever the cause.

1. Call for help and look at the patient, not just the monitor.
2. Increase FiO2 to 1.0.
3. If the cause is not immediately obvious, or the patient is deteriorating, disconnect from the ventilator and hand-ventilate with a self-inflating bag and 100% oxygen, which removes the ventilator from the equation and allows you to feel compliance.
4. Work through the DOPES mnemonic.
5. Re-examine, obtain a blood gas and a chest radiograph or ultrasound once the patient is stabilised.`,
      subsections: [
        {
          title: 'The DOPES mnemonic',
          content: `| Letter | Problem | Check and act |
|---|---|---|
| D | Displacement of the tube | Capnography trace, tube length at teeth, air entry, voice or cuff leak; re-intubate if displaced, recognise right main bronchus intubation and withdraw |
| O | Obstruction | Pass a suction catheter; if it does not pass, the tube is blocked or kinked; change the tube if it cannot be cleared; consider bronchospasm |
| P | Pneumothorax | Unilateral reduced air entry, hyper-resonance, tracheal deviation, hypotension, raised airway pressures; needle or finger thoracostomy then chest drain for tension |
| E | Equipment failure | Disconnection, oxygen supply failure, circuit leak, ventilator or power failure; bag with oxygen from a separate cylinder |
| S | Stacked breaths (auto-PEEP) | Hypotension and high pressures in obstructive disease; disconnect briefly to allow exhalation, then reduce rate and tidal volume and lengthen expiratory time |

Other causes not captured by the mnemonic include massive pulmonary embolism, acute pulmonary oedema, mucus plugging with lobar collapse, worsening ARDS or pneumonia, cardiac arrhythmia and sedation failure with agitation.`
        },
        {
          title: 'Tension pneumothorax on the ventilator',
          content: `Positive pressure ventilation converts a small pneumothorax into a tension pneumothorax quickly, because air is driven into the pleural space with every breath. The ventilated trauma patient with rib fractures, the patient after central venous cannulation, and the ARDS patient on high pressures are at particular risk. Signs are rising airway pressures, falling tidal volumes in pressure modes, hypoxaemia, hypotension, unilateral reduced breath sounds and chest movement, surgical emphysema and, late, tracheal deviation.

Tension pneumothorax is a clinical diagnosis and should be decompressed before imaging. In the ventilated patient a finger (simple) thoracostomy through the fourth or fifth intercostal space just anterior to the mid-axillary line is quick and reliable, followed by a formal chest drain. Needle decompression in the second intercostal space in the mid-clavicular line often fails in adults with thick chest walls; current ATLS guidance favours the fourth or fifth intercostal space at the anterior or mid-axillary line for needle decompression in adults.`
        },
        {
          title: 'Accidental extubation and blocked tubes',
          content: `Unplanned extubation occurs during turning, transfer, agitation and inadequate sedation, and with poorly secured tubes. Many patients who self-extubate during weaning do not need re-intubation, but those on high support do. The response is to support with bag-mask ventilation and oxygen, assess the need for re-intubation, and summon an experienced airway operator; never try to push a partially displaced tube back blindly.

Tube blockage with thick secretions or blood is a particular risk when humidification is inadequate, which is common where heated humidifiers are unavailable or heat-moisture exchangers are not changed. A suction catheter that will not pass is the key sign; if saline instillation and suction fail, the tube must be changed, ideally over a tube exchanger by an experienced operator.`
        }
      ]
    },
    {
      title: 'Lung-Protective Ventilation and ARDS',
      content: `**Ventilator-induced lung injury** (VILI) is damage to the lung caused by mechanical ventilation itself. Its mechanisms are **volutrauma** (overdistension of alveoli by large volumes), **barotrauma** (air leak from high transpulmonary pressure: pneumothorax, pneumomediastinum, surgical emphysema), **atelectrauma** (repeated opening and closing of unstable alveoli at low end-expiratory volume) and **biotrauma** (release of inflammatory mediators from injured lung into the circulation, contributing to multi-organ failure). The injured lung is particularly vulnerable because only a fraction of it is aerated, so a "normal" tidal volume is delivered to a much smaller functional lung.

The ARDS Network trial published in 2000 compared a tidal volume of 6 mL/kg predicted body weight with a plateau pressure limit of 30 cmH2O against 12 mL/kg with a limit of 50 cmH2O. Mortality fell from 39.8% to 31.0%, and this remains the foundation of modern ventilation in ARDS and, by extension, in all ventilated patients.`,
      subsections: [
        {
          title: 'Defining ARDS: the Berlin definition',
          content: `ARDS is an acute, diffuse, inflammatory lung injury causing increased pulmonary vascular permeability, increased lung weight and loss of aerated tissue. The Berlin definition (2012) requires:

- Timing: within 1 week of a known clinical insult or new or worsening respiratory symptoms
- Chest imaging: bilateral opacities not fully explained by effusions, collapse or nodules
- Origin of oedema: respiratory failure not fully explained by cardiac failure or fluid overload (objective assessment such as echocardiography if there is no risk factor)
- Oxygenation measured with PEEP or CPAP of at least 5 cmH2O

| Severity | PaO2/FiO2 (mmHg) | Mortality in the derivation cohort |
|---|---|---|
| Mild | 200–300 | About 27% |
| Moderate | 100–200 | About 32% |
| Severe | 100 or less | About 45% |

The Kigali modification, developed in Rwanda for settings without blood gases or routine PEEP, uses an SpO2/FiO2 ratio of 315 or less (with SpO2 of 97% or less), does not require PEEP, and accepts lung ultrasound as imaging. A newer global definition published in 2024 extends the definition to patients on high-flow nasal oxygen and incorporates SpO2/FiO2 and ultrasound, recognising the needs of resource-limited settings.`
        },
        {
          title: 'Causes of ARDS in surgical patients',
          content: `| Direct (pulmonary) causes | Indirect (extrapulmonary) causes |
|---|---|
| Pneumonia, including postoperative and ventilator-associated | Sepsis from peritonitis, abscess, necrotising soft tissue infection |
| Aspiration of gastric contents | Severe acute pancreatitis |
| Pulmonary contusion | Major trauma with shock and massive transfusion |
| Inhalation injury in burns | Major burns |
| Near-drowning | Transfusion-related acute lung injury (TRALI) |
| Fat embolism after long bone fracture | Prolonged cardiopulmonary bypass, drug reactions |

Typhoid ileal perforation with generalised peritonitis, delayed presentation of perforated peptic ulcer, strangulated bowel, necrotising fasciitis and major burns are common surgical triggers of ARDS in West African practice. Source control is the most important "ventilation" intervention for these patients: the ventilator only supports the lungs while the surgeon removes the cause.`
        },
        {
          title: 'The protective ventilation bundle',
          content: `1. Tidal volume 6 mL/kg predicted body weight (range 4–8 mL/kg), reduced towards 4 mL/kg if the plateau pressure exceeds 30 cmH2O.
2. Plateau pressure 30 cmH2O or less, checked at least every 4 hours and after every change.
3. Driving pressure as low as possible, ideally 15 cmH2O or less.
4. Respiratory rate increased up to about 35 per minute to maintain pH, watching for auto-PEEP.
5. PEEP set with a PEEP/FiO2 table or individualised by an experienced clinician.
6. Oxygenation targets of PaO2 7.3–10.7 kPa (55–80 mmHg) or SpO2 88–95%, as in the ARDS Network protocol.
7. Permissive hypercapnia, accepting pH down to about 7.20–7.25 if there is no contraindication.
8. A conservative fluid strategy once shock has resolved.
9. Prone positioning for at least 12–16 hours a day in moderate to severe ARDS with P/F below 150 mmHg.
10. Consideration of short-term neuromuscular blockade in severe ARDS with dyssynchrony.`
        },
        {
          title: 'Setting PEEP',
          content: `PEEP prevents end-expiratory collapse, recruits alveoli, reduces shunt and allows a lower FiO2; too much PEEP overdistends aerated lung, raises dead space and reduces cardiac output. The ARDS Network lower PEEP/FiO2 table is widely used:

| FiO2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1.0 |
|---|---|---|---|---|---|---|---|---|
| PEEP (cmH2O) | 5 | 5–8 | 8–10 | 10 | 10–14 | 14 | 14–18 | 18–24 |

Trials comparing higher with lower PEEP strategies have not shown a clear overall mortality benefit, although a meta-analysis suggested benefit with higher PEEP in moderate to severe ARDS. Aggressive lung recruitment manoeuvres with very high pressures were associated with increased mortality in a large trial (ART, 2017) and are not recommended routinely. Guidelines therefore differ in detail; the common ground is to use a table or a careful individualised method, and to judge the response by oxygenation, compliance, driving pressure and blood pressure.`
        },
        {
          title: 'Prone positioning and rescue therapies',
          content: `Prone positioning improves the matching of ventilation and perfusion, recruits the dorsal lung, makes lung stress more homogeneous and helps drain secretions. The PROSEVA trial (2013) studied patients with P/F below 150 mmHg on FiO2 0.6 or more and PEEP of at least 5 cmH2O, proned for at least 16 hours a day, and found 28-day mortality of 16.0% compared with 32.8% in the supine group. Proning requires a trained team of at least four or five people, careful protection of the tube, lines, eyes, face, breasts, genitals and pressure points, and is relatively contraindicated after recent sternotomy, with an open abdomen, unstable spine or pelvic fractures and raised intracranial pressure. Pressure injuries to the face are a recognised complication, which plastic surgeons are often asked to manage.

Neuromuscular blockade (for example cisatracurium infusion for 48 hours) reduced mortality in one trial (ACURASYS, 2010), but a larger later trial (ROSE, 2019) found no benefit, so it is now reserved for severe hypoxaemia with dyssynchrony or high plateau pressures despite deep sedation. Extracorporeal membrane oxygenation (ECMO) is a rescue therapy in selected severe ARDS in specialised centres and is largely unavailable in Nigeria. Inhaled nitric oxide improves oxygenation transiently without improving survival. Corticosteroids have a role in some forms of ARDS but recommendations differ between guidelines and depend on the cause.`
        }
      ]
    },
    {
      title: 'Ventilation in Specific Surgical Conditions',
      content: `The principles above apply to all ventilated patients, but several surgical conditions require specific modifications. Recognising these is a common examination theme because they test whether the candidate understands the physiology rather than memorising a single set of numbers.`,
      subsections: [
        {
          title: 'Traumatic brain injury',
          content: `After severe traumatic brain injury the aims are to prevent secondary brain injury from hypoxia, hypotension and changes in cerebral blood flow. Cerebral blood flow varies with PaCO2: hypercapnia causes vasodilatation and raises intracranial pressure, while hypocapnia causes vasoconstriction and can reduce cerebral blood flow to ischaemic levels.

- Intubate patients with a GCS of 8 or less, those who cannot protect the airway, and those with deteriorating consciousness or seizures, ideally with manual in-line stabilisation of the cervical spine
- Avoid hypoxaemia (keep PaO2 above about 10–13 kPa, according to local protocol) and hypotension
- Aim for normocapnia, a PaCO2 of about 4.5–5.3 kPa (35–40 mmHg) according to local protocol; permissive hypercapnia is contraindicated
- Prophylactic hyperventilation is not recommended; brief hyperventilation is reserved as a temporising measure for signs of herniation while definitive treatment such as evacuation of a haematoma is arranged
- Nurse 30° head-up with the neck in neutral and tube ties loose enough not to obstruct jugular venous drainage
- Moderate PEEP can usually be used safely if blood pressure is maintained`
        },
        {
          title: 'Chest trauma and bronchopleural fistula',
          content: `Patients with flail chest and pulmonary contusion often need ventilation, either for gas exchange or because pain prevents effective breathing. Positive pressure provides "internal pneumatic stabilisation" of the flail segment, but modern practice emphasises excellent analgesia (epidural, paravertebral, serratus anterior or erector spinae blocks) and, in selected patients, surgical rib fixation to avoid or shorten ventilation. Contused lung behaves like ARDS and should be ventilated protectively.

Any patient with rib fractures or a known pneumothorax who is about to receive positive pressure ventilation, particularly before transfer or a long operation, should have a chest drain inserted first or be watched very closely, because tension can develop quickly.

A **bronchopleural fistula** (after lung resection, trauma or necrotising pneumonia) leaks part of each breath through the chest drain. The aim is to minimise the pressure gradient across the fistula: use the lowest tidal volume, PEEP, inspiratory time and plateau pressure that maintain acceptable gas exchange, avoid excessive suction on the drain, and allow spontaneous breathing as early as possible. Large leaks may need independent lung ventilation with a double-lumen tube, or surgical or bronchoscopic closure.`
        },
        {
          title: 'Burns and inhalation injury',
          content: `For the plastic surgeon this is one of the most important applications of airway and ventilator knowledge.

- Early intubation is indicated for stridor, hoarseness, deep facial or full-thickness neck burns, burns inside the mouth, soot in the airway with respiratory distress, depressed consciousness, and large burns that need extensive fluid resuscitation and transfer, because airway oedema peaks over 24–48 hours and later intubation may be impossible
- Use a large tube (ideally 8.0 mm or larger in adults) to allow bronchoscopy and clearance of casts and secretions, and do not cut it
- Give 100% oxygen to all patients with suspected carbon monoxide poisoning until carboxyhaemoglobin is low, recognising that SpO2 is falsely normal; consider cyanide toxicity in enclosed-space fires with persistent lactic acidosis
- Circumferential full-thickness burns of the chest and upper abdomen restrict chest wall movement, reduce compliance and raise airway pressures; escharotomy along the anterior axillary lines, joined across the costal margin, is an emergency ventilatory intervention
- Inhalation injury causes bronchial casts, bronchospasm and later pneumonia and ARDS; protective ventilation, frequent suction and bronchoscopic toilet are the mainstays
- Suxamethonium is safe in the first hours after a burn but should be avoided from about 24–48 hours onwards, until the burn has healed, because of the risk of fatal hyperkalaemia from proliferating extrajunctional acetylcholine receptors`
        },
        {
          title: 'Laparoscopy and abdominal hypertension',
          content: `A pneumoperitoneum pushes the diaphragm upwards, reduces functional residual capacity and respiratory system compliance, promotes basal atelectasis and adds absorbed carbon dioxide to the body's CO2 load; steep Trendelenburg positioning worsens all of these. Ventilation is adjusted by increasing the rate to clear CO2, using moderate PEEP and keeping tidal volume at about 6–8 mL/kg predicted body weight. A sudden rise in end-tidal CO2 with surgical emphysema suggests extraperitoneal insufflation, and a sudden fall with cardiovascular collapse suggests gas embolism.

**Abdominal compartment syndrome** is defined by the World Society of the Abdominal Compartment Syndrome as a sustained intra-abdominal pressure above 20 mmHg (measured through the bladder) associated with new organ dysfunction. In the ventilated patient it presents with rising airway pressures, falling tidal volumes in pressure modes, oliguria and hypotension after massive resuscitation, damage control surgery, severe pancreatitis or tight abdominal closure. Part of the rise in plateau pressure reflects the stiff abdominal wall rather than the lung. Treatment includes nasogastric and rectal decompression, sedation and sometimes neuromuscular blockade, avoidance of fluid overload, drainage of collections and, when these fail, decompressive laparotomy.`
        },
        {
          title: 'Intraoperative protective ventilation',
          content: `Lung-protective principles apply in the operating theatre as well as in the ICU. In the IMPROVE trial of patients at intermediate to high risk undergoing major abdominal surgery, ventilation with 6–8 mL/kg predicted body weight, PEEP of 6–8 cmH2O and periodic recruitment manoeuvres reduced major postoperative pulmonary and extrapulmonary complications compared with non-protective ventilation using 10–12 mL/kg without PEEP. A later trial (PROVHILO) found that high PEEP (12 cmH2O) with recruitment manoeuvres did not improve outcomes over low PEEP and caused more hypotension. The practical message is low tidal volumes by predicted body weight, moderate PEEP, avoidance of unnecessary high FiO2, and attention to residual neuromuscular blockade at extubation.`
        },
        {
          title: 'Obstructive airway disease',
          content: `In acute severe asthma and COPD exacerbations the main danger is **dynamic hyperinflation**: expiration is slow, the next breath arrives before the lungs have emptied, gas accumulates, and intrinsic PEEP rises. This raises intrathoracic pressure, reduces venous return, causes hypotension and can cause barotrauma and cardiac arrest, particularly in the first minutes after intubation when the patient is bagged vigorously.

- Use a low respiratory rate (often 8–12 per minute) and modest tidal volume (6–8 mL/kg predicted body weight)
- Lengthen expiratory time with an I:E ratio of 1:3 to 1:5 and a high inspiratory flow
- Accept hypercapnia; the priority is avoiding gas trapping, not normalising PaCO2
- Measure auto-PEEP with an expiratory hold and plateau pressure with an inspiratory hold
- Continue bronchodilators through the circuit and treat the cause
- If the patient becomes hypotensive with high pressures, disconnect from the ventilator for 20–30 seconds to allow trapped gas out, then resume at a lower rate`
        }
      ]
    },
    {
      title: 'Sedation, Analgesia and Care Bundles',
      content: `Sedation makes ventilation tolerable, but deep sedation prolongs ventilation, increases delirium, impairs cough, contributes to ventilator-associated pneumonia, and is associated with higher mortality. Modern practice is "analgesia first": treat pain, then add the minimum sedation needed to achieve a defined target, usually a calm, comfortable, rousable patient (for example a Richmond Agitation–Sedation Scale score of 0 to −2), except when deep sedation is specifically required (raised intracranial pressure, severe ARDS with dyssynchrony, proning, neuromuscular blockade).`,
      subsections: [
        {
          title: 'Common agents',
          content: `| Agent | Typical adult infusion | Advantages | Cautions |
|---|---|---|---|
| Fentanyl | 0.5–2 micrograms/kg/h IV | Potent analgesia, haemodynamically stable | Accumulates with prolonged infusion; chest wall rigidity with large boluses |
| Morphine | 1–5 mg/h IV, titrated | Cheap and widely available | Accumulation of active metabolites in renal failure; histamine release |
| Propofol | 1–4 mg/kg/h IV | Rapid offset, easy sedation holds | Hypotension; propofol infusion syndrome at high doses for long periods; lipid load |
| Midazolam | 0.02–0.1 mg/kg/h IV | Cheap, stable in shock | Accumulates, prolongs ventilation, associated with delirium |
| Ketamine | 0.5–2 mg/kg/h IV | Analgesic, bronchodilator, preserves blood pressure | Emergence phenomena, secretions |
| Dexmedetomidine | 0.2–1.4 micrograms/kg/h IV | Rousable sedation, little respiratory depression | Bradycardia, hypotension, cost and availability |

Doses vary between units and must be titrated to effect and reduced in the elderly and in hepatic or renal failure. Benzodiazepines are best avoided as first-line infusions where alternatives exist.`
        },
        {
          title: 'Daily sedation interruption and the ABCDEF bundle',
          content: `In a landmark trial, daily interruption of sedative infusions until the patient was awake shortened the duration of ventilation and ICU stay. When paired with daily spontaneous breathing trials (the ABC trial, 2008) it also reduced mortality at one year. These findings underpin the **ABCDEF bundle**:

- A: assess, prevent and manage pain
- B: both spontaneous awakening trials and spontaneous breathing trials
- C: choice of analgesia and sedation
- D: delirium assessment, prevention and management
- E: early mobility and exercise
- F: family engagement and empowerment

Where nurse staffing is thin, as in many Nigerian ICUs, light sedation must be balanced against safety: a lightly sedated, agitated patient with no nurse at the bedside may self-extubate. The answer is to set a clear target, use restraints only as a last resort and with documentation, and treat pain and delirium rather than default to deep sedation.`
        },
        {
          title: 'Preventing ventilator-associated pneumonia',
          content: `Ventilator-associated pneumonia (VAP) is pneumonia developing more than 48 hours after intubation. It prolongs ventilation and ICU stay and is often caused by multidrug-resistant Gram-negative organisms such as Pseudomonas, Klebsiella and Acinetobacter, which are a major problem in West African ICUs. The main route is microaspiration of contaminated oropharyngeal secretions around the cuff. Prevention bundles commonly include:

- Head of bed elevated 30–45° unless contraindicated
- Daily sedation interruption and assessment for weaning
- Cuff pressure maintained at 20–30 cmH2O and checked regularly
- Subglottic secretion drainage tubes where available for patients expected to need more than 48–72 hours of ventilation
- Oral care with toothbrushing; routine chlorhexidine mouthwash is now debated because of possible harm
- Hand hygiene, closed suction systems, avoiding unnecessary circuit changes and draining condensate away from the patient
- Avoiding unnecessary reintubation and transfers

Other bundle items for every ventilated patient include venous thromboembolism prophylaxis, stress ulcer prophylaxis in those at risk, early enteral nutrition, glucose control and pressure area care.`
        }
      ]
    },
    {
      title: 'Complications of Mechanical Ventilation',
      content: `Complications arise from the airway device, from positive pressure itself, from sedation and immobility, and from infection. Many are preventable, and recognising them is a core expectation of the surgical trainee.

| Category | Complication | Prevention or management |
|---|---|---|
| Airway | Oesophageal or endobronchial intubation, unplanned extubation, tube blockage | Capnography, chest radiograph, secure fixation, humidification, suction |
| Airway | Laryngeal oedema, ulceration, tracheal stenosis, tracheomalacia, tracheo-oesophageal or tracheo-innominate fistula | Appropriate tube size, cuff pressure 20–30 cmH2O, timely tracheostomy |
| Lung | Barotrauma: pneumothorax, pneumomediastinum, surgical emphysema | Limit plateau and driving pressure; urgent drainage of pneumothorax |
| Lung | Volutrauma, atelectrauma, biotrauma, oxygen toxicity, absorption atelectasis | Protective ventilation, adequate PEEP, lowest FiO2 achieving target |
| Lung | Ventilator-associated pneumonia | VAP bundle, early weaning |
| Cardiovascular | Hypotension, reduced cardiac output, right ventricular failure | Fluid where responsive, vasopressors, limit PEEP and auto-PEEP |
| Neurological | Delirium, raised intracranial pressure with hypercapnia, ICU-acquired weakness | Light sedation, delirium screening, early mobilisation |
| Gastrointestinal | Stress ulceration, ileus, gut hypoperfusion | Stress ulcer prophylaxis in high-risk patients, early enteral feeding |
| Renal and fluid | Fluid retention from raised ADH and reduced renal perfusion | Fluid balance monitoring, conservative fluid strategy |
| Other | Venous thromboembolism, pressure injuries, corneal abrasion, sinusitis | Thromboprophylaxis, turning, eye care, oral rather than nasal tubes where possible |`,
      subsections: [
        {
          title: 'Ventilator-associated pneumonia: diagnosis',
          content: `There is no gold-standard diagnosis. Suspect VAP in a patient ventilated for more than 48 hours who develops new or progressive infiltrates on imaging with at least two of fever or hypothermia, leucocytosis or leucopenia, and purulent tracheal secretions, often with worsening oxygenation. Lower respiratory tract samples (endotracheal aspirate or bronchoalveolar lavage) should be sent for culture before antibiotics are started or changed, because they allow later de-escalation.

Empirical antibiotics should follow local antibiograms, which in many Nigerian hospitals show high resistance to third-generation cephalosporins among Gram-negative organisms. Treatment is then narrowed to the culture result, and a 7-day course is adequate for most patients according to the 2016 IDSA/ATS guideline. Differential diagnoses include atelectasis, pulmonary oedema, ARDS progression, pulmonary embolism and pleural effusion, and an extrapulmonary source such as an intra-abdominal collection in the postoperative patient must always be excluded.`
        },
        {
          title: 'ICU-acquired weakness and long-term effects',
          content: `Prolonged ventilation, sepsis, hyperglycaemia, immobility, corticosteroids and neuromuscular blockers contribute to ICU-acquired weakness, which includes critical illness polyneuropathy and myopathy. It presents as symmetrical flaccid weakness of the limbs with preserved facial muscles and difficulty weaning. Ventilator-induced diaphragmatic dysfunction can develop within days of fully controlled ventilation, which is one reason to allow spontaneous breathing as soon as it is safe.

Survivors of prolonged ventilation often have long-term physical weakness, cognitive impairment, anxiety, depression and post-traumatic stress, sometimes called post-intensive care syndrome. Early mobilisation, light sedation, delirium prevention and family involvement reduce these effects, and follow-up after discharge is good practice.`
        }
      ]
    },
    {
      title: 'Weaning, Extubation, Tracheostomy and NIV',
      content: `**Weaning** is the process of liberating the patient from the ventilator; it accounts for a large proportion of the total time on mechanical ventilation. The best approach is to screen daily for readiness and test with a spontaneous breathing trial, rather than gradually reducing support without a structured test.

### Readiness criteria

- The cause of respiratory failure is improving or resolved
- Adequate oxygenation, for example SpO2 at least 90% on FiO2 0.4 or less and PEEP of 8 cmH2O or less (P/F above about 150–200 mmHg)
- Haemodynamically stable on no or minimal vasopressors
- Awake or easily rousable, able to cooperate, with an adequate cough
- Acceptable pH (above about 7.30) and electrolytes; no major surgery planned imminently

### The spontaneous breathing trial

The patient breathes for 30–120 minutes on minimal support, either a T-piece or low pressure support (5–8 cmH2O) with PEEP of 5 cmH2O or less. The trial is failed if there is tachypnoea (respiratory rate persistently above about 35 per minute), desaturation, tachycardia or arrhythmia, hypertension or hypotension, agitation, sweating, increased work of breathing or a falling pH. The **rapid shallow breathing index** (respiratory rate divided by tidal volume in litres) predicts failure when above about 105 breaths/min/L, but it is only one piece of evidence and should not replace clinical judgement.`,
      subsections: [
        {
          title: 'Extubation',
          content: `Passing a spontaneous breathing trial shows that the patient can breathe without the ventilator; extubation also requires the ability to protect the airway. Before extubation assess:

- Level of consciousness and the ability to follow commands
- Cough strength and the volume of secretions (frequent suctioning needed every 1–2 hours suggests a high risk)
- Upper airway patency: a cuff leak test may be used in patients at risk of laryngeal oedema, such as those intubated for a long time, after traumatic intubation, after burns or neck surgery; in those with a reduced leak, corticosteroids given several hours before extubation reduce post-extubation stridor
- Whether a difficult re-intubation is likely, and whether experienced help and equipment are available

Extubate in the morning when the full team is present, sit the patient up, suction the airway, preoxygenate, deflate the cuff and remove the tube at the end of a deep inspiration or during a positive pressure breath. Post-extubation support with high-flow nasal oxygen or NIV reduces re-intubation in selected high-risk patients. Extubation failure, usually defined as re-intubation within 48–72 hours, is associated with increased mortality.`
        },
        {
          title: 'Difficult and prolonged weaning',
          content: `Weaning is classified as **simple** (successful on the first trial), **difficult** (needing up to three trials or up to 7 days from the first trial) and **prolonged** (more than three failed trials or more than 7 days). Causes of difficulty can be grouped as:

| Group | Examples |
|---|---|
| Respiratory load | Unresolved pneumonia, secretions, bronchospasm, auto-PEEP, abdominal distension, small or kinked tube |
| Respiratory muscle weakness | ICU-acquired weakness, diaphragmatic dysfunction, malnutrition, hypophosphataemia, hypokalaemia, hypomagnesaemia, hypothyroidism |
| Cardiac | Left ventricular failure unmasked when positive pressure is removed (weaning-induced pulmonary oedema), myocardial ischaemia, fluid overload |
| Neurological | Oversedation, delirium, residual effects of head injury, central hypoventilation |
| Metabolic and other | Metabolic alkalosis suppressing drive, anaemia, sepsis, an undrained intra-abdominal collection |

The surgeon's specific contribution is to ask whether there is a persisting surgical source, such as an anastomotic leak, a subphrenic collection or undrained empyema, in any patient who fails to wean.`
        },
        {
          title: 'Tracheostomy',
          content: `Tracheostomy is considered for patients expected to need prolonged ventilation, those who fail weaning repeatedly, those who cannot protect their airway or clear secretions, and those with upper airway obstruction. Benefits include greater comfort, less sedation, lower dead space and work of breathing, easier oral care and communication, easier weaning and the possibility of care outside the ICU. The TracMan trial (2013) found that early tracheostomy (within 4 days) did not reduce mortality compared with late tracheostomy (after 10 days), so timing is individualised; many units consider it from around 7–10 days when prolonged ventilation is likely, and earlier in severe head injury, high spinal cord injury and major facial or airway burns.

Percutaneous dilatational tracheostomy at the bedside and open surgical tracheostomy have similar outcomes in suitable patients; the open technique is preferred with difficult anatomy, coagulopathy, very obese necks, infection or previous neck surgery. Early complications include bleeding, displacement, false passage, pneumothorax and surgical emphysema; late complications include infection, granulation tissue, tracheal stenosis and, rarely, a tracheo-innominate artery fistula, which may be heralded by a small sentinel bleed. A displaced tracheostomy in the first week, before a tract has formed, is an emergency in which oral intubation is often safer than blind reinsertion.`
        },
        {
          title: 'Non-invasive ventilation and high-flow oxygen',
          content: `Non-invasive ventilation (NIV) delivers positive pressure through a mask without an endotracheal tube, avoiding many complications of intubation. **CPAP** applies a single continuous pressure, improving oxygenation by recruiting alveoli and increasing functional residual capacity. **Bilevel NIV** applies a higher inspiratory positive airway pressure (IPAP) and a lower expiratory pressure (EPAP); the difference between them provides inspiratory support and increases tidal volume, improving CO2 clearance.

**High-flow nasal oxygen** (HFNO) delivers heated, humidified gas at flows up to about 60 L/min with a set FiO2. It provides a reliable FiO2, a small amount of PEEP, washout of nasopharyngeal dead space and better tolerance than a mask, and it is now widely used for hypoxaemic failure, preoxygenation and after extubation.`
        },
        {
          title: 'NIV: evidence and indications',
          content: `| Indication | Strength of evidence | Comment |
|---|---|---|
| Hypercapnic COPD exacerbation with pH 7.25–7.35 | Strong; reduces intubation and mortality | Bilevel NIV is first-line |
| Cardiogenic pulmonary oedema | Strong for CPAP or bilevel | Improves oxygenation and work of breathing |
| Immunocompromised patients with hypoxaemia | Moderate | HFNO often preferred |
| Post-extubation in high-risk patients | Moderate | Prophylactic use, not rescue of established failure |
| Postoperative respiratory failure after abdominal surgery | Moderate | CPAP or NIV reduced reintubation in trials; caution with recent upper gastrointestinal anastomosis |
| De novo hypoxaemic failure, pneumonia, ARDS | Weak or uncertain | High failure rate; HFNO may be preferred; do not delay intubation |
| Chest trauma with hypoxaemia | Moderate, in experienced units | Requires excellent analgesia and close monitoring |

These recommendations are summarised in the 2017 ERS/ATS guideline on NIV for acute respiratory failure.`
        },
        {
          title: 'NIV: contraindications and failure',
          content: `Contraindications include cardiac or respiratory arrest, inability to protect the airway, copious secretions or vomiting, upper gastrointestinal bleeding, facial trauma or burns preventing a seal, recent upper airway or upper gastrointestinal surgery (a relative contraindication), undrained pneumothorax, severe haemodynamic instability and a patient who will not tolerate the mask.

NIV must be delivered where the patient can be watched closely and intubated promptly. Response should be assessed within 1–2 hours: falling respiratory rate, improving pH and PaCO2, better comfort and synchrony. Failure to improve, worsening acidosis, falling consciousness or rising work of breathing means intubation, and delayed intubation after prolonged NIV failure in hypoxaemic patients has been associated with higher mortality. A plan for what to do if NIV fails, including whether intubation is appropriate at all, should be documented at the start.`
        }
      ]
    },
    {
      title: 'Special Groups, Low-Resource Practice, Prognosis',
      content: `The principles of ventilation are universal, but children, older adults and pregnant women differ in anatomy and physiology, and practice in resource-limited settings demands adaptation without abandoning safety.`,
      subsections: [
        {
          title: 'Children and neonates',
          content: `Children have a smaller functional residual capacity, higher oxygen consumption per kilogram, a more compliant chest wall, smaller airways with higher resistance and a relatively large tongue and occiput; they desaturate rapidly during apnoea. Bradycardia is usually a sign of hypoxia.

- Tube size: a common estimate for uncuffed tubes is (age in years ÷ 4) + 4 mm internal diameter, and for cuffed tubes (age ÷ 4) + 3.5 mm; modern practice increasingly uses cuffed tubes beyond the neonatal period with careful cuff pressure monitoring
- Tube length at the lips for oral tubes is roughly (age ÷ 2) + 12 cm
- Tidal volumes are set by predicted or ideal body weight; the paediatric ARDS consensus (PALICC) recommends tidal volumes at or below the physiological range, about 4–8 mL/kg, adjusted to disease severity and lung compliance, with plateau pressure kept at or below 28 cmH2O
- Set respiratory rates are higher (roughly 25–40 per minute in infants, falling with age towards adult values in adolescence)
- Pressure-controlled modes are commonly used in small children because of uncuffed tube leaks
- In neonates, especially preterm infants, excessive oxygen causes retinopathy of prematurity and lung injury, so oxygen targets are lower and closely monitored
- Bubble CPAP is a simple, low-cost, effective technique for neonatal and infant respiratory distress and is increasingly used in Nigerian neonatal units`
        },
        {
          title: 'Older adults',
          content: `Ageing reduces chest wall compliance, elastic recoil, respiratory muscle strength, cough effectiveness and the ventilatory response to hypoxia and hypercapnia, and increases closing volume, so airway closure and atelectasis occur at higher lung volumes. Older patients are more susceptible to hypotension at induction, delirium, ICU-acquired weakness, aspiration and difficult weaning. Drug doses should be reduced and titrated.

Age alone should not determine access to ventilation, but frailty, comorbidity and the patient's own wishes are crucial. Early, honest discussion with the patient (where possible) and family about goals of care, and documentation of decisions about escalation and resuscitation, is good practice in all settings and particularly important where ICU beds are scarce.`
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy reduces functional residual capacity by around a fifth at term, increases oxygen consumption and causes a physiological respiratory alkalosis, with a normal PaCO2 of about 4.0–4.3 kPa (30–32 mmHg) and compensatory fall in bicarbonate. The pregnant woman therefore desaturates very quickly during apnoea. Airway oedema, breast enlargement, weight gain and a higher risk of aspiration make intubation more difficult, and failed intubation is a recognised cause of maternal death.

- Preoxygenate thoroughly and use a smaller tube than for a non-pregnant woman
- Position with left lateral uterine displacement after about 20 weeks to avoid aortocaval compression
- Target maternal PaO2 above about 9.3–10 kPa (70–75 mmHg) or SpO2 of 95% or more to protect the fetus
- Target a PaCO2 in the normal pregnant range; marked hypercapnia and marked hypocapnia both impair uteroplacental blood flow and fetal gas exchange, so permissive hypercapnia is used only with caution
- Chest wall compliance falls as the uterus enlarges, so a plateau pressure slightly above 30 cmH2O may reflect the chest wall rather than the lung
- Involve the obstetric team early; delivery may improve maternal respiratory mechanics in late pregnancy, and fetal monitoring is planned with them`
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Many hospitals in Nigeria and across West Africa have a small number of ventilators, unreliable piped oxygen, frequent power interruptions and limited access to blood gas analysis, capnography and experienced critical care nurses. Safe ventilation in these conditions depends on systems as much as on individual skill.

- **Oxygen**: know the supply (cylinders, concentrators, liquid oxygen, pressure swing adsorption plant), monitor cylinder contents, have a reserve cylinder and self-inflating bag at every ventilated bed, and avoid wasting oxygen with unnecessarily high FiO2; estimate how long a cylinder will last as its contents in litres divided by the oxygen used per minute, remembering that pneumatically driven ventilators also consume oxygen as driving gas, which matters greatly on transfers
- **Power**: ventilators should be on uninterruptible power supplies with working internal batteries; staff must know how long the battery lasts and how to switch to manual ventilation
- **Monitoring without blood gases**: use SpO2, the SpO2/FiO2 ratio, respiratory rate, end-tidal CO2 where available, venous blood gases (venous pH and bicarbonate correlate reasonably with arterial values, although PCO2 does not reliably) and clinical assessment, and remember the possibility of overestimation of SpO2 in darker skin
- **Manual ventilation**: prolonged hand-bagging by staff or relatives when no ventilator is available is sometimes resorted to; it is unreliable, exhausting and easily delivers excessive volumes and rates, and should be a bridge to transfer or a ventilator, not a plan
- **Humidification and infection control**: heat-moisture exchanging filters should be changed as recommended and circuits handled cleanly; circuit reuse must follow strict local decontamination protocols
- **Triage**: escalation decisions should be made early and documented, using objective criteria and senior involvement, especially when several patients need a single ventilator
- **Prevention**: good perioperative care (early source control, adequate analgesia, physiotherapy, early mobilisation, careful fluid prescribing, VTE prophylaxis) prevents many postoperative patients from needing ventilation at all
- **Training**: simple local protocols for initial settings, protective ventilation, DOPES and weaning, displayed at the bedside, improve consistency among staff with mixed experience`
        },
        {
          title: 'Prognosis and communication',
          content: `The outcome of mechanical ventilation depends far more on the underlying disease, the patient's physiological reserve and the timeliness of source control than on the ventilator settings, although poor ventilator practice can certainly worsen outcome. Mortality is high in severe ARDS, in septic shock with multi-organ failure, in older and frail patients, and when ventilation is started late in the course of illness. In surgical practice, uncontrolled sepsis from a missed anastomotic leak or necrotic tissue is a common reason for failure to wean and death.

Prognostic factors associated with worse outcome include older age, severity of the acute illness (for example APACHE II or SOFA scores), the number of failing organs, the severity of hypoxaemia and the driving pressure in ARDS, immunosuppression, malignancy and the development of complications such as VAP. These scores describe populations and should not be used alone to decide the care of an individual.

Families should be told early, honestly and repeatedly what the ventilator is doing, what it cannot do, what the goals are, and how progress will be judged. In settings where families buy drugs and consumables and where an ICU stay is a heavy financial burden, these conversations need sensitivity and clear, consistent messages from the whole team. Decisions to limit or withdraw treatment should be made by senior clinicians, with the family, in line with hospital policy and Nigerian law and practice, and documented carefully.`
        },
        {
          title: 'A summary algorithm for the resident',
          content: `1. Recognise respiratory failure early and call for senior help.
2. Decide between oxygen, HFNO, NIV and intubation, and document the plan if NIV fails.
3. Prepare thoroughly for intubation, including a failed-intubation plan and vasopressors.
4. Confirm tube position with capnography and a chest radiograph.
5. Start protective settings: 6–8 mL/kg predicted body weight, PEEP of 5 cmH2O or more, FiO2 titrated to target.
6. Check plateau and driving pressures and a blood gas within the first hour.
7. Treat the cause, including surgical source control.
8. Apply the care bundle every day.
9. Use DOPES for any sudden deterioration.
10. Screen daily for weaning and test with a spontaneous breathing trial.`
        }
      ]
    }
  ],
  keyPoints: [
    'Mechanical ventilation supports gas exchange and the work of breathing but does not treat the underlying disease; source control and treatment of the cause remain essential.',
    'Indications are failure of oxygenation, failure of ventilation, inability to protect the airway, excessive work of breathing or anticipated deterioration, and non-respiratory indications such as head injury and transfer.',
    'Airway pressure equals volume divided by compliance, plus flow times resistance, plus PEEP; this equation explains peak, plateau and driving pressures.',
    'Tidal volume is set by predicted body weight calculated from height and sex, never by actual weight.',
    'Oxygenation is controlled mainly by FiO2 and PEEP (mean airway pressure); carbon dioxide is controlled by minute ventilation (rate and tidal volume) and dead space.',
    'Plateau pressure should be kept at 30 cmH2O or less and driving pressure ideally at 15 cmH2O or less.',
    'A high peak pressure with a normal plateau suggests increased resistance; high peak and plateau pressures suggest reduced compliance.',
    'The sudden deterioration of a ventilated patient is managed with FiO2 1.0, hand-ventilation and the DOPES checklist (displacement, obstruction, pneumothorax, equipment, stacked breaths).',
    'ARDS by the Berlin definition is acute, bilateral and not fully explained by cardiac failure, graded by P/F ratio on at least 5 cmH2O PEEP; low tidal volume ventilation and prone positioning reduce mortality.',
    'In obstructive disease, low rates and long expiratory times prevent dynamic hyperinflation; hypotension with high pressures warrants brief disconnection.',
    'In traumatic brain injury aim for normocapnia and avoid hypoxaemia and hypotension; prophylactic hyperventilation is harmful.',
    'Light sedation with daily sedation holds and spontaneous breathing trials shortens ventilation and improves outcome.',
    'Ventilator-associated pneumonia is prevented by head elevation, cuff pressure control, oral care, sedation minimisation and early weaning.',
    'Children, older adults and pregnant women have distinct physiology; pregnant women desaturate rapidly and have a lower normal PaCO2.'
  ],
  examTips: [
    'When asked about ventilator settings, always state the physiological principle first (oxygenation depends on FiO2 and mean airway pressure; CO2 depends on alveolar ventilation) before giving numbers.',
    'Be able to calculate predicted body weight and a 6 mL/kg tidal volume from height, and to calculate a P/F ratio from a blood gas in kPa or mmHg.',
    'Know the Berlin definition of ARDS and its severity thresholds; be ready to discuss the Kigali modification and the 2024 global definition for settings without blood gases.',
    'Expect a viva on the high-pressure alarm: separate resistance from compliance using peak and plateau pressures, then work through DOPES.',
    'Learn the landmark trials by name and finding: ARDS Network low tidal volume, PROSEVA prone positioning, daily sedation interruption, IMPROVE intraoperative protective ventilation and TracMan tracheostomy timing.',
    'For head injury, burns, asthma and laparoscopy questions, explain how the standard settings are modified and why.',
    'Weaning questions are best answered with readiness criteria, the spontaneous breathing trial, failure criteria and a structured list of causes of weaning failure.'
  ],
  clinicalPearls: [
    'A patient who needs steadily rising oxygen to keep the same saturation is deteriorating, whatever the SpO2 reads.',
    'If the ventilated patient crashes and the cause is not obvious, disconnect and bag with 100% oxygen: if the problem disappears, it was the ventilator or the circuit; if it persists, it is the patient or the tube.',
    'Hypotension straight after intubating an asthmatic is gas trapping until proved otherwise; disconnect and let the chest empty.',
    'A suction catheter that will not pass down the tube means the tube is blocked or kinked, and the tube, not the lung, is the problem.',
    'In a ventilated trauma patient with rib fractures, rising airway pressures and hypotension mean tension pneumothorax; decompress before the X-ray.',
    'Hypoxaemia that barely improves with increasing FiO2 suggests shunt; think PEEP, recruitment, proning or treating the collapse.',
    'An SpO2 of 100% in a smoke-exposed patient means nothing; carbon monoxide fools the oximeter.',
    'A patient who repeatedly fails to wean after abdominal surgery may have an undrained collection or anastomotic leak; the surgeon must look for it.'
  ],
  commonMistakes: [
    'Calculating tidal volume from actual body weight in obese or oedematous patients, delivering injurious volumes to normal-sized lungs.',
    'Relying on peak pressure alone and never measuring plateau pressure or driving pressure.',
    'Delaying intubation in a tiring patient until the blood gas becomes dreadful, converting a controlled procedure into a crash intubation.',
    'Increasing the respiratory rate in an obstructed patient to lower PaCO2, worsening gas trapping and causing hypotension.',
    'Hyperventilating head-injured patients prophylactically, causing cerebral vasoconstriction and ischaemia.',
    'Leaving patients deeply sedated without a target or daily sedation hold, prolonging ventilation and increasing delirium and pneumonia.',
    'Confirming tube position by auscultation alone without capnography.',
    'Cutting the endotracheal tube short in a patient with facial burns, leaving no length to accommodate airway swelling.',
    'Using high FiO2 for long periods instead of optimising PEEP in patients with shunt physiology.'
  ],
  references: [
    'Tobin MJ, editor. Principles and Practice of Mechanical Ventilation. 3rd ed. New York: McGraw-Hill; 2013.',
    'Marino PL. Marino\'s The ICU Book. 4th ed. Philadelphia: Wolters Kluwer; 2014.',
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301–1308.',
    'ARDS Definition Task Force, Ranieri VM, Rubenfeld GD, et al. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526–2533.',
    'Riviello ED, Kiviri W, Twagirumugabe T, et al. Hospital incidence and outcomes of the acute respiratory distress syndrome using the Kigali modification of the Berlin definition. Am J Respir Crit Care Med. 2016;193(1):52–59.',
    'Matthay MA, Arabi Y, Arroliga AC, et al. A new global definition of acute respiratory distress syndrome. Am J Respir Crit Care Med. 2024;209(1):37–47.',
    'Amato MBP, Meade MO, Slutsky AS, et al. Driving pressure and survival in the acute respiratory distress syndrome. N Engl J Med. 2015;372(8):747–755.',
    'Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159–2168.',
    'Bellani G, Laffey JG, Pham T, et al. Epidemiology, patterns of care, and mortality for patients with acute respiratory distress syndrome in intensive care units in 50 countries (LUNG SAFE). JAMA. 2016;315(8):788–800.',
    'Futier E, Constantin JM, Paugam-Burtz C, et al. A trial of intraoperative low-tidal-volume ventilation in abdominal surgery. N Engl J Med. 2013;369(5):428–437.',
    'Kress JP, Pohlman AS, O\'Connor MF, Hall JB. Daily interruption of sedative infusions in critically ill patients undergoing mechanical ventilation. N Engl J Med. 2000;342(20):1471–1477.',
    'Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol for mechanically ventilated patients in intensive care (Awakening and Breathing Controlled trial). Lancet. 2008;371(9607):126–134.',
    'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
    'Young D, Harrison DA, Cuthbertson BH, Rowan K; TracMan Collaborators. Effect of early vs late tracheostomy placement on survival in patients receiving mechanical ventilation. JAMA. 2013;309(20):2121–2129.',
    'Carney N, Totten AM, O\'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Writing Group for the Alveolar Recruitment for ARDS Trial (ART) Investigators. Effect of lung recruitment and titrated PEEP vs low PEEP on mortality in patients with acute respiratory distress syndrome. JAMA. 2017;318(14):1335–1345.',
    'PROVE Network Investigators. High versus low positive end-expiratory pressure during general anaesthesia for open abdominal surgery (PROVHILO trial). Lancet. 2014;384(9942):495–503.',
    'Papazian L, Forel JM, Gacouin A, et al. Neuromuscular blockers in early acute respiratory distress syndrome. N Engl J Med. 2010;363(12):1107–1116.',
    'National Heart, Lung, and Blood Institute PETAL Clinical Trials Network. Early neuromuscular blockade in the acute respiratory distress syndrome. N Engl J Med. 2019;380(21):1997–2008.',
    'Kalil AC, Metersky ML, Klompas M, et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: 2016 clinical practice guidelines by the IDSA and ATS. Clin Infect Dis. 2016;63(5):e61–e111.',
    'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU (PADIS). Crit Care Med. 2018;46(9):e825–e873.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old woman, 160 cm tall and weighing 110 kg, is intubated for severe pneumonia after a laparotomy for perforated peptic ulcer. Her P/F ratio is 140 mmHg on PEEP 10 cmH2O. Which initial tidal volume is most appropriate?',
      options: [
        'About 660 mL, 6 mL/kg of actual body weight',
        'About 310 mL, 6 mL/kg of predicted body weight',
        'About 520 mL, 10 mL/kg of predicted body weight',
        'About 880 mL, 8 mL/kg of actual body weight',
        'About 200 mL, 4 mL/kg of predicted body weight as a fixed starting point'
      ],
      correctAnswer: 1,
      explanation: 'Her predicted body weight is 45.5 + 0.91 × (160 − 152.4), about 52 kg, so 6 mL/kg is about 310 mL. She meets the criteria for moderate ARDS, for which 6 mL/kg predicted body weight is the evidence-based starting volume. Using actual weight delivers injurious volumes to normal-sized lungs, as does 10 mL/kg. Four mL/kg is reserved for when plateau pressure stays above 30 cmH2O at 6 mL/kg, not as a routine starting point.'
    },
    {
      id: 'q2',
      question: 'A ventilated man on volume control after a laparotomy has a sudden high-pressure alarm. The peak pressure has risen from 24 to 42 cmH2O, while an inspiratory hold shows the plateau pressure unchanged at 18 cmH2O. What is the most likely cause?',
      options: [
        'Right-sided tension pneumothorax',
        'Endobronchial intubation of the right main bronchus',
        'Increasing abdominal distension from ileus',
        'Secretions partly obstructing the endotracheal tube',
        'Progression of acute respiratory distress syndrome'
      ],
      correctAnswer: 3,
      explanation: 'A rise in peak pressure with an unchanged plateau pressure means the extra pressure is resistive, arising during flow; the elastic properties of the lung and chest wall are unchanged. Secretions, a kinked or bitten tube and bronchospasm are typical causes. Tension pneumothorax, endobronchial intubation, abdominal distension and ARDS progression all reduce compliance and so raise both the peak and the plateau pressure. The next step is to pass a suction catheter.'
    },
    {
      id: 'q3',
      question: 'A 28-year-old woman with acute severe asthma is intubated in the emergency room. During vigorous bag ventilation at about 30 breaths per minute her blood pressure falls to 60/30 mmHg and airway pressures are very high. Breath sounds are quiet but equal bilaterally. What is the most appropriate immediate action?',
      options: [
        'Disconnect her from the bag for 20–30 seconds to allow trapped gas to escape',
        'Insert bilateral chest drains before any other intervention',
        'Increase the ventilation rate to clear rising carbon dioxide',
        'Give a 2 L crystalloid bolus as the sole intervention',
        'Increase PEEP to 15 cmH2O to splint the small airways'
      ],
      correctAnswer: 0,
      explanation: 'Hypotension with very high pressures and equal breath sounds after vigorous bagging in asthma is dynamic hyperinflation with auto-PEEP until proved otherwise. Brief disconnection lets the chest empty, restoring venous return, and is both diagnostic and therapeutic. Bilateral drains are not first-line without signs of pneumothorax. A faster rate worsens trapping. Fluid may help but does not remove the cause. Adding high extrinsic PEEP raises intrathoracic pressure further.'
    },
    {
      id: 'q4',
      question: 'A 35-year-old man with a GCS of 7 after a fall from a height is ventilated before transfer for evacuation of an acute subdural haematoma. His pupils are equal and reactive. Which PaCO2 target is most appropriate?',
      options: [
        'About 3.5–4.0 kPa (26–30 mmHg) to reduce intracranial pressure prophylactically',
        'About 6.5–7.5 kPa (49–56 mmHg) as permissive hypercapnia',
        'About 4.5–5.3 kPa (35–40 mmHg), normocapnia',
        'About 8.0 kPa (60 mmHg) to improve cerebral perfusion',
        'Whatever PaCO2 results from a fixed rate of 10 breaths per minute'
      ],
      correctAnswer: 2,
      explanation: 'In traumatic brain injury normocapnia is the target. Hypocapnia from prophylactic hyperventilation causes cerebral vasoconstriction and can reduce blood flow to ischaemic levels; it is reserved briefly for signs of herniation. Hypercapnia causes vasodilatation and raises intracranial pressure, so permissive hypercapnia and higher targets are contraindicated. A fixed rate without measurement ignores the need to monitor PaCO2 or end-tidal CO2 and adjust ventilation accordingly.'
    },
    {
      id: 'q5',
      question: 'A 55-year-old man is ventilated for peritonitis after typhoid ileal perforation. Chest radiograph shows bilateral opacities and echocardiography shows normal left ventricular function. On PEEP 10 cmH2O and FiO2 0.8, his PaO2 is 9.3 kPa (70 mmHg). How is this best classified?',
      options: [
        'Not ARDS, because the cause is extrapulmonary',
        'Mild ARDS',
        'Moderate ARDS',
        'Acute lung injury, a category separate from ARDS',
        'Severe ARDS'
      ],
      correctAnswer: 4,
      explanation: 'The P/F ratio is 70 ÷ 0.8 = 87.5 mmHg, measured on PEEP of at least 5 cmH2O, with acute onset, bilateral opacities and no cardiac cause: this is severe ARDS by the Berlin definition (100 mmHg or less). Mild is 200–300 and moderate 100–200 mmHg. Extrapulmonary sepsis such as peritonitis is a well-recognised indirect cause. The term acute lung injury was removed by the Berlin definition and replaced by mild ARDS.'
    },
    {
      id: 'q6',
      question: 'A ventilated patient with moderate ARDS on volume control at 6 mL/kg predicted body weight has a plateau pressure of 34 cmH2O and PEEP of 12 cmH2O. Oxygenation is acceptable and the arterial pH is 7.34, with no raised intracranial pressure. What is the most appropriate next change?',
      options: [
        'Increase the tidal volume to 8 mL/kg to improve recruitment',
        'Switch to pressure support to allow the patient to breathe',
        'Reduce the tidal volume stepwise towards 4–5 mL/kg and increase the rate',
        'Increase PEEP to 18 cmH2O to lower the plateau pressure',
        'Accept the plateau pressure because oxygenation is adequate'
      ],
      correctAnswer: 2,
      explanation: 'The ARDS Network protocol reduces tidal volume in 1 mL/kg steps down to 4 mL/kg when plateau pressure exceeds 30 cmH2O, increasing the rate to maintain pH. The pH of 7.34 leaves room for some hypercapnia. Larger tidal volumes would raise the plateau further. Raising PEEP usually increases rather than lowers plateau pressure. Pressure support in a patient with stiff lungs may produce larger volumes. Adequate oxygenation does not make a high plateau safe.'
    },
    {
      id: 'q7',
      question: 'A 40-year-old man with 45% total body surface area flame burns, including full-thickness circumferential burns of the chest, is ventilated in volume control. Over 12 hours his peak and plateau pressures rise steadily and tidal volume delivery is difficult. The chest radiograph is clear. What is the most appropriate intervention?',
      options: [
        'Escharotomy of the chest wall',
        'Increase the tidal volume to overcome the stiffness',
        'Insert bilateral chest drains',
        'Change the endotracheal tube for a larger one',
        'Start nebulised salbutamol and wait for improvement'
      ],
      correctAnswer: 0,
      explanation: 'Circumferential full-thickness chest burns form an inelastic eschar that restricts chest wall expansion, reducing respiratory system compliance and raising both peak and plateau pressures. A clear chest radiograph points away from lung pathology. Escharotomy along the anterior axillary lines, joined across the costal margin, restores compliance. Larger tidal volumes would raise pressures further. Chest drains treat pneumothorax, which is absent. A tube change addresses resistance, not compliance. Bronchodilators treat bronchospasm, which would raise peak but not plateau pressure.'
    },
    {
      id: 'q8',
      question: 'A ventilated man suddenly desaturates to 78% with a high-pressure alarm. You increase FiO2 to 1.0 and disconnect him from the ventilator, but hand-ventilation with the bag is still very stiff and saturation does not improve. A suction catheter passes freely down the tube and capnography shows a good trace. Which is the most likely remaining cause to address?',
      options: [
        'Ventilator malfunction',
        'Blockage of the endotracheal tube',
        'Oesophageal intubation',
        'Disconnection of the oxygen supply to the ventilator',
        'Tension pneumothorax'
      ],
      correctAnswer: 4,
      explanation: 'Persistence of the problem off the ventilator rules out ventilator malfunction and oxygen supply to the ventilator. A freely passing suction catheter excludes tube blockage, and a good capnography trace excludes oesophageal intubation. Of the DOPES causes, pneumothorax remains, and a stiff bag with hypoxaemia in a ventilated patient demands examination for tension pneumothorax and decompression if signs are present. Stacked breaths are also possible in obstructive disease, but improve with disconnection.'
    },
    {
      id: 'q9',
      question: 'A ventilated patient has a PaCO2 of 8.0 kPa on a respiratory rate of 14 breaths per minute with a fixed tidal volume. Assuming CO2 production and dead space remain stable, approximately what rate will achieve a PaCO2 of 5.6 kPa?',
      options: [
        '10 breaths per minute',
        '20 breaths per minute',
        '14 breaths per minute with a longer inspiratory time',
        '28 breaths per minute',
        '35 breaths per minute'
      ],
      correctAnswer: 1,
      explanation: 'PaCO2 is inversely proportional to alveolar ventilation, so new rate ≈ current rate × current PaCO2 ÷ target PaCO2 = 14 × 8.0 ÷ 5.6, which is 20 breaths per minute. Ten would raise the PaCO2. Lengthening inspiratory time alone does not increase minute ventilation and may shorten expiration. Rates of 28 or 35 would overshoot into hypocapnia and risk gas trapping. In practice, the result is checked with a repeat blood gas.'
    },
    {
      id: 'q10',
      question: 'A 62-year-old woman with COPD presents three days after an inguinal hernia repair with breathlessness. She is alert. Arterial blood gas on 28% oxygen shows pH 7.29, PaCO2 9.2 kPa, bicarbonate 33 mmol/L and PaO2 7.6 kPa. She has no vomiting and can protect her airway. What is the most appropriate management?',
      options: [
        'Immediate intubation and invasive ventilation',
        'High-flow oxygen through a non-rebreathe mask at 15 L/min',
        'Continuous positive airway pressure alone at 10 cmH2O',
        'Bilevel non-invasive ventilation with controlled oxygen',
        'Intravenous sodium bicarbonate to correct the pH'
      ],
      correctAnswer: 3,
      explanation: 'This is acute-on-chronic hypercapnic respiratory failure: high bicarbonate with an acidaemic pH (7.29), so in an alert COPD patient with pH 7.25–7.35 who can protect the airway, bilevel NIV is first-line and reduces intubation and mortality. Immediate intubation is for failure or contraindications. Uncontrolled high-flow oxygen can worsen hypercapnia. CPAP alone gives no inspiratory support for CO2 clearance. Bicarbonate does not treat the ventilatory failure and may increase CO2.'
    },
    {
      id: 'q11',
      question: 'A man ventilated for 6 days after laparotomy for strangulated bowel is now on pressure support 8 cmH2O, PEEP 5 cmH2O and an FiO2 of 0.35; he is awake, haemodynamically stable and coughs well. During a 30-minute spontaneous breathing trial his rate is 24 per minute with tidal volume 420 mL and stable SpO2. What is the most appropriate next step?',
      options: [
        'Continue the trial for 24 hours before deciding',
        'Perform a tracheostomy because he has been ventilated for more than 5 days',
        'Return to assist-control overnight and repeat the trial tomorrow',
        'Extubate him, having confirmed airway protection',
        'Reduce PEEP to zero and repeat the trial'
      ],
      correctAnswer: 3,
      explanation: 'He meets readiness criteria and has passed a spontaneous breathing trial: his rapid shallow breathing index is 24 ÷ 0.42, about 57, well below 105, with stable vital signs and gas exchange. He is awake with a good cough, so extubation is appropriate. Prolonging the trial to 24 hours adds no information and causes fatigue. Tracheostomy is not indicated in a patient ready to extubate. Returning to full support delays liberation, and zero PEEP adds nothing.'
    },
    {
      id: 'q12',
      question: 'A 30-year-old woman at 34 weeks of gestation is ventilated for aspiration pneumonitis after an eclamptic seizure. Which arterial PaCO2 is the most appropriate target?',
      options: [
        'About 3.0 kPa (23 mmHg)',
        'About 4.0–4.3 kPa (30–32 mmHg)',
        'About 5.3–6.0 kPa (40–45 mmHg)',
        'About 7.0–8.0 kPa (53–60 mmHg) as permissive hypercapnia',
        'Any PaCO2 provided the maternal pH is above 7.20'
      ],
      correctAnswer: 1,
      explanation: 'Progesterone-driven hyperventilation lowers the normal PaCO2 in pregnancy to about 4.0–4.3 kPa, maintaining a gradient for fetal CO2 transfer across the placenta. A non-pregnant normal value is relatively hypercapnic for her, and permissive hypercapnia, or accepting any PaCO2 above a pH threshold, may impair fetal gas exchange and should be used only cautiously. Marked hypocapnia, as at 3.0 kPa, causes uterine vasoconstriction and shifts the maternal oxygen dissociation curve, reducing fetal oxygen delivery.'
    },
    {
      id: 'q13',
      question: 'A man ventilated for 5 days after a laparotomy for anastomotic leak develops fever of 38.9 °C, purulent tracheal secretions, rising white cell count and a new right lower lobe infiltrate. What is the most appropriate initial step?',
      options: [
        'Start broad-spectrum antibiotics and send cultures only if there is no response',
        'Change the endotracheal tube and the whole ventilator circuit',
        'Give a 14-day course of a third-generation cephalosporin without further investigation',
        'Begin nebulised chlorhexidine through the circuit',
        'Send a lower respiratory tract sample for culture, start empirical antibiotics by local antibiogram and assess for an abdominal source'
      ],
      correctAnswer: 4,
      explanation: 'This picture suggests ventilator-associated pneumonia. Cultures should be taken before antibiotics so that therapy can later be narrowed, empirical treatment should follow local resistance patterns, and in a postoperative patient an abdominal collection or leak must be excluded. Delaying cultures prevents de-escalation. Changing the tube and circuit is not a treatment. A fixed 14-day cephalosporin course ignores the high resistance in many Nigerian units and the evidence for shorter courses. Nebulised chlorhexidine is not a treatment.'
    },
    {
      id: 'q14',
      question: 'A patient with severe ARDS remains on FiO2 0.8 and PEEP 14 cmH2O with a P/F ratio of 110 mmHg after 24 hours of protective ventilation and deep sedation. There is no head injury, spinal injury or open abdomen. Which intervention has the strongest evidence of reducing mortality?',
      options: [
        'Prone positioning for at least 16 hours a day',
        'Inhaled nitric oxide',
        'Routine high-pressure recruitment manoeuvres',
        'High-frequency oscillatory ventilation',
        'Increasing the tidal volume to 10 mL/kg predicted body weight'
      ],
      correctAnswer: 0,
      explanation: 'In the PROSEVA trial, prone positioning for at least 16 hours daily in patients with P/F below 150 mmHg roughly halved 28-day mortality, from 32.8% to 16.0%, and remains the key evidence. Inhaled nitric oxide improves oxygenation transiently without survival benefit. Aggressive recruitment manoeuvres increased mortality in the ART trial. High-frequency oscillation showed no benefit, and possible harm, in adult trials. Larger tidal volumes increase ventilator-induced lung injury and mortality.'
    },
    {
      id: 'q15',
      question: 'A ventilated patient\'s end-tidal CO2 trace suddenly falls from 4.8 kPa to 1.5 kPa, with a waveform still present, and his blood pressure falls to 70/40 mmHg. Tube position is unchanged and airway pressures are stable. What is the most likely explanation?',
      options: [
        'Accidental oesophageal intubation',
        'Complete circuit disconnection',
        'A sudden fall in cardiac output, such as massive pulmonary embolism',
        'Bronchospasm with obstructive capnograph shape',
        'Hyperventilation from an increased set respiratory rate'
      ],
      correctAnswer: 2,
      explanation: 'End-tidal CO2 depends on delivery of CO2 to the lungs as well as ventilation. A sudden fall with a persistent waveform and hypotension indicates reduced pulmonary blood flow, from massive pulmonary embolism, severe hypovolaemia or impending arrest, and widens the arterial to end-tidal gap. Oesophageal intubation and disconnection abolish the waveform. Bronchospasm changes the shape (a sloping upstroke) and raises airway pressures. A ventilator rate change causes a gradual fall without hypotension.'
    },
    {
      id: 'q16',
      question: 'A 38-year-old man with facial and neck burns, singed nasal hair, hoarseness and soot in the mouth after a house fire is in the emergency room. SpO2 is 99% on oxygen and he is talking. What is the most appropriate airway management?',
      options: [
        'Early intubation with a large, uncut endotracheal tube by an experienced operator',
        'Observation on the ward with intubation if stridor develops',
        'Non-invasive ventilation through a full face mask',
        'High-flow nasal oxygen and nebulised adrenaline only',
        'Delayed intubation after 24 hours of fluid resuscitation'
      ],
      correctAnswer: 0,
      explanation: 'Hoarseness, deep facial and neck burns and soot indicate inhalation injury with a threatened airway. Oedema increases over the next 24–48 hours, especially during fluid resuscitation, so early controlled intubation is safer than waiting for stridor, when intubation may be impossible. A large tube allows bronchoscopy, and it must not be cut. The normal SpO2 is unreliable with carbon monoxide. NIV and high-flow oxygen do not secure the airway, and facial burns make a mask seal difficult.'
    },
    {
      id: 'q17',
      question: 'During laparoscopic cholecystectomy in steep reverse Trendelenburg, the end-tidal CO2 rises progressively from 4.5 to 6.5 kPa with stable blood pressure. Crepitus is felt over the abdominal wall and chest. Airway pressures are unchanged. What is the most likely explanation?',
      options: [
        'Venous gas embolism',
        'Endobronchial intubation',
        'Subcutaneous (extraperitoneal) CO2 insufflation',
        'Malignant hyperthermia',
        'Exhaustion of the soda lime in the anaesthetic circuit'
      ],
      correctAnswer: 2,
      explanation: 'A progressive rise in end-tidal CO2 with crepitus over the abdominal wall and chest indicates extraperitoneal or subcutaneous insufflation, which increases CO2 absorption. Venous gas embolism typically causes a sudden fall in end-tidal CO2 with cardiovascular collapse. Endobronchial intubation would raise airway pressures and cause desaturation. Malignant hyperthermia causes rising CO2 with tachycardia, rigidity and hyperthermia, without crepitus. Exhausted soda lime raises inspired CO2 but does not cause surgical emphysema.'
    },
    {
      id: 'q18',
      question: 'A 25-year-old man with a flail chest from a road traffic crash has a small right pneumothorax on his radiograph. He needs intubation and ventilation for transfer by road to a regional centre 3 hours away. What should be done before departure?',
      options: [
        'Nothing further because the pneumothorax is small',
        'Insert a right intercostal chest drain',
        'Perform needle aspiration only',
        'Avoid PEEP and proceed without a drain',
        'Repeat the chest radiograph on arrival'
      ],
      correctAnswer: 1,
      explanation: 'Positive pressure ventilation can rapidly convert a small pneumothorax into a tension pneumothorax, and decompression in a moving vehicle is difficult. A chest drain should be inserted before transfer in a ventilated patient with a pneumothorax. Needle aspiration is not durable. Avoiding PEEP does not remove the risk, and a small pneumothorax is not safe to leave in a patient about to receive positive pressure. Repeating imaging on arrival delays recognition until after harm.'
    },
    {
      id: 'q19',
      question: 'A man ventilated in volume assist-control with a set rate of 12 breaths per minute is breathing at 32 breaths per minute. He is agitated and sweating, and his PaCO2 is 3.6 kPa with a pH of 7.52 on the latest gas. What is the most appropriate first step?',
      options: [
        'Reduce the set rate from 12 to 8 breaths per minute',
        'Increase the tidal volume to reduce his respiratory drive',
        'Give a neuromuscular blocking drug immediately',
        'Make the trigger less sensitive so that fewer of his efforts are detected',
        'Assess and treat pain, distress and their causes, and adjust sedation or mode'
      ],
      correctAnswer: 4,
      explanation: 'In assist-control every triggered breath is a full mandatory breath, so a patient breathing at 32 per minute receives 32 full breaths and becomes hypocapnic and alkalaemic. Reducing the set rate has no effect because the patient is triggering above it. The right approach is to find and treat the cause: pain, agitation, hypoxia, delirium, sepsis or a full bladder, then adjust analgesia, sedation or mode. Larger tidal volumes worsen alkalosis. Paralysis is not first-line. A deliberately insensitive trigger increases work of breathing and causes ineffective efforts.'
    },
    {
      id: 'q20',
      question: 'A woman ventilated for 10 days after a major burn repeatedly fails spontaneous breathing trials, developing tachypnoea, hypertension and new crackles within 20 minutes. Her BNP is raised and she is 6 litres positive on fluid balance. What is the most likely cause of weaning failure?',
      options: [
        'Ventilator-induced diaphragmatic dysfunction',
        'Critical illness polyneuropathy',
        'Oversedation',
        'Weaning-induced pulmonary oedema',
        'Hypophosphataemia'
      ],
      correctAnswer: 3,
      explanation: 'Removing positive pressure increases venous return and left ventricular afterload. In a fluid-overloaded patient this can precipitate pulmonary oedema during the trial, producing tachypnoea, hypertension and crackles, supported by the raised BNP and positive balance. Diuresis and sometimes vasodilators allow weaning. Diaphragmatic dysfunction, polyneuropathy and hypophosphataemia cause weakness but not crackles and hypertension. Oversedation would produce a drowsy patient with poor effort rather than this picture.'
    },
    {
      id: 'q21',
      question: 'A man ventilated for 72 hours after major abdominal surgery has the tube cuff pressure measured at 50 cmH2O by the nurse. What is the main risk if this is not corrected?',
      options: [
        'Microaspiration of oropharyngeal secretions around the cuff',
        'Accidental extubation because the cuff will deflate',
        'Increased risk of oesophageal intubation',
        'Reduced tidal volume delivery from a cuff leak',
        'Tracheal mucosal ischaemia leading to stenosis or fistula'
      ],
      correctAnswer: 4,
      explanation: 'Cuff pressures above about 30 cmH2O exceed tracheal mucosal capillary perfusion pressure, causing ischaemia, ulceration and later tracheal stenosis, tracheomalacia or tracheo-oesophageal fistula. Microaspiration and leak are the risks of a cuff pressure that is too low, below about 20 cmH2O. A high cuff pressure does not cause deflation or extubation, and oesophageal intubation relates to placement, not cuff pressure. The target is 20–30 cmH2O, checked regularly with a manometer.'
    },
    {
      id: 'q22',
      question: 'In a district hospital without blood gas analysis, a ventilated patient on FiO2 0.6 has an SpO2 of 90%, bilateral opacities on lung ultrasound after sepsis from a necrotising soft tissue infection, and no evidence of heart failure. Which statement about ARDS diagnosis applies?',
      options: [
        'ARDS cannot be diagnosed without an arterial PaO2',
        'ARDS cannot be diagnosed without a chest radiograph or CT scan',
        'ARDS requires PEEP of at least 10 cmH2O before oxygenation is measured',
        'An SpO2/FiO2 ratio of 150 meets the Kigali modified criteria for ARDS',
        'The SpO2/FiO2 ratio is valid only when SpO2 is 100%'
      ],
      correctAnswer: 3,
      explanation: 'The Kigali modification uses an SpO2/FiO2 ratio of 315 or less, valid when SpO2 is 97% or less, accepts lung ultrasound as imaging and does not require PEEP. Here 90 ÷ 0.6 is 150, which meets the criterion. The newer global definition similarly accepts SpO2/FiO2 and ultrasound. Arterial blood gases and radiography are not essential under these modifications. The Berlin definition requires PEEP of 5, not 10, cmH2O. An SpO2 of 100% makes the ratio unreliable, not valid.'
    },
    {
      id: 'q23',
      question: 'A 70 kg man undergoing a 4-hour open right hemicolectomy is being ventilated in theatre. Which intraoperative ventilation strategy is best supported by evidence to reduce postoperative pulmonary complications?',
      options: [
        'Tidal volume 6–8 mL/kg predicted body weight with PEEP 6–8 cmH2O',
        'Tidal volume 10–12 mL/kg actual body weight with zero PEEP',
        'Tidal volume 6 mL/kg with PEEP 15 cmH2O and repeated recruitment manoeuvres',
        'Tidal volume 12 mL/kg predicted body weight with FiO2 1.0 throughout',
        'Spontaneous breathing through a laryngeal mask airway without support'
      ],
      correctAnswer: 0,
      explanation: 'The IMPROVE trial showed that 6–8 mL/kg predicted body weight with PEEP of 6–8 cmH2O and recruitment manoeuvres reduced major pulmonary and extrapulmonary complications after abdominal surgery, compared with 10–12 mL/kg without PEEP. The PROVHILO trial found that high PEEP (12 cmH2O) with recruitment added hypotension without benefit. Large tidal volumes and prolonged high FiO2 are not protective. An unsupported laryngeal mask is unsuitable for a long open laparotomy needing muscle relaxation.'
    },
    {
      id: 'q24',
      question: 'A 3-year-old child, 14 kg, needs intubation for a severe chest infection. Which uncuffed endotracheal tube internal diameter is the most appropriate initial choice?',
      options: [
        '3.0 mm',
        '3.5 mm',
        '4.5–5.0 mm',
        '6.0 mm',
        '7.0 mm'
      ],
      correctAnswer: 2,
      explanation: 'The usual formula for an uncuffed tube is (age ÷ 4) + 4, giving 4.75 mm for a 3-year-old, so a 4.5–5.0 mm tube is chosen, with one size larger and smaller ready. A cuffed tube would be about half a size smaller. Sizes of 3.0–3.5 mm suit neonates and young infants and would cause high resistance and a large leak. Sizes of 6.0–7.0 mm are for older children and adults and risk laryngeal and subglottic injury in a toddler.'
    },
    {
      id: 'q25',
      question: 'A man with a severe head injury has been ventilated for 5 days. His GCS remains 6 with poor cough and copious secretions, and prolonged ventilation is expected. His family ask about tracheostomy. Which statement is most accurate?',
      options: [
        'Early tracheostomy within 4 days reduces mortality in all ventilated patients',
        'Tracheostomy can reduce sedation needs, dead space and work of breathing, and is reasonable here',
        'Tracheostomy should never be performed before 21 days of ventilation',
        'Percutaneous tracheostomy is contraindicated in all head-injured patients',
        'A displaced tracheostomy in the first week should always be blindly reinserted'
      ],
      correctAnswer: 1,
      explanation: 'In a patient with persisting low GCS, poor airway protection and an expected prolonged course, tracheostomy offers comfort, less sedation, lower dead space and easier secretion clearance and weaning. The TracMan trial found that early tracheostomy did not reduce mortality, so it is not universally beneficial, but there is no rule to wait 21 days. Percutaneous tracheostomy is widely used in head injury. A displaced tracheostomy before the tract matures risks a false passage; oral intubation is often safer.'
    }
  ]
};

export default article;
