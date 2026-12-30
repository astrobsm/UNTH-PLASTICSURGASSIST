import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Critical Care: ICU Essentials',

  overview: `Surgical critical care is the part of surgery that begins when a patient's physiology can no longer look after itself. The operation, the injury or the infection has pushed one or more organ systems beyond their reserve, and survival now depends on support that buys time while the cause is reversed. The surgeon who understands that support is a better surgeon: the decision to operate, the timing of a relaparotomy, the choice between damage control and definitive repair, and the safe return of a patient to the ward all depend on reading the physiology correctly.

This lecture covers the core of intensive care as it applies to surgical patients: who should be admitted and how severity is scored; oxygen delivery and the physiology of shock; haemodynamic monitoring and the judgement of fluid responsiveness; fluids, vasopressors and inotropes; sepsis and septic shock; acute respiratory failure, mechanical ventilation and the acute respiratory distress syndrome (ARDS); acute kidney injury and renal replacement therapy; intra-abdominal hypertension; sedation, analgesia and delirium; nutrition and glucose control; the daily prophylaxis bundle; and special groups, prognosis and end-of-life care.

Throughout, the emphasis is on principles that hold whether you work in a fully equipped unit or in a Nigerian teaching hospital where there are few ICU beds, ventilators are shared, blood gas cartridges run out and renal replacement therapy may mean a single intermittent haemodialysis machine across the hospital. Much of what saves lives in critical care costs little: early recognition, oxygen, prompt antibiotics, adequate but not excessive fluid, source control, lung-protective ventilation, head-up positioning, early feeding, thromboprophylaxis and a daily structured review. Expensive technology helps, but it does not replace a clinician who examines the patient, thinks about physiology and acts in time.

For the final MBBS examination you should be able to recognise the deteriorating surgical patient, define shock, sepsis, ARDS and acute kidney injury, and describe initial resuscitation. For the WACS and NPMCN Part I and Part II examinations you will be expected to explain the physiology (oxygen delivery, the Frank–Starling relationship, ventilator mechanics), justify management from the landmark trials, and adapt it to resource-limited practice.`,

  learningObjectives: [
    `Define critical illness, the levels of care, and the criteria for ICU admission and discharge of surgical patients, and use common severity scores (SOFA, qSOFA, APACHE II, NEWS2) appropriately.`,
    `Explain oxygen delivery and consumption, classify shock by mechanism, and interpret lactate, central venous oxygen saturation and arterial blood gases.`,
    `Assess fluid responsiveness, choose resuscitation fluids, and select and dose vasopressors and inotropes for different shock states.`,
    `Apply the Sepsis-3 definitions and the Surviving Sepsis Campaign recommendations, including the hour-1 bundle and the central role of surgical source control.`,
    `Describe indications for intubation, initial ventilator settings, lung-protective ventilation, the Berlin definition of ARDS and its management, and the process of weaning and extubation.`,
    `Stage acute kidney injury by KDIGO criteria, manage its surgical causes, list the indications for renal replacement therapy, and recognise abdominal compartment syndrome.`,
    `Prescribe sedation and analgesia to a target, screen for and manage delirium, and plan nutrition, glucose control and daily prophylaxis for the ventilated surgical patient.`,
    `Adapt critical care to resource-limited settings, discuss prognosis honestly with families, and plan withdrawal or limitation of treatment where appropriate.`,
  ],

  sections: [
    {
      title: 'Definitions, Scope and Levels of Care',
      content: `**Critical illness** is any condition in which there is actual or imminent failure of one or more vital organ systems, so that life depends on close monitoring and active organ support. **Critical care** is the multidisciplinary practice of providing that monitoring and support; the **intensive care unit (ICU)** is the place where it is concentrated. Surgical critical care covers patients after major elective surgery, emergency laparotomy, major trauma, burns, severe acute pancreatitis, necrotising soft tissue infection, and surgical sepsis from any source.

The UK Intensive Care Society classification of levels of care is widely used, and it is useful because it describes what the patient needs rather than the name of the ward they are in.

| Level | Description | Typical surgical examples |
|---|---|---|
| Level 0 | Needs can be met on a normal ward | Uncomplicated post-operative course |
| Level 1 | Ward care with extra monitoring or outreach advice | Recently stepped down from ICU, epidural on the ward |
| Level 2 (high dependency) | Single organ support, or more detailed observation | Post-oesophagectomy monitoring, single vasopressor, non-invasive ventilation |
| Level 3 (intensive care) | Advanced respiratory support alone, or support of two or more organ systems | Ventilated septic shock after anastomotic leak, polytrauma with AKI |`,
      subsections: [
        {
          title: 'Burden of surgical critical illness',
          content: `- Globally, a substantial proportion of ICU admissions in mixed units are surgical, and emergency abdominal surgery, trauma and sepsis account for most of the deaths among them.
- Sepsis is among the leading causes of death worldwide, and the Global Burden of Disease work has shown that the burden is heaviest in sub-Saharan Africa and South Asia.
- The International Surgical Outcomes Study and the African Surgical Outcomes Study (ASOS) showed that surgical patients in Africa are younger and lower risk than elsewhere, yet have higher post-operative mortality. Failure to rescue (death after a complication that could have been treated) is a major driver, and limited critical care capacity is part of the explanation.
- In Nigeria, ICUs are mostly in tertiary and federal teaching hospitals, the number of beds per head of population is very low, and admission is often delayed by cost, bed availability and the need for families to pay before treatment starts. Published Nigerian ICU audits consistently report high mortality, with sepsis, trauma, post-operative complications and late presentation as recurring themes. Exact figures vary by centre, so quote your own unit's audit when you can.`,
        },
        {
          title: 'Who should come to the ICU',
          content: `Admission should be decided by need and by the potential to benefit, not by diagnosis alone. Useful questions are:

1. Does the patient need organ support that cannot be given safely on the ward (invasive ventilation, vasopressors, renal replacement therapy)?
2. Is the patient at high risk of deterioration within the next 24 hours (major emergency laparotomy in an elderly patient, predicted mortality high on a risk score)?
3. Is the underlying condition reversible, and would the patient want intensive treatment?

When beds are scarce, triage must be explicit and fair. A patient who is too well to benefit and one who is beyond help both occupy a bed that another could use. Decisions should be made by senior clinicians, documented, and reviewed as the situation changes.`,
        },
        {
          title: 'Discharge and step-down',
          content: `- Discharge when organ support is no longer needed and the trajectory is improving, not simply when the bed is needed for someone else.
- Night-time and premature discharges are associated with higher readmission and ward mortality.
- A structured handover to the ward team, with clear limits of treatment, a plan for physiotherapy and nutrition, and follow-up by an outreach or critical care team, reduces readmission.`,
        },
      ],
    },
    {
      title: 'Assessment and Severity Scoring',
      content: `The critically ill surgical patient is assessed in the same order as the trauma patient: **Airway, Breathing, Circulation, Disability and Exposure**, treating each problem as it is found. Only then does the full history, examination and review of charts and investigations follow. A daily ICU review then works systematically through the organ systems and the lines, drugs and prophylaxis (the FAST HUGS BID mnemonic is described later).

Early warning scores identify ward patients who are deteriorating; severity scores describe how sick an ICU population is and allow audit; neither should be used alone to make an individual decision.`,
      subsections: [
        {
          title: 'Common scoring systems',
          content: `| Score | What it measures | Main use |
|---|---|---|
| NEWS2 | Respiratory rate, SpO2, oxygen, temperature, systolic BP, pulse, consciousness (including new confusion) | Ward early warning and escalation; 5 or more triggers urgent review, 7 or more an emergency response |
| qSOFA | Respiratory rate 22 or more, altered mentation, systolic BP 100 mmHg or less | Bedside prompt outside the ICU; 2 or more points flags higher risk of poor outcome in suspected infection |
| SOFA | Six organs (respiration, coagulation, liver, cardiovascular, CNS, renal), 0–4 points each | Defines organ dysfunction in Sepsis-3 (acute rise of 2 or more); tracks course |
| APACHE II | Twelve physiological variables, age and chronic health in the first 24 h | Predicted hospital mortality for case-mix adjustment and audit |
| P-POSSUM | Physiological and operative severity | Predicted operative mortality and morbidity |
| NELA risk model | Emergency laparotomy variables | Predicts 30-day mortality; 5% or more is commonly used to trigger consultant presence and ICU planning |

The Surviving Sepsis Campaign 2021 recommends **against** using qSOFA alone as a screening tool, because it is specific but not sensitive; NEWS2 or SIRS criteria detect more cases.`,
        },
        {
          title: 'The daily ICU review',
          content: `A structured daily review prevents omissions. One widely taught checklist is **FAST HUGS BID**:

- **F**eeding: route, target and tolerance.
- **A**nalgesia: pain score and plan.
- **S**edation: target RASS and whether a sedation hold is due.
- **T**hromboprophylaxis: mechanical and pharmacological.
- **H**ead of bed elevated 30–45 degrees.
- **U**lcer (stress ulcer) prophylaxis: indicated or not.
- **G**lucose control in the target range.
- **S**pontaneous breathing trial: is the patient ready?
- **B**owel care: bowels open, laxatives, diarrhoea.
- **I**ndwelling catheters: can any line, drain or urinary catheter come out?
- **D**e-escalation of antibiotics against culture results.

Add a surgical review of the wound, drains and abdomen every day: an unexplained rise in vasopressor need, lactate or intra-abdominal pressure should prompt the question "is there an undrained source?"`,
        },
      ],
    },
    {
      title: 'Oxygen Delivery and the Physiology of Shock',
      content: `The purpose of the circulation is to deliver oxygen to the tissues. **Shock** is a state of acute circulatory failure in which oxygen delivery is inadequate for tissue demand, or the cells cannot use the oxygen delivered, leading to cellular dysoxia, anaerobic metabolism and, if uncorrected, organ failure and death. Hypotension is common in shock but is not the definition: compensated shock with a normal blood pressure is frequent in young surgical patients.

**Oxygen delivery (DO2)** = cardiac output × arterial oxygen content (CaO2) × 10

**Arterial oxygen content (CaO2)** = (1.34 × Hb × SaO2) + (0.003 × PaO2 in mmHg), in mL of oxygen per decilitre

**Cardiac output** = heart rate × stroke volume, and stroke volume depends on preload, afterload and contractility.

Normal DO2 is about 1,000 mL/min at rest, and normal oxygen consumption (VO2) about 250 mL/min, so the oxygen extraction ratio is about 25%. As delivery falls, tissues extract more oxygen and mixed venous saturation falls. When extraction can rise no further (the critical DO2), consumption becomes supply-dependent and lactate rises.

The equation shows the levers available: cardiac output (fluid, inotropes, rate and rhythm), haemoglobin (transfusion) and saturation (oxygen and ventilation). Dissolved oxygen contributes very little at normal pressures.`,
      subsections: [
        {
          title: 'Classification of shock',
          content: `| Type | Mechanism | Surgical examples | Typical haemodynamics |
|---|---|---|---|
| Hypovolaemic | Loss of circulating volume | Haemorrhage, burns, bowel obstruction, pancreatitis, high-output stoma | Low CVP, low cardiac output, high SVR, cold peripheries |
| Distributive | Loss of vascular tone and capillary leak | Septic shock, anaphylaxis, neurogenic shock, adrenal crisis | Low SVR, often high cardiac output after filling, warm peripheries early |
| Cardiogenic | Pump failure | Perioperative myocardial infarction, arrhythmia, myocarditis | High filling pressures, low cardiac output, high SVR |
| Obstructive | Mechanical obstruction to flow | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism, abdominal compartment syndrome | Raised CVP, low cardiac output |

Mixed shock is common in surgical patients: a septic patient with an anastomotic leak is also hypovolaemic from third-space losses, and may have septic cardiomyopathy.`,
        },
        {
          title: 'Markers of tissue perfusion',
          content: `- **Lactate**: a level above 2 mmol/L is abnormal, and above 4 mmol/L indicates severe hypoperfusion and high mortality. Lactate is not only a marker of anaerobic metabolism: adrenaline, liver failure, metformin, seizures and mesenteric ischaemia all raise it. The trend matters more than a single value, and the SSC suggests using lactate clearance to guide resuscitation.
- **Capillary refill time**: a simple test (press the fingertip for 10 seconds; normal refill under 3 seconds). The ANDROMEDA-SHOCK trial showed that targeting capillary refill was at least as good as targeting lactate in early septic shock.
- **Central venous oxygen saturation (ScvO2)**: measured from a central line in the superior vena cava. Low values (below 70%) suggest inadequate delivery relative to demand; normal or high values in sepsis may reflect impaired extraction.
- **Venous-to-arterial carbon dioxide gap**: a gap above 6 mmHg suggests that cardiac output is inadequate for metabolic demand.
- **Urine output**: below 0.5 mL/kg/h for several hours is a sign of hypoperfusion, provided the catheter is not blocked.
- **Mental state, skin mottling and peripheral temperature**: free, quick and repeatable.`,
        },
      ],
    },
    {
      title: 'Haemodynamic Monitoring',
      content: `Monitoring answers three questions: is the patient in shock, what type of shock is it, and is the treatment working? No monitor improves outcome on its own; it helps only if a clinician interprets it and acts on it.`,
      subsections: [
        {
          title: 'Invasive arterial and central venous lines',
          content: `- **Arterial line** (radial artery after a modified Allen test, or femoral): beat-to-beat blood pressure, easy blood gas sampling, and the waveform for pulse pressure variation. Indicated in anyone on vasopressors or with labile blood pressure.
- **Central venous catheter** (internal jugular preferred with ultrasound guidance; subclavian has the lowest infection rate but higher pneumothorax risk; femoral is convenient in emergencies): needed for vasopressors over more than short periods, irritant drugs and parenteral nutrition, and gives CVP and ScvO2.
- **Complications**: pneumothorax, arterial puncture, haematoma, air embolism, arrhythmia, misplacement, catheter-related bloodstream infection and thrombosis. Ultrasound guidance, full barrier precautions, chlorhexidine skin preparation and removal of unnecessary lines are the core of the central line bundle.`,
        },
        {
          title: 'Central venous pressure and its limits',
          content: `Normal CVP is about 2–8 mmHg in a spontaneously breathing patient. CVP reflects right atrial pressure, which depends on volume, venous tone, right ventricular function, intrathoracic pressure (raised by PEEP) and intra-abdominal pressure. A single CVP value is a **poor predictor of fluid responsiveness**, and "filling to a CVP target" is no longer recommended. CVP is still useful as a trend, to detect tamponade or right ventricular failure, and as a safety limit when it rises steeply with fluid.`,
        },
        {
          title: 'Fluid responsiveness',
          content: `A patient is fluid-responsive if a fluid bolus increases stroke volume by more than about 10–15%. Only about half of haemodynamically unstable ICU patients are fluid-responsive, so giving fluid blindly harms the other half.

| Test | How it is done | Limitations |
|---|---|---|
| Fluid challenge | 250–500 mL crystalloid over 10–15 minutes, observing stroke volume, BP, perfusion | Gives fluid to non-responders; repeated challenges accumulate |
| Passive leg raise | Move from semi-recumbent to legs raised at 45 degrees; measure cardiac output change within 1–2 minutes | Needs a real-time cardiac output measure; unreliable in raised intra-abdominal pressure |
| Pulse pressure variation | Variation in arterial pulse pressure with ventilation; above about 12–13% predicts response | Valid only in sedated patients on controlled ventilation with tidal volume 8 mL/kg or more, in sinus rhythm, chest closed |
| IVC ultrasound | Collapsibility in spontaneous breathing, distensibility on the ventilator | Operator-dependent, affected by abdominal pressure |

Beside these, **point-of-care ultrasound** (focused echocardiography) has become the bedside stethoscope of the ICU: it shows a hyperdynamic empty left ventricle, a poorly contracting heart, right ventricular dilatation from pulmonary embolism, pericardial effusion, lung B-lines and pleural fluid in a few minutes.`,
        },
        {
          title: 'Cardiac output monitoring',
          content: `- **Pulmonary artery catheter**: thermodilution cardiac output, pulmonary artery occlusion pressure and mixed venous saturation. Routine use did not improve outcome in trials (PAC-Man), so it is reserved for complex cardiogenic or right heart failure.
- **Transpulmonary thermodilution and pulse contour analysis**: continuous cardiac output, stroke volume variation and extravascular lung water.
- **Oesophageal Doppler**: descending aortic flow, used for goal-directed fluid therapy in theatre.
- **Echocardiography**: velocity–time integral in the left ventricular outflow tract gives stroke volume and is repeatable.`,
        },
      ],
    },
    {
      title: 'Fluids, Vasopressors and Inotropes',
      content: `Fluid is a drug. It has indications, a dose, side effects and an overdose syndrome (tissue oedema, impaired gut healing, abdominal compartment syndrome, pulmonary oedema and prolonged ventilation). Resuscitation can be thought of in four phases, sometimes called **ROSE**: Resuscitation (rapid boluses to restore perfusion), Optimisation (titrated fluid only if responsive), Stabilisation (maintenance only, no routine boluses) and Evacuation (removing the accumulated fluid with diuretics or ultrafiltration once the patient is stable).`,
      subsections: [
        {
          title: 'Choice of resuscitation fluid',
          content: `| Fluid | Key features | Practical points |
|---|---|---|
| 0.9% sodium chloride | Chloride 154 mmol/L, supraphysiological | Large volumes cause hyperchloraemic metabolic acidosis; preferred in traumatic brain injury and hyponatraemia |
| Balanced crystalloids (Ringer's lactate, Hartmann's, Plasma-Lyte) | Chloride closer to plasma, contain buffer | SMART trial: fewer major adverse kidney events than saline in critically ill adults; SSC 2021 suggests balanced crystalloids over saline |
| Human albumin 4–5% | Colloid, expensive | SAFE trial: as safe as saline overall but harmful in traumatic brain injury; SSC suggests it when large volumes of crystalloid have been given |
| Hydroxyethyl starch | Synthetic colloid | More renal replacement therapy (6S, CHEST) and higher mortality in severe sepsis (6S); should not be used |
| Gelatins | Synthetic colloid | No clear benefit, risk of anaphylaxis |
| Blood products | Red cells, plasma, platelets, cryoprecipitate | For haemorrhage, with ratio-based transfusion in major bleeding (see trauma lectures) |
| 5% dextrose | Distributes into total body water | Not a resuscitation fluid; can cause hyponatraemia |

The SSC 2021 suggests at least 30 mL/kg of intravenous crystalloid within the first 3 hours for sepsis-induced hypoperfusion or septic shock. This is a weak recommendation; many clinicians give it in 500 mL aliquots and reassess after each one, stopping when perfusion improves or signs of fluid overload appear. The FEAST trial in African children with severe febrile illness found that fluid boluses increased mortality, which is a powerful reminder that more fluid is not always better, especially without intensive care support.`,
        },
        {
          title: 'Vasoactive drugs',
          content: `| Drug | Receptor action | Usual dose range | Main use and cautions |
|---|---|---|---|
| Noradrenaline (norepinephrine) | Mainly alpha-1, some beta-1 | 0.05–0.5 mcg/kg/min IV infusion, higher in refractory shock | First-line vasopressor in septic and most distributive shock |
| Vasopressin | V1 receptors | 0.03 units/min IV (fixed dose, not titrated per kg) | Added when noradrenaline is about 0.25–0.5 mcg/kg/min; catecholamine-sparing |
| Adrenaline (epinephrine) | Beta-1, beta-2 and alpha-1 | 0.05–0.5 mcg/kg/min IV infusion | Second-line in septic shock, cardiac dysfunction, anaphylaxis; raises lactate and causes tachyarrhythmia |
| Dobutamine | Beta-1, some beta-2 | 2.5–20 mcg/kg/min IV infusion | Inotrope for low cardiac output despite adequate filling and MAP; can cause hypotension and arrhythmia |
| Dopamine | Dose-dependent dopaminergic, beta and alpha | 5–20 mcg/kg/min | More arrhythmias than noradrenaline (SOAP II); "renal-dose" dopamine does not protect the kidney |
| Phenylephrine | Pure alpha-1 | Bolus 50–100 mcg IV or infusion | Short-term in anaesthesia-induced hypotension; reflex bradycardia |
| Milrinone | Phosphodiesterase-3 inhibitor | 0.375–0.75 mcg/kg/min IV | Inodilator in cardiogenic shock; accumulates in renal failure |

Infusion concentrations and rates vary between units, so always use the local protocol and a syringe driver. The SSC 2021 suggests starting a vasopressor peripherally rather than delaying it until a central line is placed, using a large proximal vein and checking the site frequently, with central access secured as soon as practicable. The usual initial target is a **mean arterial pressure (MAP) of 65 mmHg**; the 65 trial in patients aged 65 and over supported permissive hypotension near this level, while patients with chronic hypertension may need individual targets.`,
        },
        {
          title: 'Corticosteroids in shock',
          content: `In septic shock needing ongoing vasopressors, the SSC 2021 suggests **hydrocortisone 200 mg/day IV** (commonly 50 mg every 6 hours) when noradrenaline or adrenaline of 0.25 mcg/kg/min or more has been needed for at least 4 hours. The ADRENAL trial showed faster shock reversal and shorter ventilation without a mortality difference; APROCCHSS, using hydrocortisone with fludrocortisone, showed lower 90-day mortality. Guidelines differ on whether fludrocortisone should be added. Remember adrenal crisis in any patient on long-term steroids who becomes hypotensive after surgery: give hydrocortisone 100 mg IV without waiting for tests.`,
        },
        {
          title: 'Haemorrhagic shock and damage control',
          content: `Bleeding surgical and trauma patients need a different approach from septic ones: the aim is to stop the bleeding while preserving clotting, not to restore a normal blood pressure with crystalloid. Large volumes of crystalloid dilute clotting factors, cool the patient and worsen acidosis, feeding the **lethal triad** of hypothermia, acidosis and coagulopathy.

**Damage control resuscitation** combines:

1. **Haemorrhage control** as the priority: pressure, tourniquet, pelvic binder, then theatre or interventional radiology without delay.
2. **Permissive hypotension** until bleeding is controlled: a systolic pressure of about 80–90 mmHg (or a palpable radial pulse and preserved mentation) is commonly accepted in penetrating trauma, but not in traumatic brain injury, where even a single episode of hypotension is associated with roughly doubled mortality.
3. **Early blood products** with minimal crystalloid, in a ratio approaching 1:1:1 of plasma, platelets and red cells; the PROPPR trial found no difference in 24-hour or 30-day mortality between 1:1:1 and 1:1:2, but fewer deaths from exsanguination with 1:1:1.
4. **Tranexamic acid** 1 g IV over 10 minutes then 1 g over 8 hours, started within 3 hours of injury (CRASH-2); given later it may be harmful.
5. **Prevent hypothermia and hypocalcaemia**: warm fluids and blankets, and check ionised calcium, which falls with citrated blood.
6. **Damage control surgery**: control bleeding and contamination quickly, pack, close temporarily, and return the patient to the ICU for rewarming and correction of coagulopathy before definitive repair, usually after 24–48 hours.

Where viscoelastic testing is unavailable, as in most Nigerian hospitals, guide replacement by clinical bleeding, platelet count, prothrombin time and fibrinogen, and by the response to each pack of products. Fresh whole blood from screened donors is still used in some centres when components are not available.`,
        },
        {
          title: 'Fluid plans in burns and pancreatitis',
          content: `**Major burns**: burns of more than about 15% of total body surface area (TBSA) in adults, or 10% in children, need formal resuscitation. The unit protocol is ATLS (10th edition): Ringer's lactate at 2 mL/kg/%TBSA in adults with thermal burns, 3 mL/kg/%TBSA in children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg/%TBSA for high-voltage electrical injury, over 24 hours, half in the first 8 hours from the time of the burn and half over the next 16 hours. The historical Parkland formula (4 mL/kg/%TBSA for every thermal burn) is now replaced by ATLS 2 mL for adult thermal burns, because it led to over-resuscitation (fluid creep). Children also need maintenance fluid containing glucose. Every formula is only a starting rate: titrate hourly to a urine output of 0.5–1 mL/kg/h in adults and 1–1.5 mL/kg/h in children and in pigmenturia or high-voltage injury. Over-resuscitation ("fluid creep") causes oedema, compartment syndromes of the limbs and abdomen, and ARDS. Suspected inhalation injury (facial burns, singed nasal hair, carbonaceous sputum, hoarseness, stridor) calls for early senior assessment of the airway and early intubation before oedema makes it impossible.

**Severe acute pancreatitis**: the revised Atlanta classification (2012) grades severity as mild (no organ failure or local complication), moderately severe (organ failure resolving within 48 hours, or local or systemic complications) and severe (organ failure persisting beyond 48 hours), with organ failure scored by the modified Marshall system. Persistent organ failure carries the highest mortality.

- Give goal-directed, moderate fluid with a balanced crystalloid; the WATERFALL trial (2022) found that aggressive fluid caused more fluid overload without improving outcome.
- Provide analgesia, and start enteral feeding early (nasogastric feeding is usually tolerated).
- Do not give prophylactic antibiotics for sterile necrosis; treat proven or strongly suspected infected necrosis.
- For infected necrosis use a **step-up approach** (PANTER trial): antibiotics, then percutaneous or endoscopic drainage, then minimally invasive necrosectomy only if needed, ideally delaying intervention until the collection is walled off at about 4 weeks.
- Watch for intra-abdominal hypertension, which is common in severe pancreatitis.`,
        },
      ],
    },
    {
      title: 'Sepsis and Septic Shock in the Surgical Patient',
      content: `**Sepsis** (Sepsis-3, 2016) is life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is identified by an acute increase in the SOFA score of 2 points or more from baseline. **Septic shock** is a subset of sepsis with circulatory and cellular or metabolic abnormalities profound enough to increase mortality substantially: it is identified by the need for vasopressors to maintain a MAP of 65 mmHg or more **and** a serum lactate above 2 mmol/L despite adequate fluid resuscitation. The older terms SIRS and "severe sepsis" were abandoned because SIRS is present in many uninfected post-operative patients and misses some infected ones.

In surgical practice the source is often one that only an operation or a drain can remove: peritonitis from a perforated viscus or anastomotic leak, intra-abdominal abscess, necrotising fasciitis, infected pancreatic necrosis, cholangitis, obstructed infected kidney, empyema and infected prosthetic material. In Nigerian practice typhoid ileal perforation, late-presenting appendicitis, Fournier gangrene, diabetic foot sepsis and infected burns are common contributors.`,
      subsections: [
        {
          title: 'Pathophysiology',
          content: `- Pathogen-associated molecular patterns (such as endotoxin) and damage-associated molecular patterns released from injured tissue activate innate immune receptors and release cytokines (TNF-alpha, IL-1, IL-6).
- Endothelial activation produces vasodilatation (nitric oxide), loss of the glycocalyx, capillary leak and tissue oedema.
- Activation of coagulation with impaired fibrinolysis causes microvascular thrombosis and, in severe cases, disseminated intravascular coagulation.
- Mitochondrial dysfunction impairs oxygen use, so organs may fail despite apparently adequate delivery.
- A simultaneous immunosuppressive phase predisposes to secondary infections and reactivation of latent viruses.
- The result is distributive shock, septic cardiomyopathy, ARDS, AKI, encephalopathy, ileus, liver dysfunction and coagulopathy.`,
        },
        {
          title: 'The hour-1 bundle and initial care',
          content: `The Surviving Sepsis Campaign hour-1 bundle (2018) groups the actions that should begin immediately when sepsis or septic shock is recognised:

1. Measure lactate, and remeasure it if the first value is above 2 mmol/L.
2. Take blood cultures before antibiotics, provided this does not delay them.
3. Give broad-spectrum antibiotics.
4. Begin rapid crystalloid infusion (30 mL/kg) for hypotension or lactate of 4 mmol/L or more.
5. Start vasopressors if hypotension persists during or after fluid resuscitation, to keep MAP at 65 mmHg or more.

The SSC 2021 refined antibiotic timing: give antimicrobials **within 1 hour** for possible septic shock or probable sepsis; where sepsis is possible but there is no shock, a rapid assessment of up to 3 hours is acceptable before deciding. Every hour of delay in septic shock is associated with increased mortality.`,
        },
        {
          title: 'Antibiotic choice and stewardship',
          content: `- Empirical therapy should cover the likely organisms at the likely source, guided by the local antibiogram. For community-acquired intra-abdominal sepsis a typical regimen is a third-generation cephalosporin with metronidazole, or a beta-lactam/beta-lactamase inhibitor such as piperacillin–tazobactam.
- Hospital-acquired infections in ICU need cover for resistant Gram-negative organisms (extended-spectrum beta-lactamase producers, Pseudomonas, Acinetobacter), which are common in Nigerian tertiary ICUs; carbapenems are often required, and carbapenem resistance is a growing problem.
- Add MRSA cover only when risk factors exist, and antifungal cover only when the risk of Candida is high (recurrent perforation, prolonged broad-spectrum therapy, total parenteral nutrition, colonisation at several sites).
- Use adequate loading doses; many critically ill patients have an increased volume of distribution and augmented renal clearance early on.
- Review daily and **de-escalate** once cultures return. After adequate source control, the STOP-IT trial showed that about 4 days of antibiotics for complicated intra-abdominal infection is as good as longer courses.
- Procalcitonin trends can support decisions to stop antibiotics but do not replace clinical judgement.`,
        },
        {
          title: 'Source control',
          content: `Source control means every physical measure used to eliminate a focus of infection: drainage of an abscess, debridement of necrotic tissue, removal of an infected device, and definitive control of ongoing contamination (closure, resection or diversion of a perforated viscus). The SSC recommends that a source needing intervention should be controlled as soon as is medically and logistically practical, ideally within 6–12 hours of diagnosis.

- Choose the **least invasive effective** method: percutaneous drainage of a unilocular abscess, endoscopic drainage of an obstructed bile duct, nephrostomy for an obstructed infected kidney.
- In the unstable patient, a **damage-control** approach (limited resection, stapled ends left in discontinuity, temporary abdominal closure, return to ICU for resuscitation, planned re-look in 24–48 hours) is safer than a long definitive procedure.
- Resuscitation and source control proceed together. Waiting for a patient with ongoing peritoneal soiling to "stabilise" before theatre is a classic error: the patient will not stabilise until the source is controlled.
- Persistent or recurrent organ dysfunction after surgery should prompt a search for a residual source by CT or ultrasound and a low threshold for relaparotomy.`,
        },
      ],
    },
    {
      title: 'Acute Respiratory Failure and Oxygen Therapy',
      content: `**Acute respiratory failure** is failure of gas exchange producing hypoxaemia, hypercapnia or both. It is defined on an arterial blood gas breathing air as a PaO2 below 8 kPa (60 mmHg), with or without a PaCO2 above 6.0 kPa (45 mmHg). Some texts use 6.5 kPa as the hypercapnia cut-off; the pH and the trend matter more than the exact number.

| Type | Blood gas | Mechanism | Surgical examples |
|---|---|---|---|
| Type 1 (hypoxaemic) | Low PaO2, normal or low PaCO2 | Ventilation–perfusion mismatch, shunt, diffusion impairment | Pneumonia, atelectasis, ARDS, pulmonary oedema, pulmonary embolism, aspiration |
| Type 2 (hypercapnic) | Low PaO2, high PaCO2 | Alveolar hypoventilation | Opioid excess, residual neuromuscular block, flail chest, upper abdominal pain, COPD, obesity, high spinal injury |
| Perioperative (sometimes called type 3) | Mixed | Atelectasis from anaesthesia, pain and supine posture | After upper abdominal and thoracic surgery |
| Shock-related (type 4) | Mixed | Respiratory muscle hypoperfusion and high demand | Septic or cardiogenic shock |

Post-operative pulmonary complications are among the commonest causes of ICU admission after abdominal surgery. Risk rises with upper abdominal and thoracic incisions, emergency surgery, smoking, COPD, obesity, age, long operations and poor analgesia. Good epidural or regional analgesia, early mobilisation, incentive spirometry and physiotherapy prevent many of them.`,
      subsections: [
        {
          title: 'Interpreting the arterial blood gas',
          content: `A systematic approach avoids errors:

1. Assess oxygenation: PaO2 relative to the inspired oxygen. The **PaO2/FiO2 ratio** (using PaO2 in mmHg and FiO2 as a fraction) is normally above 400; a ratio of 300 or less defines ARDS-range hypoxaemia.
2. Look at the pH: acidaemia (below 7.35) or alkalaemia (above 7.45).
3. Identify the primary process from PaCO2 and bicarbonate (or base excess).
4. Check compensation; full compensation to a normal pH is unusual.
5. In metabolic acidosis, calculate the anion gap (sodium minus the sum of chloride and bicarbonate; normal about 8–12 mmol/L without potassium). A raised gap suggests lactate, ketones, renal failure or toxins; a normal gap suggests saline-induced hyperchloraemia or gastrointestinal bicarbonate loss from fistulae and diarrhoea.
6. Look at lactate, glucose, potassium and haemoglobin on the same sample.`,
        },
        {
          title: 'Oxygen delivery devices and targets',
          content: `- **Nasal cannulae** (1–4 L/min) and **simple face masks** (5–10 L/min) deliver variable FiO2.
- **Venturi masks** give a fixed FiO2 (24–60%), ideal in patients at risk of hypercapnia.
- **Non-rebreather masks** with a reservoir at 15 L/min deliver the highest FiO2 of the simple devices, about 60–80%.
- **High-flow nasal oxygen (HFNO)** delivers warmed humidified gas at up to 60 L/min with FiO2 up to 1.0, provides a little PEEP, washes out dead space and is comfortable. It reduced intubation in some hypoxaemic patients and is useful after extubation.
- **Non-invasive ventilation (NIV)**: bilevel positive pressure by face mask. Strongest evidence is in hypercapnic COPD exacerbation and cardiogenic pulmonary oedema. After abdominal surgery, NIV for hypoxaemic respiratory failure reduced reintubation in the RCT by Jaber and colleagues. Contraindications include reduced consciousness, inability to protect the airway, vomiting, recent upper gastrointestinal anastomosis (relative), facial trauma and untreated pneumothorax.

Target saturations of **94–98%** for most acutely ill patients and **88–92%** for those at risk of hypercapnic respiratory failure (BTS guideline). Hyperoxia is not harmless; avoid saturations persistently at 100% on high FiO2.`,
        },
        {
          title: 'Indications for intubation',
          content: `- Inability to protect or maintain the airway (GCS 8 or less from head injury or sepsis, burns with airway involvement, expanding neck haematoma).
- Refractory hypoxaemia despite high-flow oxygen or NIV.
- Ventilatory failure with rising PaCO2, acidosis and fatigue.
- Severe shock needing control of oxygen demand, or to allow safe transfer, imaging or surgery.
- Signs of failing NIV or HFNO: persisting tachypnoea above 35/min, accessory muscle use, paradoxical breathing, confusion. Delaying intubation in a tiring patient is dangerous, and intubation of the critically ill is high risk: preoxygenate, have a plan for a difficult airway, and anticipate post-intubation hypotension with fluids and a vasopressor ready.`,
        },
      ],
    },
    {
      title: 'Mechanical Ventilation',
      content: `Positive pressure ventilation supports gas exchange and rests the respiratory muscles while the underlying disease is treated. It is not therapeutic in itself and carries harms: ventilator-induced lung injury, haemodynamic depression from raised intrathoracic pressure, ventilator-associated pneumonia, sedation-related delirium and muscle weakness. The goal from the first hour is to ventilate safely and to plan for liberation.`,
      subsections: [
        {
          title: 'Basic modes',
          content: `| Mode | What the ventilator controls | Notes |
|---|---|---|
| Volume control (assist-control) | Set tidal volume and rate; pressure varies with compliance | Guarantees minute ventilation; monitor plateau pressure |
| Pressure control (assist-control) | Set inspiratory pressure, time and rate; tidal volume varies | Limits airway pressure; tidal volume falls if compliance worsens |
| SIMV | Mandatory breaths with spontaneous breaths in between | Older weaning mode; slower weaning than pressure support in trials |
| Pressure support (CPAP plus PS) | Patient triggers every breath; ventilator adds set pressure | Used for weaning and comfort; needs intact respiratory drive |
| CPAP | Continuous pressure only | Used for spontaneous breathing trials and some weaning |

Whichever mode is used, the key settings are FiO2, PEEP, tidal volume or inspiratory pressure, rate and inspiratory time, with alarms set for pressure and minute volume.`,
        },
        {
          title: 'Initial settings and lung protection',
          content: `For a typical adult surgical patient after intubation:

- Tidal volume **6–8 mL/kg of predicted body weight** (PBW), and 6 mL/kg in ARDS. PBW depends on height and sex, not actual weight: men 50 + 0.91 × (height in cm minus 152.4) kg; women 45.5 + 0.91 × (height in cm minus 152.4) kg.
- PEEP 5 cmH2O initially, more for hypoxaemia.
- Respiratory rate 14–20 breaths/min, adjusted to pH and PaCO2.
- FiO2 1.0 immediately after intubation, then weaned rapidly to keep SpO2 about 92–96%.
- Keep **plateau pressure at or below 30 cmH2O** and **driving pressure** (plateau minus PEEP) below about 15 cmH2O where possible.

Ventilator-induced lung injury arises from **volutrauma** (overdistension), **barotrauma** (high pressure, pneumothorax), **atelectrauma** (repeated opening and closing of alveoli, prevented by PEEP) and **biotrauma** (inflammatory mediator release that can damage distant organs). Low tidal volumes are now applied in most ventilated surgical patients, not only those with ARDS, and intraoperative protective ventilation reduces post-operative pulmonary complications.`,
        },
        {
          title: 'Troubleshooting the ventilated patient',
          content: `For sudden desaturation or high airway pressure, remember **DOPES**:

- **D**isplacement of the tube (oesophageal or endobronchial intubation, accidental extubation): check capnography and chest movement.
- **O**bstruction of the tube by secretions, blood or kinking: pass a suction catheter.
- **P**neumothorax: absent breath sounds, rising pressure, hypotension; decompress immediately if tension is suspected.
- **E**quipment failure: disconnect and hand-ventilate with a self-inflating bag and 100% oxygen.
- **S**tacked breaths (auto-PEEP in obstructive disease): disconnect briefly to allow exhalation, lower the rate, lengthen expiration.

Also consider bronchospasm, mucus plugging with lobar collapse, pulmonary oedema, pulmonary embolism and patient–ventilator dyssynchrony from pain or inadequate sedation.`,
        },
        {
          title: 'Weaning and extubation',
          content: `Weaning should be considered every day. A patient is ready for a **spontaneous breathing trial (SBT)** when:

- the reason for ventilation is improving;
- oxygenation is adequate on FiO2 of 0.4 or less and PEEP of 5–8 cmH2O;
- the patient is haemodynamically stable on no or minimal vasopressor;
- the patient is awake enough to follow commands, with a cough and manageable secretions.

The SBT is run for 30–120 minutes on low pressure support (5–8 cmH2O) or T-piece. Failure is signalled by a respiratory rate above 35/min, falling saturation, tachycardia, hypertension, agitation or sweating. The **rapid shallow breathing index** (respiratory rate divided by tidal volume in litres) above 105 predicts failure. Pairing a daily sedation interruption with a daily SBT (the ABC trial) shortened ventilation and improved survival.

Before extubation, check the airway: a cuff leak test is reasonable in those at risk of laryngeal oedema (prolonged or traumatic intubation, burns), and a short course of steroids may be given if the leak is absent. High-flow oxygen or NIV after extubation reduces reintubation in high-risk patients. **Tracheostomy** is considered when prolonged ventilation is expected; in TracMan, tracheostomy within the first 4 days did not reduce 30-day mortality compared with tracheostomy after the tenth day, but it aids comfort, oral hygiene and weaning in selected patients.`,
        },
        {
          title: 'Preventing ventilator-associated pneumonia',
          content: `Ventilator-associated pneumonia (VAP) is pneumonia arising more than 48 hours after intubation. It prolongs ventilation and ICU stay and is often caused by multidrug-resistant Gram-negative organisms. The VAP prevention bundle includes:

- head of bed elevated 30–45 degrees;
- daily sedation interruption and assessment of readiness to extubate;
- oral care (toothbrushing; routine chlorhexidine mouthwash is now debated);
- subglottic secretion drainage tubes where available;
- cuff pressure maintained at 20–30 cmH2O;
- avoiding unnecessary circuit changes and reintubation;
- hand hygiene before and after every contact.`,
        },
      ],
    },
    {
      title: 'Acute Respiratory Distress Syndrome',
      content: `ARDS is an acute, diffuse, inflammatory lung injury causing increased pulmonary vascular permeability, increased lung weight and loss of aerated tissue. Clinically it presents as hypoxaemia with bilateral radiographic opacities, increased venous admixture and physiological dead space, and reduced lung compliance. The LUNG SAFE study found that ARDS affected about one in ten ICU admissions and was under-recognised by clinicians.

**Causes** are divided into direct (pulmonary) and indirect (extrapulmonary):

| Direct lung injury | Indirect lung injury |
|---|---|
| Pneumonia (including aspiration) | Sepsis from a non-pulmonary source (commonest overall) |
| Pulmonary contusion | Severe trauma and shock |
| Inhalation injury in burns | Acute pancreatitis |
| Near-drowning | Massive transfusion and transfusion-related lung injury (TRALI) |
| Fat embolism | Cardiopulmonary bypass, drug overdose |`,
      subsections: [
        {
          title: 'The Berlin definition',
          content: `| Criterion | Requirement |
|---|---|
| Timing | Within 1 week of a known clinical insult or new or worsening respiratory symptoms |
| Chest imaging | Bilateral opacities not fully explained by effusions, lobar or lung collapse, or nodules |
| Origin of oedema | Respiratory failure not fully explained by cardiac failure or fluid overload (echocardiography if no risk factor) |
| Oxygenation, mild | PaO2/FiO2 above 200 and up to 300 mmHg, with PEEP or CPAP of 5 cmH2O or more |
| Oxygenation, moderate | PaO2/FiO2 above 100 and up to 200 mmHg, with PEEP of 5 cmH2O or more |
| Oxygenation, severe | PaO2/FiO2 of 100 mmHg or less, with PEEP of 5 cmH2O or more |

Mortality rises with severity; in the Berlin validation cohort it was roughly 27%, 32% and 45% for mild, moderate and severe ARDS. A **new global definition** (published 2024) keeps the Berlin structure but allows diagnosis on high-flow oxygen of 30 L/min or more, accepts the SpO2/FiO2 ratio (315 or less, with SpO2 of 97% or less) when blood gases are unavailable, and accepts lung ultrasound as imaging. It also adds a modification for resource-limited settings in which neither PEEP nor a minimum oxygen flow is required, so a patient on a face mask can be diagnosed from the SpO2/FiO2 ratio and imaging. These changes were made partly so that ARDS can be diagnosed in resource-limited settings without arterial blood gases or CT.`,
        },
        {
          title: 'Pathophysiology and phases',
          content: `- **Exudative phase** (first week): damage to alveolar epithelium and capillary endothelium, protein-rich oedema, hyaline membranes, neutrophil infiltration and surfactant loss. The lung behaves as a "baby lung": only a small volume of aerated tissue receives the whole tidal volume, which is why normal tidal volumes overdistend it.
- **Proliferative phase**: type II pneumocyte proliferation and repair.
- **Fibrotic phase** in some patients: fibrosis, persistent low compliance and prolonged ventilator dependence.`,
        },
        {
          title: 'Management of ARDS',
          content: `Treat the cause (source control, antibiotics, management of pancreatitis or trauma) and support the lung while it heals. The interventions with the strongest evidence are:

1. **Low tidal volume ventilation**: 6 mL/kg PBW with plateau pressure at or below 30 cmH2O. The ARDS Network trial (2000) reduced mortality from 39.8% to 31.0% compared with 12 mL/kg.
2. **Adequate PEEP**: higher PEEP strategies (using the ARDSNet FiO2–PEEP tables) may benefit moderate to severe ARDS; aggressive recruitment manoeuvres increased mortality in the ART trial and are not recommended routinely.
3. **Permissive hypercapnia**: accept a raised PaCO2 with pH down to about 7.20–7.25 to keep ventilation protective, except in raised intracranial pressure.
4. **Prone positioning** in moderate to severe ARDS (PaO2/FiO2 below 150 mmHg on FiO2 of 0.6 or more): the PROSEVA trial, which proned for at least 16 hours a day, showed a large mortality reduction (guidelines accept sessions of more than 12 hours). It needs trained staff but no expensive equipment, which makes it valuable in our setting.
5. **Conservative fluid strategy** once shock has resolved (FACTT trial): more ventilator-free days.
6. **Neuromuscular blockade**: may be used for severe dyssynchrony in early severe ARDS; the ROSE trial did not show a mortality benefit from routine use.
7. **Corticosteroids**: evidence is mixed outside specific causes (benefit in severe COVID-19 pneumonia); guidelines differ.
8. **Veno-venous ECMO**: for refractory hypoxaemia in specialist centres.

Avoid hydroxyethyl starch, routine high-frequency oscillation (OSCILLATE showed harm) and unnecessary transfusion.`,
        },
      ],
    },
    {
      title: 'Acute Kidney Injury, Dialysis and the Tense Abdomen',
      content: `Acute kidney injury (AKI) is a sudden fall in kidney function. It is common in surgical ICU patients, and even mild AKI is independently associated with longer stay, chronic kidney disease and death. The **KDIGO** definition is a rise in serum creatinine of 26.5 micromol/L (0.3 mg/dL) or more within 48 hours, or a rise to 1.5 times baseline or more within 7 days, or urine output below 0.5 mL/kg/h for 6 hours.

| KDIGO stage | Serum creatinine | Urine output |
|---|---|---|
| Stage 1 | 1.5–1.9 times baseline, or rise of 26.5 micromol/L or more | Below 0.5 mL/kg/h for 6–12 hours |
| Stage 2 | 2.0–2.9 times baseline | Below 0.5 mL/kg/h for 12 hours or more |
| Stage 3 | 3.0 times baseline or more, or creatinine 354 micromol/L (4.0 mg/dL) or more, or starting RRT | Below 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |`,
      subsections: [
        {
          title: 'Causes in surgical patients',
          content: `| Category | Examples |
|---|---|
| Pre-renal (hypoperfusion) | Haemorrhage, dehydration from vomiting, fistulae or stoma output, sepsis, cardiac failure, abdominal compartment syndrome |
| Intrinsic renal | Septic AKI, acute tubular necrosis after prolonged shock, nephrotoxins (aminoglycosides, NSAIDs, iodinated contrast, vancomycin), rhabdomyolysis after crush injury or compartment syndrome, haemolysis |
| Post-renal (obstruction) | Blocked urinary catheter, clot retention, bilateral ureteric injury or obstruction, pelvic tumours |

In sepsis, AKI often occurs without low renal blood flow: microvascular dysfunction, inflammation and tubular stress are more important, which explains why fluid alone often fails to reverse it.`,
        },
        {
          title: 'Prevention and management',
          content: `1. Check the catheter first: flush or change it; ultrasound for hydronephrosis if there is any doubt.
2. Restore and maintain perfusion: correct hypovolaemia and target an adequate MAP, but avoid fluid overload, which itself worsens kidney outcome.
3. Stop or adjust nephrotoxins and renally excreted drugs; monitor levels of aminoglycosides and vancomycin.
4. Measure the intra-abdominal pressure in the patient with a tense abdomen.
5. Treat the cause: source control in sepsis, fasciotomy and alkaline diuresis principles in rhabdomyolysis (aiming for a high urine output with crystalloid).
6. Monitor fluid balance, weight, electrolytes and acid–base daily.
7. Loop diuretics may help to manage fluid overload but do not improve renal recovery or survival; low-dose dopamine does not protect the kidney.`,
        },
        {
          title: 'Indications for renal replacement therapy',
          content: `The classic indications (remembered as **AEIOU**) are complications refractory to medical treatment:

- **A**cidosis: severe metabolic acidosis (pH below about 7.15) not responding to treatment.
- **E**lectrolytes: hyperkalaemia above 6.5 mmol/L or with ECG changes despite medical therapy.
- **I**ntoxication with a dialysable toxin (methanol, ethylene glycol, lithium, salicylates).
- **O**verload: fluid overload with pulmonary oedema not responding to diuretics.
- **U**raemia with complications: encephalopathy, pericarditis, uraemic bleeding.

Trials of early versus delayed initiation without these urgent indications (AKIKI, IDEAL-ICU, STARRT-AKI) found no survival benefit from starting early, and many patients in the delayed arms recovered without dialysis. **Continuous** therapies (CVVH, CVVHDF) are better tolerated in haemodynamically unstable patients; **intermittent haemodialysis** is equally effective for survival in those who are stable enough, and it is the modality usually available in Nigerian hospitals. **Peritoneal dialysis** is a cheap and valuable alternative where haemodialysis is unavailable, especially in children, though it is difficult after laparotomy.`,
        },
        {
          title: 'Emergency treatment of hyperkalaemia',
          content: `- **Stabilise the myocardium** if there are ECG changes: 10% calcium gluconate 30 mL IV over 5–10 minutes (or calcium chloride via a central line), repeated if ECG changes persist.
- **Shift potassium into cells**: 10 units of soluble insulin with 25 g of glucose IV (for example 50 mL of 50% dextrose), with glucose monitoring for hypoglycaemia; nebulised salbutamol 10–20 mg as an adjunct.
- **Remove potassium**: treat the cause, stop potassium-containing fluids and drugs, potassium binders, and dialysis if refractory.
- Sodium bicarbonate helps mainly when there is severe metabolic acidosis.`,
        },
        {
          title: 'Intra-abdominal hypertension: definitions',
          content: `The abdomen is a closed compartment. When its pressure rises, venous return falls, the diaphragm is pushed up, renal perfusion falls and gut perfusion fails, producing a vicious circle of ischaemia, oedema and further pressure rise. This is especially common in surgical ICU patients after massive fluid resuscitation, damage-control laparotomy, ruptured abdominal aortic aneurysm repair, severe acute pancreatitis, major burns and tight abdominal closure.

The World Society of the Abdominal Compartment Syndrome (WSACS) definitions are:

| Term | Definition |
|---|---|
| Normal intra-abdominal pressure (IAP) | About 5–7 mmHg in critically ill adults |
| Intra-abdominal hypertension (IAH) | Sustained or repeated IAP of 12 mmHg or more |
| IAH grade I | 12–15 mmHg |
| IAH grade II | 16–20 mmHg |
| IAH grade III | 21–25 mmHg |
| IAH grade IV | Above 25 mmHg |
| Abdominal compartment syndrome (ACS) | Sustained IAP above 20 mmHg with new organ dysfunction or failure |
| Abdominal perfusion pressure | MAP minus IAP; aim for 60 mmHg or more |`,
        },
        {
          title: 'Measuring intra-abdominal pressure',
          content: `IAP is measured through the bladder: with the patient supine and the transducer zeroed at the mid-axillary line at the iliac crest, instil no more than 25 mL of sterile saline through a clamped urinary catheter and read at end-expiration, with no abdominal muscle contraction. The value is expressed in mmHg. Clinical examination of a "tense abdomen" is unreliable; measure the pressure in every patient at risk.`,
        },
        {
          title: 'Abdominal compartment syndrome: management',
          content: `Typical features are a distended tense abdomen, rising airway pressures and falling tidal volumes on the ventilator, oliguria despite apparently adequate filling, hypotension and rising lactate.

Medical measures:

1. Evacuate intraluminal contents: nasogastric and rectal decompression, prokinetics, stop enteral feeding temporarily.
2. Evacuate intra-abdominal fluid collections: percutaneous drainage of ascites or haematoma.
3. Improve abdominal wall compliance: adequate analgesia and sedation, avoid head-up positions above 30 degrees, remove tight dressings, consider neuromuscular blockade.
4. Optimise fluid balance: avoid excessive resuscitation, use colloid or hypertonic fluids judiciously, diuretics or ultrafiltration once stable.
5. Maintain organ perfusion with vasopressors as needed.

If ACS persists despite these measures, **decompressive laparotomy** with temporary abdominal closure (vacuum-assisted closure or a sterile plastic "Bogotá bag") is life-saving. The open abdomen then needs a plan for early fascial closure to avoid enteroatmospheric fistula and a large ventral hernia.`,
        },
      ],
    },
    {
      title: 'Sedation, Analgesia and Delirium',
      content: `Pain, agitation, delirium, immobility and disturbed sleep are linked problems in the ICU. Modern practice is **analgesia first** ("analgosedation"), then the **lightest sedation** compatible with safety and comfort, with daily assessment. Deep sedation is associated with longer ventilation, more delirium and higher mortality, and should be reserved for specific indications: severe ARDS with dyssynchrony, raised intracranial pressure, status epilepticus, neuromuscular blockade and the open abdomen in the first hours.`,
      subsections: [
        {
          title: 'Assessment tools',
          content: `| Domain | Tool | Notes |
|---|---|---|
| Pain (communicating patient) | Numerical rating scale 0–10 | Gold standard is self-report |
| Pain (non-communicating) | Behavioural Pain Scale or Critical-Care Pain Observation Tool | Facial expression, limb movement, ventilator compliance |
| Sedation | Richmond Agitation–Sedation Scale (RASS) | From +4 (combative) to −5 (unrousable); usual target 0 to −2 |
| Delirium | CAM-ICU | Acute change or fluctuating course, inattention, and either altered consciousness or disorganised thinking |`,
        },
        {
          title: 'Drugs and doses',
          content: `| Drug | Typical adult IV dose | Advantages | Disadvantages |
|---|---|---|---|
| Fentanyl | Infusion 0.5–2 mcg/kg/h (about 25–150 mcg/h) | Rapid onset, haemodynamically stable | Accumulates with prolonged infusion |
| Morphine | Infusion 1–5 mg/h, or bolus 2–4 mg | Cheap, widely available | Active metabolites accumulate in renal failure; histamine release |
| Propofol | 0.5–4 mg/kg/h infusion | Rapid offset, allows daily wake-up | Hypotension; propofol infusion syndrome with high doses over long periods |
| Midazolam | 0.02–0.1 mg/kg/h infusion | Cheap, haemodynamically stable | Accumulates (especially in renal and liver failure), increases delirium |
| Dexmedetomidine | 0.2–1.4 mcg/kg/h | Rousable sedation, less delirium, no respiratory depression | Bradycardia and hypotension; cost |
| Ketamine | 0.1–0.5 mg/kg/h infusion as analgesic adjunct | Opioid-sparing, preserves blood pressure and bronchodilates | Emergence phenomena, secretions |

The PADIS guideline suggests propofol or dexmedetomidine over benzodiazepines for sedation of ventilated adults. In many Nigerian ICUs midazolam and morphine are what is available; they can be used safely if they are titrated to a target RASS and interrupted daily.`,
        },
        {
          title: 'Delirium and the ABCDEF bundle',
          content: `Delirium is an acute disturbance of attention and cognition. It affects a large proportion of ventilated patients, is often **hypoactive** (quiet and easily missed), and is associated with longer stay, long-term cognitive impairment and death.

- **Risk factors**: age, pre-existing cognitive impairment, alcohol dependence, sepsis, benzodiazepines, anticholinergic drugs, sleep deprivation, immobility, metabolic derangement.
- **Prevention and treatment**: correct the cause (hypoxaemia, sepsis, electrolytes, urinary retention, pain, withdrawal), reorientation, glasses and hearing aids, family presence, day–night routine, early mobilisation and avoidance of benzodiazepines.
- Antipsychotics did not shorten delirium in MIND-USA (haloperidol or ziprasidone against placebo); they may be used short-term for distressing agitation that endangers the patient.
- **ABCDEF bundle**: Assess and manage pain; Both spontaneous awakening and breathing trials; Choice of sedation; Delirium assessment and management; Early mobility and exercise; Family engagement. Higher compliance with the bundle is associated with better survival.`,
        },
      ],
    },
    {
      title: 'Nutrition, Metabolism and Glucose Control',
      content: `Critical illness produces a catabolic stress response: raised cortisol, catecholamines and glucagon, insulin resistance, hyperglycaemia, protein breakdown and loss of muscle mass that can reach several per cent a day in the first week. Surgical patients often come to the ICU already malnourished from obstruction, malignancy or delayed presentation, which is common in our setting. Nutrition does not stop catabolism, but it limits the damage and supports healing, immunity and recovery.`,
      subsections: [
        {
          title: 'Assessment and timing',
          content: `- Screen for nutritional risk on admission (for example with the NUTRIC score or NRS 2002), noting weight loss, reduced intake and muscle wasting.
- **Start enteral nutrition early** (within 24–48 hours) in patients who cannot eat, once they are haemodynamically stable or on a stable low dose of vasopressor. Early enteral feeding maintains gut barrier function, and fresh bowel anastomoses are not a contraindication.
- Delay enteral feeding in uncontrolled shock, uncontrolled bleeding, bowel ischaemia, high-output fistula without distal access, and abdominal compartment syndrome.
- **Parenteral nutrition** is reserved for patients in whom enteral feeding is impossible or insufficient; ESPEN suggests starting it within 3–7 days if enteral feeding fails, and earlier in severely malnourished patients. Central access, trained staff and strict asepsis are essential, which limits its use in many Nigerian hospitals.`,
        },
        {
          title: 'Targets and practical feeding',
          content: `| Element | Typical target | Comment |
|---|---|---|
| Energy (early acute phase) | Hypocaloric, building up to about 70% of measured expenditure in the first days | Overfeeding early is harmful; full feeding after about day 3 |
| Energy (estimated) | About 20–25 kcal/kg/day building to 25–30 kcal/kg/day in recovery | Indirect calorimetry is ideal when available |
| Protein | 1.3 g/kg/day or more (ESPEN), progressively achieved | Higher in burns, open abdomen and dialysis |
| Glucose | Blood glucose about 7.8–10 mmol/L (140–180 mg/dL) | Insulin infusion when above 10 mmol/L |

- Feed by nasogastric tube in most patients; post-pyloric feeding is used for gastric intolerance or high aspiration risk.
- Gastric residual volume monitoring is less emphasised now; prokinetics (metoclopramide, erythromycin) help gastric intolerance.
- Blended locally prepared feeds can be used when commercial feeds are unavailable, but they need a dietitian's input to ensure adequate protein, micronutrients and safe preparation.`,
        },
        {
          title: 'Refeeding syndrome and glucose control',
          content: `**Refeeding syndrome** occurs when feeding restarts in a starved patient: insulin drives phosphate, potassium and magnesium into cells, producing hypophosphataemia, arrhythmias, respiratory muscle weakness, heart failure and Wernicke encephalopathy. In high-risk patients (minimal intake for more than 5–10 days, significant weight loss, alcohol misuse) start at a low rate (about 10–20 kcal/kg/day), give thiamine before feeding, and monitor and replace phosphate, potassium and magnesium daily.

**Glucose control**: hyperglycaemia is common and harmful, but tight control is dangerous. The NICE-SUGAR trial found that a target of 4.5–6.0 mmol/L increased mortality compared with a target of 10 mmol/L or less, largely through hypoglycaemia. Most guidelines therefore recommend starting insulin when glucose is above 10 mmol/L (180 mg/dL) and keeping it around 7.8–10 mmol/L, with frequent checks.`,
        },
      ],
    },
    {
      title: 'Prophylaxis, Transfusion and Complications of ICU Care',
      content: `Much of the harm in ICU comes from the treatment rather than the disease. A short list of preventive measures, applied every day, saves lives at very low cost.`,
      subsections: [
        {
          title: 'Thromboprophylaxis and stress ulcer prophylaxis',
          content: `- **Venous thromboembolism** is common in surgical ICU patients (immobility, surgery, sepsis, central lines, trauma). Use pharmacological prophylaxis unless contraindicated: enoxaparin 40 mg SC once daily (dose-adjusted in renal failure and extremes of weight) or unfractionated heparin 5,000 units SC 8–12 hourly, which is preferred in severe renal impairment. Use intermittent pneumatic compression or stockings when bleeding risk is high, and start pharmacological prophylaxis as soon as bleeding risk allows.
- **Stress ulcer prophylaxis** is indicated in high-risk patients: mechanical ventilation for more than 48 hours, coagulopathy, shock, previous gastrointestinal bleeding, major burns or head injury. A proton pump inhibitor or H2 blocker reduces clinically important bleeding without a clear effect on mortality (SUP-ICU, REVISE); routine use in low-risk patients may increase the risk of pneumonia and Clostridioides difficile infection. Enteral feeding itself is protective.`,
        },
        {
          title: 'Transfusion thresholds',
          content: `- The TRICC trial (1999) showed that a restrictive threshold (transfuse at Hb below 7 g/dL, keeping it at 7–9 g/dL) was at least as safe as a liberal one (Hb 10–12 g/dL) in critically ill patients. The TRISS trial confirmed this in septic shock.
- Higher thresholds may be appropriate in active haemorrhage, acute coronary syndrome and symptomatic anaemia.
- Transfuse one unit at a time and reassess. Each unit carries risks: TRALI, transfusion-associated circulatory overload, infection, immunomodulation and haemolytic reactions.
- Do not correct abnormal clotting tests with plasma unless the patient is bleeding or about to undergo a procedure.`,
        },
        {
          title: 'ICU-acquired complications',
          content: `| Complication | Key prevention or management |
|---|---|
| Central line-associated bloodstream infection | Insertion bundle, daily review of need, remove unnecessary lines |
| Catheter-associated urinary infection | Remove catheter as soon as hourly urine output is not needed |
| Pressure injuries | Two-hourly turning, pressure-relieving mattresses, nutrition |
| ICU-acquired weakness (critical illness polyneuropathy and myopathy) | Limit steroids and neuromuscular blockers, glucose control, early mobilisation |
| Clostridioides difficile and multidrug-resistant infections | Antibiotic stewardship, hand hygiene, isolation |
| Post-intensive care syndrome | Physical, cognitive and psychological follow-up after discharge |

Hand hygiene before and after every patient contact remains the single most effective infection control measure, and it is free.`,
        },
      ],
    },
    {
      title: 'Special Groups, Prognosis and Resource-Limited Practice',
      content: `Critical care principles are the same across ages and settings, but the physiology, the evidence and the available resources differ. A good intensivist adapts the plan to the patient in front of them and to what is actually available in the unit that night.`,
      subsections: [
        {
          title: 'Traumatic brain injury in the ICU',
          content: `Head injury is a common reason for surgical ICU admission in Nigeria, much of it from road traffic crashes. The injured brain is highly vulnerable to **secondary injury** from hypoxia, hypotension, hypercapnia, hypoglycaemia, hyperthermia and seizures, and preventing these is the core of ICU care. The Brain Trauma Foundation guideline (4th edition, 2016) underpins most protocols.

| Target | Usual goal | Comment |
|---|---|---|
| Oxygenation | SpO2 94% or more; avoid PaO2 below 8 kPa (60 mmHg) | Intubate if GCS 8 or less or the airway is at risk |
| Blood pressure | Systolic 100 mmHg or more at 50–69 years, 110 mmHg or more at 15–49 or over 70 years | Use noradrenaline if fluid alone fails |
| PaCO2 | 4.5–5.0 kPa (about 35–38 mmHg) | Hyperventilation only briefly for impending herniation |
| Intracranial pressure | Treat when above 22 mmHg | Needs an ICP monitor, rarely available locally |
| Cerebral perfusion pressure | 60–70 mmHg | CPP = MAP minus ICP |
| Sodium and glucose | Normal sodium; avoid both hypo- and hyperglycaemia | Avoid hypotonic fluids such as 5% dextrose |

- Nurse 30 degrees head-up with the neck neutral and tube ties loose, to help venous drainage.
- Give adequate sedation and analgesia, and treat fever and seizures.
- For raised ICP or signs of herniation, give hyperosmolar therapy (mannitol 0.25–1 g/kg IV, or hypertonic saline) as a bridge to imaging and surgery.
- Do not give corticosteroids for head injury: the CRASH trial showed increased mortality.
- Saline is preferred to albumin and to balanced solutions with a low sodium content.
- Without ICP monitoring, serial clinical examination and repeat CT guide treatment, and a deteriorating GCS or new lateralising signs mean an urgent neurosurgical opinion.`,
        },
        {
          title: 'Children',
          content: `- Children compensate well and then decompensate abruptly: hypotension is a **late** sign of shock, while tachycardia, prolonged capillary refill and reduced urine output come earlier.
- Doses, fluid volumes and ventilator tidal volumes are calculated per kilogram; use a weight-based chart.
- The FEAST trial (African children with severe febrile illness and impaired perfusion) showed increased mortality with fluid boluses, so many paediatric guidelines in resource-limited settings now recommend cautious fluid in the absence of hypotension or hypovolaemia (diarrhoea, haemorrhage) and close reassessment.
- Hypoglycaemia is common in sick children; check glucose early and often.
- Paediatric sepsis definitions are being updated (the Phoenix criteria, 2024); follow local paediatric guidance.`,
        },
        {
          title: 'The elderly',
          content: `- Older surgical patients have less physiological reserve and more comorbidity, and frailty predicts outcome better than chronological age.
- They are prone to delirium, aspiration, pressure injury, falls, drug toxicity and loss of function.
- A normal heart rate may be due to beta-blockers, and the baseline blood pressure may be high, so a "normal" pressure may represent hypoperfusion.
- Discuss goals of care early, including the patient's own wishes about ventilation and resuscitation.`,
        },
        {
          title: 'Pregnancy',
          content: `- Physiological changes alter the normal ranges: higher cardiac output and heart rate, lower blood pressure, a compensated respiratory alkalosis (PaCO2 normally about 4 kPa), reduced functional residual capacity with rapid desaturation, and a difficult airway.
- After about 20 weeks, the gravid uterus compresses the aorta and vena cava in the supine position; tilt the patient to the left or displace the uterus manually.
- Common surgical and obstetric causes of ICU admission include haemorrhage, pre-eclampsia and eclampsia, sepsis (including septic abortion) and trauma.
- Treat the mother fully: maternal resuscitation is the best fetal resuscitation. Involve obstetricians and neonatologists early.`,
        },
        {
          title: 'Prognosis and end-of-life care',
          content: `- Outcome depends on the reversibility of the primary condition, the number of failing organs and their duration, age, frailty and comorbidity. Mortality rises with each additional organ failure, and a rising SOFA score over the first days carries a worse prognosis than a falling one.
- Survivors may have long-term weakness, cognitive impairment, anxiety, depression and post-traumatic stress, and families also suffer.
- When treatment can no longer achieve an outcome the patient would value, the team should discuss limitation or withdrawal of life-sustaining therapy with the family, respecting cultural and religious values. In Nigeria, decisions are usually made with the extended family, and the cost of ongoing care falls directly on them; honesty, clear explanation and consistent messages from senior clinicians matter greatly.
- Brain death testing and organ donation pathways are not yet established in most Nigerian hospitals; follow institutional policy.`,
        },
        {
          title: 'Critical care in resource-limited settings',
          content: `| Constraint | Practical response |
|---|---|
| Few ICU beds | Strong ward outreach, early warning scores, high-dependency areas for level 2 care, clear triage |
| No arterial blood gases | SpO2/FiO2 ratio, respiratory rate, capillary refill, venous lactate where available |
| Few ventilators | Early HFNO or CPAP where possible, NIV, prone positioning, careful selection |
| No invasive cardiac output monitoring | Clinical examination, capillary refill, passive leg raise with pulse pressure, point-of-care ultrasound |
| Limited dialysis | Prevent AKI, avoid nephrotoxins, intermittent haemodialysis, peritoneal dialysis |
| Out-of-pocket costs | Early, frank discussion with families; prioritise interventions with proven benefit |
| Unreliable electricity and oxygen | Backup power, oxygen concentrators, cylinder checks, self-inflating bags at every bedside |
| Antimicrobial resistance | Local antibiogram, stewardship, prompt source control |

The interventions that matter most are inexpensive: recognition of the deteriorating patient, oxygen, early antibiotics, timely source control, judicious fluid, lung-protective ventilation, prone positioning, head-up nursing, early feeding, thromboprophylaxis, hand hygiene and good nursing care. A well-run unit with simple equipment and disciplined protocols outperforms a well-equipped unit without them.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Shock is inadequate tissue oxygen delivery or use, not simply hypotension; oxygen delivery depends on cardiac output, haemoglobin and oxygen saturation.`,
    `Sepsis is life-threatening organ dysfunction (SOFA rise of 2 or more) from a dysregulated response to infection; septic shock requires vasopressors for a MAP of 65 mmHg and lactate above 2 mmol/L despite adequate fluid.`,
    `In septic shock give antibiotics within 1 hour, take cultures first if this causes no delay, and control the source as soon as practical; resuscitation and source control proceed together.`,
    `Only about half of unstable patients are fluid-responsive; use dynamic tests such as the passive leg raise rather than a static CVP to guide fluid.`,
    `Balanced crystalloids are preferred for resuscitation; hydroxyethyl starch should not be used.`,
    `Noradrenaline is the first-line vasopressor in septic shock, with vasopressin as the usual second agent and hydrocortisone 200 mg/day when vasopressor needs remain high.`,
    `Lung-protective ventilation means 6–8 mL/kg predicted body weight (6 mL/kg in ARDS), plateau pressure at or below 30 cmH2O and adequate PEEP.`,
    `Berlin ARDS: acute onset within 1 week, bilateral opacities, not fully explained by cardiac failure, and PaO2/FiO2 of 300 or less on PEEP of 5 or more; prone positioning reduces mortality in moderate to severe ARDS.`,
    `Pair a daily sedation interruption with a daily spontaneous breathing trial, sedate lightly to a RASS target, and screen for delirium with CAM-ICU.`,
    `KDIGO stages AKI by creatinine and urine output; always exclude a blocked catheter and urinary obstruction first, and start RRT for refractory complications rather than by the clock.`,
    `Intra-abdominal hypertension is IAP of 12 mmHg or more; abdominal compartment syndrome is IAP above 20 mmHg with new organ failure, treated by decompression if medical measures fail.`,
    `Feed enterally within 24–48 hours of stability, avoid early overfeeding, guard against refeeding syndrome, and keep glucose around 7.8–10 mmol/L.`,
    `Transfuse red cells at a haemoglobin below 7 g/dL in most critically ill patients who are not bleeding or having myocardial ischaemia.`,
  ],

  examTips: [
    `When asked to "define shock", give the physiological definition (inadequate oxygen delivery or use at tissue level) and then classify it by mechanism; examiners penalise "low blood pressure" as a definition.`,
    `Know the Sepsis-3 criteria precisely, including the two components of septic shock (vasopressor for MAP 65 mmHg and lactate above 2 mmol/L after adequate fluid); candidates often omit the lactate.`,
    `Be able to write the oxygen delivery and oxygen content equations from memory and explain each management lever in terms of them.`,
    `For ARDS questions, state the Berlin criteria in a table, the severity bands, and the evidence-based treatments with their landmark trials (ARDSNet 2000, PROSEVA 2013, FACTT).`,
    `In a viva on post-operative oliguria, start with the catheter, then a structured pre-renal, renal and post-renal approach, then mention intra-abdominal pressure; it shows surgical thinking.`,
    `In Part II clinical cases, always link ICU support back to the surgical source: the examiner wants to hear when you would take the patient back to theatre.`,
  ],

  clinicalPearls: [
    `A rising noradrenaline requirement, rising lactate or new organ failure after an emergency laparotomy is an undrained source until proven otherwise; scan or re-look early.`,
    `Prone positioning needs no expensive equipment, only a trained team and a protocol, and it is one of the few ARDS interventions that saves lives.`,
    `Calculate predicted body weight from height before setting tidal volume; using actual weight in an obese patient causes overdistension.`,
    `Hypoactive delirium is the commonest form and the most often missed; the quiet, withdrawn patient needs CAM-ICU as much as the agitated one.`,
    `A tense abdomen with rising airway pressure and falling urine output in a heavily resuscitated patient should prompt a bladder pressure measurement, not another fluid bolus.`,
    `Start noradrenaline through a good peripheral cannula if a central line will take time; prolonged hypotension while waiting for access is more harmful than the small risk of extravasation.`,
    `A patient on long-term steroids who becomes hypotensive after surgery may be in adrenal crisis; give hydrocortisone 100 mg IV without waiting for a cortisol level.`,
  ],

  commonMistakes: [
    `Delaying source control in peritonitis to "optimise" the patient, when ongoing contamination is the reason resuscitation is failing.`,
    `Giving repeated fluid boluses to chase a CVP or blood pressure target without checking fluid responsiveness, causing pulmonary oedema, gut oedema and abdominal compartment syndrome.`,
    `Setting tidal volume by actual body weight, or ignoring plateau pressure, in ventilated surgical patients.`,
    `Using "renal-dose" dopamine or furosemide to treat oliguric AKI instead of restoring perfusion, relieving obstruction and treating the cause.`,
    `Keeping ventilated patients deeply sedated with benzodiazepine infusions without a daily wake-up or spontaneous breathing trial.`,
    `Aiming for tight glucose control (4.5–6 mmol/L), causing dangerous hypoglycaemia.`,
    `Continuing broad-spectrum antibiotics for weeks without de-escalation once cultures and source control allow a shorter course.`,
    `Transfusing to a haemoglobin of 10 g/dL in a stable, non-bleeding patient without myocardial ischaemia.`,
  ],

  references: [
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.`,
    `The Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301–1308.`,
    `ARDS Definition Task Force; Ranieri VM, Rubenfeld GD, Thompson BT, et al. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526–2533.`,
    `Matthay MA, Arabi Y, Arroliga AC, et al. A new global definition of acute respiratory distress syndrome. Am J Respir Crit Care Med. 2024;209(1):37–47.`,
    `Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159–2168.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1–138.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.`,
    `Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825–e873.`,
    `Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48–79.`,
    `NICE-SUGAR Study Investigators. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283–1297.`,
    `Hébert PC, Wells G, Blajchman MA, et al. A multicenter, randomized, controlled clinical trial of transfusion requirements in critical care. N Engl J Med. 1999;340(6):409–417.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.`,
    `Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults. N Engl J Med. 2018;378(9):829–839.`,
    `Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol for mechanically ventilated patients in intensive care (Awakening and Breathing Controlled trial): a randomised controlled trial. Lancet. 2008;371(9607):126–134.`,
    `Sawyer RG, Claridge JA, Nathens AB, et al. Trial of short-course antimicrobial therapy for intraabdominal infection. N Engl J Med. 2015;372(21):1996–2005.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.`,
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `de-Madaria E, Buxbaum JL, Maisonneuve P, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis (WATERFALL). N Engl J Med. 2022;387(11):989–1000.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018. Chapters on critical care and shock.`,
    `Marino PL. Marino's The ICU Book. 4th ed. Philadelphia: Wolters Kluwer Health; 2014.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old man is on day 2 after a right hemicolectomy. He is confused, with respiratory rate 26/min, BP 92/50 mmHg, temperature 38.6 °C, and platelets that have fallen from 250 to 90 × 10⁹/L. After 30 mL/kg of crystalloid his MAP is 68 mmHg without vasopressors and lactate is 3.1 mmol/L. Which term best describes his condition under Sepsis-3?`,
      options: [
        `Systemic inflammatory response syndrome`,
        `Severe sepsis`,
        `Sepsis without septic shock`,
        `Septic shock`,
        `Uncomplicated infection`,
      ],
      correctAnswer: 2,
      explanation: `He has suspected infection with acute organ dysfunction (confusion, thrombocytopenia, hypotension), which is a SOFA rise of 2 or more, so he meets Sepsis-3 criteria for sepsis. Septic shock requires both a vasopressor to keep MAP at 65 mmHg or more and lactate above 2 mmol/L after adequate fluid; he maintains his MAP without vasopressors, so despite the raised lactate he is not in septic shock. SIRS and "severe sepsis" are terms that Sepsis-3 abandoned, and organ dysfunction excludes uncomplicated infection.`,
    },
    {
      id: 'q2',
      question: `A 60-year-old woman with faecal peritonitis remains hypotensive (MAP 55 mmHg) after 2.5 L of balanced crystalloid. Her passive leg raise produces no change in stroke volume on bedside echocardiography, which shows a hyperdynamic left ventricle. Central access will take 40 minutes. What is the most appropriate next step?`,
      options: [
        `Start noradrenaline through a large proximal peripheral cannula, targeting MAP 65 mmHg`,
        `Give a further 2 L of crystalloid rapidly before any vasopressor`,
        `Start dopamine at 5 mcg/kg/min for renal protection`,
        `Give 500 mL of hydroxyethyl starch`,
        `Wait for the central line before starting any vasoactive drug`,
      ],
      correctAnswer: 0,
      explanation: `She is not fluid-responsive (no stroke volume change on passive leg raise) and has a hyperdynamic heart, so her persistent hypotension is distributive and needs a vasopressor. The SSC 2021 suggests starting noradrenaline peripherally rather than delaying until central access, with close site monitoring. More crystalloid in a non-responder only adds oedema. Dopamine causes more arrhythmias than noradrenaline and does not protect the kidney. Hydroxyethyl starch increases AKI and mortality in sepsis, and waiting 40 minutes prolongs harmful hypotension.`,
    },
    {
      id: 'q3',
      question: `A 70 kg, 160 cm tall woman is intubated for severe pancreatitis. Her PaO2 is 75 mmHg on FiO2 0.6 with PEEP 10 cmH2O, chest X-ray shows bilateral opacities, and echocardiography shows normal ventricular function. Her predicted body weight is about 52 kg. Which ventilator setting is most appropriate?`,
      options: [
        `Tidal volume 560 mL (8 mL/kg actual weight), PEEP 5 cmH2O`,
        `Tidal volume 700 mL (10 mL/kg actual weight), plateau pressure up to 35 cmH2O`,
        `Tidal volume 420 mL (6 mL/kg actual weight), zero PEEP`,
        `Tidal volume 620 mL (12 mL/kg predicted weight), PEEP 10 cmH2O`,
        `Tidal volume about 310 mL (6 mL/kg predicted weight), plateau pressure at or below 30 cmH2O`,
      ],
      correctAnswer: 4,
      explanation: `Her PaO2/FiO2 ratio is 125, so with bilateral opacities and normal cardiac function she has moderate ARDS. Lung-protective ventilation uses 6 mL/kg of predicted body weight (about 310 mL), not actual weight, with plateau pressure at or below 30 cmH2O and adequate PEEP. Settings based on actual weight overdistend the small aerated "baby lung". Twelve mL/kg was the harmful arm of the ARDSNet trial. Removing PEEP promotes atelectrauma and worsens hypoxaemia.`,
    },
    {
      id: 'q4',
      question: `A ventilated patient with ARDS from aspiration has a PaO2/FiO2 ratio of 110 mmHg on FiO2 0.8, PEEP 14 cmH2O and tidal volume 6 mL/kg predicted weight, 18 hours after diagnosis. She is haemodynamically stable on low-dose noradrenaline. Which additional intervention has the strongest evidence for reducing mortality?`,
      options: [
        `High-frequency oscillatory ventilation`,
        `Prone positioning for at least 16 hours a day`,
        `Repeated high-pressure recruitment manoeuvres`,
        `Routine intravenous albumin with furosemide`,
        `Inhaled nitric oxide`,
      ],
      correctAnswer: 1,
      explanation: `In moderate to severe ARDS with PaO2/FiO2 below 150 mmHg, the PROSEVA trial showed a large mortality reduction with prone positioning for at least 16 hours a day. High-frequency oscillation increased mortality in OSCILLATE. Aggressive recruitment manoeuvres with PEEP titration increased mortality in the ART trial. Inhaled nitric oxide improves oxygenation transiently but does not improve survival. Albumin with furosemide may improve oxygenation but has no proven mortality benefit, and a conservative fluid strategy belongs after shock has resolved.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old man is 6 hours after a laparotomy for a perforated typhoid ileum. His urine output has been 5 mL/h for 2 hours, whereas it was 60 mL/h earlier. BP is 125/80 mmHg, heart rate 88/min, capillary refill 2 seconds and lactate 1.2 mmol/L. What is the most appropriate first action?`,
      options: [
        `Give furosemide 40 mg IV`,
        `Start dopamine at 3 mcg/kg/min`,
        `Give a 2 L crystalloid bolus`,
        `Flush or change the urinary catheter`,
        `Arrange urgent haemodialysis`,
      ],
      correctAnswer: 3,
      explanation: `A sudden fall from good urine output to almost none in a well-perfused patient with normal haemodynamics and lactate strongly suggests a mechanical problem: a blocked or kinked catheter. Checking and flushing the catheter is the essential first step before anything else. Furosemide does not treat AKI and may worsen hypovolaemia. Low-dose dopamine has no renal protective effect. A large fluid bolus is not justified when perfusion is normal, and there is no indication for dialysis.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old man in the ICU after a ruptured abdominal aortic aneurysm repair received 12 L of fluid and 14 units of blood. His abdomen is tense, peak airway pressure has risen from 24 to 38 cmH2O, urine output is 10 mL/h despite a MAP of 70 mmHg, and his bladder pressure is 27 mmHg. What is the most likely diagnosis?`,
      options: [
        `Abdominal compartment syndrome`,
        `Intra-abdominal hypertension grade II`,
        `Acute tubular necrosis from hypotension`,
        `Tension pneumothorax`,
        `Acute aortic graft occlusion`,
      ],
      correctAnswer: 0,
      explanation: `Abdominal compartment syndrome is sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction. He has a pressure of 27 mmHg, rising airway pressures and oliguria after massive resuscitation, which is classic. Grade II intra-abdominal hypertension is 16–20 mmHg without the requirement for organ failure. Tension pneumothorax would raise airway pressure but not bladder pressure or abdominal tension. Acute tubular necrosis does not explain the tense abdomen and ventilatory changes. Graft occlusion produces leg ischaemia rather than this picture.`,
    },
    {
      id: 'q7',
      question: `A 68-year-old woman has been ventilated for 5 days for pneumonia after an emergency laparotomy. She is awake, follows commands, has a good cough, is on FiO2 0.35 and PEEP 5 cmH2O, and is off vasopressors. Her respiratory rate is 18/min with tidal volume 420 mL on pressure support 8 cmH2O. What is the best next step?`,
      options: [
        `Perform a tracheostomy before attempting extubation`,
        `Switch to SIMV and reduce the mandatory rate gradually over several days`,
        `Perform a spontaneous breathing trial for 30–120 minutes`,
        `Continue full ventilation until the chest X-ray is completely clear`,
        `Increase sedation to reduce oxygen consumption`,
      ],
      correctAnswer: 2,
      explanation: `She meets the readiness criteria: improving cause, adequate oxygenation on low FiO2 and PEEP, haemodynamic stability, wakefulness and a cough. Her rapid shallow breathing index is about 43, well below the failure threshold of 105, so the next step is a spontaneous breathing trial of 30–120 minutes, followed by extubation if it is passed. SIMV weaning is slower than pressure support or T-piece trials. Radiological resolution is not required. Early tracheostomy is not needed in a patient likely to extubate, and more sedation would delay liberation.`,
    },
    {
      id: 'q8',
      question: `In a patient with septic shock after an anastomotic leak, noradrenaline has been increased to 0.4 mcg/kg/min over 6 hours despite adequate fluid and source control. Which addition is recommended by the Surviving Sepsis Campaign 2021 at this stage?`,
      options: [
        `Dopamine infusion`,
        `Phenylephrine infusion`,
        `Intravenous sodium bicarbonate`,
        `Methylene blue`,
        `Vasopressin 0.03 units/min and intravenous hydrocortisone 200 mg/day`,
      ],
      correctAnswer: 4,
      explanation: `The SSC 2021 suggests adding vasopressin rather than escalating noradrenaline further, usually when noradrenaline is 0.25–0.5 mcg/kg/min, and suggests hydrocortisone 200 mg/day when noradrenaline or adrenaline of 0.25 mcg/kg/min or more has been needed for at least 4 hours. Dopamine causes more arrhythmias. Phenylephrine is not recommended as a routine agent in septic shock. Bicarbonate is not recommended to improve haemodynamics unless pH is 7.2 or less with AKI. Methylene blue is experimental.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old woman with obstructive jaundice from choledocholithiasis develops fever with rigors, BP 85/50 mmHg and confusion. Blood cultures have been taken, ceftriaxone and metronidazole started, and she has received 30 mL/kg crystalloid; she is now on noradrenaline. Ultrasound confirms a dilated common bile duct. What is the most important next step?`,
      options: [
        `Continue antibiotics for 48 hours and reassess before any intervention`,
        `Urgent biliary decompression, preferably by ERCP`,
        `Open cholecystectomy and common bile duct exploration today`,
        `Add vancomycin and fluconazole and continue medical treatment`,
        `Magnetic resonance cholangiopancreatography before any decision`,
      ],
      correctAnswer: 1,
      explanation: `This is acute cholangitis with septic shock. Antibiotics cannot penetrate an obstructed, pressurised biliary system, so urgent source control is the priority, using the least invasive effective method: ERCP with sphincterotomy or stent, or percutaneous drainage if ERCP is unavailable. Delaying decompression increases mortality. Open surgery in an unstable patient carries higher risk than endoscopic drainage. MRCP adds delay when the diagnosis is already established. Broadening antimicrobial cover does not replace drainage.`,
    },
    {
      id: 'q10',
      question: `A ventilated patient suddenly desaturates to 78%, with a peak airway pressure alarm, BP falling to 70/40 mmHg, tracheal deviation to the right and absent breath sounds on the left. He had a left subclavian central line inserted 1 hour ago. What is the immediate management?`,
      options: [
        `Increase PEEP to 15 cmH2O`,
        `Request an urgent chest X-ray before intervening`,
        `Pass a suction catheter down the endotracheal tube`,
        `Perform needle or finger thoracostomy on the left followed by a chest drain`,
        `Start noradrenaline and give a fluid bolus`,
      ],
      correctAnswer: 3,
      explanation: `Hypoxaemia, high airway pressure, hypotension, tracheal deviation away from the affected side and absent breath sounds after subclavian cannulation indicate a tension pneumothorax, which is a clinical diagnosis needing immediate decompression followed by an intercostal drain. Waiting for an X-ray risks cardiac arrest. Increasing PEEP worsens the tension. Suctioning addresses tube obstruction, which would not cause tracheal deviation. Vasopressors and fluids do not relieve the obstruction to venous return.`,
    },
    {
      id: 'q11',
      question: `A 50-year-old man after an emergency laparotomy has serum creatinine 80 micromol/L preoperatively and 190 micromol/L on the third post-operative day. His urine output over the last 24 hours averaged 0.4 mL/kg/h. What is his KDIGO AKI stage?`,
      options: [
        `Stage 1`,
        `Stage 2`,
        `Stage 3`,
        `No AKI, as creatinine is below 354 micromol/L`,
        `Cannot be staged without a urine sodium`,
      ],
      correctAnswer: 1,
      explanation: `His creatinine is about 2.4 times baseline (190 divided by 80), which falls in KDIGO stage 2 (2.0–2.9 times baseline). Urine output below 0.5 mL/kg/h for 12 hours or more also meets stage 2; stage 3 by urine output needs less than 0.3 mL/kg/h for 24 hours or anuria for 12 hours. A creatinine of 354 micromol/L is one route to stage 3 but is not required for AKI. Urine sodium is not part of the staging criteria.`,
    },
    {
      id: 'q12',
      question: `A 58-year-old man with AKI after septic shock has potassium 7.2 mmol/L with peaked T waves and widened QRS on the ECG. What should be given first?`,
      options: [
        `Calcium resonium orally`,
        `Insulin and dextrose infusion`,
        `Furosemide 80 mg IV`,
        `Sodium bicarbonate 8.4% 100 mL IV`,
        `10% calcium gluconate 30 mL IV over 5–10 minutes`,
      ],
      correctAnswer: 4,
      explanation: `Hyperkalaemia with ECG changes is a cardiac emergency. The first step is to stabilise the myocardial membrane with intravenous calcium, which acts within minutes but does not lower potassium. Insulin with glucose is given next to shift potassium into cells, and salbutamol is an adjunct. Potassium binders work too slowly for the emergency. Furosemide is unreliable in oliguric AKI. Bicarbonate helps mainly with severe metabolic acidosis and is not the first-line drug.`,
    },
    {
      id: 'q13',
      question: `A 75-year-old woman, ventilated after a perforated duodenal ulcer repair, has been sedated with a midazolam infusion for 4 days. She now has RASS −1, is inattentive and drowsy, cannot squeeze the examiner's hand to the letter "A" correctly, and fluctuates through the day. What is the most likely diagnosis?`,
      options: [
        `Hypoactive delirium`,
        `Appropriate light sedation`,
        `Dementia`,
        `Hyperactive delirium`,
        `Non-convulsive status epilepticus`,
      ],
      correctAnswer: 0,
      explanation: `She has an acute, fluctuating change in mental status with inattention (failure of the letter test) and altered level of consciousness: a positive CAM-ICU. Her quiet, drowsy state makes it hypoactive delirium, the commonest and most often missed form, and benzodiazepines and age are risk factors. A RASS of −1 alone would be acceptable light sedation, but inattention and fluctuation mean delirium. Dementia is chronic, hyperactive delirium is agitated, and status epilepticus is far less likely without other features.`,
    },
    {
      id: 'q14',
      question: `A 45 kg man who has eaten almost nothing for 3 weeks because of gastric outlet obstruction from carcinoma is admitted to the ICU after a gastrojejunostomy with a feeding jejunostomy. Which feeding plan is safest?`,
      options: [
        `Start full feed at 30 kcal/kg/day immediately to reverse malnutrition`,
        `Withhold all nutrition for 7 days to allow the anastomosis to heal`,
        `Start parenteral nutrition at full calorie target on the first day`,
        `Give thiamine, start feeding at about 10–20 kcal/kg/day and monitor phosphate, potassium and magnesium daily`,
        `Give intravenous 10% dextrose alone until bowel sounds return`,
      ],
      correctAnswer: 3,
      explanation: `Prolonged starvation and low body weight place him at high risk of refeeding syndrome. Safe practice is to give thiamine before feeding, start at a low rate (about 10–20 kcal/kg/day) and increase gradually while monitoring and replacing phosphate, potassium and magnesium. Starting full feeds, whether enteral or parenteral, risks hypophosphataemia, arrhythmia and heart failure. Withholding nutrition for a week worsens malnutrition, and a fresh anastomosis is not a contraindication. Dextrose alone provides carbohydrate that can itself precipitate refeeding.`,
    },
    {
      id: 'q15',
      question: `A 62-year-old man is in the ICU after a Whipple procedure. He is not bleeding, has no cardiac history, and his haemoglobin is 8.1 g/dL on the second post-operative day, down from 9.0 g/dL. He is stable with normal lactate. What is the most appropriate management of his haemoglobin?`,
      options: [
        `Transfuse two units of red cells to reach 10 g/dL`,
        `Transfuse one unit now and recheck`,
        `No transfusion; monitor and transfuse if haemoglobin falls below 7 g/dL`,
        `Give fresh frozen plasma to prevent bleeding`,
        `Start erythropoietin injections`,
      ],
      correctAnswer: 2,
      explanation: `For stable critically ill patients without active bleeding or myocardial ischaemia, a restrictive threshold of 7 g/dL is at least as safe as a liberal one (TRICC trial, confirmed in septic shock by TRISS). A haemoglobin of 8.1 g/dL with stable haemodynamics needs monitoring, not transfusion. Transfusing to 10 g/dL exposes him to risks without benefit. Plasma should not be given prophylactically without bleeding or a procedure, and erythropoietin has no role in this acute setting.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old woman develops respiratory distress 36 hours after laparotomy for generalised peritonitis. She has SpO2 88% on a non-rebreather mask, respiratory rate 34/min, bilateral crackles and bilateral opacities. Arterial blood gas analysis is not available in your hospital. Under the 2024 global ARDS definition, which measure can be used to confirm ARDS-range hypoxaemia?`,
      options: [
        `Respiratory rate above 30/min`,
        `Peak expiratory flow rate`,
        `Venous PCO2`,
        `Haemoglobin concentration`,
        `SpO2/FiO2 ratio of 315 or less with SpO2 of 97% or less`,
      ],
      correctAnswer: 4,
      explanation: `The 2024 global definition of ARDS accepts the SpO2/FiO2 ratio when arterial blood gases are unavailable, with a ratio of 315 or less (and SpO2 of 97% or less, because the relationship becomes unreliable at higher saturations), and accepts lung ultrasound for imaging. These changes help diagnosis in resource-limited settings. Respiratory rate indicates distress but not the degree of hypoxaemia. Peak flow, venous PCO2 and haemoglobin do not quantify oxygenation failure and are not part of the definition.`,
    },
    {
      id: 'q17',
      question: `A 28-year-old man is ventilated after a laparotomy for multiple stab wounds. Two days later he becomes increasingly hypoxic, with new purulent secretions, fever and a new right lower lobe infiltrate. Which measure most directly reduces the risk of this complication in future patients?`,
      options: [
        `Changing ventilator circuits every 24 hours`,
        `Routine prophylactic broad-spectrum antibiotics for all ventilated patients`,
        `Elevating the head of the bed to 30–45 degrees with daily sedation interruption`,
        `Keeping the endotracheal cuff deflated to reduce tracheal injury`,
        `Nursing the patient flat to protect the abdominal wound`,
      ],
      correctAnswer: 2,
      explanation: `This is ventilator-associated pneumonia, occurring more than 48 hours after intubation. Core bundle elements include head-of-bed elevation to 30–45 degrees, which reduces aspiration of gastric contents, and daily sedation interruption with assessment for extubation, which shortens ventilation. Frequent circuit changes increase rather than reduce VAP. Routine prophylactic antibiotics select resistant organisms. A deflated cuff permits aspiration; cuff pressure should be kept at 20–30 cmH2O. Lying flat increases aspiration risk.`,
    },
    {
      id: 'q18',
      question: `A 72-year-old patient with diabetes is in the ICU after an emergency colectomy. His glucose readings range from 12 to 15 mmol/L on an enteral feed. Which glucose target is most appropriate for his insulin infusion?`,
      options: [
        `About 7.8–10 mmol/L`,
        `4.5–6.0 mmol/L`,
        `Below 4 mmol/L`,
        `12–15 mmol/L, as he is diabetic`,
        `No target; insulin only if ketones appear`,
      ],
      correctAnswer: 0,
      explanation: `The NICE-SUGAR trial showed that intensive control (4.5–6.0 mmol/L) increased mortality compared with a conventional target of 10 mmol/L or less, largely through hypoglycaemia. Guidelines therefore recommend starting insulin above about 10 mmol/L and maintaining glucose around 7.8–10 mmol/L. Leaving glucose at 12–15 mmol/L allows the harms of hyperglycaemia: infection, osmotic diuresis and poor wound healing. A target below 4 mmol/L is hypoglycaemia, and waiting for ketones ignores the risk of persistent hyperglycaemia.`,
    },
    {
      id: 'q19',
      question: `A 4-year-old child weighing 15 kg is admitted to a Nigerian district hospital with fever, lethargy, cold peripheries and capillary refill of 4 seconds but a normal blood pressure. There is no diarrhoea and no bleeding, and the hospital has no ICU. Which statement best reflects the evidence on fluid management?`,
      options: [
        `Give 60 mL/kg of saline boluses in the first hour as standard practice`,
        `Withhold all intravenous fluid and antibiotics until transfer`,
        `Give hydroxyethyl starch boluses for rapid volume expansion`,
        `Bolus fluid increased mortality in African children with severe febrile illness in FEAST, so give maintenance fluid and antibiotics with close reassessment`,
        `Give 5% dextrose boluses of 20 mL/kg`,
      ],
      correctAnswer: 3,
      explanation: `The FEAST trial in African children with severe febrile illness and impaired perfusion, without hypotension, found higher mortality with fluid boluses than with maintenance fluid alone. In settings without intensive care, cautious fluid with early antibiotics, glucose monitoring and frequent reassessment is recommended unless there is hypotension or clear hypovolaemia. Large saline boluses are not supported in this context. Withholding antibiotics is dangerous. Starch is harmful, and dextrose is not a resuscitation fluid and risks hyponatraemia.`,
    },
    {
      id: 'q20',
      question: `A 65-year-old man ventilated for faecal peritonitis is on noradrenaline 0.3 mcg/kg/min. His lactate falls from 6.2 to 2.0 mmol/L over 24 hours after laparotomy, but on day 4 his noradrenaline need rises again to 0.5 mcg/kg/min, lactate rises to 4.5 mmol/L, and his abdomen is more distended. Cultures show no new organisms. What is the most appropriate next step?`,
      options: [
        `Escalate to meropenem and add an antifungal, without imaging`,
        `Urgent CT of the abdomen or relaparotomy to look for a residual or new source`,
        `Increase fluid to 5 L in the next 6 hours`,
        `Start dobutamine for presumed septic cardiomyopathy`,
        `Withdraw treatment, as the trajectory indicates futility`,
      ],
      correctAnswer: 1,
      explanation: `Initial improvement followed by recurrent shock, rising lactate and abdominal distension after laparotomy for peritonitis strongly suggests a residual or new source: abscess, anastomotic leak or ischaemia. Source control is the decisive intervention, so urgent CT or a planned relaparotomy is indicated. Broadening antimicrobials without finding the source rarely succeeds. Large-volume fluid risks abdominal compartment syndrome. Dobutamine without evidence of low cardiac output is inappropriate, and recurrent sepsis with a possibly treatable cause does not indicate futility.`,
    },
    {
      id: 'q21',
      question: `A 55-year-old man is on day 3 in the ICU after a major trauma laparotomy. He has no active bleeding, platelets 140 × 10⁹/L and creatinine 95 micromol/L. Which venous thromboembolism prophylaxis is most appropriate?`,
      options: [
        `No prophylaxis until he is mobilising`,
        `Aspirin 75 mg orally once daily`,
        `Therapeutic-dose unfractionated heparin infusion`,
        `Enoxaparin 40 mg subcutaneously once daily, with mechanical prophylaxis`,
        `Inferior vena cava filter insertion`,
      ],
      correctAnswer: 3,
      explanation: `Trauma laparotomy, critical illness and immobility give him a high risk of venous thromboembolism. With bleeding controlled, normal renal function and adequate platelets, prophylactic low molecular weight heparin (enoxaparin 40 mg SC daily) is appropriate, ideally combined with mechanical prophylaxis. Delaying prophylaxis until mobilisation leaves him unprotected for days. Aspirin is less effective for VTE prevention in this setting. Therapeutic anticoagulation is not indicated without thrombosis, and a prophylactic IVC filter is reserved for those who cannot be anticoagulated.`,
    },
    {
      id: 'q22',
      question: `A 48-year-old woman with long-term prednisolone use for rheumatoid arthritis becomes hypotensive (BP 70/40 mmHg) 4 hours after an emergency small bowel resection. She is afebrile, her drains show no blood, and she responds only transiently to fluid and noradrenaline. Her sodium is 129 mmol/L and glucose 3.5 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `Increase noradrenaline and add adrenaline`,
        `Hydrocortisone 100 mg IV immediately`,
        `Wait for a random cortisol result before any steroid`,
        `Return to theatre for presumed bleeding`,
        `Start broad-spectrum antibiotics only`,
      ],
      correctAnswer: 1,
      explanation: `Long-term steroid use with refractory hypotension, hyponatraemia and hypoglycaemia after major surgery suggests adrenal crisis from suppression of the hypothalamic–pituitary–adrenal axis and inadequate perioperative cover. Hydrocortisone 100 mg IV should be given immediately, followed by ongoing doses; waiting for cortisol is dangerous. Escalating catecholamines alone will fail without steroid. There is no evidence of bleeding to justify re-exploration, and while sepsis must be considered, antibiotics alone do not treat the primary problem.`,
    },
    {
      id: 'q23',
      question: `A ventilated patient after a long laparotomy is receiving volume control ventilation with tidal volume 450 mL and PEEP 8 cmH2O. The peak airway pressure is 42 cmH2O and the plateau pressure is 20 cmH2O. Which is the most likely cause of the high peak pressure?`,
      options: [
        `Worsening ARDS with reduced lung compliance`,
        `Abdominal compartment syndrome`,
        `Tension pneumothorax`,
        `Excessive PEEP`,
        `Increased airway resistance, such as a kinked tube, secretions or bronchospasm`,
      ],
      correctAnswer: 4,
      explanation: `Peak pressure reflects both airway resistance and respiratory system compliance, while plateau pressure (measured during an inspiratory hold) reflects compliance alone. A high peak with a normal plateau, giving a large peak–plateau gap, indicates increased resistance: tube kinking, biting, secretions or bronchospasm. Reduced compliance from ARDS, pneumothorax or abdominal compartment syndrome raises both peak and plateau pressures. A PEEP of 8 cmH2O is moderate and would not explain this pattern on its own.`,
    },
    {
      id: 'q24',
      question: `A 34-year-old woman at 30 weeks' gestation is in the ICU with sepsis from an appendiceal abscess. She is ventilated and hypotensive while lying supine. Which immediate positional manoeuvre most helps her blood pressure?`,
      options: [
        `Left lateral tilt or manual displacement of the uterus to the left`,
        `Trendelenburg (head-down) position`,
        `Right lateral tilt`,
        `Prone positioning`,
        `Head-up position at 45 degrees`,
      ],
      correctAnswer: 0,
      explanation: `After about 20 weeks of gestation, the gravid uterus compresses the inferior vena cava and aorta in the supine position, reducing venous return and cardiac output. Left lateral tilt or manual displacement of the uterus to the left relieves this aortocaval compression. Right tilt worsens it. The head-down position does not relieve compression and impairs ventilation. Prone positioning is used for severe ARDS and needs special adaptation in pregnancy. A steep head-up position may reduce venous return further.`,
    },
    {
      id: 'q25',
      question: `Your hospital's four-bed ICU is full. A 40-year-old man with peritonitis from a perforated duodenal ulcer is now hypotensive on the ward despite fluid. Which action best reflects good critical care practice in this setting?`,
      options: [
        `Delay surgery until an ICU bed becomes available`,
        `Refer to another state and wait for a reply before treatment`,
        `Start antibiotics, resuscitate on the ward or in a high-dependency area, and proceed to source control, with senior triage of ICU beds`,
        `Discharge the least sick ICU patient at night without handover`,
        `Treat with antibiotics alone, as surgery is too risky without ICU`,
      ],
      correctAnswer: 2,
      explanation: `The interventions that most improve survival in surgical sepsis are inexpensive and do not need an ICU bed: prompt antibiotics, resuscitation with vasopressors where needed, and early source control. Senior clinicians should triage ICU beds openly and provide high-dependency care where possible. Delaying surgery allows continuing contamination. Referral without treatment wastes critical hours. Unplanned night-time discharge without handover increases readmission and ward mortality. A perforated ulcer with shock is unlikely to settle with antibiotics alone.`,
    },
  ],
};

export default article;
