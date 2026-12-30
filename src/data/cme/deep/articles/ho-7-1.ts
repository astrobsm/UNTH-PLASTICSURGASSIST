import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Critical Care Monitoring and Organ Support: A Practical Guide for the Surgical House Officer`,

  overview: `Critical care is the part of medicine that deals with patients whose organ systems are failing, or are at imminent risk of failing, and who need closer monitoring and active support than an ordinary ward can provide. The intensive care unit (ICU) is the place where that support is concentrated, but critical illness is not a location. It begins on the ward, in the emergency room and in the recovery bay, usually hours before anybody calls the anaesthetist, and the doctor who sees it first is very often the house officer. The surgical patient who becomes critically ill is typically someone with an anastomotic leak, a perforated viscus, major trauma, a large burn, necrotising soft tissue infection, massive haemorrhage or a long reconstructive operation, and in almost every case the outcome depends on how early the deterioration is recognised and how quickly oxygen delivery is restored.

The global burden is large. Sepsis alone was estimated in the Global Burden of Disease analysis to cause about 49 million cases and 11 million deaths in 2017, close to one in five deaths worldwide, with the highest rates in sub-Saharan Africa. Critical care capacity in Nigeria and across West Africa is limited: ICU beds are few and concentrated in teaching and large private hospitals, ventilators, infusion pumps, blood gas analysers and dialysis machines are scarce or shared, specialist critical care nurses are in short supply, and most families pay out of pocket for drugs, consumables and investigations. The practical consequence is that many critically ill surgical patients in our setting are managed on the ward or in a small high dependency area for part or all of their illness. The skills in this lecture, clinical monitoring, early recognition, oxygen therapy, fluid and vasopressor management, the recognition of acute kidney injury and the systematic daily review, are therefore ward skills as much as ICU skills.

This lecture is written for house officers in their first postgraduate year. It starts with the physiology of oxygen delivery, because every monitor and every support measure in the ICU is ultimately aimed at matching oxygen delivery to demand. It then covers levels of care and admission criteria, early warning scores, haemodynamic and respiratory monitoring, arterial blood gas interpretation, oxygen therapy and non-invasive support, the basics of intubation and mechanical ventilation, shock and the use of vasopressors and inotropes, sepsis and septic shock using the Sepsis-3 definitions and the Surviving Sepsis Campaign 2021 guidance, acute kidney injury and renal replacement therapy, sedation, analgesia and delirium, nutrition, glucose, thromboprophylaxis and the other elements of supportive care, the structured daily ICU review, special groups including children, older adults, pregnant women and burns patients, and the realities of providing critical care in a resource-limited hospital. The aim is not to make you an intensivist. It is to make you the doctor who notices, measures, acts, escalates and documents correctly, and who can contribute intelligently to the ICU ward round.`,

  learningObjectives: [
    `Explain the determinants of oxygen delivery and relate each ICU monitor and support measure to them`,
    `Recognise the deteriorating surgical patient using clinical signs and an early warning score, and escalate using a structured handover`,
    `Interpret basic haemodynamic monitoring (arterial line, central venous pressure, urine output, lactate) and assess fluid responsiveness`,
    `Interpret an arterial blood gas systematically, including the PaO2/FiO2 ratio, anion gap and compensation`,
    `Choose an appropriate oxygen delivery device, recognise when non-invasive or invasive ventilation is needed, and respond to common ventilator alarms`,
    `Classify shock, start resuscitation, and describe the indications and starting doses of common vasopressors and inotropes`,
    `Apply the Sepsis-3 definitions and the Surviving Sepsis Campaign 2021 initial management, including source control in surgical sepsis`,
    `Stage acute kidney injury using KDIGO criteria and list the indications for renal replacement therapy`,
    `Conduct a systematic daily ICU review covering every organ system, lines, prophylaxis, nutrition and goals of care`
  ],

  sections: [
    {
      title: `Critical Illness, Levels of Care and the House Officer`,
      content: `Critical illness is any condition in which one or more vital organ systems have failed or are about to fail, so that the patient will die or suffer serious harm without timely intervention. In surgical practice it rarely appears suddenly. Studies of in-hospital cardiac arrest and unplanned ICU admission have repeatedly shown that most patients had abnormal, recorded physiology for hours beforehand: rising respiratory rate, falling blood pressure, tachycardia, new confusion or falling urine output. The commonest failure is not lack of knowledge but failure to recognise, failure to act, and failure to escalate.

The modern approach, popularised in the United Kingdom by the Department of Health document Comprehensive Critical Care and later by the Intensive Care Society, classifies patients by the level of care they need rather than by the bed they occupy.

| Level | Patient description | Typical surgical examples |
|---|---|---|
| Level 0 | Needs can be met on a normal ward | Uncomplicated post-operative recovery |
| Level 1 | At risk of deterioration, or recently stepped down; ward care with extra monitoring or outreach advice | Day one after laparotomy, patient on PCA, early sepsis responding to treatment |
| Level 2 (high dependency) | Needs more detailed observation or support of a single failing organ, or post-operative care after major surgery | Patient on a single vasopressor, on CPAP, or after major reconstruction needing hourly flap and fluid monitoring |
| Level 3 (intensive care) | Needs advanced respiratory support alone, or support of two or more organ systems | Ventilated patient, septic shock with AKI, major burns with inhalation injury |

In many Nigerian hospitals the distinction between level 2 and level 3 is blurred by bed availability. A patient who would be in an ICU elsewhere may be nursed in a surgical high dependency room with a pulse oximeter, a non-invasive blood pressure monitor and a dedicated nurse. Knowing the level of care a patient truly needs is still important, because it tells you how often to review them, what to monitor, and when the risk of keeping them where they are has become unacceptable.`,
      subsections: [
        {
          title: `Who Needs ICU or HDU Referral`,
          content: `There is no single admission criterion, but the following should prompt an urgent senior and critical care review:

- Threatened or compromised airway, including burns with suspected inhalation injury and the obtunded patient who cannot protect the airway
- Respiratory failure: SpO2 below 90% despite high flow oxygen, a rising PaCO2 with acidosis, a respiratory rate persistently above 30 per minute, or visible exhaustion
- Shock that persists after an initial fluid challenge, or any need for vasopressors
- Reduced level of consciousness (GCS 8 or less, or a fall of two or more points) without a quickly reversible cause
- Acute kidney injury with hyperkalaemia, severe acidosis, fluid overload or anuria
- Major surgery in a high risk patient where planned post-operative critical care improves safety: emergency laparotomy in the elderly or septic, major head and neck free flap surgery, prolonged operations with large blood loss
- Major burns, especially above about 20–25% total body surface area in adults, or any burn with airway involvement

Referral is a conversation, not a form. State who you are, the patient, the problem, the observations and blood results, what you have done and what you are asking for. The SBAR structure (Situation, Background, Assessment, Recommendation) works well and is taught in most hospitals.`
        },
        {
          title: `The House Officer's Role`,
          content: `On the ICU round the house officer usually presents the patient, keeps the problem list accurate, writes the plan, requests and follows up investigations, takes blood and cultures, updates the family and communicates with the parent surgical team. On the ward, the house officer is the first responder to the deteriorating patient. In both settings the essential behaviours are the same:

1. Look at the patient, not only the chart.
2. Measure the vital signs yourself when they do not fit the clinical picture.
3. Treat the obvious immediately: oxygen, fluid, position, analgesia, antibiotics when sepsis is suspected.
4. Escalate early with a clear question.
5. Document the time, the findings, what you did, whom you called and the agreed plan.

A house officer who calls early and is told the patient is fine has lost nothing. One who waits until the patient arrests has lost the patient.`
        }
      ]
    },
    {
      title: `Physiology: Oxygen Delivery and Tissue Perfusion`,
      content: `Almost everything done in critical care aims to keep oxygen delivery (DO2) to the tissues adequate for their consumption (VO2). Understanding the oxygen delivery equation lets you see why we give oxygen, blood, fluid, inotropes and vasopressors, and why each of them alone can fail.

Oxygen delivery is the product of cardiac output and arterial oxygen content:

- DO2 = cardiac output × CaO2 × 10 (to convert from dL to L)
- CaO2 = (1.34 × haemoglobin in g/dL × SaO2) + (0.003 × PaO2 in mmHg)
- Cardiac output = heart rate × stroke volume
- Stroke volume depends on preload, contractility and afterload

In a resting adult, normal DO2 is roughly 1,000 mL of oxygen per minute and VO2 about 250 mL per minute, so the tissues extract about a quarter of the oxygen delivered. When delivery falls, extraction increases, and the oxygen saturation of venous blood returning to the heart falls. When extraction can rise no further, cells switch to anaerobic metabolism, lactate accumulates and organs fail.

Three practical lessons follow from the equation. First, dissolved oxygen (the 0.003 × PaO2 term) contributes very little; haemoglobin and saturation dominate the arterial content, so pushing an already saturated patient to a very high PaO2 adds little and has its own harms. Second, a severely anaemic patient can be profoundly hypoxic at the tissues with a normal pulse oximeter reading. Third, cardiac output is as important as oxygen content: a well saturated patient with low output from hypovolaemia or a failing heart is still starving the tissues.`,
      subsections: [
        {
          title: `Blood Pressure, MAP and Organ Perfusion`,
          content: `Blood pressure is the product of cardiac output and systemic vascular resistance. Mean arterial pressure (MAP) is the average pressure driving blood into the organs; it is approximately diastolic pressure plus one third of the pulse pressure. Most organs autoregulate their blood flow across a range of MAP, roughly 60–150 mmHg in healthy adults, but autoregulation is impaired in sepsis and shifted upwards in chronic hypertension.

Organ perfusion pressure is the MAP minus the pressure opposing flow out of the organ. Cerebral perfusion pressure is MAP minus intracranial pressure. Abdominal perfusion pressure is MAP minus intra-abdominal pressure, which is why abdominal compartment syndrome after massive resuscitation or a tight abdominal closure causes oliguria even when the blood pressure looks acceptable. A MAP target of 65 mmHg is the usual starting point for most adults in shock; a higher target may be chosen by the senior for some patients with long-standing hypertension, but trials have not shown routine benefit from higher targets.`
        },
        {
          title: `Markers of Inadequate Perfusion`,
          content: `No single number tells you that tissue perfusion is adequate. Use a combination:

| Marker | Suggests poor perfusion | Comment |
|---|---|---|
| Mental state | New confusion, agitation, drowsiness | Brain is an early and sensitive indicator |
| Skin | Cold, clammy, mottled knees, capillary refill over 3 seconds | Simple, repeatable, and useful in sepsis resuscitation |
| Urine output | Below 0.5 mL/kg/h for several hours | Needs a catheter and hourly measurement to be meaningful |
| Lactate | Above 2 mmol/L, especially above 4 mmol/L | Also raised by adrenaline, liver failure, seizures and metformin |
| Central venous oxygen saturation | Below about 70% | Needs a central line; a normal or high value does not exclude shock |
| Base deficit | More negative than about minus 4 mmol/L | Affected by chloride load from saline |

The trend matters more than a single value. A lactate that falls by more than about 10–20% after resuscitation is reassuring; one that keeps rising is a warning that the source, the circulation or both have not been controlled.`
        }
      ]
    },
    {
      title: `Clinical Monitoring and Early Warning Scores`,
      content: `Monitoring means repeated measurement, recording and interpretation of physiology with the intention of acting on it. Technology adds precision, but the foundation remains the six core observations: respiratory rate, oxygen saturation, pulse, blood pressure, temperature and level of consciousness, together with urine output and pain. Of these, the respiratory rate is the most predictive of deterioration and the most often omitted or invented. A respiratory rate above 24 per minute in a post-operative patient is abnormal until proven otherwise.

Early warning scores convert observations into an aggregate number that triggers a graded response. The Royal College of Physicians National Early Warning Score 2 (NEWS2) is widely used and has been adopted or adapted in many hospitals, including in West Africa. Each parameter scores 0–3 points.

| Parameter | 3 | 2 | 1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|---|
| Respiratory rate per minute | 8 or less | | 9–11 | 12–20 | | 21–24 | 25 or more |
| SpO2 scale 1 (%) | 91 or less | 92–93 | 94–95 | 96 or more | | | |
| Supplemental oxygen | | Yes | | No (air) | | | |
| Systolic BP (mmHg) | 90 or less | 91–100 | 101–110 | 111–219 | | | 220 or more |
| Pulse per minute | 40 or less | | 41–50 | 51–90 | 91–110 | 111–130 | 131 or more |
| Consciousness | | | | Alert | | | New confusion, voice, pain or unresponsive |
| Temperature (°C) | 35.0 or less | | 35.1–36.0 | 36.1–38.0 | 38.1–39.0 | 39.1 or more | |

A separate SpO2 scale with a target of 88–92% is used for patients with confirmed hypercapnic respiratory failure, such as severe chronic obstructive pulmonary disease, on the instruction of a senior.

| NEWS2 total | Clinical risk | Response |
|---|---|---|
| 0–4 | Low | Ward assessment; observations at least 4–12 hourly as the score dictates |
| A score of 3 in any single parameter | Low to medium | Urgent ward doctor review |
| 5–6 | Medium | Urgent review by a doctor competent in acute illness; at least hourly observations |
| 7 or more | High | Emergency assessment by a team with critical care competence; continuous monitoring; consider transfer to higher care |

Scores support judgement; they do not replace it. A patient with a low score who looks unwell, or whose nurse is worried, deserves review. Beta-blockers blunt tachycardia, the elderly may not mount a fever, and young trauma patients maintain blood pressure until they have lost a large volume of blood.`,
      subsections: [
        {
          title: `Urine Output, Fluid Balance and Weight`,
          content: `Urine output is the cheapest organ perfusion monitor available. In any critically ill or high risk post-operative patient, insert a urinary catheter with an hourly measuring bag (urometer) and record hourly volumes. The usual adult target is at least 0.5 mL/kg/h; for children about 1 mL/kg/h, and in burns resuscitation 0.5–1 mL/kg/h in adults and about 1 mL/kg/h in children under 30 kg.

A fluid balance chart totals all inputs (intravenous fluids, drug infusions, blood products, enteral feed and oral intake) and outputs (urine, drains, nasogastric aspirate, stoma, wound and vomit), with an allowance for insensible losses that rise with fever and open wounds. Cumulative positive balance over several days is associated with worse outcomes in critically ill patients, so once the patient is resuscitated the aim shifts from filling to de-escalation. Daily weight, where a bed scale exists, is the most honest measure of total balance.`
        },
        {
          title: `Monitoring the Free Flap and the Burn Patient`,
          content: `Plastic surgical patients add specific monitoring needs. After free tissue transfer, the flap is examined hourly for colour, capillary refill, temperature, turgor and, where available, a hand-held Doppler signal. Venous congestion shows as a dusky, swollen flap with brisk dark bleeding on pinprick; arterial insufficiency as a pale, cool flap with slow or absent refill. Hypotension, hypothermia, vasopressor use and a fall in haematocrit all threaten the flap, and any change needs immediate senior review because salvage succeeds only if re-exploration is early.

In major burns the first 24–48 hours are dominated by resuscitation. Hourly urine output, mental state, pulse and lactate guide the fluid rate, which starts from the unit's ATLS 10th edition rate (2 mL/kg per % TBSA of Hartmann's solution over 24 hours in adults with thermal burns, 3 mL/kg in children under 14 and 4 mL/kg in high-voltage electrical injury, half in the first 8 hours from the time of injury) but is then titrated to urine output (0.5–1 mL/kg/hour in adults, 1–1.5 mL/kg/hour in children). The historical Parkland formula of 4 mL/kg per % TBSA has been replaced by ATLS 2 mL for adult thermal burns, precisely because fixed Parkland volumes were so often exceeded. Over-resuscitation causes compartment syndromes of the limbs, abdomen and orbit, so the formula is a starting estimate, not a prescription to be completed regardless.`
        }
      ]
    },
    {
      title: `Haemodynamic Monitoring`,
      content: `Haemodynamic monitoring ranges from the clinical examination to invasive cardiac output devices. The house officer must understand the basic tools, know what each measures and does not measure, and recognise the common artefacts.

| Monitor | What it measures | Strengths | Pitfalls |
|---|---|---|---|
| Continuous ECG | Heart rate, rhythm, ischaemia | Detects arrhythmias early | Lead placement and movement artefact; does not measure output |
| Non-invasive blood pressure | Intermittent systolic, diastolic and mean pressure | Cheap, available | Inaccurate in arrhythmia, shock and wrong cuff size |
| Arterial line | Continuous beat-to-beat pressure; access for blood gases | Accurate in shock and on vasopressors | Damping, zeroing errors, thrombosis, infection, accidental injection |
| Central venous catheter | Central venous pressure; access for vasopressors and irritant drugs; ScvO2 | Reliable access | Pneumothorax, arterial puncture, infection, thrombosis; CVP poorly predicts fluid response |
| Cardiac output monitors | Stroke volume and cardiac output by pulse contour, Doppler or thermodilution | Guide fluid and inotropes | Need calibration and expertise; rarely available outside large centres |
| Point-of-care ultrasound | Cardiac function, IVC, pericardial and pleural fluid, lungs | Rapid, repeatable, non-invasive | Operator dependent |`,
      subsections: [
        {
          title: `The Arterial Line`,
          content: `A cannula, usually in the radial artery, connected by stiff non-compliant tubing to a pressure transducer and a pressurised flush bag of saline (heparin is used in some units), gives a continuous waveform and allows repeated blood gas sampling without repeated arterial puncture. The transducer must be zeroed to atmospheric pressure and levelled at the phlebostatic axis, the fourth intercostal space in the mid-axillary line, which approximates the right atrium. A transducer placed too low reads falsely high; one placed too high reads falsely low.

An overdamped trace (air bubbles, clot, kinked line, soft tubing) looks flattened and under-reads systolic pressure while the mean stays roughly correct. An underdamped trace overshoots, with a spiky systolic peak that over-reads systolic pressure. Always check the MAP, which is least affected by damping. Before cannulating the radial artery, check the ulnar collateral circulation clinically; after insertion, inspect the hand regularly for pallor or ischaemia. The line must be clearly labelled and nothing other than flush should ever be injected into it, because intra-arterial injection of drugs such as thiopental or some antibiotics can cause digital gangrene.`
        },
        {
          title: `Central Venous Pressure and Central Lines`,
          content: `A central venous catheter is usually placed in the internal jugular or subclavian vein with the tip at the junction of the superior vena cava and right atrium, or in the femoral vein. Ultrasound guidance for internal jugular insertion is standard where a machine is available, because it reduces arterial puncture and failed attempts. After a neck or chest line, a chest radiograph confirms the tip position and excludes pneumothorax before the line is used for vasopressors, unless the unit uses ultrasound confirmation.

Normal CVP in a spontaneously breathing patient is about 2–8 mmHg (lower than in a ventilated patient). It is raised by fluid overload, right ventricular failure, pulmonary embolism, tension pneumothorax, cardiac tamponade, high PEEP and raised intra-abdominal pressure, and lowered by hypovolaemia and vasodilatation. A single CVP value is a poor predictor of whether the patient will respond to fluid, and the Surviving Sepsis Campaign no longer recommends targeting a CVP number. A very low CVP with a rapid rise and no clinical improvement after a fluid bolus, or a high and rising CVP, are still useful pieces of information when interpreted with the rest of the picture.

Line infection is a major cause of ICU bacteraemia. The insertion bundle (hand hygiene, full barrier precautions, chlorhexidine skin preparation, avoiding the femoral site where possible) and the maintenance bundle (daily review of need, clean dressings, scrubbing hubs before access, prompt removal) reduce it considerably. Every day on the round, ask whether each line is still needed.`
        },
        {
          title: `Fluid Responsiveness`,
          content: `A patient is fluid responsive if a fluid bolus increases stroke volume by more than about 10–15%. Only about half of haemodynamically unstable ICU patients are fluid responsive, and giving fluid to those who are not merely causes oedema of the lungs, gut and wounds. Useful bedside approaches include:

- **A fluid challenge**: give 250–500 mL of crystalloid over 10–15 minutes (smaller boluses, around 10 mL/kg, in children) and reassess pulse, blood pressure, capillary refill, urine output and lung signs. Stop if there is no improvement or signs of overload appear.
- **Passive leg raising**: move the patient from semi-recumbent to supine with the legs raised to 45 degrees for about one minute. This returns roughly 300 mL of venous blood to the heart and is reversible. A rise in cardiac output or, less reliably, pulse pressure predicts fluid response. It is unreliable with raised intra-abdominal pressure.
- **Pulse pressure variation**: in fully ventilated patients in sinus rhythm with tidal volumes of about 8 mL/kg, a swing of more than about 12–13% in pulse pressure with respiration suggests fluid responsiveness. It is invalid with spontaneous breathing, arrhythmias, low tidal volumes and an open chest.
- **Point-of-care ultrasound**: a small, collapsing inferior vena cava suggests a fluid deficit; a dilated, non-collapsing IVC with poor ventricular function argues against further fluid.

The question is never only whether the patient will respond to fluid, but also whether they need more cardiac output and whether they can tolerate the fluid.`
        },
        {
          title: `Intra-Abdominal Pressure Monitoring`,
          content: `Intra-abdominal hypertension is common after emergency laparotomy, massive transfusion, large-volume burns resuscitation, severe pancreatitis and tight abdominal closure, and it is easily missed because the abdomen can feel soft. It is measured through the urinary catheter: with the patient supine and relaxed, instil no more than 25 mL of sterile saline into the bladder, zero the transducer at the iliac crest in the mid-axillary line, and read the pressure at end-expiration in mmHg.

The World Society of the Abdominal Compartment Syndrome (2013) defines the following:

| Term | Definition |
|---|---|
| Normal in critically ill adults | About 5–7 mmHg |
| Intra-abdominal hypertension grade I | 12–15 mmHg |
| Grade II | 16–20 mmHg |
| Grade III | 21–25 mmHg |
| Grade IV | Above 25 mmHg |
| Abdominal compartment syndrome | Sustained pressure above 20 mmHg with new organ dysfunction or failure |

Warning signs are a tense distended abdomen, rising airway pressures in a ventilated patient, falling urine output despite adequate filling, and hypotension. Medical measures include nasogastric and rectal decompression, adequate analgesia and sedation, avoiding further positive fluid balance and draining ascites. Established abdominal compartment syndrome is a surgical emergency needing senior review for decompressive laparotomy; in circumferential torso burns, escharotomy of the chest and abdominal wall may be enough.`
        }
      ]
    },
    {
      title: `Respiratory Monitoring and Blood Gas Interpretation`,
      content: `Respiratory failure is defined as failure of gas exchange. Type 1 (hypoxaemic) respiratory failure is a PaO2 below 8 kPa (60 mmHg) with a normal or low PaCO2; it results from ventilation and perfusion mismatch, shunt and diffusion impairment, as in pneumonia, pulmonary oedema, ARDS, atelectasis and pulmonary embolism. Type 2 (hypercapnic) respiratory failure is a PaCO2 above 6.5 kPa (about 50 mmHg) with or without hypoxaemia, and results from inadequate alveolar ventilation, as in opioid overdose, exhaustion, neuromuscular weakness, chest wall injury and chronic obstructive pulmonary disease.

Clinical respiratory monitoring includes the respiratory rate, the work of breathing (accessory muscles, tracheal tug, paradoxical abdominal movement, inability to complete sentences), chest expansion, auscultation, colour, mental state and the ability to cough and clear secretions. Rising respiratory rate and a patient who becomes quiet and drowsy while still tachypnoeic are ominous: the second often indicates rising carbon dioxide and impending arrest.

Pulse oximetry measures the arterial saturation of haemoglobin non-invasively. It is indispensable but has well known limitations: it is unreliable with poor peripheral perfusion, cold extremities, motion and nail varnish; it reads falsely normal in carbon monoxide poisoning, which is directly relevant in burns from enclosed spaces; it may overestimate saturation in darker skin, particularly at lower saturations, which matters in our population; and it says nothing about ventilation, so a patient on high flow oxygen can have a normal SpO2 while the PaCO2 climbs to a dangerous level.

Capnography displays exhaled carbon dioxide as a waveform. In an intubated patient a persistent capnographic trace is the gold standard confirmation of tracheal placement, and loss of the trace means disconnection, displacement, obstruction or cardiac arrest until proven otherwise. End-tidal CO2 is normally a few mmHg below arterial PaCO2, but the gap widens with poor cardiac output and dead space.`,
      subsections: [
        {
          title: `Arterial Blood Gas: Normal Values`,
          content: `| Variable | Normal range | Notes |
|---|---|---|
| pH | 7.35–7.45 | Below 7.35 acidaemia, above 7.45 alkalaemia |
| PaCO2 | 4.7–6.0 kPa (35–45 mmHg) | Respiratory component |
| PaO2 on room air | 10–13 kPa (75–100 mmHg) | Falls with age; interpret against FiO2 |
| Standard bicarbonate | 22–26 mmol/L | Metabolic component |
| Base excess | minus 2 to plus 2 mmol/L | Negative values indicate metabolic acidosis |
| Lactate | Below 2 mmol/L | Marker of hypoperfusion and other causes |
| Anion gap | About 8–16 mmol/L | Na minus (Cl plus HCO3); laboratory dependent |

To convert, 1 kPa equals 7.5 mmHg.`
        },
        {
          title: `A Five-Step Approach to the Blood Gas`,
          content: `1. Assess oxygenation. Compare the PaO2 with the inspired oxygen. A useful rule of thumb is that PaO2 in kPa should be roughly FiO2 (%) minus ten. Calculate the PaO2/FiO2 (P/F) ratio, using PaO2 in mmHg and FiO2 as a fraction: a normal ratio is above 400, below 300 indicates significant impairment, and below 200 and 100 indicate moderate and severe impairment.
2. Look at the pH: is there acidaemia or alkalaemia?
3. Determine the primary process. If the PaCO2 moves in the opposite direction to the pH (high CO2 with low pH), the process is respiratory. If the bicarbonate or base excess moves in the same direction as the pH, it is metabolic.
4. Assess compensation. In metabolic acidosis the expected PaCO2 in mmHg is 1.5 × bicarbonate plus 8, plus or minus 2 (Winter's formula). A PaCO2 higher than expected means a coexisting respiratory acidosis, often from exhaustion or opioids; lower than expected means a coexisting respiratory alkalosis.
5. In metabolic acidosis, calculate the anion gap. A raised gap suggests lactic acidosis, ketoacidosis, renal failure or toxins such as methanol, ethylene glycol and salicylates. A normal gap (hyperchloraemic) acidosis suggests large volumes of 0.9% saline, diarrhoea, high stoma or fistula output, or renal tubular acidosis. Hypoalbuminaemia, common in surgical patients, lowers the anion gap and can hide a raised gap acidosis.

Always interpret the gas with the clinical picture and the electrolytes, especially potassium, which shifts out of cells in acidosis.`
        },
        {
          title: `ARDS and the Berlin Definition`,
          content: `Acute respiratory distress syndrome (ARDS) is inflammatory, non-cardiogenic pulmonary oedema with diffuse alveolar injury. Surgical causes include sepsis from any source, aspiration, pneumonia, pancreatitis, major trauma, massive transfusion, burns with inhalation injury and fat embolism. The Berlin definition (2012) requires onset within one week of a known insult or new or worsening respiratory symptoms, bilateral opacities on chest imaging not fully explained by effusions, collapse or nodules, and respiratory failure not fully explained by cardiac failure or fluid overload.

| Severity | PaO2/FiO2 (mmHg) with PEEP or CPAP of at least 5 cmH2O | Mortality in the original cohorts |
|---|---|---|
| Mild | 201–300 | About 27% |
| Moderate | 101–200 | About 32% |
| Severe | 100 or less | About 45% |

Newer global definitions have proposed including patients on high flow nasal oxygen and allowing SpO2/FiO2 ratios and ultrasound where blood gases and radiographs are not available, which is relevant to resource-limited settings. Management is supportive: treat the cause, lung-protective ventilation, conservative fluid strategy once shock has resolved, and prone positioning in moderate to severe disease.`
        }
      ]
    },
    {
      title: `Oxygen Therapy and Non-Invasive Respiratory Support`,
      content: `Oxygen is a drug. It should be prescribed with a target saturation, given through an appropriate device, and monitored. The British Thoracic Society guideline recommends a target SpO2 of 94–98% for most acutely ill patients, and 88–92% for those at risk of hypercapnic respiratory failure, such as severe COPD, morbid obesity with hypoventilation, chest wall deformity and neuromuscular disease. In critical illness, both hypoxaemia and sustained hyperoxaemia are harmful; aim for the target, not the maximum. In a peri-arrest or shocked patient, start with high-flow oxygen through a reservoir mask and titrate down once the patient is stable.

| Device | Flow | Approximate FiO2 | Best used for |
|---|---|---|---|
| Nasal cannulae | 1–4 L/min | 24–40% | Mild hypoxaemia, comfort, eating |
| Simple face mask | 5–10 L/min | 35–60% | Moderate hypoxaemia without CO2 retention |
| Venturi mask | Set by valve colour | 24%, 28%, 31%, 35%, 40% or 60% | Precise FiO2, especially when CO2 retention is a risk |
| Non-rebreathe reservoir mask | 15 L/min | 60–90% | Emergencies, trauma, peri-arrest, carbon monoxide poisoning |
| High flow nasal oxygen | 30–60 L/min heated and humidified | Up to 100% | Type 1 failure not responding to masks; post-extubation support |

Low flow devices deliver a variable FiO2 because the patient's peak inspiratory flow in distress exceeds the oxygen flow and room air is entrained. Venturi masks and high flow systems deliver a more reliable FiO2. In many of our hospitals oxygen comes from cylinders or concentrators; concentrators usually provide at most about 5–10 L/min, which is not enough for a reservoir mask, and cylinder supply must be checked before a patient is moved or left overnight.`,
      subsections: [
        {
          title: `CPAP and Non-Invasive Ventilation`,
          content: `Continuous positive airway pressure (CPAP) delivers a constant pressure throughout the respiratory cycle through a tight-fitting mask or hood. It recruits collapsed alveoli, increases functional residual capacity and improves oxygenation; it is used for type 1 failure from atelectasis, pulmonary oedema and pneumonia, including after abdominal surgery.

Non-invasive ventilation (NIV, often called BiPAP) delivers a higher inspiratory pressure (IPAP) and a lower expiratory pressure (EPAP). The difference between them assists ventilation and clears carbon dioxide. Its strongest evidence is in acute hypercapnic exacerbations of COPD with a respiratory acidosis (pH below 7.35 with a raised PaCO2), and in cardiogenic pulmonary oedema. Typical starting settings for COPD are an EPAP of about 4–5 cmH2O and an IPAP of about 15 cmH2O, increased over 10–30 minutes towards about 20–30 cmH2O as tolerated (British Thoracic Society guidance), but settings are a senior decision.

Contraindications and cautions include a reduced level of consciousness or inability to protect the airway, vomiting or upper gastrointestinal bleeding, recent upper gastrointestinal or oesophageal surgery (relative, a surgical decision), facial burns or fractures, undrained pneumothorax, copious secretions and haemodynamic instability. A blood gas within one to two hours of starting NIV should show improvement; if not, intubation must be considered rather than continuing a failing treatment.`
        },
        {
          title: `Recognising Failure of Non-Invasive Support`,
          content: `Patients on high flow oxygen, CPAP or NIV can deteriorate quietly while the monitor still shows a reassuring saturation. Warning signs include a persistent respiratory rate above 30–35 per minute, increasing use of accessory muscles, sweating, agitation or drowsiness, a rising PaCO2 or falling pH, the need for steadily increasing FiO2, and haemodynamic instability. Delayed intubation after failed non-invasive support is associated with worse outcomes. Agree in advance, with the senior and the anaesthetist, the criteria at which the patient will be intubated, and whether intubation is appropriate at all in a patient with a ceiling of care.`
        }
      ]
    },
    {
      title: `Airway Management and Mechanical Ventilation`,
      content: `Tracheal intubation and mechanical ventilation are the defining interventions of level 3 care. The house officer will not usually intubate, but must recognise when it is needed, prepare for it, assist safely and understand the ventilator well enough to recognise problems.

Indications for intubation can be grouped as follows:

- **Airway**: obstruction or threatened obstruction, including inhalation burns with stridor, hoarseness, soot in the airway or extensive facial burns; inability to protect the airway, such as a GCS of 8 or less
- **Oxygenation**: refractory hypoxaemia despite high FiO2 and non-invasive support
- **Ventilation**: rising PaCO2 with acidosis, exhaustion, failing NIV
- **Circulation and others**: severe shock to reduce the work of breathing, the need for deep sedation or paralysis, safe transfer of an unstable patient, and controlled ventilation in brain injury

Intubation of the critically ill patient is high risk. Hypoxaemia, hypotension and cardiac arrest occur far more often than in elective theatre cases. Preparation includes optimising the patient (pre-oxygenation, fluid and a vasopressor drawn up), a skilled operator, suction, a bougie and video laryngoscope where available, a failed-airway plan, and capnography. Your jobs are typically secure intravenous access, drawing up drugs as instructed, applying monitoring, documenting times and doses, and calling for help.`,
      subsections: [
        {
          title: `Basic Ventilator Settings`,
          content: `| Setting | Meaning | Typical adult starting value |
|---|---|---|
| Mode | How breaths are triggered, delivered and ended | Volume or pressure control initially |
| FiO2 | Fraction of inspired oxygen | Start at 1.0 then reduce to achieve SpO2 92–96% (88–92% in hypercapnic patients) |
| Tidal volume (VT) | Volume per breath | 6–8 mL/kg predicted body weight; 6 mL/kg in ARDS |
| Respiratory rate | Mandatory breaths per minute | 12–20, adjusted to PaCO2 and pH |
| PEEP | Pressure maintained at end of expiration | 5 cmH2O, higher in ARDS using a PEEP/FiO2 table |
| Inspiratory pressure | Set pressure above PEEP in pressure modes | Adjusted to achieve the target tidal volume |
| I:E ratio | Ratio of inspiratory to expiratory time | About 1:2; longer expiration in asthma and COPD |

Predicted body weight is calculated from height and sex, not actual weight: for men 50 + 0.91 × (height in cm minus 152.4) kg, and for women 45.5 + 0.91 × (height in cm minus 152.4) kg. Using actual weight in an obese patient gives dangerously large tidal volumes. Measure the patient's height, or estimate it from the ulna length, on admission.`
        },
        {
          title: `Modes of Ventilation`,
          content: `- **Volume control (VC)**: the ventilator delivers a set tidal volume; airway pressure varies with lung compliance and resistance. Watch peak and plateau pressures.
- **Pressure control (PC)**: the ventilator delivers a set pressure for a set time; tidal volume varies with compliance. Watch the delivered tidal volume and minute volume.
- **Synchronised intermittent mandatory ventilation (SIMV)**: a set number of mandatory breaths synchronised with the patient's efforts, with spontaneous breaths in between, usually pressure supported.
- **Pressure support (PS) or CPAP**: the patient triggers every breath and the ventilator adds a set pressure; there is no backup rate unless an apnoea alarm and backup mode are set. This is the usual weaning mode.

Names differ between manufacturers, which causes confusion. Learn the machines on your own unit and always ask: who starts the breath, what is set (volume or pressure), and what ends the breath.`
        },
        {
          title: `Lung-Protective Ventilation`,
          content: `Mechanical ventilation can injure the lung through overdistension (volutrauma), high pressure (barotrauma), repeated opening and closing of alveoli (atelectrauma) and the resulting inflammation. The landmark ARDS Network trial published in 2000 showed that a tidal volume of 6 mL/kg predicted body weight with a plateau pressure of 30 cmH2O or less reduced mortality compared with 12 mL/kg. The principles, now applied to most ventilated patients, are:

- Tidal volume 6 mL/kg predicted body weight in ARDS (4–8 mL/kg range), and 6–8 mL/kg in others
- Plateau pressure 30 cmH2O or less, and a driving pressure (plateau minus PEEP) ideally below about 15 cmH2O
- Adequate PEEP to prevent collapse, using a PEEP/FiO2 table
- Accept a moderately raised PaCO2 (permissive hypercapnia) with a pH of at least about 7.20–7.25, unless the patient has raised intracranial pressure
- Prone positioning for at least 12–16 hours a day in moderate to severe ARDS with a P/F ratio below 150 mmHg; the PROSEVA trial (2013), which used sessions of at least 16 hours, showed reduced mortality
- Conservative fluid management once shock has resolved`
        },
        {
          title: `Ventilator Alarms and Sudden Deterioration`,
          content: `When a ventilated patient suddenly desaturates or becomes unstable, use the DOPE mnemonic, and if in doubt disconnect from the ventilator and hand-ventilate with 100% oxygen through a self-inflating bag while you assess:

| Cause | Clues | Immediate action |
|---|---|---|
| Displacement of the tube | Loss of capnography trace, air leak, unequal air entry, gastric distension | Check position at the teeth, look with a laryngoscope, call the anaesthetist; reintubate if displaced |
| Obstruction | High airway pressure alarm, low tidal volume, difficulty passing a suction catheter | Suction, check for kinking or biting, consider tube change |
| Pneumothorax | High pressure, unilateral reduced air entry, hypotension, deviated trachea | Needle or finger decompression then chest drain |
| Equipment failure | Alarm with normal patient findings, oxygen supply or power failure | Hand-ventilate with oxygen; check supply, circuit and ventilator |

Remember also breath stacking in asthma and COPD (gas trapping), which presents with high pressures and hypotension and is relieved by disconnecting the circuit briefly to let the chest deflate.

A high pressure alarm means obstruction, bronchospasm, coughing, biting, pneumothorax or reduced compliance. A low pressure or low volume alarm means a leak or disconnection, including a cuff leak or a chest drain air leak.`
        },
        {
          title: `Weaning, Extubation and VAP Prevention`,
          content: `Assess daily whether the patient is ready to wean: the cause of respiratory failure is improving, oxygenation is adequate on an FiO2 of about 0.4 with a PEEP of about 5–8 cmH2O, the patient is haemodynamically stable on little or no vasopressor, can initiate breaths and has an acceptable conscious level. A spontaneous breathing trial on low pressure support or a T-piece for 30–120 minutes, paired with a daily interruption or lightening of sedation, shortens ventilation. Before extubation the patient should be able to follow commands, cough effectively and clear secretions, and in airway burns or facial swelling there should be a cuff leak.

Ventilator-associated pneumonia (VAP) prevention bundles typically include elevating the head of the bed to 30–45 degrees, daily sedation holds and weaning assessment, subglottic secretion drainage where tubes allow, oral care, avoiding unnecessary circuit changes, and early mobilisation. Routine chlorhexidine oral care has become controversial and practice varies between units.`
        }
      ]
    },
    {
      title: `Shock and Circulatory Support`,
      content: `Shock is life-threatening, generalised failure of the circulation to deliver enough oxygen for cellular needs. Hypotension is common but not required; a young patient can be in shock with a normal blood pressure because of intense vasoconstriction, and the first signs are tachycardia, tachypnoea, poor capillary refill, oliguria, confusion and a rising lactate.

| Type | Mechanism | Surgical examples | Typical findings |
|---|---|---|---|
| Hypovolaemic | Loss of circulating volume | Haemorrhage, burns, bowel obstruction, high stoma or fistula output, pancreatitis | Cold peripheries, low JVP or CVP, collapsing IVC, tachycardia |
| Distributive | Vasodilatation and capillary leak | Septic shock, anaphylaxis, neurogenic shock after spinal cord injury, adrenal crisis | Often warm peripheries early, wide pulse pressure, low diastolic pressure |
| Cardiogenic | Pump failure | Myocardial infarction, arrhythmia, severe sepsis-related myocardial depression | Raised JVP, pulmonary oedema, cold peripheries |
| Obstructive | Mechanical obstruction to flow | Tension pneumothorax, cardiac tamponade, massive pulmonary embolism | Raised JVP, specific signs of the cause |

In practice shock is often mixed. The septic patient has a distributive component, relative hypovolaemia from leak and poor intake, and sometimes myocardial depression; the trauma patient may have haemorrhage with a tension pneumothorax.

Initial management follows ABCDE: secure the airway, give oxygen, obtain two large-bore cannulae, send blood (including group and crossmatch, lactate and a blood gas), start fluid or blood as appropriate, and look for and treat the cause. Haemorrhagic shock needs bleeding control (surgery, interventional radiology, pelvic binder, tourniquet, direct pressure) and blood products rather than large volumes of crystalloid; tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours, within 3 hours of injury, reduced death from bleeding in the CRASH-2 trial. Obstructive shock needs the obstruction relieved. Cardiogenic shock usually needs inotropes and cardiology input, not fluid loading.`,
      subsections: [
        {
          title: `Choosing Fluids`,
          content: `Balanced crystalloids such as Hartmann's solution (compound sodium lactate) or Plasma-Lyte are suitable for most resuscitation and are suggested over 0.9% saline in sepsis by the Surviving Sepsis Campaign 2021, because large volumes of saline cause hyperchloraemic acidosis. Saline remains appropriate for patients with hypochloraemic alkalosis from vomiting, and is preferred in traumatic brain injury because hypotonic fluids such as Hartmann's may worsen cerebral oedema. Albumin may be considered in patients who have received large volumes of crystalloid. Starch solutions (hydroxyethyl starch) increase kidney injury and death in sepsis and should not be used. Gelatins have no proven advantage, and the Surviving Sepsis Campaign suggests against them. Dextrose solutions are not resuscitation fluids.

Blood is the fluid for haemorrhage. A transfusion threshold of haemoglobin 7 g/dL is appropriate for most stable critically ill patients, based on trials such as TRICC; a higher threshold is used in active bleeding, acute coronary syndrome and some cardiac patients, and in our setting the availability of blood, its screening and the patient's ongoing losses also guide the decision.`
        },
        {
          title: `Vasopressors and Inotropes`,
          content: `Vasopressors raise blood pressure by vasoconstriction (alpha-1 receptors, vasopressin receptors). Inotropes increase myocardial contractility (beta-1 receptors, phosphodiesterase inhibition). Many drugs do both. Doses below are typical adult ranges; units vary in concentrations, and the infusion must be prescribed clearly in micrograms per kilogram per minute or micrograms per minute, never as millilitres per hour alone.

| Drug | Main receptors | Main effects | Usual adult dose range (IV infusion) | Main uses |
|---|---|---|---|---|
| Noradrenaline (norepinephrine) | Alpha-1 more than beta-1 | Vasoconstriction, modest inotropy | About 0.05–0.5 micrograms/kg/min, sometimes higher | First-line in septic shock and most vasodilatory shock |
| Adrenaline (epinephrine) | Beta-1, beta-2, alpha-1 | Inotropy and vasoconstriction; raises lactate and glucose | About 0.05–0.5 micrograms/kg/min | Second agent in septic shock, anaphylaxis, cardiogenic shock |
| Vasopressin | V1 receptors | Pure vasoconstriction | 0.03 units/min (fixed dose) | Added to noradrenaline in septic shock to spare catecholamine |
| Dobutamine | Beta-1 more than beta-2 | Inotropy, some vasodilatation | 2.5–20 micrograms/kg/min | Low cardiac output with adequate filling, septic myocardial depression |
| Dopamine | Dose-dependent dopaminergic, beta and alpha | Inotropy and vasoconstriction | 5–20 micrograms/kg/min | Largely abandoned in sepsis because of more arrhythmias than noradrenaline |
| Phenylephrine | Alpha-1 | Vasoconstriction | Bolus or infusion as per anaesthetic protocols | Mainly anaesthetic hypotension |

The Surviving Sepsis Campaign 2021 recommends noradrenaline as the first-line vasopressor, adding vasopressin rather than escalating noradrenaline further when doses reach roughly 0.25–0.5 micrograms/kg/min, and adding dobutamine or switching to adrenaline for persistent hypoperfusion with cardiac dysfunction. Low-dose dopamine for renal protection does not work and should not be used.`
        },
        {
          title: `Practical Safety With Vasoactive Infusions`,
          content: `- Run vasopressors ideally through a dedicated central lumen, with a labelled line, a syringe driver or infusion pump and continuous arterial pressure monitoring where possible.
- Peripheral noradrenaline at low concentrations through a good, large, proximal cannula is acceptable for a short period while central access is obtained, and is recommended by the Surviving Sepsis Campaign rather than delaying treatment. Inspect the site hourly; extravasation can cause skin necrosis. If it occurs, stop the infusion at that site, aspirate, elevate and seek senior advice; phentolamine infiltration is used where available.
- Never flush a line carrying a vasopressor, because a bolus causes a dangerous surge in blood pressure. Change syringes using a double-pumping technique so there is no gap in delivery.
- Vasopressors are not a substitute for volume. Starting them in an empty circulation causes intense vasoconstriction with gut, kidney, limb and flap ischaemia; but in profound septic shock they are often started early, alongside fluids, to avoid prolonged hypotension.
- In septic shock with an ongoing vasopressor need (the Surviving Sepsis Campaign 2021 uses noradrenaline of 0.25 micrograms/kg/min or more for at least four hours as its example), the senior may start hydrocortisone 200 mg/day IV, commonly 50 mg 6 hourly, which speeds shock reversal although trials disagree about mortality benefit.`
        }
      ]
    },
    {
      title: `Sepsis and Septic Shock`,
      content: `Sepsis is defined by the Third International Consensus (Sepsis-3, 2016) as life-threatening organ dysfunction caused by a dysregulated host response to infection. Organ dysfunction is identified as an acute increase in the Sequential Organ Failure Assessment (SOFA) score of 2 points or more from baseline, which in the original data was associated with an in-hospital mortality of about 10%. Septic shock is a subset of sepsis with circulatory and metabolic abnormalities severe enough to increase mortality substantially: it is identified by the need for vasopressors to maintain a MAP of 65 mmHg or more and a serum lactate above 2 mmol/L despite adequate fluid resuscitation. Hospital mortality in septic shock exceeded 40% in the derivation data.

The older terms systemic inflammatory response syndrome (SIRS) and severe sepsis are no longer used in the definition, although SIRS criteria remain useful prompts to think about infection. The quick SOFA (qSOFA: respiratory rate of 22 or more per minute, altered mentation, systolic blood pressure of 100 mmHg or less, one point each) identifies patients with suspected infection at higher risk of a poor outcome when two or more are present. The Surviving Sepsis Campaign 2021 recommends against using qSOFA alone as a screening tool, because it is insensitive; NEWS2 or SIRS-based screening, plus clinical suspicion, is better for detecting sepsis early.`,
      subsections: [
        {
          title: `The SOFA Score`,
          content: `| System | 1 point | 2 points | 3 points | 4 points |
|---|---|---|---|---|
| Respiration: PaO2/FiO2 (mmHg) | Below 400 | Below 300 | Below 200 with respiratory support | Below 100 with respiratory support |
| Coagulation: platelets (× 10⁹/L) | Below 150 | Below 100 | Below 50 | Below 20 |
| Liver: bilirubin (µmol/L) | 20–32 | 33–101 | 102–204 | Above 204 |
| Cardiovascular | MAP below 70 mmHg | Dopamine 5 or less or any dobutamine | Dopamine above 5, or noradrenaline or adrenaline 0.1 or less | Dopamine above 15, or noradrenaline or adrenaline above 0.1 |
| Central nervous system: GCS | 13–14 | 10–12 | 6–9 | Below 6 |
| Renal: creatinine (µmol/L) or urine output | 110–170 | 171–299 | 300–440 or urine below 500 mL/day | Above 440 or urine below 200 mL/day |

Catecholamine doses are in micrograms/kg/min given for at least one hour. A normal organ scores zero. The baseline SOFA is assumed to be zero unless the patient has known pre-existing organ dysfunction.`
        },
        {
          title: `Initial Management: The First Hour`,
          content: `Sepsis is a medical emergency in the same sense as trauma or myocardial infarction: delay increases mortality. The Surviving Sepsis Campaign hour-1 bundle and the 2021 guidelines can be summarised as follows:

1. Measure lactate, and remeasure within 2–4 hours if the initial value is above 2 mmol/L.
2. Take blood cultures (at least two sets, including one from any line in situ more than 48 hours) before antibiotics, provided this does not delay antibiotics significantly. Send other cultures guided by the source: urine, sputum, wound swabs or tissue, drain fluid.
3. Give broad-spectrum antibiotics within one hour for possible septic shock or high likelihood of sepsis. For possible sepsis without shock, a rapid assessment of whether infection is likely is acceptable, giving antibiotics within three hours if concern persists.
4. In sepsis-induced hypoperfusion or septic shock, give at least 30 mL/kg of crystalloid within the first three hours (a suggestion with low quality evidence), using dynamic measures and clinical reassessment to guide further fluid rather than giving it automatically.
5. Start vasopressors, preferably noradrenaline, to maintain a MAP of 65 mmHg or more if hypotension persists during or after fluid resuscitation.

Antibiotic choice follows the likely source, local resistance patterns and the hospital's antibiotic guideline; in Nigerian hospitals extended-spectrum beta-lactamase producing Gram-negative organisms are common, and the microbiology department's local data should guide empirical choices. Dose antibiotics correctly for weight and renal function, consider prolonged infusions of beta-lactams where the unit's protocol supports it, and review every day with culture results so that therapy is narrowed as soon as possible.`
        },
        {
          title: `Source Control in Surgical Sepsis`,
          content: `For the surgical patient, antibiotics and fluids buy time; source control saves the life. Source control means drainage of abscesses, debridement of infected or necrotic tissue, removal of infected devices and correction of anatomical problems causing ongoing contamination. The Surviving Sepsis Campaign recommends that a source requiring an intervention be identified rapidly and controlled as soon as medically and logistically practical.

Common surgical sources include anastomotic leak and faecal peritonitis, perforated peptic ulcer, perforated typhoid ileitis (still an important cause of peritonitis in West Africa), strangulated hernia, ascending cholangitis, infected pancreatic necrosis, pyomyositis, deep neck space infection, necrotising soft tissue infection including Fournier gangrene, infected burns, infected pressure injuries and infected central lines. Necrotising soft tissue infection deserves special emphasis in plastic surgery: pain out of proportion to the visible signs, tense oedema beyond the erythema, skin anaesthesia, bullae, crepitus and systemic toxicity mandate urgent surgical debridement, and no imaging or scoring system should delay theatre when the clinical suspicion is high.

In the very unstable patient, the operation may be a damage-control procedure: control of contamination, washout and a temporary closure, with definitive reconstruction after physiological recovery in the ICU.`
        },
        {
          title: `Sepsis Care After the First Hour`,
          content: `Beyond the initial bundle, sepsis care involves continued resuscitation guided by perfusion markers rather than fixed numbers, early de-escalation of fluids once shock resolves, lung-protective ventilation, avoidance of hyperglycaemia, thromboprophylaxis, stress ulcer prophylaxis in those at risk, early enteral feeding, daily review of antibiotic need and duration (short courses are adequate for most infections once the source is controlled), and early discussion of goals of care with the family. Procalcitonin, where available, can support decisions to stop antibiotics but should not replace clinical judgement.`
        }
      ]
    },
    {
      title: `Acute Kidney Injury and Renal Support`,
      content: `Acute kidney injury (AKI) is a sudden fall in kidney function, recognised by a rise in serum creatinine or a fall in urine output. It is common in surgical patients, particularly after emergency abdominal surgery, sepsis, major bleeding, rhabdomyolysis after crush injury or electrical burns, and exposure to nephrotoxins such as aminoglycosides, non-steroidal anti-inflammatory drugs and contrast media. AKI is associated with longer stay, higher mortality and an increased risk of chronic kidney disease, even when creatinine returns to baseline.

The KDIGO 2012 guideline defines AKI as any of: a rise in serum creatinine of at least 26.5 µmol/L (0.3 mg/dL) within 48 hours; a rise to at least 1.5 times baseline known or presumed to have occurred within the previous seven days; or a urine volume below 0.5 mL/kg/h for six hours.

| KDIGO stage | Serum creatinine | Urine output |
|---|---|---|
| Stage 1 | 1.5–1.9 times baseline, or a rise of at least 26.5 µmol/L | Below 0.5 mL/kg/h for 6–12 hours |
| Stage 2 | 2.0–2.9 times baseline | Below 0.5 mL/kg/h for 12 hours or more |
| Stage 3 | 3.0 times baseline, or creatinine at least 353.6 µmol/L (4.0 mg/dL), or starting renal replacement therapy | Below 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |

Creatinine lags behind the injury by 24–48 hours and is lower in patients with small muscle mass, such as the elderly, the malnourished and amputees, so a normal-looking creatinine can hide significant loss of function.`,
      subsections: [
        {
          title: `Causes and Assessment`,
          content: `| Category | Surgical examples | Clues |
|---|---|---|
| Prerenal (reduced perfusion) | Hypovolaemia, haemorrhage, sepsis, heart failure, abdominal compartment syndrome | History of losses, hypotension, concentrated urine; responds to restoring perfusion |
| Intrinsic (renal) | Acute tubular injury from prolonged hypoperfusion or sepsis, nephrotoxins, rhabdomyolysis, contrast | Persistent oliguria despite adequate perfusion, granular casts, high creatine kinase |
| Postrenal (obstruction) | Blocked catheter, ureteric injury at pelvic surgery, prostatic obstruction, bilateral ureteric obstruction by tumour | Sudden anuria, palpable bladder, hydronephrosis on ultrasound |

The bedside assessment of oliguria in a post-operative patient starts with the simplest cause: flush or change the catheter, palpate or scan the bladder. Then assess volume status and perfusion, review the drug chart and stop nephrotoxins, check electrolytes, creatinine and a blood gas, dipstick the urine, and request a renal ultrasound if obstruction is possible. In crush injury, electrical burns and prolonged limb ischaemia, measure creatine kinase and look for dark urine.`
        },
        {
          title: `Management and Indications for Dialysis`,
          content: `Most AKI is treated by correcting the cause: restoring perfusion with fluid and vasopressors as appropriate, controlling sepsis, relieving obstruction, stopping nephrotoxins and adjusting the doses of renally excreted drugs. Diuretics do not treat AKI, but furosemide may be used to manage fluid overload in a patient who is passing some urine. Monitor potassium closely.

Emergency treatment of hyperkalaemia (potassium of 6.5 mmol/L or more, or any level with ECG changes) follows a standard sequence: intravenous 10% calcium gluconate over 5–10 minutes to stabilise the myocardium (the UK Kidney Association 2020 guideline uses 30 mL; many other protocols use 10 mL, repeated if ECG changes persist, so follow your hospital protocol), or 10 mL of 10% calcium chloride through a central line; 10 units of soluble insulin in 25 g of glucose (for example 50 mL of 50% or 250 mL of 10% glucose) IV to shift potassium into cells, with glucose monitoring for several hours afterwards; nebulised salbutamol 10–20 mg as an adjunct; then removal of potassium by treating the cause, potassium binders or dialysis.

Indications for urgent renal replacement therapy are often remembered as AEIOU:

- **Acidosis**: severe metabolic acidosis (for example pH below about 7.15) not responding to treatment
- **Electrolytes**: refractory hyperkalaemia
- **Intoxication**: dialysable toxins such as methanol, ethylene glycol, lithium
- **Overload**: fluid overload with pulmonary oedema not responding to diuretics
- **Uraemia**: complications such as encephalopathy, pericarditis or bleeding

ICUs in high-income settings usually use continuous renal replacement therapy (haemofiltration) for unstable patients. In Nigeria intermittent haemodialysis is the most available modality, often in a separate unit, and its cost is a real barrier to many families. Acute peritoneal dialysis, including with locally adapted catheters and fluids, has been used successfully in resource-limited settings, particularly for children, and is supported by the International Society for Peritoneal Dialysis guidelines for acute kidney injury.`
        }
      ]
    },
    {
      title: `Neurological Care, Sedation, Analgesia and Delirium`,
      content: `The ICU patient's brain needs monitoring and protection like any other organ. The Glasgow Coma Scale (eye opening 1–4, verbal response 1–5, motor response 1–6) remains the standard bedside assessment; report it as its components (for example E2 V2 M5), not only the total. In intubated patients the verbal component is recorded as T. Pupil size and reaction, lateralising signs and seizures must also be recorded.

Pain, agitation and delirium are common, distressing and harmful. Untreated pain causes tachycardia, hypertension, poor ventilation and sleeplessness. Too much sedation prolongs ventilation, increases pneumonia and pressure injury, and is associated with higher mortality. The current approach, reflected in the 2018 Society of Critical Care Medicine PADIS guideline, is analgesia first, then the lightest sedation that keeps the patient safe and comfortable, with regular assessment and daily review.

Typical agents (doses as per unit protocols):

- **Opioids**: fentanyl or morphine infusions for analgesia in ventilated patients; morphine accumulates in renal failure
- **Propofol**: short-acting sedative, usually up to about 4 mg/kg/h; causes hypotension and, at high doses over long periods, propofol infusion syndrome
- **Midazolam**: benzodiazepine, accumulates in renal and hepatic failure, associated with delirium and prolonged ventilation, so generally reserved for specific indications such as seizures or where propofol is unavailable
- **Dexmedetomidine** and **clonidine**: alpha-2 agonists allowing lighter sedation; can cause bradycardia and hypotension
- **Ketamine**: analgesic and sedative that preserves blood pressure and airway reflexes; useful in burns dressings and haemodynamically unstable patients`,
      subsections: [
        {
          title: `The Richmond Agitation–Sedation Scale`,
          content: `| Score | Term | Description |
|---|---|---|
| +4 | Combative | Violent, immediate danger to staff |
| +3 | Very agitated | Pulls or removes tubes or catheters; aggressive |
| +2 | Agitated | Frequent non-purposeful movement, fights the ventilator |
| +1 | Restless | Anxious but movements not aggressive |
| 0 | Alert and calm | |
| −1 | Drowsy | Sustained awakening to voice, eye contact for more than 10 seconds |
| −2 | Light sedation | Briefly awakens to voice, eye contact for less than 10 seconds |
| −3 | Moderate sedation | Movement or eye opening to voice but no eye contact |
| −4 | Deep sedation | No response to voice; movement to physical stimulation |
| −5 | Unrousable | No response to voice or physical stimulation |

Most ventilated patients are targeted at a RASS of 0 to minus 2, unless there is a specific reason for deep sedation such as refractory intracranial hypertension, severe ARDS requiring paralysis or status epilepticus.`
        },
        {
          title: `Delirium`,
          content: `Delirium is an acute, fluctuating disturbance of attention and awareness. In the ICU it affects a large proportion of ventilated patients and is associated with longer stay, higher mortality and long-term cognitive impairment. It may be hyperactive (agitated, pulling at lines), hypoactive (quiet, withdrawn, easily missed) or mixed. Screen with a validated tool such as the Confusion Assessment Method for the ICU (CAM-ICU).

Always look for a cause: hypoxaemia, hypercapnia, hypoglycaemia, sepsis, electrolyte disturbance, urinary retention, constipation, pain, drug and alcohol withdrawal, benzodiazepines and anticholinergic drugs, and, in the surgical patient, an evolving complication such as an anastomotic leak. Non-drug measures (orientation, glasses and hearing aids, family presence, day–night routine, sleep protection, early mobilisation) are the foundation. Antipsychotics such as haloperidol may be used for distressing agitation that threatens safety, but they do not shorten delirium. The ABCDEF bundle (Assess and manage pain, Both spontaneous awakening and breathing trials, Choice of sedation, Delirium monitoring, Early mobility, Family engagement) brings these elements together.`
        },
        {
          title: `Head Injury and Raised Intracranial Pressure`,
          content: `Trauma patients with brain injury need prevention of secondary injury: avoid hypoxaemia (keep SpO2 above about 94%), hypotension (keep systolic pressure at or above 100–110 mmHg depending on age, as per the Brain Trauma Foundation), hypercapnia and hypocapnia (target PaCO2 about 4.5–5.0 kPa), hyperthermia, hypoglycaemia and hyperglycaemia, and hyponatraemia. Nurse the head up at 30 degrees with the neck in neutral and the tube ties not obstructing venous drainage. A falling GCS, a dilating pupil, bradycardia with hypertension or new lateralising signs require immediate senior and neurosurgical referral and urgent CT.`
        }
      ]
    },
    {
      title: `Supportive Care: Nutrition, Glucose, Blood and Prophylaxis`,
      content: `Critical illness affects every organ system, and much of ICU care is the meticulous prevention of complications. The elements below are reviewed every day.`,
      subsections: [
        {
          title: `Nutrition and the Gut`,
          content: `Critical illness causes rapid muscle loss, and surgical patients are often already malnourished on admission. Early enteral nutrition, started within 24–48 hours once the patient is resuscitated, maintains gut integrity and is preferred over parenteral nutrition when the gut can be used. ESPEN guidance suggests a gradual increase of energy delivery over the first few days towards about 20–25 kcal/kg/day, avoiding early overfeeding, with protein progressively increased to around 1.3 g/kg/day. Burns patients have much higher requirements.

Feeding through a nasogastric tube needs confirmation of position, usually by aspirate pH and, if in doubt, a chest radiograph; never feed through a tube whose position is uncertain. In patients with prolonged starvation, alcohol misuse or severe malnutrition, give thiamine before carbohydrate and watch for refeeding syndrome (falling phosphate, potassium and magnesium in the first days of feeding). Parenteral nutrition is considered when enteral feeding is impossible or insufficient for several days, as with high-output fistulae, prolonged ileus or short bowel; it needs a dedicated central line lumen and strict asepsis.

Stress ulcer prophylaxis with a proton pump inhibitor or H2 blocker is indicated in patients at risk of gastrointestinal bleeding, such as those with coagulopathy, shock or prolonged mechanical ventilation, but should not be given to everybody indefinitely because it may increase the risk of pneumonia and Clostridioides difficile infection. Bowel care (laxatives, recording bowel opening) prevents constipation, which worsens feed tolerance and delirium.`
        },
        {
          title: `Glucose Control`,
          content: `Stress hyperglycaemia is common and is associated with infection and poor outcome. Very tight control (4.4–6.1 mmol/L) was abandoned after the NICE-SUGAR trial in 2009 showed higher mortality and more hypoglycaemia with intensive control compared with a target of 10 mmol/L or less. The Surviving Sepsis Campaign recommends starting insulin at a glucose of 10 mmol/L (180 mg/dL) or above, with a typical target range of about 8–10 mmol/L (144–180 mg/dL). Insulin infusions need hourly or two-hourly capillary glucose checks, and a dextrose source should be running when insulin is infused and feeding is interrupted. Capillary samples are unreliable in shocked patients with poor peripheral perfusion; use arterial or venous samples where possible.`
        },
        {
          title: `Blood, Coagulation and Thromboprophylaxis`,
          content: `Critically ill patients are at high risk of venous thromboembolism from immobility, surgery, inflammation and central lines. Pharmacological prophylaxis, typically enoxaparin 40 mg subcutaneously once daily (dose adjusted for renal function and extremes of weight) or unfractionated heparin 5,000 units subcutaneously 8–12 hourly in renal failure, should be started as soon as the bleeding risk allows, after discussion with the operating surgeon. Mechanical prophylaxis with intermittent pneumatic compression is used when anticoagulation is contraindicated. Graduated compression stockings are avoided in patients with peripheral arterial disease and on limbs with wounds, grafts or flaps.

Thrombocytopenia and coagulopathy are common in sepsis and massive transfusion. Disseminated intravascular coagulation, heparin-induced thrombocytopenia and drug causes should be considered. Platelets and plasma are given to treat bleeding or before procedures, not usually to correct numbers alone; thresholds are set by local transfusion guidelines.`
        },
        {
          title: `Skin, Eyes, Mouth and Mobility`,
          content: `Pressure injuries develop quickly in sedated, hypotensive, oedematous patients on vasopressors, and they are a frequent and preventable reason for plastic surgical referral. Two-hourly repositioning where tolerated, pressure-redistributing mattresses, protection of the heels and occiput, checking under devices such as tube ties, oxygen masks, cervical collars and splints, and managing moisture are essential. In sedated patients, lubricate and protect the eyes to prevent exposure keratopathy, and keep the mouth clean. Early mobilisation, starting with sitting and passive limb exercises, reduces ICU-acquired weakness and delirium.`
        }
      ]
    },
    {
      title: `The Daily ICU Review and Ward Round`,
      content: `The ICU ward round is a structured review of every organ system, followed by a clear, written plan. Many units use a systems template or the FAST HUGS BID mnemonic (Feeding, Analgesia, Sedation, Thromboprophylaxis, Head of bed elevation, Ulcer prophylaxis, Glucose control, Spontaneous breathing trial, Bowel care, Indwelling catheter removal, De-escalation of antibiotics). A practical systems-based presentation is shown below.

| System | What to review and present |
|---|---|
| General | Day of ICU stay, day after operation, diagnosis, overnight events, family communication |
| Neurological | GCS or RASS, sedation and analgesia, delirium screen, pupils, seizures |
| Respiratory | Airway (tube size, position, days), mode, FiO2, PEEP, tidal volume, plateau pressure, latest gas and P/F ratio, secretions, chest radiograph, weaning plan |
| Cardiovascular | Rhythm, heart rate, MAP, vasopressors and doses, trend in lactate, fluid balance, echocardiography if done |
| Renal and metabolic | Urine output, cumulative balance, creatinine, potassium, sodium, magnesium, phosphate, acid–base, renal replacement therapy |
| Gastrointestinal | Abdomen, drains, stoma, bowels, feed type and rate, tolerance, liver function |
| Haematology | Haemoglobin, platelets, coagulation, transfusion, VTE prophylaxis |
| Infection | Temperature, white cell count, CRP or procalcitonin, cultures, antibiotics with day of course, source control status |
| Lines and tubes | Each line and tube with date of insertion, site check and continued need |
| Skin and wounds | Pressure areas, surgical wounds, flaps, grafts, burns dressings |
| Plan and goals | Problem list, today's targets (MAP, SpO2, fluid balance, RASS), investigations, referrals, escalation status and ceiling of care |

Present concisely, starting with a one-line summary: who the patient is, why they are in ICU, what day it is and whether they are better, the same or worse. Bring trends, not single numbers. Write the plan in the notes during or immediately after the round, with named people responsible for each task.`,
      subsections: [
        {
          title: `Handover, Communication and Families`,
          content: `Critically ill patients are most at risk at transitions: transfer from theatre, the ward or the emergency department, night handover and discharge from ICU. Use a structured handover (SBAR or the unit's own tool), include pending results and things to check, and make sure the receiving doctor knows the escalation plan.

Families of ICU patients are frightened, often exhausted, and in our setting often carrying a heavy financial burden for drugs, blood and consumables. Give consistent, honest updates in plain language, ideally in a quiet place, with a senior for difficult conversations, and document what was said. Where the illness is not survivable or the burden of treatment is out of proportion to any realistic benefit, discussions about ceilings of treatment, do-not-attempt-resuscitation decisions and palliative care are led by the consultant with the family, respecting the patient's known wishes, culture and faith.`
        },
        {
          title: `Discharge From ICU and Readmission`,
          content: `Patients stepped down from ICU to the ward are vulnerable: they are weak, often still on oxygen, may have lines and drains, and the frequency of monitoring falls sharply. Readmission is common and is associated with high mortality. Before step-down, confirm that the patient is stable off vasopressors and with acceptable oxygen needs, that a ward bed with adequate nursing exists, and that a clear written plan accompanies them. On the ward, review the patient on the day of arrival, ensure observations and an early warning score are recorded at the right frequency, and remove unnecessary central lines and catheters promptly.`
        }
      ]
    },
    {
      title: `Special Groups, Limited Resources and Outcomes`,
      content: `Critical care principles apply to everyone, but some groups behave differently, some settings demand adaptation, and every family eventually asks what the outlook is.`,
      subsections: [
        {
          title: `Children`,
          content: `Children compensate for shock very effectively and then decompensate suddenly; hypotension is a late, pre-arrest sign. Tachycardia, tachypnoea, prolonged capillary refill, cool peripheries, reduced urine output and altered behaviour are the early signs. Vital sign ranges vary with age, and paediatric early warning scores should be used. Fluid boluses are typically 10–20 mL/kg of balanced crystalloid with reassessment after each. The FEAST trial (2011), conducted in African children with severe febrile illness and impaired perfusion but without hypotension, found higher mortality with fluid boluses than without, which is a crucial lesson for our setting: in children without hypotension, especially where ventilation and intensive care are unavailable, rapid large boluses can be harmful. Children with hypotensive shock still need fluid, given carefully with frequent reassessment. Hypoglycaemia is common and should be checked and corrected; doses of all drugs are weight based.`
        },
        {
          title: `Older Adults`,
          content: `Older surgical patients have less physiological reserve, often take drugs that blunt the response to stress (beta-blockers, antihypertensives, diuretics) and may present atypically: delirium, falls or reduced mobility may be the only signs of sepsis or an anastomotic leak. Frailty, rather than age itself, predicts outcome and should inform decisions about the intensity of treatment, in discussion with the patient and family. Creatinine overestimates renal function because of low muscle mass, so drug doses need care, and delirium prevention is particularly important.`
        },
        {
          title: `Pregnancy`,
          content: `Pregnancy changes normal values: heart rate and cardiac output rise, blood pressure falls in the second trimester, PaCO2 is normally lower (about 4.0 kPa), with a compensatory fall in bicarbonate, and haemoglobin falls dilutionally. A PaCO2 that would be normal in a non-pregnant woman may indicate respiratory failure in pregnancy. After about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, so she should be positioned with left lateral tilt or manual displacement of the uterus. Obstetric causes of critical illness include haemorrhage, pre-eclampsia and eclampsia, sepsis and amniotic fluid embolism. Involve the obstetric and anaesthetic teams early, and remember that resuscitating the mother is the best treatment for the fetus.`
        },
        {
          title: `Major Burns`,
          content: `Burns patients combine many of the problems in this lecture: airway threat from inhalation injury, carbon monoxide and cyanide poisoning, massive fluid shifts, hypothermia, hypermetabolism, sepsis from wounds, lines and lungs, acute kidney injury and pressure injury. Early priorities are airway assessment with a low threshold for early intubation by an experienced operator when inhalation injury is suspected, high-flow oxygen, fluid resuscitation titrated to urine output, escharotomy for circumferential full-thickness burns of the chest or limbs, analgesia, temperature control, early enteral feeding and early excision and grafting. Carbon monoxide poisoning makes the pulse oximeter read falsely normal; a co-oximetry blood gas measures carboxyhaemoglobin directly.`
        },
        {
          title: `Working With Limited Resources`,
          content: `Much of the evidence base in critical care comes from well resourced units, and applying it uncritically can harm patients where ventilators, monitors, staff and drugs are scarce. The Zambian trial of an early resuscitation protocol in adults with sepsis and hypotension, published in 2017, found that large-volume fluid with early vasopressors increased mortality in a setting without ICU support, echoing the lesson of FEAST in children. Practical principles for our hospitals include:

- Make the most of clinical monitoring: respiratory rate, capillary refill, mental state, urine output and an early warning chart cost almost nothing.
- Concentrate scarce equipment and skilled nurses in a designated high dependency area on the surgical wards.
- Use protocols for sepsis, oxygen therapy, vasopressor preparation and burns resuscitation so that care does not depend on who is on call.
- Check oxygen supply, suction and the resuscitation trolley at the start of every shift.
- Start antibiotics and source control early, because these are effective and comparatively cheap.
- Be cautious with large fluid volumes where ventilation is unavailable; reassess after every bolus and look for crepitations, rising respiratory rate and falling saturation.
- Recognise and discuss with families the cost of each investigation and treatment, so that the most important are prioritised.
- Make realistic, compassionate decisions about ceilings of care early, led by the consultant, rather than in the middle of a crisis.

Pulse oximeters may overestimate saturation in patients with dark skin, and blood gas analysis, where available, should be used to confirm oxygenation in the sickest patients.`
        },
        {
          title: `Prognosis, ICU Complications and Recovery`,
          content: `Outcome from critical illness depends on the underlying diagnosis, the number and severity of failing organs, the speed of source control, age, frailty and comorbidity. Scores such as SOFA (organ failure), APACHE II (acute physiology and chronic health) and the qSOFA are used to describe groups of patients and predict population mortality; they should not be used alone to make decisions for an individual patient. A falling SOFA score over the first days is a good sign; a rising score despite full treatment carries a poor prognosis.

ICU care itself causes complications, many of them preventable:

| Complication | Prevention or early recognition |
|---|---|
| Ventilator-associated pneumonia | Head up, sedation holds, daily weaning assessment, oral care |
| Central line bloodstream infection | Insertion and maintenance bundles, daily review, early removal |
| Catheter-associated urinary infection | Remove catheters when hourly output is no longer needed |
| Pressure injury | Repositioning, mattresses, device checks, nutrition |
| Venous thromboembolism | Pharmacological and mechanical prophylaxis |
| ICU-acquired weakness | Avoid deep sedation and prolonged paralysis, early mobilisation, glucose control |
| Delirium | ABCDEF bundle, avoid benzodiazepines, sleep and orientation |
| Drug errors | Standard concentrations, clear prescribing in micrograms/kg/min, double checking infusions |

Survivors frequently suffer post-intensive care syndrome: muscle weakness, fatigue, cognitive impairment, anxiety, depression and post-traumatic stress, often lasting months, with similar distress in family members. Follow-up, rehabilitation, physiotherapy, nutrition and psychological support help recovery. For surgical patients, delayed reconstruction, wound care and rehabilitation must be planned as part of recovery from the critical illness.`
        }
      ]
    }
  ],

  keyPoints: [
    `Critical illness usually announces itself hours in advance through abnormal, recorded physiology; the respiratory rate is the most predictive and most neglected sign`,
    `Oxygen delivery depends on cardiac output, haemoglobin and saturation; a normal SpO2 does not guarantee tissue oxygenation`,
    `NEWS2 of 5–6 needs urgent review and 7 or more needs emergency assessment by a team with critical care skills; a worried nurse is also a trigger`,
    `A MAP of 65 mmHg is the usual initial target in shock, judged alongside capillary refill, mental state, urine output and lactate`,
    `Single CVP values poorly predict fluid responsiveness; use a fluid challenge or passive leg raise and reassess after every bolus`,
    `Interpret blood gases in order: oxygenation (P/F ratio), pH, primary process, compensation, anion gap`,
    `Lung-protective ventilation uses tidal volumes of 6 mL/kg predicted body weight in ARDS, plateau pressure of 30 cmH2O or less and adequate PEEP`,
    `For sudden deterioration on a ventilator, hand-ventilate with 100% oxygen and work through DOPE: displacement, obstruction, pneumothorax, equipment`,
    `Sepsis-3: infection with an acute rise in SOFA of 2 or more; septic shock needs vasopressors for MAP 65 mmHg and lactate above 2 mmol/L despite fluids`,
    `In suspected septic shock, give antibiotics within one hour, take cultures first if this causes no delay, and pursue source control urgently`,
    `Noradrenaline is the first-line vasopressor; vasopressin is the usual second agent and dobutamine is added for cardiac dysfunction`,
    `KDIGO stages AKI by creatinine and urine output; in oliguria check the catheter first, then perfusion, drugs and obstruction`,
    `Use the lightest sedation compatible with safety, treat pain first, screen for delirium and look for its cause`,
    `Large fluid boluses without ICU support can increase mortality, as shown in FEAST in African children and in a Zambian adult sepsis trial`
  ],

  examTips: [
    `Know the Sepsis-3 definitions word for word, including the SOFA increase of 2 points and both criteria for septic shock (vasopressor requirement and lactate above 2 mmol/L after adequate fluid)`,
    `Be able to calculate a PaO2/FiO2 ratio and grade ARDS by the Berlin definition; remember that PaO2 must be in mmHg and FiO2 as a fraction`,
    `Expect a blood gas question: identify the primary disorder, check compensation with Winter's formula and calculate the anion gap`,
    `Learn the DOPE mnemonic and the difference between high pressure and low pressure ventilator alarms`,
    `Memorise the KDIGO staging and the AEIOU indications for emergency dialysis, and the emergency treatment of hyperkalaemia with doses`,
    `Be able to compare vasopressors and inotropes by receptor action and main indication; dopamine is no longer recommended in sepsis`,
    `Know the predicted body weight formula and why actual body weight must not be used to set tidal volume`,
    `Examiners like the limitations of monitoring: pulse oximetry in carbon monoxide poisoning and poor perfusion, and why CVP poorly predicts fluid responsiveness`
  ],

  clinicalPearls: [
    `A quiet, drowsy patient who was breathless an hour ago may be tiring and retaining carbon dioxide, not improving; take a blood gas`,
    `When a ventilated patient deteriorates suddenly, take them off the ventilator and bag them with 100% oxygen: if they improve, the problem is the machine or the circuit`,
    `Oliguria after surgery is a blocked catheter until you have flushed it; then think perfusion, then drugs, then obstruction`,
    `A normal blood pressure does not exclude shock in a young patient; look at the capillary refill, the lactate and the urine output`,
    `The commonest reason a surgical patient's sepsis does not resolve is an uncontrolled source; antibiotics cannot drain pus`,
    `In a burns patient from a closed room, a normal pulse oximeter reading means nothing until carboxyhaemoglobin has been measured`,
    `Pain out of proportion to the visible skin changes is necrotising fasciitis until a surgeon has seen it`,
    `Never flush a line carrying noradrenaline, and never inject anything into the arterial line`,
    `Ask of every line, tube and catheter every day: is it still needed today?`
  ],

  commonMistakes: [
    `Failing to count the respiratory rate, or writing a default value such as 18 per minute without counting`,
    `Treating the SpO2 number rather than the patient: giving high-flow oxygen to a hypercapnic patient without a target, or being reassured by a normal reading in a shocked or anaemic patient`,
    `Giving repeated litres of fluid without reassessing, causing pulmonary oedema and tissue swelling, or conversely withholding fluid from a clearly hypovolaemic patient because of a single high CVP reading`,
    `Delaying antibiotics in suspected septic shock while waiting for cultures, results or a senior review`,
    `Focusing on ICU support while the surgical source of sepsis (leak, abscess, necrotic tissue) remains uncontrolled`,
    `Setting tidal volume from actual body weight in an obese or tall patient, producing injurious volumes`,
    `Prescribing vasoactive infusions in millilitres per hour without the drug concentration and dose in micrograms/kg/min`,
    `Accepting a normal creatinine as normal renal function in an elderly or wasted patient, and failing to stop nephrotoxic drugs in AKI`,
    `Over-sedating ventilated patients and not performing daily sedation holds and spontaneous breathing trials`,
    `Calling for help late, without a clear SBAR message or a clear question`
  ],

  references: [
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Critical Care Medicine. 2021;49(11):e1063–e1143.`,
    `Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990–2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200–211.`,
    `The Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. New England Journal of Medicine. 2000;342(18):1301–1308.`,
    `ARDS Definition Task Force. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526–2533.`,
    `Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. New England Journal of Medicine. 2013;368(23):2159–2168.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney International Supplements. 2012;2(1):1–138.`,
    `Vincent JL, Moreno R, Takala J, et al. The SOFA (Sepsis-related Organ Failure Assessment) score to describe organ dysfunction/failure. Intensive Care Medicine. 1996;22(7):707–710.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `NICE-SUGAR Study Investigators. Intensive versus conventional glucose control in critically ill patients. New England Journal of Medicine. 2009;360(13):1283–1297.`,
    `Devlin JW, Skrobik Y, Gélinas C, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU. Critical Care Medicine. 2018;46(9):e825–e873.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST trial). New England Journal of Medicine. 2011;364(26):2483–2495.`,
    `Andrews B, Semler MW, Muchemwa L, et al. Effect of an early resuscitation protocol on in-hospital mortality among adults with sepsis and hypotension: a randomized clinical trial. JAMA. 2017;318(13):1233–1240.`,
    `O'Driscoll BR, Howard LS, Earis J, Mak V. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1–ii90.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376(9734):23–32.`,
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Medicine. 2013;39(7):1190–1206.`,
    `UK Kidney Association. Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults. 2020.`,
    `Bersten AD, Handy JM, editors. Oh's Intensive Care Manual. 8th ed. Elsevier; 2019.`,
    `Marino PL. Marino's The ICU Book. 4th ed. Philadelphia: Wolters Kluwer Health/Lippincott Williams & Wilkins; 2014.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man is on the ward on the second day after an anterior resection. His nurse is worried. Respiratory rate 26 per minute, SpO2 95% on 2 L/min nasal oxygen, pulse 112 per minute, blood pressure 104/66 mmHg, temperature 38.4 °C, and he is newly confused. What is the most appropriate interpretation and response?`,
      options: [
        `NEWS2 is low risk; repeat observations in four hours`,
        `NEWS2 is medium risk; ask the nurse to recheck the observations in one hour`,
        `NEWS2 is high risk; perform an immediate assessment, start sepsis management and escalate to the senior and critical care team`,
        `The confusion is likely post-operative delirium; prescribe haloperidol and review in the morning`,
        `The findings are expected after major bowel surgery; increase the maintenance fluids`
      ],
      correctAnswer: 2,
      explanation: `His NEWS2 is 13, well above 7: respiratory rate 26 scores 3, SpO2 95% scores 1, supplemental oxygen 2, pulse 112 scores 2, systolic 104 scores 1, temperature 38.4 °C scores 1 and new confusion 3. This is high risk and, after anterior resection, suggests sepsis from an anastomotic leak. He needs immediate assessment, cultures, lactate, antibiotics, fluid and urgent senior and critical care review. Treating the confusion as simple delirium misses the cause, and a routine recheck delays treatment.`
    },
    {
      id: 'q2',
      question: `A 34-year-old woman with 20% TBSA burns from a kitchen gas explosion in a closed room is drowsy. Her SpO2 is 99% on a non-rebreathe mask. Which investigation most directly assesses the adequacy of her oxygen-carrying capacity?`,
      options: [
        `Arterial blood gas with co-oximetry for carboxyhaemoglobin`,
        `Repeat pulse oximetry on a different finger`,
        `Chest radiograph`,
        `Serum lactate on a venous sample alone`,
        `End-tidal carbon dioxide measurement`
      ],
      correctAnswer: 0,
      explanation: `Carbon monoxide binds haemoglobin and standard pulse oximeters read carboxyhaemoglobin as oxyhaemoglobin, so the SpO2 is falsely reassuring. Co-oximetry on a blood gas measures carboxyhaemoglobin directly and guides high-flow oxygen therapy. Re-siting the probe gives the same false reading. A chest radiograph is often normal early after inhalation injury. Lactate is useful but non-specific, and end-tidal CO2 measures ventilation, not oxygen content.`
    },
    {
      id: 'q3',
      question: `A ventilated patient with abdominal sepsis has the following arterial blood gas on FiO2 0.6: pH 7.28, PaCO2 3.5 kPa (26 mmHg), PaO2 9.0 kPa (68 mmHg), bicarbonate 12 mmol/L, sodium 138 mmol/L, chloride 100 mmol/L. Which statement is correct?`,
      options: [
        `This is a primary respiratory acidosis with renal compensation`,
        `This is a normal anion gap metabolic acidosis from saline`,
        `The P/F ratio is about 300 mmHg, indicating normal oxygenation`,
        `This is a raised anion gap metabolic acidosis with appropriate respiratory compensation and a P/F ratio of about 113 mmHg`,
        `The PaCO2 is higher than expected, indicating a coexisting respiratory acidosis`
      ],
      correctAnswer: 3,
      explanation: `Low pH with low bicarbonate is metabolic acidosis. The anion gap is 138 minus 112, which is 26, so it is raised, consistent with lactic acidosis in sepsis. Winter's formula predicts a PaCO2 of 1.5 × 12 plus 8, 26 plus or minus 2 mmHg, so the measured 26 mmHg is appropriate and there is no second respiratory disorder. The P/F ratio is 68 divided by 0.6, about 113, moderate impairment. A primary respiratory acidosis would need a high PaCO2.`
    },
    {
      id: 'q4',
      question: `A 70 kg, 1.60 m tall woman (predicted body weight about 52 kg) with severe pneumonia is intubated and has bilateral infiltrates. Her P/F ratio is 140 mmHg on PEEP 10 cmH2O. Which initial ventilator tidal volume is most appropriate?`,
      options: [
        `About 560 mL, based on 8 mL/kg actual body weight`,
        `About 310 mL, based on 6 mL/kg predicted body weight`,
        `About 700 mL, based on 10 mL/kg actual body weight`,
        `About 210 mL, based on 3 mL/kg predicted body weight`,
        `The volume needed to normalise the PaCO2 regardless of plateau pressure`
      ],
      correctAnswer: 1,
      explanation: `She has moderate ARDS by the Berlin definition. Lung-protective ventilation sets tidal volume at 6 mL/kg predicted body weight, about 310 mL, keeping plateau pressure at 30 cmH2O or less. Using actual body weight gives excessive volumes and volutrauma. Ten millilitres per kilogram was the harmful arm of the ARDS Network trial. Three millilitres per kilogram is below the accepted range, and normalising PaCO2 at the expense of high pressures defeats lung protection, since permissive hypercapnia is accepted.`
    },
    {
      id: 'q5',
      question: `You are called to a ventilated patient whose SpO2 has suddenly fallen to 78%. The high airway pressure alarm is sounding and the capnography trace is present. What is the most appropriate first action?`,
      options: [
        `Increase the PEEP to 15 cmH2O and observe`,
        `Request a chest radiograph and wait for the result`,
        `Give a bolus of midazolam to settle the patient`,
        `Increase the set tidal volume to overcome the obstruction`,
        `Disconnect from the ventilator and hand-ventilate with 100% oxygen while assessing for displacement, obstruction and pneumothorax`
      ],
      correctAnswer: 4,
      explanation: `Sudden desaturation in a ventilated patient is handled by hand-ventilating with 100% oxygen and working through DOPE. Bagging separates patient problems from ventilator problems and lets you feel the compliance. High pressures suggest tube obstruction, biting, bronchospasm or pneumothorax. Raising PEEP or tidal volume worsens a pneumothorax and barotrauma. Waiting for a radiograph delays treatment of a tension pneumothorax, and sedation without a diagnosis may mask a blocked tube.`
    },
    {
      id: 'q6',
      question: `A 45-year-old man with faecal peritonitis has a blood pressure of 78/40 mmHg (MAP 53 mmHg) after 30 mL/kg of Hartmann's solution, with a lactate of 5.2 mmol/L. Central access is being arranged. Which is the most appropriate vasoactive management?`,
      options: [
        `Dopamine at 3 micrograms/kg/min for renal protection`,
        `Start noradrenaline, through a large proximal peripheral cannula if necessary, titrated to a MAP of 65 mmHg`,
        `Dobutamine alone at 10 micrograms/kg/min`,
        `Withhold all vasoactive drugs until the central line is inserted`,
        `Give a further 4 litres of crystalloid before considering any vasopressor`
      ],
      correctAnswer: 1,
      explanation: `He has septic shock with persistent hypotension after adequate fluid. Noradrenaline is the first-line vasopressor, and the Surviving Sepsis Campaign supports starting it peripherally rather than delaying while central access is obtained, with close site monitoring. Low-dose dopamine does not protect the kidneys. Dobutamine alone may worsen vasodilatation. Large further fluid volumes risk pulmonary and gut oedema without addressing vasoplegia, and he still needs urgent source control.`
    },
    {
      id: 'q7',
      question: `On the second post-operative day after a Whipple procedure, a patient's urine output has been 10 mL/h for three hours. Pulse 96 per minute, blood pressure 128/74 mmHg, capillary refill 2 seconds. What is the most appropriate first step?`,
      options: [
        `Give furosemide 40 mg IV`,
        `Give a 2 litre fluid bolus`,
        `Request urgent haemodialysis`,
        `Flush the urinary catheter or check it for blockage and palpate or scan the bladder`,
        `Stop all fluids to avoid overload`
      ],
      correctAnswer: 3,
      explanation: `Sudden oliguria in a catheterised, apparently well-perfused patient is a blocked or kinked catheter until proven otherwise, and this is checked first because it is quick and common. Only then should volume status, drugs and renal causes be reassessed. Furosemide does not treat AKI and can mask hypovolaemia. A large bolus without assessment risks overload. Dialysis has no indication here, and stopping fluids could worsen prerenal injury.`
    },
    {
      id: 'q8',
      question: `A patient's creatinine has risen from a baseline of 80 µmol/L to 250 µmol/L over 48 hours after emergency laparotomy, and urine output has been 0.4 mL/kg/h for 14 hours. What is the KDIGO stage?`,
      options: [
        `Stage 3`,
        `Stage 1`,
        `Stage 2`,
        `Not AKI, because creatinine is below 353.6 µmol/L`,
        `Stage 2 by creatinine, but stage 1 by urine output`
      ],
      correctAnswer: 0,
      explanation: `Creatinine of 250 µmol/L is about 3.1 times the baseline of 80, which meets stage 3 by the creatinine criterion. Urine output below 0.5 mL/kg/h for more than 12 hours meets stage 2, and the highest stage reached by either criterion determines staging. A creatinine of at least 353.6 µmol/L is one route to stage 3 but not the only one; tripling the baseline is enough. Calling this stage 1 or 2 underestimates severity.`
    },
    {
      id: 'q9',
      question: `A 62-year-old with AKI after bowel surgery has a potassium of 7.1 mmol/L and the ECG shows peaked T waves and widened QRS complexes. Which is the most appropriate immediate drug?`,
      options: [
        `Calcium resonium orally`,
        `Furosemide 80 mg IV`,
        `Sodium bicarbonate 8.4% 100 mL IV as the first treatment`,
        `Insulin and glucose only, without other measures`,
        `IV 10% calcium gluconate over 5–10 minutes, followed by insulin and glucose`
      ],
      correctAnswer: 4,
      explanation: `Severe hyperkalaemia with ECG changes threatens cardiac arrest. Intravenous calcium (10–30 mL of 10% gluconate, depending on the local protocol) stabilises the myocardial membrane within minutes, without lowering potassium, and is given first. Insulin with glucose then shifts potassium into cells, with glucose monitoring. Binders such as calcium resonium act over hours. Furosemide depends on renal function, which is impaired. Bicarbonate is not first line and is mainly considered in significant acidosis. Insulin alone leaves the myocardium unprotected during the delay.`
    },
    {
      id: 'q10',
      question: `A 40-year-old woman has septic shock from an infected breast implant. Her MAP is 70 mmHg on noradrenaline, but her capillary refill is 5 seconds and lactate is rising. Echocardiography shows poor left ventricular function with an adequately filled ventricle. What is the most appropriate addition?`,
      options: [
        `Further fluid boluses until the CVP reaches 12 mmHg`,
        `Low-dose dopamine`,
        `Dobutamine infusion, plus urgent source control by removing the implant`,
        `Phenylephrine infusion to raise the MAP to 85 mmHg`,
        `Stop the noradrenaline because the MAP is above target`
      ],
      correctAnswer: 2,
      explanation: `Persistent hypoperfusion with an adequate MAP, adequate filling and poor cardiac function suggests septic myocardial depression. The Surviving Sepsis Campaign suggests adding dobutamine, or switching to adrenaline, in this situation, and the infected implant must be removed for source control. Targeting a CVP number is no longer recommended and further fluid risks overload. Phenylephrine increases afterload on a failing heart. Stopping noradrenaline would cause hypotension, and dopamine is no longer recommended.`
    },
    {
      id: 'q11',
      question: `A 26-year-old man has suspected septic shock from necrotising fasciitis of the thigh. Blood cultures cannot be taken immediately because the phlebotomist is unavailable, and theatre is being arranged. What should happen next?`,
      options: [
        `Give broad-spectrum IV antibiotics now, take cultures as soon as possible, resuscitate and proceed to urgent surgical debridement`,
        `Withhold antibiotics until blood cultures are drawn, to avoid sterilising the cultures`,
        `Request an MRI of the thigh to confirm the diagnosis before surgery`,
        `Give oral antibiotics and reassess in 12 hours`,
        `Delay surgery until the lactate has normalised with fluids`
      ],
      correctAnswer: 0,
      explanation: `In suspected septic shock antibiotics should be given within one hour. Cultures should precede antibiotics only if this does not cause significant delay, and the house officer can usually take them. Necrotising fasciitis needs urgent debridement because source control is life saving. MRI should not delay surgery when clinical suspicion is high. Oral antibiotics are inadequate in shock, and waiting for lactate to normalise before surgery leaves the source driving the shock.`
    },
    {
      id: 'q12',
      question: `Which patient meets the Sepsis-3 criteria for septic shock?`,
      options: [
        `A patient with pneumonia, temperature 39 °C, pulse 120 per minute and white cell count 18 × 10⁹/L`,
        `A patient with cholangitis, blood pressure 88/50 mmHg that rises to 115/70 mmHg after a fluid bolus, lactate 1.6 mmol/L`,
        `A patient with peritonitis on noradrenaline to keep MAP at 65 mmHg after adequate fluids, with lactate 3.4 mmol/L`,
        `A patient with an infected burn, respiratory rate 24 per minute and confusion, with normal blood pressure`,
        `A patient with a high lactate of 4.5 mmol/L after a generalised seizure, no infection`
      ],
      correctAnswer: 2,
      explanation: `Sepsis-3 defines septic shock as sepsis requiring vasopressors to maintain a MAP of 65 mmHg or more with lactate above 2 mmol/L despite adequate fluid. Only the peritonitis patient meets both. SIRS features alone do not define sepsis. Fluid-responsive hypotension with normal lactate is sepsis but not septic shock. The burns patient has a positive qSOFA, suggesting risk, but not shock. A post-seizure lactate rise without infection is not sepsis.`
    },
    {
      id: 'q13',
      question: `A 19-year-old man with a GCS of 14 after a motorcycle crash has a CVP line placed. The CVP is 14 mmHg, he is hypotensive with distended neck veins, his trachea is deviated to the left, and air entry is absent on the right. What is the most likely cause of shock and the immediate treatment?`,
      options: [
        `Hypovolaemic shock; give blood`,
        `Cardiogenic shock; start dobutamine`,
        `Fluid overload; give furosemide`,
        `Neurogenic shock; start noradrenaline`,
        `Tension pneumothorax; immediate decompression followed by a chest drain`
      ],
      correctAnswer: 4,
      explanation: `Hypotension with distended neck veins, a raised CVP, tracheal deviation away from the affected side and absent air entry is tension pneumothorax, a form of obstructive shock. It needs immediate decompression by needle or finger thoracostomy followed by a chest drain, without waiting for imaging. Hypovolaemia would give flat neck veins. Cardiogenic shock and fluid overload do not explain unilateral signs. Neurogenic shock gives bradycardia, warm peripheries and a low CVP.`
    },
    {
      id: 'q14',
      question: `A post-operative patient with sepsis is hypotensive. You want to know whether a further fluid bolus will increase her cardiac output. She is breathing spontaneously with an irregular rhythm from atrial fibrillation. Which test is most appropriate?`,
      options: [
        `A single CVP measurement`,
        `A passive leg raise with assessment of the response in cardiac output, or a small fluid challenge with reassessment`,
        `Pulse pressure variation on the arterial line`,
        `The daily chest radiograph`,
        `The serum albumin level`
      ],
      correctAnswer: 1,
      explanation: `Passive leg raising produces a reversible autotransfusion of about 300 mL and, with a measure of cardiac output, predicts fluid responsiveness even in spontaneous breathing and arrhythmia. A small fluid challenge with reassessment is the practical alternative. Pulse pressure variation is invalid in spontaneous breathing and atrial fibrillation. A single CVP poorly predicts response. The chest radiograph and albumin do not assess preload responsiveness.`
    },
    {
      id: 'q15',
      question: `A 66-year-old man with severe COPD has been given 15 L/min oxygen through a non-rebreathe mask after hip surgery. He is now drowsy. Gas: pH 7.26, PaCO2 9.2 kPa, PaO2 18 kPa. What is the most appropriate management?`,
      options: [
        `Remove all oxygen immediately`,
        `Continue the non-rebreathe mask and give naloxone`,
        `Give IV sodium bicarbonate`,
        `Titrate oxygen through a Venturi mask to a target SpO2 of 88–92%, and start non-invasive ventilation if the acidosis persists`,
        `Increase the oxygen to high-flow nasal oxygen at 60 L/min and FiO2 1.0`
      ],
      correctAnswer: 3,
      explanation: `He has acute hypercapnic respiratory failure worsened by uncontrolled high-concentration oxygen. Oxygen should be titrated to 88–92% using a Venturi mask, and NIV is indicated for a persisting respiratory acidosis in COPD. Stopping oxygen abruptly causes dangerous rebound hypoxaemia. Naloxone is appropriate only if opioid toxicity is suspected and does not correct the oxygen problem. Bicarbonate does not treat respiratory acidosis, and higher FiO2 worsens hypercapnia.`
    },
    {
      id: 'q16',
      question: `A 50-year-old woman on noradrenaline 0.4 micrograms/kg/min for septic shock remains hypotensive with a MAP of 60 mmHg after adequate fluids and source control. Which is the most appropriate next step recommended by the Surviving Sepsis Campaign 2021?`,
      options: [
        `Switch to dopamine`,
        `Add low-dose dopamine for renal protection`,
        `Stop noradrenaline and start phenylephrine`,
        `Add vasopressin 0.03 units/min and consider IV hydrocortisone 200 mg/day`,
        `Give a further 30 mL/kg of crystalloid`
      ],
      correctAnswer: 3,
      explanation: `When noradrenaline reaches about 0.25–0.5 micrograms/kg/min, the guideline suggests adding vasopressin rather than escalating noradrenaline further, and suggests IV hydrocortisone for patients on ongoing vasopressor therapy. Dopamine causes more arrhythmias and is not recommended, and low-dose dopamine does not protect the kidney. Replacing noradrenaline with phenylephrine is not supported. Repeating a full fluid load after adequate resuscitation risks overload without treating vasoplegia.`
    },
    {
      id: 'q17',
      question: `An intubated patient on the ICU is restless, making non-purposeful movements and fighting the ventilator but not pulling at tubes. A CAM-ICU assessment is positive. Which statement best describes the appropriate approach?`,
      options: [
        `RASS is plus 2; look for causes such as pain, hypoxaemia, sepsis and urinary retention, treat pain first, and use non-drug measures`,
        `RASS is minus 2; increase the midazolam infusion to achieve deep sedation`,
        `RASS is plus 4; start a neuromuscular blocking drug`,
        `RASS is 0; no action is needed`,
        `RASS is plus 2; give haloperidol, which shortens the duration of delirium`
      ],
      correctAnswer: 0,
      explanation: `Frequent non-purposeful movement and fighting the ventilator correspond to RASS plus 2. With a positive CAM-ICU, he has delirium. The approach is to find and correct causes, treat pain first and use non-drug measures, aiming for light sedation. Benzodiazepine infusions worsen delirium and prolong ventilation. Paralysis without sedation is dangerous and not indicated. Haloperidol may be used for dangerous agitation but has not been shown to shorten delirium.`
    },
    {
      id: 'q18',
      question: `Six hours after a free fibula flap for mandibular reconstruction, a patient on HDU has a MAP of 58 mmHg, pulse 118 per minute and urine output of 15 mL/h. The haemoglobin is 10.5 g/dL, the flap is pale with slow refill and there is no neck swelling. The registrar suggests starting noradrenaline. What is the most appropriate first step?`,
      options: [
        `Start noradrenaline at a high dose to restore MAP quickly`,
        `Give furosemide to improve urine output`,
        `Assess volume status and give a fluid challenge with reassessment, while asking the senior surgeon to review the flap urgently`,
        `Apply a warm, tight bandage over the flap to improve circulation`,
        `Observe hourly; these values are expected after long surgery`
      ],
      correctAnswer: 2,
      explanation: `Tachycardia, hypotension and oliguria after long surgery most often reflect hypovolaemia, and the flap depends on adequate perfusion. A fluid challenge with reassessment, and urgent senior review of the flap, is the correct first step. Vasopressors in an empty circulation cause vasoconstriction that threatens the flap, gut and kidneys. Furosemide worsens hypovolaemia. Tight dressings compress the pedicle, and passive observation risks flap loss and organ injury.`
    },
    {
      id: 'q19',
      question: `A 4-year-old child at a district hospital has severe febrile illness with cold peripheries, capillary refill of 4 seconds and a normal blood pressure. There is no ICU or ventilator. Which fluid strategy is most consistent with the evidence from African children?`,
      options: [
        `Give 60 mL/kg as rapid boluses in the first hour`,
        `Avoid rapid large boluses; give maintenance fluid, treat the infection and hypoglycaemia, and reassess frequently, reserving boluses for hypotensive shock`,
        `Withhold all fluids including maintenance`,
        `Give 20 mL/kg of 5% dextrose as a bolus`,
        `Give albumin 5% at 40 mL/kg as rapid boluses`
      ],
      correctAnswer: 1,
      explanation: `The FEAST trial in African children with severe febrile illness and impaired perfusion without hypotension found higher mortality with fluid boluses, including albumin, than with maintenance fluid only. In settings without intensive care, careful fluid with treatment of infection, malaria and hypoglycaemia and close reassessment is appropriate. Children with hypotensive shock still need boluses. Withholding all fluid is unsafe. Dextrose 5% is not a resuscitation fluid and causes hyponatraemia.`
    },
    {
      id: 'q20',
      question: `A ventilated patient is on FiO2 0.35, PEEP 5 cmH2O, pressure support 10 cmH2O. He is awake, obeys commands, coughs well and is on no vasopressors. His sepsis has resolved. What is the most appropriate next step?`,
      options: [
        `Increase sedation to rest the respiratory muscles for another 48 hours`,
        `Perform a tracheostomy before attempting extubation`,
        `Switch to volume control ventilation with a higher rate`,
        `Wait until he has been ventilated for at least 14 days`,
        `Perform a spontaneous breathing trial and, if it succeeds, consider extubation`
      ],
      correctAnswer: 4,
      explanation: `He meets the usual readiness criteria: the cause has resolved, oxygen and PEEP needs are low, he is haemodynamically stable and can protect his airway. A spontaneous breathing trial, followed by extubation if successful, shortens ventilation. Further sedation and controlled ventilation cause muscle weakness and prolong ventilation. Tracheostomy is considered for difficult or prolonged weaning, not before a first trial, and there is no minimum duration of ventilation.`
    },
    {
      id: 'q21',
      question: `A patient's arterial line trace becomes flattened with a slurred upstroke and no dicrotic notch. The displayed systolic pressure has fallen from 120 to 95 mmHg while the MAP has barely changed and the patient looks well. What is the most likely explanation?`,
      options: [
        `Sudden hypovolaemia needing a fluid bolus`,
        `An underdamped system causing overestimation of systolic pressure`,
        `The transducer has been raised above the phlebostatic axis by 30 cm`,
        `Cardiac tamponade`,
        `An overdamped system from an air bubble, clot or kinked tubing`
      ],
      correctAnswer: 4,
      explanation: `A flattened trace with a slurred upstroke and loss of the dicrotic notch is overdamping, typically from air bubbles, clot, kinks or compliant tubing. It under-reads systolic pressure while the MAP stays relatively accurate, which matches this picture in a well patient. Underdamping produces a spiky overshoot. A high transducer lowers all pressures including the MAP. True hypovolaemia or tamponade would cause clinical deterioration and a fall in MAP.`
    },
    {
      id: 'q22',
      question: `On the ICU round, a patient on day 6 of ventilation has a femoral central line inserted in the emergency department, a urinary catheter, and is on meropenem started empirically. Blood cultures from admission grew a pan-sensitive E. coli and the source has been drained. Which plan best reflects good ICU practice?`,
      options: [
        `Continue meropenem for 21 days and keep all lines until discharge`,
        `De-escalate to a narrower antibiotic guided by sensitivities, plan a short course, and review the need for the femoral line and catheter, replacing or removing them`,
        `Add vancomycin to broaden cover`,
        `Stop all antibiotics today regardless of clinical state`,
        `Change the femoral line over a guidewire every 72 hours`
      ],
      correctAnswer: 1,
      explanation: `Daily review should narrow antibiotics once sensitivities are known and the source is controlled, using the shortest effective course, to reduce resistance and toxicity. Each line and catheter should be reviewed daily; a femoral line placed in an emergency carries a higher infection risk and should be removed or replaced when no longer justified. Prolonged meropenem and adding vancomycin without indication promote resistance. Abrupt cessation ignores the clinical state, and routine guidewire changes are not recommended.`
    },
    {
      id: 'q23',
      question: `A ventilated ICU patient's capillary blood glucose is 13.5 mmol/L on two readings while on enteral feeding. He has no history of diabetes. What is the most appropriate glucose management?`,
      options: [
        `Start an insulin infusion targeting about 8–10 mmol/L, with regular glucose monitoring and a plan if feeding stops`,
        `No treatment unless glucose exceeds 20 mmol/L`,
        `Start an insulin infusion targeting 4.4–6.1 mmol/L`,
        `Stop the enteral feed until the glucose is normal`,
        `Give oral metformin through the nasogastric tube`
      ],
      correctAnswer: 0,
      explanation: `Insulin is started when glucose is 10 mmol/L or more, targeting about 8–10 mmol/L, following the NICE-SUGAR trial and the Surviving Sepsis Campaign. Regular monitoring and a plan to reduce insulin if feeding stops prevent hypoglycaemia. Tight control to 4.4–6.1 mmol/L increased mortality and hypoglycaemia. Tolerating very high glucose increases infection risk. Stopping feeding worsens nutrition, and metformin is avoided in shocked, critically ill patients because of lactic acidosis.`
    },
    {
      id: 'q24',
      question: `A woman at 32 weeks' gestation with pyelonephritis and suspected sepsis has an arterial blood gas with pH 7.38, PaCO2 5.8 kPa and PaO2 10.5 kPa on air. She is tachypnoeic and tiring. Which interpretation is most appropriate?`,
      options: [
        `The gas is normal and reassuring`,
        `The low PaCO2 indicates hyperventilation from anxiety`,
        `The gas shows a metabolic alkalosis`,
        `A PaCO2 of 5.8 kPa is raised for pregnancy and suggests impending respiratory failure; escalate urgently and position her with left lateral tilt`,
        `She should lie flat and supine for assessment to improve venous return`
      ],
      correctAnswer: 3,
      explanation: `In pregnancy the normal PaCO2 is lower, about 4.0 kPa, because progesterone drives hyperventilation. A PaCO2 of 5.8 kPa, normal outside pregnancy, indicates hypoventilation in a tiring, septic pregnant woman and is a warning of respiratory failure. She needs urgent senior, obstetric and critical care input and positioning with left lateral tilt to prevent aortocaval compression. Lying supine reduces venous return. The PaCO2 is not low, and there is no alkalosis.`
    },
    {
      id: 'q25',
      question: `A house officer is asked to prescribe a noradrenaline infusion for a 70 kg patient in septic shock. Which prescription is safest?`,
      options: [
        `Noradrenaline infusion at 5 mL/h`,
        `Noradrenaline 4 mg in 50 mL, flushed through with saline every hour to keep the line patent`,
        `Noradrenaline 4 mg in 50 mL (80 micrograms/mL) through a dedicated line, starting at 0.05 micrograms/kg/min and titrated to a MAP of 65 mmHg, on a syringe driver`,
        `Noradrenaline given as repeated 1 mg IV boluses when the blood pressure falls`,
        `Noradrenaline added to the maintenance fluid bag to run with the drip`
      ],
      correctAnswer: 2,
      explanation: `A safe prescription states the drug, concentration, route, starting dose in micrograms/kg/min, target and a controlled delivery device, using a dedicated line. A rate in mL/h alone is meaningless without the concentration. Flushing a vasopressor line delivers a dangerous bolus. Milligram boluses of noradrenaline cause severe hypertension and arrhythmias. Adding it to a gravity-fed maintenance bag gives an uncontrolled, variable dose that changes with every adjustment of the drip.`
    }
  ]
};

export default article;
