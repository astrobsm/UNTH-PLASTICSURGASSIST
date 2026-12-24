import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Critical Care Essentials: Monitoring, Shock, Sepsis, Ventilation and Organ Support`,

  overview: `Surgical critical care is the care of surgical patients whose organ function is failing or at serious risk of failing: the patient after major emergency laparotomy, the polytrauma victim, the septic patient with peritonitis or necrotising soft tissue infection, the patient with major burns, and the patient whose elective operation has gone wrong. These patients die not usually from the operation itself but from what follows it: unrecognised hypovolaemia, uncontrolled sepsis, respiratory failure, acute kidney injury, bleeding and the complications of prolonged immobility and invasive devices. The surgeon who understands critical care recognises deterioration earlier, operates at the right time, controls the source of sepsis decisively and works as an equal partner with anaesthetists and intensivists.

The core of the discipline is simple to state and hard to deliver. Oxygen must reach the tissues, so airway, breathing and circulation must be secured and monitored. The cause of the illness must be found and treated, which in surgical patients very often means an operation or a drain. Failing organs must be supported while they recover. And the harm caused by intensive care itself (ventilator-associated pneumonia, line infections, pressure injuries, delirium, venous thromboembolism, muscle wasting) must be prevented by disciplined routine.

In Nigeria and much of West Africa critical care beds are few, concentrated in teaching hospitals, and often staffed by anaesthetists and surgeons rather than dedicated intensivists. Ventilators, infusion pumps, blood gas analysers, dialysis and reliable oxygen may be scarce, and families usually pay out of pocket. Much critical care is therefore delivered in high-dependency areas, recovery rooms and surgical wards. This makes the principles in this lecture more important, not less: early warning scores, clinical assessment of perfusion, good fluid practice, prompt antibiotics, timely source control and simple preventive bundles save lives even without sophisticated equipment.

This lecture covers the organisation of surgical critical care and admission decisions, the physiology of oxygen delivery and shock, monitoring and its interpretation, fluid and vasoactive therapy, sepsis and septic shock, respiratory failure and mechanical ventilation including ARDS, acute kidney injury, nutrition and gastrointestinal problems including abdominal compartment syndrome, sedation, analgesia and delirium, haematological and metabolic care, the critically ill trauma and postoperative patient, prevention of ICU complications, special patient groups, prognosis and ethics, and practice in resource-limited settings.`,

  learningObjectives: [
    `Identify which surgical patients need high-dependency or intensive care, using early warning scores and clinical criteria, and describe how a surgical ICU is organised`,
    `Explain the physiology of oxygen delivery and consumption and classify shock into hypovolaemic, distributive, cardiogenic and obstructive types`,
    `Select and interpret appropriate monitoring, including arterial blood gases, lactate, central venous measurements, urine output and tests of fluid responsiveness`,
    `Prescribe fluids and vasoactive drugs rationally in the shocked surgical patient`,
    `Define sepsis and septic shock by the Sepsis-3 criteria and deliver the hour-1 bundle, including timely source control`,
    `Manage acute respiratory failure, choose between oxygen therapy, non-invasive ventilation and intubation, and apply lung-protective ventilation, prone positioning and weaning protocols`,
    `Stage acute kidney injury by KDIGO criteria, prevent it and recognise the indications for renal replacement therapy`,
    `Plan nutrition, stress ulcer prophylaxis, thromboprophylaxis, glucose control, transfusion and sedation for the critically ill surgical patient`,
    `Recognise and manage abdominal compartment syndrome and the lethal triad of trauma`,
    `Apply preventive bundles for ventilator-associated pneumonia, catheter-related infections, pressure injuries and delirium, and adapt critical care to a resource-limited setting`,
  ],

  sections: [
    {
      title: `Scope, organisation and admission decisions`,
      content: `Critical care is organised by level of need rather than by location. A common framework, originating in the United Kingdom, grades patients as follows.

| Level | Patient | Typical setting |
|---|---|---|
| Level 0 | Needs can be met on an ordinary ward | Surgical ward |
| Level 1 | At risk of deterioration, or recently stepped down; needs closer observation or outreach support | Ward with outreach, step-down beds |
| Level 2 | Needs detailed observation or support of a single failing organ, or postoperative care after major surgery | High-dependency unit (HDU) |
| Level 3 | Needs advanced respiratory support alone, or support of two or more organ systems | Intensive care unit (ICU) |

The surgical ICU receives three broad groups: planned admissions after major elective surgery (oesophagectomy, major hepatic resection, cardiac and major vascular surgery, prolonged free flap reconstruction in a high-risk patient), unplanned admissions after emergency surgery (perforated viscus, ischaemic bowel, anastomotic leak, necrotising fasciitis), and trauma and burns.`,
      subsections: [
        {
          title: `Epidemiology and burden`,
          content: `Worldwide, sepsis is one of the commonest causes of death in hospital, and a large share of sepsis in surgical units arises from intra-abdominal infection, soft tissue infection and postoperative complications. Emergency laparotomy carries a far higher mortality than elective abdominal surgery, and older patients undergoing emergency surgery carry the highest risk. Failure to rescue, meaning death after a treatable complication, explains much of the variation in surgical mortality between hospitals; hospitals with similar complication rates differ mainly in how well they recognise and treat those complications.

In sub-Saharan Africa, surveys of critical care capacity have repeatedly shown very few ICU beds relative to population, shortages of ventilators, monitors and trained nurses, and unreliable oxygen supply. Nigerian teaching hospital series describe ICU populations dominated by trauma (especially road traffic head injury), obstetric emergencies, postoperative patients and sepsis, with high mortality, frequent late referral and frequent discharge against medical advice for financial reasons. Precise national figures are not reliably available, and local audit is the best guide to a unit's own outcomes.`,
        },
        {
          title: `Who should go to HDU or ICU`,
          content: `Admission is a clinical judgement that weighs the severity of illness, the likelihood that intensive support will change the outcome, the patient's wishes and the resources available. Useful triggers include:

- A persistently high early warning score (for example NEWS2 of 7 or more, or any single parameter scoring 3 that does not respond promptly to treatment)
- Hypotension or a rising lactate despite initial fluid resuscitation
- Respiratory failure needing more than simple oxygen, or a threatened airway
- Reduced consciousness (GCS 8 or below needs airway protection)
- Oliguria not responding to fluids, or rising creatinine with acidosis or hyperkalaemia
- High-risk postoperative patients, for example a predicted mortality of 5% or more on a validated risk score after emergency laparotomy

Admission should not be delayed waiting for a bed to become available somewhere else; resuscitation starts where the patient is. Equally, an ICU bed should not be used to prolong dying when no recoverable condition exists, and this decision is best made openly with the family.`,
        },
        {
          title: `The multidisciplinary team`,
          content: `Good surgical critical care depends on a team: the intensivist or anaesthetist, the operating surgeon, critical care nurses (ideally one nurse to one ventilated patient), physiotherapists, pharmacists, dietitians, microbiologists and, increasingly, outreach teams who review deteriorating patients on the wards. The operating surgeon remains responsible for surgical decisions: re-laparotomy, drainage, debridement and the timing of definitive repair. A structured daily ward round with a checklist, and clear communication at handover, prevent omissions. The surgeon should always ask on the ICU round whether a surgical cause explains the patient's failure to improve.`,
        },
      ],
    },
    {
      title: `Physiology of oxygen delivery and shock`,
      content: `Every intervention in critical care aims, directly or indirectly, to match oxygen delivery to the tissues with their oxygen demand.

**Oxygen delivery (DO2)** = cardiac output × arterial oxygen content (CaO2) × 10, giving mL of oxygen per minute.

**Arterial oxygen content (CaO2)** = (1.34 × haemoglobin in g/dL × SaO2) + (0.003 × PaO2 in mmHg).

The dissolved oxygen term is tiny, so oxygen content depends almost entirely on haemoglobin and its saturation. A normal adult delivers about 1,000 mL of oxygen per minute and consumes about 250 mL per minute (VO2), so normal oxygen extraction is about 25%. When delivery falls, the tissues first extract more oxygen, which lowers mixed venous saturation. When extraction can rise no further, consumption becomes supply dependent, cells switch to anaerobic metabolism, lactate accumulates and organs fail.

The practical consequences are clear. Oxygen delivery can be improved by raising cardiac output (fluids, inotropes, treating arrhythmias), raising saturation (oxygen, ventilation, PEEP) or raising haemoglobin (transfusion). Demand can be reduced by treating fever, pain, agitation, shivering and work of breathing, which is one reason sedation and ventilation help the shocked patient.`,
      subsections: [
        {
          title: `Definition and classification of shock`,
          content: `Shock is acute circulatory failure in which tissue oxygen delivery is inadequate for cellular needs. Hypotension is common but not essential; compensated shock with normal blood pressure, tachycardia, cool peripheries and raised lactate is common in young trauma patients.

| Type | Mechanism | Surgical examples | Typical haemodynamics |
|---|---|---|---|
| Hypovolaemic | Loss of circulating volume | Haemorrhage, burns, bowel obstruction, vomiting, fistula losses | Low CVP, low cardiac output, high SVR, cold peripheries |
| Distributive | Vasodilatation and capillary leak | Septic shock, anaphylaxis, neurogenic shock, adrenal crisis | Low SVR, cardiac output often high after filling, warm peripheries early |
| Cardiogenic | Pump failure | Perioperative myocardial infarction, arrhythmia, myocardial contusion | High CVP, low cardiac output, high SVR, pulmonary oedema |
| Obstructive | Obstruction to filling or outflow | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism | High CVP, low cardiac output, distended neck veins |

Patients often have more than one type at once: a patient with faecal peritonitis is hypovolaemic from third-space loss and vomiting, distributive from sepsis, and may develop septic cardiomyopathy.`,
        },
        {
          title: `Recognising shock at the bedside`,
          content: `Clinical signs of hypoperfusion are often more useful than any single number.

- **Mentation**: anxiety, confusion or drowsiness
- **Skin**: cool, mottled peripheries; capillary refill time longer than 3 seconds; a mottling score that rises from the knees upward
- **Kidneys**: urine output below 0.5 mL/kg/h
- **Heart and vessels**: tachycardia, narrow pulse pressure in hypovolaemia, wide pulse pressure in early sepsis, hypotension (systolic below 90 mmHg or mean arterial pressure below 65 mmHg)
- **Metabolic**: lactate above 2 mmol/L, metabolic acidosis with a negative base excess

The shock index (heart rate divided by systolic pressure) above 1.0 suggests significant hypovolaemia in trauma and correlates with transfusion need. Elderly patients, those on beta blockers and well-conditioned athletes may not become tachycardic, and hypotension appears late in children, so a normal heart rate or blood pressure must never be taken as reassurance on its own.`,
        },
      ],
    },
    {
      title: `Monitoring and its interpretation`,
      content: `Monitoring is useful only if somebody looks at it, understands it and acts on it. Every monitored variable should have a target and an action plan. Basic monitoring for every critically ill surgical patient includes continuous ECG, pulse oximetry, non-invasive or invasive blood pressure, respiratory rate, temperature, hourly urine output through a catheter, fluid balance charting, conscious level and regular blood glucose. Clinical examination, repeated by the same person, remains the most sensitive monitor of all.`,
      subsections: [
        {
          title: `Invasive pressure monitoring`,
          content: `An **arterial line**, usually radial, gives beat-to-beat blood pressure in unstable patients and those on vasopressors, and allows repeated blood gas sampling. The modified Allen test is often performed beforehand, although its predictive value is limited. Complications include haematoma, thrombosis, distal ischaemia, infection and accidental intra-arterial drug injection.

A **central venous catheter**, in the internal jugular, subclavian or femoral vein, allows infusion of vasopressors and irritant drugs, measurement of central venous pressure (CVP) and central venous oxygen saturation (ScvO2), and parenteral nutrition. Ultrasound guidance reduces failed punctures, arterial puncture and pneumothorax and is now the standard for internal jugular cannulation. Placement should be confirmed (chest radiograph or ultrasound) before vasopressors are infused through a neck or chest line.

A single CVP value predicts fluid responsiveness poorly and should not be used alone to decide whether to give fluid. A very low CVP with clinical shock supports hypovolaemia; a high and rising CVP with poor response to fluid suggests that more fluid will cause harm, or points to right heart failure, tamponade or tension pneumothorax. The pulmonary artery catheter is now used rarely outside cardiac surgery because trials have not shown benefit in general critical care.`,
        },
        {
          title: `Blood gases, lactate and venous saturation`,
          content: `Arterial blood gas analysis gives oxygenation (PaO2 and the PaO2/FiO2 ratio), ventilation (PaCO2) and acid–base status. A systematic approach works best.

1. Look at the pH: acidaemia (below 7.35) or alkalaemia (above 7.45).
2. Decide whether the primary process is respiratory (PaCO2) or metabolic (bicarbonate and base excess).
3. Check compensation: expected PaCO2 in metabolic acidosis is about 1.5 × bicarbonate + 8 (± 2) mmHg (Winter's formula).
4. In metabolic acidosis, calculate the anion gap (sodium minus the sum of chloride and bicarbonate; normal about 8–12 mmol/L) and correct it for a low albumin.
5. Match the result to the clinical picture.

A **raised anion gap acidosis** in surgical patients usually means lactic acidosis (shock, ischaemic bowel), ketoacidosis or renal failure. A **normal anion gap (hyperchloraemic) acidosis** follows large volumes of 0.9% saline, or bicarbonate loss from diarrhoea, fistulae or ureteric diversion.

**Lactate** above 2 mmol/L marks hypoperfusion or cellular stress and above 4 mmol/L carries a markedly higher mortality. Not all hyperlactataemia is due to hypoxia: adrenaline infusion, liver failure, metformin and seizures raise it too. Falling lactate (lactate clearance) over the first hours suggests effective resuscitation. A persistently rising lactate in a patient with abdominal pain should raise suspicion of mesenteric ischaemia or a missed surgical source.

**ScvO2** below about 70% suggests that delivery is inadequate for demand (low cardiac output, anaemia, hypoxaemia). A normal or high ScvO2 does not exclude shock, because sepsis impairs cellular oxygen extraction. The venous–arterial CO2 gap (above 6 mmHg) is another marker of inadequate cardiac output.`,
        },
        {
          title: `Assessing fluid responsiveness`,
          content: `A patient is fluid responsive if stroke volume rises by more than about 10–15% after a fluid challenge. Only about half of haemodynamically unstable ICU patients are fluid responsive, so giving fluid to everyone causes harmful overload in the other half.

| Test | How it is done | Limitations |
|---|---|---|
| Fluid challenge | 250–500 mL crystalloid over 10–15 minutes, observing pulse, blood pressure, perfusion and, ideally, stroke volume | Each challenge adds fluid even if negative |
| Passive leg raise | Lift legs to 45 degrees from semi-recumbent; watch stroke volume or pulse pressure for 60–90 seconds | Needs a real-time cardiac output measure; unreliable with raised intra-abdominal pressure |
| Pulse pressure variation | Variation above about 12% suggests responsiveness | Valid only in sedated, fully ventilated patients in sinus rhythm with adequate tidal volume |
| Point-of-care ultrasound | Inferior vena cava size and collapse, ventricular filling and function, B lines, pericardial fluid | Operator dependent; IVC size poorly predictive alone |

Point-of-care ultrasound is particularly valuable in resource-limited settings because a single portable machine answers several questions at once: is the heart empty, failing or compressed by a pericardial effusion, is there a pneumothorax, free intraperitoneal fluid, or pulmonary oedema.`,
        },
      ],
    },
    {
      title: `Fluid therapy and vasoactive support`,
      content: `Fluids are drugs, with indications, doses and side effects. They are given for four purposes: resuscitation, routine maintenance, replacement of ongoing losses, and redistribution. Maintenance needs for an adult are about 25–30 mL/kg/day of water with about 1 mmol/kg/day of sodium, potassium and chloride and 50–100 g/day of glucose to limit starvation ketosis. Most critically ill surgical patients receive large unintended volumes as drug diluents and line flushes, and this fluid creep must be counted.`,
      subsections: [
        {
          title: `Choice of fluid`,
          content: `| Fluid | Composition | Use | Cautions |
|---|---|---|---|
| 0.9% sodium chloride | Sodium 154, chloride 154 mmol/L | Resuscitation, hypochloraemic alkalosis (gastric outlet obstruction), brain injury | Hyperchloraemic acidosis with large volumes |
| Hartmann's or Ringer's lactate | Sodium 131, chloride 111, potassium 5, lactate 29 mmol/L | First choice for most resuscitation | Slightly hypotonic; avoid in severe brain injury |
| Plasma-Lyte 148 | Balanced, acetate and gluconate buffers | Resuscitation | Cost and availability |
| 5% dextrose | Free water | Maintenance water, hypernatraemia | Useless for resuscitation; hyponatraemia |
| Human albumin 4–5% | Colloid | Selected septic shock patients after large crystalloid volumes | Cost; avoid in traumatic brain injury |
| Hydroxyethyl starch | Synthetic colloid | Should not be used in sepsis or critical illness | Increased acute kidney injury and need for dialysis |
| Blood and blood products | Red cells, plasma, platelets, cryoprecipitate | Haemorrhage, anaemia, coagulopathy | Transfusion reactions, infection risk, cost |

Large pragmatic trials have shown that balanced crystalloids produce slightly fewer major adverse kidney events than 0.9% saline in critically ill adults, while other trials found little difference; most guidelines now favour balanced crystalloids for resuscitation. Synthetic starches increase kidney injury and should be avoided. Albumin is a reasonable addition in septic shock when large volumes of crystalloid have been needed.`,
        },
        {
          title: `The phases of fluid therapy`,
          content: `A useful mental model divides fluid management into four phases, often summarised as ROSE.

- **Resuscitation**: rapid boluses to restore perfusion in the first minutes to hours
- **Optimisation**: smaller, targeted challenges guided by responsiveness
- **Stabilisation**: maintenance only, avoiding further positive balance
- **Evacuation (de-resuscitation)**: removing accumulated fluid with diuretics or renal replacement therapy once shock has resolved

A persistently positive fluid balance is independently associated with higher mortality, prolonged ventilation, abdominal compartment syndrome, impaired anastomotic healing and wound complications. Once the patient is no longer shocked, the question each day should be how to get the fluid off.`,
        },
        {
          title: `Vasopressors and inotropes`,
          content: `When hypotension persists despite adequate filling, vasopressors restore perfusion pressure. Noradrenaline can be started through a well-functioning large peripheral cannula while central access is secured, rather than delaying it.

| Drug | Main action | Usual adult dose range | Notes |
|---|---|---|---|
| Noradrenaline | Alpha 1 agonist with modest beta 1 effect | 0.05–0.5 microgram/kg/min by infusion, titrated to MAP | First-line vasopressor in septic and most vasodilatory shock |
| Vasopressin | V1 receptor vasoconstriction | 0.03 units/min, fixed dose | Added to spare noradrenaline in septic shock |
| Adrenaline | Alpha and beta agonist | 0.05–0.5 microgram/kg/min | Second-line in septic shock; first-line in anaphylaxis; raises lactate |
| Dobutamine | Beta 1 agonist, inotrope | 2.5–20 microgram/kg/min | Low cardiac output despite adequate MAP and filling |
| Dopamine | Dose-dependent mixed effects | Not recommended routinely | More arrhythmias than noradrenaline in septic shock |

The usual target is a mean arterial pressure of 65 mmHg. A higher target may suit chronically hypertensive patients, but trials have not shown a general benefit from higher targets, and older patients may do as well with permissive lower targets. Vasopressors do not replace volume: a hypovolaemic patient on high-dose vasopressor has a normal blood pressure but ischaemic gut, kidneys and limbs.`,
        },
      ],
    },
    {
      title: `Sepsis and septic shock`,
      content: `**Sepsis** is life-threatening organ dysfunction caused by a dysregulated host response to infection (Sepsis-3, 2016). Organ dysfunction is identified clinically as an acute increase of 2 points or more in the Sequential (Sepsis-related) Organ Failure Assessment (SOFA) score. **Septic shock** is the subset of sepsis in which circulatory, cellular and metabolic abnormalities are profound enough to increase mortality substantially: vasopressors are needed to keep the mean arterial pressure at 65 mmHg or more, and the serum lactate is above 2 mmol/L despite adequate fluid resuscitation. Hospital mortality in septic shock commonly exceeds 40%.

The older SIRS criteria (temperature, heart rate, respiratory rate, white cell count) are sensitive but non-specific and are no longer used to define sepsis, although they remain a useful prompt that a patient may be infected.`,
      subsections: [
        {
          title: `The SOFA score and screening tools`,
          content: `| System | Variable | Score rises as |
|---|---|---|
| Respiration | PaO2/FiO2 ratio | Ratio falls below 400, 300, 200 (ventilated) and 100 (ventilated) |
| Coagulation | Platelet count | Count falls below 150, 100, 50 and 20 × 10⁹/L |
| Liver | Bilirubin | Bilirubin rises above 20, 33, 102 and 204 micromol/L |
| Cardiovascular | MAP and vasoactive drugs | MAP below 70 mmHg, then dobutamine or low-dose, then higher-dose vasopressors |
| Central nervous system | Glasgow Coma Scale | GCS falls from 15 through 13–14, 10–12, 6–9 and below 6 |
| Renal | Creatinine or urine output | Creatinine rises above 110 micromol/L, or urine output falls below 500 then 200 mL/day |

Each system scores 0–4. The quick SOFA (qSOFA: respiratory rate 22/min or more, altered mentation, systolic pressure 100 mmHg or less) identifies infected patients at higher risk of death, but the 2021 Surviving Sepsis Campaign guidelines recommend against using qSOFA alone as a screening tool because it misses many cases. Early warning scores such as NEWS2 are more sensitive for ward screening.`,
        },
        {
          title: `The hour-1 bundle`,
          content: `For a patient with suspected septic shock or a high likelihood of sepsis, the following should begin immediately and ideally be complete within the first hour:

1. Measure lactate, and remeasure within 2–4 hours if it is raised.
2. Take blood cultures (at least two sets) before antibiotics, provided this does not delay them.
3. Give broad-spectrum intravenous antibiotics.
4. Begin rapid crystalloid for hypotension or lactate of 4 mmol/L or more; the guideline suggests about 30 mL/kg within the first 3 hours, adjusted to the patient's response and comorbidity.
5. Start vasopressors if hypotension persists during or after fluid, to keep the mean arterial pressure at 65 mmHg or more.

The 2021 guidelines recommend antibiotics within one hour for possible septic shock or probable sepsis. Where sepsis is possible but shock is absent, a rapid assessment of up to 3 hours is acceptable before antibiotics if infection remains uncertain. Every hour of delay in antibiotics in septic shock is associated with higher mortality in observational studies.`,
        },
        {
          title: `Antimicrobial therapy`,
          content: `The choice of empirical antibiotic depends on the likely source, local resistance patterns, recent antibiotic exposure, hospital stay and immune status. For community-acquired intra-abdominal sepsis a typical regimen is a third-generation cephalosporin with metronidazole, or a beta-lactam/beta-lactamase inhibitor combination such as piperacillin–tazobactam. Hospital-acquired and postoperative infections, prior broad-spectrum antibiotic use and known colonisation call for cover against resistant Gram-negative organisms (for example a carbapenem where extended-spectrum beta-lactamase producers are prevalent), and meticillin-resistant Staphylococcus aureus cover where it is likely. Necrotising soft tissue infection is commonly treated with broad cover plus clindamycin for its antitoxin effect.

Principles that apply everywhere:

- Give the first dose promptly and in full; loading doses are needed because volume of distribution is increased in sepsis.
- Know your local antibiogram. Many Nigerian hospitals report high rates of resistant Gram-negative organisms, and empirical regimens should follow local microbiology data rather than textbooks written elsewhere.
- Review daily and de-escalate to a narrower agent when culture results return.
- Shorter courses are adequate once the source is controlled: a landmark trial of complicated intra-abdominal infection showed that about 4 days of antibiotics after adequate source control was as effective as longer courses.
- Monitor drug levels for aminoglycosides and vancomycin where available, especially in kidney injury.`,
        },
        {
          title: `Source control`,
          content: `Source control is the defining surgical contribution to sepsis care. It means the physical measures used to eliminate a source of infection, control ongoing contamination and restore anatomy and function. The guidelines recommend that a source needing intervention be identified rapidly and controlled as soon as is medically and logistically practical. The 2016 guidelines gave a ceiling of 6–12 hours from diagnosis; the 2021 update dropped the fixed time but kept the principle that delay costs lives, and in septic shock or necrotising infection control should be achieved within hours, not the next day.

| Principle | Examples |
|---|---|
| Drainage | Percutaneous drainage of an abscess, incision and drainage, empyema drainage |
| Debridement | Excision of necrotic tissue in necrotising fasciitis, infected pancreatic necrosis (step-up approach) |
| Device removal | Removal of an infected central line, urinary catheter or implant |
| Definitive control | Repair or resection of a perforated viscus, resection of infarcted bowel, cholecystectomy, appendicectomy |

The least invasive intervention that achieves control is preferred, so image-guided drainage is chosen over laparotomy for a single accessible abscess. In the physiologically exhausted patient a damage control approach (rapid resection, temporary closure, delayed anastomosis) may be safer than a long definitive operation. A patient with sepsis who fails to improve after 48–72 hours of appropriate antibiotics should be assumed to have an uncontrolled source until proven otherwise.`,
        },
        {
          title: `Adjuncts in septic shock`,
          content: `- **Corticosteroids**: for septic shock needing ongoing vasopressors (the 2021 guidelines use noradrenaline or adrenaline at 0.25 microgram/kg/min or more for at least 4 hours as the trigger), the guidelines suggest intravenous hydrocortisone 200 mg/day (often 50 mg 6 hourly). Trials show faster resolution of shock; the effect on mortality is inconsistent.
- **Blood glucose**: start insulin when glucose is 10 mmol/L or above on two occasions. The Surviving Sepsis Campaign targets 8–10 mmol/L, and many units use a range of about 6–10 mmol/L.
- **Bicarbonate**: not recommended for lactic acidosis unless the pH is 7.2 or below with acute kidney injury.
- **Blood products**: restrictive red cell transfusion threshold of 7 g/dL in most patients.
- **Thromboprophylaxis** and **stress ulcer prophylaxis** in those at risk.
- **Early goal-directed therapy**, once widely recommended, did not improve survival in three large multicentre trials (ProCESS, ARISE and ProMISe), and the protocol targets of CVP and ScvO2 are no longer required.`,
        },
      ],
    },
    {
      title: `Respiratory failure and mechanical ventilation`,
      content: `Respiratory failure is the commonest reason for ICU admission after surgery. **Type 1 (hypoxaemic) respiratory failure** is a PaO2 below 8 kPa (60 mmHg) with a normal or low PaCO2, due to ventilation–perfusion mismatch or shunt: pneumonia, atelectasis, pulmonary oedema, ARDS, pulmonary embolism. **Type 2 (hypercapnic) respiratory failure** adds a PaCO2 above 6.5 kPa (about 50 mmHg), due to failure of the respiratory pump: opioid and residual neuromuscular blockade, exhaustion, chest wall injury, chronic obstructive disease or neuromuscular disease.

Upper abdominal and thoracic incisions reduce functional residual capacity for days after surgery, splinting from pain causes basal atelectasis, and secretion retention follows. Good analgesia (epidural or regional blocks where appropriate), early mobilisation, sitting up and chest physiotherapy prevent much postoperative respiratory failure.`,
      subsections: [
        {
          title: `Escalating respiratory support`,
          content: `| Support | Delivers | Best used for |
|---|---|---|
| Nasal cannulae and simple face masks | FiO2 up to about 0.4–0.6 | Mild hypoxaemia |
| Non-rebreathing mask with reservoir | FiO2 up to about 0.8 | Short-term emergency use |
| High-flow nasal oxygen | Up to 60 L/min, FiO2 up to 1.0, small PEEP effect | Type 1 failure, post-extubation support |
| Continuous positive airway pressure (CPAP) | PEEP, recruits alveoli | Atelectasis, pulmonary oedema |
| Bilevel non-invasive ventilation | Inspiratory support plus PEEP | Type 2 failure, especially COPD exacerbation |
| Invasive mechanical ventilation | Full control of oxygenation and ventilation | Failure of the above, or airway protection |

Oxygen should be targeted rather than maximal: a saturation of 94–98% for most patients, and 88–92% for those at risk of hypercapnic failure. Non-invasive ventilation is relatively contraindicated soon after upper gastrointestinal anastomosis, with an unprotected airway, vomiting or ileus, facial injury and copious secretions, although it is used cautiously after some abdominal surgery.`,
        },
        {
          title: `Indications for intubation`,
          content: `- Inability to protect the airway (GCS 8 or below, burns or trauma threatening the airway)
- Refractory hypoxaemia despite high-flow oxygen or non-invasive ventilation
- Rising PaCO2 with respiratory acidosis and fatigue
- Shock needing high-dose vasopressors, to reduce the work of breathing
- Need for transfer, imaging or surgery in an unstable or agitated patient

Intubation of the critically ill patient is a high-risk procedure: hypoxaemia, hypotension and cardiac arrest are common. Preoxygenation, a checklist, a skilled operator, video laryngoscopy where available, fluid and vasopressor ready to give, and capnography to confirm tube position reduce these risks. Patients with burns of the face, stridor or hoarseness should be intubated early, before oedema makes it impossible.`,
        },
        {
          title: `Ventilator modes and initial settings`,
          content: `| Mode | How it works | Notes |
|---|---|---|
| Volume-controlled (assist control) | Set tidal volume delivered every breath; pressure varies | Guarantees minute ventilation; watch plateau pressure |
| Pressure-controlled | Set inspiratory pressure; tidal volume varies with compliance | Limits pressure; monitor tidal volume |
| Synchronised intermittent mandatory ventilation (SIMV) | Mandatory breaths with spontaneous breaths between | Older weaning mode, no clear advantage |
| Pressure support | Patient triggers every breath; ventilator assists | Weaning and spontaneous breathing |

Reasonable initial settings in an adult: tidal volume 6–8 mL/kg of predicted (ideal) body weight, respiratory rate 14–20/min adjusted to PaCO2 and pH, PEEP 5–8 cmH2O, FiO2 titrated to saturation of 92–96%. Predicted body weight is calculated from height and sex, not actual weight, because lung size follows height. Keep the plateau pressure at or below 30 cmH2O and the driving pressure (plateau minus PEEP) ideally at or below 15 cmH2O.`,
        },
        {
          title: `Acute respiratory distress syndrome`,
          content: `ARDS is acute, diffuse inflammatory lung injury with increased permeability and loss of aerated lung. The Berlin definition (2012) requires onset within one week of a known insult, bilateral opacities on chest imaging not fully explained by effusion, collapse or nodules, respiratory failure not fully explained by cardiac failure or fluid overload, and hypoxaemia on PEEP or CPAP of at least 5 cmH2O.

| Severity | PaO2/FiO2 (mmHg) | Approximate mortality in the original cohort |
|---|---|---|
| Mild | 201–300 | About 27% |
| Moderate | 101–200 | About 32% |
| Severe | 100 or below | About 45% |

Surgical causes include sepsis (especially abdominal), pneumonia, aspiration, major trauma, pulmonary contusion, massive transfusion, pancreatitis, burns and fat embolism. Management that has been shown to save lives:

- **Low tidal volume ventilation**: 6 mL/kg predicted body weight with plateau pressure at or below 30 cmH2O. The ARDS Network trial reduced mortality from about 40% to 31%.
- **Prone positioning** for at least 12–16 hours a day in moderate to severe ARDS (PaO2/FiO2 below 150), started early. The PROSEVA trial showed a large mortality reduction.
- **Adequate PEEP**, generally higher in moderate to severe disease, using a PEEP–FiO2 table.
- **Conservative fluid strategy** once shock has resolved, which shortens ventilation.
- **Permissive hypercapnia**, accepting a pH down to about 7.20–7.25 to allow small tidal volumes.
- Neuromuscular blockade for severe dyssynchrony (routine early paralysis did not improve survival in the ROSE trial), and extracorporeal membrane oxygenation in specialist centres for refractory cases.
- Corticosteroids are now conditionally suggested by some recent guidelines, but the evidence in ARDS not caused by COVID-19 remains debated and practice varies.

A 2023 global consensus proposed broadening the Berlin definition so that patients on high-flow nasal oxygen of at least 30 L/min can be included, the SpO2/FiO2 ratio can replace blood gases, and lung ultrasound can replace radiography in resource-limited settings. This is especially relevant where blood gas analysers and portable radiography are scarce.`,
        },
        {
          title: `Weaning, extubation and tracheostomy`,
          content: `Weaning starts as soon as the cause of respiratory failure is improving. A daily screen asks whether the patient is ready: improving underlying condition, FiO2 0.4 or below with PEEP 8 cmH2O or below, haemodynamic stability on no or low-dose vasopressor, adequate cough and conscious level. Ready patients undergo a **spontaneous breathing trial** of 30–120 minutes on low pressure support (5–8 cmH2O) or a T-piece. Coordinated daily sedation interruption and breathing trials shorten ventilation and improve survival.

A rapid shallow breathing index (respiratory rate divided by tidal volume in litres) above about 105 predicts weaning failure. Signs of a failing trial include tachypnoea, falling saturation, tachycardia, hypertension, sweating, agitation and paradoxical breathing.

Tracheostomy reduces dead space, sedation needs and laryngeal injury in patients expected to need prolonged ventilation. Early tracheostomy (within the first week) did not reduce mortality in large trials, so timing is individualised; patients with severe head injury, high cervical cord injury or major facial and airway burns often benefit from an earlier decision. Percutaneous dilatational tracheostomy at the bedside is widely used, with surgical tracheostomy preferred for difficult neck anatomy.`,
        },
      ],
    },
    {
      title: `Acute kidney injury`,
      content: `Acute kidney injury (AKI) affects a large proportion of ICU patients and is independently associated with higher mortality, longer stay and later chronic kidney disease. In surgical patients the commonest causes are hypovolaemia and hypotension, sepsis, nephrotoxic drugs (aminoglycosides, non-steroidal anti-inflammatory drugs, contrast), rhabdomyolysis after crush injury, electrical burns or compartment syndrome, abdominal compartment syndrome and urinary tract obstruction.`,
      subsections: [
        {
          title: `KDIGO staging`,
          content: `| Stage | Serum creatinine | Urine output |
|---|---|---|
| 1 | 1.5–1.9 times baseline, or rise of 26.5 micromol/L (0.3 mg/dL) or more within 48 hours | Below 0.5 mL/kg/h for 6–12 hours |
| 2 | 2.0–2.9 times baseline | Below 0.5 mL/kg/h for 12 hours or more |
| 3 | 3.0 times baseline, or 353.6 micromol/L (4.0 mg/dL) or more, or start of renal replacement therapy | Below 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |

Creatinine rises late and is diluted by fluid resuscitation, so urine output is the earlier signal in surgical patients. Sudden anuria in a catheterised patient is a blocked catheter until proven otherwise, and should be checked by flushing before any other conclusion is drawn.`,
        },
        {
          title: `Prevention and management`,
          content: `1. Restore circulating volume and perfusion pressure; avoid prolonged hypotension.
2. Stop or adjust nephrotoxic drugs and renally cleared drugs.
3. Exclude obstruction with bladder scan or ultrasound; flush or change the catheter.
4. Measure bladder pressure if the abdomen is tense.
5. Check potassium, bicarbonate, urea, calcium, phosphate and creatine kinase.
6. Avoid fluid overload; diuretics may help fluid balance but do not treat AKI itself.
7. Treat rhabdomyolysis with generous fluid to a high urine output and correction of electrolytes.

Indications for urgent **renal replacement therapy** are often remembered as AEIOU: refractory **A**cidosis, **E**lectrolyte disturbance (hyperkalaemia above about 6.5 mmol/L or with ECG changes despite medical treatment), certain **I**ntoxications, fluid **O**verload with pulmonary oedema, and **U**raemic complications (pericarditis, encephalopathy, bleeding). Trials comparing early with delayed start in patients without urgent indications have not shown benefit from starting early. Continuous therapy suits unstable patients; intermittent haemodialysis is acceptable and is often the only option in Nigerian units, and peritoneal dialysis is a valuable low-cost option for children and in settings without haemodialysis, provided the abdomen is intact.

Hyperkalaemia with ECG changes is treated immediately with intravenous calcium to stabilise the myocardium (UK Kidney Association guidance gives 30 mL of 10% calcium gluconate or 10 mL of 10% calcium chloride, while many older protocols use 10 mL of 10% calcium gluconate repeated until the ECG improves), then insulin with glucose (10 units of soluble insulin with 25 g of glucose, followed by glucose monitoring for hypoglycaemia), salbutamol nebulisation and removal of potassium by dialysis or binders.`,
        },
      ],
    },
    {
      title: `Nutrition and the gastrointestinal tract`,
      content: `Critical illness is a hypercatabolic state with rapid loss of muscle protein. Malnutrition is common in Nigerian surgical patients even before admission, especially after prolonged illness, malignancy, intestinal fistula or delayed presentation.`,
      subsections: [
        {
          title: `Nutritional support`,
          content: `- **Screen** all patients for nutritional risk on admission (for example with NUTRIC or NRS 2002).
- **Enteral first**: start enteral feeding within 24–48 hours in patients who cannot eat, once resuscitated and not on escalating vasopressors. Enteral feeding preserves gut barrier function and is cheaper and safer than parenteral nutrition.
- **Start low and build up**: early hypocaloric feeding (roughly 70% of estimated needs in the first days), advancing to about 25 kcal/kg/day and protein 1.2–2.0 g/kg/day over the first week.
- **Route**: nasogastric first; nasojejunal or feeding jejunostomy when gastric feeding fails or after upper gastrointestinal surgery. A feeding jejunostomy placed at laparotomy is useful when prolonged recovery is expected.
- **Parenteral nutrition**: when enteral feeding is impossible or insufficient, for example with a high-output proximal fistula, prolonged ileus or short bowel. Delaying supplementary parenteral nutrition for about a week in well-nourished patients was safe in a large trial; malnourished patients should start earlier.
- **Refeeding syndrome**: severely malnourished patients risk falling phosphate, potassium and magnesium with cardiac and respiratory failure. Start slowly, give thiamine before feeding and monitor electrolytes daily.

Feeding after bowel surgery and anastomosis is safe and does not increase leak rates; enhanced recovery principles apply in the ICU too.`,
        },
        {
          title: `Stress ulcer prophylaxis and ileus`,
          content: `Stress-related mucosal bleeding is uncommon but serious. Prophylaxis with a proton pump inhibitor or H2 antagonist is indicated for patients with risk factors: mechanical ventilation for more than 48 hours, coagulopathy, shock, major burns, severe head or spinal cord injury and a history of peptic ulcer bleeding. It is not needed for all ICU patients and may increase pneumonia and Clostridioides difficile infection.

Ileus is almost universal after laparotomy and is worsened by opioids, electrolyte disturbance (low potassium and magnesium), sepsis, fluid overload and immobility. Management is correction of the cause, nasogastric decompression if vomiting, opioid-sparing analgesia, early mobilisation and patience. Ileus that persists beyond the expected time, or that returns after initial recovery, should prompt a search for intra-abdominal collection, anastomotic leak or mechanical obstruction.`,
        },
        {
          title: `Intra-abdominal hypertension`,
          content: `Intra-abdominal pressure (IAP) is measured through the bladder: with the patient supine, 25 mL of saline is instilled into the empty bladder and pressure is read at end expiration with the transducer zeroed at the mid-axillary line. Normal IAP in critically ill adults is about 5–7 mmHg. The abdominal perfusion pressure (MAP minus IAP) is a useful companion measure, and the WSACS guidance suggests keeping it at about 60 mmHg or more.

| Term (WSACS 2013) | Definition |
|---|---|
| Intra-abdominal hypertension grade I | IAP 12–15 mmHg |
| Grade II | IAP 16–20 mmHg |
| Grade III | IAP 21–25 mmHg |
| Grade IV | IAP above 25 mmHg |
| Abdominal compartment syndrome | Sustained IAP above 20 mmHg with new organ dysfunction |
| Primary ACS | Due to injury or disease in the abdominopelvic region (trauma, pancreatitis, ruptured aneurysm) |
| Secondary ACS | Due to conditions outside the abdomen (massive resuscitation, burns, sepsis) |
| Recurrent (tertiary) ACS | ACS that returns after earlier medical or surgical treatment of primary or secondary ACS |

**Abdominal compartment syndrome** causes oliguria, rising airway pressures with hypoxaemia, falling cardiac output and raised intracranial pressure. Risk factors include massive fluid resuscitation, damage control laparotomy with tight closure, severe pancreatitis, burns of the trunk, ileus and haemoperitoneum. Medical measures come first: sedation and analgesia, neuromuscular blockade, nasogastric and rectal decompression, drainage of ascites, avoiding positive fluid balance and removing restrictive dressings or performing escharotomy of the trunk. Refractory ACS needs decompressive laparotomy with temporary abdominal closure (for example a vacuum-assisted dressing or a sterile plastic bag closure), which is lifesaving.`,
        },
      ],
    },
    {
      title: `Sedation, analgesia and delirium`,
      content: `Pain is the most undertreated problem in surgical ICU patients, and much agitation is pain. The modern approach is analgesia first, light sedation, daily awakening and active prevention of delirium. Deep sedation prolongs ventilation, increases delirium and is associated with higher mortality.`,
      subsections: [
        {
          title: `Analgesia and sedation`,
          content: `- **Analgesia**: regular paracetamol, opioid infusion or boluses (morphine or fentanyl), and regional techniques such as epidural or wound and plane catheters where appropriate. Ketamine in low doses spares opioids. Non-steroidal anti-inflammatory drugs are usually avoided because of kidney injury and bleeding risk.
- **Sedation**: propofol or dexmedetomidine are preferred to benzodiazepines because they allow faster awakening. Benzodiazepines are associated with more delirium but remain necessary for alcohol withdrawal and seizures. Where infusion pumps and propofol are scarce, carefully titrated intermittent boluses can be used with regular assessment.
- **Targets**: a Richmond Agitation–Sedation Scale (RASS) of 0 to −2 for most patients, with deeper sedation only for specific indications such as severe ARDS, raised intracranial pressure or open abdomen.

| RASS score | Description |
|---|---|
| +4 | Combative, violent |
| +3 | Very agitated, pulls at tubes |
| +2 | Agitated, fights ventilator |
| +1 | Restless, anxious |
| 0 | Alert and calm |
| −1 | Drowsy, sustained eye opening to voice |
| −2 | Light sedation, brief eye contact to voice |
| −3 | Moderate sedation, movement but no eye contact to voice |
| −4 | Deep sedation, responds only to physical stimulation |
| −5 | Unrousable |

Propofol infusion syndrome (acidosis, rhabdomyolysis, cardiac failure) is rare but associated with high doses for prolonged periods, especially in children.`,
        },
        {
          title: `Delirium`,
          content: `Delirium is an acute fluctuating disturbance of attention and cognition. It affects a large proportion of ventilated patients and is associated with higher mortality, longer stay and long-term cognitive impairment. The hypoactive form is commonest and easily missed. The Confusion Assessment Method for the ICU (CAM-ICU) detects delirium in ventilated patients through four features: acute onset or fluctuating course, inattention, altered level of consciousness and disorganised thinking.

Prevention is through the ABCDEF bundle: **A**ssess, prevent and manage pain; **B**oth spontaneous awakening and breathing trials; **C**hoice of analgesia and sedation; **D**elirium assessment and management; **E**arly mobility and exercise; **F**amily engagement. Practical measures include orientation, glasses and hearing aids, day–night routine, sleep protection, early removal of catheters and lines, and avoiding benzodiazepines and anticholinergic drugs. Before labelling a patient delirious, exclude hypoxaemia, hypoglycaemia, sepsis, urinary retention, withdrawal syndromes and a new surgical complication. Antipsychotics such as haloperidol may be used for distressing agitation but have not been shown to prevent delirium or improve outcome.`,
        },
      ],
    },
    {
      title: `Haematology, glucose and metabolic care`,
      content: `Anaemia, coagulopathy, thrombosis and glucose and electrolyte disturbance are universal in surgical critical care and are often more easily caused than corrected.`,
      subsections: [
        {
          title: `Transfusion`,
          content: `The TRICC trial showed that a restrictive red cell transfusion threshold of 7 g/dL was at least as safe as a liberal threshold of 10 g/dL in critically ill patients, and later trials in septic shock and gastrointestinal bleeding confirmed this. A threshold of about 7 g/dL is appropriate for most stable critically ill surgical patients; a higher threshold (around 8 g/dL or above) is often used in acute myocardial ischaemia and after cardiac surgery, and the best threshold in acute myocardial infarction is still debated. Transfusion should be guided by the clinical situation, not a number alone: the actively bleeding patient is transfused for haemodynamic response, whatever the haemoglobin.

Blood is scarce in Nigeria and depends heavily on family replacement donation. Minimising phlebotomy (small-volume sampling, ordering only tests that change management), treating iron deficiency, controlling bleeding early and using tranexamic acid where indicated all conserve this resource.`,
        },
        {
          title: `Coagulopathy and thromboprophylaxis`,
          content: `Coagulopathy in surgical ICU patients arises from dilution, consumption (disseminated intravascular coagulation in sepsis), hypothermia, acidosis, liver failure, anticoagulant drugs and vitamin K deficiency. Plasma, platelets and cryoprecipitate are given for bleeding or before procedures, not to correct numbers in a patient who is not bleeding. Viscoelastic testing guides therapy where available.

All critically ill surgical patients have a high risk of venous thromboembolism. Unless bleeding risk prohibits it, pharmacological prophylaxis with low-molecular-weight heparin (for example enoxaparin 40 mg subcutaneously once daily, adjusted in kidney injury and extremes of weight) or unfractionated heparin (5,000 units subcutaneously 8–12 hourly) should start as soon as bleeding is controlled. Mechanical prophylaxis with intermittent pneumatic compression is used when anticoagulants are contraindicated. Heparin-induced thrombocytopenia should be considered when platelets fall by more than half 5–10 days after starting heparin.`,
        },
        {
          title: `Glucose and electrolytes`,
          content: `Stress hyperglycaemia is common and worsens infection and outcome. The NICE-SUGAR trial showed that tight glucose control (4.5–6.0 mmol/L) increased mortality and severe hypoglycaemia compared with a conventional target (10 mmol/L or below), so a target range of about 6–10 mmol/L with an insulin infusion and frequent monitoring is now standard. Hypoglycaemia is dangerous and easily missed in sedated patients.

Common electrolyte problems in surgical ICU patients include hypokalaemia and hypomagnesaemia (nasogastric and fistula losses, diuretics, refeeding), hypophosphataemia (refeeding, which weakens respiratory muscles), hyponatraemia (hypotonic fluids, inappropriate antidiuretic hormone secretion after surgery and head injury) and hypernatraemia (insensible losses in fever and burns, osmotic diuresis). Sodium should be corrected slowly in chronic disturbance, generally not more than about 8–10 mmol/L in 24 hours, to avoid osmotic demyelination.`,
        },
      ],
    },
    {
      title: `The critically ill trauma and postoperative patient`,
      content: `Trauma and the complications of surgery provide much of the surgical ICU workload. The same principles of oxygen delivery and organ support apply, but the surgeon must also recognise problems that only an operation can solve.`,
      subsections: [
        {
          title: `Damage control resuscitation`,
          content: `In severe haemorrhage the patient may enter the **lethal triad** of hypothermia, acidosis and coagulopathy, each worsening the others. Damage control resuscitation aims to prevent and reverse this:

- **Haemorrhage control** first, by direct pressure, tourniquet, pelvic binder, angioembolisation or damage control surgery
- **Permissive hypotension** (systolic around 80–90 mmHg) until bleeding is controlled in trauma without head injury, with the strongest evidence in penetrating trauma; a mean arterial pressure of 80 mmHg or more is advised in severe traumatic brain injury
- **Minimal crystalloid**, and early balanced blood product transfusion approaching a 1:1:1 ratio of plasma, platelets and red cells, or whole blood where available
- **Tranexamic acid** 1 g intravenously within 3 hours of injury, followed by 1 g over 8 hours (CRASH-2)
- **Calcium** replacement, because citrate in stored blood causes hypocalcaemia
- **Active warming** of fluids, blankets and the operating theatre

**Damage control surgery** is abbreviated laparotomy to stop bleeding and contamination (packing, ligation, stapling off bowel without anastomosis, temporary abdominal closure), followed by ICU correction of physiology over 24–48 hours and return to theatre for definitive repair. The ICU's job in the interval is to warm the patient, correct acidosis and coagulopathy, restore volume and watch for abdominal compartment syndrome and continued bleeding.`,
        },
        {
          title: `Head injury in the surgical ICU`,
          content: `Road traffic head injury is one of the commonest reasons for ICU admission in Nigerian teaching hospitals. The goal is to prevent secondary brain injury from hypoxaemia, hypotension, hypercapnia or hypocapnia, fever, hypoglycaemia and hyperglycaemia, seizures and raised intracranial pressure.

- Keep SpO2 above 94% and PaCO2 in the low-normal range (about 4.5–5.0 kPa); avoid prolonged hyperventilation.
- Keep systolic pressure at or above about 100–110 mmHg, as hypotension sharply worsens outcome.
- Cerebral perfusion pressure equals MAP minus intracranial pressure, and a target of about 60–70 mmHg is commonly used where ICP is monitored.
- Head up 30 degrees, neck neutral, tube ties not compressing the jugular veins.
- Treat raised ICP with sedation, osmotherapy (mannitol or hypertonic saline) and surgical evacuation of mass lesions.
- Steroids are harmful in traumatic brain injury (CRASH trial).
- Tranexamic acid given within 3 hours reduced head injury deaths in patients with mild to moderate traumatic brain injury in the CRASH-3 trial, but showed no clear benefit in severe injury.`,
        },
        {
          title: `Recognising surgical complications in ICU`,
          content: `The critically ill postoperative patient may deteriorate because of a surgical complication hidden behind sedation, ventilation and analgesia. Classic signs (pain, guarding, fever) are blunted, so the surgeon looks for indirect clues: unexplained tachycardia, rising vasopressor needs, new or persistent organ failure, rising lactate, increasing ventilator requirements, high or changing drain output, feed intolerance, rising inflammatory markers and abdominal distension.

| Complication | Clues in ICU | Action |
|---|---|---|
| Postoperative bleeding | Falling haemoglobin, tachycardia, high drain output, rising abdominal pressure | Correct coagulopathy, return to theatre or angioembolisation |
| Anastomotic leak | Sepsis on days 3–7, feed intolerance, enteric content in the drain | CT with contrast, drainage or re-laparotomy |
| Intra-abdominal collection | Persistent fever, ileus, rising inflammatory markers | Ultrasound or CT, percutaneous drainage |
| Bowel ischaemia | Rising lactate, acidosis, disproportionate pain | Urgent CT angiography or re-look laparotomy |
| Necrotising wound infection | Spreading erythema, crepitus, disproportionate pain, grey discharge | Immediate radical debridement |
| Pulmonary embolism | Sudden hypoxaemia, tachycardia, right heart strain | CT pulmonary angiography, anticoagulation, thrombolysis if massive |

A planned **re-look laparotomy** after 24–48 hours is used after damage control surgery and in mesenteric ischaemia. On-demand relaparotomy, driven by clinical deterioration, is preferred for secondary peritonitis once the source is controlled.`,
        },
      ],
    },
    {
      title: `Preventing complications of intensive care`,
      content: `Much ICU morbidity is caused by the care itself. Simple, reliably delivered bundles reduce it, and a daily checklist such as **FAST HUGS BID** (Feeding, Analgesia, Sedation, Thromboprophylaxis, Head of bed elevation, Ulcer prophylaxis, Glucose control, Spontaneous breathing trial, Bowel care, Indwelling catheter removal, De-escalation of antibiotics) helps make sure nothing is forgotten.`,
      subsections: [
        {
          title: `Ventilator-associated pneumonia`,
          content: `Ventilator-associated pneumonia (VAP) is pneumonia arising more than 48 hours after intubation. It prolongs ventilation and stay and increases cost. Diagnosis rests on new infiltrates with purulent secretions, fever, rising white count and worsening oxygenation, supported by quantitative culture of lower respiratory samples where available. A VAP prevention bundle includes:

- Head of bed elevation to 30–45 degrees
- Daily sedation interruption and assessment for extubation
- Subglottic secretion drainage tubes where available
- Cuff pressure maintained at about 20–30 cmH2O
- Oral care with toothbrushing; routine chlorhexidine mouthwash is now debated because of possible harm
- Avoiding unnecessary circuit changes, and hand hygiene before every contact`,
        },
        {
          title: `Line and catheter infections`,
          content: `Central line-associated bloodstream infection is largely preventable. Insertion bundles (hand hygiene, full barrier precautions, chlorhexidine–alcohol skin preparation, ultrasound guidance, avoiding the femoral site where possible) and maintenance bundles (daily review of need, clean dressings, scrubbing the hub before access) reduced infection rates dramatically in landmark quality improvement programmes. Any line that is no longer needed should be removed the same day.

Catheter-associated urinary tract infection rises with each day of catheterisation. Catheters should be inserted aseptically, kept in a closed drainage system below bladder level and removed as soon as hourly urine output is no longer needed.`,
        },
        {
          title: `Pressure injury, weakness and long-term recovery`,
          content: `- **Pressure injuries** develop within hours in shocked, immobile, oedematous patients on vasopressors. Two-hourly repositioning, pressure-relieving mattresses, skin inspection, moisture control and nutrition are essential. Device-related pressure injuries from tubes, masks and splints are common and preventable.
- **ICU-acquired weakness** (critical illness polyneuropathy and myopathy) follows sepsis, prolonged ventilation, hyperglycaemia and steroids with neuromuscular blockade. Early mobilisation by physiotherapists, even in ventilated patients, improves functional recovery.
- **Post-intensive care syndrome** describes the lasting physical, cognitive and psychological problems of survivors, including post-traumatic stress, depression and cognitive decline. Follow-up, rehabilitation and family support help.
- **Contractures** in burns and immobilised limbs are prevented by positioning and splinting from the first day.`,
        },
      ],
    },
    {
      title: `Special groups, scoring and end-of-life care`,
      content: `Critical illness behaves differently at the extremes of age and in pregnancy, and predicting outcome is an inexact but necessary part of decision-making.`,
      subsections: [
        {
          title: `Children`,
          content: `Children compensate for hypovolaemia well and then decompensate abruptly; hypotension is a late, pre-terminal sign. Tachycardia, prolonged capillary refill, altered consciousness and reduced urine output (below 1 mL/kg/h in children and 2 mL/kg/h in infants) are earlier signals. Fluid boluses are 10–20 mL/kg of balanced crystalloid, reassessed after each one for perfusion, liver size and lung crackles. The FEAST trial in East African children with severe febrile illness found that fluid boluses increased mortality in that setting without intensive care. FEAST excluded children with gastroenteritis, burns, severe malnutrition and surgical conditions, so its result does not forbid resuscitating a child who is hypovolaemic from fluid losses such as peritonitis or bowel obstruction. The 2020 Surviving Sepsis Campaign paediatric guidelines reflect this: where intensive care is not available, children with septic shock who are not hypotensive should receive maintenance fluid rather than boluses, while hypotensive children receive 10–20 mL/kg boluses up to about 40 mL/kg in the first hour, stopping if signs of overload appear. This makes careful, reassessed fluid use particularly important in African paediatric practice. Doses, tube sizes and ventilator volumes are weight based, hypoglycaemia and hypothermia develop quickly, and families should be involved closely in care.`,
        },
        {
          title: `The elderly and the pregnant patient`,
          content: `Older patients have reduced physiological reserve, blunted fever and tachycardia, more comorbidity and polypharmacy, and a higher risk of delirium, pressure injury and functional decline. Frailty, rather than age alone, best predicts outcome and should be assessed with a tool such as the Clinical Frailty Scale. Treatment goals should be discussed early.

In pregnancy, physiological changes alter normal values: a higher heart rate and cardiac output, lower blood pressure in the second trimester, a compensated respiratory alkalosis with PaCO2 around 4 kPa (so a "normal" PaCO2 signals respiratory failure), dilutional anaemia and a hypercoagulable state. After about 20 weeks, aortocaval compression must be relieved by left lateral tilt or manual displacement of the uterus. The fetus is best protected by resuscitating the mother. Obstetric haemorrhage, sepsis and hypertensive disorders are leading causes of ICU admission among women of reproductive age in Nigeria.`,
        },
        {
          title: `Scoring systems and prognosis`,
          content: `| Score | Components | Use |
|---|---|---|
| APACHE II | Worst physiology in first 24 hours, age and chronic health | Severity and predicted mortality for groups, audit |
| SOFA | Six organ systems scored 0–4 | Organ dysfunction over time, sepsis definition |
| NEWS2 | Respiratory rate, saturation, oxygen, blood pressure, pulse, consciousness, temperature | Ward detection of deterioration |
| NELA risk model and P-POSSUM | Physiology and operative severity | Predicted mortality after emergency laparotomy |
| Clinical Frailty Scale | Function and dependence | Prognosis in older patients |

These scores describe groups of patients and benchmark units; they should not be used alone to deny or withdraw treatment from an individual. Prognosis improves with trends: a falling SOFA score over the first days predicts survival, and rising organ failure despite source control predicts death.`,
        },
        {
          title: `Communication and end-of-life decisions`,
          content: `Regular, honest communication with the family is part of treatment. A named senior clinician should update them daily in plain language, explaining what is being done, what the realistic goals are and what may happen. When treatment can no longer achieve an outcome the patient would value, the focus moves to comfort, dignity and family presence. In Nigeria, cultural and religious expectations, the role of the extended family and the burden of cost all shape these conversations, and documentation of decisions and of who was involved is essential. Withholding or withdrawing futile treatment is ethically equivalent and should be a team decision.`,
        },
      ],
    },
    {
      title: `Surgical critical care in resource-limited settings`,
      content: `Most of the world's critically ill surgical patients are treated without the resources described in Western textbooks. The principles remain the same, but the methods adapt. **Essential emergency and critical care** is the concept that simple, low-cost care (oxygen, intravenous fluids, positioning, airway management, antibiotics, monitoring of vital signs and rapid response to abnormal values) delivered to every critically ill patient in any part of the hospital saves more lives than a small number of high-technology ICU beds.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Early warning and response**: vital signs charted with a simple early warning score on every surgical ward, with a clear escalation pathway, detect deterioration earlier than waiting for an ICU review.
- **Oxygen**: oxygen concentrators and well-managed cylinder and piped supplies with pulse oximeters on every ward are among the most cost-effective interventions available. Oxygen should be titrated to saturation to avoid waste.
- **Clinical perfusion targets**: capillary refill, mental state, skin temperature and urine output measured with a catheter and urometer can guide resuscitation when lactate and cardiac output monitoring are not available.
- **Point-of-care ultrasound**: one portable machine replaces several investigations.
- **Simplified ventilation**: lung-protective settings require only the patient's height, a calculator and attention to plateau pressure. Manual prone positioning needs staff, not equipment.
- **Antibiotics**: an agreed hospital protocol based on local culture data, and prompt source control, matter more than access to the newest drugs.
- **Dialysis**: peritoneal dialysis with locally prepared solutions and simple catheters has been used successfully in African children and adults when haemodialysis is unavailable.
- **Finance**: early, honest discussion of expected costs with families, and use of health insurance where it exists, reduce discharge against medical advice.`,
        },
        {
          title: `Triage and stewardship of scarce beds`,
          content: `When there are more patients than beds, transparent triage criteria agreed in advance protect both patients and staff. Priority goes to patients most likely to benefit, which usually means those with a reversible condition who are deteriorating, rather than the most or least ill. Planned postoperative admissions should be booked in advance and not compete unfairly with emergencies, and postoperative patients who no longer need level 3 care should be stepped down promptly to a high-dependency area. The surgical team contributes by operating at the right time, avoiding unnecessary ICU admissions through good intraoperative care and enhanced recovery, and supporting ward care of patients stepped down from the ICU.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Critical care aims to match oxygen delivery to demand; oxygen delivery depends on cardiac output, haemoglobin and saturation.`,
    `Shock is inadequate tissue perfusion, not simply hypotension: look for altered mentation, cool mottled skin, oliguria and raised lactate.`,
    `A single CVP value does not predict fluid responsiveness; use fluid challenges, passive leg raising or ultrasound and stop when the patient no longer responds.`,
    `Balanced crystalloids are preferred for most resuscitation, synthetic starches should be avoided, and a persistently positive fluid balance is harmful.`,
    `Noradrenaline is the first-line vasopressor in septic shock, targeting a mean arterial pressure of 65 mmHg.`,
    `Sepsis is infection with organ dysfunction (an acute rise in SOFA of 2 or more); septic shock needs vasopressors with lactate above 2 mmol/L despite adequate fluid.`,
    `The hour-1 bundle (lactate, cultures, antibiotics, fluid, vasopressors) and early source control are the core of sepsis care.`,
    `Lung-protective ventilation with 6 mL/kg predicted body weight and plateau pressure at or below 30 cmH2O, plus prone positioning in moderate to severe ARDS, reduce mortality.`,
    `Daily paired sedation interruption and spontaneous breathing trials shorten ventilation.`,
    `KDIGO criteria stage AKI; sudden anuria in a catheterised patient is a blocked catheter until proven otherwise.`,
    `Intra-abdominal pressure above 20 mmHg with new organ dysfunction is abdominal compartment syndrome and may need decompressive laparotomy.`,
    `A restrictive transfusion threshold of 7 g/dL and a glucose target of 6–10 mmol/L are standard for most critically ill patients.`,
    `Prevention bundles for VAP, line infection, pressure injury and delirium are as important as organ support.`,
  ],

  examTips: [
    `Quote the Sepsis-3 definitions precisely, including the SOFA increase of 2 points and both criteria for septic shock (vasopressor for MAP 65 mmHg and lactate above 2 mmol/L after adequate fluid).`,
    `Be able to write the oxygen delivery and oxygen content equations and explain how each term is manipulated at the bedside.`,
    `When asked about ARDS, give the Berlin criteria, the severity grades by PaO2/FiO2 ratio and the evidence-based treatments with their landmark trials (ARDS Network, PROSEVA).`,
    `For a deteriorating postoperative patient in a viva, always state that you would look for a surgical cause and consider source control or re-laparotomy, not just escalate organ support.`,
    `Know the WSACS grades of intra-abdominal hypertension and how to measure bladder pressure step by step.`,
    `Fellowship candidates should discuss the evidence against early goal-directed therapy, tight glucose control and liberal transfusion, as these reversals are favourite discussion topics.`,
    `Always add a resource-limited setting adaptation to your answer in WACS and NPMCN examinations.`,
  ],

  clinicalPearls: [
    `The commonest reason a septic surgical patient is not improving is an uncontrolled source: look again, image again, and consider going back to theatre.`,
    `A rising lactate with abdominal pain out of proportion to signs is mesenteric ischaemia until proven otherwise.`,
    `Normal blood pressure does not mean normal perfusion: the young trauma patient compensates until the moment of collapse.`,
    `Use predicted body weight, from height, to set tidal volume; using actual weight in an obese patient will overdistend the lungs.`,
    `A high and rising plateau pressure in a ventilated surgical patient with a tense abdomen should prompt measurement of bladder pressure.`,
    `Much ICU agitation is pain, a full bladder or hypoxaemia; treat the cause before adding sedatives.`,
    `Hypoactive delirium is the commonest form and the most often missed: a quiet patient is not necessarily a well patient.`,
    `Every line, tube and catheter should be justified each day; the safest device is the one that has been removed.`,
  ],

  commonMistakes: [
    `Giving repeated fluid boluses to a patient who is no longer fluid responsive, causing pulmonary oedema, abdominal compartment syndrome and anastomotic oedema.`,
    `Delaying antibiotics while waiting for cultures, imaging or a senior review in a patient with septic shock.`,
    `Escalating vasopressors and antibiotics in a septic postoperative patient while delaying the drainage or re-laparotomy that would control the source.`,
    `Setting tidal volumes by actual body weight, or ignoring plateau pressure, in patients with ARDS.`,
    `Keeping patients deeply sedated by routine, which prolongs ventilation and increases delirium.`,
    `Treating a laboratory number (haemoglobin, INR, platelets) with transfusion in a patient who is not bleeding and has no procedure planned.`,
    `Assuming oliguria is pre-renal and giving more fluid without first checking for a blocked catheter or raised intra-abdominal pressure.`,
    `Using hydroxyethyl starch solutions for resuscitation in septic patients.`,
  ],

  references: [
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Critical Care Medicine. 2021;49(11):e1063–e1143.`,
    `The Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. New England Journal of Medicine. 2000;342(18):1301–1308.`,
    `ARDS Definition Task Force. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526–2533.`,
    `Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome (PROSEVA). New England Journal of Medicine. 2013;368(23):2159–2168.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney International Supplements. 2012;2(1):1–138.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Medicine. 2013;39(7):1190–1206.`,
    `Hébert PC, Wells G, Blajchman MA, et al. A multicenter, randomized, controlled clinical trial of transfusion requirements in critical care (TRICC). New England Journal of Medicine. 1999;340(6):409–417.`,
    `NICE-SUGAR Study Investigators. Intensive versus conventional glucose control in critically ill patients. New England Journal of Medicine. 2009;360(13):1283–1297.`,
    `Devlin JW, Skrobik Y, Gélinas C, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU (PADIS). Critical Care Medicine. 2018;46(9):e825–e873.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection (STOP-IT). New England Journal of Medicine. 2015;372(21):1996–2005.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). New England Journal of Medicine. 2011;364(26):2483–2495.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376(9734):23–32.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Bersten AD, Handy JM, eds. Oh's Intensive Care Manual. 8th ed. Elsevier; 2019.`,
    `Marino PL. Marino's The ICU Book. 4th ed. Philadelphia: Wolters Kluwer; 2014.`,
    `Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign International Guidelines for the Management of Septic Shock and Sepsis-Associated Organ Dysfunction in Children. Pediatric Critical Care Medicine. 2020;21(2):e52–e106.`,
    `Matthay MA, Arabi Y, Arroliga AC, et al. A New Global Definition of Acute Respiratory Distress Syndrome. American Journal of Respiratory and Critical Care Medicine. 2024;209(1):37–47.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 54-year-old man is 6 hours into his ICU stay after laparotomy for perforated sigmoid diverticulitis. He has received 3 L of Hartmann's solution. His MAP is 58 mmHg, heart rate 118/min, lactate 4.6 mmol/L and urine output 15 mL/h. A passive leg raise produces no change in pulse pressure. What is the most appropriate next step?`,
      options: [
        `Give a further 2 L of Hartmann's solution rapidly`,
        `Start a noradrenaline infusion titrated to a MAP of 65 mmHg`,
        `Start a dobutamine infusion at 5 microgram/kg/min`,
        `Give 500 mL of hydroxyethyl starch`,
        `Start dopamine at renal dose to improve urine output`,
      ],
      correctAnswer: 1,
      explanation: `He has septic shock that persists after adequate initial fluid, and the negative passive leg raise shows he is no longer fluid responsive. Noradrenaline is the first-line vasopressor, titrated to a MAP of 65 mmHg. More crystalloid would add oedema without raising stroke volume. Dobutamine is for low cardiac output despite adequate pressure. Starches increase kidney injury in sepsis, and low-dose dopamine does not protect the kidneys and causes arrhythmias.`,
    },
    {
      id: 'q2',
      question: `A 40-year-old woman is admitted with peritonitis. Her temperature is 38.9 °C, respiratory rate 26/min, systolic pressure 96 mmHg, and she is confused. Her platelets are 90 × 10⁹/L and creatinine has doubled. After 30 mL/kg of fluid her MAP is 70 mmHg without any vasopressor, and lactate is 3.1 mmol/L. By Sepsis-3 criteria, which description is correct?`,
      options: [
        `Systemic inflammatory response syndrome without sepsis`,
        `Severe sepsis`,
        `Septic shock`,
        `Sepsis without septic shock`,
        `Infection without organ dysfunction`,
      ],
      correctAnswer: 3,
      explanation: `Sepsis-3 defines sepsis as infection with an acute rise in SOFA score of 2 or more, which she clearly has from confusion, thrombocytopenia and kidney injury. Septic shock additionally requires vasopressors to keep the MAP at 65 mmHg and a lactate above 2 mmol/L despite adequate fluid; she needs no vasopressor, so she does not meet it. The term severe sepsis was abandoned in 2016, and SIRS is no longer used to define sepsis.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man, height 175 cm and weight 110 kg, develops bilateral infiltrates and a PaO2/FiO2 ratio of 140 on PEEP 10 cmH2O two days after laparotomy for abdominal gunshot injury. Echocardiography shows normal ventricular function. Which initial tidal volume is most appropriate?`,
      options: [
        `About 420 mL, based on 6 mL/kg predicted body weight`,
        `About 660 mL, based on 6 mL/kg actual body weight`,
        `About 560 mL, based on 8 mL/kg predicted body weight`,
        `About 880 mL, based on 8 mL/kg actual body weight`,
        `About 280 mL, based on 4 mL/kg predicted body weight`,
      ],
      correctAnswer: 0,
      explanation: `He has moderate ARDS by the Berlin definition. Tidal volume is set from predicted body weight, which depends on height and sex: for a 175 cm man this is about 70 kg, so 6 mL/kg gives about 420 mL. Using actual weight in an obese patient overdistends the lungs. Eight mL/kg is acceptable only outside ARDS, and 4 mL/kg is a step reserved for when plateau pressure remains above 30 cmH2O at 6 mL/kg.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old man has been ventilated for 4 days for pneumonia after an emergency Hartmann's procedure. He is now on FiO2 0.35, PEEP 6 cmH2O, no vasopressor, and is awake and following commands on a light propofol infusion. What is the most appropriate next step?`,
      options: [
        `Perform a percutaneous tracheostomy before attempting extubation`,
        `Switch to SIMV and reduce the mandatory rate by 2 breaths each day`,
        `Continue full ventilation until the chest radiograph is clear`,
        `Increase sedation to rest the respiratory muscles for another 48 hours`,
        `Perform a spontaneous breathing trial on low pressure support`,
      ],
      correctAnswer: 4,
      explanation: `He passes the readiness screen: improving pneumonia, low FiO2 and PEEP, haemodynamic stability and good conscious level. The next step is a spontaneous breathing trial of 30–120 minutes on low pressure support or a T-piece, followed by extubation if he passes. Gradual SIMV weaning prolongs ventilation. Waiting for a clear radiograph is unnecessary, as radiological change lags behind recovery. Tracheostomy is not indicated before a trial, and deeper sedation delays weaning.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old man is in ICU after damage control laparotomy with abdominal packing for liver injury and 14 units of blood. Eighteen hours later his airway pressures are rising, urine output has fallen to 10 mL/h and his abdomen is tense. Bladder pressure is 27 mmHg. What is the most appropriate management?`,
      options: [
        `Give furosemide 40 mg intravenously and recheck in 4 hours`,
        `Increase PEEP to 18 cmH2O to overcome the abdominal pressure`,
        `Decompressive laparotomy with temporary abdominal closure`,
        `Give a 1 L fluid challenge to improve renal perfusion`,
        `Repeat bladder pressure after 24 hours of observation`,
      ],
      correctAnswer: 2,
      explanation: `A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria and rising airway pressures) is abdominal compartment syndrome, and at 27 mmHg after massive transfusion with packs in place he needs decompressive laparotomy and temporary closure. Diuretics and fluid do not relieve the compartment and fluid worsens it. Raising PEEP may improve oxygenation briefly but further reduces venous return. Delay risks irreversible organ failure.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old woman is in ICU on day 5 after anterior resection, ventilated and on noradrenaline 0.3 microgram/kg/min. She was improving until yesterday. Her drain output has become brown and her lactate is rising. Blood cultures are pending and she is on meropenem. What is the most important next step?`,
      options: [
        `Arrange urgent imaging and return to theatre for source control`,
        `Add vasopressin and continue current management`,
        `Change meropenem to colistin and add an antifungal`,
        `Give hydrocortisone 200 mg/day and wait for cultures`,
        `Start total parenteral nutrition and stop enteral feeding`,
      ],
      correctAnswer: 0,
      explanation: `Brown drain fluid, deteriorating sepsis and rising lactate on the fifth postoperative day strongly suggest an anastomotic leak, an uncontrolled source that no antibiotic or vasopressor will fix. Source control by drainage or re-laparotomy, often with a defunctioning or end stoma, is the priority. Vasopressin and hydrocortisone are reasonable adjuncts but do not treat the cause. Broadening antibiotics without source control is futile, and changing nutrition is irrelevant at this point.`,
    },
    {
      id: 'q7',
      question: `A 33-year-old man arrives in the emergency unit after a motorcycle crash with an unstable pelvic fracture. His pulse is 140/min and systolic pressure 70 mmHg. He has received 2 L of crystalloid on the way. A pelvic binder is applied. Which further resuscitation strategy is best supported by evidence?`,
      options: [
        `Further crystalloid to a systolic pressure of 120 mmHg before transfusion`,
        `Red cells alone until the haemoglobin is known, then plasma if INR exceeds 2`,
        `Colloid infusion to restore volume while blood is crossmatched`,
        `Balanced transfusion of plasma, platelets and red cells with tranexamic acid and calcium`,
        `Start a noradrenaline infusion to restore blood pressure`,
      ],
      correctAnswer: 3,
      explanation: `This is haemorrhagic shock needing damage control resuscitation: early blood products in a ratio approaching 1:1:1, tranexamic acid within 3 hours of injury, calcium replacement, warming and haemorrhage control by binder, angioembolisation or packing. More crystalloid dilutes clotting factors and worsens the lethal triad. Waiting for laboratory values delays correction of coagulopathy. Vasopressors in hypovolaemic shock mask volume loss and worsen organ ischaemia.`,
    },
    {
      id: 'q8',
      question: `A 65-year-old man is in ICU after an emergency laparotomy for small bowel obstruction. His urine output has been zero for the past 2 hours after 60 mL/h previously. He is haemodynamically stable with a soft abdomen. What should be done first?`,
      options: [
        `Give a 500 mL crystalloid bolus`,
        `Flush or change the urinary catheter`,
        `Give furosemide 40 mg intravenously`,
        `Request an urgent renal ultrasound`,
        `Start renal replacement therapy`,
      ],
      correctAnswer: 1,
      explanation: `Sudden anuria after good urine output in a stable catheterised patient is a blocked or kinked catheter until proven otherwise, and flushing or changing it is quick, harmless and often diagnostic. A fluid bolus is reasonable for true oliguria with signs of hypovolaemia but would be wrong here first. Diuretics do not treat AKI. Ultrasound and renal replacement therapy come only after simple mechanical causes are excluded and the clinical picture is reassessed.`,
    },
    {
      id: 'q9',
      question: `A 50-year-old woman in ICU with septic shock from a perforated duodenal ulcer has a haemoglobin of 7.6 g/dL. She has no cardiac history, is not bleeding and her lactate is falling on stable noradrenaline. What is the most appropriate transfusion decision?`,
      options: [
        `Transfuse 2 units to reach a haemoglobin of 10 g/dL`,
        `Transfuse 1 unit to improve oxygen delivery in septic shock`,
        `Give fresh frozen plasma to expand volume instead`,
        `Transfuse until the ScvO2 exceeds 70%`,
        `Do not transfuse; monitor and transfuse if haemoglobin falls below 7 g/dL`,
      ],
      correctAnswer: 4,
      explanation: `Trials in critical illness (TRICC) and in septic shock showed that a restrictive threshold of 7 g/dL is as safe as a liberal threshold, while saving blood and avoiding transfusion harms. With no active bleeding, no cardiac ischaemia and improving perfusion, she does not need transfusion. A target of 10 g/dL and transfusing to an ScvO2 goal reflect the abandoned early goal-directed therapy approach. Plasma is not a volume expander and carries transfusion risks.`,
    },
    {
      id: 'q10',
      question: `A ventilated 58-year-old man on day 3 after a Whipple's operation has a blood glucose of 13.8 mmol/L on two readings. Which glucose management is most appropriate?`,
      options: [
        `No treatment until glucose exceeds 20 mmol/L`,
        `Intensive insulin therapy targeting 4.5–6.0 mmol/L`,
        `Insulin infusion targeting about 6–10 mmol/L with frequent monitoring`,
        `Subcutaneous sliding-scale insulin six hourly without other monitoring`,
        `Stop enteral feeding to reduce the glucose load`,
      ],
      correctAnswer: 2,
      explanation: `Hyperglycaemia should be treated in critically ill patients once glucose reaches 10 mmol/L on two occasions, using an insulin infusion with a target of about 6–10 mmol/L and frequent checks. The NICE-SUGAR trial showed that tight control to 4.5–6.0 mmol/L increased mortality and severe hypoglycaemia. Ignoring values up to 20 mmol/L exposes him to infection and fluid shifts. Stopping feeding harms nutrition, and sliding scales without monitoring are unreliable.`,
    },
    {
      id: 'q11',
      question: `A 70-year-old woman is in ICU on day 3 after emergency colectomy. Overnight she became quiet and withdrawn, sleeps through the day, pulls weakly at her cannula and cannot follow a simple sequence of commands. Her vital signs are unchanged. What is the most likely diagnosis?`,
      options: [
        `Normal postoperative fatigue`,
        `Hypoactive delirium`,
        `Depressive illness`,
        `Opioid withdrawal`,
        `Non-convulsive status epilepticus`,
      ],
      correctAnswer: 1,
      explanation: `An acute, fluctuating change with inattention and altered consciousness in an elderly postoperative patient is delirium, and the quiet, withdrawn hypoactive form is the commonest and most often missed. The CAM-ICU would confirm it. A cause such as sepsis, hypoxaemia, drugs or a surgical complication must be sought. Fatigue does not cause inattention. Depression is not acute in onset. Opioid withdrawal produces agitation, and non-convulsive status is far rarer and needs EEG.`,
    },
    {
      id: 'q12',
      question: `A 45-year-old man with severe ARDS after aspiration during an emergency laparotomy has a PaO2/FiO2 ratio of 85 despite tidal volume 6 mL/kg predicted body weight, PEEP 14 cmH2O and FiO2 0.8 for 12 hours. His abdomen is closed and the wound is dry. What is the most appropriate additional measure?`,
      options: [
        `Prone positioning for at least 16 hours a day`,
        `Increase tidal volume to 10 mL/kg to recruit collapsed lung`,
        `Start high-dose methylprednisolone and continue for 14 days`,
        `Give a 2 L fluid challenge to improve cardiac output`,
        `Reduce PEEP to 5 cmH2O to limit barotrauma`,
      ],
      correctAnswer: 0,
      explanation: `In severe ARDS with a PaO2/FiO2 ratio below 150 despite lung-protective ventilation and adequate PEEP, early prone positioning for at least 16 hours a day reduced mortality substantially in the PROSEVA trial. A recent laparotomy is not an absolute contraindication when the wound is secure. Larger tidal volumes increase ventilator-induced lung injury. Fluid loading worsens lung oedema. Reducing PEEP would worsen oxygenation, and a prolonged high-dose methylprednisolone course is not an established rescue therapy.`,
    },
    {
      id: 'q13',
      question: `A 38-year-old woman develops crepitus and grey discharge from a caesarean section wound, with pain out of proportion to the signs. Her pulse is 130/min, MAP 60 mmHg and lactate 5 mmol/L. Fluids and broad-spectrum antibiotics with clindamycin have started. What is the most important next step?`,
      options: [
        `MRI of the abdominal wall to define the extent`,
        `Hyperbaric oxygen therapy before any operation`,
        `Wound swab and wait 48 hours for culture`,
        `Intravenous immunoglobulin and observation in ICU`,
        `Urgent radical surgical debridement in theatre`,
      ],
      correctAnswer: 4,
      explanation: `This is necrotising soft tissue infection with septic shock. Survival depends on early and radical debridement of all necrotic tissue, repeated as needed, together with resuscitation and antibiotics. Imaging should never delay surgery when the diagnosis is clinically clear. Hyperbaric oxygen and immunoglobulin are, at best, adjuncts with limited evidence, and waiting for cultures allows the infection to spread along fascial planes at a rate of centimetres per hour.`,
    },
    {
      id: 'q14',
      question: `A 25-year-old man with severe head injury after a road traffic crash is intubated in ICU. His systolic pressure is 92 mmHg, PaCO2 3.6 kPa and saturation 97%. Which change is most important to prevent secondary brain injury?`,
      options: [
        `Start dexamethasone to reduce cerebral oedema`,
        `Increase the ventilator rate to lower the PaCO2 further`,
        `Lay the patient flat to improve cerebral blood flow`,
        `Restore systolic pressure to at least 100–110 mmHg and normalise PaCO2`,
        `Restrict fluids to reduce cerebral oedema`,
      ],
      correctAnswer: 3,
      explanation: `Hypotension and hypocapnia both cause secondary brain injury: hypotension reduces cerebral perfusion pressure, and hyperventilation causes cerebral vasoconstriction and ischaemia. Systolic pressure should be at least 100–110 mmHg and PaCO2 kept in the low-normal range of about 4.5–5.0 kPa. Steroids increased mortality in the CRASH trial. Lying flat raises intracranial pressure, as the head should be elevated 30 degrees, and fluid restriction risks hypotension.`,
    },
    {
      id: 'q15',
      question: `A 55-year-old man has been ventilated for 3 days after laparotomy for perforated duodenal ulcer. He is on noradrenaline and has a normal INR. Which preventive prescription is most appropriate?`,
      options: [
        `No thromboprophylaxis until he is mobile`,
        `Full-dose therapeutic heparin infusion`,
        `Low-molecular-weight heparin prophylaxis and stress ulcer prophylaxis`,
        `Graduated stockings alone because of the recent operation`,
        `Aspirin 75 mg daily via nasogastric tube`,
      ],
      correctAnswer: 2,
      explanation: `He is at high risk of venous thromboembolism (major surgery, sepsis, immobility, ventilation) and, being ventilated for more than 48 hours with shock and a history of peptic ulcer disease, at high risk of stress ulcer bleeding. Prophylactic low-molecular-weight heparin, started once bleeding is controlled, and a proton pump inhibitor are appropriate. Waiting for mobility leaves him unprotected. Therapeutic heparin is unnecessary and risky, and stockings alone or aspirin are inadequate.`,
    },
    {
      id: 'q16',
      question: `A 62-year-old man is in ICU after laparotomy. He has a serum potassium of 7.1 mmol/L with peaked T waves and widened QRS complexes on ECG. What is the immediate first treatment?`,
      options: [
        `Calcium resonium 15 g orally`,
        `Insulin and glucose infusion alone`,
        `Immediate haemodialysis before any drug treatment`,
        `Intravenous 10% calcium gluconate, repeated until the ECG improves`,
        `Sodium bicarbonate 8.4% 100 mL`,
      ],
      correctAnswer: 3,
      explanation: `Hyperkalaemia with ECG changes is an emergency, and intravenous calcium stabilises the cardiac membrane within minutes without lowering potassium; it is given first and repeated if the ECG does not improve. Insulin and glucose and salbutamol then shift potassium into cells, and resins or dialysis remove it. Resins act too slowly for the emergency. Dialysis takes time to arrange and is not the first step, and bicarbonate is reserved for severe acidosis.`,
    },
    {
      id: 'q17',
      question: `A 30-year-old woman is in ICU with severe pancreatitis. On day 2 she is resuscitated, off vasopressors and has no vomiting. She has not eaten for 4 days. What is the most appropriate nutritional plan?`,
      options: [
        `Start enteral feeding by nasogastric tube, building up gradually`,
        `Keep her nil by mouth until amylase normalises`,
        `Start total parenteral nutrition at full calculated requirements`,
        `Give 5% dextrose only for 7 days`,
        `Wait for a surgical feeding jejunostomy at laparotomy`,
      ],
      correctAnswer: 0,
      explanation: `Early enteral nutrition, within 24–48 hours of resuscitation, preserves the gut barrier and reduces infectious complications in critical illness and severe pancreatitis. Nasogastric feeding is usually tolerated, and nasojejunal feeding is used if it is not. Waiting for amylase to normalise is outdated. Parenteral nutrition is reserved for when enteral feeding fails and carries more infection risk. Dextrose alone is starvation, and an operation solely for a jejunostomy is unjustified.`,
    },
    {
      id: 'q18',
      question: `A 68-year-old man is on day 6 in ICU. A central venous catheter was inserted in the femoral vein in the emergency unit on admission and is still being used for maintenance fluid. His shock has resolved. He develops new fever with no other obvious source. What is the most appropriate action regarding the line?`,
      options: [
        `Leave it in place and add vancomycin`,
        `Change it over a guidewire at the same site`,
        `Remove it, culture the tip with paired blood cultures, and use peripheral access if adequate`,
        `Flush it with heparinised saline and observe`,
        `Lock it with antibiotic solution and continue to use it`,
      ],
      correctAnswer: 2,
      explanation: `A central line inserted emergently, in the femoral site, still in place after shock has resolved and with new fever is both unnecessary and a likely infection source. It should be removed, with the tip cultured alongside paired blood cultures, and peripheral access used if adequate. Guidewire exchange keeps the infected tract. Leaving it in with antibiotics risks persistent bacteraemia, and lock therapy is reserved for long-term lines that are difficult to replace.`,
    },
    {
      id: 'q19',
      question: `A 4-year-old boy with typhoid intestinal perforation arrives in a hospital without paediatric intensive care. He has a pulse of 170/min, capillary refill time of 4 seconds and a normal blood pressure. What is the most appropriate initial fluid management?`,
      options: [
        `Withhold fluid until after the laparotomy to avoid fluid overload`,
        `Give 60 mL/kg of 0.9% saline over 15 minutes`,
        `Give 5% dextrose at maintenance rate only`,
        `Give 20 mL/kg of 4.5% albumin as a single rapid bolus`,
        `Give 10–20 mL/kg of balanced crystalloid and reassess after each bolus`,
      ],
      correctAnswer: 4,
      explanation: `He is in compensated hypovolaemic shock from peritonitis, since hypotension appears late in children. He needs resuscitation before laparotomy with 10–20 mL/kg boluses of balanced crystalloid, reassessing perfusion, liver size and lung signs after each. FEAST showed harm from boluses in febrile African children without intensive care, but it excluded surgical conditions, so careful reassessed boluses remain right here. Withholding fluid is unsafe, 60 mL/kg unchecked is dangerous, dextrose does not resuscitate, and albumin offered no advantage in FEAST.`,
    },
    {
      id: 'q20',
      question: `A 52-year-old man has septic shock from a perforated appendix. Despite source control and noradrenaline at 0.4 microgram/kg/min, his MAP is 60 mmHg. Which adjunct is most appropriate according to current sepsis guidelines?`,
      options: [
        `Switch noradrenaline to dopamine`,
        `Add vasopressin 0.03 units/min and consider hydrocortisone 200 mg/day`,
        `Give sodium bicarbonate to correct a pH of 7.28`,
        `Start dexamethasone 8 mg twice daily`,
        `Add a hydroxyethyl starch bolus`,
      ],
      correctAnswer: 1,
      explanation: `For septic shock needing moderate to high-dose noradrenaline, the Surviving Sepsis Campaign suggests adding vasopressin rather than escalating noradrenaline further, and hydrocortisone 200 mg/day for ongoing vasopressor need, which hastens shock reversal. Dopamine causes more arrhythmias. Bicarbonate is not recommended at a pH of 7.28. Dexamethasone is not the steroid studied in septic shock, and hydroxyethyl starch increases kidney injury and the need for dialysis.`,
    },
    {
      id: 'q21',
      question: `On day 3 after a laparotomy for a ruptured ectopic pregnancy, a 29-year-old woman in a district hospital has a respiratory rate of 26/min, saturation 91% on air, pulse 112/min, systolic pressure 98 mmHg and is newly confused. Her NEWS2 score is high. There is no ICU in the hospital. What is the most appropriate immediate response?`,
      options: [
        `Continue 4-hourly observations and review on the morning ward round`,
        `Prescribe a sedative for agitation`,
        `Urgent senior review, oxygen, sepsis screen with cultures, antibiotics and fluid, and arrange higher-level care`,
        `Arrange a chest radiograph and wait for the report before treatment`,
        `Start furosemide for presumed fluid overload`,
      ],
      correctAnswer: 2,
      explanation: `A high early warning score with tachypnoea, hypoxaemia, tachycardia and new confusion demands immediate escalation, even without an ICU. Oxygen to target saturation, a sepsis screen with cultures and lactate if available, prompt antibiotics, fluid assessment, a search for a surgical source and arranging high-dependency care or transfer save lives. Routine observation delays treatment. Sedating a confused hypoxic patient is dangerous, and investigations should not delay resuscitation. Diuretics without evidence of overload are harmful.`,
    },
    {
      id: 'q22',
      question: `In a patient whose cardiac output and arterial saturation are unchanged, which change would increase oxygen delivery the most?`,
      options: [
        `Raising PaO2 from 13 to 40 kPa with saturation already 99%`,
        `Raising FiO2 from 0.4 to 1.0 with saturation already 99%`,
        `Correcting a metabolic acidosis from pH 7.30 to 7.40`,
        `Cooling the patient from 38.5 to 36.5 °C`,
        `Raising haemoglobin from 7 to 9 g/dL`,
      ],
      correctAnswer: 4,
      explanation: `Arterial oxygen content is 1.34 × haemoglobin × saturation plus a tiny dissolved fraction (0.003 × PaO2 in mmHg). With saturation already 99%, raising PaO2 or FiO2 adds only a small amount of dissolved oxygen. Raising haemoglobin from 7 to 9 g/dL increases bound oxygen by nearly 30%. Correcting acidosis shifts the dissociation curve but changes delivery little, and cooling reduces oxygen demand rather than increasing delivery.`,
    },
    {
      id: 'q23',
      question: `A 41-year-old man with complicated intra-abdominal infection from a perforated duodenal ulcer underwent laparotomy and omental patch repair with thorough washout. He is now afebrile, off vasopressors and eating on day 4 of piperacillin–tazobactam. What is the most appropriate antibiotic plan?`,
      options: [
        `Stop antibiotics now, as source control has been adequate`,
        `Continue intravenous antibiotics for a total of 14 days`,
        `Switch to oral antibiotics for a further 3 weeks`,
        `Continue until the white cell count is completely normal and the drain is removed`,
        `Escalate to meropenem to prevent recurrent infection`,
      ],
      correctAnswer: 0,
      explanation: `The STOP-IT trial showed that after adequate source control of complicated intra-abdominal infection, a fixed course of about 4 days of antibiotics gave outcomes equal to longer, physiology-driven courses. He has had adequate source control and has recovered, so antibiotics can stop. Prolonged courses add resistance, Clostridioides difficile infection and cost without benefit. Escalation is unjustified in a recovering patient, and normalisation of the white cell count is not required.`,
    },
    {
      id: 'q24',
      question: `A 72-year-old woman with long-standing hypertension is in ICU with septic shock after cholecystectomy for empyema. On noradrenaline her MAP is 66 mmHg, but her urine output is 0.2 mL/kg/h, capillary refill is 4 seconds and lactate is rising despite a negative fluid responsiveness test. Echocardiography shows good ventricular function. Which adjustment is most reasonable?`,
      options: [
        `Reduce noradrenaline to allow a MAP of 60 mmHg`,
        `Try a higher MAP target, around 75–80 mmHg, and reassess perfusion`,
        `Give a further 2 L of crystalloid`,
        `Start dobutamine to increase cardiac output`,
        `Start renal replacement therapy immediately`,
      ],
      correctAnswer: 1,
      explanation: `A MAP of 65 mmHg is the usual target, but in chronically hypertensive patients autoregulation is shifted to the right, and a trial of a higher MAP with reassessment of urine output, capillary refill and lactate is reasonable. In one trial, hypertensive patients given a higher target needed dialysis less often, though survival was not improved overall. More fluid is futile once she is not fluid responsive. Dobutamine is for low output, and she has no urgent dialysis indication.`,
    },
    {
      id: 'q25',
      question: `A 59-year-old man has been ventilated for 5 days. A ward round checklist reveals he is on a continuous midazolam infusion with a RASS of −4, his head is flat, and no breathing trial has been performed. Which bundle of changes would most reduce his risk of ventilator-associated pneumonia and prolonged ventilation?`,
      options: [
        `Prophylactic broad-spectrum antibiotics and daily chest radiographs`,
        `Daily ventilator circuit changes and routine tracheal suction every hour`,
        `Deeper sedation to prevent ventilator dyssynchrony`,
        `Elevate the head of the bed, set a target of RASS 0 to −2 with daily sedation interruption, and perform a breathing trial`,
        `Early tracheostomy on day 5 to reduce pneumonia`,
      ],
      correctAnswer: 3,
      explanation: `Head-of-bed elevation to 30–45 degrees, light sedation with daily interruption, avoidance of benzodiazepine infusions where possible, and paired daily spontaneous breathing trials are core components of VAP prevention and shorten ventilation. Prophylactic antibiotics promote resistance. Frequent circuit changes increase VAP risk. Deeper sedation prolongs ventilation and delirium, and early tracheostomy did not reduce mortality in large trials, so timing is individualised.`,
    },
  ],
};

export default article;
