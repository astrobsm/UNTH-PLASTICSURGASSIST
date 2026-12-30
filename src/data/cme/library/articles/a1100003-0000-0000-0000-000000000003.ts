import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Recognition and Management of Shock States in Surgical Practice',

  overview: `Shock is the commonest way that surgical patients die quickly, and one of the commonest ways they die slowly. The young man brought in after a motorcycle crash on the Enugu–Onitsha expressway, the woman collapsing in the gynaecology clinic with a ruptured ectopic pregnancy, the elderly trader with a perforated duodenal ulcer who has been vomiting at home for three days, and the post-laparotomy patient who becomes confused and oliguric on the second night are all in shock. What they share is not a low blood pressure but a failure of the circulation to deliver enough oxygen to the cells to meet their needs. The blood pressure is simply one of the last things to change.

Shock is best defined as **acute circulatory failure leading to inadequate cellular oxygen utilisation**. When oxygen delivery falls below what the tissues require, cells switch to anaerobic metabolism, lactate accumulates, membrane pumps fail and, if the situation is not reversed, cells die. Organ failure follows: the kidneys stop making urine, the brain becomes confused, the lungs leak, the gut barrier fails and the clotting system becomes deranged. Each hour of untreated shock makes the next hour harder to reverse. This is why shock is a clinical emergency and why recognition, rather than treatment, is where most preventable deaths begin.

This lecture builds the subject from first principles. It begins with the physiology of oxygen delivery and why compensation hides shock for so long, then classifies shock into its four mechanistic families: hypovolaemic, cardiogenic, obstructive and distributive. It sets out how to recognise shock at the bedside, which investigations help and how to interpret them, and the general principles of resuscitation that apply whatever the cause. Separate sections then cover the shock states a surgeon meets most: haemorrhagic shock (in trauma and in non-traumatic bleeding), septic shock with its emphasis on source control, obstructive shock from tension pneumothorax and tamponade, and the rarer distributive states (anaphylaxis, neurogenic shock and adrenal crisis). The final sections deal with complications of shock and of its treatment, prognosis, special groups (children, the elderly and pregnant women) and how to practise good shock care in a hospital where blood, intensive care beds and invasive monitoring are limited.

The medical student should finish able to define and classify shock, recognise it early, and explain the logic of each step of resuscitation. The house officer should finish able to lead the first hour of care for a shocked surgical patient safely: calling for help early, securing access, giving the right fluid in the right amount, starting antibiotics or activating the blood bank without delay, and knowing when the answer is not more fluid but an operation.`,

  learningObjectives: [
    'Define shock in terms of oxygen delivery and cellular oxygen utilisation, and explain why hypotension is a late sign rather than the definition.',
    'Describe the cellular, neurohumoral and microcirculatory changes of shock and the progression from compensated to irreversible shock.',
    'Classify shock into hypovolaemic, cardiogenic, obstructive and distributive types, and distinguish them by history, examination and bedside haemodynamic findings.',
    'Recognise shock early using clinical signs, the shock index, early warning scores and lactate, and grade haemorrhage using the ATLS classes.',
    'Lead the first hour of resuscitation of a shocked surgical patient: ABCDE assessment, vascular access, choice and volume of fluid, blood products, vasopressors and resuscitation endpoints.',
    'Apply the principles of damage control resuscitation and damage control surgery to haemorrhagic shock, including permissive hypotension, balanced transfusion and tranexamic acid.',
    'Apply the Sepsis-3 definitions and the Surviving Sepsis Campaign recommendations to a surgical patient with septic shock, with emphasis on early antibiotics and source control.',
    'Recognise and treat obstructive shock (tension pneumothorax, cardiac tamponade, massive pulmonary embolism), anaphylaxis, neurogenic shock and adrenal crisis.',
    'Anticipate and manage the complications of shock and of resuscitation, including acute kidney injury, ARDS, abdominal compartment syndrome, coagulopathy and multiple organ dysfunction.',
    'Adapt shock care to children, elderly patients, pregnant women and resource-limited settings without abandoning its core principles.',
  ],

  sections: [
    {
      title: 'What Shock Is: Oxygen Delivery and Demand',
      content: `Every cell needs a continuous supply of oxygen to make adenosine triphosphate (ATP) through oxidative phosphorylation. The circulation exists to carry that oxygen from the lungs to the tissues and to remove carbon dioxide and other waste. Shock is present whenever the circulation fails at this task badly enough to cause cellular dysoxia, whether or not the blood pressure has fallen.

The useful definition for the bedside therefore has three parts: an **acute** failure of the **circulation** that results in **inadequate tissue oxygen delivery or utilisation**, evidenced clinically by signs of hypoperfusion and biochemically by a raised lactate. Hypotension is common in shock, but it is neither necessary nor sufficient for the diagnosis.`,
      subsections: [
        {
          title: 'The oxygen delivery equation',
          content: `Oxygen delivery (DO₂) is the product of cardiac output and arterial oxygen content:

- **DO₂ = cardiac output × arterial oxygen content (CaO₂)**
- **CaO₂ = (1.34 × haemoglobin × SaO₂) + (0.003 × PaO₂)**, with haemoglobin in g/dL and PaO₂ in mmHg
- **Cardiac output = heart rate × stroke volume**
- **Stroke volume** depends on preload (venous return and filling), contractility and afterload

In a resting adult, DO₂ is roughly 1,000 mL of oxygen per minute and oxygen consumption (VO₂) roughly 250 mL per minute, so the tissues normally extract only about a quarter of what is delivered. Almost all arterial oxygen is carried bound to haemoglobin; the dissolved fraction is tiny. This simple equation explains most of shock management. Delivery falls if the heart pumps less blood (low stroke volume from low preload, poor contractility or obstruction), if there is too little haemoglobin to carry oxygen (haemorrhage), or if the blood is poorly saturated (hypoxaemia). Every resuscitative manoeuvre aims at one term of this equation: fluid and blood restore preload, blood restores haemoglobin, oxygen restores saturation, inotropes improve contractility, and decompression or drainage relieves obstruction.`,
        },
        {
          title: 'Supply dependency and the critical threshold',
          content: `When delivery falls, the tissues first compensate by extracting a greater fraction of the oxygen offered, so consumption is maintained and venous oxygen saturation falls. This reserve is finite. Below a critical level of delivery, extraction can rise no further and consumption becomes **supply dependent**: any further fall in delivery produces a proportional fall in consumption. At this point cells begin anaerobic metabolism and lactate rises. The aim of resuscitation is to restore delivery above this critical threshold before cells are irreversibly damaged.

In sepsis there is an additional problem. Even when bulk delivery is adequate, blood may bypass capillary beds through shunts, and mitochondria may be unable to use the oxygen that arrives. This is why some septic patients have a high venous saturation and a high lactate at the same time: the oxygen is delivered but not used.`,
        },
        {
          title: 'Why blood pressure is a late sign',
          content: `Mean arterial pressure (MAP) is the product of cardiac output and systemic vascular resistance (SVR). When cardiac output falls, the sympathetic nervous system constricts arterioles and raises SVR, so the pressure is held near normal while flow to skin, gut, muscle and kidney is sacrificed to protect the brain and heart. A healthy young adult can lose up to 30% of the circulating blood volume with a near normal systolic pressure. The pressure falls only when compensation is exhausted, which may be shortly before cardiac arrest.

The practical lesson is that a "normal" blood pressure never excludes shock. Look instead for the signs of compensation: tachycardia, a narrowed pulse pressure, cool peripheries, slow capillary refill, tachypnoea, anxiety and a falling urine output.`,
        },
      ],
    },
    {
      title: 'Burden of Shock in Surgical Practice',
      content: `Shock is not a single disease, so its epidemiology is that of its causes. In surgical practice the two dominant causes worldwide are haemorrhage and sepsis.

- **Haemorrhage** is the leading cause of preventable death after injury. Most haemorrhagic trauma deaths occur within the first hours after injury, which is why the early phase of care matters so much. Outside trauma, surgeons meet haemorrhagic shock from upper and lower gastrointestinal bleeding, ruptured ectopic pregnancy, postpartum haemorrhage, ruptured aortic aneurysm, and postoperative bleeding.
- **Sepsis** is a global health priority. The Global Burden of Disease analysis published in 2020 estimated 48.9 million cases of sepsis and 11 million sepsis-related deaths worldwide in 2017, about one in five of all deaths, with the highest burden in sub-Saharan Africa. Surgical sources (peritonitis from perforated viscus or anastomotic leak, necrotising soft tissue infection, infected burns, pyomyositis, obstructed infected urinary tracts and infected wounds) are major contributors.
- **Cardiogenic shock** in surgical patients is usually perioperative myocardial infarction, arrhythmia or decompensation of pre-existing heart disease.
- **Obstructive shock** is classically traumatic (tension pneumothorax, cardiac tamponade) or thromboembolic (massive pulmonary embolism after surgery or immobility).

In Nigeria and much of West Africa, road traffic injury, interpersonal violence and obstetric haemorrhage provide a large and young population of patients with haemorrhagic shock, and late presentation of surgical infections (typhoid perforation, perforated peptic ulcer, neglected strangulated hernia, pyomyositis and necrotising fasciitis) makes septic shock a daily problem on our wards. Obstetric haemorrhage is recognised as a leading cause of maternal death in the country. Pre-hospital transport is often informal and slow, so patients frequently arrive late and already decompensated. Reliable national figures for the incidence of shock itself are not available, and the clinician should be wary of quoting precise local statistics. What is certain is that much of the mortality is avoidable with prompt recognition, early control of bleeding or sepsis, and sensible use of the resources that are present.`,
    },
    {
      title: 'Pathophysiology: From Cell to Organ Failure',
      content: `Whatever starts it, shock follows a common pathway once tissue oxygen delivery is inadequate. Understanding this pathway explains the clinical signs, the abnormal blood results, and why delayed treatment so often fails even when the original cause is corrected.`,
      subsections: [
        {
          title: 'Cellular consequences of hypoperfusion',
          content: `Without oxygen, pyruvate cannot enter the Krebs cycle and is converted to lactate, yielding only two molecules of ATP per glucose instead of more than thirty. The consequences cascade:

- **Lactic acidosis** develops as lactate and hydrogen ions accumulate.
- **Sodium–potassium ATPase pumps fail**, so sodium and water enter cells, which swell, and potassium leaks out, contributing to hyperkalaemia.
- **Calcium enters the cytoplasm**, activating proteases and phospholipases and damaging mitochondria.
- **Lysosomes rupture** and cells die by necrosis or apoptosis.
- **Damage-associated molecular patterns** released from dying cells activate the innate immune system, driving a systemic inflammatory response even in the absence of infection.

Restoring flow brings its own harm. Reperfusion delivers oxygen to ischaemic tissue that generates reactive oxygen species, and returns accumulated acid, potassium and inflammatory mediators to the central circulation. This ischaemia–reperfusion injury is part of why organ failure may continue to evolve after successful resuscitation.`,
        },
        {
          title: 'Neurohumoral compensation',
          content: `The body defends perfusion of the brain and heart through several overlapping responses:

- **Baroreceptor reflex**: falling stretch in the carotid sinus and aortic arch increases sympathetic outflow, causing tachycardia, increased contractility, arteriolar constriction and venoconstriction that mobilises blood from capacitance veins.
- **Catecholamine release** from the adrenal medulla reinforces these effects and raises blood glucose.
- **Renin–angiotensin–aldosterone system**: reduced renal perfusion releases renin; angiotensin II is a potent vasoconstrictor and aldosterone retains sodium and water.
- **Antidiuretic hormone (vasopressin)** is released, retaining water and causing vasoconstriction.
- **Transcapillary refill**: lower capillary hydrostatic pressure draws interstitial fluid into the vessels, which is why haemoglobin falls only gradually after haemorrhage.
- **Cortisol** release raises glucose and supports vascular responsiveness to catecholamines.

These responses explain the classic picture of compensated shock: tachycardia, pallor, cold clammy skin (sympathetic sweating and vasoconstriction), oliguria, thirst and hyperglycaemia. They are also why beta-blockers, old age, spinal cord injury and adrenal insufficiency make shock harder to recognise and harder to survive.`,
        },
        {
          title: 'Stages of shock',
          content: `Shock is conventionally described in three stages, which form a continuum rather than sharp categories.

| Stage | What is happening | Clinical picture |
|---|---|---|
| Compensated (non-progressive) | Neurohumoral responses maintain perfusion of vital organs | Tachycardia, cool peripheries, narrowed pulse pressure, near normal blood pressure, mild anxiety |
| Progressive (decompensated) | Compensation fails; anaerobic metabolism, acidosis and microvascular failure | Hypotension, confusion, oliguria, rising lactate, mottled skin |
| Irreversible | Cellular and organ damage persists despite restoration of flow | Refractory hypotension, multiple organ failure, death despite treatment |

The boundary between progressive and irreversible shock is recognised only in retrospect. The clinical message is that time spent in the progressive stage is the most dangerous determinant of outcome, and that the aim is always to intervene in the compensated stage.`,
        },
        {
          title: 'Microcirculation, inflammation and MODS',
          content: `In prolonged shock, precapillary arterioles relax under the influence of acidosis while postcapillary venules remain constricted, so blood pools in capillaries, fluid leaks into the interstitium and the effective circulating volume falls further. The endothelial glycocalyx, a fragile layer that normally limits leak, is shed in both haemorrhage and sepsis. Leukocytes adhere and activate, platelets aggregate, and microthrombi form.

The result is a **systemic inflammatory response** with capillary leak, which is self-perpetuating. Organs fail in a recognisable pattern: lungs (acute respiratory distress syndrome), kidneys (acute kidney injury), liver (cholestasis and coagulopathy), gut (loss of barrier function and ileus), brain (encephalopathy), and blood (disseminated intravascular coagulation). When two or more organ systems fail, the term **multiple organ dysfunction syndrome (MODS)** is used, and mortality rises with each additional organ.`,
        },
      ],
    },
    {
      title: 'Classification of Shock',
      content: `Classifying shock by mechanism is the single most useful step after recognising it, because each family needs different treatment. The modern classification has four families, reflecting the main failing component of the circulation: the volume in the tank (hypovolaemic), the pump (cardiogenic), an obstruction to flow (obstructive), or the pipes (distributive).

| Type | Primary problem | Common surgical causes | Skin | Jugular venous pressure |
|---|---|---|---|---|
| Hypovolaemic | Loss of circulating volume | Trauma, GI bleeding, ectopic pregnancy, burns, vomiting, diarrhoea, intestinal obstruction | Cold, pale, clammy | Low |
| Cardiogenic | Pump failure | Perioperative myocardial infarction, arrhythmia, decompensated heart failure, myocardial contusion | Cold, clammy | High |
| Obstructive | Obstruction to filling or outflow | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism | Cold, clammy | High |
| Distributive | Loss of vascular tone | Sepsis, anaphylaxis, spinal cord injury, adrenal crisis | Often warm early | Low or normal |

Mixed shock is common in surgical practice. A patient with faecal peritonitis is hypovolaemic from vomiting and third space losses, distributive from sepsis, and may develop septic cardiomyopathy. A trauma patient may be both bleeding and have a tension pneumothorax. Always ask whether more than one mechanism is present.`,
      subsections: [
        {
          title: 'Haemodynamic profiles',
          content: `The four families can be distinguished by their characteristic haemodynamic patterns, whether these are measured invasively or estimated at the bedside with ultrasound and clinical signs.

| Type | Preload (filling) | Cardiac output | Systemic vascular resistance | Venous oxygen saturation |
|---|---|---|---|---|
| Hypovolaemic | Low | Low | High | Low |
| Cardiogenic | High | Low | High | Low |
| Obstructive | High (tamponade, PE) | Low | High | Low |
| Distributive (septic, early) | Low or normal | Normal or high | Low | Normal or high |
| Neurogenic | Low | Low or normal (bradycardia) | Low | Variable |

The key bedside question that separates the cold, vasoconstricted forms is the state of the neck veins and the heart on ultrasound. Empty veins with a hyperdynamic heart suggest hypovolaemia; distended veins suggest a failing pump or an obstruction, and these patients may be harmed by large fluid boluses.`,
        },
        {
          title: 'Hypovolaemic shock',
          content: `Hypovolaemic shock may be **haemorrhagic** (loss of whole blood) or **non-haemorrhagic** (loss of plasma or water and electrolytes). Surgical examples of non-haemorrhagic loss include burns, intestinal obstruction with vomiting and sequestration of fluid in the bowel, high-output fistulae and stomas, severe diarrhoea, pancreatitis, and diuresis from hyperglycaemia. Haemorrhage may be **revealed** (external bleeding, haematemesis, melaena, vaginal bleeding) or **concealed** (chest, abdomen, retroperitoneum, pelvis, long bone fractures). The commonest error is to search only for visible blood.`,
        },
        {
          title: 'Cardiogenic and obstructive shock',
          content: `In **cardiogenic shock** the heart cannot generate an adequate output despite adequate filling. In the surgical patient think of perioperative myocardial infarction (often painless in the elderly and diabetic), new atrial fibrillation with a fast ventricular rate, severe valve disease, myocardial contusion after blunt chest trauma, and the septic cardiomyopathy that complicates severe sepsis.

In **obstructive shock** the heart itself may be normal, but blood cannot fill it or leave it. Tension pneumothorax and cardiac tamponade compress the heart and great veins; massive pulmonary embolism obstructs right ventricular outflow. These are among the most rapidly reversible causes of shock, if they are thought of.`,
        },
        {
          title: 'Distributive shock',
          content: `In **distributive shock** the vessels dilate inappropriately, so a normal blood volume is no longer enough to fill an enlarged vascular space, and capillary leak may add true volume loss. Sepsis is by far the commonest cause. Other causes are anaphylaxis, neurogenic shock after spinal cord injury above roughly the sixth thoracic level, adrenal crisis, and severe liver failure. Early septic shock may present with warm peripheries and bounding pulses ("warm shock"), which is easily missed by those who expect every shocked patient to be cold.`,
        },
      ],
    },
    {
      title: 'Clinical Recognition at the Bedside',
      content: `Shock is diagnosed clinically, at the bedside, from the history, examination and a few rapid tests. Waiting for laboratory confirmation wastes the time that matters most. The skill to develop is pattern recognition of hypoperfusion before hypotension, combined with a rapid search for the mechanism.`,
      subsections: [
        {
          title: 'The three windows of perfusion',
          content: `Three organs act as windows on tissue perfusion and can be examined in seconds:

- **Skin**: cold, pale, clammy or mottled skin, and a capillary refill time longer than about 3 seconds after pressing the fingertip or sternum. Mottling that spreads up from the knees is an ominous sign associated with higher mortality in septic shock.
- **Kidney**: urine output below 0.5 mL/kg/h in an adult. Catheterise any patient in established shock and measure hourly.
- **Brain**: anxiety, restlessness, agitation, confusion, drowsiness and finally coma. A restless, confused, combative trauma patient is hypoxic or hypoperfused until proved otherwise, not "drunk".

Add to these the vital signs: tachycardia, tachypnoea (often the earliest sign of metabolic acidosis), narrowed pulse pressure, and, late, hypotension. A systolic pressure below 90 mmHg or a mean arterial pressure below 65 mmHg is the conventional threshold for hypotension in adults, but a fall of 40 mmHg from a hypertensive patient's usual pressure may be just as significant.`,
        },
        {
          title: 'History pointing to the mechanism',
          content: `A short focused history often reveals the cause:

- **Trauma**: mechanism, time since injury, blood loss at the scene, chest pain or breathlessness, neck pain or limb weakness.
- **Bleeding**: haematemesis, melaena, rectal bleeding, vaginal bleeding, missed period (ectopic pregnancy), known aneurysm, anticoagulants, recent surgery.
- **Infection**: fever, rigors, abdominal pain, vomiting, urinary symptoms, wound pain, spreading redness, recent operation (anastomotic leak typically presents around the fifth to seventh postoperative day).
- **Cardiac**: chest pain, palpitations, known heart disease, breathlessness on lying flat.
- **Allergy**: new drug, antibiotic, contrast, blood product, latex or insect sting minutes before collapse.
- **Endocrine**: long-term steroid use, recent stopping of steroids, known adrenal or pituitary disease.
- **Drugs**: beta-blockers and calcium channel blockers blunt the tachycardia of shock; antihypertensives and diuretics reduce reserve.`,
        },
        {
          title: 'Examination for the cause',
          content: `Examine quickly but completely, with the patient fully exposed (and then kept warm):

- **Neck veins**: flat in hypovolaemia and distributive shock; distended in tension pneumothorax, tamponade, massive PE and cardiogenic shock. In a hypovolaemic trauma patient the veins may not distend even with tamponade until volume is restored.
- **Chest**: tracheal deviation, absent breath sounds and hyper-resonance (tension pneumothorax); dullness (haemothorax); crackles (heart failure, ARDS).
- **Heart**: muffled sounds, new murmur, irregular rhythm.
- **Abdomen**: distension, guarding, rigidity, bruising; pelvic instability; rectal and vaginal examination when relevant.
- **Limbs**: deformity and swelling of femoral fractures (each closed femoral shaft fracture can conceal roughly 1–1.5 litres of blood); urticaria and angioedema; spreading cellulitis, crepitus or skin necrosis of necrotising infection.
- **Neurology**: flaccid paralysis and priapism with warm peripheries and bradycardia suggest neurogenic shock.`,
        },
        {
          title: 'Shock index and early warning scores',
          content: `The **shock index** is heart rate divided by systolic blood pressure. A normal value is roughly 0.5–0.7. A value above about 0.9 suggests significant hypovolaemia even when both numbers look individually acceptable, and a value above 1.0 in trauma is associated with the need for transfusion. For example, a pulse of 115 and systolic pressure of 110 gives a shock index above 1.0 in a patient whose pressure "looks fine".

**Early warning scores** such as the UK National Early Warning Score (NEWS2) combine respiratory rate, oxygen saturation, temperature, systolic pressure, pulse and consciousness into a single number. Their value on a busy surgical ward lies in forcing regular complete observations and an escalation response. Any rising score, and any single severely deranged parameter, should prompt a doctor's review.

The **quick SOFA (qSOFA)** score (respiratory rate of 22/min or more, altered mentation, systolic pressure of 100 mmHg or less) identifies infected patients at higher risk of death, but the 2021 Surviving Sepsis Campaign guideline recommends against using it alone as a screening tool, because it is insensitive. A patient may have septic shock with a qSOFA below 2.`,
        },
        {
          title: 'Grading haemorrhage: the ATLS classes',
          content: `The Advanced Trauma Life Support (ATLS) programme grades acute haemorrhage into four classes according to the estimated percentage of circulating blood volume lost. An adult's circulating volume is about 70 mL/kg (roughly 5 litres in a 70 kg adult); a child's is 80–90 mL/kg. The table follows the ATLS tenth edition, which emphasises trends and base deficit rather than fixed heart rate thresholds.

| Parameter | Class I | Class II (mild) | Class III (moderate) | Class IV (severe) |
|---|---|---|---|---|
| Blood loss (% volume) | Under 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss in 70 kg adult | Under 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or slightly raised | Raised | Markedly raised |
| Blood pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state (GCS) | Normal | Normal | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to −2 | −2 to −6 | −6 to −10 | Beyond −10 |
| Need for blood products | Monitor | Possible | Yes | Massive transfusion protocol |

The classes are a teaching scaffold, not a precise measuring device. Young fit patients compensate for longer; the elderly, those on beta-blockers, pregnant women (who have a larger blood volume) and athletes (with a low resting heart rate) may not fit the pattern. The two most important lessons are that hypotension in an adult trauma patient usually means at least 30% of the blood volume has been lost, and that a reduced pulse pressure and rising heart rate are earlier and more reliable signs than the systolic pressure.`,
        },
        {
          title: 'Where the blood is hiding',
          content: `In a shocked trauma patient without obvious external bleeding, the blood is in one or more of five places, often remembered as "on the floor and four more":

1. On the floor: external bleeding from scalp, limb or other wounds, including what was lost at the scene.
2. Chest: haemothorax, found on examination, chest radiograph or ultrasound.
3. Abdomen: solid organ or mesenteric injury, found with ultrasound (FAST) or, in stable patients, CT.
4. Pelvis and retroperitoneum: pelvic fracture, found on examination and pelvic radiograph.
5. Long bones: femoral and multiple long bone fractures, found on examination.

Scalp lacerations bleed far more than students expect, particularly in children, and should be stapled or sutured early.`,
        },
      ],
    },
    {
      title: 'Investigations and Monitoring',
      content: `Investigations in shock serve three purposes: to confirm hypoperfusion and gauge its severity, to identify the cause, and to monitor the response to treatment. None should delay resuscitation, and many can be sent from the first cannula.`,
      subsections: [
        {
          title: 'Lactate, blood gas and base deficit',
          content: `**Serum lactate** is the single most useful biochemical marker of hypoperfusion. A value above 2 mmol/L is abnormal, and above 4 mmol/L indicates severe hypoperfusion with high mortality. Lactate should be measured early and repeated within 2–4 hours; a falling lactate is reassuring, a rising one is a warning. Remember that lactate can be raised for other reasons (liver failure, metformin, adrenaline infusion, seizures, thiamine deficiency), and that a normal lactate does not exclude early shock.

An **arterial or venous blood gas** gives pH, bicarbonate and **base deficit**, which is a good marker of the severity of haemorrhagic shock and correlates with transfusion requirement and mortality. It also gives rapid haemoglobin, potassium, ionised calcium and glucose. Venous samples are adequate for pH, lactate and base deficit in most cases; arterial samples are needed for accurate oxygenation.`,
        },
        {
          title: 'Blood tests and their pitfalls',
          content: `Send blood for:

- **Group and cross-match** (or group and save), early and with clear labelling. In massive haemorrhage, request emergency uncrossmatched group O blood if needed.
- **Full blood count**: the initial haemoglobin after acute haemorrhage can be **normal**, because whole blood is lost in proportion and haemodilution takes hours. A normal haemoglobin never excludes major bleeding. White cell count may be high or low in sepsis.
- **Coagulation screen** (prothrombin time, activated partial thromboplastin time, fibrinogen) and platelets: coagulopathy is common in trauma and sepsis. Where available, viscoelastic testing guides targeted replacement.
- **Urea, creatinine and electrolytes**: acute kidney injury, hyperkalaemia, and the raised urea of upper GI bleeding.
- **Liver function, amylase or lipase**, glucose and calcium as indicated.
- **Blood cultures** (at least two sets) before antibiotics in suspected sepsis, provided this causes no significant delay.
- **Pregnancy test** in every woman of reproductive age with shock or abdominal pain.
- **Troponin and ECG** when cardiogenic shock or myocardial infarction is possible.`,
        },
        {
          title: 'Point-of-care ultrasound',
          content: `Bedside ultrasound has transformed the evaluation of shock and is increasingly available even in small hospitals. Structured protocols (for example the RUSH approach: pump, tank and pipes) look at:

- **Heart**: pericardial effusion with right heart collapse (tamponade), a dilated right ventricle (massive PE), a poorly contracting left ventricle (cardiogenic), or a small hyperdynamic heart (hypovolaemia or vasodilatation).
- **Inferior vena cava**: a small collapsing IVC suggests low filling; a large non-collapsing IVC suggests high right-sided pressure. It is a guide, not a precise measure of fluid responsiveness.
- **Pleura and lungs**: absent lung sliding (pneumothorax), effusion or haemothorax, diffuse B-lines (pulmonary oedema).
- **Abdomen (FAST)**: free fluid in the hepatorenal pouch, splenorenal space, pelvis and pericardium.
- **Aorta**: aneurysm.
- **Leg veins**: deep vein thrombosis supporting the diagnosis of PE.

In trauma, a positive FAST in a haemodynamically unstable patient is an indication for laparotomy. A negative FAST does not exclude retroperitoneal or hollow viscus injury.`,
        },
        {
          title: 'Monitoring and resuscitation endpoints',
          content: `The minimum monitoring for every shocked patient is frequent pulse, blood pressure, respiratory rate, oxygen saturation, temperature, consciousness and hourly urine output via a catheter, with a fluid balance chart.

| Endpoint | Target in most adults | Comment |
|---|---|---|
| Mean arterial pressure | At least 65 mmHg | Lower targets in active haemorrhage before control; higher in head injury |
| Urine output | Over 0.5 mL/kg/h | 1 mL/kg/h in children; unreliable after diuretics or in AKI |
| Lactate | Falling, towards under 2 mmol/L | Repeat every 2–4 hours |
| Capillary refill | 3 seconds or less | ANDROMEDA-SHOCK supported its use as a target |
| Mental state | Improving | Confounded by sedation and head injury |
| Haemoglobin | Above 70 g/L in most | Higher in active bleeding or ischaemic heart disease |

**Central venous pressure (CVP)** measured through a central line is a poor predictor of fluid responsiveness when used as a single number and should not be used alone to decide on fluid. Trends and dynamic tests are more useful. The **passive leg raise** test (moving the patient from semi-recumbent to supine with the legs raised to 45 degrees for about a minute to autotransfuse roughly 300 mL of venous blood) predicts fluid responsiveness if it raises cardiac output or pulse pressure, and is reversible. **Central venous oxygen saturation** below about 70% suggests inadequate delivery. An **arterial line** is valuable when vasopressors are needed.`,
        },
      ],
    },
    {
      title: 'General Principles of Resuscitation',
      content: `Whatever the cause, the first minutes of care for a shocked patient follow the same structure. The aim is to restore oxygen delivery while simultaneously identifying and treating the cause. The ABCDE approach provides the framework, and the cardinal rule is: **resuscitate, identify, and treat the cause at the same time, not one after another**. Call for senior help early; shock is a team activity.`,
      subsections: [
        {
          title: 'The first ten minutes',
          content: `1. Call for help: senior surgeon, anaesthetist, and blood bank if haemorrhage is suspected.
2. Airway: ensure patency; in trauma protect the cervical spine.
3. Breathing: high-flow oxygen through a non-rebreathing mask at 15 L/min initially, then titrated to saturations of 94–98% (88–92% in those at risk of hypercapnic respiratory failure). Look for and treat tension pneumothorax immediately.
4. Circulation: control external bleeding with direct pressure or a tourniquet; insert two large-bore peripheral cannulae (14 or 16 gauge) in the antecubital fossae; send blood; start warmed fluid or blood.
5. Disability: Glasgow Coma Scale, pupils and capillary glucose.
6. Exposure: examine fully, then prevent hypothermia with blankets and warmed fluids.
7. Catheterise, attach monitoring, and reassess after every intervention.

If peripheral access fails, use **intraosseous** access (proximal tibia or humeral head), which can be placed in under a minute in adults and children and accepts blood and drugs. Venous cutdown at the long saphenous vein at the ankle is an alternative skill worth keeping. Central lines are not a first resuscitation line: they are slow to place and long narrow catheters flow less than short wide peripheral ones (flow follows Poiseuille's law, rising with the fourth power of radius and falling with length).`,
        },
        {
          title: 'Choosing the fluid',
          content: `Fluids are drugs, with indications, doses and side effects.

| Fluid | Main use in shock | Notes |
|---|---|---|
| Balanced crystalloid (Hartmann's, Ringer's lactate) | First-line for most non-haemorrhagic shock and sepsis | Less hyperchloraemic acidosis than saline; SMART trial suggested fewer major kidney events |
| 0.9% sodium chloride | Acceptable alternative; preferred in severe hyponatraemia and head injury | Large volumes cause hyperchloraemic metabolic acidosis |
| Blood and components | Haemorrhagic shock | Restores oxygen carrying and clotting; give early in major bleeding |
| Human albumin | Adjunct in sepsis when large volumes of crystalloid have been given | Expensive; SAFE trial showed no overall survival advantage over saline |
| Hydroxyethyl starch | Should not be used | More renal replacement therapy in ICU patients (CHEST) and higher mortality in severe sepsis (6S) |
| Dextrose solutions | Not resuscitation fluids | Distribute throughout body water; cause hyponatraemia |

Crystalloids distribute into the whole extracellular space, so it is classically taught that only about a quarter of a litre stays in the vessels after an hour. In haemorrhage, large crystalloid volumes dilute clotting factors and platelets, worsen acidosis and hypothermia and are associated with higher mortality, which is why modern trauma care moves to blood early.`,
        },
        {
          title: 'Fluid challenges, not fluid floods',
          content: `Give fluid as a **bolus with a question attached**. In an adult, give 250–500 mL of crystalloid over 10–15 minutes (or a passive leg raise), then reassess pulse, blood pressure, capillary refill, mental state and urine output. If the patient improves and then deteriorates again, they are fluid responsive and need more, as well as a diagnosis. If there is no improvement, or if signs of overload appear (rising JVP, crackles, falling saturations, B-lines on ultrasound), stop and think: the patient may need a vasopressor, an inotrope, a chest drain, a pericardiocentesis, blood, or an operation.

Only about half of shocked patients are fluid responsive. Excess fluid is not harmless: it causes tissue oedema, impaired gut function, anastomotic oedema, ARDS, abdominal compartment syndrome and higher mortality. The goal is the right amount at the right time, and then active de-escalation once shock has resolved.`,
        },
        {
          title: 'Burn shock: a planned hypovolaemia',
          content: `Major burns cause a distinctive non-haemorrhagic hypovolaemic shock. Heat injury and the inflammatory mediators it releases make capillaries leak plasma into burned and unburned tissue, most rapidly over the first 8–12 hours, so the patient loses circulating volume without losing red cells and the haematocrit rises. Unlike other forms of shock, the fluid need can be predicted from the size of the burn and the patient's weight, and resuscitation is planned from the time of injury rather than from arrival.

- **Estimate the burn size** with the rule of nines in adults (or a Lund and Browder chart, which is essential in children because the head is proportionally larger). The patient's palm with fingers is roughly 1% of body surface area. Count only partial-thickness and full-thickness burns; simple erythema is not included.
- **Who needs formal resuscitation**: adults with burns of about 15% or more and children with burns of about 10% or more are commonly given formal IV resuscitation (ATLS uses 20% in adults; thresholds differ between guidelines).
- **Starting volume (unit protocol, ATLS tenth edition)**: rate × body weight (kg) × %TBSA of Hartmann's solution over 24 hours, with a rate of 2 mL/kg/%TBSA in adults with thermal burns, 3 mL/kg/%TBSA in children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg/%TBSA for high-voltage electrical injury. The historical Parkland formula (4 mL/kg/%TBSA for every thermal burn) is now replaced by ATLS 2 mL for adult thermal burns, because it led to over-resuscitation (fluid creep). In every formula, half is given in the first 8 hours **from the time of the burn** and the remainder over the next 16 hours.
- **Titrate, do not follow blindly**: the formula is only a starting rate. Adjust hourly to a urine output of about 0.5 mL/kg/h in adults and 1 mL/kg/h in children under 30 kg (higher, about 1–1.5 mL/kg/h, when there is myoglobinuria after electrical injury). Over-resuscitation ("fluid creep") causes oedema, conversion of burn depth, compartment syndromes of the limbs and abdomen, and pulmonary oedema.
- **Children** also need maintenance fluid containing glucose in addition to the resuscitation fluid, with regular glucose checks.
- **Look for other causes** if a burned patient is shocked within the first hour: early shock is unusual from the burn alone and suggests associated trauma, carbon monoxide or cyanide poisoning, or a delay in presentation.

Circumferential full-thickness burns of the chest or limbs may need escharotomy to allow ventilation or limb perfusion. Early referral to a burns unit, if one is reachable, follows national criteria.`,
        },
        {
          title: 'Vasopressors and inotropes',
          content: `When adequate fluid has been given and the mean arterial pressure remains below 65 mmHg, vasopressors are needed. They should be given through a central line where possible, but in an emergency **noradrenaline can be started through a good large peripheral cannula** in a proximal vein while central access is arranged, with frequent checks for extravasation.

| Drug | Main action | Main use | Typical adult starting dose |
|---|---|---|---|
| Noradrenaline | Alpha-1 vasoconstriction, some beta-1 | First-line in septic and most vasodilatory shock | 0.05–0.1 micrograms/kg/min IV infusion, titrated to MAP |
| Adrenaline | Beta-1 and alpha-1 | Anaphylaxis; second-line or alternative in septic shock; low output states | 0.05–0.1 micrograms/kg/min IV infusion; 0.5 mg IM in anaphylaxis |
| Vasopressin | V1 vasoconstriction | Added to noradrenaline in septic shock to reduce its dose | Fixed dose, up to 0.03 units/min IV |
| Dobutamine | Beta-1 inotrope, vasodilator | Low cardiac output with adequate filling (cardiogenic, septic cardiomyopathy) | 2.5–5 micrograms/kg/min IV, titrated |
| Dopamine | Dose-dependent mixed effects | No longer recommended routinely; more arrhythmias than noradrenaline | Avoid where noradrenaline is available |

Vasopressors raise pressure but do not replace volume. In hypovolaemia they may produce a reassuring number while the gut and kidney starve. In haemorrhagic shock they are used only briefly while bleeding is being controlled, never as a substitute for blood and surgery.`,
        },
      ],
    },
    {
      title: 'Haemorrhagic Shock: Trauma and Surgical Bleeding',
      content: `Haemorrhagic shock is the shock state most specific to surgery, because its definitive treatment is usually mechanical: stop the bleeding. The modern approach is **damage control resuscitation (DCR)**, which combines early haemorrhage control, permissive hypotension, early balanced blood products and the prevention of the "lethal triad" of hypothermia, acidosis and coagulopathy. The guiding principle is simple: **the patient needs blood and a surgeon, not litres of crystalloid**.`,
      subsections: [
        {
          title: 'Controlling the bleeding first',
          content: `- **External bleeding**: firm direct pressure; wound packing; a commercial or improvised tourniquet applied high and tight on a limb for life-threatening extremity bleeding (note the time of application).
- **Pelvic fracture**: a pelvic binder or a sheet tied firmly at the level of the greater trochanters (not the iliac crests) reduces pelvic volume and venous bleeding.
- **Long bone fractures**: traction splinting of femoral fractures reduces blood loss and pain.
- **Scalp wounds**: rapid closure with sutures or staples.
- **Internal bleeding**: the definitive answer is an operation (laparotomy, thoracotomy), angioembolisation where available, or endoscopic therapy for GI bleeding.

The patient who does not respond to the initial bolus of blood or fluid, or responds only transiently, is still bleeding and needs haemorrhage control now. In a non-responder, the operating theatre is part of resuscitation, not something that follows it.`,
        },
        {
          title: 'Response to initial resuscitation',
          content: `ATLS describes three patterns of response to the first litre of fluid or first units of blood:

| Response | Vital signs | Likely blood loss | Action |
|---|---|---|---|
| Rapid response | Return to normal and stay normal | Under 15–20%, bleeding has stopped | Observe; type-specific blood rarely needed; surgical consultation |
| Transient response | Improve, then deteriorate | Ongoing 20–40% | Continuing bleeding; blood needed; likely operation or embolisation |
| Minimal or no response | Remain abnormal | Over 40% or non-haemorrhagic cause | Immediate blood, massive transfusion protocol, urgent haemorrhage control; consider tension, tamponade |

A non-responder who is not bleeding should prompt a search for another cause: tension pneumothorax, cardiac tamponade, myocardial contusion, or neurogenic shock.`,
        },
        {
          title: 'Permissive hypotension',
          content: `Before bleeding is surgically controlled, pushing the blood pressure up to normal with fluid raises the pressure across fresh clots, dislodges them and dilutes clotting factors ("popping the clot"). **Permissive (hypotensive) resuscitation** accepts a lower than normal pressure until haemorrhage control: commonly a systolic pressure of about 80–90 mmHg or a palpable radial pulse with preserved consciousness, in adults with penetrating or blunt torso trauma.

Permissive hypotension is a **bridge to haemorrhage control**, measured in minutes to an hour or so, not a strategy for hours of delay. It is **contraindicated in traumatic brain injury**, where cerebral perfusion depends on systemic pressure; ATLS suggests a systolic pressure of at least 100–110 mmHg depending on age in head-injured patients. It is also used with caution in the elderly and those with known hypertension or ischaemic heart disease.`,
        },
        {
          title: 'Blood products and massive transfusion',
          content: `Massive haemorrhage is variously defined (for example loss of one blood volume in 24 hours, or transfusion of 10 or more units of red cells in 24 hours, or ongoing loss of 150 mL/min). The practical trigger is clinical: a patient who is bleeding fast and not responding. Every hospital should have a **massive transfusion protocol (MTP)** that releases blood components in fixed packs without repeated phone calls.

- **Ratio**: give red cells, plasma and platelets in a balanced ratio approaching 1:1:1. The PROPPR trial (2015) found that 1:1:1 compared with 1:1:2 achieved haemostasis more often and reduced deaths from exsanguination at 24 hours, though 30-day mortality was not significantly different.
- **Fibrinogen**: replace with cryoprecipitate or fibrinogen concentrate when fibrinogen falls below about 1.5 g/L.
- **Calcium**: citrate in stored blood binds calcium; check ionised calcium and give calcium (for example 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate IV) when it is low.
- **Warm everything**: use a blood warmer and warm the patient.
- **Whole blood**: fresh whole blood from screened donors is used in military and some low-resource settings and provides red cells, plasma and platelets together; it must still be screened for transfusion-transmissible infections.
- **Stop the protocol** when bleeding is controlled, and switch to laboratory-guided replacement.`,
        },
        {
          title: 'Tranexamic acid',
          content: `**Tranexamic acid (TXA)** is an inexpensive antifibrinolytic that should be in every emergency room. The CRASH-2 trial (2010), which enrolled over 20,000 bleeding trauma patients, showed that TXA reduced all-cause mortality and death from bleeding, with the greatest benefit when given early. Given more than 3 hours after injury it appeared to increase the risk of death from bleeding.

The adult trauma dose is **1 g IV over 10 minutes within 3 hours of injury, followed by 1 g IV infused over 8 hours**. The WOMAN trial (2017) showed that TXA reduced death due to bleeding in postpartum haemorrhage when given early, and it is now part of WHO recommendations for PPH. In upper gastrointestinal bleeding, however, the HALT-IT trial (2020) showed no reduction in death and an increase in venous thromboembolic events with high-dose TXA, so it is not recommended routinely for GI bleeding. This contrast is a good example of why each indication needs its own evidence.`,
        },
        {
          title: 'The lethal triad and damage control surgery',
          content: `**Hypothermia, acidosis and coagulopathy** reinforce each other: cold impairs clotting enzymes and platelets, acidosis impairs clotting and cardiac function, and coagulopathy causes more bleeding, more transfusion and more cold. Hypocalcaemia is increasingly added as a fourth element. A patient with a core temperature below 35°C, a pH below about 7.2 and clinical coagulopathy (oozing from all raw surfaces) will not survive a long definitive operation.

**Damage control surgery** responds by doing only what is necessary to save life: control haemorrhage (packing, ligation, shunting, splenectomy), control contamination (stapling or tying off injured bowel without anastomosis), and close temporarily (for example a sterile bag or vacuum dressing over the open abdomen). The patient then goes to the intensive care unit (or the best available equivalent) for warming, correction of acidosis and coagulopathy, and returns to theatre for definitive repair, typically after 24–48 hours. The decision to switch to damage control should be made early, ideally within minutes of opening the abdomen, not after the patient has become cold and coagulopathic on the table.`,
        },
        {
          title: 'Non-traumatic surgical bleeding',
          content: `The same principles apply to bleeding outside trauma:

- **Upper GI bleeding**: resuscitate, risk stratify (for example with the Glasgow–Blatchford score), give a proton pump inhibitor, and arrange urgent endoscopy for haemostasis. Use a restrictive transfusion threshold (about 70 g/L, higher in ischaemic heart disease) in stable patients, which was associated with lower mortality in a landmark 2013 trial. Variceal bleeding additionally needs terlipressin or octreotide and antibiotics. Surgery is for endoscopic failure.
- **Ruptured ectopic pregnancy**: a young woman with abdominal pain, shock and a positive pregnancy test needs immediate laparotomy; do not wait for the patient to "stabilise", because she will not until the bleeding tube is clamped. Autotransfusion of filtered blood from the peritoneal cavity is used in some African hospitals when banked blood is unavailable.
- **Postoperative bleeding**: tachycardia, falling urine output, abdominal distension or blood in drains after surgery means return to theatre is likely; correct coagulopathy and inform the operating surgeon early. Drains can block, so a quiet drain does not exclude bleeding.
- **Ruptured abdominal aortic aneurysm**: permissive hypotension and immediate transfer to theatre.`,
        },
      ],
    },
    {
      title: 'Septic Shock in the Surgical Patient',
      content: `Sepsis is the commonest cause of shock on the surgical ward and the commonest cause of late death after surgery and trauma. The surgeon's distinctive contribution is **source control**: draining pus, removing dead or infected tissue and closing leaking bowel. No antibiotic can sterilise a perforated colon or penetrate an undrained abscess.`,
      subsections: [
        {
          title: 'Definitions: Sepsis-3',
          content: `The Third International Consensus Definitions (Sepsis-3, 2016) replaced the older SIRS-based definitions:

- **Sepsis** is life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is identified by an acute increase in the Sequential Organ Failure Assessment (SOFA) score of 2 points or more.
- **Septic shock** is a subset of sepsis in which circulatory and cellular abnormalities are profound enough to substantially increase mortality. It is identified clinically by a **vasopressor requirement to maintain a mean arterial pressure of 65 mmHg or more AND a serum lactate above 2 mmol/L, despite adequate fluid resuscitation**.

The older SIRS criteria (abnormal temperature, heart rate, respiratory rate and white cell count) are sensitive but non-specific: most postoperative patients meet them at some point. Sepsis-3 focuses attention on organ dysfunction, which is what kills. On the ward, any infected patient with new confusion, hypotension, tachypnoea, oliguria or a raised lactate has sepsis until proved otherwise.`,
        },
        {
          title: 'The first hour of septic shock',
          content: `The Surviving Sepsis Campaign (SSC) 2021 guideline sets out the core early actions. In a surgical patient with suspected septic shock:

1. Measure lactate, and repeat it if it is above 2 mmol/L.
2. Take blood cultures (and cultures from the likely source) before antibiotics, without delaying them.
3. Give broad-spectrum IV antibiotics as soon as possible, ideally **within one hour** of recognising septic shock or probable sepsis.
4. For sepsis-induced hypoperfusion or shock, give crystalloid; the guideline suggests at least 30 mL/kg within the first 3 hours, in reassessed boluses, using balanced crystalloids in preference to saline.
5. Start a vasopressor (noradrenaline first-line) if hypotension persists during or after fluid, targeting a MAP of 65 mmHg.
6. Identify the source urgently and plan source control.

The 30 mL/kg figure is a weak recommendation from low-quality evidence. In patients with heart failure, kidney failure, severe malnutrition or established capillary leak, give fluid in smaller boluses with frequent reassessment rather than as a single fixed volume.`,
        },
        {
          title: 'Antibiotic choice',
          content: `The empirical choice depends on the likely source, local resistance patterns and whether the infection was acquired in hospital. Principles:

- Cover the organisms of the source. Intra-abdominal sepsis needs cover for Gram-negative bacilli and anaerobes (for example a third-generation cephalosporin with metronidazole, or piperacillin–tazobactam, according to local policy). Necrotising soft tissue infection needs broad cover including streptococci, staphylococci, anaerobes and Gram-negatives, often with clindamycin added for its anti-toxin effect.
- Hospital-acquired infection after recent antibiotics needs wider Gram-negative cover according to local antibiograms, as extended-spectrum beta-lactamase-producing organisms are common in many Nigerian hospitals.
- Give the first dose in full and on time; do not wait for the ward round.
- Review daily, de-escalate according to culture results, and stop when the source is controlled and the patient has recovered.

Know your hospital's antibiotic policy and microbiology patterns, because guidelines from high-income countries may not match local resistance.`,
        },
        {
          title: 'Source control',
          content: `The SSC guideline recommends that a source requiring emergency control be identified or excluded quickly, and that source control be carried out as soon as medically and logistically practical. In surgical practice this means:

- **Peritonitis** (perforated peptic ulcer, typhoid perforation, perforated appendix, anastomotic leak, strangulated bowel): laparotomy, repair or resection, peritoneal lavage; in the unstable patient a damage control approach with stoma rather than anastomosis.
- **Abscess**: percutaneous or open drainage.
- **Necrotising fasciitis**: urgent radical debridement back to bleeding healthy tissue, with planned re-look within about 24 hours.
- **Infected devices and lines**: remove them.
- **Obstructed infected urinary tract or biliary tree**: decompress (nephrostomy, stent, ERCP or surgical drainage).

Resuscitation and source control run in parallel. Waiting for a septic patient with faecal peritonitis to "stabilise" before operating often means waiting for him to die; the unstable patient usually becomes stable only after the source is removed. What resuscitation in the hours before theatre should achieve is a patient optimised enough to survive anaesthesia: fluid, antibiotics, vasopressors if needed, and correction of potassium and glucose.`,
        },
        {
          title: 'Ongoing care in septic shock',
          content: `- **Vasopressors**: noradrenaline first-line; add vasopressin (or adrenaline) if the noradrenaline dose is rising high.
- **Corticosteroids**: the SSC 2021 guideline suggests IV hydrocortisone 200 mg per day (for example 50 mg every 6 hours) for adults with septic shock and an ongoing requirement for vasopressor therapy, defined in the guideline as noradrenaline (or equivalent) of at least 0.25 micrograms/kg/min for at least 4 hours after starting.
- **Transfusion**: a restrictive threshold of 70 g/L in adults without active bleeding or myocardial ischaemia.
- **Glucose**: treat when glucose is persistently above 10 mmol/L, targeting roughly 8–10 mmol/L, and avoid hypoglycaemia.
- **Venous thromboembolism prophylaxis**, stress ulcer prophylaxis in those with risk factors, early enteral nutrition when the gut can be used.
- **Fluid de-escalation** once shock resolves, to avoid the harms of positive fluid balance.
- **Bicarbonate** is not given routinely to raise pH; it may be considered in severe metabolic acidosis (pH 7.2 or lower) with acute kidney injury.`,
        },
      ],
    },
    {
      title: 'Cardiogenic and Obstructive Shock',
      content: `In these forms of shock the neck veins are usually distended and the lungs or heart give the clue. They share a danger: large fluid boluses may worsen them. Obstructive shock is among the most rewarding diagnoses in medicine, because the treatment is mechanical, fast and often dramatically effective.`,
      subsections: [
        {
          title: 'Tension pneumothorax',
          content: `Air enters the pleural space through a one-way valve and cannot escape. Rising intrapleural pressure collapses the lung, shifts the mediastinum, kinks the great veins and stops venous return. It is a **clinical diagnosis**: respiratory distress, tachycardia, hypotension, absent breath sounds and hyper-resonance on one side, distended neck veins, and tracheal deviation away from the affected side (a late and unreliable sign). It is especially likely in trauma patients and in anyone on positive pressure ventilation.

Do **not** wait for a chest radiograph. Decompress immediately:

- **Needle decompression**: ATLS tenth edition recommends the fourth or fifth intercostal space just anterior to the midaxillary line in adults (the chest wall is thinner there than at the classic second intercostal space in the midclavicular line, which remains an option and is used in children). Use a long cannula.
- **Finger thoracostomy**: in the same lateral site, an incision and blunt dissection into the pleural space; definitive and preferred by many trauma teams, especially in ventilated patients.
- Follow with a **chest drain** in the fifth intercostal space, just anterior to the midaxillary line, within the "safe triangle".`,
        },
        {
          title: 'Cardiac tamponade',
          content: `Blood or fluid in the non-distensible pericardium compresses the heart and prevents diastolic filling. In surgery it follows penetrating chest trauma (a stab wound in the "cardiac box" between the nipples and from clavicles to costal margins), blunt trauma, and cardiac surgery. **Beck's triad** (hypotension, distended neck veins and muffled heart sounds) is classic but often incomplete; neck veins may be flat in a hypovolaemic patient. **Pulsus paradoxus** (a fall in systolic pressure of more than 10 mmHg on inspiration) and electrical alternans may be present.

Ultrasound shows pericardial fluid with diastolic collapse of the right heart. In traumatic tamponade the definitive treatment is **operative**: sternotomy or thoracotomy with pericardiotomy and repair. Pericardiocentesis is a temporising measure when surgery is not immediately possible, and clotted blood may not aspirate. In the arrested patient with penetrating chest trauma, resuscitative thoracotomy by a trained surgeon may be lifesaving. Fluid buys a little time by raising filling pressure.`,
        },
        {
          title: 'Massive pulmonary embolism',
          content: `Postoperative patients, particularly after pelvic, orthopaedic, cancer and prolonged operations, and immobile trauma patients are at high risk. Massive (high-risk) PE presents with sudden breathlessness, chest pain, hypoxia, hypotension or collapse, distended neck veins and a dilated right ventricle on ultrasound. The ECG may show sinus tachycardia, right heart strain or the S1Q3T3 pattern.

Treatment is supportive (oxygen, cautious fluid, noradrenaline) plus reperfusion. Systemic thrombolysis is the standard for high-risk PE, but the European Society of Cardiology guideline lists major surgery or trauma within the previous 3 weeks as a contraindication. In the postoperative patient the decision weighs the risk of death from PE against that of surgical bleeding and must be made by a senior; surgical embolectomy or catheter-directed therapy is preferred where available, and thrombolysis may still be justified in a patient who is dying of PE. Unfractionated heparin is preferred to low molecular weight heparin in unstable patients because it can be reversed and is compatible with thrombolysis. The best treatment remains **prevention**: risk assessment and thromboprophylaxis for every surgical admission.`,
        },
        {
          title: 'Cardiogenic shock',
          content: `Perioperative myocardial infarction may be painless and present only as hypotension, breathlessness or confusion. Get an ECG and troponin and involve cardiology early. Management principles:

- Oxygen if hypoxic; treat arrhythmias (synchronised cardioversion for unstable tachyarrhythmias).
- Give fluid cautiously only if there is no pulmonary oedema and the heart is under-filled.
- Use noradrenaline to restore pressure, and dobutamine to improve cardiac output where perfusion remains poor.
- Revascularisation (primary percutaneous coronary intervention) for acute myocardial infarction where available; antiplatelet and anticoagulant therapy must be balanced against surgical bleeding.

Septic cardiomyopathy and myocardial contusion are reminders that cardiogenic shock in a surgical patient often coexists with another mechanism.`,
        },
      ],
    },
    {
      title: 'Anaphylaxis, Neurogenic Shock and Adrenal Crisis',
      content: `These distributive states are less common than septic shock but appear in every surgeon's career, often in theatre or the emergency room, and each has a specific treatment that is easy to forget under pressure.`,
      subsections: [
        {
          title: 'Anaphylaxis',
          content: `Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction, with rapidly developing airway, breathing or circulation problems, usually with skin and mucosal changes. In surgical practice the usual triggers are antibiotics (especially beta-lactams), neuromuscular blocking drugs, chlorhexidine, latex, colloids, contrast media and blood products. Skin signs may be absent in up to a fifth of cases, and in the anaesthetised patient the first sign may be hypotension or bronchospasm alone.

Management, following the Resuscitation Council UK guideline:

1. Remove the trigger if possible (stop the infusion).
2. Call for help; lie the patient flat (sit up if breathing is the main problem; left lateral if pregnant).
3. Give **intramuscular adrenaline** into the anterolateral thigh: adults and children over 12 years 500 micrograms (0.5 mL of 1 mg/mL), children 6–12 years 300 micrograms, children 6 months to 6 years 150 micrograms, infants under 6 months 100–150 micrograms.
4. Repeat IM adrenaline after 5 minutes if there is no improvement.
5. Give high-flow oxygen and an IV crystalloid bolus (500–1,000 mL in adults, 10 mL/kg in children).
6. If there is no response after two IM doses, this is refractory anaphylaxis and needs an adrenaline infusion under expert guidance.

Antihistamines and corticosteroids are no longer first-line and must never delay adrenaline. Take mast cell tryptase samples, observe the patient, report the reaction and document the allergy clearly.`,
        },
        {
          title: 'Neurogenic shock',
          content: `Neurogenic shock follows spinal cord injury above about the sixth thoracic level, when loss of sympathetic outflow causes vasodilatation and unopposed vagal tone causes bradycardia. The patient is **hypotensive with warm, dry peripheries and a slow or normal pulse**, often with flaccid paralysis, loss of sensation below a level, diaphragmatic breathing and priapism.

It must not be confused with **spinal shock**, which is the temporary loss of reflexes below the level of a cord injury and is not a circulatory state.

Neurogenic shock is a **diagnosis of exclusion** in trauma: a hypotensive trauma patient is bleeding until proved otherwise, and the spinal injury may mask abdominal signs. Once haemorrhage is excluded, treatment is cautious fluid, vasopressors (noradrenaline or similar) to restore perfusion of the injured cord, and atropine for symptomatic bradycardia (for example 0.5 mg IV, repeated). Spinal immobilisation, careful handling and early specialist referral protect the cord.`,
        },
        {
          title: 'Adrenal crisis',
          content: `Patients on long-term corticosteroids (for asthma, rheumatological disease or after transplantation), or with known adrenal or pituitary disease, cannot mount the normal cortisol response to surgery, trauma or sepsis. Adrenal crisis presents with hypotension unresponsive to fluid and vasopressors, vomiting, abdominal pain, confusion, hyponatraemia, hyperkalaemia and hypoglycaemia.

Treatment is **hydrocortisone 100 mg IV or IM immediately**, followed by 200 mg per day (by infusion or in divided doses), with IV fluid and glucose. Do not wait for a cortisol result. Prevention is better: identify steroid-dependent patients at admission and give perioperative steroid cover according to the hospital or national protocol.`,
        },
      ],
    },
    {
      title: 'Complications of Shock and Resuscitation',
      content: `The survivor of the first hours of shock is not yet safe. Complications arise from the shock itself, from reperfusion, and from the treatment. Anticipating them is a core part of the house officer's work in the days after resuscitation.

| Complication | Cause in shock | Recognition | Key management |
|---|---|---|---|
| Acute kidney injury | Hypoperfusion, sepsis, nephrotoxins, contrast, rhabdomyolysis | Oliguria, rising creatinine, hyperkalaemia | Restore perfusion; avoid nephrotoxins; adjust drug doses; dialysis when indicated |
| ARDS | Systemic inflammation, transfusion, aspiration, fluid overload | Hypoxaemia, bilateral infiltrates, not cardiac | Lung-protective ventilation (low tidal volume), conservative fluids, prone positioning |
| Coagulopathy and DIC | Dilution, consumption, hypothermia, acidosis, fibrinolysis | Oozing, prolonged clotting times, low platelets and fibrinogen | Treat cause; targeted blood products; warm patient |
| Abdominal compartment syndrome | Massive fluid, bowel oedema, packs, intra-abdominal bleeding | Tense abdomen, oliguria, high airway pressures, raised bladder pressure | Reduce fluid, drain, decompressive laparotomy |
| Fluid overload | Unrestricted crystalloid | Oedema, crackles, hypoxia, weight gain | Stop fluid; diuretic or dialysis; de-escalate |
| Transfusion reactions and TRALI | Blood products | Fever, hypotension, hypoxia, haemolysis | Stop transfusion; supportive care; report |
| Stress ulceration and ileus | Gut hypoperfusion | GI bleeding, intolerance of feeds | Early enteral feeding, acid suppression in high-risk |
| Critical illness weakness, pressure injury | Prolonged illness, immobility | Weakness, sores | Early mobilisation, pressure care, nutrition |
| MODS | Ongoing inflammation, delayed source control | Two or more failing organs | Supportive care; find and control any remaining source |`,
      subsections: [
        {
          title: 'Abdominal compartment syndrome',
          content: `Intra-abdominal pressure rises after large-volume resuscitation, abdominal packing, bowel oedema and bleeding. Above a critical level it compresses the inferior vena cava (reducing venous return), splints the diaphragm (raising airway pressures), and compresses the kidneys (causing oliguria). Intra-abdominal pressure is measured simply through the urinary catheter: instil up to 25 mL of saline into the empty bladder, and measure the pressure at end-expiration with the transducer zeroed at the midaxillary line. **Intra-abdominal hypertension** is a sustained pressure of 12 mmHg or more; **abdominal compartment syndrome** is a sustained pressure above 20 mmHg with new organ dysfunction. Treatment ranges from sedation, gastric and rectal decompression and fluid restriction to decompressive laparotomy with temporary abdominal closure.`,
        },
        {
          title: 'Prognosis and what predicts it',
          content: `Outcome depends on the cause, how quickly it is controlled, the patient's physiological reserve, and the number of organs that fail. Factors associated with worse outcome include:

- Delay to haemorrhage control or source control.
- Delay to the first dose of antibiotic in septic shock.
- A high or non-clearing lactate, a large base deficit and persistent hypotension.
- Hypothermia, acidosis and coagulopathy on arrival or in theatre.
- Advanced age, frailty, chronic heart, lung, liver or kidney disease, and malnutrition.
- The number of failing organs: mortality rises with each additional organ.

Many survivors of prolonged shock have lasting weakness, cognitive problems, chronic kidney disease or psychological distress. Discharge planning, rehabilitation and follow-up are part of shock care.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Elderly, Pregnancy',
      content: `The physiology of shock is the same in all patients, but the signs, normal values, compensation and safe treatments differ. Applying adult rules unthinkingly to children, the elderly and pregnant women causes harm.`,
      subsections: [
        {
          title: 'Children',
          content: `Children compensate remarkably well and then decompensate suddenly. Hypotension is a **pre-terminal sign** in a child. Look for tachycardia (interpreted against age-specific norms), prolonged capillary refill, cool peripheries, weak peripheral pulses, lethargy, reduced urine output (target over 1 mL/kg/h) and, in infants, a sunken fontanelle.

- **Normal values change with age**: a resting heart rate of 140/min is normal in an infant but alarming in a teenager. A commonly used lower limit of systolic pressure in children aged 1–10 years is 70 mmHg plus twice the age in years.
- **Circulating volume** is about 80 mL/kg, so a small absolute loss is a large proportion; 200 mL in a 10 kg child is a quarter of the blood volume.
- **Haemorrhage**: ATLS recommends an initial 20 mL/kg warmed crystalloid bolus, and early transition to blood (10–20 mL/kg red cells) with plasma and platelets if the child remains shocked.
- **Sepsis**: the Surviving Sepsis Campaign paediatric guideline (2020) recommends 10–20 mL/kg boluses with reassessment, up to 40–60 mL/kg in the first hour, where intensive care is available. Where intensive care is not available and the child is not hypotensive, it advises against bolus fluid, giving maintenance fluid instead; if such a child is hypotensive, it suggests up to 40 mL/kg in 10–20 mL/kg boluses over the first hour, stopping at signs of overload.
- **The FEAST trial** (2011), conducted in East African children with severe febrile illness and signs of impaired perfusion but without hypotension, found that fluid boluses increased mortality at 48 hours compared with no bolus. This is directly relevant to our setting: in a febrile child without hypotension, rapid fluid boluses may do harm.
- **Severely malnourished children** need slower, smaller volumes of fluid according to WHO guidance, because they tolerate fluid poorly.
- **Access**: use intraosseous access early if veins cannot be found within a short time.
- **Glucose**: check and correct hypoglycaemia, which is common in sick children.`,
        },
        {
          title: 'The elderly',
          content: `Elderly patients have less physiological reserve, stiffer vessels, reduced cardiac response to catecholamines and frequent comorbidity. They may be taking beta-blockers that prevent tachycardia, antihypertensives that lower their baseline pressure, anticoagulants that worsen bleeding, and diuretics that leave them already depleted. A "normal" blood pressure of 120 mmHg may represent profound hypotension in a patient whose usual systolic pressure is 170 mmHg.

Sepsis may present without fever, as confusion, falls or reduced mobility. Minor trauma (a fall from standing) can cause major bleeding, particularly with anticoagulants. Lower the threshold for measuring lactate, for early senior review, and for treating apparently modest abnormalities as shock. Fluid must be given in smaller boluses with closer reassessment because of the risk of pulmonary oedema. Discuss goals of care early and honestly with patient and family when prognosis is poor.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy changes the physiology of shock:

- **Blood volume rises by up to about 50%**, so a pregnant woman may lose a large volume (often quoted as up to 1,500 mL or more) before showing signs, and the fetus is hypoperfused before the mother looks shocked. Fetal distress may be the first sign of maternal hypovolaemia.
- Resting heart rate is higher and blood pressure lower in the second trimester, and there is a physiological dilutional fall in haemoglobin.
- **Aortocaval compression**: beyond about 20 weeks the gravid uterus compresses the inferior vena cava in the supine position, reducing venous return. Use manual left uterine displacement or a left lateral tilt of 15–30 degrees during resuscitation.
- Maternal resuscitation is the best fetal resuscitation. Treat the mother first, with early obstetric involvement.
- **Obstetric haemorrhage** (ruptured ectopic, placental abruption, placenta praevia, uterine rupture, postpartum haemorrhage) is a common cause of shock in women of reproductive age in Nigeria. Give tranexamic acid early in PPH, use uterotonics, and call for blood and senior help.
- Give anti-D immunoglobulin to rhesus-negative women after trauma or bleeding according to protocol.`,
        },
      ],
    },
    {
      title: 'Shock Care in Resource-Limited Settings',
      content: `Many of the tools described in high-income guidelines (continuous arterial monitoring, cardiac output monitors, unlimited blood components, angioembolisation and abundant intensive care beds) are scarce or absent in many West African hospitals, including at times in our own. The principles of shock care remain the same, and most of the life-saving interventions are cheap and clinical. Good shock care in a resource-limited setting is a matter of organisation, vigilance and judgement more than equipment.`,
      subsections: [
        {
          title: 'What matters most and costs least',
          content: `- **Recognition**: complete sets of observations, recorded and acted on, with clear escalation rules. A simple early warning chart and the habit of counting the respiratory rate save more lives than expensive monitors.
- **Clinical endpoints**: capillary refill, mental state, skin temperature and hourly urine output through a catheter are free and reliable resuscitation targets.
- **Oxygen**: ensure oxygen concentrators or cylinders and pulse oximeters are working on every acute ward.
- **Cheap drugs**: tranexamic acid, IM adrenaline for anaphylaxis, hydrocortisone, and appropriate antibiotics should be stocked and immediately accessible, not locked away.
- **Lactate**: handheld point-of-care lactate meters are inexpensive relative to the information they give.
- **Ultrasound**: a basic portable machine with training in FAST and focused cardiac and lung views changes decisions in shock.
- **Source control and haemorrhage control**: the operating theatre is the most powerful resuscitation tool available; delays from theatre availability, consent, payment or blood should be anticipated and minimised.`,
        },
        {
          title: 'Blood supply realities',
          content: `Blood is often in short supply, and much of it comes from family replacement donors recruited after admission. Practical measures:

- Send group and cross-match early and mobilise donors early, before blood is critically needed.
- Use restrictive transfusion thresholds where they are safe, to conserve blood for those who are bleeding.
- Avoid wasteful crystalloid in haemorrhage, which dilutes the blood the patient has.
- Know the hospital's policy for emergency group O blood, and the role of fresh whole blood where components are not available.
- Use intraoperative autotransfusion of shed blood (for example in ruptured ectopic pregnancy or haemothorax) where it is the only option and protocols allow.
- Give tranexamic acid early in trauma and postpartum haemorrhage to reduce the amount of blood needed.`,
        },
        {
          title: 'Fluids, vasopressors and referral',
          content: `- Where intensive care and ventilation are not available, aggressive fluid loading carries greater risk, because the patient with pulmonary oedema cannot be ventilated. Use smaller boluses with careful reassessment, especially in children (remember FEAST), the elderly and the malnourished.
- **Peripheral noradrenaline** through a well-sited large cannula, with close observation of the site, allows vasopressor therapy on a high-dependency ward when central access is not possible. Follow local policy on dilution and site checks.
- Where no infusion pump exists, drug infusions are dangerous; adrenaline or noradrenaline in a burette with drop counting can be used only with very careful supervision and a clear protocol.
- **Referral**: the decision to transfer a shocked patient to a centre with more resources must weigh the benefit of that centre against the danger of transport. Control haemorrhage and the source as far as possible first, stabilise, communicate fully with the receiving team, and send a doctor or experienced nurse with the patient where possible.`,
        },
        {
          title: 'A practical algorithm for the house officer',
          content: `1. Recognise: any patient with abnormal observations, cool peripheries, delayed capillary refill, confusion or oliguria may be in shock.
2. Call for help early: your registrar or consultant, and the anaesthetist.
3. Resuscitate with ABCDE: oxygen, two large cannulae, bloods including lactate and cross-match, catheter.
4. Classify: look at the neck veins, chest, heart and abdomen, and use ultrasound if available, to decide the mechanism.
5. Treat the mechanism: blood and haemorrhage control for bleeding; antibiotics within the hour and source control for sepsis; decompression for tension; pericardial drainage or surgery for tamponade; IM adrenaline for anaphylaxis; hydrocortisone for adrenal crisis.
6. Give fluids as reassessed challenges, not floods, and start noradrenaline if pressure remains low despite adequate filling.
7. Monitor endpoints: MAP, capillary refill, urine output, mental state and lactate clearance.
8. Document clearly, hand over thoroughly, and re-examine regularly.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Shock is acute circulatory failure causing inadequate cellular oxygen delivery or use; hypotension is a late sign, not the definition.',
    'Oxygen delivery depends on cardiac output, haemoglobin and oxygen saturation; each resuscitative intervention targets one of these terms.',
    'Compensation hides shock: tachycardia, narrowed pulse pressure, cool peripheries, delayed capillary refill, tachypnoea, confusion and oliguria come before hypotension.',
    'Classify every shocked patient as hypovolaemic, cardiogenic, obstructive or distributive, remembering that mixed shock is common in surgical patients.',
    'The neck veins and bedside ultrasound separate empty-tank shock from pump failure and obstruction, which may be worsened by large fluid boluses.',
    'A raised lactate (above 2 mmol/L) indicates hypoperfusion; lactate clearance and capillary refill are useful resuscitation targets.',
    'An initially normal haemoglobin does not exclude major haemorrhage, because haemodilution takes hours.',
    'In haemorrhagic shock, stop the bleeding, use permissive hypotension until control (except in head injury), give balanced blood products early and avoid large crystalloid volumes.',
    'Tranexamic acid 1 g IV within 3 hours of injury, then 1 g over 8 hours, reduces death from bleeding in trauma.',
    'In septic shock, give antibiotics within one hour, fluid as reassessed boluses, noradrenaline for persistent hypotension, and achieve source control as soon as practical.',
    'Tension pneumothorax is a clinical diagnosis treated by immediate decompression, without waiting for a radiograph.',
    'IM adrenaline 500 micrograms into the thigh is the first and most important treatment of adult anaphylaxis; antihistamines and steroids must never delay it.',
    'Children compensate until they collapse; in febrile children without hypotension in settings without intensive care, fluid boluses may increase mortality.',
    'In pregnancy, displace the uterus to the left beyond 20 weeks, and remember the mother may lose a large volume before showing signs.',
  ],

  examTips: [
    'Define shock in terms of tissue oxygen delivery and utilisation, then mention that hypotension is a late feature; examiners reward this distinction.',
    'Always present a shocked patient using ABCDE, and say "I would call for senior help" early in your answer.',
    'Be able to draw the ATLS haemorrhage classes table, including percentage and volume of blood loss and the effect on pulse pressure and urine output.',
    'Know the Sepsis-3 definition of septic shock exactly: vasopressors needed to keep MAP at 65 mmHg or more AND lactate above 2 mmol/L despite adequate fluid.',
    'Contrast neurogenic shock (hypotension, bradycardia, warm peripheries) with spinal shock (loss of reflexes below the level of injury), a favourite viva question.',
    'Know Beck\'s triad and the clinical signs of tension pneumothorax, and state that both are treated before imaging when the patient is unstable.',
    'When asked about fluids, name the fluid, the volume, the rate and how you will reassess; avoid saying simply "give fluids".',
    'Quote landmark trials accurately and briefly: CRASH-2 for tranexamic acid, PROPPR for balanced transfusion, FEAST for paediatric boluses.',
  ],

  clinicalPearls: [
    'Count the respiratory rate yourself: tachypnoea is often the earliest sign of metabolic acidosis and is the vital sign most often guessed on charts.',
    'A shock index above 1.0 in a trauma patient whose blood pressure "looks fine" should trigger a search for bleeding and a call to the blood bank.',
    'The restless, combative trauma patient is hypoxic or hypovolaemic until proved otherwise; do not label him drunk.',
    'A drain that is quiet after an operation may be blocked; tachycardia and a falling urine output matter more than an empty drain bottle.',
    'Every woman of reproductive age with abdominal pain and shock gets a pregnancy test; a ruptured ectopic does not stabilise until the tube is clamped.',
    'Warm septic shock with bounding pulses is still shock; check lactate and urine output rather than relying on cold hands.',
    'If a shocked trauma patient does not respond to blood, think of tension pneumothorax and tamponade before assuming more bleeding.',
    'A patient on beta-blockers may not become tachycardic when bleeding; rely on pulse pressure, capillary refill, mental state and lactate.',
  ],

  commonMistakes: [
    'Waiting for hypotension before diagnosing shock, and so treating it in the progressive rather than the compensated stage.',
    'Being reassured by a normal initial haemoglobin in a patient who is actively bleeding.',
    'Giving litres of crystalloid to a bleeding trauma patient instead of controlling the bleeding and giving blood products early.',
    'Delaying the first antibiotic dose in septic shock until after imaging, the ward round or the arrival of cultures.',
    'Waiting for a septic patient with peritonitis to "stabilise" before source control, when stabilisation will only follow the operation.',
    'Ordering a chest radiograph for a patient with clinical tension pneumothorax instead of decompressing immediately.',
    'Using permissive hypotension in a patient with traumatic brain injury, where low pressure worsens secondary brain injury.',
    'Giving IV antihistamine and hydrocortisone for anaphylaxis while delaying IM adrenaline.',
    'Giving repeated large fluid boluses to a patient with distended neck veins and crackles, whose problem is the pump or an obstruction.',
    'Forgetting to catheterise and measure hourly urine output, so losing the most accessible resuscitation endpoint.',
  ],

  references: [
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.',
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Vincent JL, De Backer D. Circulatory shock. N Engl J Med. 2013;369(18):1726–1734.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471–482.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med. 2011;364(26):2483–2495.',
    'Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990–2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200–211.',
    'Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.',
    'Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care. 2023;27:80.',
    'Resuscitation Council UK. Emergency treatment of anaphylaxis: guidelines for healthcare providers. London: Resuscitation Council UK; 2021.',
    'WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN). Lancet. 2017;389(10084):2105–2116.',
    'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.',
    'Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11–21.',
    'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J. 2020;41(4):543–603.',
    'Williams NS, O\'Connell PR, McCaskie AW, eds. Bailey & Love\'s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 24-year-old man is brought in 40 minutes after a motorcycle crash. He is anxious, pulse 118/min, blood pressure 112/90 mmHg, respiratory rate 24/min, and capillary refill 4 seconds. He has a swollen, deformed right thigh. Which statement best describes his circulatory state?',
      options: [
        'He is not in shock because his systolic pressure is above 90 mmHg',
        'He has neurogenic shock from an occult spinal injury',
        'He is in compensated haemorrhagic shock and needs blood and splinting',
        'His tachycardia is due to pain and needs analgesia only',
        'He has class I haemorrhage and needs observation only',
      ],
      correctAnswer: 2,
      explanation: 'Tachycardia, a narrowed pulse pressure (22 mmHg), tachypnoea, delayed capillary refill and anxiety in a patient with a femoral fracture indicate compensated haemorrhagic shock, roughly class II to III. A systolic pressure above 90 mmHg does not exclude shock because vasoconstriction maintains it until late. Pain causes tachycardia but not a narrowed pulse pressure and poor refill. Neurogenic shock gives bradycardia and warm peripheries. Class I loss causes no change in vital signs.',
    },
    {
      id: 'q2',
      question: 'A 60-year-old man has a perforated sigmoid diverticulum with faecal peritonitis. After 2 litres of balanced crystalloid his mean arterial pressure is 58 mmHg and his lactate is 4.6 mmol/L. His neck veins are now visible and he has early basal crackles. What is the most appropriate next step in his circulatory support?',
      options: [
        'Start a noradrenaline infusion targeting a MAP of 65 mmHg while preparing for laparotomy',
        'Give a further 2 litres of crystalloid rapidly over 30 minutes',
        'Give 4.5% albumin 1 litre and delay surgery until the lactate normalises',
        'Start dopamine as the first-line vasopressor',
        'Give sodium bicarbonate to correct the lactic acidosis',
      ],
      correctAnswer: 0,
      explanation: 'He has septic shock with hypotension persisting after adequate fluid and early signs of overload, so the next step is a vasopressor, with noradrenaline first-line and a MAP target of 65 mmHg, alongside urgent source control. More rapid crystalloid would worsen pulmonary oedema. Delaying laparotomy until the lactate normalises is wrong because source control is what will clear it. Dopamine causes more arrhythmias than noradrenaline. Bicarbonate is not routinely given to treat lactic acidosis.',
    },
    {
      id: 'q3',
      question: 'A 30-year-old man with a stab wound to the left chest is breathless and hypotensive (75/40 mmHg). His trachea is deviated to the right, the left chest is hyper-resonant with absent breath sounds, and his neck veins are distended. What should be done first?',
      options: [
        'Obtain a chest radiograph to confirm the diagnosis',
        'Perform pericardiocentesis',
        'Insert a central line and give a 2 litre fluid bolus',
        'Decompress the left chest immediately by needle or finger thoracostomy',
        'Intubate and start positive pressure ventilation before any other procedure',
      ],
      correctAnswer: 3,
      explanation: 'This is a tension pneumothorax, a clinical diagnosis requiring immediate decompression, then a chest drain. A radiograph delays treatment of a rapidly fatal condition. Pericardiocentesis treats tamponade, which does not cause hyper-resonance or tracheal deviation. Fluid does not relieve the obstruction to venous return, and central access wastes time. Positive pressure ventilation before decompression increases intrapleural pressure and can precipitate cardiac arrest.',
    },
    {
      id: 'q4',
      question: 'A 22-year-old woman collapses in the clinic with lower abdominal pain. Pulse 132/min, blood pressure 80/50 mmHg, and she has a positive urine pregnancy test with free fluid on ultrasound. Two cannulae are in and blood is being cross-matched. What is the most appropriate management?',
      options: [
        'Continue crystalloid until her systolic pressure exceeds 100 mmHg, then arrange theatre',
        'Take her to theatre for immediate laparotomy while resuscitation continues',
        'Request a formal pelvic ultrasound by radiology to confirm the site of pregnancy',
        'Give intramuscular methotrexate and observe',
        'Admit to the ward for serial haemoglobin measurement',
      ],
      correctAnswer: 1,
      explanation: 'Shock with a positive pregnancy test and free fluid indicates a ruptured ectopic pregnancy with ongoing haemorrhage, which will not stabilise until the bleeding tube is clamped. Resuscitation continues in theatre. Waiting for a target pressure with crystalloid dilutes clotting factors and wastes time. Formal imaging adds nothing that changes management. Methotrexate is only for stable, unruptured ectopic pregnancies. Serial haemoglobin measurement is misleading in acute bleeding because the first values may be near normal.',
    },
    {
      id: 'q5',
      question: 'A 35-year-old man arrives 90 minutes after being hit by a car. He is bleeding from a pelvic fracture, which has been bound, and is receiving blood. Which additional treatment has the strongest evidence for reducing his risk of death from bleeding?',
      options: [
        'Recombinant factor VIIa',
        'Hydroxyethyl starch to restore volume',
        'Vasopressin to raise blood pressure to normal',
        'Platelet transfusion regardless of count',
        'Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours',
      ],
      correctAnswer: 4,
      explanation: 'CRASH-2 showed that tranexamic acid reduced death from bleeding in trauma when given within 3 hours of injury, with the greatest benefit if given early; this patient is within that window. Recombinant factor VIIa has not shown a survival benefit in trauma and is costly. Hydroxyethyl starch increases kidney injury and is not recommended. Vasopressors to normalise pressure before haemorrhage control risk more bleeding. Blind platelet transfusion has no such evidence outside balanced protocols.',
    },
    {
      id: 'q6',
      question: 'A 19-year-old man falls from a mango tree and cannot move his legs; he has a sensory level at the nipples and breathes with his diaphragm. Pulse 52/min, blood pressure 82/45 mmHg, feet warm and pink. FAST scan and pelvic radiograph are normal, and his chest radiograph is clear. Which is the most likely cause of his hypotension?',
      options: [
        'Neurogenic shock from spinal cord injury',
        'Spinal shock from loss of reflexes below the injury',
        'Concealed haemorrhage into the retroperitoneum',
        'Cardiac tamponade from blunt chest trauma',
        'Adrenal crisis from stress of injury',
      ],
      correctAnswer: 0,
      explanation: 'Hypotension with bradycardia and warm peripheries in a patient with paraplegia, after haemorrhage has been sought and not found, is neurogenic shock from loss of sympathetic tone. Spinal shock is loss of reflexes below a cord injury and is not a circulatory state. Haemorrhage causes tachycardia and cold peripheries, although it must always be excluded first. Tamponade causes tachycardia and distended neck veins. Adrenal crisis would be unusual without prior steroid use and causes tachycardia.',
    },
    {
      id: 'q7',
      question: 'Two hours after an elective inguinal hernia repair under spinal anaesthesia, a 45-year-old man given IV ceftriaxone develops widespread urticaria, wheeze and a blood pressure of 70/40 mmHg. The infusion has been stopped. What is the most important next drug?',
      options: [
        'Chlorphenamine 10 mg IV',
        'Hydrocortisone 200 mg IV',
        'Adrenaline 500 micrograms intramuscularly into the anterolateral thigh',
        'Adrenaline 1 mg IV bolus',
        'Salbutamol nebuliser 5 mg',
      ],
      correctAnswer: 2,
      explanation: 'This is anaphylaxis with circulatory and respiratory compromise. IM adrenaline 500 micrograms (0.5 mL of 1 mg/mL) into the thigh is the first and most important treatment, repeated after 5 minutes if needed. Antihistamines and hydrocortisone are not first-line and must never delay adrenaline. A 1 mg IV bolus is the cardiac arrest dose and in a patient with a pulse risks arrhythmia and severe hypertension. Salbutamol helps wheeze but does not treat shock.',
    },
    {
      id: 'q8',
      question: 'A 28-year-old man with a gunshot wound to the abdomen is in shock. Blood pressure is 76/50 mmHg and theatre is being prepared. He has no head injury. What is the most appropriate blood pressure target until bleeding is controlled?',
      options: [
        'Systolic pressure above 140 mmHg to maximise organ perfusion',
        'Mean arterial pressure above 90 mmHg using vasopressors',
        'Normal blood pressure using crystalloid until theatre',
        'No target; withhold all fluid and blood until the operation',
        'Systolic pressure of about 80–90 mmHg with a palpable radial pulse and preserved consciousness',
      ],
      correctAnswer: 4,
      explanation: 'Permissive hypotension accepts a systolic pressure of roughly 80–90 mmHg until surgical haemorrhage control, to avoid disrupting clots and diluting clotting factors, provided there is no head injury. Targeting normal or high pressures with crystalloid or vasopressors increases bleeding and dilutional coagulopathy. Withholding all resuscitation is also wrong: he still needs blood products to maintain perfusion of the brain and heart while being taken to theatre.',
    },
    {
      id: 'q9',
      question: 'A 50-year-old woman has been vomiting for three days with adhesive small bowel obstruction. She is drowsy, pulse 120/min, blood pressure 88/60 mmHg and her neck veins are flat. Initial haemoglobin is 168 g/L. What type of shock is this and what is the first treatment?',
      options: [
        'Haemorrhagic shock; transfuse two units of red cells',
        'Non-haemorrhagic hypovolaemic shock; balanced crystalloid boluses with reassessment',
        'Cardiogenic shock; start dobutamine',
        'Distributive shock; start noradrenaline before any fluid',
        'Obstructive shock; perform an echocardiogram before treatment',
      ],
      correctAnswer: 1,
      explanation: 'Prolonged vomiting and sequestration of fluid in obstructed bowel cause loss of water and electrolytes, producing non-haemorrhagic hypovolaemic shock with flat neck veins and haemoconcentration. The first treatment is balanced crystalloid in reassessed boluses, with nasogastric decompression and correction of electrolytes. She is not bleeding, so transfusion is wrong. Cardiogenic and obstructive shock cause raised venous pressure. Vasopressors before fluid in a volume-depleted patient worsen tissue perfusion.',
    },
    {
      id: 'q10',
      question: 'A 68-year-old man is in septic shock from an obstructed, infected kidney. He remains on noradrenaline 0.3 micrograms/kg/min 18 hours after adequate fluid, antibiotics and nephrostomy. Which additional treatment does the Surviving Sepsis Campaign 2021 guideline suggest?',
      options: [
        'Hydroxyethyl starch infusion',
        'Dopamine at renal dose to protect the kidneys',
        'Intravenous immunoglobulin',
        'Hydrocortisone 200 mg per day IV',
        'Sodium bicarbonate to keep the pH above 7.4',
      ],
      correctAnswer: 3,
      explanation: 'For adults with septic shock and an ongoing vasopressor requirement (noradrenaline of at least 0.25 micrograms/kg/min for 4 hours or more), the guideline suggests IV hydrocortisone 200 mg per day, for example 50 mg every 6 hours. Hydroxyethyl starch increases kidney injury and death. Low-dose dopamine does not protect the kidneys and is not recommended. Immunoglobulin is not recommended for adult septic shock. Bicarbonate is not routinely given to normalise pH and is reserved for severe acidosis with acute kidney injury.',
    },
    {
      id: 'q11',
      question: 'A house officer is asked to assess a hypotensive postoperative patient and plans fluid. Which approach to fluid administration is most appropriate?',
      options: [
        'Give 3 litres of 0.9% saline over one hour, then reassess',
        'Give a bolus of 250–500 mL crystalloid over 10–15 minutes and reassess perfusion and signs of overload',
        'Give 5% dextrose 1 litre over 30 minutes',
        'Insert a central line and give fluid only if the CVP is below 8 cmH2O',
        'Give maintenance fluid only and wait for the morning bloods',
      ],
      correctAnswer: 1,
      explanation: 'Fluid in shock should be given as a challenge: a defined bolus over a short time, followed by reassessment of pulse, pressure, refill, mental state and urine output, and a look for overload. Large unreassessed volumes risk pulmonary oedema and hyperchloraemic acidosis. Dextrose distributes into total body water and is not a resuscitation fluid. A single CVP value predicts fluid responsiveness poorly and central lines delay treatment. Maintenance fluid alone undertreats shock.',
    },
    {
      id: 'q12',
      question: 'A 40-year-old woman who takes prednisolone 15 mg daily for systemic lupus has an emergency laparotomy for perforated appendicitis. Postoperatively she has hypotension unresponsive to fluid and noradrenaline, sodium 126 mmol/L, potassium 5.8 mmol/L and glucose 3.1 mmol/L. What is the most appropriate treatment?',
      options: [
        'Increase the noradrenaline and add vasopressin',
        'Give hypertonic saline to correct the sodium',
        'Return her to theatre for a re-look laparotomy',
        'Send a random cortisol and await the result before treatment',
        'Give hydrocortisone 100 mg IV immediately, with glucose and fluid',
      ],
      correctAnswer: 4,
      explanation: 'Refractory hypotension, hyponatraemia, hyperkalaemia and hypoglycaemia in a steroid-dependent patient after surgery strongly suggest adrenal crisis. Hydrocortisone 100 mg IV should be given immediately, followed by 200 mg per day, without waiting for a cortisol result. Escalating vasopressors will not work without cortisol. Hypertonic saline treats a symptom, not the cause. A re-look laparotomy may be needed if sepsis persists, but this biochemical pattern points to steroid deficiency first.',
    },
    {
      id: 'q13',
      question: 'A 25-year-old man is stabbed just left of the sternum. He is hypotensive (80/60 mmHg), with distended neck veins, quiet heart sounds and clear, equal breath sounds. Ultrasound shows a pericardial collection. What is the definitive management?',
      options: [
        'Operative pericardiotomy via sternotomy or thoracotomy with repair of the cardiac wound',
        'Bilateral needle decompression of the chest',
        'Rapid infusion of 3 litres of crystalloid',
        'Observation with serial ultrasound scans',
        'Systemic thrombolysis',
      ],
      correctAnswer: 0,
      explanation: 'Beck\'s triad after a precordial stab wound with pericardial fluid on ultrasound indicates traumatic tamponade, whose definitive treatment is surgical: opening the pericardium and repairing the wound. Pericardiocentesis is only a temporising measure and clotted blood may not aspirate. Needle decompression treats tension pneumothorax, which is excluded by equal breath sounds. Fluid buys only a little time. Observation risks arrest, and thrombolysis is for massive pulmonary embolism and would be disastrous here.',
    },
    {
      id: 'q14',
      question: 'A 4-year-old child in a district hospital without intensive care has fever, cold hands, capillary refill of 4 seconds and a normal blood pressure for age. Malaria test is positive. What does current evidence suggest about fluid management?',
      options: [
        'Give 20 mL/kg 0.9% saline boluses repeated up to 60 mL/kg in the first hour',
        'Give 20 mL/kg 5% albumin as a rapid bolus',
        'Avoid rapid fluid boluses, give maintenance fluid, and treat the cause with close monitoring',
        'Withhold all fluids until the haemoglobin is known',
        'Give 40 mL/kg crystalloid over 15 minutes',
      ],
      correctAnswer: 2,
      explanation: 'The FEAST trial in African children with severe febrile illness and impaired perfusion but without hypotension found that fluid boluses increased mortality compared with no bolus. The paediatric Surviving Sepsis Campaign guideline therefore advises against boluses in normotensive children where intensive care is unavailable, giving maintenance fluid instead. Saline or albumin boluses were the harmful arms of FEAST. Withholding all fluid is also wrong, and 40 mL/kg rapidly is a dangerous volume in this setting.',
    },
    {
      id: 'q15',
      question: 'A 32-year-old trauma patient receives 1 litre of warmed crystalloid and 2 units of blood. His pulse falls from 130 to 100/min, then rises again to 135/min within 20 minutes, with a falling blood pressure. What does this pattern indicate?',
      options: [
        'Rapid responder; bleeding has stopped and observation is appropriate',
        'Neurogenic shock; vasopressors are needed',
        'Fluid overload; diuretics should be given',
        'Transient responder; ongoing bleeding requiring haemorrhage control',
        'Pain-related tachycardia; analgesia should be increased',
      ],
      correctAnswer: 3,
      explanation: 'Improvement followed by deterioration defines a transient responder, indicating continuing haemorrhage, usually of 20–40% of blood volume. He needs ongoing blood products, likely massive transfusion activation, and urgent operation or embolisation. A rapid responder stays normal after the initial bolus. Neurogenic shock causes bradycardia, not this pattern. Fluid overload is unlikely after this volume in a bleeding patient. Pain does not explain a falling blood pressure after improvement.',
    },
    {
      id: 'q16',
      question: 'A 55-year-old man on bisoprolol for hypertension has melaena. Pulse 78/min, blood pressure 106/80 mmHg (usual 160/95), capillary refill 4 seconds, and he is slightly confused. Lactate is 3.8 mmol/L. How should his state be interpreted?',
      options: [
        'He is not shocked because his pulse is normal',
        'He has cardiogenic shock from beta-blockade',
        'He has a mild bleed and can be managed as an outpatient',
        'His confusion is likely from hepatic encephalopathy alone',
        'He is in shock with tachycardia masked by beta-blockade, and needs urgent resuscitation and endoscopy',
      ],
      correctAnswer: 4,
      explanation: 'Beta-blockers blunt the tachycardic response to haemorrhage. His pressure is far below his usual baseline, his pulse pressure is narrowed, refill is slow, he is confused and lactate is raised: he is in haemorrhagic shock. He needs resuscitation, blood, a proton pump inhibitor and urgent endoscopy. A normal pulse does not exclude shock. Beta-blockade alone does not cause this picture with melaena. Outpatient care is unsafe, and encephalopathy would not explain the raised lactate and poor perfusion.',
    },
    {
      id: 'q17',
      question: 'Forty minutes into a laparotomy for multiple gunshot wounds, the patient has a core temperature of 34.2°C, pH 7.08, and oozing from all raw surfaces. The bowel has three perforations. What is the most appropriate surgical plan?',
      options: [
        'Perform a definitive resection with primary anastomosis and close the fascia',
        'Control haemorrhage, close off the bowel ends without anastomosis, pack, and close temporarily',
        'Close the abdomen immediately without addressing the perforations',
        'Continue operating until all injuries are definitively repaired regardless of duration',
        'Form three stomas and close the fascia primarily',
      ],
      correctAnswer: 1,
      explanation: 'Hypothermia, acidosis and coagulopathy (the lethal triad) mean the patient will not survive a long definitive operation. Damage control surgery controls bleeding, controls contamination by closing bowel ends without anastomosis, packs and closes temporarily, then the patient is warmed and corrected before planned re-look. Anastomosis in this state risks leak and prolongs the operation. Ignoring the perforations leaves ongoing contamination. Primary fascial closure after massive resuscitation risks abdominal compartment syndrome.',
    },
    {
      id: 'q18',
      question: 'On the third day after emergency laparotomy and massive transfusion, a ventilated patient has a tense abdomen, urine output 10 mL/h and rising airway pressures. Bladder pressure is 26 mmHg. What is the diagnosis and the definitive treatment if other measures fail?',
      options: [
        'Abdominal compartment syndrome; decompressive laparotomy',
        'Acute kidney injury; furosemide infusion',
        'ARDS; prone ventilation',
        'Paralytic ileus; nasogastric drainage only',
        'Anastomotic leak; increase antibiotics',
      ],
      correctAnswer: 0,
      explanation: 'A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria and raised airway pressures) defines abdominal compartment syndrome. Medical measures such as decompression and fluid restriction come first, but decompressive laparotomy with temporary closure is definitive. Furosemide treats neither the cause nor the renal compression. ARDS does not cause a tense abdomen or high bladder pressure. Nasogastric drainage alone is insufficient, and a leak would not explain this pressure.',
    },
    {
      id: 'q19',
      question: 'In a patient with suspected septic shock from a perforated typhoid ileum, what is the best timing of the first dose of IV antibiotics?',
      options: [
        'After CT confirms the diagnosis',
        'After blood culture results are available',
        'In theatre at the time of skin incision',
        'As soon as possible, ideally within one hour of recognition, after cultures if this causes no delay',
        'Only after the lactate has been repeated',
      ],
      correctAnswer: 3,
      explanation: 'In septic shock each hour of delay in effective antibiotics is associated with higher mortality, so the Surviving Sepsis Campaign recommends IV antibiotics as soon as possible, ideally within one hour. Cultures should be taken first only if this does not delay treatment. Waiting for CT, culture results, theatre or a repeat lactate all introduce dangerous delay. Prophylactic dosing at incision is for clean elective surgery, not established infection.',
    },
    {
      id: 'q20',
      question: 'Which bedside finding best distinguishes obstructive or cardiogenic shock from hypovolaemic shock in a hypotensive adult with cold peripheries?',
      options: [
        'The heart rate',
        'The capillary refill time',
        'The jugular venous pressure and cardiac appearance on ultrasound',
        'The urine output',
        'The serum lactate',
      ],
      correctAnswer: 2,
      explanation: 'All cold forms of shock cause tachycardia, delayed capillary refill, oliguria and raised lactate, because all reduce cardiac output with compensatory vasoconstriction. What separates them is filling: flat neck veins and an empty, hyperdynamic heart suggest hypovolaemia, while distended neck veins, a pericardial collection, a dilated right ventricle or a poorly contracting left ventricle suggest obstruction or pump failure. This matters because the latter groups may be harmed by large fluid boluses.',
    },
    {
      id: 'q21',
      question: 'A 70 kg trauma patient is hypotensive with a reduced pulse pressure, confusion, reduced urine output and a base deficit of −8 mmol/L. According to the ATLS classification, approximately how much blood has he lost?',
      options: [
        'About 1,500–2,000 mL (class III)',
        'Under 750 mL (class I)',
        'About 750–1,500 mL (class II)',
        'Over 2,000 mL (class IV)',
        'No blood loss; the findings indicate neurogenic shock',
      ],
      correctAnswer: 0,
      explanation: 'Hypotension, confusion, reduced urine output and a base deficit between −6 and −10 mmol/L fit ATLS class III haemorrhage, 31–40% of blood volume, about 1,500–2,000 mL in a 70 kg adult. Class I and II losses do not usually cause hypotension or confusion in a fit adult. Losses above 40% (class IV) cause markedly reduced urine output and a base deficit beyond −10. Neurogenic shock does not cause a large base deficit and is a diagnosis made only after excluding bleeding.',
    },
    {
      id: 'q22',
      question: 'A 26-year-old woman, 32 weeks pregnant, is brought in after a road crash with abdominal pain and a pulse of 110/min. Blood pressure is 100/65 mmHg. She is lying flat on a spinal board. What is the most important immediate positional manoeuvre?',
      options: [
        'Raise the head of the bed to 45 degrees',
        'Place her in the Trendelenburg position',
        'Keep her strictly supine to protect the spine',
        'Place her prone to relieve abdominal pressure',
        'Manually displace the uterus to the left or tilt the board 15–30 degrees to the left',
      ],
      correctAnswer: 4,
      explanation: 'Beyond about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and cardiac output. Manual left uterine displacement, or tilting the whole spinal board to the left while maintaining spinal alignment, relieves this. Strict supine positioning worsens compression. Head elevation reduces venous return further, the Trendelenburg position does not relieve caval compression, and prone positioning is impractical and dangerous in late pregnancy.',
    },
    {
      id: 'q23',
      question: 'A 38-year-old man has necrotising fasciitis of the perineum and thigh with septic shock. He has received antibiotics and fluid and is on noradrenaline. The anaesthetist suggests waiting 24 hours for him to stabilise before surgery. What is the best course?',
      options: [
        'Wait 24 hours, as the anaesthetic risk is too high',
        'Perform a bedside incision and drainage under local anaesthesia only',
        'Give hyperbaric oxygen first and operate if he improves',
        'Proceed to urgent radical debridement as part of resuscitation, with a planned re-look',
        'Continue antibiotics alone and reassess in 48 hours',
      ],
      correctAnswer: 3,
      explanation: 'In necrotising soft tissue infection, the dead infected tissue drives the septic shock; the patient will not stabilise until it is removed. Urgent radical debridement back to bleeding tissue is part of resuscitation, with a re-look within about 24 hours. Waiting allows the infection to spread and mortality to rise. Limited drainage under local anaesthesia is inadequate for necrotising infection. Hyperbaric oxygen is unproven and must not delay surgery, and antibiotics alone cannot penetrate necrotic tissue.',
    },
    {
      id: 'q24',
      question: 'A 25-year-old with severe blunt trauma is receiving a massive transfusion protocol. After 8 units of red cells, ionised calcium is 0.82 mmol/L and fibrinogen is 1.0 g/L. Which pair of treatments is most appropriate in addition to continuing balanced products?',
      options: [
        'Sodium bicarbonate and vitamin K',
        'IV calcium chloride and cryoprecipitate or fibrinogen concentrate',
        'Furosemide and platelet transfusion',
        'Protamine and recombinant factor VIIa',
        'Hydroxyethyl starch and desmopressin',
      ],
      correctAnswer: 1,
      explanation: 'Citrate in stored blood binds calcium, so hypocalcaemia is common in massive transfusion and impairs both clotting and cardiac contractility; it is treated with IV calcium. A fibrinogen below about 1.5 g/L should be replaced with cryoprecipitate or fibrinogen concentrate. Vitamin K acts too slowly and bicarbonate does not treat these deficits. Protamine reverses heparin, which he has not received. Furosemide is inappropriate in haemorrhage, and starch worsens coagulopathy and kidney injury.',
    },
    {
      id: 'q25',
      question: 'Which pair of observations best indicates that resuscitation of a septic shock patient on the ward is succeeding?',
      options: [
        'A rising haemoglobin and a falling white cell count within 2 hours',
        'A central venous pressure of 12 cmH2O and a normal temperature',
        'A falling lactate and a capillary refill time returning to 3 seconds or less',
        'A rising blood pressure on increasing doses of noradrenaline alone',
        'A positive fluid balance of 5 litres and a heart rate of 100/min',
      ],
      correctAnswer: 2,
      explanation: 'Lactate clearance and normalisation of capillary refill both reflect improved tissue perfusion and are recommended resuscitation targets, with capillary refill supported by ANDROMEDA-SHOCK. Haemoglobin and white cell changes within hours do not reflect perfusion. A single CVP value is a poor guide and temperature is not a perfusion marker. A rising pressure on escalating vasopressor doses may hide ongoing hypoperfusion. A large positive fluid balance is associated with harm, not success.',
    },
  ],
};

export default article;
