import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Shock and Resuscitation: Recognition and Management',

  overview: `Shock is the commonest way in which surgical patients die quickly, and one of the commonest ways in which they die slowly. The motorcyclist brought in from the Enugu–Onitsha expressway with a shattered pelvis, the woman bleeding after a ruptured ectopic pregnancy, the young man with peritonitis from a typhoid ileal perforation who has been vomiting at home for four days, the diabetic with a necrotising soft tissue infection of the foot, and the burns patient in the first twenty-four hours all share one physiological problem: the circulation is no longer delivering enough oxygen to the cells. Whether they survive depends far more on how early this is recognised and how competently the first hours of resuscitation are run than on the definitive operation that follows.

Shock is not a blood pressure. It is a state of cellular oxygen debt, and the blood pressure is maintained by compensatory mechanisms until late. A healthy young adult can lose a quarter to a third of the blood volume with a systolic pressure that still reads normal on the monitor. The doctor who waits for hypotension before acting has waited until the patient is decompensating. The core skill this lecture teaches is therefore recognition of hypoperfusion from the bedside signs, the shock index, the urine output, the mental state and the lactate, followed by a disciplined, cause-directed resuscitation.

The lecture covers the definition and burden of shock; the physiology of oxygen delivery and the determinants of blood pressure; the cellular, neuroendocrine and microcirculatory pathophysiology, including the stages of shock and the lethal triad; classification by mechanism with the haemodynamic profile of each type; clinical recognition and the ATLS classes of haemorrhage; investigations, monitoring and point-of-care ultrasound; the principles of resuscitation, fluid choice and fluid responsiveness; haemorrhagic shock and damage control resuscitation; blood products, massive transfusion and tranexamic acid; septic shock under the Sepsis-3 definitions and the Surviving Sepsis Campaign; cardiogenic, obstructive, anaphylactic, neurogenic and endocrine shock; vasopressors and inotropes; children, the elderly and pregnant women; complications and prognosis; and the practice of resuscitation in a hospital where blood, monitoring and intensive care beds are scarce. Throughout, the emphasis is on what the house officer and the registrar must do in the first hour, and on the reasoning examiners expect at the MBBS finals and at the Part I and Part II fellowship examinations.`,

  learningObjectives: [
    'Define shock as inadequate tissue oxygen delivery relative to demand, and explain why hypotension is a late and unreliable sign',
    'Describe the determinants of oxygen delivery, cardiac output and blood pressure, and use them to explain the haemodynamic profile of each type of shock',
    'Classify shock into hypovolaemic, cardiogenic, obstructive and distributive types, recognise mixed shock, and grade haemorrhage using the ATLS classes',
    'Interpret lactate, base deficit, arterial blood gases, haemoglobin, coagulation tests and bedside ultrasound in a shocked patient',
    'Plan and lead the first hour of resuscitation for haemorrhagic shock using damage control principles: haemorrhage control, permissive hypotension, early balanced blood products, tranexamic acid and prevention of hypothermia, acidosis and hypocalcaemia',
    'Manage septic shock according to the Sepsis-3 definitions and the Surviving Sepsis Campaign recommendations, including antibiotic timing, fluid volume, vasopressor choice and source control',
    'Recognise and treat obstructive, cardiogenic, anaphylactic, neurogenic and adrenal shock, including the correct drugs, doses and routes',
    'Select and titrate vasopressors and inotropes on the basis of receptor pharmacology and the clinical picture',
    'Adapt resuscitation to children (including the lessons of the FEAST trial), the elderly and pregnant women, and to a resource-limited Nigerian hospital',
  ],

  sections: [
    {
      title: 'Definition, Concept and Burden of Shock',
      content: `Shock is best defined as a life-threatening, generalised form of acute circulatory failure in which oxygen delivery to the tissues is inadequate for their metabolic needs, resulting in cellular dysoxia. The European Society of Intensive Care Medicine consensus of 2014 expresses the same idea: shock is a state in which the circulation fails to deliver enough oxygen, or the cells fail to use it, so that cellular oxygen utilisation is inadequate. The definition is deliberately physiological. It says nothing about the blood pressure, the heart rate or the cause, because shock may be present with a normal blood pressure and absent in a well-perfused patient whose pressure is low for other reasons.`,
      subsections: [
        {
          title: 'Why Blood Pressure Misleads',
          content: `Mean arterial pressure (MAP) is the product of cardiac output and systemic vascular resistance (SVR), plus the small contribution of central venous pressure. When the cardiac output falls, baroreceptor reflexes raise the SVR and the heart rate, so the pressure is defended at the expense of flow to the skin, gut, kidneys and muscle. The brain and heart are perfused, the patient may talk sensibly, and the systolic pressure may be 110 mmHg while the gut mucosa is ischaemic and the lactate is rising. This is **compensated shock**. Only when compensation is exhausted does the pressure fall, and by then the patient has usually lost more than 30% of the circulating volume or has profound vasodilatation.

Three groups compensate especially well and therefore deceive: fit young adults, children, and pregnant women. Three groups compensate badly and decompensate early: the elderly, those on beta-blockers or with pacemakers, and those with heart disease. Conversely, a patient with a low pressure is not necessarily in shock: a healthy athlete, a sleeping patient, or a patient with chronic autonomic failure may have a low MAP with normal perfusion. The question is always whether the tissues are perfused, not what the number is.`,
        },
        {
          title: 'Burden of Shock: Global and Local',
          content: `Shock is the final common pathway of the leading causes of acute death. Injuries cause about 4.4 million deaths worldwide each year according to the World Health Organization, and uncontrolled haemorrhage is the leading cause of potentially preventable death after injury. Sepsis was estimated in the Global Burden of Disease analysis by Rudd and colleagues to affect about 49 million people and to contribute to about 11 million deaths in 2017, with the highest burden in sub-Saharan Africa. Postpartum haemorrhage remains a leading direct cause of maternal death worldwide, and most of those deaths occur in low- and middle-income countries.

In Nigerian surgical practice the common causes of shock reflect this picture: road traffic crashes (motorcycle and tricycle crashes particularly), assault and gunshot injuries, obstetric haemorrhage, ruptured ectopic pregnancy, bleeding peptic ulcer, generalised peritonitis from typhoid perforation or perforated appendix, necrotising soft tissue infections, major burns, and dehydration from intestinal obstruction. Patients often arrive late, after long transfers, with no prehospital care. Reliable national figures for shock incidence and mortality are not available, and published Nigerian series are mostly single-centre, so the teaching here does not quote local rates. What is clear from clinical experience is that delayed recognition, delayed blood and delayed source control are the main avoidable contributors to death.`,
        },
      ],
    },
    {
      title: 'Physiology of Oxygen Delivery and Perfusion',
      content: `Every type of shock can be understood from a small set of equations. Students who learn these will never need to memorise the haemodynamic profiles; they can derive them.

| Quantity | Relationship | What it tells you |
| --- | --- | --- |
| Oxygen delivery (DO2) | Cardiac output × arterial oxygen content | Delivery depends on flow, haemoglobin and saturation |
| Arterial oxygen content (CaO2) | (1.34 × Hb × SaO2) + (0.003 × PaO2) | Haemoglobin and saturation dominate; dissolved oxygen is trivial |
| Cardiac output (CO) | Heart rate × stroke volume | Stroke volume depends on preload, contractility and afterload |
| Mean arterial pressure | CO × SVR (+ CVP) | Pressure can be maintained by raising SVR while flow falls |
| Oxygen consumption (VO2) | CO × (CaO2 minus CvO2) | Cells extract more oxygen as delivery falls |
| Oxygen extraction ratio | VO2 / DO2 | Normally about 25%; rises in low-flow states |

At rest a normal adult delivers about 1,000 mL of oxygen per minute and consumes about 250 mL, an extraction ratio of roughly 25%. As delivery falls, the tissues compensate by extracting more oxygen, so consumption is maintained and the mixed venous saturation falls. Below a critical delivery threshold, extraction can rise no further, consumption becomes supply-dependent, and anaerobic metabolism begins. This point of critical oxygen delivery is the physiological threshold of shock.`,
      subsections: [
        {
          title: 'Preload, Contractility and Afterload',
          content: `Stroke volume is governed by the Frank–Starling relationship: within limits, the more the ventricle is filled at the end of diastole, the more forcefully it contracts. A patient on the steep part of the Starling curve is **fluid responsive**: a fluid bolus raises stroke volume. A patient on the flat part is not, and further fluid only raises filling pressures, causing pulmonary and tissue oedema. Contractility is reduced by ischaemia, myocarditis, acidosis, hypocalcaemia, sepsis-induced myocardial depression and drugs. Afterload, the resistance against which the ventricle ejects, is largely the SVR for the left ventricle and the pulmonary vascular resistance for the right; a failing left ventricle is very sensitive to afterload, while a failing right ventricle is very sensitive to pulmonary hypertension, as in massive pulmonary embolism.

Venous return depends on the gradient between the mean systemic filling pressure and the right atrial pressure. About 70% of the blood volume lies in the compliant veins, and venoconstriction mobilises this "unstressed" volume into the circulation. This is why moderate haemorrhage can be tolerated, and why vasodilating drugs, anaesthetic induction or spinal anaesthesia can precipitate collapse in a patient who was compensating.`,
        },
        {
          title: 'The Microcirculation and Organ Priorities',
          content: `Even when global indices look adequate, the microcirculation may fail. In sepsis especially, capillaries are shunted, the endothelial glycocalyx is shed, red cells lose deformability, microthrombi form and mitochondria are unable to use oxygen. This explains why restoring the blood pressure does not always restore organ function, and why the lactate may stay high despite a normal MAP.

Organs differ in their tolerance. The brain and heart autoregulate over a wide pressure range and are protected by sympathetic redistribution. The kidney autoregulates its blood flow until the MAP falls below roughly 70–80 mmHg in previously normotensive people (the exact threshold varies between individuals), and higher in the chronically hypertensive. The splanchnic circulation is the first to be sacrificed, so gut mucosal ischaemia occurs early in shock and contributes to bacterial translocation and the systemic inflammatory response. The skin is sacrificed earliest of all, which is why cool peripheries and a prolonged capillary refill are such useful early signs.`,
        },
      ],
    },
    {
      title: 'Pathophysiology: From Cell to Organ Failure',
      content: `Whatever the initiating cause, shock follows a common course once tissue oxygen delivery is inadequate. It is useful to think at three levels: the cell, the neuroendocrine and inflammatory response, and the organs.`,
      subsections: [
        {
          title: 'Cellular Consequences',
          content: `When oxygen is lacking, oxidative phosphorylation stops and the cell falls back on anaerobic glycolysis, which yields only 2 molecules of ATP per glucose instead of the roughly 30–36 produced by aerobic metabolism. Pyruvate is converted to lactate, and hydrogen ions accumulate, producing a metabolic acidosis. ATP depletion causes failure of the sodium–potassium pump: sodium and water enter the cell, which swells, while potassium leaks out. Calcium accumulates in the cytoplasm, activating proteases and phospholipases. Lysosomal membranes rupture, mitochondria are damaged, and the cell dies by necrosis or apoptosis. Reperfusion adds a further insult, as oxygen free radicals are generated when blood flow returns to ischaemic tissue.

Lactate is therefore a marker of anaerobic metabolism, but not only of it. In sepsis much of the hyperlactataemia comes from adrenaline-driven aerobic glycolysis in muscle and from reduced hepatic clearance. Whatever its source, a raised lactate in an acutely ill patient carries a worse prognosis and should prompt a search for hypoperfusion.`,
        },
        {
          title: 'Neuroendocrine and Inflammatory Response',
          content: `The fall in stroke volume is sensed by the carotid and aortic baroreceptors, which increase sympathetic outflow: tachycardia, increased contractility, arteriolar constriction and venoconstriction. The adrenal medulla releases adrenaline and noradrenaline. The renin–angiotensin–aldosterone system is activated by reduced renal perfusion, retaining sodium and water and causing further vasoconstriction. Antidiuretic hormone (vasopressin) is released, conserving water and constricting vessels. Cortisol and glucagon raise the blood glucose. Fluid shifts from the interstitium into the capillaries (transcapillary refill), which slowly dilutes the haemoglobin after haemorrhage. This is why the first haemoglobin after acute bleeding may be normal.

Tissue injury and infection release damage-associated and pathogen-associated molecular patterns that activate innate immunity. Cytokines such as tumour necrosis factor and interleukins 1 and 6 cause fever, vasodilatation, capillary leak and activation of coagulation. Complement and neutrophils damage the endothelium. In haemorrhage and trauma, this inflammatory response is combined with endothelial injury and loss of clotting factors to produce **acute traumatic coagulopathy**, which is present in a substantial proportion of severely injured patients on arrival, before any fluid has been given.`,
        },
        {
          title: 'Stages of Shock',
          content: `Shock is classically described in three overlapping stages.

| Stage | Physiology | Clinical picture | Reversibility |
| --- | --- | --- | --- |
| Compensated (non-progressive) | Sympathetic and hormonal compensation maintain pressure and vital organ flow | Tachycardia, cool peripheries, narrowed pulse pressure, anxiety, mild oliguria, normal or near-normal BP | Fully reversible with prompt treatment |
| Progressive (decompensated) | Compensation fails; widespread anaerobic metabolism, acidosis, capillary leak | Hypotension, confusion, oliguria, rising lactate, mottled skin | Reversible if treated urgently |
| Irreversible (refractory) | Cell death, mitochondrial failure, consumptive coagulopathy, myocardial depression | Refractory hypotension, anuria, coma, multiple organ failure | Death likely despite restoration of volume and pressure |

The boundary between progressive and irreversible shock cannot be seen at the bedside. The practical lesson is that the duration of hypoperfusion, the "oxygen debt", determines outcome, so every minute of delay in controlling bleeding or infection matters.`,
        },
        {
          title: 'The Lethal Triad and Organ Failure',
          content: `In haemorrhagic shock, three derangements reinforce one another: **hypothermia**, **acidosis** and **coagulopathy**. Hypothermia slows clotting enzymes and platelet function; acidosis impairs the enzymes of the coagulation cascade; coagulopathy increases bleeding, which deepens the shock, acidosis and hypothermia. Many authors now add **hypocalcaemia** as a fourth element, a "lethal diamond", because citrate in transfused blood binds ionised calcium, and calcium is essential for clotting and myocardial contraction.

Prolonged or severe shock leads to multiple organ dysfunction syndrome: acute kidney injury, acute respiratory distress syndrome, ischaemic hepatitis, disseminated intravascular coagulation, ileus and gut barrier failure, stress ulceration, myocardial depression and encephalopathy. The more organs that fail, the higher the mortality, and the Sequential Organ Failure Assessment (SOFA) score is widely used to quantify this.`,
        },
      ],
    },
    {
      title: 'Classification of Shock',
      content: `Shock is classified by mechanism into four types, following the scheme popularised by Weil and Shubin. The classification matters because the treatment of each type is different and, in some cases, opposite: fluid saves the hypovolaemic patient and drowns the patient in cardiogenic shock.

| Type | Mechanism | Common surgical causes |
| --- | --- | --- |
| Hypovolaemic | Loss of circulating volume reduces preload | Haemorrhage (trauma, GI bleeding, ruptured ectopic, PPH, ruptured aneurysm); fluid loss (burns, vomiting, diarrhoea, intestinal obstruction, peritonitis, pancreatitis, fistulas) |
| Cardiogenic | Failure of the heart as a pump | Myocardial infarction, myocardial contusion, arrhythmia, acute valve failure, cardiomyopathy, myocarditis |
| Obstructive | Mechanical obstruction to filling or outflow of the heart | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism, abdominal compartment syndrome |
| Distributive | Loss of vascular tone with maldistribution of flow | Sepsis, anaphylaxis, neurogenic shock after spinal cord injury, adrenal crisis, drug-induced vasodilatation |

Some texts, including Bailey and Love, add **endocrine shock** (adrenal insufficiency, hypothyroidism, thyrotoxic crisis) as a separate category; others place adrenal crisis under distributive shock. Either is acceptable in an examination if explained.`,
      subsections: [
        {
          title: 'Haemodynamic Profiles',
          content: `The haemodynamic profile follows from the physiology. In practice the clinician infers these from the bedside examination and ultrasound rather than from a pulmonary artery catheter.

| Type | Preload (CVP) | Cardiac output | SVR | Skin | Mixed venous saturation |
| --- | --- | --- | --- | --- | --- |
| Hypovolaemic | Low | Low | High | Cold, pale | Low |
| Cardiogenic | High | Low | High | Cold, clammy | Low |
| Obstructive | High (tamponade, PE, tension) | Low | High | Cold | Low |
| Septic (after resuscitation) | Low or normal | Normal or high | Low | Warm early, cold late | Normal or high |
| Anaphylactic | Low | Low or normal | Low | Warm, flushed, urticarial | Variable |
| Neurogenic | Low | Low or normal | Low | Warm, dry below the lesion | Variable |

Two features are worth remembering. First, cold peripheries with distended neck veins point to cardiogenic or obstructive shock; cold peripheries with flat neck veins point to hypovolaemia. Second, septic shock before fluid resuscitation often looks hypovolaemic, because of capillary leak, vomiting and poor intake; the warm, hyperdynamic picture emerges after volume has been restored.`,
        },
        {
          title: 'Mixed Shock',
          content: `Surgical patients often have more than one mechanism. A trauma patient with a high spinal cord injury may be both bleeding and vasodilated; a patient with faecal peritonitis is hypovolaemic from third-space losses, vasodilated from sepsis and may have septic cardiomyopathy; a burns patient is hypovolaemic early and septic later; a patient with a crushed chest may have haemorrhage, tension pneumothorax and myocardial contusion at once. The danger of a single label is that it stops the search. When a patient fails to respond to the treatment for the type you have diagnosed, look for the second mechanism.`,
        },
      ],
    },
    {
      title: 'Clinical Recognition',
      content: `Shock is recognised at the bedside by signs of hypoperfusion, by the cause, and by the trend. A single set of observations is less valuable than a series taken every 5–15 minutes during resuscitation.`,
      subsections: [
        {
          title: 'History and Examination',
          content: `The history establishes the likely cause: mechanism of injury, volume and colour of blood lost, vomiting and stool output, fever and source of infection, chest pain, allergens and drug exposure, steroid use, pregnancy and last menstrual period, and comorbidities and medicines (beta-blockers, anticoagulants, antihypertensives).

The examination looks for hypoperfusion in each "window" of the circulation:

- **Skin**: pallor, cold and clammy peripheries, mottling (especially over the knees), capillary refill time over 2 seconds after 5 seconds of pressure on the fingertip or sternum
- **Pulse**: tachycardia, a thready pulse, and the pulse pressure, which narrows early in haemorrhage as the diastolic pressure is held up by vasoconstriction
- **Blood pressure**: a late sign in hypovolaemia; a widened pulse pressure with low diastolic pressure suggests vasodilatation
- **Respiratory rate**: tachypnoea is an early and often ignored sign of both shock and metabolic acidosis
- **Mental state**: anxiety, restlessness, then confusion, drowsiness and coma
- **Urine output**: below 0.5 mL/kg/h in adults, 1 mL/kg/h in children and 2 mL/kg/h in infants indicates inadequate renal perfusion
- **Jugular venous pressure**: flat in hypovolaemia and vasodilatation, distended in cardiogenic and obstructive shock

The search for the cause continues in parallel: the chest for tension pneumothorax and haemothorax, the heart sounds and neck veins for tamponade, the abdomen for distension, guarding and bruising, the pelvis for instability (do not spring it repeatedly), the long bones, the back and perineum, the skin for rash, urticaria or a necrotising infection, and the neurological examination for a spinal cord injury.`,
        },
        {
          title: 'ATLS Classes of Haemorrhage',
          content: `The Advanced Trauma Life Support (ATLS) programme grades acute haemorrhage in a 70 kg adult into four classes. The tenth edition removed fixed heart rate thresholds and added base deficit, but the older numbers remain widely taught and are shown for orientation.

| Feature | Class I | Class II | Class III | Class IV |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss (70 kg adult) | Up to 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit | 0 to 2 mEq/L | 2–6 mEq/L | 6–10 mEq/L | Over 10 mEq/L |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

Older editions quoted heart rates below 100, 100–120, 120–140 and above 140 beats per minute for the four classes. The key message of the table is that the systolic pressure is usually maintained until class III, that is, until about a third of the blood volume has gone. The classes are a teaching tool, not a measuring instrument; age, drugs, pain, fitness and the rate of bleeding all distort them.`,
        },
        {
          title: 'Shock Index and Early Warning',
          content: `The **shock index** is the heart rate divided by the systolic blood pressure. A normal value is about 0.5–0.7. A value above 0.9 (some use 1.0) identifies occult shock and predicts the need for transfusion and intensive care better than either number alone. A patient with a heart rate of 120 beats per minute and a systolic pressure of 110 mmHg has a shock index of about 1.1 and should be treated as shocked despite the "normal" pressure.

Early warning scores such as the National Early Warning Score (NEWS2) combine respiratory rate, oxygen saturation, temperature, blood pressure, heart rate and consciousness, and are used on wards to trigger escalation. They are useful only if observations are actually taken and acted upon, which is a recurring weakness on busy surgical wards.`,
        },
        {
          title: 'Pitfalls in Recognition',
          content: `Several groups are classically misjudged:

- **Beta-blocked or paced patients** cannot mount a tachycardia, so a "normal" heart rate is false reassurance
- **The elderly** have stiff arteries and may be hypertensive at baseline; a systolic pressure of 110 mmHg may represent profound hypotension for them
- **Athletes** have resting bradycardia and large reserves
- **Children** maintain blood pressure until very late and then collapse abruptly; tachycardia and capillary refill are more reliable
- **Pregnant women** have a physiological increase in blood volume and heart rate and may lose 30–35% of volume before the pressure falls, while the fetus is already compromised
- **Hypothermia** slows the heart and masks tachycardia
- **Head injury** rarely causes shock by itself in adults; hypotension in a head-injured patient demands a search for bleeding elsewhere
- **Relative bradycardia** can occur in intraperitoneal haemorrhage, such as a ruptured ectopic pregnancy, through vagal stimulation by blood in the peritoneum`,
        },
      ],
    },
    {
      title: 'Investigations and Monitoring',
      content: `Investigations in shock serve three purposes: to confirm and quantify hypoperfusion, to find the cause, and to guide and monitor treatment. Resuscitation must never wait for results. Blood is taken when the first cannula is inserted.

| Test | Use | Interpretation |
| --- | --- | --- |
| Lactate (venous or arterial) | Marker of hypoperfusion and prognosis | Above 2 mmol/L abnormal; above 4 mmol/L severe; falling values indicate response |
| Arterial or venous blood gas | Acid–base, base deficit, potassium, ionised calcium, haemoglobin | Base deficit grades haemorrhage; low ionised calcium in transfusion |
| Full blood count | Haemoglobin, platelets, white cell count | First Hb may be normal in acute bleeding |
| Group and crossmatch | Blood supply | Send early; specify the number of units |
| Clotting screen and fibrinogen | Coagulopathy | PT or APTT over 1.5 times normal, fibrinogen below 1.5–2 g/L need treatment |
| Urea, creatinine, electrolytes | Renal function, potassium | Raised urea relative to creatinine in upper GI bleeding |
| Glucose | Hypo- or hyperglycaemia | Check early in children and in sepsis |
| Blood cultures, other cultures | Sepsis | Before antibiotics if this causes no delay |
| Troponin, ECG | Myocardial ischaemia, arrhythmia | Cardiogenic shock and myocardial contusion |
| Beta-hCG | Pregnancy | Every woman of reproductive age with unexplained shock |
| Serum tryptase | Anaphylaxis | Supports the diagnosis later; does not guide immediate treatment |`,
      subsections: [
        {
          title: 'Lactate and Base Deficit',
          content: `A serum lactate above 2 mmol/L in a patient with suspected sepsis or trauma indicates hypoperfusion until proven otherwise, and a level above 4 mmol/L is associated with substantially increased mortality. Serial measurement is more useful than a single value: lactate clearance during resuscitation is associated with better outcomes, and the Surviving Sepsis Campaign suggests guiding resuscitation to decrease the lactate in patients with elevated levels. Remember the non-shock causes of raised lactate: adrenaline and salbutamol infusions, metformin, liver failure, seizures, thiamine deficiency, and the use of Ringer's lactate in a patient with severe liver disease (a minor effect).

The base deficit is the amount of base needed to titrate one litre of blood to a normal pH at normal carbon dioxide tension. In trauma it correlates with the degree of blood loss and the risk of death, and the ATLS manual now includes it in the classification of haemorrhage. A base deficit worse than 6 mEq/L in a trauma patient suggests the need for blood transfusion.`,
        },
        {
          title: 'Point-of-Care Ultrasound',
          content: `Bedside ultrasound has transformed the diagnosis of shock and is increasingly available in Nigerian emergency departments, often on a portable or handheld device. Two protocols are commonly taught.

The **eFAST** (extended focused assessment with sonography for trauma) examines the pericardium, the hepatorenal pouch (Morison's pouch), the splenorenal space, the pelvis and both pleural spaces for free fluid, and the anterior chest for absent lung sliding (pneumothorax). A positive FAST in a haemodynamically unstable patient is an indication for laparotomy.

The **RUSH** (rapid ultrasound in shock) examination looks at "the pump" (pericardial effusion, left ventricular contractility, right ventricular dilatation), "the tank" (inferior vena cava size and collapse, free fluid in the abdomen and chest, pneumothorax) and "the pipes" (abdominal aortic aneurysm, aortic dissection, deep vein thrombosis). In a few minutes it can distinguish hypovolaemic (small hyperdynamic ventricle, collapsing IVC), cardiogenic (poorly contracting dilated ventricle, plethoric IVC), obstructive (effusion with tamponade, dilated right ventricle, absent lung sliding) and distributive (hyperdynamic ventricle, normal or small IVC) shock.`,
        },
        {
          title: 'Haemodynamic Monitoring',
          content: `Basic monitoring for every shocked patient includes continuous ECG, pulse oximetry, frequent non-invasive blood pressure, respiratory rate, temperature, hourly urine output through a urinary catheter, and conscious level. For patients on vasopressors or with persistent shock, an **arterial line** gives beat-to-beat pressure and easy sampling, and a **central venous catheter** allows safe vasopressor infusion and measurement of central venous oxygen saturation (ScvO2).

The central venous pressure (CVP) is a poor predictor of fluid responsiveness and should not be used alone to decide whether to give fluid; it is more useful as a trend and as a safety limit. Dynamic measures predict fluid responsiveness better: the change in stroke volume or pulse pressure with mechanical ventilation (pulse pressure variation over about 12–13% in a fully ventilated patient in sinus rhythm), and the response to a **passive leg raise**, which transfuses about 300 mL of venous blood reversibly. An increase in cardiac output or stroke volume of more than about 10% after a passive leg raise predicts a response to fluid. Where cardiac output cannot be measured, a fluid challenge of 250–500 mL of crystalloid over 10–15 minutes, with reassessment of heart rate, pressure, perfusion and lung signs, is the practical alternative.`,
        },
      ],
    },
    {
      title: 'Principles of Resuscitation',
      content: `Resuscitation proceeds on two tracks at once: supporting the circulation, and treating the cause. The ATLS primary survey (catastrophic haemorrhage control, airway with cervical spine protection, breathing, circulation, disability, exposure) structures the trauma patient; the same ABCDE approach applies to the septic or bleeding patient on the ward. A team approach, with a leader who stands back and directs, makes simultaneous assessment and treatment possible.`,
      subsections: [
        {
          title: 'The First Ten Minutes',
          content: `1. Call for help early, including the senior surgeon and anaesthetist.
2. Control obvious external bleeding by direct pressure, a pressure dressing or a tourniquet for limb haemorrhage.
3. Secure the airway and give high-flow oxygen by a non-rebreathing mask at 15 L/min; target oxygen saturation of 94–98%.
4. Insert two large-bore (14 or 16 gauge) peripheral cannulas in the antecubital fossae. If this fails within about 90 seconds, use an intraosseous needle (proximal tibia or proximal humerus) or a femoral venous line; a saphenous cut-down at the ankle remains a valuable skill where kits are unavailable.
5. Take blood for group and crossmatch, full blood count, clotting, electrolytes, glucose, lactate and a blood gas.
6. Begin fluid or blood according to the type of shock.
7. Keep the patient warm: remove wet clothing, cover with blankets, warm the fluids.
8. Insert a urinary catheter (after excluding urethral injury in pelvic trauma) and start a fluid balance chart.
9. Decide the likely cause and the definitive step: theatre, angiography, chest drain, pericardiocentesis, antibiotics and source control, or adrenaline.

Poiseuille's law explains the cannula advice: flow is proportional to the fourth power of the radius and inversely proportional to the length of the cannula. A short, wide peripheral cannula delivers fluid faster than a long, narrow central venous catheter.`,
        },
        {
          title: 'Choice of Fluid',
          content: `Fluids are drugs, with indications, doses and side effects.

| Fluid | Advantages | Disadvantages | Place in shock |
| --- | --- | --- | --- |
| Ringer's lactate (Hartmann's) | Balanced, cheap, widely available | Mild hypotonicity; small potassium content (not a real problem in practice) | First-line crystalloid in most shock |
| 0.9% sodium chloride | Cheap, available, compatible with blood | Hyperchloraemic metabolic acidosis in large volumes; possibly more kidney injury | Acceptable; prefer balanced solutions in large volumes; preferred in head injury and hyponatraemia |
| Albumin (4–5%) | Stays intravascular longer | Expensive; no mortality benefit over saline in SAFE trial; harmful in traumatic brain injury | Option in septic shock after large crystalloid volumes |
| Hydroxyethyl starch | Volume expansion | Increased kidney injury, need for dialysis and death in sepsis | Should not be used |
| Gelatins | Cheap colloid | Anaphylaxis, no proven benefit | Not recommended over crystalloid |
| Dextrose 5% | None for volume | Distributes to all body water; under 10% stays intravascular | Never for resuscitation |
| Whole blood or red cells with plasma | Carries oxygen, clotting factors | Availability, transfusion risks | Haemorrhagic shock |

The large trials shaped this table: the SAFE trial (2004) found no difference in mortality between albumin and saline in critically ill patients; the 6S trial (2012) and CHEST trial (2012) showed harm from hydroxyethyl starch; and the SMART trial (2018) found fewer major adverse kidney events with balanced crystalloids than with saline. Only a minority of an infused crystalloid (commonly quoted as about a fifth to a quarter) remains in the intravascular space after an hour, which is why large crystalloid volumes cause oedema.`,
        },
        {
          title: 'End Points of Resuscitation',
          content: `Resuscitation is guided by targets, but no single target is sufficient. Reasonable end points in the first hours are:

- MAP of 65 mmHg or more in septic and most non-haemorrhagic shock (higher in some chronically hypertensive patients; lower targets in uncontrolled haemorrhage, below)
- Heart rate falling towards normal
- Capillary refill time under 3 seconds and warm peripheries
- Urine output of 0.5 mL/kg/h or more in adults
- Improving mental state
- Lactate falling, and normalising within hours
- Base deficit improving

The Rivers trial of early goal-directed therapy (2001) used CVP, MAP and ScvO2 targets and showed a large mortality benefit in a single centre. Three later multicentre trials (ProCESS, ARISE and ProMISe) found no benefit of the protocol over usual care, because usual care had improved. The lasting lesson is the importance of early recognition, early antibiotics and early adequate resuscitation, not any particular catheter.`,
        },
        {
          title: 'Non-haemorrhagic Hypovolaemia and Burn Shock',
          content: `Much hypovolaemic shock on Nigerian surgical wards is not from bleeding but from loss of salt and water: intestinal obstruction with vomiting and sequestration of fluid in distended bowel, generalised peritonitis, severe gastroenteritis, high-output fistulas, acute pancreatitis and major burns. These patients are often also hypokalaemic, alkalotic (from vomiting) or acidotic (from diarrhoea or hypoperfusion), and septic.

- **Replace losses with isotonic crystalloid**: Ringer's lactate or 0.9% saline in boluses with reassessment, then replacement of the estimated deficit over the following hours, guided by urine output and clinical signs
- **Replace potassium** once urine is flowing, with appropriate monitoring; hypokalaemia worsens ileus and causes arrhythmias
- **Measure ongoing losses**: nasogastric aspirate, stoma or fistula output and drain volumes are added to the fluid chart and replaced
- **Resuscitate before, but not instead of, surgery**: in strangulated obstruction or perforation, operate once perfusion has improved rather than waiting for complete correction

**Burn shock** combines loss of plasma through damaged capillaries with a systemic inflammatory response. Adults with burns of more than about 15–20% total body surface area (TBSA), and children with more than about 10%, need formal intravenous resuscitation. The unit protocol is the ATLS tenth edition: Ringer's lactate at 2 mL/kg per %TBSA in adults with thermal burns, 3 mL/kg per %TBSA in children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg per %TBSA in high-voltage electrical injury, over the first 24 hours, half in the first 8 hours from the time of the burn and half over the next 16 hours. The historical Parkland formula (4 mL/kg per %TBSA for every thermal burn) has been replaced by ATLS 2 mL for adult thermal burns, because over-resuscitation ("fluid creep") causes oedema, compartment syndromes and respiratory failure. Whatever formula is used, it is only a starting point: the infusion rate is titrated hourly to a urine output of about 0.5 mL/kg/h in adults and 1 mL/kg/h in children under 30 kg. Superficial (erythema only) burns are not counted in the TBSA, and children need maintenance fluid with glucose in addition.`,
        },
      ],
    },
    {
      title: 'Haemorrhagic Shock and Damage Control Resuscitation',
      content: `Haemorrhage is the commonest cause of shock in surgical practice and the leading cause of preventable trauma death. Its treatment rests on one principle: **stop the bleeding**. Everything else buys time. Damage control resuscitation is the modern strategy for the exsanguinating patient, and it has replaced the older practice of giving two litres of crystalloid to every hypotensive trauma patient and then "seeing the response".`,
      subsections: [
        {
          title: 'Components of Damage Control Resuscitation',
          content: `Damage control resuscitation combines:

1. Rapid control of bleeding: tourniquets, pelvic binders, packing, and early surgery or angioembolisation.
2. Permissive hypotension until bleeding is controlled.
3. Minimal crystalloid, avoiding dilution of clotting factors, hypothermia and oedema.
4. Early balanced transfusion of red cells, plasma and platelets, or whole blood.
5. Tranexamic acid within 3 hours of injury.
6. Prevention and treatment of hypothermia, acidosis and hypocalcaemia.
7. Damage control surgery where the patient is physiologically exhausted.

The ATLS tenth edition recommends an initial bolus of 1 litre of warmed isotonic crystalloid in adults (20 mL/kg in children), with early blood if the patient does not respond, rather than the 2 litres taught in earlier editions.`,
        },
        {
          title: 'Permissive Hypotension',
          content: `Raising the pressure before the bleeding is controlled dislodges early clot, dilutes clotting factors and increases blood loss, the so-called "popping the clot". Bickell and colleagues (1994) showed that, in penetrating torso trauma, delaying fluid until arrival in theatre improved survival compared with immediate prehospital fluid. Current practice therefore accepts a lower pressure until haemorrhage control: a systolic pressure of about 80–90 mmHg, or a palpable radial pulse and preserved mental state. The European trauma guideline suggests a target systolic pressure of 80–90 mmHg (MAP 50–60 mmHg) until bleeding is stopped, in the absence of brain injury.

Permissive hypotension is a bridge to surgery, not a treatment. It is contraindicated in traumatic brain injury and spinal cord injury, where cerebral and cord perfusion must be preserved (a MAP of at least 80 mmHg is suggested in severe head injury), and it should be applied with caution in the elderly and in chronic hypertensives. It must not be prolonged; if the patient cannot reach theatre quickly, the risk of organ injury increases.`,
        },
        {
          title: 'Responders and Non-responders',
          content: `The response to the first litre of fluid or first units of blood separates patients into three groups and dictates the next step.

| Response | Features | Implication | Action |
| --- | --- | --- | --- |
| Rapid responder | Vital signs normalise and stay normal | Minimal blood loss (class I or II), bleeding stopped | Crossmatch; investigate; surgical consultation |
| Transient responder | Improve, then deteriorate | Ongoing bleeding, often class II–III | Blood; urgent surgery or angioembolisation |
| Non-responder | No improvement | Severe ongoing bleeding (class IV) or non-haemorrhagic cause | Immediate surgery and massive transfusion; consider tension pneumothorax, tamponade, cardiogenic or neurogenic shock |

The non-responder is the patient most at risk of dying in the CT scanner. The haemodynamically unstable trauma patient goes to the operating theatre or the angiography suite, not the radiology department.`,
        },
        {
          title: 'Sources of Haemorrhage and Control',
          content: `In the trauma patient, blood is lost in five places: "on the floor and four more". External bleeding (on the floor and the scalp), the chest, the abdomen, the pelvis and retroperitoneum, and the long bones (a closed femoral fracture may conceal 1–1.5 litres). The chest X-ray, pelvic X-ray and eFAST in the resuscitation room locate most sources.

Control measures include: direct pressure and tourniquets for limbs; a pelvic binder or sheet tied around the greater trochanters for an unstable pelvic fracture; traction splintage for femoral fractures; a chest drain for haemothorax (an initial drainage of 1,500 mL or continued loss of 200 mL/h for 2–4 hours suggests the need for thoracotomy); laparotomy for a positive FAST in an unstable patient; and angioembolisation for pelvic or solid organ bleeding where available. Resuscitative endovascular balloon occlusion of the aorta (REBOA) is used in some centres but is not routinely available in Nigeria.

Outside trauma, the same principle applies: endoscopy for bleeding peptic ulcer or varices, laparotomy for ruptured ectopic pregnancy or ruptured spleen, uterotonics, bimanual compression and surgery for postpartum haemorrhage.`,
        },
        {
          title: 'Damage Control Surgery',
          content: `When a patient is cold, acidotic and coagulopathic, a long definitive operation kills. Damage control surgery has three or four phases: an abbreviated laparotomy to control haemorrhage (packing, ligation, shunts) and contamination (stapling or tying off bowel without anastomosis), with temporary abdominal closure; physiological restoration in intensive care over 24–48 hours (warming, transfusion, correction of acidosis and coagulopathy); and a planned re-look with definitive repair once the patient is stable. Triggers for choosing damage control include a temperature below 35°C, a pH below 7.2, a base deficit worse than about 8–10 mEq/L, clinical coagulopathy, massive transfusion and a long operation. The abdomen is left open where closure would cause abdominal compartment syndrome.`,
        },
      ],
    },
    {
      title: 'Blood Products, Massive Transfusion and Tranexamic Acid',
      content: `In haemorrhagic shock blood is the resuscitation fluid. The early use of plasma and platelets alongside red cells, rather than red cells alone after litres of crystalloid, is the main change in trauma resuscitation of the past two decades.

| Product | Content | Typical adult dose | Main indication |
| --- | --- | --- | --- |
| Whole blood | Red cells, plasma, platelets (fresh) | 1 unit (about 450–500 mL) | Haemorrhagic shock where components are unavailable |
| Packed red cells | Red cells in additive solution | 1 unit raises Hb by about 1 g/dL in an adult | Oxygen-carrying capacity |
| Fresh frozen plasma | All clotting factors | 15 mL/kg, or 1:1 with red cells in massive transfusion | Coagulopathy, massive transfusion |
| Platelets | Platelets | 1 adult therapeutic dose (pooled or apheresis) | Count below 50 × 10⁹/L in bleeding (100 in head injury) |
| Cryoprecipitate | Fibrinogen, factor VIII, von Willebrand factor, factor XIII | 2 pools (about 10 units) in an adult | Fibrinogen below 1.5–2 g/L in bleeding |
| Fibrinogen concentrate | Fibrinogen | 3–4 g initially | Alternative to cryoprecipitate where available |`,
      subsections: [
        {
          title: 'Massive Transfusion Protocols',
          content: `Massive transfusion has several definitions: replacement of one blood volume within 24 hours, more than 10 units of red cells in 24 hours, or more than 4 units in 1 hour with ongoing bleeding. Because these definitions are retrospective, the decision to activate a **massive transfusion protocol (MTP)** is made on clinical grounds at the front door. Scores such as the Assessment of Blood Consumption (ABC) score (penetrating mechanism, systolic pressure of 90 mmHg or less, heart rate of 120 or more, positive FAST; two or more positives predict massive transfusion) help.

An MTP is a pre-agreed arrangement between the emergency department, theatre and blood bank to release predefined packs of red cells, plasma and platelets without repeated requests. The PROPPR trial (Holcomb, 2015) compared a 1:1:1 ratio of plasma, platelets and red cells with a 1:1:2 ratio; there was no significant difference in 24-hour or 30-day mortality, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination within 24 hours. Most protocols therefore aim for a ratio close to 1:1:1, and switch to goal-directed therapy using laboratory tests or viscoelastic testing (TEG or ROTEM) as results become available.

Group O red cells (O negative for women of childbearing age where supply allows) are given until group-specific or crossmatched blood is ready. In many Nigerian hospitals, components are limited and fresh whole blood from screened donors, sometimes from a pre-screened "walking blood bank", is the most effective product available; it provides red cells, plasma and functional platelets in one unit.`,
        },
        {
          title: 'Tranexamic Acid',
          content: `Tranexamic acid (TXA) is an antifibrinolytic that blocks the binding of plasminogen to fibrin. The CRASH-2 trial (2010), which recruited more than 20,000 bleeding trauma patients in 40 countries, showed that TXA reduced all-cause mortality and death due to bleeding. Further analysis showed benefit when given within 3 hours of injury, greatest within 1 hour, and possible harm when started after 3 hours. The standard adult dose is **1 g intravenously over 10 minutes, followed by 1 g infused over 8 hours**. In postpartum haemorrhage, the WOMAN trial (2017) showed that TXA 1 g IV given within 3 hours of birth reduced death due to bleeding, and the WHO recommends it, given within 3 hours of birth, for all women with clinically diagnosed PPH, with a second gram if bleeding continues after 30 minutes or restarts within 24 hours. TXA is cheap, stable at room temperature and on the WHO essential medicines list, so it should be available in every Nigerian emergency department.`,
        },
        {
          title: 'Complications of Massive Transfusion',
          content: `- **Hypothermia**: blood stored at 4°C chills the patient; use a fluid warmer or, failing that, keep units warming against the body or in warm (not hot) water
- **Hypocalcaemia**: citrate binds ionised calcium, impairing clotting and contractility; check ionised calcium and give 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate IV when it is low or empirically during massive transfusion, according to local protocol
- **Hyperkalaemia**: potassium leaks from stored red cells, more so in older units; dangerous in neonates and in renal failure (hypokalaemia can follow later, as transfused cells take potassium back up and citrate is metabolised)
- **Dilutional coagulopathy and thrombocytopenia**
- **Acidosis**, and later metabolic alkalosis as citrate is metabolised to bicarbonate
- **Transfusion-associated circulatory overload (TACO)** and **transfusion-related acute lung injury (TRALI)**
- **Acute haemolytic reaction** from ABO incompatibility, almost always due to clerical or bedside identification error
- **Transfusion-transmitted infection**: HIV, hepatitis B and C, syphilis and malaria remain real risks where screening is incomplete; malaria parasites in donor blood are not routinely screened for in many settings
- **Febrile non-haemolytic and allergic reactions**

The bedside check of patient identity against the unit is the single most important safety step in transfusion and must never be delegated to the patient's relatives.`,
        },
        {
          title: 'Transfusion Thresholds Outside Haemorrhage',
          content: `In the stable critically ill patient who is not actively bleeding, a restrictive threshold is safe. The TRICC trial (1999) found that a haemoglobin trigger of 7 g/dL was at least as safe as 10 g/dL in critically ill patients, and the TRISS trial (2014) found no difference in 90-day mortality between thresholds of 7 and 9 g/dL in septic shock. A threshold of 7 g/dL, with a target of 7–9 g/dL, is therefore usual, with higher thresholds considered in acute coronary syndromes. These thresholds do not apply to the actively bleeding patient, in whom the haemoglobin lags behind the loss and transfusion is guided by the clinical picture.`,
        },
      ],
    },
    {
      title: 'Septic Shock',
      content: `Septic shock is the commonest form of distributive shock and a frequent cause of death on surgical wards, typically from peritonitis, anastomotic leak, cholangitis, infected necrotising pancreatitis, necrotising fasciitis, pyomyositis, empyema, infected burns and urinary infection after instrumentation.`,
      subsections: [
        {
          title: 'Sepsis-3 Definitions',
          content: `The Third International Consensus Definitions (Sepsis-3, 2016) replaced the older SIRS-based definitions.

| Term | Sepsis-3 definition | Clinical criteria |
| --- | --- | --- |
| Sepsis | Life-threatening organ dysfunction caused by a dysregulated host response to infection | Suspected infection plus an acute increase in SOFA score of 2 points or more |
| Septic shock | Sepsis with circulatory, cellular and metabolic abnormalities severe enough to increase mortality substantially | Vasopressors needed to keep MAP at 65 mmHg or more, AND lactate above 2 mmol/L, despite adequate fluid resuscitation |
| qSOFA | Bedside prompt for patients outside intensive care | Two or more of: respiratory rate 22/min or more, altered mentation, systolic BP 100 mmHg or less |

The term "severe sepsis" was abandoned. The quick SOFA (qSOFA) identifies patients at risk of poor outcome, but the 2021 Surviving Sepsis Campaign recommends against using it alone as a screening tool, because it is insensitive. The hospital mortality of septic shock under these criteria exceeded 40% in the derivation cohorts.`,
        },
        {
          title: 'The First Hour',
          content: `The Surviving Sepsis Campaign 2021 guidelines and the "hour-1 bundle" set out the immediate steps for sepsis-induced hypoperfusion or septic shock:

1. Measure lactate, and remeasure if the initial value is above 2 mmol/L.
2. Take blood cultures before antibiotics, provided this does not delay them.
3. Give broad-spectrum antibiotics immediately, ideally within 1 hour of recognising septic shock (and within 3 hours for possible sepsis without shock, if the diagnosis is uncertain).
4. Begin rapid crystalloid infusion: the guideline suggests at least 30 mL/kg within the first 3 hours for sepsis-induced hypoperfusion, a weak recommendation based on low-quality evidence; give it in boluses with reassessment after each.
5. Start vasopressors if the patient remains hypotensive during or after fluid resuscitation, to keep MAP at 65 mmHg or more.

Balanced crystalloids are suggested over saline. Albumin is suggested in patients who have received large volumes of crystalloid. Starches should not be used. Dynamic measures of fluid responsiveness and capillary refill time are suggested to guide further fluid.`,
        },
        {
          title: 'Antibiotics and Source Control',
          content: `Empirical antibiotics should cover the likely organisms and follow the local antibiogram. For intra-abdominal sepsis this means cover for Gram-negative bacilli and anaerobes, for example a third-generation cephalosporin with metronidazole, piperacillin–tazobactam, or a carbapenem in patients at risk of resistant organisms. Rising rates of extended-spectrum beta-lactamase producing Enterobacterales in Nigerian hospitals make local susceptibility data important. Antibiotics are reviewed daily and narrowed once cultures are available.

**Source control** is the surgeon's contribution and is often the decisive one. The guideline recommends rapid identification of a source requiring control and intervention as soon as medically and logistically practical. This means laparotomy for peritonitis, drainage of abscesses (percutaneous where possible), debridement of necrotising soft tissue infection, removal of infected lines and devices, relief of obstructed infected systems (biliary or urinary), and amputation for gas gangrene. Waiting for the patient to be "optimised" before source control in uncontrolled sepsis is a common and fatal error: resuscitation and surgery proceed together.`,
        },
        {
          title: 'Vasopressors and Adjuncts in Sepsis',
          content: `Noradrenaline (norepinephrine) is the first-line vasopressor. It may be started through a well-sited peripheral cannula in a large vein to avoid delay, while central access is obtained. If the MAP remains inadequate on moderate noradrenaline doses (the guideline suggests 0.25–0.5 mcg/kg/min), vasopressin up to 0.03 units/min is added. Adrenaline is added or substituted in refractory shock, or dobutamine where there is myocardial dysfunction with persistent hypoperfusion despite adequate volume and pressure. Dopamine is no longer recommended, because the SOAP II trial (2010) found more arrhythmias with dopamine than with noradrenaline, and higher mortality in the cardiogenic shock subgroup.

Intravenous hydrocortisone, 200 mg per day (commonly 50 mg 6-hourly), is suggested for adults with septic shock needing ongoing vasopressor therapy, typically noradrenaline at 0.25 mcg/kg/min or more for at least 4 hours. The ADRENAL trial (2018) showed faster resolution of shock but no 90-day mortality benefit; the APROCCHSS trial (2018), using hydrocortisone with fludrocortisone, showed reduced mortality. Other adjuncts include glucose control (target 8–10 mmol/L, starting insulin at 10 mmol/L), venous thromboembolism prophylaxis, stress ulcer prophylaxis in those at risk, and early enteral nutrition.`,
        },
      ],
    },
    {
      title: 'Cardiogenic, Obstructive and Other Forms of Shock',
      content: `These forms of shock are less common on surgical wards than hypovolaemia and sepsis, but they kill quickly and some are relieved immediately by a simple procedure. The surgeon must recognise them, especially in trauma and in the postoperative patient.`,
      subsections: [
        {
          title: 'Obstructive Shock',
          content: `**Tension pneumothorax** is a clinical diagnosis: respiratory distress, hypoxia, tachycardia, hypotension, absent breath sounds and hyper-resonance on the affected side, distended neck veins (unless the patient is also hypovolaemic) and, late, tracheal deviation away from the affected side. It must be treated before any X-ray. ATLS tenth edition recommends needle decompression in adults at the fourth or fifth intercostal space just anterior to the midaxillary line, because the chest wall is often too thick at the second intercostal space in the midclavicular line; the second space remains the site in children. Finger thoracostomy and chest drain insertion follow.

**Cardiac tamponade** classically presents with Beck's triad: hypotension, distended neck veins and muffled heart sounds, often with pulsus paradoxus (a fall in systolic pressure of more than 10 mmHg on inspiration). In trauma it follows penetrating injury in the "cardiac box". Ultrasound confirms pericardial fluid with right ventricular diastolic collapse. Treatment of traumatic tamponade is surgical (thoracotomy or sternotomy); pericardiocentesis is a temporising measure where surgery is not immediately possible. Medical tamponade, as from tuberculous or malignant effusion, is treated by pericardiocentesis.

**Massive pulmonary embolism** presents with collapse, hypoxia and right heart strain, often after surgery, immobility or pelvic and long bone fractures. Ultrasound shows a dilated right ventricle. Treatment is anticoagulation, with systemic thrombolysis for high-risk (shocked) patients unless contraindicated; recent surgery is a relative contraindication, and catheter-directed therapy or surgical embolectomy are alternatives where available. Excess fluid worsens the failing right ventricle; noradrenaline supports the pressure.

**Abdominal compartment syndrome**, an intra-abdominal pressure above 20 mmHg with new organ dysfunction, reduces venous return and causes oliguria and high airway pressures. It is a complication of massive resuscitation, burns and damage control surgery. Intra-abdominal pressure is measured through the bladder catheter. Medical measures (nasogastric and rectal decompression, sedation, drainage of ascites, avoiding further positive fluid balance) are tried first in milder cases, but established syndrome with organ failure is treated by decompressive laparotomy.`,
        },
        {
          title: 'Cardiogenic Shock',
          content: `Cardiogenic shock is pump failure with hypoperfusion despite adequate filling. Causes include acute myocardial infarction (the commonest), arrhythmias, acute valvular regurgitation, myocarditis, peripartum and other cardiomyopathies, and blunt myocardial injury. The patient is cold, clammy and breathless, with a raised JVP, basal crackles and a third heart sound.

Management: oxygen and ventilatory support as needed (non-invasive ventilation reduces preload and afterload); cautious fluid only if there is no pulmonary oedema and a small bolus is tolerated; treatment of arrhythmias (synchronised cardioversion for unstable tachyarrhythmias); noradrenaline to restore pressure; an inotrope (dobutamine) to raise cardiac output; diuretics once the pressure allows; and urgent treatment of the cause. In myocardial infarction with cardiogenic shock, the SHOCK trial (1999) showed that early revascularisation improved 6-month survival. The IABP-SHOCK II trial (2012) found no mortality benefit from intra-aortic balloon pumping, so it is no longer used routinely. Mechanical circulatory support devices are specialist interventions largely unavailable in Nigeria.`,
        },
        {
          title: 'Anaphylactic Shock',
          content: `Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction. Surgical triggers include antibiotics (especially beta-lactams), neuromuscular blocking agents, chlorhexidine, latex, gelatin colloids, radiological contrast and blood products. Diagnosis is clinical: sudden airway, breathing or circulation problems, usually with skin or mucosal changes (urticaria, flushing, angioedema), although skin features are absent in some cases.

Treatment follows the Resuscitation Council UK guideline (2021):

1. Remove the trigger, call for help and lie the patient flat (raise the legs if hypotensive; sit up if breathing is the main problem).
2. Give **intramuscular adrenaline** into the anterolateral thigh: 500 micrograms (0.5 mL of 1 mg/mL) in adults and children over 12 years, 300 micrograms for 6–12 years, and 150 micrograms under 6 years. Repeat after 5 minutes if there is no improvement.
3. Give high-flow oxygen and a rapid fluid bolus of crystalloid (500 mL in adults, 10 mL/kg in children), repeated as needed.
4. If two doses of IM adrenaline fail (refractory anaphylaxis), start a low-dose intravenous adrenaline infusion with expert help.
5. Antihistamines and corticosteroids are no longer part of the emergency treatment in the UK guideline; non-sedating oral antihistamines may help skin symptoms after stabilisation. Other guidelines still include them, but they never replace adrenaline.

Patients on beta-blockers may respond poorly to adrenaline; glucagon 1–2 mg IV is suggested in that situation. Intravenous bolus adrenaline in a patient with a pulse is dangerous outside experienced hands, because it causes arrhythmias and myocardial ischaemia; the IM route is the default on the ward and in the emergency department. The exception is the anaesthetised, fully monitored patient in theatre, where anaesthetic guidelines advise small titrated IV boluses (50 micrograms in adults) given by the anaesthetist; the 1 mg IV dose is reserved for cardiac arrest. Serum tryptase is taken as soon as possible after resuscitation has started and again at 1–2 hours.`,
        },
        {
          title: 'Neurogenic Shock',
          content: `Neurogenic shock follows spinal cord injury above about T6, which interrupts sympathetic outflow. The result is vasodilatation with hypotension and, with lesions above the cardiac sympathetic outflow (T1–T4), bradycardia from unopposed vagal tone. The skin below the lesion is warm and dry. It must be distinguished from **spinal shock**, the temporary loss of all cord function and reflexes below the lesion, which is a neurological and not a circulatory term.

The cardinal rule is that hypotension in a trauma patient is haemorrhagic until proven otherwise; neurogenic shock is a diagnosis of exclusion, and the two commonly coexist. Treatment is cautious fluid, then a vasopressor (noradrenaline, or phenylephrine where bradycardia is not a problem) with a MAP target of 85–90 mmHg suggested in many guidelines for the first days to protect cord perfusion, atropine for symptomatic bradycardia, and spinal immobilisation. Over-infusion causes pulmonary oedema because the problem is tone, not volume.`,
        },
        {
          title: 'Endocrine Shock and Adrenal Crisis',
          content: `Adrenal crisis causes hypotension resistant to fluids and vasopressors, often with hyponatraemia, hyperkalaemia and hypoglycaemia. In surgical practice it occurs in patients on long-term corticosteroids whose doses are omitted or not increased perioperatively, in bilateral adrenal haemorrhage (as in meningococcal sepsis or anticoagulation) and in unrecognised Addison's disease, which in Africa may be due to tuberculosis. Treatment is **hydrocortisone 100 mg IV immediately**, followed by 200 mg per day by infusion or in divided doses, with fluid and glucose. Myxoedema coma and thyroid storm are rarer endocrine causes of circulatory collapse.`,
        },
      ],
    },
    {
      title: 'Vasopressors and Inotropes',
      content: `Vasopressors raise the blood pressure mainly by vasoconstriction; inotropes increase myocardial contractility. Many drugs do both. They are started when hypotension persists despite adequate fluid, or earlier alongside fluid in profound hypotension. They are not a substitute for volume in hypovolaemia, and vasoconstricting a bleeding, empty patient worsens tissue perfusion.

| Drug | Main receptors | Main effects | Usual adult dose range | Notes |
| --- | --- | --- | --- | --- |
| Noradrenaline | Alpha-1 more than beta-1 | Vasoconstriction, modest inotropy | 0.05–0.5 mcg/kg/min (higher in refractory shock) | First-line in septic and most vasodilatory shock |
| Adrenaline (infusion) | Beta-1, beta-2, alpha-1 | Inotropy, chronotropy, vasoconstriction at higher doses | 0.05–0.5 mcg/kg/min | Second-line in sepsis; raises lactate; first-line IM in anaphylaxis |
| Vasopressin | V1 receptors | Vasoconstriction independent of catecholamines | 0.03 units/min (fixed) | Added to noradrenaline in septic shock; can cause digital and gut ischaemia |
| Dobutamine | Beta-1 more than beta-2 | Inotropy, some vasodilatation | 2.5–20 mcg/kg/min | Low cardiac output with adequate filling; may drop BP |
| Dopamine | Dopamine, beta-1, alpha-1 (dose-dependent) | Inotropy and vasoconstriction | 5–20 mcg/kg/min | More arrhythmias; not recommended first-line; "renal dose" is a myth |
| Phenylephrine | Pure alpha-1 | Vasoconstriction, reflex bradycardia | Bolus 50–100 micrograms or infusion | Anaesthetic hypotension; neurogenic shock without bradycardia |
| Milrinone | Phosphodiesterase-3 inhibitor | Inotropy, vasodilatation | 0.375–0.75 mcg/kg/min | Cardiogenic shock; hypotension; renal excretion |

Doses vary between guidelines and units; always use the local protocol and titrate to effect.`,
      subsections: [
        {
          title: 'Practical Use',
          content: `Vasopressors should ideally be given through a central venous catheter, using an infusion pump, with an arterial line. However, delay in starting noradrenaline is harmful, and the Surviving Sepsis Campaign suggests starting it peripherally rather than waiting for central access, using a large proximal vein, with frequent checks of the site and a plan to move to central access if needed for more than a few hours. Extravasation causes skin necrosis; local infiltration of phentolamine (where available) and limb elevation are the treatment.

A practical noradrenaline preparation used in many units is 4 mg in 50 mL of 5% dextrose (80 micrograms/mL). For a 70 kg adult, 0.1 mcg/kg/min is 7 micrograms per minute, or about 5 mL/h. Where infusion pumps are lacking, drip-rate infusions in a burette can be used with great care and frequent observation, but pump-free titration of vasopressors is hazardous and should be avoided where possible.

Vasopressors are weaned slowly once the cause is controlled, the patient is adequately filled and the lactate is falling. Abrupt cessation causes rebound hypotension, especially with noradrenaline. Bags must be changed without interruption (the "double pumping" technique).`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, the Elderly and Pregnancy',
      content: `Shock in children, older adults and pregnant women differs in recognition, fluid volumes and targets. Examiners frequently ask about these groups, and errors in them are common in practice.`,
      subsections: [
        {
          title: 'Children',
          content: `Children have a higher circulating volume per kilogram (about 80 mL/kg in children, 85–90 mL/kg in neonates) but a small absolute volume, so small losses matter. They compensate with tachycardia and vasoconstriction and maintain blood pressure until they have lost a large proportion of their volume; hypotension is a pre-terminal sign. Tachycardia, prolonged capillary refill, cool peripheries, weak peripheral pulses, altered consciousness and reduced urine output are the important signs. A rough lower limit of acceptable systolic pressure in children aged 1–10 years is 70 mmHg plus twice the age in years.

In paediatric trauma, ATLS recommends an initial bolus of 20 mL/kg of warmed isotonic crystalloid, followed by 10 mL/kg of packed red cells (or 20 mL/kg of whole blood) if there is no response. Intraosseous access is quick and reliable when veins cannot be found. Hypoglycaemia and hypothermia must be checked and prevented.

The **FEAST trial** (Maitland and colleagues, 2011), conducted in Kenya, Tanzania and Uganda among more than 3,000 children with severe febrile illness and impaired perfusion (mostly malaria and sepsis, without hypotension in most), found that fluid boluses of 20–40 mL/kg of saline or albumin **increased** 48-hour mortality compared with maintenance fluid alone. This trial is of direct relevance to Nigeria. Current WHO guidance for African settings without intensive care is cautious: boluses are reserved for children with established shock (cold extremities with prolonged capillary refill and a weak, fast pulse) and given at modest volumes (10–20 mL/kg) with reassessment, and children with severe acute malnutrition receive slower, smaller volumes with early blood if there is severe anaemia. Surgical hypovolaemia from haemorrhage, burns or gastroenteritis with dehydration is a different situation, and volume replacement remains essential there; the lesson of FEAST is to give fluid in measured steps and reassess, not to withhold it.`,
        },
        {
          title: 'The Elderly',
          content: `Older patients have less physiological reserve, stiffer arteries, impaired baroreflexes and often take beta-blockers, antihypertensives, diuretics or anticoagulants. A "normal" pressure may be relative hypotension, and tachycardia may be absent. Their kidneys and brain tolerate hypoperfusion poorly, and their hearts tolerate fluid overload poorly. Resuscitation should be early, monitored closely, and given in smaller boluses with frequent reassessment. Anticoagulants should be identified and reversed early in bleeding (vitamin K and prothrombin complex concentrate or fresh frozen plasma for warfarin; specific agents or supportive measures for the direct oral anticoagulants). A frank conversation about ceilings of care, with the patient and family, is part of good practice in the very frail.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy raises blood volume by about 40–50%, heart rate by 10–15 beats per minute, and cardiac output by 30–50%, while the SVR and blood pressure fall in the second trimester. A pregnant woman may lose 30–35% of her blood volume before showing hypotension, but uterine blood flow is reduced early, so the fetus may be in distress while the mother looks well. **Fetal distress may be the first sign of maternal shock.**

Key principles: from about 20 weeks, the gravid uterus compresses the inferior vena cava in the supine position, so tilt the patient 15–30° to the left or manually displace the uterus to the left; resuscitate the mother first, because the best treatment for the fetus is a well-resuscitated mother; give Rh(D) immunoglobulin to rhesus-negative women after trauma; and remember obstetric causes of shock, including postpartum haemorrhage, placental abruption (often concealed), uterine rupture, ruptured ectopic pregnancy, amniotic fluid embolism and septic abortion. In postpartum haemorrhage, uterotonics (oxytocin, then ergometrine and misoprostol), TXA, bimanual compression, a non-pneumatic anti-shock garment where available, and early surgery are combined with blood replacement. Perimortem caesarean section within 4–5 minutes of maternal cardiac arrest in late pregnancy improves the chance of maternal resuscitation.`,
        },
      ],
    },
    {
      title: 'Complications, Prognosis and Resource-Limited Practice',
      content: `Survival from shock depends on the cause, the speed of correction, the patient's reserve and the number of organs that fail. Haemorrhagic shock controlled early has a good prognosis; septic shock has a hospital mortality that remains high worldwide; and cardiogenic shock after myocardial infarction carries a mortality that remains around 40–50% in many series despite revascularisation.`,
      subsections: [
        {
          title: 'Organ Complications',
          content: `| System | Complication | Prevention and management |
| --- | --- | --- |
| Kidney | Acute kidney injury (prerenal, then acute tubular necrosis) | Restore perfusion early; avoid nephrotoxins; monitor urine output; dialysis when indicated |
| Lung | ARDS, TRALI, TACO, pneumonia | Lung-protective ventilation (tidal volume 6 mL/kg predicted body weight); avoid fluid overload |
| Gut | Ileus, mucosal ischaemia, bacterial translocation, stress ulceration, acalculous cholecystitis | Early enteral feeding; stress ulcer prophylaxis in high-risk patients |
| Liver | Ischaemic hepatitis ("shock liver"), cholestasis | Restore flow; supportive care |
| Blood | DIC, dilutional coagulopathy, thrombocytopenia | Treat the cause; blood products guided by tests |
| Heart | Myocardial ischaemia, arrhythmias, septic cardiomyopathy | Avoid excessive catecholamines; correct electrolytes |
| Brain | Encephalopathy, delirium, hypoxic injury | Maintain perfusion; avoid sedation excess |
| Limbs and compartments | Compartment syndrome after reperfusion; abdominal compartment syndrome | Monitor and decompress early |
| Metabolic | Hyperglycaemia, hypocalcaemia, hyperkalaemia, lactic acidosis | Monitor and correct |

Multiple organ dysfunction syndrome is the commonest cause of late death after shock. Fluid overload is an increasingly recognised iatrogenic complication: a strongly positive fluid balance after the initial resuscitation is associated with higher mortality, and once the patient is stable the aim moves from resuscitation to de-resuscitation, with restriction of fluid and active removal if necessary.`,
        },
        {
          title: 'Prognostic Markers',
          content: `Adverse prognostic features include delay to treatment, persistent hyperlactataemia, a high or rising SOFA score, a high vasopressor requirement, advanced age, comorbidities, and the need for massive transfusion. Lactate that fails to fall over the first 6 hours of resuscitation is particularly ominous. The ability to control the source, whether bleeding or infection, is the single most important modifiable factor.`,
        },
        {
          title: 'Resuscitation With Scarce Resources',
          content: `Most of the evidence on shock comes from high-income hospitals with plentiful blood, monitoring and intensive care. A Nigerian teaching hospital may face shortages of blood and components, infusion pumps, arterial lines, laboratory turnaround, ventilators and intensive care beds, and patients may arrive many hours after injury. Good outcomes are still possible if the fundamentals are done well:

- **Triage and early warning**: use a simple triage tool at the front door and ensure vital signs, including respiratory rate and capillary refill, are recorded and acted upon on the wards
- **Clinical monitoring**: when lactate and arterial lines are unavailable, the trend in heart rate, capillary refill, mental state and hourly urine output is a reliable guide; a urinary catheter and a fluid chart cost little
- **Access**: train every house officer in intraosseous access and venous cut-down
- **Blood**: maintain a pre-screened donor panel ("walking blood bank"), request blood early, and use fresh whole blood for massive haemorrhage when components are not available; encourage voluntary donation to reduce dependence on family replacement donors
- **Tranexamic acid**: keep it in every resuscitation room, labour ward and theatre
- **Warmth**: blankets, warm rooms, and warmed fluids (a basin of warm water is better than nothing) prevent the lethal triad
- **Source control**: an early operation by the available surgeon often matters more than sophisticated monitoring; damage control principles apply in district hospitals before transfer
- **Antibiotics**: give the first dose immediately, from the ward stock if pharmacy is closed, rather than waiting for relatives to buy them
- **Transfer**: stabilise, communicate, and send with an escort, blood and a clear handover`,
        },
        {
          title: 'Systems and Audit',
          content: `Avoidable death from shock is usually a systems failure: delay in recognition, delay in blood, delay in theatre, and delay in senior review. Hospitals should agree a massive haemorrhage protocol with the blood bank, a sepsis pathway that includes immediate antibiotics, and escalation rules for abnormal observations. Regular morbidity and mortality review of deaths from shock, with honest analysis of delays, drives improvement. Short structured courses, such as the Primary Trauma Care course designed for low-resource settings, the ATLS course and emergency triage training, build the shared language that allows a team to resuscitate efficiently.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Shock is inadequate tissue oxygen delivery for metabolic needs; hypotension is a late sign and its absence does not exclude shock.',
    'Oxygen delivery is cardiac output multiplied by arterial oxygen content; blood pressure is cardiac output multiplied by systemic vascular resistance, so pressure can be maintained while flow falls.',
    'The four mechanistic types are hypovolaemic, cardiogenic, obstructive and distributive; mixed shock is common in surgical patients.',
    'In haemorrhage the systolic pressure usually remains normal until about 30% of the blood volume (ATLS class III) has been lost; tachycardia, narrowed pulse pressure, tachypnoea and a shock index above 0.9 are earlier warnings.',
    'Lactate above 2 mmol/L indicates hypoperfusion until proven otherwise, and its clearance is a useful guide to resuscitation.',
    'Haemorrhagic shock is treated by stopping the bleeding; damage control resuscitation adds permissive hypotension, minimal crystalloid, early 1:1:1 blood products, TXA within 3 hours and prevention of the lethal triad.',
    'Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours reduces death from bleeding in trauma when given within 3 hours; it may be harmful after 3 hours.',
    'Septic shock requires immediate antibiotics, rapid crystalloid, noradrenaline to a MAP of 65 mmHg or more, and early source control; hydrocortisone is added for persistent vasopressor need.',
    'Tension pneumothorax and cardiac tamponade are clinical diagnoses treated immediately by decompression; they must not wait for imaging.',
    'Intramuscular adrenaline (0.5 mg in adults) is the essential treatment of anaphylaxis; antihistamines and steroids never replace it.',
    'Neurogenic shock produces hypotension with bradycardia and warm skin, but hypotension in trauma is haemorrhage until proven otherwise.',
    'In African children with febrile illness and impaired perfusion, the FEAST trial showed that large fluid boluses increased mortality; give fluid in measured steps with reassessment.',
    'Balanced crystalloids are preferred for large-volume resuscitation; hydroxyethyl starch should not be used and dextrose 5% is never a resuscitation fluid.',
  ],

  examTips: [
    'When asked to define shock, give the physiological definition (inadequate tissue perfusion and oxygen delivery causing cellular dysoxia) and state explicitly that hypotension is not required.',
    'Be ready to draw the ATLS classes of haemorrhage table from memory, and to explain why the systolic pressure is maintained until class III.',
    'Examiners like the haemodynamic profiles: derive them from DO2 = CO × CaO2 and MAP = CO × SVR rather than reciting a list.',
    'In a trauma vignette with hypotension, think "haemorrhage first" and list the five places blood is lost before considering neurogenic shock.',
    'Quote the landmark trials accurately and briefly: CRASH-2 (TXA within 3 hours), PROPPR (1:1:1 more haemostasis, fewer exsanguination deaths, no overall mortality difference), FEAST (boluses harmful in African children), SOAP II (dopamine more arrhythmias), ProCESS/ARISE/ProMISe (protocolised EGDT no better than usual care).',
    'Know the Sepsis-3 definitions word for word, including the two criteria for septic shock (vasopressor for MAP 65 mmHg and lactate above 2 mmol/L despite adequate fluid).',
    'In Part II clinical and viva examinations, structure your answer as immediate resuscitation (ABCDE), identification of the type and cause, definitive treatment, monitoring and end points, then complications.',
  ],

  clinicalPearls: [
    'A patient who is talking, tachycardic and cold with a "normal" blood pressure is in compensated shock; the first fall in pressure means the reserves are gone.',
    'The respiratory rate is the vital sign most often missed and most often abnormal early in shock and sepsis; count it for a full minute.',
    'In a woman of reproductive age with unexplained shock and abdominal pain, ruptured ectopic pregnancy is the diagnosis until a pregnancy test is negative; relative bradycardia does not exclude it.',
    'Cold peripheries with distended neck veins mean the heart or its outflow is the problem; more fluid will make things worse.',
    'A first haemoglobin that is normal does not rule out major haemorrhage, because haemodilution takes hours.',
    'If the patient does not respond to the treatment you have chosen, look for a second mechanism: tension pneumothorax in the bleeding patient, bleeding in the spinal patient, adrenal insufficiency in the steroid-dependent patient.',
    'Calcium is a clotting factor: check ionised calcium and replace it during massive transfusion.',
    'Short, wide cannulas beat long central lines for flow; two 14–16 gauge antecubital cannulas are the best resuscitation access.',
    'In septic shock from peritonitis, the best "drug" is often the laparotomy; resuscitate on the way to theatre, not instead of going.',
  ],

  commonMistakes: [
    'Waiting for hypotension before diagnosing shock or calling for help.',
    'Giving several litres of crystalloid to a bleeding trauma patient before blood, diluting clotting factors and worsening hypothermia and coagulopathy.',
    'Sending an unstable trauma patient (a non-responder or transient responder) for a CT scan instead of to theatre.',
    'Delaying antibiotics in septic shock for cultures, investigations or because the relatives have not yet bought them.',
    'Using dextrose 5% or hydroxyethyl starch for resuscitation.',
    'Ordering a chest X-ray to confirm a suspected tension pneumothorax in a shocked patient instead of decompressing.',
    'Giving intravenous antihistamine and hydrocortisone for anaphylaxis while delaying intramuscular adrenaline.',
    'Starting vasopressors in an under-filled hypovolaemic patient to "treat the number".',
    'Attributing hypotension in a trauma patient to a head injury or spinal injury without excluding haemorrhage.',
    'Giving TXA more than 3 hours after injury, or forgetting it entirely.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on shock and blood transfusion, and on trauma.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Cecconi M, De Backer D, Antonelli M, et al. Consensus on circulatory shock and hemodynamic monitoring. Task force of the European Society of Intensive Care Medicine. Intensive Care Med. 2014;40(12):1795–1815.`,
    `Vincent JL, De Backer D. Circulatory shock. N Engl J Med. 2013;369(18):1726–1734.`,
    `Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27(1):80.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105–2116.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med. 2011;364(26):2483–2495.`,
    `De Backer D, Biston P, Devriendt J, et al. Comparison of dopamine and norepinephrine in the treatment of shock (SOAP II). N Engl J Med. 2010;362(9):779–789.`,
    `Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990–2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200–211.`,
    `Resuscitation Council UK. Emergency treatment of anaphylaxis: guidelines for healthcare providers. London: Resuscitation Council UK; 2021.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old man is brought in 40 minutes after a motorcycle crash with a closed deformed thigh. He is anxious and talking. Pulse 118/min, BP 112/90 mmHg, respiratory rate 24/min, capillary refill 4 seconds. Which statement best describes his circulatory state?`,
      options: [
        `He is not in shock because his systolic pressure is above 90 mmHg`,
        `He has class I haemorrhage and needs only observation`,
        `He is in compensated haemorrhagic shock and needs immediate resuscitation`,
        `His tachycardia is adequately explained by pain and anxiety`,
        `He has neurogenic shock from an occult spinal injury`,
      ],
      correctAnswer: 2,
      explanation: `Tachycardia, a narrowed pulse pressure (22 mmHg), tachypnoea, delayed capillary refill and a shock index of about 1.05 indicate compensated shock, probably class II–III haemorrhage, with a femoral fracture that can conceal 1–1.5 litres. A normal systolic pressure does not exclude shock; it falls only when compensation fails. Pain may contribute to tachycardia, but attributing all the signs to pain is a classic fatal error. Neurogenic shock causes bradycardia with warm skin, not this picture.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man with a stab wound to the left chest is breathless and hypotensive (BP 78/50 mmHg, pulse 130/min). The trachea is central, breath sounds are present bilaterally, the neck veins are distended and heart sounds are faint. eFAST shows pericardial fluid. What is the most appropriate definitive management?`,
      options: [
        `Emergency thoracotomy or sternotomy to repair the cardiac injury`,
        `Needle decompression in the left fifth intercostal space`,
        `A 2-litre crystalloid bolus and repeat assessment`,
        `Intravenous furosemide and dobutamine infusion`,
        `CT angiography of the chest before any intervention`,
      ],
      correctAnswer: 0,
      explanation: `Beck's triad (hypotension, distended neck veins, muffled heart sounds) with pericardial fluid on ultrasound after penetrating chest trauma indicates cardiac tamponade. Definitive treatment is surgical: thoracotomy or sternotomy to decompress the pericardium and repair the heart. Pericardiocentesis is only a temporising step. Needle decompression treats tension pneumothorax, which is unlikely with bilateral breath sounds. Large fluid volumes only temporise, diuretics and dobutamine are dangerous, and CT in an unstable patient is inappropriate.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old man is admitted with a 4-day history of abdominal pain and fever. He has generalised peritonitis. BP 84/46 mmHg after 2 litres of Ringer's lactate, pulse 124/min, lactate 5.2 mmol/L. Which statement best fits the Sepsis-3 definition of his condition?`,
      options: [
        `He has severe sepsis, because the lactate exceeds 4 mmol/L`,
        `He has SIRS with hypotension, defined by fever and tachycardia`,
        `He has sepsis only, because his blood cultures are not yet positive`,
        `He has sepsis, but shock cannot be diagnosed without a central venous pressure`,
        `He has septic shock if a vasopressor is needed for a MAP of 65 mmHg with lactate above 2 mmol/L`,
      ],
      correctAnswer: 4,
      explanation: `Sepsis-3 defines septic shock clinically as sepsis needing a vasopressor to maintain a MAP of 65 mmHg or more with a lactate above 2 mmol/L despite adequate fluid. He meets this if hypotension persists and noradrenaline is started. The term severe sepsis was abandoned in 2016, and SIRS criteria no longer define sepsis. Positive cultures are not required, since many septic patients have negative cultures. CVP measurement is not part of the definition.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old man arrives after a fall from a building with an unstable pelvic fracture. BP 76/40 mmHg, pulse 140/min. After 1 litre of warm crystalloid there is no change. A pelvic binder has been applied. Which is the most appropriate next step?`,
      options: [
        `A second litre of crystalloid, then reassess before giving blood`,
        `Activate the massive transfusion protocol and arrange immediate haemorrhage control`,
        `Urgent CT of the abdomen and pelvis to define the bleeding source`,
        `Start a noradrenaline infusion to achieve a MAP of 65 mmHg`,
        `Give 4% albumin 500 mL and repeat the haemoglobin`,
      ],
      correctAnswer: 1,
      explanation: `He is a non-responder with probable class IV haemorrhage. He needs blood products in a balanced ratio through a massive transfusion protocol, TXA, and immediate haemorrhage control (preperitoneal packing, angioembolisation or external fixation, and laparotomy if FAST is positive). More crystalloid dilutes clotting factors and worsens the lethal triad. Sending an unstable patient to CT risks death in the scanner. Vasopressors in empty, bleeding patients worsen perfusion. Albumin offers no advantage and does not carry oxygen.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old man is brought in 50 minutes after a gunshot wound to the abdomen, hypotensive and tachycardic. The team plans laparotomy. Regarding tranexamic acid, which is the most appropriate regimen?`,
      options: [
        `It is not indicated because he will have surgical haemorrhage control`,
        `2 g IV bolus only, given after the operation if bleeding persists`,
        `1 g IV over 10 minutes, then 1 g over 8 hours, started only if fibrinogen is low`,
        `1 g IV over 10 minutes now, followed by 1 g infused over 8 hours`,
        `Withhold until the clotting screen confirms hyperfibrinolysis`,
      ],
      correctAnswer: 3,
      explanation: `CRASH-2 showed that TXA reduces death from bleeding in trauma, with greatest benefit within 1 hour and benefit up to 3 hours. The regimen is 1 g IV over 10 minutes then 1 g over 8 hours, started now. Planned surgery is not a reason to withhold it. Waiting for laboratory evidence of fibrinolysis or a low fibrinogen delays treatment into the period when benefit is lost and harm may occur after 3 hours. A postoperative bolus is unproven.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old woman develops septic shock from an anastomotic leak 5 days after anterior resection. After 30 mL/kg of balanced crystalloid her MAP is 58 mmHg. Which vasopressor should be started first?`,
      options: [
        `Dopamine`,
        `Noradrenaline`,
        `Dobutamine`,
        `Phenylephrine`,
        `Vasopressin as sole agent`,
      ],
      correctAnswer: 1,
      explanation: `Noradrenaline is the first-line vasopressor in septic shock in the Surviving Sepsis Campaign guidelines; it causes potent alpha-1 vasoconstriction with modest beta-1 support. Dopamine caused more arrhythmias in SOAP II and is not recommended first-line. Dobutamine is an inotrope that may lower the blood pressure and is reserved for myocardial dysfunction. Phenylephrine is a pure alpha agonist that can reduce cardiac output. Vasopressin is added to noradrenaline, not used alone first. Source control must proceed in parallel.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old man with peritonitis from a perforated duodenal ulcer is in septic shock. He has received appropriate antibiotics and 3 litres of Ringer's lactate, and noradrenaline is running at 0.12 mcg/kg/min. His MAP is now 68 mmHg. Which is the most important next step in management?`,
      options: [
        `Continue resuscitation in the ICU for 48 hours before considering surgery`,
        `Add vasopressin and dobutamine and repeat the lactate in 6 hours`,
        `Give a further 3 litres of crystalloid to wean noradrenaline`,
        `Urgent laparotomy for source control alongside continued resuscitation`,
        `Change antibiotics to a carbapenem and await culture results`,
      ],
      correctAnswer: 3,
      explanation: `Source control is recommended as soon as medically and logistically practical; a perforated viscus will keep contaminating the peritoneum until it is closed and the abdomen washed out. Resuscitation and surgery proceed together. Waiting 48 hours to optimise allows the sepsis to progress. Adding vasopressin and an inotrope at this modest noradrenaline dose, without addressing the source, treats numbers not the disease. Further large fluid volumes risk overload without proven benefit. Escalating antibiotics cannot substitute for closing the perforation.`,
    },
    {
      id: 'q8',
      question: `A 25-year-old woman collapses in the gynaecology clinic. She has lower abdominal pain, her last period was 7 weeks ago, pulse 64/min, BP 80/50 mmHg, and she is pale. The urine pregnancy test is positive. What best explains her relatively slow pulse?`,
      options: [
        `Vagal stimulation from blood in the peritoneal cavity`,
        `Neurogenic shock from a spinal lesion`,
        `Physiological bradycardia of early pregnancy`,
        `Complete heart block caused by hyperkalaemia`,
        `Class I haemorrhage with minimal blood loss`,
      ],
      correctAnswer: 0,
      explanation: `Relative bradycardia is recognised in intraperitoneal haemorrhage, particularly ruptured ectopic pregnancy, and is attributed to vagal stimulation by peritoneal blood. It must not reassure: she is hypotensive and pale and needs immediate resuscitation and laparotomy. Pregnancy raises the heart rate rather than slowing it. There is no evidence of spinal injury. Hyperkalaemia is unlikely without renal failure or crush injury. Hypotension with pallor indicates at least class III loss, not class I.`,
    },
    {
      id: 'q9',
      question: `Ten minutes after starting intravenous ceftriaxone on the surgical ward, a 35-year-old woman develops widespread urticaria, wheeze and a blood pressure of 70/40 mmHg. Which is the most appropriate first drug treatment?`,
      options: [
        `Chlorphenamine 10 mg IV`,
        `Hydrocortisone 200 mg IV`,
        `Adrenaline 1 mg IV bolus`,
        `Salbutamol 5 mg nebulised`,
        `Adrenaline 0.5 mg intramuscularly`,
      ],
      correctAnswer: 4,
      explanation: `This is anaphylaxis with circulatory and respiratory compromise. Intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the anterolateral thigh is the first and most important treatment, repeated after 5 minutes if needed, with oxygen and a fluid bolus. A 1 mg IV bolus is the cardiac arrest dose and can cause fatal arrhythmias in a patient with a pulse. Antihistamines and steroids are adjuncts that do not reverse shock. Salbutamol treats bronchospasm only.`,
    },
    {
      id: 'q10',
      question: `A 22-year-old man falls from a palm tree. He cannot move his legs. BP 82/48 mmHg, pulse 52/min, warm dry peripheries. FAST is negative and pelvic and chest X-rays are normal. After a cautious fluid bolus he remains hypotensive. What is the most appropriate management?`,
      options: [
        `Large-volume crystalloid until the blood pressure normalises`,
        `Permissive hypotension with a target systolic pressure of 80 mmHg`,
        `A vasopressor such as noradrenaline, with atropine for symptomatic bradycardia`,
        `Immediate laparotomy for presumed occult haemorrhage`,
        `High-dose methylprednisolone as the main treatment for the hypotension`,
      ],
      correctAnswer: 2,
      explanation: `Hypotension with bradycardia and warm skin after cord injury, with haemorrhage reasonably excluded, is neurogenic shock from loss of sympathetic tone. Treatment is cautious fluid then a vasopressor, atropine for symptomatic bradycardia, and a higher MAP target (often 85–90 mmHg) to protect cord perfusion. Large fluid volumes cause pulmonary oedema because the problem is tone, not volume. Permissive hypotension is contraindicated in cord injury. Laparotomy without evidence is unjustified. Steroids do not treat shock.`,
    },
    {
      id: 'q11',
      question: `A 3-year-old child in a Nigerian district hospital has fever and malaria parasitaemia, with cool hands and a capillary refill of 3 seconds but a normal blood pressure, alert, and not dehydrated or bleeding. In light of the FEAST trial, which is the most appropriate fluid approach?`,
      options: [
        `20 mL/kg saline bolus repeated up to 60 mL/kg in the first hour`,
        `40 mL/kg of 5% albumin over 1 hour`,
        `No intravenous fluid of any kind`,
        `Dextrose 5% 20 mL/kg as a resuscitation bolus`,
        `Maintenance fluids with close monitoring, reserving boluses for signs of established shock`,
      ],
      correctAnswer: 4,
      explanation: `FEAST found that 20–40 mL/kg boluses of saline or albumin increased 48-hour mortality in African children with febrile illness and impaired perfusion who were mostly not hypotensive. Maintenance fluid with careful monitoring is appropriate, with measured boluses reserved for established shock and reassessment after each. Liberal bolus therapy is exactly what FEAST found harmful. Withholding all fluid ignores maintenance needs and hypoglycaemia risk. Dextrose 5% is never a resuscitation fluid.`,
    },
    {
      id: 'q12',
      question: `A 60-year-old man is resuscitated for a bleeding duodenal ulcer and has received 12 units of red cells, 8 units of plasma and 2 adult doses of platelets in 3 hours. He develops perioral tingling, hypotension and oozing from cannula sites. Which electrolyte disturbance is most likely?`,
      options: [
        `Hypokalaemia from dilution`,
        `Hypernatraemia from citrate load`,
        `Low ionised calcium from citrate binding`,
        `Hypomagnesaemia from blood loss`,
        `Hyperphosphataemia from red cell lysis`,
      ],
      correctAnswer: 2,
      explanation: `Citrate in transfused products binds ionised calcium. Hypocalcaemia causes perioral paraesthesia, myocardial depression with hypotension, and impaired coagulation, because calcium is a clotting cofactor. Ionised calcium should be checked and replaced, for example with 10 mL of 10% calcium chloride IV. Hyperkalaemia is the typical acute potassium problem with stored blood. Citrate does not cause meaningful hypernatraemia. Hypomagnesaemia and hyperphosphataemia do not explain this cluster of symptoms.`,
    },
    {
      id: 'q13',
      question: `A 68-year-old man develops chest pain on the second day after an elective hernia repair. He is cold, clammy and breathless with crackles to the mid-zones. BP 82/56 mmHg, JVP raised, ECG shows anterior ST elevation. What is the best initial haemodynamic management while revascularisation is arranged?`,
      options: [
        `Rapid 2-litre crystalloid infusion`,
        `Noradrenaline to restore pressure, with dobutamine for low cardiac output`,
        `Intravenous glyceryl trinitrate infusion at high dose`,
        `Intra-aortic balloon pump as routine first-line support`,
        `Immediate blood transfusion to a haemoglobin of 12 g/dL`,
      ],
      correctAnswer: 1,
      explanation: `This is cardiogenic shock from anterior myocardial infarction with pulmonary oedema. A vasopressor (noradrenaline) restores perfusion pressure and an inotrope (dobutamine) supports output while early revascularisation, which improved survival in the SHOCK trial, is arranged. Large fluid volumes worsen pulmonary oedema. Nitrates in a hypotensive patient are dangerous. IABP-SHOCK II showed no mortality benefit from routine balloon pumping. There is no evidence of bleeding to justify transfusion to a high target.`,
    },
    {
      id: 'q14',
      question: `A 32-year-old man is brought in after a road traffic crash. He is distressed, SpO2 84% on oxygen, BP 70/40 mmHg, trachea deviated to the left, right side hyper-resonant with absent breath sounds, neck veins distended. What is the most appropriate immediate action?`,
      options: [
        `Urgent portable chest X-ray to confirm the diagnosis`,
        `Endotracheal intubation and positive-pressure ventilation first`,
        `Rapid 1-litre crystalloid bolus before any chest procedure`,
        `Decompression of the right chest by needle or finger thoracostomy`,
        `Pericardiocentesis under ultrasound guidance`,
      ],
      correctAnswer: 3,
      explanation: `These are the classical signs of right tension pneumothorax, a form of obstructive shock and a clinical diagnosis. Immediate decompression (needle in the fourth or fifth intercostal space anterior to the midaxillary line in adults, or finger thoracostomy) followed by a chest drain is required. Waiting for an X-ray wastes minutes. Positive-pressure ventilation before decompression enlarges the tension and may cause arrest. Fluid does not relieve the obstruction. Pericardiocentesis treats tamponade, not this.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old woman on prednisolone 10 mg daily for 2 years for rheumatoid arthritis undergoes an emergency laparotomy. Her steroid was not given for 2 days. She has persistent hypotension despite fluids and noradrenaline, sodium 128 mmol/L, potassium 5.6 mmol/L and glucose 3.2 mmol/L. What is the most appropriate treatment?`,
      options: [
        `Hydrocortisone 100 mg IV immediately, then 200 mg per day, with fluid and glucose`,
        `Increase noradrenaline and add vasopressin`,
        `Fludrocortisone 100 micrograms orally alone`,
        `Restart oral prednisolone 10 mg the next morning`,
        `Calcium gluconate and insulin–dextrose for the hyperkalaemia, then reassess`,
      ],
      correctAnswer: 0,
      explanation: `Long-term steroid use with omitted doses, refractory hypotension, hyponatraemia, hyperkalaemia and hypoglycaemia indicate adrenal crisis. Immediate hydrocortisone 100 mg IV, then 200 mg per day, with fluids and glucose, is life-saving. Escalating vasopressors alone fails because the shock is steroid-responsive. Oral fludrocortisone is too slow and has no glucocorticoid effect at that dose. Waiting until morning is dangerous. Treating potassium alone ignores the cause; hydrocortisone corrects it.`,
    },
    {
      id: 'q16',
      question: `During resuscitation of a ventilated patient with septic shock, you are unsure whether further fluid will help. Which measure best predicts that a fluid bolus will increase cardiac output?`,
      options: [
        `A central venous pressure of 6 mmHg`,
        `A urine output of 0.3 mL/kg/h`,
        `A serum lactate of 4 mmol/L`,
        `A rise in stroke volume of more than 10% after a passive leg raise`,
        `A heart rate of 120 beats per minute`,
      ],
      correctAnswer: 3,
      explanation: `A passive leg raise transfuses about 300 mL of venous blood reversibly; a rise in stroke volume or cardiac output of more than about 10% predicts fluid responsiveness and is recommended over static measures. A single CVP value predicts fluid responsiveness poorly. Oliguria, raised lactate and tachycardia indicate hypoperfusion but not whether the heart is on the steep part of the Starling curve, so they cannot predict a response to fluid on their own.`,
    },
    {
      id: 'q17',
      question: `A 38-year-old trauma patient needing massive transfusion is being resuscitated using component therapy. Based on the PROPPR trial, which statement is most accurate?`,
      options: [
        `A 1:1:1 ratio of plasma, platelets and red cells achieved more haemostasis and fewer early exsanguination deaths than 1:1:2`,
        `A 1:1:1 ratio significantly reduced 30-day all-cause mortality compared with 1:1:2`,
        `Red cells alone are as effective as balanced component therapy`,
        `Platelets should be given only after the platelet count falls below 20 × 10⁹/L`,
        `Crystalloid should be given in a 3:1 ratio with red cells to restore volume`,
      ],
      correctAnswer: 0,
      explanation: `PROPPR compared 1:1:1 with 1:1:2 ratios of plasma, platelets and red cells. There was no significant difference in 24-hour or 30-day all-cause mortality, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination within 24 hours. Red cells alone produce dilutional coagulopathy. Waiting for a platelet count below 20 is far too late in bleeding. The old 3:1 crystalloid rule is abandoned in damage control resuscitation.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old woman at 32 weeks' gestation is brought in after a car crash. She is lying supine, pulse 110/min, BP 92/60 mmHg; the fetal heart rate shows late decelerations. What is the most appropriate first manoeuvre to improve her circulation?`,
      options: [
        `Immediate caesarean section`,
        `Placing her in the Trendelenburg position`,
        `Left lateral tilt or manual displacement of the uterus to the left`,
        `A noradrenaline infusion to raise her blood pressure`,
        `Restricting fluids to avoid pulmonary oedema of pregnancy`,
      ],
      correctAnswer: 2,
      explanation: `In the supine position after about 20 weeks the uterus compresses the inferior vena cava, reducing venous return and cardiac output. Left lateral tilt of 15–30° or manual leftward uterine displacement is the first step, alongside full resuscitation and a search for haemorrhage such as abruption. The fetus is best treated by resuscitating the mother. Immediate caesarean section is not the first step in a living mother. Trendelenburg does not relieve caval compression. Vasopressors and fluid restriction are inappropriate first measures.`,
    },
    {
      id: 'q19',
      question: `A 26-year-old man with a stab wound to the liver has received 2 litres of crystalloid and 6 units of red cells. At laparotomy he is 34.2°C, pH 7.12, with diffuse oozing from all raw surfaces. What is the best operative strategy?`,
      options: [
        `Formal right hepatectomy to remove the injured segment`,
        `Definitive repair of all injuries with primary fascial closure`,
        `Close the abdomen and transfer immediately without packing`,
        `Wait in theatre for 6 hours while correcting coagulopathy before operating further`,
        `Damage control surgery with perihepatic packing and temporary abdominal closure`,
      ],
      correctAnswer: 4,
      explanation: `Hypothermia, acidosis and coagulopathy, the lethal triad, are classic triggers for damage control surgery. The aim is rapid haemorrhage control by perihepatic packing, control of contamination and temporary abdominal closure, then physiological restoration in intensive care and a planned re-look. A formal hepatectomy or definitive repair prolongs the operation and deepens the triad. Closing without packing leaves bleeding uncontrolled. Waiting with an open bleeding abdomen without packing is not a strategy.`,
    },
    {
      id: 'q20',
      question: `A 47-year-old man is being resuscitated for upper gastrointestinal bleeding. He received 3 litres of 0.9% sodium chloride before blood was available. His arterial gas shows pH 7.28, chloride 116 mmol/L, bicarbonate 17 mmol/L and a normal anion gap. What best explains the acidosis?`,
      options: [
        `Lactic acidosis from persistent hypoperfusion`,
        `Hyperchloraemic metabolic acidosis from the saline load`,
        `Diabetic ketoacidosis triggered by stress`,
        `Respiratory acidosis from aspiration`,
        `Renal tubular acidosis from pre-existing disease`,
      ],
      correctAnswer: 1,
      explanation: `Large volumes of 0.9% saline, which contains 154 mmol/L of chloride, cause a hyperchloraemic, normal anion gap metabolic acidosis. This is one reason balanced crystalloids such as Ringer's lactate are preferred for large-volume resuscitation. Lactic acidosis and ketoacidosis raise the anion gap. Respiratory acidosis would show a raised carbon dioxide tension, not a low bicarbonate with high chloride. Renal tubular acidosis is possible but far less likely than the obvious iatrogenic cause.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old man arrives in shock from a bleeding thigh wound. The house officer has failed to cannulate a peripheral vein after two attempts lasting 2 minutes. What is the most appropriate next route for fluid and blood?`,
      options: [
        `Intraosseous needle in the proximal tibia or humerus`,
        `A long 20-gauge central venous catheter in the internal jugular vein`,
        `Nasogastric fluid replacement`,
        `Subcutaneous infusion (hypodermoclysis)`,
        `A 22-gauge cannula in a dorsal hand vein`,
      ],
      correctAnswer: 0,
      explanation: `When peripheral access fails quickly, intraosseous access is fast, reliable and allows fluid, blood and drugs to be given; a femoral line or saphenous cut-down are alternatives. Poiseuille's law means a long, narrow central catheter delivers fluid slowly, so it is a poor resuscitation line. Enteral and subcutaneous routes are useless in shock. A small-bore hand cannula cannot deliver rapid volume. The external haemorrhage must also be controlled with pressure or a tourniquet.`,
    },
    {
      id: 'q22',
      question: `A 65-year-old hypertensive man on bisoprolol is admitted with melaena. Pulse 78/min, BP 108/70 mmHg (usual 160/95 mmHg), he is drowsy, cool and has passed little urine. Haemoglobin is 11.8 g/dL. What is the best interpretation?`,
      options: [
        `He is haemodynamically stable because his pulse and pressure are normal`,
        `The haemoglobin of 11.8 g/dL excludes significant blood loss`,
        `His drowsiness is most likely due to hepatic encephalopathy`,
        `He should be observed overnight and endoscoped on the next list`,
        `He is in shock masked by beta-blockade and relative hypotension`,
      ],
      correctAnswer: 4,
      explanation: `Beta-blockers blunt the tachycardic response, and a pressure of 108/70 mmHg is a large fall from his usual 160/95 mmHg. Drowsiness, cool peripheries and oliguria indicate hypoperfusion. The first haemoglobin may be near normal because haemodilution takes hours. He needs resuscitation, blood and urgent endoscopy. Calling him stable is the trap. Encephalopathy is possible in liver disease, but hypoperfusion explains the picture and must be treated first. Delaying endoscopy is unsafe.`,
    },
    {
      id: 'q23',
      question: `A patient with septic shock from necrotising fasciitis has been debrided. He remains on noradrenaline 0.4 mcg/kg/min for 6 hours with an adequate fluid status and MAP of 66 mmHg. According to the Surviving Sepsis Campaign 2021, which addition is most appropriate?`,
      options: [
        `Dopamine at 3 mcg/kg/min for renal protection`,
        `Methylene blue as standard second-line therapy`,
        `Sodium bicarbonate for a pH of 7.25`,
        `Vasopressin 0.03 units/min and intravenous hydrocortisone 200 mg per day`,
        `Further 30 mL/kg crystalloid bolus`,
      ],
      correctAnswer: 3,
      explanation: `The guideline suggests adding vasopressin (up to 0.03 units/min) rather than escalating noradrenaline when the dose is 0.25–0.5 mcg/kg/min, and suggests IV hydrocortisone 200 mg per day for ongoing vasopressor need. Low-dose "renal" dopamine has no proven benefit. Methylene blue is not a standard recommendation. Bicarbonate is suggested only for severe metabolic acidaemia (pH 7.2 or less) with acute kidney injury. Further large boluses in an adequately filled patient cause overload without benefit.`,
    },
    {
      id: 'q24',
      question: `A 29-year-old woman is brought in 4 hours after a road crash with a closed femoral fracture and stable observations after initial fluid. The house officer asks whether to give tranexamic acid now. What is the best advice?`,
      options: [
        `Give 1 g IV now, because benefit persists up to 8 hours`,
        `Give 2 g IV now, a higher dose to compensate for the delay`,
        `Do not start it routinely now, because benefit is confined to the first 3 hours and late use may be harmful`,
        `Give it only once fibrinogen has been measured`,
        `Give oral tranexamic acid for 5 days instead`,
      ],
      correctAnswer: 2,
      explanation: `Analysis of CRASH-2 showed that TXA reduced death from bleeding when started within 3 hours of injury, with the greatest effect within 1 hour, and that treatment started after 3 hours was associated with increased death from bleeding. At 4 hours, routine initiation is not recommended. There is no evidence that higher doses compensate for delay, benefit does not extend to 8 hours, waiting for fibrinogen is not the criterion, and oral TXA has no role in acute trauma haemorrhage.`,
    },
    {
      id: 'q25',
      question: `A 42-year-old man with faecal peritonitis has received 4 litres of crystalloid and is on noradrenaline. He now has new bilateral crackles, worsening oxygenation, a positive fluid balance of 6 litres and falling lactate. MAP is 70 mmHg. What is the most appropriate fluid strategy?`,
      options: [
        `Continue 500 mL crystalloid boluses hourly until the urine output exceeds 1 mL/kg/h`,
        `Restrict further fluid and consider careful removal once stable, while continuing source control and vasopressor support`,
        `Switch to hydroxyethyl starch to reduce the volume needed`,
        `Stop noradrenaline and replace it with fluid boluses`,
        `Give 2 litres of dextrose 5% to correct the hypernatraemia risk`,
      ],
      correctAnswer: 1,
      explanation: `His perfusion is improving (falling lactate, adequate MAP), and he now shows fluid overload with pulmonary oedema. A large positive balance after initial resuscitation is associated with higher mortality, so the strategy moves to de-resuscitation: restrict fluid and remove it cautiously when stable. Further routine boluses would worsen oxygenation. Hydroxyethyl starch increases kidney injury and death in sepsis. Replacing a vasopressor with fluid repeats the problem, and dextrose 5% is not a resuscitation fluid.`,
    },
  ],
};

export default article;
