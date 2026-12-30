import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Shock: Classification, Pathophysiology, Recognition and Management',
  overview: `Shock is the clinical expression of acute circulatory failure: a state in which the delivery of oxygen to the tissues is inadequate for their metabolic needs, or in which the cells cannot use the oxygen that is delivered. The result is cellular dysoxia, a switch to anaerobic metabolism, rising lactate and, if uncorrected, cell death, organ failure and death of the patient. Shock is not the same as hypotension. Many patients are in shock with a normal blood pressure because compensatory vasoconstriction and tachycardia hold the pressure up while the tissues starve; by the time the systolic pressure falls, a young adult may already have lost about a third of the circulating volume.

For the surgical resident, shock is the single most important physiological emergency. It is the final common pathway of exsanguinating trauma, typhoid and peptic ulcer perforation, strangulated bowel, major burns, necrotising soft tissue infection, postpartum haemorrhage, anastomotic leak and anaphylaxis to an antibiotic given on the ward. The examiner in the WACS and NPMCN Part I examinations expects you to define shock precisely, explain the oxygen delivery equation and the cellular consequences of hypoperfusion, classify shock by mechanism with the expected haemodynamic profile, recognise the early compensated phase at the bedside, interpret lactate and base deficit, and describe a structured, prioritised resuscitation for each type.

This lecture works from first principles (oxygen delivery and the determinants of blood pressure) through cellular and systemic pathophysiology to the four mechanistic classes of shock: hypovolaemic, cardiogenic, obstructive and distributive. It then covers clinical assessment, investigations and monitoring, fluid and vasoactive therapy, damage control resuscitation for haemorrhage, the modern definition and bundle management of septic shock, cardiogenic and obstructive shock, anaphylactic, neurogenic and adrenal shock, burn shock, special groups (children, older adults and pregnant women), complications and prognosis, and the realities of managing shock where blood, intensive care beds and monitoring are scarce, as they are in much of Nigeria and West Africa.`,
  learningObjectives: [
    'Define shock in terms of tissue oxygen delivery and utilisation, and explain why hypotension is a late and unreliable marker',
    'Derive and apply the oxygen delivery equation and the relationship MAP = cardiac output × systemic vascular resistance to explain each type of shock',
    'Describe the cellular, microcirculatory, neuroendocrine and inflammatory consequences of hypoperfusion and the stages of compensated, progressive and irreversible shock',
    'Classify shock into hypovolaemic, cardiogenic, obstructive and distributive types and predict the haemodynamic profile and bedside findings of each',
    'Grade haemorrhage using the ATLS classes and recognise early shock with the shock index, capillary refill, mental state, urine output, lactate and base deficit',
    'Plan an immediate, prioritised resuscitation including access, fluid choice, blood products, tranexamic acid, vasopressors and inotropes, with appropriate end points',
    'Apply damage control resuscitation principles, the Sepsis-3 definition and Surviving Sepsis Campaign bundle, and the specific treatments of cardiogenic, obstructive, anaphylactic, neurogenic, adrenal and burn shock',
    'Adapt the management of shock to children, older adults, pregnant women and resource-limited settings, including the lessons of the FEAST trial'
  ],
  sections: [
    {
      title: 'Definition, Concepts and Burden of Shock',
      content: `The modern consensus definition (European Society of Intensive Care Medicine task force, 2014) describes circulatory shock as a life-threatening, generalised form of acute circulatory failure associated with inadequate oxygen utilisation by the cells. The emphasis is on the cell, not the blood pressure. Older descriptions approached the same idea from other angles: Samuel Gross called shock a "rude unhinging of the machinery of life", and Alfred Blalock described it as a peripheral circulatory failure arising from a discrepancy between the size of the vascular bed and the volume of fluid within it.

Three ideas follow from this definition and recur throughout the lecture:

- **Shock is a perfusion problem, not a pressure problem.** Pressure is only one determinant of flow; a patient can have a normal blood pressure with critically low flow (compensated haemorrhage, cardiogenic shock with intense vasoconstriction) or a low pressure with high flow (early septic shock).
- **Shock is time dependent.** Cellular injury accumulates with the duration and depth of the oxygen debt. Early correction restores function; delayed correction may restore the blood pressure but not the organs.
- **Shock has a cause that must be treated.** Fluids and vasopressors buy time; the bleeding vessel must be controlled, the perforation closed, the abscess drained, the tamponade relieved or the coronary artery opened.`,
      subsections: [
        {
          title: 'Shock, hypotension and hypoperfusion',
          content: `Hypotension is usually defined as a systolic blood pressure below 90 mmHg, a mean arterial pressure (MAP) below 65 mmHg, or a fall of more than 40 mmHg from the patient's baseline. Hypoperfusion is the inadequate delivery of blood flow to an organ. The two overlap but are not identical. A hypertensive older patient whose usual systolic pressure is 170 mmHg may be profoundly hypoperfused at 110 mmHg, while a fit young man may lose 1,500 mL of blood and keep a normal systolic pressure through tachycardia and vasoconstriction. The clinical signs of hypoperfusion are seen through three "windows": the skin (cold, clammy, mottled, slow capillary refill), the kidney (oliguria below 0.5 mL/kg/h in adults) and the brain (anxiety, agitation, confusion, then reduced consciousness). Raised lactate is the biochemical window.`
        },
        {
          title: 'Global and Nigerian burden',
          content: `Shock is common in every emergency department and intensive care unit; septic shock is the most frequent type seen in intensive care worldwide, followed by cardiogenic and hypovolaemic shock. Haemorrhage is the leading cause of potentially preventable death after injury, and most haemorrhagic deaths occur within the first hours, many before the patient reaches hospital. Sepsis is recognised by the World Health Organization as a global health priority, with the greatest burden in low and middle income countries.

In Nigerian and wider West African surgical practice the common causes of shock reflect the local disease pattern. Road traffic injuries (including motorcycle crashes), gunshot and machete wounds, and farm and industrial injuries produce haemorrhagic shock. Typhoid ileal perforation, perforated peptic ulcer, strangulated hernia and late-presenting intestinal obstruction produce combined hypovolaemic and septic shock. Flame burns from petrol, kerosene and gas explosions produce burn shock, and fuel tanker disasters can produce many burn casualties at once. Obstetric haemorrhage remains a leading cause of maternal death, and necrotising soft tissue infections, diabetic foot sepsis and pyomyositis often present late with septic shock. Delayed presentation, transport over long distances, scarcity of blood and out-of-pocket payment for investigations and drugs all make shock more advanced at presentation. Precise local incidence and mortality figures vary between centres and should be taken from your own hospital audit rather than generalised.`
        }
      ]
    },
    {
      title: 'Physiology of Oxygen Delivery and Perfusion',
      content: `An understanding of shock rests on two relationships: the oxygen delivery equation, which tells you how much oxygen leaves the heart each minute, and the pressure–flow relationship, which tells you why blood pressure falls in some forms of shock and not in others.

**Arterial oxygen content (CaO2)** = (1.34 × Hb × SaO2) + (0.003 × PaO2), where Hb is in g/dL, SaO2 is a fraction and PaO2 is in mmHg; the result is in mL of oxygen per dL of blood. With a haemoglobin of 15 g/dL and full saturation, CaO2 is about 20 mL/dL. Almost all of this is carried by haemoglobin; dissolved oxygen contributes very little unless hyperbaric oxygen is given.

**Oxygen delivery (DO2)** = cardiac output × CaO2 × 10 (the factor converts dL to L); a normal adult with a cardiac output of 5 L/min delivers about 1,000 mL of oxygen per minute.

**Oxygen consumption (VO2)** is normally about 250 mL/min at rest, so the tissues extract only about 25% of what is delivered (the oxygen extraction ratio). Mixed venous oxygen saturation (SvO2) is therefore normally about 70–75%.

The equation shows that delivery can fail in three ways: the cardiac output falls (hypovolaemic, cardiogenic, obstructive shock), the haemoglobin falls (haemorrhage, severe anaemia) or the saturation falls (hypoxaemia). It also shows why giving oxygen to a patient who is already fully saturated adds little, whereas restoring cardiac output and haemoglobin adds a great deal.`,
      subsections: [
        {
          title: 'Supply dependency and critical DO2',
          content: `When DO2 falls, the tissues initially maintain VO2 by extracting more oxygen; SvO2 falls and the extraction ratio rises towards 60–70%. Below a threshold called the critical DO2, extraction cannot rise further, VO2 falls with every further fall in delivery (supply dependency), and anaerobic metabolism begins. This is the physiological moment at which shock becomes cellular dysoxia and lactate rises.

In distributive (especially septic) shock the picture is different. Blood flow is maldistributed at the level of the microcirculation, shunting past capillary beds, and mitochondria are directly injured so that cells cannot use the oxygen that arrives. SvO2 may therefore be normal or high even though the tissues are dysoxic, a pattern sometimes called cytopathic hypoxia. A normal SvO2 in a septic patient does not exclude shock.`
        },
        {
          title: 'Determinants of blood pressure',
          content: `Mean arterial pressure is the product of cardiac output and systemic vascular resistance: **MAP = CO × SVR** (ignoring the small contribution of central venous pressure). Cardiac output is heart rate × stroke volume, and stroke volume depends on preload (venous return and ventricular filling), contractility and afterload.

This single relationship explains the four classes of shock:

- Hypovolaemic shock: preload falls, stroke volume and CO fall, SVR rises to compensate.
- Cardiogenic shock: contractility falls, CO falls, SVR rises and filling pressures rise.
- Obstructive shock: filling or ejection is mechanically blocked, CO falls, SVR rises and venous pressures rise.
- Distributive shock: SVR falls; CO is often normal or high once volume is restored, but pressure and effective perfusion fall.

MAP is approximately diastolic pressure plus one third of the pulse pressure. Organ autoregulation (brain, kidney, heart) keeps flow roughly constant over a range of MAP, commonly quoted as about 60–150 mmHg in healthy people; below this range, flow becomes pressure dependent. Chronic hypertension shifts the curve to the right, which is why older hypertensive patients may need a higher MAP.`
        },
        {
          title: 'Venous return and the Starling curve',
          content: `About 70% of the blood volume sits in the venous system, much of it in the splanchnic veins, which act as a reservoir. Sympathetic venoconstriction mobilises this unstressed volume into the stressed circulation and is one of the first defences against haemorrhage. Venous return depends on the gradient between mean systemic filling pressure and right atrial pressure.

On the Frank–Starling curve, a patient on the steep (ascending) part is "fluid responsive": a fluid bolus raises stroke volume. A patient on the flat part is not; further fluid only raises filling pressures, causes tissue oedema and, in the lungs, pulmonary oedema. Only about half of haemodynamically unstable critically ill patients are fluid responsive, which is the reason for testing responsiveness rather than giving fluid blindly.`
        }
      ]
    },
    {
      title: 'Cellular and Systemic Pathophysiology',
      content: `Whatever the cause, inadequate oxygen at the cell sets off a predictable cascade. Understanding it explains the clinical signs, the value of lactate, the danger of delay and the injuries that appear only after resuscitation.`,
      subsections: [
        {
          title: 'The cell in shock',
          content: `- **Anaerobic glycolysis.** Without oxygen, pyruvate cannot enter the Krebs cycle; it is converted to lactate. Each glucose molecule yields 2 ATP instead of about 30–36, so energy supply collapses.
- **Pump failure.** The sodium–potassium ATPase fails, sodium and water enter the cell, potassium leaks out, and the cell swells. Calcium accumulates in the cytosol and mitochondria, activating phospholipases and proteases.
- **Acidosis.** Hydrolysis of ATP and lactate accumulation produce a metabolic acidosis, which depresses myocardial contractility and blunts the response to catecholamines.
- **Lysosomal and mitochondrial injury.** Lysosomal enzymes are released and mitochondria lose their membrane potential; apoptosis and necrosis follow.
- **Reperfusion injury.** When flow returns, reactive oxygen species, activated neutrophils and released intracellular contents injure tissue further. This is why organ failure may worsen after the blood pressure has been restored.`
        },
        {
          title: 'Neuroendocrine compensation',
          content: `Baroreceptors in the carotid sinus and aortic arch, and volume receptors in the atria, detect falling pressure and stretch. The responses are:

- **Sympathetic activation and adrenaline release**: tachycardia, increased contractility, arteriolar constriction in skin, gut and kidney, and venoconstriction that mobilises venous reservoir blood. This produces the cold, pale, sweaty skin and narrow pulse pressure of early shock.
- **Renin–angiotensin–aldosterone system**: angiotensin II causes vasoconstriction and aldosterone causes renal sodium and water retention.
- **Antidiuretic hormone (vasopressin)**: water retention and, at high levels, vasoconstriction. Vasopressin stores become depleted in prolonged septic shock, the rationale for adding exogenous vasopressin.
- **Cortisol and glucagon**: hyperglycaemia and mobilisation of substrate.
- **Transcapillary refill**: as capillary hydrostatic pressure falls, interstitial fluid moves into the vessels. This explains why the haemoglobin falls hours after a bleed, not immediately.

These mechanisms preserve flow to the brain and heart at the expense of skin, gut, muscle and kidney. The gut is particularly vulnerable: mucosal ischaemia may allow bacterial translocation and contributes to later organ failure.`
        },
        {
          title: 'Inflammation and the microcirculation',
          content: `Tissue injury releases damage-associated molecular patterns (DAMPs), and infection releases pathogen-associated molecular patterns (PAMPs) such as endotoxin. Both activate innate immune receptors and trigger cytokine release (tumour necrosis factor, interleukin 1, interleukin 6), complement and the coagulation cascade. The endothelium becomes activated, its glycocalyx is shed, capillaries leak and microthrombi form. Inducible nitric oxide synthase produces nitric oxide, causing vasodilatation that resists catecholamines.

The result is a systemic inflammatory state in which large-vessel pressure may be restored while the microcirculation remains heterogeneous, with some capillaries shut and others shunting. This is why persistent lactate elevation, mottling and organ dysfunction can coexist with a "normal" MAP.`
        },
        {
          title: 'Stages of shock',
          content: `| Stage | Physiology | Clinical picture |
| --- | --- | --- |
| Compensated (non-progressive) | Neuroendocrine reflexes maintain MAP and vital organ flow | Tachycardia, cool peripheries, narrow pulse pressure, anxiety, normal or near-normal BP, lactate may be rising |
| Decompensated (progressive) | Compensation fails; widespread hypoperfusion, acidosis, capillary leak | Hypotension, confusion, oliguria, rising lactate, metabolic acidosis, mottling |
| Irreversible (refractory) | Cellular necrosis and organ failure despite restoration of flow | Refractory hypotension, multiple organ failure, death despite therapy |

The boundary between progressive and irreversible shock is recognised only in retrospect. The practical lesson is that the clock starts at the injury or infection, not at the moment of hypotension.`
        },
        {
          title: 'The lethal triad and organ failure',
          content: `In haemorrhagic shock, **hypothermia, acidosis and coagulopathy** reinforce each other (the lethal triad). Cold slows clotting enzymes and platelet function; acidosis impairs the coagulation proteases; coagulopathy increases bleeding, which worsens shock, acidosis and hypothermia. Hypocalcaemia, caused by shock itself and by citrate in transfused blood, is now often added to make a "lethal diamond". Acute traumatic coagulopathy is present in a substantial proportion of severely injured patients on arrival, before any fluid is given, and is driven by tissue injury, shock and activation of protein C with hyperfibrinolysis.

Prolonged or repeated shock leads to multiple organ dysfunction syndrome: acute kidney injury, acute respiratory distress syndrome, ischaemic hepatitis, disseminated intravascular coagulation, ileus and stress ulceration, myocardial depression and encephalopathy. The number of failing organs is one of the strongest predictors of death.`
        }
      ]
    },
    {
      title: 'Classification of Shock',
      content: `The classification proposed by Weil and Shubin groups shock by mechanism into four types. Each type has a characteristic haemodynamic profile, and the classification is most useful at the bedside because it tells you what the heart, the vessels and the filling pressures are doing, and therefore what treatment is needed. In practice many patients have **mixed shock**: a patient with faecal peritonitis is hypovolaemic from third-space losses and vomiting, distributive from sepsis and may become cardiogenic from septic cardiomyopathy.

| Type | Cardiac output | SVR | Filling pressure (JVP/CVP) | SvO2 | Skin |
| --- | --- | --- | --- | --- | --- |
| Hypovolaemic | Low | High | Low | Low | Cold, pale |
| Cardiogenic | Low | High | High | Low | Cold, clammy |
| Obstructive | Low | High | High | Low | Cold, distended neck veins |
| Distributive (septic, resuscitated) | Normal or high | Low | Low or normal | Normal or high | Warm early, cold late |
| Neurogenic | Low or normal | Low | Low | Variable | Warm, with bradycardia |`,
      subsections: [
        {
          title: 'Hypovolaemic shock',
          content: `Loss of intravascular volume reduces venous return and preload.

- **Haemorrhagic**: trauma (external, chest, abdomen, pelvis, long bones, retroperitoneum), gastrointestinal bleeding, ruptured ectopic pregnancy, postpartum haemorrhage, ruptured aortic aneurysm, postoperative bleeding.
- **Non-haemorrhagic**: vomiting and diarrhoea (including cholera), intestinal obstruction with third-space sequestration, burns, pancreatitis, high-output fistulae, diabetic ketoacidosis and hyperosmolar states, heat illness.

The blood volume is about 70 mL/kg in adults, 80 mL/kg in children and about 90 mL/kg in neonates. A closed femoral shaft fracture can hide about 1–1.5 L, a pelvic fracture several litres, and each hemithorax can hold more than half the blood volume.`
        },
        {
          title: 'Cardiogenic shock',
          content: `Primary pump failure reduces cardiac output despite adequate filling.

- **Myocardial**: acute myocardial infarction (the commonest cause in high-income settings), myocarditis, peripartum cardiomyopathy, dilated cardiomyopathy, septic cardiomyopathy, myocardial contusion.
- **Mechanical**: acute mitral regurgitation from papillary muscle rupture, ventricular septal rupture, critical aortic stenosis, rheumatic valve disease with decompensation.
- **Arrhythmic**: ventricular tachycardia, complete heart block, fast atrial fibrillation.

Signs are those of low output with congestion: hypotension, cold peripheries, raised jugular venous pressure, a third heart sound, basal crackles and pulmonary oedema.`
        },
        {
          title: 'Obstructive shock',
          content: `A mechanical obstruction prevents the heart filling or emptying, even though the myocardium is normal.

- **Tension pneumothorax**: mediastinal shift and kinking of the great veins reduce venous return.
- **Cardiac tamponade**: pericardial fluid or blood prevents diastolic filling (penetrating chest trauma, malignant or tuberculous effusion, post-cardiac surgery).
- **Massive pulmonary embolism**: right ventricular outflow obstruction and acute right ventricular failure.
- **Others**: abdominal compartment syndrome compressing the inferior vena cava, severe dynamic hyperinflation in ventilated asthmatics, and aortocaval compression in late pregnancy.

The key bedside clue is shock with distended neck veins and clear lungs. Treatment is relief of the obstruction; fluids and vasopressors only buy minutes.`
        },
        {
          title: 'Distributive shock',
          content: `Loss of vascular tone causes relative hypovolaemia and maldistribution of flow.

- **Septic shock**: the commonest distributive cause by far.
- **Anaphylaxis**: IgE-mediated (or non-IgE) mast cell degranulation with vasodilatation, capillary leak and bronchospasm.
- **Neurogenic shock**: loss of sympathetic outflow after spinal cord injury, usually above T6.
- **Adrenal crisis**: cortisol deficiency, often unmasked by surgery or infection in a patient on long-term steroids.
- **Others**: drug overdose (vasodilators, anaesthetic agents including high spinal block), liver failure, and the systemic inflammatory response after major surgery or pancreatitis.`
        }
      ]
    },
    {
      title: 'Clinical Recognition and Assessment',
      content: `Recognition begins at the end of the bed and proceeds in the ABCDE order. The aim is to answer three questions in the first minutes: is this patient in shock, what type of shock is it, and what is the most likely cause that needs definitive treatment?

**History** should be brief and directed: mechanism of injury and time elapsed; vomiting, diarrhoea, melaena or haematemesis; fever, rigors and a possible source; chest pain or palpitations; drug exposure (antibiotics, contrast, anaesthetic agents); steroid use; pregnancy and last menstrual period; comorbidities such as heart disease and diabetes; and medicines such as beta-blockers, calcium channel blockers and anticoagulants.

**Examination** looks for the signs of hypoperfusion and the clues to type:

- **General**: anxiety, restlessness, confusion or drowsiness; pallor; sweating; air hunger.
- **Skin**: temperature gradient (cold knees and feet), mottling (the mottling score over the knee correlates with mortality in septic shock), capillary refill time longer than 3 seconds.
- **Pulse**: rate, volume and rhythm; thready in hypovolaemia, bounding in early sepsis, pulsus paradoxus in tamponade, slow in neurogenic shock and complete heart block.
- **Blood pressure**: systolic, diastolic and mean; pulse pressure narrows early in haemorrhage and widens in sepsis.
- **Neck veins**: flat in hypovolaemic and distributive shock, distended in cardiogenic and obstructive shock.
- **Respiratory**: tachypnoea is an early and underrated sign of metabolic acidosis; tracheal deviation and absent breath sounds suggest tension pneumothorax; crackles suggest pulmonary oedema.
- **Source search**: wounds, abdomen (peritonism, distension), pelvis, long bones, perineum, skin and soft tissues (crepitus, necrosis), surgical wounds and drains, lines and catheters.
- **Urine output**: insert a urinary catheter and measure hourly.`,
      subsections: [
        {
          title: 'ATLS classes of haemorrhage',
          content: `The Advanced Trauma Life Support classification estimates blood loss for a 70 kg adult. The 10th edition (2018) added base deficit and placed less emphasis on fixed heart rate thresholds, because real patients do not follow the table precisely.

| Parameter | Class I | Class II (mild) | Class III (moderate) | Class IV (severe) |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Under 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss (70 kg adult) | Under 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised (bradycardia is pre-terminal) |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to −2 | −2 to −6 | −6 to −10 | −10 or worse |
| Blood products | Monitor | Possible | Yes | Massive transfusion protocol |

Older editions gave heart rate bands of under 100, 100–120, 120–140 and over 140 beats per minute, which you will still see in examination questions. The key teaching point is unchanged: systolic pressure is usually maintained until about 30% of the blood volume is lost, so a normal blood pressure never excludes significant haemorrhage.`
        },
        {
          title: 'Shock index and other bedside tools',
          content: `The **shock index** is heart rate divided by systolic pressure. The normal value is about 0.5–0.7; a value of 1.0 or more suggests significant shock and is associated with need for transfusion and higher mortality, even when the individual values look acceptable. A patient with a pulse of 110/min and a systolic pressure of 100 mmHg has a shock index of 1.1 and deserves the same urgency as a hypotensive patient.

**Capillary refill time** is measured by pressing the fingertip or sternum for 5 seconds; a refill longer than 3 seconds suggests poor peripheral perfusion, though temperature and lighting affect it. In septic shock, the ANDROMEDA-SHOCK trial showed that targeting normal capillary refill was a reasonable alternative to targeting lactate clearance.

The **ABC (Assessment of Blood Consumption) score** predicts need for massive transfusion in trauma: one point each for penetrating mechanism, systolic pressure 90 mmHg or less, heart rate 120/min or more, and a positive FAST scan. A score of 2 or more predicts massive transfusion.`
        },
        {
          title: 'Pitfalls in recognition',
          content: `- **Beta-blockers, calcium channel blockers and pacemakers** blunt tachycardia.
- **Older adults** have stiff vessels and limited cardiac reserve; a "normal" pressure may be hypotension for them.
- **Athletes and young adults** compensate for a long time, then collapse suddenly.
- **Pregnancy** increases blood volume, so a woman may lose 30–35% of her volume before her blood pressure falls; fetal distress may be the first sign.
- **Hypothermia** and **raised intracranial pressure** alter heart rate independently.
- **Relative bradycardia** occurs in some patients with intraperitoneal haemorrhage (vagal response) and in neurogenic shock.
- **Pain, fear and alcohol** cause tachycardia without shock; never assume this until shock is excluded.
- **Haemoglobin is normal early** after haemorrhage because whole blood is lost; it falls only after transcapillary refill and crystalloid infusion.`
        }
      ]
    },
    {
      title: 'Investigations, Monitoring and Their Interpretation',
      content: `Investigations must not delay resuscitation; draw blood when the first cannula goes in and run the treatment in parallel. The core set in any shocked surgical patient is full blood count, group and crossmatch, urea, electrolytes and creatinine, glucose, coagulation screen (prothrombin time, activated partial thromboplastin time, fibrinogen), arterial or venous blood gas with lactate, and a pregnancy test in women of reproductive age. Blood cultures (two sets) are taken before antibiotics whenever sepsis is possible, but antibiotics must not be delayed to obtain them.`,
      subsections: [
        {
          title: 'Lactate and base deficit',
          content: `Serum lactate above 2 mmol/L indicates hyperlactataemia; above 4 mmol/L is strongly associated with mortality and, in sepsis, triggers aggressive resuscitation. Lactate is a marker of stress and hypoperfusion, but it is not purely a marker of anaerobic metabolism: adrenaline infusion (beta-2 stimulation of glycolysis), liver failure, metformin, seizures, thiamine deficiency and severe asthma treated with salbutamol also raise it. A falling lactate over 2–6 hours is a sign that resuscitation is working. Surviving Sepsis Campaign guidance suggests using lactate to guide resuscitation where it is available.

Base deficit, from the blood gas, reflects the metabolic component of acidosis. In trauma it correlates with blood loss, transfusion need and mortality, and it is included in the ATLS 10th edition classification. A base deficit worse than −6 mmol/L in an injured patient should prompt a search for ongoing bleeding. Hyperchloraemia from large volumes of 0.9% saline also worsens the base deficit, a non-shock cause to remember.`
        },
        {
          title: 'Imaging and point-of-care ultrasound',
          content: `Bedside ultrasound has transformed the assessment of shock, and is increasingly available in Nigerian emergency departments.

- **eFAST** (extended focused assessment with sonography for trauma) detects free fluid in the peritoneum (hepatorenal pouch, splenorenal recess, pelvis), pericardial effusion and pneumothorax.
- **RUSH protocol** (Rapid Ultrasound in Shock) examines the "pump" (contractility, pericardial effusion, right ventricular dilatation), the "tank" (inferior vena cava size and collapse, free fluid, lung B-lines) and the "pipes" (abdominal aortic aneurysm, deep vein thrombosis).
- **Chest X-ray** shows haemothorax, pneumothorax, pulmonary oedema, widened mediastinum and free gas under the diaphragm.
- **Pelvic X-ray** in blunt trauma identifies an unstable pelvic fracture that needs a binder.
- **CT** is reserved for patients who are stable or who have responded to resuscitation; "the CT scanner is the doughnut of death" for the unstable trauma patient.

A small, collapsing inferior vena cava suggests hypovolaemia; a plethoric non-collapsing one suggests obstructive or cardiogenic shock, though ventilation and raised abdominal pressure confound it.`
        },
        {
          title: 'Cardiac, infection and other tests',
          content: `- **ECG and troponin**: ischaemia, infarction, arrhythmia, right heart strain (S1Q3T3, right bundle branch block) in pulmonary embolism, low voltage and electrical alternans in tamponade.
- **Echocardiography**: ventricular function, regional wall motion abnormality, valve lesions, pericardial effusion with diastolic collapse of the right ventricle.
- **Infection markers**: white cell count, C-reactive protein and procalcitonin support the diagnosis of bacterial sepsis but never replace clinical judgement or delay antibiotics.
- **Source cultures**: urine, sputum, wound swabs, pus, ascitic or pleural fluid, aspirated before antibiotics if this causes no delay.
- **Coagulation**: viscoelastic testing (thromboelastography or rotational thromboelastometry), where available, guides targeted replacement of fibrinogen, plasma and platelets.
- **Cortisol**: a random cortisol drawn before hydrocortisone is useful if adrenal insufficiency is suspected, but treatment must not wait for the result.`
        },
        {
          title: 'Haemodynamic monitoring and fluid responsiveness',
          content: `All shocked patients need continuous ECG, pulse oximetry, frequent blood pressure, respiratory rate, temperature and hourly urine output. An arterial line is recommended for patients on vasopressors. A central venous catheter allows vasopressor infusion and central venous oxygen saturation (ScvO2) measurement, but peripheral vasopressors are acceptable while it is being placed.

**Central venous pressure (CVP)** is a poor predictor of fluid responsiveness and should not be used alone to decide whether to give fluid. Trends and very high or very low values carry more meaning than single readings.

**Dynamic tests** predict whether stroke volume will rise with fluid:

- **Passive leg raise**: lifting the legs to 45 degrees from the semi-recumbent position transfers about 300 mL of venous blood to the heart; a rise in stroke volume or cardiac output of 10% or more predicts fluid responsiveness. Blood pressure alone is an insensitive surrogate.
- **Pulse pressure variation**: more than about 12–13% variation in a patient on controlled mechanical ventilation in sinus rhythm suggests responsiveness.
- **Fluid challenge**: a defined bolus (for example 250–500 mL crystalloid over 10–15 minutes in adults) with reassessment of predefined end points.

**ScvO2** below 70% suggests inadequate delivery relative to demand. The early goal-directed therapy protocol that targeted CVP and ScvO2 (Rivers, 2001) was not shown to be better than usual care in the later ProCESS, ARISE and ProMISe trials, and protocolised targeting of these numbers is no longer recommended.`
        }
      ]
    },
    {
      title: 'General Principles of Resuscitation',
      content: `Resuscitation proceeds in parallel, not in sequence: one person manages the airway, another obtains access and bloods, a third controls bleeding, and the leader keeps the overview and makes decisions. Weil's "VIP" mnemonic (Ventilate, Infuse, Pump) is a useful shorthand. The general steps are:

1. Call for help early and assign roles.
2. Airway and breathing: high-flow oxygen by non-rebreathing mask; intubate for airway compromise, failing ventilation or depressed consciousness, remembering that induction agents and positive pressure ventilation can precipitate cardiac arrest in hypovolaemic patients (resuscitate first, use reduced induction doses and have a vasopressor drawn up).
3. Circulation: stop external bleeding with direct pressure, packing or a tourniquet; splint fractures; apply a pelvic binder for suspected pelvic bleeding.
4. Access: two large-bore (14–16 gauge) peripheral cannulae in the antecubital fossae; flow is proportional to the fourth power of the radius and inversely proportional to length (Poiseuille), so short wide cannulae beat central lines for volume. If cannulation fails within about 90 seconds, use intraosseous access (proximal tibia, distal femur, proximal humerus) or a venous cutdown at the long saphenous vein anterior to the medial malleolus.
5. Fluids or blood according to the type of shock, given as boluses with reassessment.
6. Vasoactive drugs when hypotension persists despite adequate volume, or immediately in life-threatening hypotension while volume is given.
7. Identify and treat the cause: theatre, interventional radiology, antibiotics and source control, decompression, thrombolysis or revascularisation.
8. Monitor end points and re-examine repeatedly.`,
      subsections: [
        {
          title: 'Choice of fluid',
          content: `| Fluid | Key features | Place in shock |
| --- | --- | --- |
| Balanced crystalloid (Hartmann's, Ringer's lactate, Plasma-Lyte) | Near-physiological chloride; lactate is metabolised by the liver | First choice for most adults; recommended over saline in sepsis |
| 0.9% sodium chloride | Chloride 154 mmol/L; large volumes cause hyperchloraemic acidosis | Acceptable when balanced fluids are unavailable; preferred in severe hyponatraemia and traumatic brain injury |
| Albumin (4–5%) | Colloid; expensive | May be added in sepsis when large volumes of crystalloid are needed |
| Hydroxyethyl starch | Synthetic colloid | Avoid: more renal replacement therapy (CHEST) and higher mortality (6S) in critically ill and septic patients |
| Dextrose solutions | Distribute to total body water | Not resuscitation fluids |
| Blood and blood products | Restore oxygen carrying capacity and clotting | Fluid of choice in haemorrhagic shock |

The SMART trial (2018) found balanced crystalloids slightly reduced the composite of death, new dialysis and persistent renal dysfunction compared with saline in critically ill adults. The practical message is to use a balanced solution where possible, avoid starches, and replace blood loss with blood.`
        },
        {
          title: 'Resuscitation end points',
          content: `No single number defines adequate resuscitation. Combine several:

- MAP of at least 65 mmHg in most patients (higher in chronic hypertension; lower, temporarily, in uncontrolled haemorrhage).
- Urine output of at least 0.5 mL/kg/h in adults (1 mL/kg/h in children, about 2 mL/kg/h in infants).
- Improving mental state.
- Capillary refill of 3 seconds or less and warming peripheries.
- Falling lactate and improving base deficit.
- Heart rate trending down.

Resuscitation has phases, often summarised as salvage, optimisation, stabilisation and de-escalation. Early, adequate volume saves life; late, unnecessary volume causes oedema, abdominal compartment syndrome, ileus, wound breakdown and respiratory failure. A positive fluid balance after the first days is associated with worse outcomes, so once perfusion is restored the aim shifts to neutral or negative balance.`
        },
        {
          title: 'Vasopressors and inotropes',
          content: `Vasopressors raise SVR; inotropes raise contractility. Doses below are typical adult infusion ranges; titrate to effect and follow local protocols, since units and concentrations vary.

| Drug | Main receptor action | Typical dose range | Main uses and cautions |
| --- | --- | --- | --- |
| Noradrenaline (norepinephrine) | Alpha-1 more than beta-1 | 0.05–0.5 µg/kg/min, higher in refractory shock | First-line vasopressor in septic shock and most other shock; may be started peripherally through a good cannula |
| Adrenaline (epinephrine) | Beta-1, beta-2 and alpha-1 | 0.05–0.5 µg/kg/min infusion | Anaphylaxis (IM first), second agent in septic shock, cardiac arrest; raises lactate, causes tachyarrhythmia |
| Vasopressin | V1 receptors | Fixed dose up to 0.03 units/min | Added to noradrenaline in septic shock to spare catecholamine |
| Dobutamine | Beta-1 more than beta-2 | 2.5–20 µg/kg/min | Low cardiac output with adequate filling (cardiogenic, septic myocardial depression); may cause hypotension and tachycardia |
| Dopamine | Dose-dependent dopaminergic, beta and alpha | Not recommended routinely | More arrhythmias than noradrenaline (SOAP II); no renal protection |
| Phenylephrine | Pure alpha-1 | Bolus or infusion | Short-term use, e.g. spinal anaesthesia hypotension; may reduce cardiac output |
| Milrinone | Phosphodiesterase-3 inhibitor | Specialist use | Inodilator for cardiogenic shock; causes hypotension, accumulates in renal failure |

Vasopressors are not a substitute for volume in hypovolaemia; squeezing an empty circulation worsens tissue ischaemia. Equally, persistent profound hypotension should not wait for fluids to finish: start noradrenaline early when the diastolic pressure is very low or the MAP is life-threatening.`
        }
      ]
    },
    {
      title: 'Haemorrhagic Shock and Damage Control Resuscitation',
      content: `Haemorrhagic shock is the type most often managed by surgeons. The modern approach, **damage control resuscitation**, has replaced the old practice of giving 2 L of crystalloid to every hypotensive trauma patient. Its components are rapid control of bleeding, permissive hypotension until control is achieved, limiting crystalloid, early balanced blood product transfusion, early tranexamic acid, prevention of hypothermia and correction of hypocalcaemia and acidosis.

The response to an initial bolus classifies patients and guides the decision about operation:

| Response | Findings | Implication |
| --- | --- | --- |
| Rapid responder | Vital signs normalise and stay normal | Small loss, bleeding stopped; type-specific blood on standby; investigate |
| Transient responder | Initial improvement, then deterioration | Ongoing bleeding; blood products, early surgical or angiographic control |
| Minimal or no responder | No improvement | Exsanguinating haemorrhage or non-haemorrhagic cause; immediate operation, massive transfusion; exclude tension pneumothorax, tamponade |`,
      subsections: [
        {
          title: 'Permissive hypotension',
          content: `Before the bleeding is controlled, raising the blood pressure to normal increases bleeding by dislodging clots and diluting clotting factors. The landmark trial by Bickell and colleagues (1994) showed better survival in patients with penetrating torso injuries whose fluid resuscitation was delayed until operation. Current European trauma guidance suggests a target systolic pressure of 80–90 mmHg (MAP 50–60 mmHg) until major bleeding is controlled, in patients without traumatic brain injury.

Permissive hypotension is a short bridge to haemostasis, not a destination. It is contraindicated in traumatic brain injury and spinal cord injury, where a MAP of at least 80 mmHg is recommended to maintain cerebral perfusion. It should be used cautiously in older adults with chronic hypertension and in pregnancy.`
        },
        {
          title: 'Blood products and massive transfusion',
          content: `Massive transfusion is commonly defined as 10 or more units of red cells in 24 hours, or more than 4 units in 1 hour, or replacement of half the blood volume within 3 hours. A massive transfusion protocol (MTP) lets the blood bank release products in fixed packs without waiting for laboratory results.

- **Ratios**: the PROPPR trial (2015) compared plasma:platelets:red cells of 1:1:1 with 1:1:2. There was no significant difference in 24-hour or 30-day mortality, but more patients in the 1:1:1 group achieved haemostasis and fewer died of exsanguination in the first 24 hours. Most protocols now target a ratio between 1:1:1 and 1:1:2.
- **Uncrossmatched blood**: O-negative for women of childbearing age and children; O-positive acceptable for adult men. Switch to type-specific then fully crossmatched blood as soon as possible.
- **Fresh whole blood**: where component therapy is limited, fresh whole blood from screened donors provides red cells, plasma and functional platelets together and is widely used in military and low-resource settings.
- **Fibrinogen**: maintain above about 1.5–2 g/L with cryoprecipitate or fibrinogen concentrate.
- **Calcium**: citrate in stored blood chelates ionised calcium; check ionised calcium and give calcium chloride or gluconate to keep it in the normal range.
- **Warming**: all fluids and blood through a warmer; warm the room, cover the patient, and use forced-air warming.

Once haemostasis is achieved, switch to a restrictive strategy. For stable patients (including upper gastrointestinal bleeding) a haemoglobin threshold of 7 g/dL is supported by trials, with 8 g/dL often used in cardiac disease.`
        },
        {
          title: 'Tranexamic acid',
          content: `Tranexamic acid is an antifibrinolytic that blocks the lysine-binding sites on plasminogen. In the CRASH-2 trial (2010) of more than 20,000 trauma patients with, or at risk of, significant bleeding, tranexamic acid reduced all-cause mortality and death due to bleeding. Benefit was greatest when given within 1 hour and was still present up to 3 hours; given after 3 hours, it appeared to increase death from bleeding.

**Adult trauma dose**: 1 g intravenously over 10 minutes, then 1 g infused over 8 hours, started within 3 hours of injury. The WOMAN trial (2017) showed that tranexamic acid (1 g intravenously, repeated once if bleeding continues) reduced death from bleeding in postpartum haemorrhage when given within 3 hours of birth. CRASH-3 (2019) suggested benefit in mild to moderate traumatic brain injury when given early. Tranexamic acid is cheap, heat-stable and on the WHO essential medicines list, which makes it particularly valuable in Nigerian practice.`
        },
        {
          title: 'Damage control surgery',
          content: `In the exsanguinating patient with physiological exhaustion (hypothermia, acidosis, coagulopathy), a long definitive operation kills. Damage control surgery is a staged approach:

1. Abbreviated laparotomy or thoracotomy: control haemorrhage (packing, ligation, shunting of major vessels), control contamination (stapling or tying off bowel ends without anastomosis), and temporary abdominal closure.
2. Resuscitation in intensive care or a high-dependency area: rewarm, correct coagulopathy, acidosis and hypocalcaemia, and optimise ventilation over about 24–48 hours.
3. Planned re-operation: remove packs, perform definitive repairs and anastomoses, and close the abdomen when possible.

Triggers for choosing damage control include a temperature below about 35 °C, pH below about 7.2, established coagulopathy, the need for massive transfusion and injuries that cannot be repaired quickly. Adjuncts include pelvic packing and external fixation for pelvic bleeding, angioembolisation and, in specialised centres, resuscitative endovascular balloon occlusion of the aorta.`
        },
        {
          title: 'Non-traumatic haemorrhage',
          content: `The same principles apply to upper gastrointestinal bleeding, ruptured ectopic pregnancy and postpartum haemorrhage. In upper gastrointestinal bleeding, resuscitate, risk-stratify (Glasgow–Blatchford score before endoscopy, Rockall score after), give a restrictive transfusion strategy once stable, and arrange endoscopic haemostasis within 24 hours, or urgently if unstable. In variceal bleeding add terlipressin and prophylactic antibiotics. Ruptured ectopic pregnancy with shock needs immediate laparotomy; do not delay for ultrasound once the clinical diagnosis is made. In postpartum haemorrhage, work through the "four Ts" (tone, trauma, tissue, thrombin): uterine massage, oxytocics, tranexamic acid, examination for tears and retained products, and escalation to balloon tamponade or surgery.`
        }
      ]
    },
    {
      title: 'Sepsis and Septic Shock',
      content: `Sepsis is the commonest cause of distributive shock and a frequent cause of death on surgical wards, often after delayed recognition of an anastomotic leak, intra-abdominal collection, necrotising infection or hospital-acquired pneumonia.

**Sepsis-3 definitions (2016)**:

- **Sepsis** is life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is identified as an acute increase in the Sequential Organ Failure Assessment (SOFA) score of 2 points or more.
- **Septic shock** is a subset of sepsis with profound circulatory, cellular and metabolic abnormalities, identified clinically by a vasopressor requirement to maintain a MAP of 65 mmHg or more **and** a serum lactate above 2 mmol/L despite adequate fluid resuscitation. Hospital mortality is over 40%.

The older SIRS criteria (temperature, heart rate, respiratory rate, white cell count) are sensitive but non-specific and are no longer part of the definition. The quick SOFA (respiratory rate 22/min or more, altered mentation, systolic pressure 100 mmHg or less) identifies patients at higher risk of death, but the 2021 Surviving Sepsis Campaign guidelines recommend against using qSOFA alone as a screening tool compared with SIRS, NEWS or MEWS.`,
      subsections: [
        {
          title: 'The first hour',
          content: `The Surviving Sepsis Campaign "hour-1 bundle" groups the actions to begin immediately when sepsis or septic shock is recognised:

1. Measure lactate and remeasure if the initial value is above 2 mmol/L.
2. Obtain blood cultures before antibiotics, without delaying them.
3. Give broad-spectrum antibiotics.
4. Begin rapid crystalloid infusion (30 mL/kg) for hypotension or lactate of 4 mmol/L or more.
5. Start vasopressors if hypotension persists during or after fluid, to keep MAP at 65 mmHg or more.

The 2021 guidelines recommend antimicrobials within 1 hour for possible septic shock or high likelihood of sepsis, and suggest at least 30 mL/kg of intravenous crystalloid within the first 3 hours for sepsis-induced hypoperfusion (a weak recommendation based on low-quality evidence). After the initial volume, further fluid should be guided by dynamic measures, capillary refill and lactate. The 30 mL/kg target is a starting point, not a rule to be applied to a patient with heart failure or a patient who is already overloaded.`
        },
        {
          title: 'Vasopressors and steroids in septic shock',
          content: `- **Noradrenaline** is the first-line vasopressor. Peripheral administration through a well-sited proximal cannula is acceptable to avoid delay while central access is obtained.
- **Vasopressin** is added (rather than escalating noradrenaline further) when noradrenaline reaches about 0.25–0.5 µg/kg/min.
- **Adrenaline** is suggested if the MAP remains inadequate despite noradrenaline and vasopressin.
- **Dobutamine** or adrenaline is suggested for septic cardiomyopathy with persistent hypoperfusion despite adequate volume and pressure.
- **Dopamine** is not recommended because it causes more arrhythmias.
- **Hydrocortisone** 200 mg/day (as 50 mg intravenously 6-hourly or a continuous infusion) is suggested for patients needing ongoing vasopressor therapy, typically noradrenaline of 0.25 µg/kg/min or more for at least 4 hours. Steroids hasten reversal of shock; their effect on mortality is less certain.

The target MAP is 65 mmHg. The SEPSISPAM trial (2014) found no overall survival benefit from targeting 80–85 mmHg, although chronically hypertensive patients needed less renal replacement therapy at the higher target.`
        },
        {
          title: 'Antimicrobials and source control',
          content: `Empirical antibiotics should cover the likely organisms for the suspected source and reflect local resistance patterns; in many Nigerian hospitals extended-spectrum beta-lactamase-producing Gram-negative bacteria are common in hospital-acquired infection. Intra-abdominal sepsis needs Gram-negative and anaerobic cover, necrotising soft tissue infection needs broad cover including streptococci, staphylococci, Gram-negatives and anaerobes (clindamycin is often added for its anti-toxin effect), and hospital-acquired infection needs agents active against resistant organisms. De-escalate once cultures return.

**Source control** is the surgeon's contribution and is often the decisive treatment. It should be achieved as soon as medically and logistically practical; earlier guidance suggested within 6–12 hours of diagnosis, and for necrotising soft tissue infection or perforation it should be sooner:

- Laparotomy for perforation (typhoid, peptic, colonic), anastomotic leak or ischaemic bowel.
- Debridement of necrotising fasciitis and Fournier's gangrene, repeated every 24–48 hours until healthy tissue remains.
- Drainage of abscesses (percutaneous or open), empyema and pyomyositis.
- Removal of infected lines, catheters and implants.
- Amputation for a gas gangrenous or septic diabetic limb when salvage is impossible.

Resuscitate the patient to the point at which anaesthesia is survivable, but do not wait for full haemodynamic normality: in uncontrolled sepsis, the patient will not stabilise until the source is removed.`
        },
        {
          title: 'Supportive care in sepsis',
          content: `Supportive measures include lung-protective ventilation (tidal volume about 6 mL/kg predicted body weight) for ARDS, glucose control (start insulin when glucose is 10 mmol/L or more, targeting 8–10 mmol/L), venous thromboembolism prophylaxis, stress ulcer prophylaxis in patients with risk factors, early enteral nutrition where possible, and renal replacement therapy for standard indications. Sodium bicarbonate is not recommended to treat hypoperfusion-related lactic acidaemia simply to improve haemodynamics; the 2021 guidelines suggest it only for severe metabolic acidaemia (pH 7.2 or lower) with moderate to severe acute kidney injury. Fluid balance should be reviewed daily, with de-resuscitation once shock has resolved.`
        }
      ]
    },
    {
      title: 'Cardiogenic and Obstructive Shock',
      content: `Cardiogenic and obstructive shock share the bedside picture of low output with high venous pressures, but their treatments differ completely: the first needs support of a failing pump, the second needs a needle, a drain, a knife or a thrombolytic. Surgeons meet cardiogenic shock in the perioperative period (myocardial infarction after major surgery, arrhythmias, septic cardiomyopathy) and obstructive shock in trauma and after thoracic and cardiac surgery.`,
      subsections: [
        {
          title: 'Cardiogenic shock',
          content: `Cardiogenic shock is defined as sustained hypotension (systolic below 90 mmHg for 30 minutes or need for vasopressors) with evidence of hypoperfusion and elevated filling pressures due to cardiac dysfunction. The Society for Cardiovascular Angiography and Interventions (SCAI) stages describe severity: A (at risk), B (beginning, hypotension or tachycardia without hypoperfusion), C (classic, hypoperfusion requiring intervention), D (deteriorating despite initial therapy) and E (extremis, cardiac arrest or near-arrest).

Management principles:

- Diagnose the cause quickly: ECG, troponin and echocardiography.
- **Early revascularisation** for acute myocardial infarction. The SHOCK trial (1999) showed improved 6-month and long-term survival with emergency revascularisation compared with initial medical stabilisation.
- Avoid fluid overload; give a small cautious bolus only if there is no pulmonary congestion and the patient may be underfilled (for example right ventricular infarction, which is preload dependent).
- **Noradrenaline** to restore perfusion pressure, with **dobutamine** for low output.
- Treat arrhythmias (synchronised cardioversion for unstable tachyarrhythmias, pacing for complete heart block).
- Mechanical support (intra-aortic balloon pump, ventricular assist devices) in specialist centres; routine balloon pumping did not improve survival in the IABP-SHOCK II trial.
- Urgent surgical repair for papillary muscle or septal rupture.`
        },
        {
          title: 'Tension pneumothorax',
          content: `Tension pneumothorax is a clinical diagnosis: respiratory distress, tachycardia, hypotension, distended neck veins, absent breath sounds and hyper-resonance on the affected side, with tracheal deviation as a late sign. It must be treated before an X-ray is taken. The ATLS 10th edition recommends needle decompression at the fourth or fifth intercostal space just anterior to the mid-axillary line in adults (because the chest wall is thinner there than in the second intercostal space), and the second intercostal space in the mid-clavicular line in children. Finger thoracostomy is an alternative in experienced hands, particularly in ventilated patients. Definitive treatment is an intercostal chest drain in the fourth or fifth intercostal space, in the safe triangle, after decompression.`
        },
        {
          title: 'Cardiac tamponade',
          content: `Tamponade follows penetrating injury to the heart (especially a stab wound in the "cardiac box"), blunt trauma, malignant or tuberculous pericardial effusion (an important cause in West Africa) and cardiac surgery. **Beck's triad** (hypotension, raised jugular venous pressure and muffled heart sounds) is present in a minority. **Pulsus paradoxus**, a fall in systolic pressure of more than 10 mmHg during inspiration, and **Kussmaul's sign** (listed by ATLS, though more typical of constrictive pericarditis) support the diagnosis. Ultrasound shows pericardial fluid with diastolic collapse of the right atrium and ventricle.

In trauma, the definitive treatment is surgical: emergency thoracotomy or sternotomy with pericardiotomy and repair of the cardiac wound. Pericardiocentesis is a temporising measure when surgery is not immediately available, and is the usual treatment for medical effusions. A small volume of fluid may support filling briefly while preparations are made.`
        },
        {
          title: 'Massive pulmonary embolism',
          content: `High-risk (massive) pulmonary embolism presents with shock or sustained hypotension, often in a postoperative, immobilised, pregnant or post-partum patient, or after lower limb trauma. Findings include sudden dyspnoea, hypoxaemia, raised neck veins, right ventricular dilatation on echocardiography, and right heart strain on the ECG. Systemic thrombolysis (for example alteplase 100 mg intravenously over 2 hours, according to European Society of Cardiology guidance) is indicated unless contraindicated; the ESC lists major surgery, trauma or head injury within the previous 3 weeks as an absolute contraindication, and in that situation surgical embolectomy or catheter-directed therapy is considered where available. Give anticoagulation with unfractionated heparin, avoid large fluid boluses that distend the failing right ventricle, and support pressure with noradrenaline.`
        },
        {
          title: 'Abdominal compartment syndrome',
          content: `Intra-abdominal hypertension follows massive resuscitation, abdominal packing, bowel oedema, ileus, burns and tight abdominal closure. Abdominal compartment syndrome is a sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction. Raised pressure compresses the inferior vena cava, reducing venous return, and splints the diaphragm, causing high airway pressures and oliguria. Measure bladder pressure through the urinary catheter; treat with nasogastric and rectal decompression, sedation and paralysis, drainage of ascites, fluid restriction and, if these fail, decompressive laparotomy.`
        }
      ]
    },
    {
      title: 'Anaphylactic, Neurogenic, Adrenal and Burn Shock',
      content: `These four forms of shock are less common than sepsis or haemorrhage but are rapidly fatal if missed, and each has a specific treatment. All are encountered by surgical residents: anaphylaxis to antibiotics, muscle relaxants, latex and contrast; neurogenic shock in spinal injury; adrenal crisis in steroid-treated patients undergoing surgery; and burn shock, which combines hypovolaemic, distributive and cardiogenic elements.`,
      subsections: [
        {
          title: 'Anaphylaxis',
          content: `Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction characterised by rapidly developing airway, breathing or circulation problems, usually with skin or mucosal changes (urticaria, flushing, angioedema). Skin features are absent in some cases, particularly in perioperative anaphylaxis where the patient is draped. Common surgical triggers are beta-lactam antibiotics, neuromuscular blocking agents, chlorhexidine, latex, intravenous contrast and blood products.

Management, following the Resuscitation Council UK 2021 guideline:

1. Stop the trigger, call for help, lie the patient flat with legs raised (sitting up if breathing is the main problem).
2. Give **intramuscular adrenaline** 1 mg/mL (1:1,000) into the anterolateral thigh: adults and children over 12 years 500 micrograms (0.5 mL); children 6–12 years 300 micrograms (0.3 mL); children 6 months to 6 years 150 micrograms (0.15 mL); infants under 6 months 100–150 micrograms. Repeat after 5 minutes if there is no improvement.
3. High-flow oxygen, airway support and early intubation for progressing airway oedema.
4. Intravenous fluid bolus (adults 500–1,000 mL crystalloid; children 10 mL/kg), repeated as needed.
5. Refractory anaphylaxis (no improvement after two IM doses): adrenaline infusion under expert guidance.
6. Antihistamines and steroids are not first-line and must never delay adrenaline. Take mast cell tryptase samples, observe for biphasic reactions, report the reaction and refer for allergy testing.

Intravenous adrenaline boluses are dangerous outside the cardiac arrest and specialist anaesthetic setting because of arrhythmias and severe hypertension.`
        },
        {
          title: 'Neurogenic shock versus spinal shock',
          content: `**Neurogenic shock** is a haemodynamic syndrome: injury to the cervical or high thoracic spinal cord (usually above T6) interrupts sympathetic outflow, causing vasodilatation and, with injury above T1–T4 (the cardioaccelerator fibres), bradycardia. The patient is hypotensive, bradycardic and warm and dry peripherally. **Spinal shock** is a neurological phenomenon: temporary loss of all reflexes and flaccidity below the level of injury, which may last days to weeks. The two often coexist but are different.

Management: always assume and exclude haemorrhage first, since injured patients with cord injury commonly have other bleeding injuries; give cautious fluid, then vasopressors (noradrenaline, or a drug with beta effect where bradycardia is marked); atropine for symptomatic bradycardia; maintain spinal precautions; and aim for a MAP of about 85–90 mmHg for the first days to protect cord perfusion, as suggested by spinal injury guidelines. Avoid excess fluid, which causes pulmonary oedema in these patients.`
        },
        {
          title: 'Adrenal crisis',
          content: `Adrenal crisis should be suspected in any patient with unexplained, fluid- and vasopressor-resistant hypotension, especially one on long-term corticosteroids (at physiological or supraphysiological doses for weeks), with known Addison's disease, or with hyponatraemia, hyperkalaemia and hypoglycaemia. Tuberculosis of the adrenals and HIV-related adrenal disease are relevant causes in our setting, and abrupt steroid withdrawal before surgery is a classic precipitant.

Treatment: take blood for cortisol if this causes no delay, then give **hydrocortisone 100 mg intravenously or intramuscularly** immediately, followed by 200 mg over 24 hours (as an infusion or 50 mg 6-hourly), with fluid resuscitation and correction of glucose. Patients on long-term steroids need perioperative "stress dose" cover according to the size of the operation.`
        },
        {
          title: 'Burn shock: pathophysiology',
          content: `Major burns (generally more than 15% total body surface area in adults and more than 10% in children) cause a distinct form of shock that combines hypovolaemia, distributive and cardiogenic elements. Heat injury releases inflammatory mediators that make capillaries throughout the body, not only in the burn, leak protein-rich fluid. Plasma volume falls most rapidly in the first 8–12 hours and capillary integrity begins to recover after about 24 hours. Myocardial depression and raised SVR add to the low output. Burn shock is the plastic surgeon's shock, and errors in either direction are common.`
        },
        {
          title: 'Fluid formulae',
          content: `The unit protocol is the **ATLS 10th edition** rate, which gives the crystalloid volume (Ringer's lactate or Hartmann's) for the first 24 hours: **2 mL × body weight (kg) × %TBSA** for adults with thermal burns, **3 mL** for children under 14 (or 30 kg or less when the age is unknown) and **4 mL** for high-voltage electrical injury, half given in the first 8 hours from the time of the burn (not from arrival) and the rest over the next 16 hours. Superficial (erythema-only) burns are excluded from the %TBSA. The historical **Parkland formula** (4 mL × weight × %TBSA for every thermal burn) has been replaced by ATLS 2 mL for adult thermal burns because it led to over-resuscitation. Any formula is only a starting estimate: titrate hourly to urine output (0.5–1 mL/kg/h adults, 1–1.5 mL/kg/h children and with pigmenturia or high-voltage injury).

Children also need maintenance fluid containing glucose in addition to resuscitation fluid, because of limited glycogen stores. Use the Lund and Browder chart (not the rule of nines) to estimate %TBSA in children, and the palmar surface of the patient's hand (including fingers), about 1% TBSA, for scattered burns.`
        },
        {
          title: 'Monitoring and fluid creep',
          content: `Titrate infusion hourly to urine output: **0.5 mL/kg/h in adults and 1 mL/kg/h in children under 30 kg**; aim for 1–1.5 mL/kg/h in electrical injury or myoglobinuria until the urine clears. Over-resuscitation, termed "fluid creep", causes abdominal and extremity compartment syndromes, worsened oedema in the burn wound with conversion to deeper injury, pulmonary oedema and orbital compartment syndrome. Under-resuscitation causes acute kidney injury and deepening of burns.

Additional considerations include early escharotomy for circumferential full-thickness burns of the limbs or chest, management of inhalation injury and carbon monoxide poisoning (100% oxygen), early enteral feeding and early excision and grafting. A burn patient who is shocked within the first hour should be examined for another cause, such as haemorrhage from associated injury, because burn shock develops over hours.`
        }
      ]
    },
    {
      title: 'Shock in Children, Older Adults and Pregnancy',
      content: `Physiological reserve and compensatory patterns differ greatly between age groups and in pregnancy. Treatments that are right for a young man can be harmful in a malnourished child or an older woman with heart disease.`,
      subsections: [
        {
          title: 'Children',
          content: `Children compensate with tachycardia and intense vasoconstriction; hypotension is a late, pre-arrest sign. A simple estimate of the lower limit of systolic pressure in children aged 1–10 years is 70 mmHg plus twice the age in years. Early signs are tachycardia, prolonged capillary refill, cool peripheries, weak peripheral pulses, tachypnoea and altered behaviour. Blood volume is about 80 mL/kg; a loss that seems small in absolute terms may be a large proportion.

**Trauma**: give a 20 mL/kg warmed isotonic crystalloid bolus (some protocols use 10 mL/kg aliquots), then move early to blood (10–20 mL/kg red cells) for continued instability. Intraosseous access is quick and reliable.

**Febrile illness and the FEAST trial**: the FEAST trial (2011), conducted in more than 3,000 African children in Kenya, Uganda and Tanzania with severe febrile illness and impaired perfusion (the great majority without severe hypotension), found that fluid boluses of 20–40 mL/kg of saline or albumin increased 48-hour mortality compared with no bolus. Most of the children had malaria or sepsis, and many were anaemic. Current WHO guidance reserves rapid boluses for children with signs of shock (cold extremities, capillary refill over 3 seconds, weak fast pulse) and recommends more cautious volumes, transfusion for severe anaemia, and special caution in severe acute malnutrition, where slower fluid with careful monitoring is used. The lesson is not that fluid is never needed, but that bolus fluid is a drug with harms as well as benefits, especially where intensive care is unavailable.`
        },
        {
          title: 'Older adults',
          content: `Ageing reduces maximum heart rate, cardiac reserve, baroreceptor sensitivity and renal concentrating ability. Many older patients take beta-blockers, antihypertensives, diuretics and anticoagulants. Consequently tachycardia may be absent, a "normal" blood pressure may represent hypotension relative to their usual readings, and occult hypoperfusion is common. Lactate and base deficit are particularly valuable. Older patients tolerate both under- and over-resuscitation poorly; give fluid in smaller boluses with frequent reassessment, consider early invasive monitoring, reverse anticoagulants in bleeding, and recognise that a fall at home may be the presentation of sepsis or gastrointestinal bleeding.`
        },
        {
          title: 'Pregnancy',
          content: `Blood volume rises by about 40–50% by late pregnancy, and heart rate rises and blood pressure falls slightly in the second trimester. A pregnant woman may lose 30–35% of her blood volume before showing hypotension, while uteroplacental vasoconstriction diverts blood away from the fetus; fetal heart rate abnormalities may be the first sign of maternal shock.

From about 20 weeks' gestation, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and cardiac output. Manual displacement of the uterus to the left, or a left lateral tilt of about 15–30 degrees on a spinal board, is essential during resuscitation. The best resuscitation for the fetus is resuscitation of the mother. Give O-negative blood if uncrossmatched blood is needed, give anti-D immunoglobulin to rhesus-negative women after trauma, and involve obstetricians early. Specific obstetric causes include postpartum and antepartum haemorrhage, ruptured uterus, ruptured ectopic pregnancy, septic abortion, amniotic fluid embolism and peripartum cardiomyopathy.`
        }
      ]
    },
    {
      title: 'Complications, Organ Support and Prognosis',
      content: `The complications of shock arise from the hypoperfusion itself, from reperfusion and inflammation, and from treatment. Recognising them early allows targeted support.

| Organ | Complication | Key points in management |
| --- | --- | --- |
| Kidney | Acute kidney injury (prerenal, then acute tubular necrosis) | Restore perfusion, avoid nephrotoxins (aminoglycosides, NSAIDs, contrast where possible), monitor potassium; dialysis for refractory hyperkalaemia, acidosis, overload or uraemia |
| Lung | Acute respiratory distress syndrome, transfusion-related lung injury, pulmonary oedema | Lung-protective ventilation, conservative fluids once stable, prone positioning in severe ARDS |
| Blood | Disseminated intravascular coagulation, dilutional and consumptive coagulopathy | Treat the cause; replace platelets, plasma and fibrinogen when bleeding |
| Gut | Ischaemia, ileus, stress ulceration, bacterial translocation, acalculous cholecystitis | Early enteral feeding, ulcer prophylaxis when indicated |
| Liver | Ischaemic hepatitis ("shock liver") with very high transaminases | Usually resolves with restored perfusion |
| Heart | Myocardial ischaemia, septic cardiomyopathy, arrhythmia | Correct electrolytes, judicious inotropes |
| Brain | Encephalopathy, delirium, hypoxic brain injury | Maintain perfusion pressure, avoid oversedation |
| Limbs and skin | Digital and peripheral ischaemia (vasopressors, DIC), pressure injuries | Lowest effective vasopressor dose, pressure care |
| Metabolic | Hyperkalaemia, hypocalcaemia, hyperglycaemia, hypothermia | Monitor and correct |`,
      subsections: [
        {
          title: 'Complications of treatment',
          content: `- **Transfusion**: transfusion-associated circulatory overload, transfusion-related acute lung injury, haemolytic reactions from ABO incompatibility (check identity at the bedside), hyperkalaemia, hypocalcaemia, hypothermia and transmission of infection.
- **Crystalloid**: tissue oedema, hyperchloraemic acidosis with saline, abdominal compartment syndrome, wound and anastomotic breakdown.
- **Vasopressors**: digital and mesenteric ischaemia, arrhythmias, extravasation necrosis from peripheral infusion (monitor the site; phentolamine infiltration is used for noradrenaline extravasation where available).
- **Central lines**: pneumothorax, arterial puncture, line infection and thrombosis.`
        },
        {
          title: 'Prognosis',
          content: `Outcome depends on the cause, the speed of definitive treatment, the depth and duration of hypoperfusion, the patient's age and comorbidity, and the number of failing organs. Markers of a worse prognosis include persistently high or rising lactate, failure of lactate to clear, high vasopressor requirements, a rising SOFA score, a base deficit worse than −10 mmol/L in trauma, established coagulopathy, hypothermia and delayed source control. Septic shock carries a hospital mortality above 40% under the Sepsis-3 definition, and cardiogenic shock complicating myocardial infarction remains highly lethal despite revascularisation. Survivors of prolonged shock often have long-term physical, cognitive and psychological impairment and need rehabilitation.`
        }
      ]
    },
    {
      title: 'Managing Shock in Resource-Limited Settings',
      content: `Most of the evidence on shock comes from well-resourced intensive care units. In many Nigerian and West African hospitals, the surgeon may face shock with limited blood, no intensive care bed, no arterial line, no viscoelastic testing and patients who must pay before drugs are dispensed. The principles do not change, but the tools do.`,
      subsections: [
        {
          title: 'Practical adaptations',
          content: `- **Clinical end points first**: mental state, capillary refill, skin temperature, pulse, blood pressure and hourly urine output through a catheter and a calibrated bag or measuring cylinder cost little and work everywhere.
- **Point-of-care lactate and haemoglobin meters** are inexpensive and give results in minutes.
- **Ultrasound**: a basic portable machine gives eFAST, inferior vena cava assessment and gross cardiac function without a radiologist.
- **Blood supply**: build relationships with the blood bank; use family replacement donors and, where protocols exist, fresh whole blood from screened donors; give tranexamic acid early to reduce bleeding; use cell salvage where available, for example in ruptured ectopic pregnancy.
- **Vasopressors without an ICU**: dilute noradrenaline can be given through a large, well-secured proximal peripheral cannula with frequent site checks; adrenaline infusion is an alternative when noradrenaline is unavailable. Use a syringe driver or, if none, a carefully calculated drip with a burette, and never leave the patient unobserved.
- **Antibiotics and source control** do not require an ICU and are the most powerful treatments for septic shock; do not delay laparotomy or debridement waiting for a bed that does not exist.
- **Pre-hospital and inter-facility care**: early referral, communication before transfer, stabilisation with airway, haemorrhage control, splinting and pelvic binding (a sheet tied around the greater trochanters), and an escort who can manage deterioration.
- **Fluids in children**: follow WHO paediatric guidance informed by FEAST; transfuse severely anaemic children; avoid large boluses in malnourished children.
- **Systems**: structured triage (for example the South African Triage Scale), emergency trolleys checked daily, a written massive haemorrhage protocol, early warning scores on surgical wards and regular team drills save more lives than any single drug.`
        },
        {
          title: 'Prevention of shock on the surgical ward',
          content: `Many deaths from shock in surgical patients follow failure to recognise deterioration on the ward: an anastomotic leak on the fifth postoperative day presenting as tachycardia and confusion, postoperative bleeding masked by analgesia, or sepsis from a cannula site. Use of an early warning score (such as NEWS2), a clear escalation pathway, review of fluid charts and urine output, and senior review of any unexplained tachycardia prevent the slide from compensated to irreversible shock. Preoperative optimisation, careful haemostasis, appropriate antibiotic prophylaxis, perioperative steroid cover and thromboprophylaxis prevent many cases altogether.`
        }
      ]
    }
  ],
  keyPoints: [
    'Shock is life-threatening circulatory failure with inadequate cellular oxygen utilisation; hypotension is a late sign, not the definition',
    'Oxygen delivery = cardiac output × arterial oxygen content (1.34 × Hb × SaO2 + 0.003 × PaO2); shock reflects low flow, low haemoglobin, hypoxaemia or failure of cellular use',
    'MAP = cardiac output × SVR explains the four mechanistic types: hypovolaemic, cardiogenic, obstructive and distributive, and many patients have mixed shock',
    'Neck veins separate the types at the bedside: flat in hypovolaemic and distributive shock, distended in cardiogenic and obstructive shock',
    'Systolic pressure is usually maintained until about 30% of blood volume is lost; tachycardia, narrow pulse pressure, tachypnoea, cool skin and a shock index of 1 or more appear earlier',
    'Lactate above 2 mmol/L and a base deficit worse than −6 mmol/L indicate hypoperfusion; clearance is a useful resuscitation end point',
    'Haemorrhagic shock is treated with damage control resuscitation: haemorrhage control, permissive hypotension (except head and spinal injury), minimal crystalloid, balanced blood products, tranexamic acid within 3 hours, warming and calcium',
    'Septic shock (Sepsis-3) means vasopressors are needed for MAP of 65 mmHg or more and lactate is above 2 mmol/L despite adequate fluid; give antibiotics within 1 hour and achieve source control quickly',
    'Noradrenaline is the first-line vasopressor; add vasopressin in septic shock, dobutamine for low output; dopamine is not recommended',
    'Obstructive shock needs mechanical relief: decompress tension pneumothorax, drain or repair tamponade, thrombolyse massive pulmonary embolism',
    'Anaphylaxis is treated with intramuscular adrenaline 500 micrograms in adults, repeated after 5 minutes if needed; antihistamines and steroids never come first',
    'Fluid boluses are drugs with harms: the FEAST trial showed increased mortality from boluses in African children with febrile illness without hypotension, and late excess fluid in adults worsens outcomes'
  ],
  examTips: [
    'Start every answer on shock with a definition that mentions tissue perfusion and oxygen utilisation, then give a mechanistic classification with examples; examiners penalise "shock is low blood pressure"',
    'Be ready to write the oxygen delivery equation and the ATLS haemorrhage class table, including the fact that blood pressure falls only in class III',
    'Draw a table of cardiac output, SVR, filling pressure and SvO2 for each type of shock; it answers many short questions and vivas',
    'Know the exact Sepsis-3 definitions of sepsis and septic shock, the hour-1 bundle, and that qSOFA is not recommended as a single screening tool',
    'Quote doses precisely: tranexamic acid 1 g over 10 minutes then 1 g over 8 hours within 3 hours; IM adrenaline 0.5 mg of 1 mg/mL in adults; hydrocortisone 100 mg for adrenal crisis; ATLS burn fluids 2 mL/kg/%TBSA in adults (3 mL children under 14, 4 mL high-voltage electrical) with half in the first 8 hours from the burn',
    'Distinguish neurogenic shock (haemodynamic: hypotension with bradycardia) from spinal shock (neurological: areflexia below the lesion)',
    'In a trauma vignette with shock and distended neck veins, think tension pneumothorax or tamponade before cardiogenic causes'
  ],
  clinicalPearls: [
    'A young patient with a pulse of 120/min and a "normal" blood pressure after injury has lost a lot of blood; treat the tachycardia, not the number on the monitor',
    'Rapid breathing in a quiet patient is often the first sign of metabolic acidosis from hypoperfusion or sepsis; count the respiratory rate yourself',
    'The haemoglobin is normal immediately after haemorrhage; a normal value in the emergency room never excludes major bleeding',
    'Warm, bounding septic shock can look reassuring; check the lactate and the urine output before deciding the patient is well',
    'If a trauma patient does not respond to blood, look for a non-haemorrhagic cause: tension pneumothorax, tamponade, neurogenic shock or a missed source of bleeding in the chest, abdomen, pelvis or long bones',
    'Start noradrenaline through a good peripheral cannula rather than waiting an hour for a central line in a patient with life-threatening hypotension',
    'In a patient on long-term steroids with shock that does not respond to fluid and vasopressors, give hydrocortisone first and ask questions later',
    'In septic shock from an intra-abdominal or soft tissue source, the operation is part of the resuscitation; the patient will not stabilise until the source is controlled'
  ],
  commonMistakes: [
    'Waiting for hypotension before diagnosing and treating shock, and being reassured by a normal blood pressure in a young or pregnant patient',
    'Giving litres of crystalloid to a bleeding trauma patient instead of controlling the bleeding and transfusing blood products early in a balanced ratio',
    'Applying permissive hypotension to a patient with traumatic brain or spinal cord injury',
    'Delaying antibiotics to obtain cultures or imaging, or delaying source control until the patient is "stable enough"',
    'Using CVP alone to decide on fluid, or continuing fluid after the patient is no longer fluid responsive, causing pulmonary oedema and compartment syndromes',
    'Giving antihistamine and hydrocortisone in anaphylaxis while delaying or omitting intramuscular adrenaline, or giving undiluted intravenous adrenaline boluses',
    'Calculating burn fluid from the time of arrival instead of the time of the burn, including erythema in the %TBSA, and failing to titrate to urine output',
    'Forgetting to keep the patient warm and to replace calcium during massive transfusion'
  ],
  references: [
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.',
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Vincent JL, De Backer D. Circulatory shock. N Engl J Med. 2013;369(18):1726–1734.',
    'Cecconi M, De Backer D, Antonelli M, et al. Consensus on circulatory shock and hemodynamic monitoring. Task force of the European Society of Intensive Care Medicine. Intensive Care Med. 2014;40(12):1795–1815.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med. 2011;364(26):2483–2495.',
    'De Backer D, Biston P, Devriendt J, et al. Comparison of dopamine and norepinephrine in the treatment of shock (SOAP II). N Engl J Med. 2010;362(9):779–789.',
    'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.',
    'Bickell WH, Wall MJ, Pepe PE, et al. Immediate versus delayed fluid resuscitation for hypotensive patients with penetrating torso injuries. N Engl J Med. 1994;331(17):1105–1109.',
    'Hochman JS, Sleeper LA, Webb JG, et al. Early revascularization in acute myocardial infarction complicated by cardiogenic shock (SHOCK). N Engl J Med. 1999;341(9):625–634.',
    'WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN). Lancet. 2017;389(10084):2105–2116.',
    'Resuscitation Council UK. Emergency treatment of anaphylaxis: guidelines for healthcare providers. London: Resuscitation Council UK; 2021.',
    'Williams NS, O\'Connell PR, McCaskie AW, eds. Bailey & Love\'s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 24-year-old motorcyclist is brought in 40 minutes after a crash with a closed femoral shaft fracture. He is anxious, pulse 118/min, blood pressure 118/96 mmHg, respiratory rate 24/min, capillary refill 4 seconds. Which ATLS class of haemorrhage best fits his findings?',
      options: [
        'Class I, under 15% blood loss',
        'Class II, 15–30% blood loss',
        'Class III, 31–40% blood loss',
        'Class IV, over 40% blood loss',
        'No significant haemorrhage, as the systolic pressure is normal'
      ],
      correctAnswer: 1,
      explanation: 'Tachycardia, a narrowed pulse pressure (22 mmHg), mild tachypnoea, anxiety and delayed capillary refill with a preserved systolic pressure are classic for class II haemorrhage (15–30%, about 750–1,500 mL), consistent with a femoral fracture. Class I produces minimal changes. Class III is defined by a falling systolic pressure, confusion and oliguria. Class IV causes marked hypotension and obtundation. A normal systolic pressure never excludes significant haemorrhage; the narrow pulse pressure reflects compensatory vasoconstriction.'
    },
    {
      id: 'q2',
      question: 'A 40-year-old man is stabbed in the left parasternal region. He is pale, pulse 130/min, blood pressure 80/60 mmHg, with distended neck veins, equal air entry, and quiet heart sounds. Two litres of fluid have produced no improvement. What is the most appropriate next step?',
      options: [
        'Insert a left intercostal chest drain',
        'Start a dobutamine infusion',
        'Arrange urgent CT angiography of the chest',
        'Perform emergency thoracotomy or sternotomy with pericardiotomy',
        'Give a further 2 L of warmed crystalloid'
      ],
      correctAnswer: 3,
      explanation: 'A precordial stab wound with hypotension, raised neck veins and muffled heart sounds (Beck\'s triad) and equal breath sounds indicates cardiac tamponade. Definitive treatment in trauma is surgical decompression and repair of the cardiac wound; pericardiocentesis only temporises. A chest drain treats haemothorax or pneumothorax, which equal air entry makes unlikely. Dobutamine does not overcome mechanical obstruction. CT is dangerous in an unstable patient, and more crystalloid only briefly supports filling.'
    },
    {
      id: 'q3',
      question: 'Which change in the oxygen delivery equation would produce the greatest increase in oxygen delivery in a bleeding patient with Hb 6 g/dL, SaO2 98% on air and cardiac output 4 L/min?',
      options: [
        'Raising the haemoglobin to 10 g/dL with transfusion',
        'Raising SaO2 to 100% with high-flow oxygen',
        'Raising PaO2 from 90 to 300 mmHg with high-flow oxygen',
        'Reducing the oxygen extraction ratio with sedation',
        'Giving sodium bicarbonate to correct the acidosis'
      ],
      correctAnswer: 0,
      explanation: 'Arterial oxygen content is 1.34 × Hb × SaO2 plus 0.003 × PaO2. Raising haemoglobin from 6 to 10 g/dL increases content by about 5 mL/dL, a two-thirds rise in delivery at the same cardiac output. Increasing SaO2 from 98% to 100% adds very little, and raising PaO2 by 210 mmHg adds only about 0.6 mL/dL of dissolved oxygen. Sedation reduces consumption, not delivery. Bicarbonate does not increase delivery and may worsen intracellular acidosis.'
    },
    {
      id: 'q4',
      question: 'A 55-year-old woman develops fever, confusion and a blood pressure of 78/40 mmHg on the fourth day after a right hemicolectomy. After 30 mL/kg of balanced crystalloid her MAP is 58 mmHg and lactate 4.6 mmol/L. CT shows a perianastomotic collection with free gas. Apart from antibiotics, what is the best next management?',
      options: [
        'Further crystalloid until the CVP reaches 12 mmHg',
        'Start dopamine and observe for 24 hours',
        'Start noradrenaline and take her for urgent source control',
        'Give hydrocortisone and repeat CT in 48 hours',
        'Transfuse to a haemoglobin of 10 g/dL before any intervention'
      ],
      correctAnswer: 2,
      explanation: 'She has septic shock (vasopressor need and lactate above 2 mmol/L despite fluid) from an anastomotic leak. Noradrenaline is the first-line vasopressor, and source control should be achieved as soon as practical; she will not stabilise until the leak is controlled. Targeting CVP has no proven benefit and risks overload. Dopamine causes more arrhythmias than noradrenaline. Hydrocortisone is added only for ongoing vasopressor need and does not replace surgery. Transfusing to 10 g/dL is unnecessary and delays control.'
    },
    {
      id: 'q5',
      question: 'A 30-year-old man falls from a tree and has a complete C5 spinal cord injury. Pulse 50/min, blood pressure 80/45 mmHg, warm and dry peripheries. FAST is negative and pelvic and chest X-rays are normal. Which statement best describes his circulatory state?',
      options: [
        'Spinal shock, which will resolve when reflexes return',
        'Hypovolaemic shock with a vagal response from occult abdominal bleeding',
        'Cardiogenic shock from blunt myocardial injury',
        'Obstructive shock from a missed tension pneumothorax',
        'Neurogenic shock from loss of sympathetic outflow'
      ],
      correctAnswer: 4,
      explanation: 'Hypotension with bradycardia and warm peripheries after cervical cord injury, with haemorrhage reasonably excluded, is neurogenic shock: loss of sympathetic vasomotor tone and cardioaccelerator outflow. Spinal shock is a neurological term for areflexia below the injury and does not describe haemodynamics. Haemorrhage typically causes tachycardia and cold skin, and the screening imaging is negative. Myocardial contusion and tension pneumothorax cause raised venous pressure and are not suggested by these findings.'
    },
    {
      id: 'q6',
      question: 'A 35 kg 9-year-old boy is admitted 2 hours after a 30% TBSA deep partial-thickness flame burn. Using the ATLS 10th edition rate, what crystalloid volume should he receive in the first 8 hours after the burn, in addition to maintenance fluid?',
      options: [
        '1,575 mL over the next 6 hours',
        '1,575 mL over the next 8 hours',
        '3,150 mL over the next 6 hours',
        '1,050 mL over the next 6 hours',
        '2,100 mL over the next 6 hours'
      ],
      correctAnswer: 0,
      explanation: 'He is under 14, so the ATLS child rate of 3 mL applies even though he weighs more than 30 kg: 3 × 35 × 30 = 3,150 mL in 24 hours, half (1,575 mL) in the first 8 hours from the time of the burn. Two hours have passed, so 1,575 mL must be given over the remaining 6 hours. Spreading it over 8 hours from arrival miscalculates the timing. 3,150 mL is the 24-hour total. 1,050 mL uses the adult rate of 2 mL, and 2,100 mL is the historical Parkland 4 mL figure. Children also need glucose-containing maintenance fluid, and the infusion rate is then titrated hourly to urine output.'
    },
    {
      id: 'q7',
      question: 'A 26-year-old man with a gunshot wound to the abdomen has a blood pressure of 70/40 mmHg and is being prepared for laparotomy. He has no head injury. Which resuscitation strategy is most appropriate until the bleeding is surgically controlled?',
      options: [
        '2 L of warmed crystalloid to restore a systolic pressure of 120 mmHg',
        'Noradrenaline infusion to keep MAP at 80 mmHg',
        'Blood products in a balanced ratio targeting a systolic pressure of about 80–90 mmHg',
        'Colloid (hydroxyethyl starch) boluses to restore normal blood pressure',
        'No fluid or blood until the abdomen is opened'
      ],
      correctAnswer: 2,
      explanation: 'Damage control resuscitation in penetrating torso trauma uses permissive hypotension (systolic about 80–90 mmHg) with early balanced blood products until bleeding is controlled. Restoring normal pressure with crystalloid dislodges clot and dilutes clotting factors. Vasopressors do not replace volume in haemorrhage. Hydroxyethyl starch worsens kidney injury and coagulopathy. Withholding all resuscitation risks cardiac arrest; Bickell\'s trial delayed crystalloid, but modern practice gives blood to maintain minimal perfusion.'
    },
    {
      id: 'q8',
      question: 'A 65-year-old woman on long-term prednisolone 15 mg daily for rheumatoid arthritis stopped her tablets 3 days before an elective laparotomy. Postoperatively she is hypotensive (75/40 mmHg) despite 3 L of fluid and noradrenaline. Sodium 128 mmol/L, potassium 5.6 mmol/L, glucose 3.2 mmol/L. What is the most appropriate immediate treatment?',
      options: [
        'Increase noradrenaline and add vasopressin',
        'Give 50 mL of 50% dextrose and observe',
        'Start dobutamine for low cardiac output',
        'Give fludrocortisone orally',
        'Give hydrocortisone 100 mg intravenously'
      ],
      correctAnswer: 4,
      explanation: 'Refractory hypotension with hyponatraemia, hyperkalaemia and hypoglycaemia after abrupt withdrawal of long-term steroids indicates adrenal crisis. Immediate intravenous hydrocortisone 100 mg, followed by 200 mg over 24 hours, is life-saving and should not wait for cortisol results. Escalating vasopressors treats the number, not the cause. Dextrose corrects only the glucose. Dobutamine does not address cortisol deficiency. Oral fludrocortisone is unnecessary at these hydrocortisone doses and cannot work quickly in shock.'
    },
    {
      id: 'q9',
      question: 'Which haemodynamic profile is most typical of septic shock after initial fluid resuscitation?',
      options: [
        'Low cardiac output, high SVR, high CVP, low SvO2',
        'Normal or high cardiac output, low SVR, low or normal CVP, normal or high SvO2',
        'Low cardiac output, high SVR, low CVP, low SvO2',
        'Low cardiac output, low SVR, high CVP, high SvO2',
        'High cardiac output, high SVR, high CVP, low SvO2'
      ],
      correctAnswer: 1,
      explanation: 'Resuscitated septic shock is a hyperdynamic distributive state: vasodilatation lowers SVR, cardiac output is normal or raised, filling pressures are low or normal, and SvO2 is often normal or high because of microcirculatory shunting and impaired cellular oxygen use. Low output, high SVR, high CVP and low SvO2 describe cardiogenic or obstructive shock. Low output, high SVR, low CVP and low SvO2 is hypovolaemic shock. The remaining combinations do not match any standard pattern.'
    },
    {
      id: 'q10',
      question: 'A 22-year-old woman receives intravenous ceftriaxone in the ward and within minutes develops generalised urticaria, wheeze and a blood pressure of 70/40 mmHg. What is the most appropriate first drug treatment?',
      options: [
        'Chlorphenamine 10 mg intravenously',
        'Hydrocortisone 200 mg intravenously',
        'Adrenaline 1 mg intravenously as a bolus',
        'Adrenaline 500 micrograms (0.5 mL of 1 mg/mL) intramuscularly into the anterolateral thigh',
        'Salbutamol 5 mg nebulised'
      ],
      correctAnswer: 3,
      explanation: 'This is anaphylaxis with circulatory and respiratory involvement. Intramuscular adrenaline 500 micrograms of 1 mg/mL into the anterolateral thigh is first-line for adults and is repeated after 5 minutes if needed. Antihistamines and steroids are not first-line and must not delay adrenaline. An intravenous 1 mg bolus is the cardiac arrest dose and can cause dangerous arrhythmias and hypertension in a patient with a pulse. Salbutamol treats bronchospasm but not hypotension.'
    },
    {
      id: 'q11',
      question: 'A 28-year-old man arrives 1 hour after a crush injury with an unstable pelvic fracture and is hypotensive. When and how should tranexamic acid be given?',
      options: [
        'Only after fibrinolysis is confirmed by thromboelastography',
        '1 g intravenously only if he is still bleeding after 6 hours',
        '1 g intravenously over 10 minutes now, then 1 g over 8 hours',
        '2 g orally now and repeated at 12 hours',
        'It is contraindicated because of the risk of pelvic vein thrombosis'
      ],
      correctAnswer: 2,
      explanation: 'CRASH-2 showed that tranexamic acid reduces death from bleeding when given within 3 hours of injury, with the greatest benefit in the first hour: 1 g intravenously over 10 minutes, then 1 g infused over 8 hours. Waiting for viscoelastic proof of fibrinolysis delays treatment. Starting after 3 hours appeared to increase death from bleeding. Oral dosing is inappropriate in shock. CRASH-2 found no increase in vascular occlusive events, so thrombosis risk is not a contraindication.'
    },
    {
      id: 'q12',
      question: 'A 2-year-old malnourished child in a rural hospital has fever, cold hands, capillary refill of 3 seconds and a pulse of 160/min but normal blood pressure and haemoglobin of 4 g/dL. Which trial most directly informs a cautious approach to fluid boluses in this child?',
      options: [
        'FEAST',
        'CRASH-2',
        'PROPPR',
        'SOAP II',
        'SMART'
      ],
      correctAnswer: 0,
      explanation: 'FEAST randomised over 3,000 African children with severe febrile illness and impaired perfusion, mostly without severe hypotension, and found that 20–40 mL/kg boluses increased 48-hour mortality. It shapes current WHO advice to reserve boluses for shock, transfuse severely anaemic children, and give fluid slowly in malnutrition. CRASH-2 studied tranexamic acid in trauma. PROPPR compared transfusion ratios. SOAP II compared dopamine and noradrenaline. SMART compared balanced crystalloid with saline in adults.'
    },
    {
      id: 'q13',
      question: 'A patient in the emergency department has a pulse of 115/min and a systolic blood pressure of 100 mmHg after a fall from height. What is his shock index and its significance?',
      options: [
        '0.87, within the normal range',
        '0.87, suggesting mild compensated shock',
        '1.0, within the normal range',
        '0.5, suggesting significant shock',
        '1.15, suggesting significant shock despite an acceptable systolic pressure'
      ],
      correctAnswer: 4,
      explanation: 'Shock index is heart rate divided by systolic pressure: 115 ÷ 100 = 1.15. The normal range is about 0.5–0.7, and a value of 1.0 or more indicates significant hypoperfusion and predicts need for transfusion even when the individual readings look acceptable. The 0.87 options use the wrong arithmetic. Calling 1.0 normal ignores the threshold. An index of 0.5 is normal, not a sign of shock; the correct calculation must come before interpretation.'
    },
    {
      id: 'q14',
      question: 'A patient with septic shock from peritonitis is on noradrenaline 0.4 µg/kg/min with a MAP of 62 mmHg after adequate fluid resuscitation. Echocardiography shows good ventricular function. According to the 2021 Surviving Sepsis Campaign guidelines, what is the most appropriate addition?',
      options: [
        'Dopamine infusion',
        'Dobutamine infusion',
        'A further 30 mL/kg crystalloid bolus',
        'Vasopressin at up to 0.03 units/min',
        'Phenylephrine infusion'
      ],
      correctAnswer: 3,
      explanation: 'The guidelines suggest adding vasopressin, rather than escalating noradrenaline further, when noradrenaline reaches about 0.25–0.5 µg/kg/min. Hydrocortisone is also suggested for ongoing vasopressor need. Dopamine causes more arrhythmias. Dobutamine is reserved for low cardiac output, which echocardiography has excluded here. Another large bolus after adequate resuscitation risks overload without a proven response. Phenylephrine is not a recommended second agent and may reduce cardiac output.'
    },
    {
      id: 'q15',
      question: 'A 68-year-old man develops chest pain and hypotension 2 days after a hernia repair. Pulse 110/min, blood pressure 82/60 mmHg, raised JVP, bilateral basal crackles, cold clammy peripheries. ECG shows anterior ST elevation. Which is the most effective treatment to improve survival?',
      options: [
        'A 1 L fluid bolus followed by repeat assessment',
        'Emergency coronary revascularisation',
        'Intra-aortic balloon pump as the definitive treatment',
        'Dopamine infusion titrated to urine output',
        'High-dose furosemide alone'
      ],
      correctAnswer: 1,
      explanation: 'This is cardiogenic shock from acute anterior myocardial infarction. The SHOCK trial showed improved survival with emergency revascularisation compared with initial medical stabilisation. Pulmonary congestion makes a large fluid bolus harmful. IABP-SHOCK II found no survival benefit from routine balloon pumping. Dopamine is inferior to noradrenaline with dobutamine for support. Furosemide may relieve congestion but does not correct the low output or treat the cause.'
    },
    {
      id: 'q16',
      question: 'A motorcyclist with blunt chest trauma is hypotensive and hypoxic, with absent breath sounds and hyper-resonance on the right, distended neck veins and tracheal deviation to the left. What is the next step according to ATLS 10th edition?',
      options: [
        'Urgent chest X-ray to confirm the diagnosis',
        'Pericardiocentesis',
        'Needle decompression at the second intercostal space, mid-clavicular line, on the left',
        'Rapid sequence intubation and positive pressure ventilation',
        'Needle decompression at the fifth intercostal space just anterior to the mid-axillary line on the right'
      ],
      correctAnswer: 4,
      explanation: 'These findings are diagnostic of a right tension pneumothorax, a clinical diagnosis that must be decompressed before imaging. ATLS 10th edition recommends the fourth or fifth intercostal space just anterior to the mid-axillary line in adults, where the chest wall is thinner, followed by a chest drain. Waiting for an X-ray wastes time. Pericardiocentesis treats tamponade. The left side is the wrong side. Positive pressure ventilation before decompression enlarges the tension pneumothorax and may cause arrest.'
    },
    {
      id: 'q17',
      question: 'Which statement about lactate in shock is most accurate?',
      options: [
        'A normal lactate excludes shock in all patients',
        'Persistently raised lactate despite resuscitation is associated with worse outcome',
        'Lactate rises only from anaerobic metabolism',
        'Adrenaline infusion lowers lactate by improving perfusion',
        'Lactate should be measured only once, at admission'
      ],
      correctAnswer: 1,
      explanation: 'Failure of lactate to fall despite resuscitation signals ongoing hypoperfusion or an uncontrolled source and is associated with higher mortality; serial measurement guides resuscitation. A normal lactate does not exclude early or compensated shock. Lactate also rises from aerobic causes such as beta-2 adrenergic stimulation of glycolysis, liver failure, metformin and seizures. Adrenaline therefore often raises lactate. A single admission value misses the trend that is most informative.'
    },
    {
      id: 'q18',
      question: 'A 32-week pregnant woman is brought in after a road crash. She is pale with a pulse of 115/min and blood pressure of 100/70 mmHg, and is lying supine on a spinal board. What is the most important immediate positioning manoeuvre?',
      options: [
        'Manual displacement of the uterus to the left or a left lateral tilt of the board',
        'Trendelenburg (head-down) position',
        'Sitting her upright at 45 degrees',
        'Right lateral tilt of the spinal board',
        'Raising both legs to 45 degrees while supine'
      ],
      correctAnswer: 0,
      explanation: 'After about 20 weeks the gravid uterus compresses the inferior vena cava when supine, reducing venous return and cardiac output. Manual displacement to the left, or a left lateral tilt of 15–30 degrees while maintaining spinal precautions, relieves this. Head-down tilt does not relieve caval compression and impairs ventilation. Sitting upright is inappropriate with possible spinal injury and reduces venous return. Right tilt can worsen compression. Leg raising does not move the uterus off the vena cava.'
    },
    {
      id: 'q19',
      question: 'A ventilated patient with sepsis is hypotensive. The team must decide whether a further fluid bolus will help. Which measure best predicts fluid responsiveness?',
      options: [
        'A single CVP reading of 6 mmHg',
        'The heart rate',
        'A urine output of 0.3 mL/kg/h',
        'A rise in stroke volume of 10% or more during passive leg raising',
        'The serum albumin concentration'
      ],
      correctAnswer: 3,
      explanation: 'Passive leg raising transfers about 300 mL of venous blood to the heart reversibly; a rise of 10% or more in stroke volume or cardiac output predicts that a fluid bolus will increase output. A single CVP value is a poor predictor and should not be used alone. Heart rate and urine output are influenced by many factors and indicate hypoperfusion rather than responsiveness. Serum albumin reflects nutrition and capillary leak, not position on the Starling curve.'
    },
    {
      id: 'q20',
      question: 'During massive transfusion for a ruptured spleen, a patient develops perioral tingling, prolonged QT on the monitor and worsening hypotension despite blood. Which complication is most likely?',
      options: [
        'Hyperkalaemia from stored red cells',
        'Transfusion-related acute lung injury',
        'Citrate-induced hypocalcaemia',
        'Acute haemolytic transfusion reaction',
        'Hypothermia from cold blood'
      ],
      correctAnswer: 2,
      explanation: 'Citrate, the anticoagulant in stored blood, chelates ionised calcium; during rapid transfusion the liver cannot metabolise it quickly enough. Hypocalcaemia causes perioral paraesthesia, QT prolongation, impaired contractility, vasodilatation and coagulopathy, and is corrected with intravenous calcium. Hyperkalaemia causes peaked T waves and arrhythmia, not QT prolongation or tingling. TRALI causes hypoxia and pulmonary oedema. Haemolytic reactions cause fever, haemoglobinuria and DIC. Hypothermia causes bradycardia and coagulopathy rather than paraesthesia.'
    },
    {
      id: 'q21',
      question: 'A 45-year-old man has necrotising fasciitis of the thigh with septic shock. He has had 2 L of crystalloid, broad-spectrum antibiotics and noradrenaline is running. The anaesthetist suggests waiting 24 hours in the ward until he is more stable. What is the best course?',
      options: [
        'Wait 24 hours for haemodynamic stabilisation before surgery',
        'Continue antibiotics alone and reassess in 48 hours',
        'Perform bedside fasciotomy under local anaesthesia and reassess',
        'Proceed to urgent radical debridement while continuing resuscitation',
        'Arrange MRI to define the extent before surgery'
      ],
      correctAnswer: 3,
      explanation: 'Necrotising fasciitis is a surgical emergency in which delay in debridement is strongly associated with mortality. Source control is part of the resuscitation; septic shock will not resolve while necrotic infected tissue remains. Urgent radical debridement, with resuscitation continuing in theatre and planned re-look within 24–48 hours, is required. Waiting for stability or relying on antibiotics allows rapid spread. A limited bedside procedure is inadequate. MRI delays treatment and should not hold up an operation when the diagnosis is clinical.'
    },
    {
      id: 'q22',
      question: 'Which feature best distinguishes neurogenic shock from spinal shock?',
      options: [
        'Neurogenic shock only follows lumbar spinal injury',
        'Spinal shock causes hypotension with tachycardia',
        'Neurogenic shock is defined by loss of the bulbocavernosus reflex',
        'Spinal shock is treated with vasopressors',
        'Neurogenic shock is a haemodynamic state of hypotension and bradycardia, while spinal shock is loss of reflexes below the injury'
      ],
      correctAnswer: 4,
      explanation: 'Neurogenic shock is haemodynamic: injury above about T6 interrupts sympathetic outflow, giving vasodilatation, and above the cardioaccelerator segments, bradycardia. Spinal shock is neurological: temporary flaccidity and areflexia below the injury, with return of the bulbocavernosus reflex often marking its end. Neurogenic shock follows cervical and high thoracic, not lumbar, injury. Hypotension with tachycardia suggests haemorrhage. Vasopressors treat neurogenic, not spinal, shock.'
    },
    {
      id: 'q23',
      question: 'An adult patient with suspected septic shock is hypotensive in the emergency department. Blood cultures are difficult to obtain and the CT scanner is busy for 2 hours. When should broad-spectrum antibiotics be given?',
      options: [
        'After CT has defined the source',
        'After two sets of blood cultures have been taken, however long that takes',
        'Within 1 hour of recognition, without waiting for cultures or imaging',
        'After the procalcitonin result is available',
        'Only after the surgeon has reviewed the patient'
      ],
      correctAnswer: 2,
      explanation: 'The Surviving Sepsis Campaign 2021 guidelines recommend antimicrobials within 1 hour for possible septic shock; each hour of delay is associated with higher mortality. Cultures should be taken first only if this causes no significant delay. Waiting for CT, procalcitonin or a surgical review delays a time-critical treatment. Imaging and surgical consultation proceed in parallel to plan source control, but they must not postpone the first antibiotic dose.'
    },
    {
      id: 'q24',
      question: 'A 70-year-old woman with long-standing hypertension (usual blood pressure 170/95 mmHg) presents with melaena. Her pulse is 88/min on bisoprolol and her blood pressure is 112/70 mmHg. Lactate is 3.8 mmol/L and she is drowsy. What is the best interpretation?',
      options: [
        'She is in shock; beta-blockade masks tachycardia and her pressure is low relative to her baseline',
        'She is haemodynamically stable because the systolic pressure exceeds 90 mmHg',
        'The raised lactate is explained by bisoprolol',
        'Her drowsiness is due to hepatic encephalopathy, not hypoperfusion',
        'She needs no blood because the haemoglobin will be normal'
      ],
      correctAnswer: 0,
      explanation: 'Beta-blockers blunt tachycardia, and in chronic hypertension autoregulation is reset upwards, so 112 mmHg is relative hypotension. Raised lactate and drowsiness confirm hypoperfusion: she is in shock from gastrointestinal haemorrhage. A systolic above 90 mmHg does not mean stability in an older hypertensive patient. Bisoprolol does not raise lactate. Nothing suggests liver disease. Haemoglobin may be normal early after acute bleeding and does not exclude major loss.'
    },
    {
      id: 'q25',
      question: 'A 25-year-old man with exsanguinating abdominal haemorrhage after laparotomy has a temperature of 34.2 °C, pH 7.08, and diffuse oozing from all raw surfaces after 12 units of blood. What is the most appropriate surgical strategy?',
      options: [
        'Complete definitive repair of all injuries with bowel anastomoses before closing',
        'Abbreviated damage control surgery with packing and temporary abdominal closure, then ICU resuscitation',
        'Close the abdomen primarily and re-explore only if bleeding continues',
        'Perform splenectomy, hepatic lobectomy and pancreatectomy in one sitting',
        'Stop transfusion to avoid volume overload and observe'
      ],
      correctAnswer: 1,
      explanation: 'Hypothermia, severe acidosis and coagulopathy (the lethal triad) after massive transfusion are classic triggers for damage control surgery: control haemorrhage and contamination quickly, pack, close temporarily and rewarm and correct coagulopathy in intensive care before a planned re-look. Prolonged definitive repair or major resections in a physiologically exhausted patient increase mortality. Primary closure risks abdominal compartment syndrome and missed bleeding. Stopping transfusion abandons resuscitation of ongoing haemorrhage.'
    }
  ]
};

export default article;
