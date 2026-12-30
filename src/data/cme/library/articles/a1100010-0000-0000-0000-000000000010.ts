import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Clinical Mensuration and Physical Examination in Surgery',
  overview: `Clinical mensuration is the art and science of measuring the patient: counting, timing, weighing and sizing the things we find at the bedside so that they can be compared, communicated and acted upon. Physical examination is the systematic search for signs of disease using our eyes, hands, ears and a few simple instruments. In surgery the two are inseparable. A lump is not "big"; it is 4 cm by 3 cm, smooth, firm, mobile and non-tender. A burn is not "extensive"; it covers 27% of the total body surface area. A wound is not "getting better"; its area has fallen by half in two weeks. A pulse is not "fast"; it is 118 beats per minute, regular and of low volume.

This lecture is written for medical students on their first surgical posting and for house officers who now carry responsibility for patients at night. It builds from first principles: why measurement matters, how error creeps in, and how to prepare and position a patient. It then works through the measurements that a surgical team relies on every day: vital signs and early warning scores, consciousness and pain, anthropometry and nutritional status, the classical examination of a lump, an ulcer, a hernia and the scrotum, abdominal organ size, vascular indices such as the ankle–brachial pressure index, limb lengths and joint movement, muscle power, burn area, and postoperative fluid and wound monitoring.

Throughout, the emphasis is on doing the measurement correctly, interpreting it in context and recording it so that the next person can repeat it. Attention is given to children, older adults and pregnant women, whose normal values and responses differ, and to practice in Nigerian and other resource-limited settings, where a tape measure, a watch with a second hand, a well-maintained sphygmomanometer and a disciplined examiner remain the most valuable diagnostic tools on the ward. Where national or international guidelines differ, this is stated; where a figure is a rule of thumb rather than a law, that is said too.`,
  learningObjectives: [
    'Define clinical mensuration and explain the concepts of accuracy, precision, reliability and observer variation as they apply to bedside measurement.',
    'Measure and interpret the vital signs correctly, recognise common technical errors, and calculate and act on a NEWS2 score and the Glasgow Coma Scale.',
    'Perform and interpret anthropometric measurements in adults and children, including BMI, percentage weight loss, MUAC, and weight estimation in emergencies.',
    'Describe a lump, an ulcer, a hernia and a scrotal swelling using a structured scheme, including accurate measurement of size and position.',
    'Measure organ size, limb length, limb circumference, joint range of movement, muscle power and the ankle–brachial pressure index, and interpret the results.',
    'Estimate burn surface area using the rule of nines, the palm method and the Lund–Browder chart, and use the result to plan initial fluid resuscitation.',
    'Monitor a postoperative patient with fluid balance, urine output, drain output and wound assessment, and escalate abnormal findings appropriately.',
    'Adapt measurement and examination for children, older adults and pregnant women, and for practice where equipment is limited.',
  ],
  sections: [
    {
      title: 'Why Measure: Foundations of Clinical Mensuration',
      content: `Measurement turns an impression into data. A surgeon who records that a breast lump is "small" has told the next doctor almost nothing; one who records "2.5 cm by 2 cm, upper outer quadrant, 4 cm from the nipple at 2 o'clock, hard, irregular, fixed to skin, not fixed to pectoralis major" has given a description that can be compared with a mammogram, with a histology report and with the same lump after neoadjuvant chemotherapy.

In surgery, measurement serves five purposes:

- **Diagnosis:** many signs only have meaning when quantified, such as a calf that is 3.5 cm larger than the other, or an ABPI of 0.45.
- **Severity and triage:** scores built from measurements, such as NEWS2, the Glasgow Coma Scale and burn surface area, decide who needs attention first.
- **Treatment planning:** fluid volumes, drug doses, implant sizes and operative approaches depend on weight, surface area and the size of the lesion.
- **Monitoring:** serial measurements show whether a patient is improving or deteriorating, often before the patient or the nurse notices.
- **Audit, teaching and medicolegal record:** a measured, dated note is evidence of what was found and when.`,
      subsections: [
        {
          title: 'Accuracy, Precision and Reliability',
          content: `Four terms describe how good a measurement is:

| Term | Meaning | Bedside example |
|---|---|---|
| Accuracy | How close the measurement is to the true value | A correctly sized cuff gives a pressure close to the intra-arterial value |
| Precision | How close repeated measurements are to each other | Three readings of a wound length all within 2 mm |
| Reliability (intra-observer) | The same examiner gets the same result on repetition | You measure a liver span twice and get the same figure |
| Reliability (inter-observer) | Different examiners get the same result | The registrar and house officer agree on the GCS |

A measurement can be precise but inaccurate: a sphygmomanometer that reads 10 mmHg high will give consistent but wrong readings. It can also be accurate on average but imprecise, as when a hurried examiner counts respiratory rate for 10 seconds and multiplies by six. Good practice aims for both, and the main enemies are poor technique, uncalibrated equipment and variation between observers.`,
        },
        {
          title: 'Sources of Measurement Error',
          content: `Error comes from the patient, the instrument, the observer and the environment:

- **Patient factors:** anxiety (white coat effect on blood pressure and pulse), recent exercise or smoking, pain, posture, a full bladder, clothing, obesity and oedema.
- **Instrument factors:** wrong cuff size, uncalibrated scales, a stretched or cloth tape measure, a thermometer that has not been checked, a pulse oximeter probe that does not fit or is affected by skin pigmentation.
- **Observer factors:** digit preference (rounding blood pressure to the nearest 0 or 5), counting for too short a time, expectation bias ("the patient looks well, so the pulse must be normal"), and inexperience with the technique.
- **Environmental factors:** a cold ward causing peripheral vasoconstriction, poor lighting hiding jaundice or cyanosis, noise hiding Korotkoff sounds, lack of privacy causing incomplete exposure.

The remedy is standardisation: the same position, the same landmarks, the same instrument, adequate time and, for serial measurements, the same observer whenever possible. When a measurement does not fit the clinical picture, repeat it yourself before acting on it, and never let a single number override what you see.`,
        },
        {
          title: 'Units and Recording',
          content: `Use SI units consistently: centimetres and millimetres for size, kilograms for weight, degrees Celsius for temperature, millimetres of mercury for blood pressure, millilitres and millilitres per kilogram per hour for fluids. Write the date and time of every measurement, the position of the patient where it matters (lying or standing blood pressure), and the method (tympanic or axillary temperature; rule of nines or Lund–Browder for burns).

Describe position by fixed bony landmarks rather than by other soft tissues, for example "a 3 cm swelling 2 cm above and lateral to the pubic tubercle" rather than "a swelling in the groin". For the breast, use the clock face and distance from the nipple. For a limb, give the distance from a palpable bony point such as the tibial tuberosity, the olecranon or the medial malleolus. A labelled diagram in the notes is often clearer than a paragraph.`,
        },
      ],
    },
    {
      title: 'Preparing for the Examination',
      content: `A good examination begins before the patient is touched. The traditional sequence of inspection, palpation, percussion and auscultation still applies, but it rests on preparation: an introduction, consent, privacy, a chaperone where appropriate, adequate exposure, correct positioning and a warm, well-lit space.

Hand hygiene before and after every patient is not optional; surgical wards are where resistant organisms spread. Warm your hands and the diaphragm of your stethoscope. Ask about pain before you palpate, and watch the patient's face, not your hands, while you examine a tender area.`,
      subsections: [
        {
          title: 'Consent, Chaperones and Dignity',
          content: `Explain what you intend to do and why, and obtain verbal consent for every examination. Intimate examinations of the breast, genitalia and rectum, and examination of any patient who requests it, should be offered with a chaperone, whose name is recorded. Expose only what is needed at each stage and cover the rest. In many Nigerian settings, cultural and religious expectations about examination by a clinician of the opposite sex are strong; acknowledge them, offer a chaperone or a colleague of the same sex where possible, and explain why the examination matters. A refused examination must be documented, not silently omitted.`,
        },
        {
          title: 'Exposure and Positioning',
          content: `Inadequate exposure is the commonest reason a sign is missed. The classical teaching for the abdomen is to expose from the nipples to the knees, with the genitalia covered until they are examined; the hernial orifices and external genitalia are part of every abdominal examination. Position the patient for the region:

| Region | Position | Reason |
|---|---|---|
| Abdomen | Supine, one pillow, arms by the side | Relaxes the abdominal wall |
| Hernias and varicose veins | Standing, then lying | Gravity fills the sac or the veins |
| Rectum | Left lateral, knees drawn up | Access and comfort |
| Breast | Sitting with hands on hips, then lying with arm behind head | Shows tethering, then spreads breast tissue over the chest wall |
| Thyroid and neck | Sitting, examined from behind for palpation | Natural position of the head and neck |
| Spine | Standing, undressed to underwear | Shows posture and deformity |

Always compare with the opposite side. Asymmetry is one of the most sensitive clues in surgical examination, and the normal side is the patient's own reference range.`,
        },
        {
          title: 'The Basic Measuring Kit',
          content: `Every house officer should carry or have immediate access to:

- A non-stretch tape measure marked in centimetres and millimetres
- A small transparent ruler, and a pen torch for transillumination and pupils
- A watch with a second hand, or a phone timer
- A stethoscope with a diaphragm and a bell
- A tendon hammer, a tuning fork (128 Hz for vibration) and a disposable pin
- Access to a calibrated sphygmomanometer with at least two cuff sizes, a thermometer, a pulse oximeter, a weighing scale, a stadiometer or height measure, a MUAC tape and a hand-held Doppler where available

Simple tools carefully used are worth more than expensive ones used badly.`,
        },
      ],
    },
    {
      title: 'The General Examination',
      content: `Before focusing on the region of complaint, stand at the end of the bed and look. In a few seconds you can judge whether the patient is well, unwell or critically ill, which is the most important assessment you make. Note the posture (lying still in peritonitis, writhing in colic), the breathing pattern, the colour, the level of consciousness, and the equipment around the bed: oxygen, drains, catheter bag, infusion, analgesia pump, walking aids. Then examine the hands, face, neck and the general signs of disease in an orderly way.`,
      subsections: [
        {
          title: 'Pallor, Jaundice and Cyanosis in Dark Skin',
          content: `Most textbook photographs show these signs on fair skin. In patients with darker skin, which is the majority in Nigeria, the signs must be sought where pigment is least:

| Sign | Where to look in darker skin | Practical note |
|---|---|---|
| Pallor | Lower palpebral conjunctiva, palmar creases, nail beds, tongue | Compare with your own palm or a colleague's; pallor of the palmar creases suggests marked anaemia |
| Jaundice | Sclera in natural daylight, under the tongue, hard palate | Yellow sclera may be mimicked by subconjunctival fat; look at the whole sclera, not only the periphery |
| Central cyanosis | Tongue and inner lips | Peripheral cyanosis of the fingers is hard to see; rely on the tongue and on oxygen saturation |
| Erythema and cellulitis | Warmth, swelling, induration and tenderness | Redness may look dusky or violaceous rather than red; palpate and compare temperature |

Pallor is a poor estimate of the haemoglobin concentration and should prompt a measurement, not replace it. Jaundice is usually visible in the sclera when serum bilirubin exceeds roughly 40–50 micromol/L.`,
        },
        {
          title: 'Hands, Nodes, Oedema and Hydration',
          content: `- **Hands:** clubbing (loss of the nail fold angle, increased curvature, fluctuant nail bed), koilonychia, palmar erythema, Dupuytren's contracture, asterixis, tremor, wasting of the small muscles, and temperature and capillary refill.
- **Lymph nodes:** examine the cervical, supraclavicular, axillary and inguinal groups systematically. For each enlarged node record size in centimetres, consistency, tenderness, mobility and whether nodes are matted. A hard left supraclavicular node (Virchow's node) in a patient with dyspepsia suggests gastric cancer until proved otherwise.
- **Oedema:** press firmly for 10–15 seconds over a bony surface, such as the tibia or sacrum in a bedbound patient, and record the level to which pitting extends (ankle, mid-shin, knee, thigh, sacrum).
- **Hydration:** dry mucous membranes, reduced skin turgor (unreliable in older adults), sunken eyes, prolonged capillary refill, tachycardia, postural hypotension and reduced urine output. No single sign is reliable; combine them with the fluid balance chart and the trend in weight.`,
        },
      ],
    },
    {
      title: 'Vital Signs: Measuring Them Properly',
      content: `The vital signs are temperature, pulse, blood pressure, respiratory rate and oxygen saturation, to which most units add level of consciousness, pain score and urine output. They are the cheapest and most powerful monitoring tool in surgery, yet they are often measured hurriedly, recorded inaccurately or not acted on. Studies of in-hospital cardiac arrest have repeatedly shown that abnormal vital signs were present and recorded for hours beforehand. A raised respiratory rate is the single most neglected warning sign.`,
      subsections: [
        {
          title: 'Pulse and Respiratory Rate',
          content: `Feel the radial pulse with two or three fingers and count for a full 30 seconds (or 60 seconds if irregular). Record rate, rhythm, volume and character, and compare both radial pulses. In shock, the carotid or femoral pulse may be felt when the radial is not. In atrial fibrillation, the apical rate counted with a stethoscope may exceed the radial rate (pulse deficit).

Count the respiratory rate for a full 30–60 seconds while appearing to take the pulse, because patients change their breathing when they know it is being watched. Normal adult rate is 12–20 breaths per minute. A rate above 20 is abnormal, and a rate of 25 or more in a surgical patient is a red flag for sepsis, pulmonary embolism, metabolic acidosis, pain or pneumonia. Note also depth, pattern (Kussmaul breathing in acidosis), use of accessory muscles and the ability to speak in sentences.`,
        },
        {
          title: 'Blood Pressure Technique',
          content: `Errors in technique produce errors larger than the effect of many antihypertensive drugs. The American Heart Association scientific statement on blood pressure measurement emphasises the following:

1. Seat the patient with back supported and feet on the floor, or lie them flat, and allow at least five minutes of rest, with no talking during the reading.
2. Support the arm at the level of the heart.
3. Choose a cuff whose bladder encircles about 80% of the arm circumference and whose width is about 40% of it. A cuff that is too small overestimates pressure, which is common in obese patients; one that is too large underestimates it.
4. Palpate the radial pulse while inflating to find the pressure at which it disappears, then inflate 20–30 mmHg above that before auscultating. This avoids being misled by an auscultatory gap.
5. Deflate at 2–3 mmHg per second. The systolic pressure is the first of two consecutive clear tapping sounds (Korotkoff phase I); the diastolic pressure is the disappearance of sounds (phase V).
6. Record to the nearest 2 mmHg, not rounded to the nearest five or ten.

Measure both arms at the first assessment; a difference over 10–15 mmHg suggests subclavian stenosis or, in a patient with chest pain, aortic dissection. Measure lying and standing blood pressure when assessing fluid depletion; a fall in systolic pressure of 20 mmHg or more, or in diastolic of 10 mmHg or more, within three minutes of standing is postural hypotension. Automated oscillometric devices are convenient but may be inaccurate in arrhythmia, shock and extremes of pressure; check a surprising reading manually.`,
        },
        {
          title: 'Temperature',
          content: `Core temperature is best reflected by oesophageal, bladder or pulmonary artery measurement, which is not practical on the ward. Tympanic, oral and temporal artery readings are reasonable approximations if the technique is good; axillary readings are simple and safe in children but read lower and vary more. Record the site. Normal temperature is about 36.1–37.5 °C with diurnal variation.

In surgical patients, a temperature of 38 °C or higher, or below 36 °C, is significant, but its meaning depends on timing. Fever in the first 24–48 hours after major surgery is commonly due to the inflammatory response to tissue injury; fever from the third to the seventh postoperative day raises concern about chest, urinary, wound and line infection and anastomotic leak; fever after the first week raises concern about deep collections and venous thromboembolism. Malaria remains a common cause of postoperative fever in Nigeria and should be tested for rather than assumed. Hypothermia in the elderly or septic patient is an ominous sign.`,
        },
        {
          title: 'Pulse Oximetry and Its Limits',
          content: `The pulse oximeter estimates arterial oxygen saturation (SpO2) from the differential absorption of red and infrared light by oxygenated and deoxygenated haemoglobin. Normal SpO2 is 96–100% on room air; most guidelines target 94–98% in acutely ill patients and 88–92% in those at risk of hypercapnic respiratory failure.

Know its limitations:

- It needs a pulsatile signal; cold peripheries, shock and vasoconstrictors cause poor or false readings. Check that the displayed heart rate matches the patient's pulse.
- Carbon monoxide poisoning (smoke inhalation in burns) gives falsely normal readings because carboxyhaemoglobin is read as oxyhaemoglobin.
- Nail varnish, henna, severe anaemia, movement and bright ambient light interfere.
- Saturation says nothing about ventilation; a patient on high-flow oxygen may have a normal SpO2 with a dangerously high carbon dioxide level.
- Oximeters may overestimate saturation in patients with darker skin. Sjoding and colleagues found that occult hypoxaemia (arterial saturation below 88% despite SpO2 of 92–96%) was about three times more frequent in Black than in White patients. In a deteriorating patient whose oximetry looks reassuring, an arterial blood gas is the definitive test.`,
        },
      ],
    },
    {
      title: 'Early Warning Scores, Consciousness and Pain',
      content: `Single vital signs are useful, but aggregated scores detect deterioration more reliably and give the nurse and house officer a shared language for escalation. The National Early Warning Score 2 (NEWS2), published by the Royal College of Physicians of London in 2017, is widely used and adapted, and its logic is applicable even where formal charts are not available.`,
      subsections: [
        {
          title: 'NEWS2 Scoring',
          content: `Each parameter scores 0–3:

| Parameter | 3 | 2 | 1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|---|
| Respiratory rate (per min) | ≤8 | | 9–11 | 12–20 | | 21–24 | ≥25 |
| SpO2 scale 1 (%) | ≤91 | 92–93 | 94–95 | ≥96 | | | |
| Air or oxygen | | Oxygen | | Air | | | |
| Systolic BP (mmHg) | ≤90 | 91–100 | 101–110 | 111–219 | | | ≥220 |
| Pulse (per min) | ≤40 | | 41–50 | 51–90 | 91–110 | 111–130 | ≥131 |
| Consciousness | | | | Alert | | | New confusion, V, P or U |
| Temperature (°C) | ≤35.0 | | 35.1–36.0 | 36.1–38.0 | 38.1–39.0 | ≥39.1 | |

SpO2 scale 2 is used for patients with confirmed hypercapnic respiratory failure and a prescribed target of 88–92%.

| Aggregate score | Clinical risk | Response |
|---|---|---|
| 0–4 | Low | Ward-based response; increase observation frequency as needed |
| A score of 3 in any single parameter | Low to medium | Urgent ward-based review by a clinician |
| 5–6 | Medium | Urgent review by a clinician competent in acute illness |
| 7 or more | High | Emergency assessment by a critical care-competent team; consider transfer to a higher level of care |

The score is a prompt to look, not a diagnosis. A low score does not override clinical concern, and a high score in a patient receiving end-of-life care may not require escalation if a plan is documented.`,
        },
        {
          title: 'Consciousness: AVPU and the Glasgow Coma Scale',
          content: `AVPU (Alert, responds to Voice, responds to Pain, Unresponsive) is quick and suits the ward. NEWS2 adds new confusion, recognising that acute delirium is often the first sign of sepsis or hypoxia. Roughly, a patient who responds only to pain corresponds to a GCS of about eight.

The Glasgow Coma Scale, described by Teasdale and Jennett in 1974, scores the best response in three domains:

| Eye opening (E) | Verbal response (V) | Motor response (M) |
|---|---|---|
| 4 Spontaneous | 5 Oriented | 6 Obeys commands |
| 3 To sound | 4 Confused | 5 Localises to pain |
| 2 To pressure | 3 Inappropriate words | 4 Normal flexion (withdrawal) |
| 1 None | 2 Incomprehensible sounds | 3 Abnormal flexion |
| | 1 None | 2 Extension |
| | | 1 None |

The total ranges from 3 to 15, and you should always report the components, for example E2 V3 M5, because the same total can describe very different patients. Apply a standard peripheral stimulus (nail bed pressure) and central stimulus (trapezius squeeze or supraorbital pressure). Record "T" for verbal when the patient is intubated and "C" when the eyes are closed by swelling. The current version of the scale uses "NT" (not testable) for a component that cannot be assessed, such as verbal response in an intubated patient; older notes used "T" for intubated and "C" for eyes closed by swelling. A GCS of 8 or less generally means the airway is at risk and needs a definitive plan. Any sustained fall in the score, particularly a fall in the motor component, and any fall of two or more points warrant urgent senior review.

### Pupils and Lateralising Signs

Record the size of each pupil in millimetres (a pupil gauge is printed on many observation charts) and its reaction to light, brisk, sluggish or fixed. A unilateral dilated, unreactive pupil in a patient with a falling GCS suggests uncal herniation from an expanding haematoma on the same side and is a neurosurgical emergency. Record limb power on each side as well, because a new weakness of one side is a lateralising sign. Check the capillary blood glucose in every patient with reduced consciousness, because hypoglycaemia mimics many neurological catastrophes and is easily corrected.`,
        },
        {
          title: 'Measuring Pain',
          content: `Pain is what the patient says it is, but it can still be measured:

- **Numerical rating scale (NRS):** 0 for no pain, 10 for the worst imaginable. Simple and widely used.
- **Visual analogue scale (VAS):** a 100 mm line; the patient marks the point and the distance is measured.
- **Verbal rating scale:** none, mild, moderate, severe.
- **Wong–Baker FACES scale:** for children from about three years and for adults with limited literacy or language barriers.
- **FLACC scale:** Face, Legs, Activity, Cry, Consolability, for preverbal children and adults who cannot communicate.

Assess pain at rest and on movement (coughing, deep breathing, mobilising), because postoperative function depends on dynamic pain. Pain out of proportion to the findings should make you think of compartment syndrome, mesenteric ischaemia, necrotising soft tissue infection and anastomotic leak.`,
        },
      ],
    },
    {
      title: 'Anthropometry and Nutritional Assessment',
      content: `Weight and height are the most commonly omitted measurements in surgical notes, yet they determine drug doses, fluid volumes, nutritional risk, operative risk and the interpretation of urine output. Malnutrition is common among surgical inpatients worldwide and is associated with poor wound healing, anastomotic leak, infection and longer hospital stay. In Nigeria, late presentation of cancers and chronic infections means that many surgical patients arrive already wasted.`,
      subsections: [
        {
          title: 'Weight, Height and Body Mass Index',
          content: `Weigh the patient on calibrated scales in light clothing, at the same time of day for serial weights. Measure standing height with a stadiometer, heels together, back to the wall and head in the Frankfort plane. Where the patient cannot stand, height can be estimated from ulna length, knee height or demispan using published equations; recalled height is a poor substitute.

Body mass index (BMI) is weight in kilograms divided by the square of height in metres:

| BMI (kg/m²) | WHO category |
|---|---|
| Below 18.5 | Underweight |
| 18.5–24.9 | Normal range |
| 25.0–29.9 | Overweight |
| 30.0–34.9 | Obesity class I |
| 35.0–39.9 | Obesity class II |
| 40.0 or more | Obesity class III |

BMI does not distinguish fat from muscle or fluid. Oedema, ascites and large tumours inflate weight and hide wasting, which is why mid-upper arm circumference and the history of weight loss matter. Waist circumference, measured midway between the lowest rib and the iliac crest at the end of a normal expiration, adds information on central obesity and cardiometabolic risk. The International Diabetes Federation suggests 94 cm or more in men and 80 cm or more in women as raised for European populations and, in the absence of specific data, for sub-Saharan Africans as well; validated West African cut-offs are not settled.`,
        },
        {
          title: 'Weight Loss and Nutritional Screening',
          content: `Percentage unintentional weight loss is calculated as (usual weight minus current weight) divided by usual weight, multiplied by 100. Using the thresholds of the Malnutrition Universal Screening Tool (MUST), loss under 5% over 3–6 months is within normal fluctuation, 5–10% is more than normal variation and an early indicator of increased risk, and more than 10% is clinically significant.

MUST combines three scores: BMI, unplanned weight loss and the acute disease effect (no oral intake likely for more than five days). It also allows mid-upper arm circumference to stand in for BMI when weight cannot be measured: a MUAC below 23.5 cm suggests a BMI below 20 kg/m², and a MUAC above 32.0 cm suggests a BMI above 30 kg/m². Other tools, such as the Subjective Global Assessment and the NRS-2002, are also validated; the important thing is that some screening is done and acted on before major elective surgery.

On examination, look for temporal and interosseous muscle wasting, loss of subcutaneous fat over the triceps and ribs, angular stomatitis, glossitis, hair changes, oedema and poor wound healing.`,
        },
        {
          title: 'Derived Measures: BSA and Ideal Body Weight',
          content: `Body surface area (BSA) is used for chemotherapy dosing and some physiological indices. The Mosteller formula is the simplest: BSA in square metres equals the square root of (height in cm multiplied by weight in kg, divided by 3600). A typical adult has a BSA of about 1.7–1.9 m².

Ideal or predicted body weight is used to set ventilator tidal volumes (6–8 mL/kg of predicted body weight) and to dose some drugs in obesity. The Devine formula gives 50 kg for men and 45.5 kg for women at 152.4 cm (5 feet), plus 2.3 kg for every 2.54 cm (1 inch) above that height. Using actual body weight in an obese patient for these purposes risks harmful overdose.`,
        },
        {
          title: 'Anthropometry in Children',
          content: `Children are measured against growth standards rather than fixed cut-offs. The WHO Child Growth Standards (2006) express weight-for-age, height-for-age, weight-for-height and BMI-for-age as z-scores:

| Indicator | Below minus 2 SD | Below minus 3 SD |
|---|---|---|
| Weight-for-height | Wasting (moderate acute malnutrition) | Severe wasting (severe acute malnutrition) |
| Height-for-age | Stunting | Severe stunting |
| Weight-for-age | Underweight | Severely underweight |

For children aged 6–59 months, MUAC measured at the midpoint between the acromion and the olecranon of the left arm is a simple and powerful screening tool: below 11.5 cm indicates severe acute malnutrition, and 11.5–12.5 cm indicates moderate acute malnutrition. Bilateral pitting oedema of nutritional origin indicates severe acute malnutrition regardless of the measurement. Infants under two years are measured lying (length) on a measuring board; older children standing. Plot every measurement on the child's growth chart, because the trend matters more than a single point.`,
        },
      ],
    },
    {
      title: 'Examination and Measurement of a Lump',
      content: `"Lump" examinations are among the most common clinical cases in surgical examinations and in the outpatient clinic. A disciplined scheme ensures nothing is missed and produces a description from which the diagnosis often follows. The history comes first: how long the lump has been present, how it was noticed, whether it has changed in size, whether it is painful, whether it has other lumps elsewhere, and the general symptoms of malignancy or infection.`,
      subsections: [
        {
          title: 'The Structured Scheme',
          content: `Inspect first, then palpate, then perform special tests, then examine the surroundings and regional lymph nodes:

| Feature | What to record |
|---|---|
| Site | Anatomical region and relation to fixed bony landmarks |
| Size | Two or three dimensions in centimetres, measured with a tape or calipers |
| Shape | Spherical, ovoid, lobulated, irregular |
| Surface | Smooth, nodular, irregular |
| Edge or margin | Well defined or poorly defined |
| Colour and overlying skin | Normal, red, punctum, ulceration, peau d'orange, scars, sinuses |
| Temperature and tenderness | Compared with surrounding skin, using the back of the hand |
| Consistency | Soft, cystic, firm, rubbery, hard or bony |
| Fluctuation | Present or absent, tested in two planes |
| Transillumination | Present or absent, in a darkened room with a bright pen torch |
| Pulsatility | Transmitted or expansile |
| Compressibility and reducibility | Disappears on pressure and returns on release (compressible) or can be pushed back into a cavity (reducible) |
| Cough impulse | Expansile impulse on coughing in hernias and saphena varix |
| Relations | Fixity to skin, to underlying muscle (test with the muscle relaxed and contracted) and to bone |
| Regional lymph nodes | Size, number, consistency, fixity |
| Surrounding tissues | Neurovascular status distal to the lump, other lumps |

Measure the lump in its longest diameter and the diameter at right angles to it, and depth where you can estimate it. Calipers are more precise than a tape, which tends to follow the curvature of the skin and overestimate size. Note whether the skin was included in the measurement.`,
        },
        {
          title: 'Special Tests and What They Mean',
          content: `- **Fluctuation:** place two fingers on either side of the lump and press with a third finger of the other hand in the centre; if the side fingers are displaced, and this is reproduced at right angles, the lump contains fluid. Lipomas may pseudofluctuate in one plane only.
- **Transillumination:** a lump containing clear fluid lights up. Classic examples are hydrocele, cystic hygroma, epididymal cyst and some ganglia; blood, pus and thick fluid do not transilluminate.
- **Pulsatility:** place a finger on each side of the lump. In an expansile pulsation, the fingers are pushed apart, indicating an aneurysm or a very vascular tumour. In a transmitted pulsation, they are pushed in the same direction, as when a mass lies over a normal artery.
- **Slip sign:** the edge of a lipoma slips away from the examining finger.
- **Emptying sign:** venous malformations, and to a lesser extent haemangiomas, empty with pressure and refill when released.
- **Fixity to skin:** try to pinch the skin over the lump, or move the lump under the skin. A sebaceous (epidermoid) cyst is attached to skin, often at a punctum.
- **Fixity to deep structures:** ask the patient to contract the underlying muscle; a lump deep to the muscle becomes less mobile and less prominent.`,
        },
        {
          title: 'Common Superficial Lumps Compared',
          content: `| Lump | Key features |
|---|---|
| Lipoma | Soft, lobulated, slip sign, not attached to skin, painless |
| Epidermoid (sebaceous) cyst | Smooth, attached to skin, punctum, may discharge cheesy material |
| Lymph node | Often multiple, in known nodal sites, firm or rubbery; hard and fixed when malignant |
| Ganglion | Tense, smooth, near a joint or tendon sheath, may transilluminate |
| Abscess | Hot, red, tender, fluctuant, systemic signs |
| Haemangioma or vascular malformation | Compressible, empties and refills, bluish colour |
| Neurofibroma | Firm, mobile across but not along the line of the nerve, paraesthesia on pressure |
| Soft tissue sarcoma | Deep, large (over 5 cm), growing, firm; treat any deep lump larger than 5 cm as suspicious |

The last line reflects the "5 cm rule": any soft tissue lump that is larger than 5 cm, deep to the deep fascia, increasing in size or painful should be imaged and referred before biopsy, because a badly placed incision or excision can compromise sarcoma surgery.`,
        },
      ],
    },
    {
      title: 'Examination and Measurement of Ulcers and Wounds',
      content: `An ulcer is a break in the continuity of an epithelial surface. Chronic leg ulcers, diabetic foot ulcers, pressure ulcers, tropical ulcers, Buruli ulcer and malignant ulcers, including Marjolin's ulcer arising in old burn scars, are all seen regularly in Nigerian surgical practice. The examination aims to establish the cause, and the measurement aims to track healing.`,
      subsections: [
        {
          title: 'Describing an Ulcer',
          content: `Record site, size, shape, edge, floor, base, depth, discharge, surrounding skin, regional lymph nodes and the arterial and neurological status of the limb. The edge is especially informative:

| Edge | Typical causes |
|---|---|
| Sloping | Healing ulcers, venous ulcers, traumatic ulcers |
| Punched out | Neuropathic (trophic) ulcers, ischaemic ulcers, syphilitic gumma |
| Undermined | Tuberculous ulcers, Buruli ulcer (Mycobacterium ulcerans), pressure necrosis |
| Rolled and pearly | Basal cell carcinoma |
| Everted | Squamous cell carcinoma, including Marjolin's ulcer |

The floor is what you see: healthy red granulation, yellow slough, black eschar, exposed tendon or bone. The base is what you feel beneath the ulcer: induration suggests chronic inflammation or malignancy. Probe-to-bone in a diabetic foot ulcer strongly suggests osteomyelitis. Any ulcer that fails to heal over several months, has an everted or heaped edge, bleeds easily or arises in a chronic scar should be biopsied from the edge, including a margin of normal tissue.`,
        },
        {
          title: 'Measuring Wound Size',
          content: `Simple methods, in order of complexity:

1. Ruler measurement of the greatest length and the greatest width at right angles to it, using the head to toe axis for length when that is the unit's convention. Length multiplied by width overestimates the true area of an irregular wound by up to about 40%, but if used consistently it tracks change well.
2. Depth with a sterile cotton-tipped probe at the deepest point, measured against a ruler; record undermining and tunnelling by the clock face, with 12 o'clock towards the head.
3. Tracing onto a transparent sterile film with a grid, from which the area is counted in square centimetres.
4. Standardised digital photography with a disposable ruler or calibration sticker in the frame, the camera perpendicular to the wound, at a fixed distance and in consistent lighting. With software, area can be calculated from the image.

The percentage reduction in area over the first 2–4 weeks is a useful predictor of healing; a chronic wound that has not reduced in area by roughly 40–50% after four weeks of good care (the exact threshold quoted varies between diabetic foot and venous ulcer studies) should prompt a review of the diagnosis and treatment. Photographs require consent and must be stored according to hospital policy, not on personal devices without safeguards.`,
        },
        {
          title: 'Surgical Wounds and Drains',
          content: `Postoperative wounds are examined daily or as the dressing protocol allows. Look for erythema spreading from the wound edge (measure and mark its extent with a skin pen and time), induration, warmth, tenderness, discharge (serous, serosanguinous, purulent, enteric, bilious), dehiscence and crepitus. The CDC definitions classify surgical site infection as superficial incisional (skin and subcutaneous tissue), deep incisional (fascia and muscle) or organ/space, usually within 30 days of the operation, or longer where an implant is present (one year in the 1999 CDC guideline, shortened to 90 days for many implant procedures in current CDC surveillance definitions).

For drains, record the type, site, volume over each period, the character of the fluid and whether the drain is on suction. A sudden change from serous fluid to blood, bile, enteric content or pus is more important than the volume. A sudden fall to zero may mean a blocked drain rather than resolution.`,
        },
      ],
    },
    {
      title: 'Abdominal Examination and Measurement',
      content: `The abdominal examination is the core skill of the general surgical house officer. It includes inspection, palpation, percussion and auscultation, examination of the hernial orifices and external genitalia, and, when indicated and with a chaperone, digital rectal examination. Serial examination by the same clinician is the best way to detect progression of peritonitis.`,
      subsections: [
        {
          title: 'Inspection and Palpation',
          content: `Inspect from the end of the bed and then from the side at the level of the abdomen. Note distension, scars, stomas, visible peristalsis, pulsation, dilated veins, hernias and movement with respiration; in generalised peritonitis the abdomen does not move. Ask the patient to cough and to lift the head off the pillow to reveal hernias and divarication.

Kneel or sit so that your forearm is horizontal. Palpate lightly in all nine regions, starting away from the pain, then deeply. Distinguish voluntary guarding, which relaxes with reassurance and distraction, from involuntary rigidity. Elicit rebound tenderness gently, or use percussion tenderness and cough tenderness, which are kinder and equally informative. Describe any mass by its region, size, surface, edge, consistency, movement with respiration, ballotability and whether you can get above or below it.`,
        },
        {
          title: 'Liver, Spleen and Kidneys',
          content: `- **Liver:** start palpation in the right iliac fossa and move upwards with each breath. Measure the edge in centimetres below the right costal margin in the midclavicular line, and determine the upper border by percussion. A normal liver span in the midclavicular line is roughly 6–12 cm, larger in taller men. A palpable edge does not always mean enlargement; it may be pushed down by hyperinflated lungs.
- **Spleen:** start in the right iliac fossa and move towards the left costal margin along the line of splenic enlargement. The spleen must enlarge considerably before it is palpable. Record its size in centimetres below the left costal margin along that line. It has a notch, moves diagonally with respiration, is dull to percussion, and you cannot get above it.
- **Kidneys:** palpate bimanually (ballot) with one hand in the loin. A kidney is ballotable, moves vertically with respiration, is resonant anteriorly because colon overlies it, and you can get above it.

In malaria-endemic areas, splenomegaly is often graded using Hackett's classification, which describes the spleen's position relative to the costal margin, the umbilicus and the pubic symphysis, from class 0 (not palpable) to class 5 (extending below the midpoint between umbilicus and symphysis). Recording centimetres along the line of enlargement remains the clearest method for surgical notes.`,
        },
        {
          title: 'Percussion, Ascites and Girth',
          content: `Percussion distinguishes gas from fluid and solid. For ascites, percuss from the umbilicus to the flanks; if the flanks are dull, test for shifting dullness by rolling the patient towards the examiner and waiting about 30 seconds before percussing again. A fluid thrill is a late sign of tense ascites. Measure abdominal girth at the level of the umbilicus with the patient supine, at the same time each day, marking the skin so that serial measurements are comparable. Girth is crude but useful for following ascites, abdominal compartment problems and distension in intestinal obstruction, together with daily weight.

Where intra-abdominal hypertension is suspected in a ventilated or critically ill patient, bladder pressure measured through the urinary catheter with the patient supine and the transducer zeroed at the midaxillary line is the standard indirect method.`,
        },
        {
          title: 'Hernial Orifices and the Scrotum',
          content: `Examine the groin with the patient standing. The deep inguinal ring lies about 1.5 cm above the midpoint of the inguinal ligament, which runs from the anterior superior iliac spine to the pubic tubercle. The neck of an inguinal hernia lies above and medial to the pubic tubercle; that of a femoral hernia lies below and lateral to it. Femoral hernias are more likely to strangulate and should be repaired promptly.

For any scrotal swelling, ask three questions:

1. Can you get above it? If not, it is an inguinoscrotal hernia descending from the abdomen.
2. Is the testis separately palpable? A hydrocele of the tunica vaginalis surrounds the testis, which cannot be felt separately; an epididymal cyst lies above and behind a palpable testis.
3. Does it transilluminate? Hydroceles and epididymal cysts do; haematoceles and solid tumours do not, and hernias in adults usually do not. In infants, gas-filled bowel in a hernia can transilluminate, so this sign does not separate a hernia from a hydrocele in a baby.

A hard, non-tender mass in the body of the testis is a tumour until proved otherwise. An acutely painful, high-riding testis in a boy or young man is torsion until proved otherwise, and examination findings should never delay surgical exploration.`,
        },
      ],
    },
    {
      title: 'Vascular Examination and Limb Mensuration',
      content: `Measurement is central to the assessment of limbs: the strength of pulses, pressure indices, circumference, length and range of movement. These findings determine whether a wound will heal, whether a compression bandage is safe, whether a deep vein thrombosis is likely and whether a fracture has healed in good position.`,
      subsections: [
        {
          title: 'Pulses and Perfusion',
          content: `Palpate the femoral, popliteal, posterior tibial and dorsalis pedis pulses in the lower limb and the brachial, radial and ulnar pulses in the upper limb, comparing sides. Grade them as absent, reduced or normal, and listen for bruits over the femoral and carotid arteries and the abdominal aorta. Note skin colour, temperature gradient, hair loss, nail changes, ulceration and gangrene.

Capillary refill time is measured by pressing on a nail bed (or the sternum in a child) for 5 seconds and timing the return of colour; normal is 2 seconds or less, although up to 3 seconds is accepted in many paediatric guidelines. It is strongly affected by ambient temperature, so interpret it in a warm patient and alongside other signs. Buerger's test assesses severe arterial insufficiency: the angle of elevation at which the foot becomes pale (Buerger's angle) is noted, and on hanging the leg down, slow return of colour followed by a dusky red flush indicates critical ischaemia.`,
        },
        {
          title: 'The Ankle–Brachial Pressure Index',
          content: `The ABPI is measured with a sphygmomanometer cuff and a hand-held Doppler probe, with the patient lying flat for 10 minutes:

1. Measure the systolic pressure in both brachial arteries; use the higher value.
2. Place the cuff just above the ankle and measure the systolic pressure in the dorsalis pedis and posterior tibial arteries.
3. Divide the higher ankle pressure for each leg by the higher brachial pressure.

| ABPI | Interpretation |
|---|---|
| Above 1.4 (some units use above 1.3) | Incompressible, calcified vessels; result unreliable |
| 1.0–1.4 | Normal |
| 0.91–0.99 | Borderline |
| 0.5–0.9 | Peripheral arterial disease, often with claudication |
| Below 0.5 | Severe disease, rest pain, tissue loss; urgent vascular assessment |

Cut-offs vary slightly between guidelines; the American Heart Association statement on ABPI defines 0.90 or less as abnormal and above 1.40 as non-compressible. Before applying sustained compression for a venous ulcer, most protocols require an ABPI of 0.8 or more. In patients with diabetes or chronic kidney disease, calcified arteries can produce falsely high readings, and toe pressures, toe–brachial index or Doppler waveform analysis are needed.`,
        },
        {
          title: 'Limb Circumference and Suspected DVT',
          content: `Measure circumference with a non-stretch tape at a fixed distance from a bony landmark on both limbs, marking the skin so that repeat measurements are made at the same level. In the Wells score for deep vein thrombosis, calf swelling more than 3 cm larger than the asymptomatic side, measured 10 cm below the tibial tuberosity, scores one point; the whole leg being swollen also scores. The Wells score, combined with D-dimer testing and compression ultrasound, guides investigation. Circumference measurement is also used to monitor lymphoedema, post-traumatic swelling and limb compartment problems, although compartment syndrome is a clinical diagnosis and pressure measurement is an adjunct, not a substitute. Where compartment pressure is measured, many surgeons use the perfusion gradient (diastolic blood pressure minus compartment pressure); a difference of less than about 30 mmHg supports the diagnosis and the need for fasciotomy. Pain out of proportion and pain on passive stretch are early signs; pallor, pulselessness and paralysis are late, and a palpable distal pulse does not exclude the condition.`,
        },
        {
          title: 'Limb Length and Joint Movement',
          content: `With the pelvis square (both anterior superior iliac spines level and the legs in the same position), measure:

- **True length:** from the anterior superior iliac spine to the medial malleolus on each side. True shortening indicates loss of bone length or hip joint pathology, such as a fracture of the femoral neck or a dislocated hip.
- **Apparent length:** from a midline point (xiphisternum or umbilicus) to the medial malleolus. Apparent shortening with equal true lengths indicates pelvic tilt from a fixed deformity, commonly an adduction contracture of the hip or scoliosis.

Localise true shortening above or below the knee by Galeazzi's test (knees flexed, compare knee heights) and by segmental measurement from the greater trochanter to the knee joint line and from the joint line to the medial malleolus.

Joint movement is measured with a goniometer using the neutral zero method, in which the anatomical position is zero degrees for every joint. Record active and passive range in degrees, for example "knee flexion 10–90 degrees" for a knee that cannot fully extend (10 degree fixed flexion deformity) and bends to 90 degrees. Compare with the opposite side. Thomas's test unmasks a fixed flexion deformity of the hip hidden by lumbar lordosis.`,
        },
        {
          title: 'Muscle Power and Sensation',
          content: `The Medical Research Council (MRC) scale grades muscle power:

| Grade | Description |
|---|---|
| 0 | No contraction |
| 1 | Flicker or trace of contraction |
| 2 | Active movement with gravity eliminated |
| 3 | Active movement against gravity, but not against resistance |
| 4 | Active movement against gravity and some resistance |
| 5 | Normal power |

Many clinicians subdivide grade 4 into 4 minus, 4 and 4 plus. Test each myotome and compare sides. Sensation is tested by dermatome or peripheral nerve territory for light touch and pinprick, and vibration (128 Hz fork) and proprioception for dorsal column function. Two-point discrimination, measured with a paper clip or calipers, is a useful quantitative test of digital nerve function after hand injuries; normal static two-point discrimination at the fingertip is about 6 mm or less. In diabetic foot screening, the 10 g monofilament tests protective sensation.`,
        },
      ],
    },
    {
      title: 'Measurement in Trauma and Burns',
      content: `In the injured patient, measurement is done in a structured sequence so that the most life-threatening problems are found first. The Advanced Trauma Life Support (ATLS) primary survey, ABCDE, is Airway with cervical spine protection, Breathing, Circulation with haemorrhage control, Disability (neurological status: GCS, pupils, blood glucose) and Exposure with prevention of hypothermia. Vital signs are repeated after every intervention, and the trend counts more than any single value.`,
      subsections: [
        {
          title: 'Estimating Blood Loss',
          content: `The classic ATLS table links estimated blood loss to physiological signs in a 70 kg adult:

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Markedly reduced |
| Glasgow Coma Scale | Unchanged | Unchanged | Reduced | Reduced |
| Base deficit (mmol/L) | 0 to minus 2 | Minus 2 to minus 6 | Minus 6 to minus 10 | Minus 10 or worse |
| Need for blood products | Monitor | Possible | Yes | Massive transfusion protocol |

Older editions described mental state (slightly anxious, anxious, confused, lethargic) instead of the GCS. The 10th edition of the ATLS course added base deficit and the need for blood products to this table and stresses that real patients do not move through the classes in neat steps. Young adults, athletes, pregnant women and patients on beta-blockers may maintain a normal blood pressure until they have lost a large volume; hypotension is a late sign. The shock index (heart rate divided by systolic pressure) above about 0.9–1.0 suggests significant blood loss even when each value alone seems acceptable.`,
        },
        {
          title: 'Burn Surface Area',
          content: `The total body surface area (TBSA) burned determines the need for fluid resuscitation, the risk of death and the need for referral. Only partial-thickness and full-thickness burns are counted; simple erythema, as in sunburn, is excluded. Depth is therefore assessed first:

| Depth | Appearance | Sensation | Capillary refill | Usual healing |
|---|---|---|---|---|
| Superficial (epidermal) | Red, dry, no blisters | Painful | Brisk | About a week, no scar; not counted in TBSA |
| Superficial partial thickness | Pink, moist, blisters | Very painful | Brisk | Within about 2 weeks, little scarring |
| Deep partial thickness | Blotchy red or white, drier | Reduced | Sluggish or absent | Over 3 weeks; often needs grafting |
| Full thickness | White, brown or black, leathery | Absent | Absent | Does not heal except from the edges; needs excision and grafting |

Depth often evolves over the first 48–72 hours, so reassess it, and remember that redness is harder to judge in darker skin.

| Region | Adult (rule of nines) | Infant (approximate) |
|---|---|---|
| Head and neck | 9% | 18% |
| Each upper limb | 9% | 9% |
| Anterior trunk | 18% | 18% |
| Posterior trunk | 18% | 18% |
| Each lower limb | 18% | 14% |
| Perineum | 1% | Included above |

The rule of nines is quick but inaccurate in children, whose heads are proportionally larger and legs smaller. The Lund–Browder chart adjusts the proportions for age and is the most accurate bedside method for all ages. For small or scattered burns, the patient's palm including the fingers is about 1% of their TBSA. Overestimation is common among inexperienced assessors and leads to excess fluid; draw the burn on a chart and add the regions carefully.`,
        },
        {
          title: 'Using Burn Area to Plan Fluids',
          content: `The unit protocol is the ATLS 10th edition. It estimates crystalloid (usually Ringer's lactate or Hartmann's solution) for the first 24 hours as a rate multiplied by body weight in kg multiplied by the percentage TBSA: 2 mL/kg/%TBSA for adults with thermal burns, 3 mL/kg/%TBSA for children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg/%TBSA for high-voltage electrical burns. Half is given in the first 8 hours from the time of the burn, not from the time of arrival, and the rest over the next 16 hours. The historical Parkland formula (4 mL/kg/%TBSA for every thermal burn) is now replaced by ATLS 2 mL for adult thermal burns, because it led to over-resuscitation (fluid creep). In electrical injury with dark urine (myoglobinuria), a higher urine output target of about 1–1.5 mL/kg/h is aimed for until the urine clears.

Whatever starting formula is used, it is only a starting point. The infusion is titrated hourly to urine output: 0.5–1 mL/kg/h in adults (35–70 mL/h for a 70 kg adult) and 1–1.5 mL/kg/h in children under 14 (or 30 kg or less when the age is unknown). Excess fluid causes "fluid creep", with oedema, compartment syndromes and respiratory failure, so a urine output well above target should lead to a reduction in rate. Formal intravenous resuscitation is generally indicated for burns over about 15% TBSA in adults and 10% in children in UK burn guidance; ATLS uses a threshold of 20% in adults, so thresholds differ between guidelines. Children also need maintenance fluid containing glucose in addition to the resuscitation fluid.`,
        },
      ],
    },
    {
      title: 'Postoperative Monitoring and Fluid Balance',
      content: `The postoperative ward round is an exercise in mensuration. For each patient, the house officer should be able to say the latest vital signs and their trend, the early warning score, the fluid input and output for the last 24 hours, the urine output per hour, drain outputs and their character, the wound state, pain score, bowel function, mobility and the latest blood results. A patient whose numbers are not known has not been reviewed.`,
      subsections: [
        {
          title: 'The Fluid Balance Chart',
          content: `Input includes oral fluids, intravenous fluids, blood products, enteral feeds and fluids given with drugs. Output includes urine, drains, nasogastric aspirate, stoma output, vomit and stool. Insensible losses, through skin and breathing, are not measured but are usually estimated at about 500–1000 mL per day in an adult, more with fever, tachypnoea or open wounds.

The chart is only as good as its entries. Common errors include unrecorded oral intake, unmeasured vomit, a nasogastric tube on free drainage that empties onto the floor and a catheter bag emptied without recording. Daily weight is a more reliable guide to overall fluid balance than a cumulative chart, especially in children and in patients with large losses: a change of 1 kg over 24 hours corresponds roughly to 1 litre of fluid.`,
        },
        {
          title: 'Urine Output',
          content: `Urine output is a window on renal perfusion and hence on circulating volume. In adults, a target of at least 0.5 mL/kg/h is usual; for a 70 kg man that is 35 mL/h. In children the target is about 1 mL/kg/h and in infants up to 2 mL/kg/h. Measure hourly in unstable patients with a catheter and a urometer.

When output falls below target for two consecutive hours, follow a sequence:

1. Check that the catheter is not blocked or kinked by flushing it or palpating the bladder; a bladder scan helps where available.
2. Assess the circulation: pulse, blood pressure, capillary refill, jugular venous pressure, lung bases, peripheral oedema and the fluid balance trend.
3. Look for causes: bleeding, sepsis, anastomotic leak, abdominal compartment syndrome, nephrotoxic drugs, obstruction of the urinary tract.
4. If hypovolaemia is likely, give a fluid challenge (for example 250–500 mL of balanced crystalloid over 15 minutes in an adult) and reassess.
5. Check serum electrolytes and creatinine, and escalate to the registrar.

Diuretics are not a treatment for postoperative oliguria in a dry patient, and giving them to "make the numbers look better" is dangerous.`,
        },
        {
          title: 'Serial Examination of the Abdomen',
          content: `In a patient managed non-operatively for possible appendicitis, blunt abdominal trauma, adhesive small bowel obstruction or suspected leak, serial examination by the same senior clinician at defined intervals is a diagnostic test in itself. Record the time, the vital signs, the site and extent of tenderness, guarding, distension and girth, bowel sounds, and the patient's own report of whether they feel better or worse. Increasing tachycardia, new fever, spreading tenderness and rising pain scores are indications for imaging or operation, whatever the latest white cell count says.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Older Adults, Pregnancy',
      content: `Normal values and the response to illness vary with age and physiology. A heart rate of 140 per minute is normal in an infant and alarming in an adult; a systolic pressure of 110 mmHg is reassuring in a young adult and may represent shock in a hypertensive 75-year-old; a heart rate of 95 per minute may be normal in late pregnancy. Interpret every measurement against the right reference.`,
      subsections: [
        {
          title: 'Children',
          content: `Approximate normal vital signs, as taught in Advanced Paediatric Life Support:

| Age | Respiratory rate | Heart rate | Systolic BP (mmHg) |
|---|---|---|---|
| Under 1 year | 30–40 | 110–160 | 70–90 |
| 1–2 years | 25–35 | 100–150 | 80–95 |
| 2–5 years | 25–30 | 95–140 | 80–100 |
| 5–12 years | 20–25 | 80–120 | 90–110 |
| Over 12 years | 15–20 | 60–100 | 100–120 |

Children compensate for blood loss by tachycardia and vasoconstriction and may remain normotensive until close to collapse. Tachycardia, prolonged capillary refill, cool peripheries and reduced responsiveness are earlier signs than hypotension.

In emergencies, when the child cannot be weighed, weight can be estimated. APLS has used (age in years plus 4) multiplied by 2 for children aged 1–10 years; later editions use separate formulas: (0.5 multiplied by age in months) plus 4 for infants, (2 multiplied by age in years) plus 8 for 1–5 years and (3 multiplied by age in years) plus 7 for 6–12 years. Length-based tapes such as the Broselow tape are an alternative. All methods overestimate weight in malnourished children, which is important in Nigeria; weigh the child as soon as possible. Use paediatric cuff sizes, paediatric oximeter probes and age-appropriate pain scales.`,
        },
        {
          title: 'Older Adults',
          content: `Older patients often present atypically. Fever may be absent or low-grade in serious infection; peritonitis may produce little guarding because the abdominal muscles are weak; delirium may be the only sign of sepsis, urinary retention or constipation. Beta-blockers and calcium channel blockers blunt the tachycardic response to bleeding and sepsis. Many older patients are hypertensive, so a "normal" blood pressure may be a significant fall from their usual value; always compare with the patient's baseline.

Frailty predicts complications, length of stay and death after surgery better than age alone. The Clinical Frailty Scale developed by Rockwood and colleagues grades patients from very fit to terminally ill using a short description and pictures, and takes less than a minute. Measure postural blood pressure, assess cognition with a brief validated tool, check for pressure areas, and weigh the patient, because sarcopenia and malnutrition are common and modifiable.`,
        },
        {
          title: 'Pregnancy',
          content: `Normal pregnancy changes the reference ranges:

- Heart rate rises by about 10–15 beats per minute by the third trimester.
- Blood pressure falls in the second trimester and returns towards baseline near term.
- Blood volume increases by about 40–50%, so a pregnant woman may lose a large volume of blood before showing tachycardia or hypotension, while the fetus is already compromised.
- Respiratory rate changes little, but minute ventilation rises and arterial carbon dioxide falls; a "normal" PaCO2 may indicate respiratory failure.
- From about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and causing hypotension. Examine and transfer her with left lateral tilt or manual displacement of the uterus to the left.

Fundal height is a simple measure of gestation: the fundus is at the umbilicus at about 20 weeks, and after 24 weeks the symphysis–fundal height in centimetres approximates the gestational age in weeks, within about 2 cm. The appendix and other organs may be displaced by the enlarging uterus, which changes the site of tenderness. Fetal heart rate should be documented in any injured or acutely ill pregnant woman beyond the first trimester, and the obstetric team involved early.`,
        },
      ],
    },
    {
      title: 'Documentation and Resource-Limited Practice',
      content: `A measurement that is not recorded did not happen, and a measurement recorded without context is easily misread. Good documentation is concise, dated, timed, signed with name and designation, uses standard units and abbreviations, and includes diagrams where these are clearer than words. Measurements made by others, such as the nurse's chart or the anaesthetist's record, should be read, checked when surprising and acknowledged in the plan.`,
      subsections: [
        {
          title: 'Writing the Examination Note',
          content: `A useful structure for the surgical examination note is:

1. General condition and end-of-bed impression, including the early warning score
2. Vital signs with time, including the pain score and urine output
3. General examination findings: pallor, jaundice, cyanosis, clubbing, nodes, oedema, hydration
4. Systematic regional examination, with every lump, wound or abnormality measured and located by landmarks
5. A labelled diagram for lumps, wounds, burns and tenderness
6. A summary of the key positive and negative findings
7. An impression or differential diagnosis, and a plan with the time of the next review

When handing over or escalating, use a structured format such as SBAR (Situation, Background, Assessment, Recommendation) and give numbers, not adjectives: "NEWS2 of 7, respiratory rate 28, SpO2 91% on 4 L of oxygen, heart rate 124, systolic 92, new confusion, day four after an anterior resection", not "the patient is not looking good".`,
        },
        {
          title: 'When Equipment Is Scarce',
          content: `Many Nigerian and West African hospitals face shortages of working equipment, irregular power supply and high patient-to-staff ratios. Good mensuration remains possible:

- **Calibrate what you have:** check the ward scales against a known weight and the aneroid sphygmomanometer against a mercury or validated device at intervals; label equipment with the date of checking.
- **Own a tape measure:** a non-stretch tape and a ruler cost little and allow measurement of lumps, wounds, limbs, girth, MUAC and fundal height.
- **Use clinical scores that need no equipment:** respiratory rate, heart rate, AVPU, GCS, capillary refill and pain scores need only a watch and a disciplined examiner.
- **Improvise safely:** a fluid balance chart can be kept on paper at the bedside; urine can be measured with a calibrated jug if a urometer is unavailable; wound tracings can be made on a sterile transparent glove packet or film.
- **Prioritise frequency for the sickest:** when nurses are few, agree which patients need hourly observations and which need four-hourly, and escalate the plan rather than letting observations lapse.
- **Watch the power and battery:** pulse oximeters and automated cuffs fail when batteries are flat, so keep a manual sphygmomanometer and stethoscope as backup.
- **Teach the family:** relatives often stay with patients; they can be taught to record oral intake and report new confusion, bleeding or breathlessness, while clinical judgement remains with staff.`,
        },
        {
          title: 'Learning the Skills',
          content: `Clinical examination is learnt by repetition with feedback. Examine every patient you clerk fully, compare your findings with those of a senior, and check your measurements against imaging and operative findings: palpate the spleen and then look at the ultrasound report; estimate the burn area and then compare it with the burn unit chart; measure the lump and then read the histology report's dimensions. This loop of measure, compare and correct is how examination becomes reliable. Surgical examinations in medical school and in the postgraduate colleges reward a systematic, measured description delivered confidently, followed by a sensible differential diagnosis.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Clinical mensuration turns bedside impressions into numbers that can be compared over time, shared with colleagues and used to plan treatment.',
    'Standardise every measurement: same position, landmarks, instrument and, for serial readings, the same observer where possible.',
    'Count the respiratory rate for at least 30 seconds; a raised rate is the most sensitive and most neglected sign of deterioration.',
    'A blood pressure cuff whose bladder encircles less than about 80% of the arm overestimates the pressure; choose the cuff by measuring the arm.',
    'Pulse oximetry can overestimate oxygen saturation in darker skin; check an arterial blood gas when the clinical picture does not fit the reading.',
    'NEWS2 aggregates vital signs into a score with defined responses: 5–6 requires urgent clinical review and 7 or more an emergency response.',
    'Report the Glasgow Coma Scale by its components (for example E2 V3 M5), not only as a total.',
    'Weigh and measure every surgical patient; BMI, percentage weight loss and MUAC identify malnutrition, which predicts complications.',
    'Describe lumps and ulcers with a structured scheme and measure them in centimetres from fixed bony landmarks; the ulcer edge often suggests the diagnosis.',
    'Use the higher brachial pressure as the denominator of the ABPI; values above about 1.3–1.4 indicate incompressible vessels, not good perfusion.',
    'Measure burn area carefully with the Lund–Browder chart, especially in children; any fluid formula is a starting point titrated to urine output.',
    'Adult postoperative urine output should be at least 0.5 mL/kg/h; in oliguria, check the catheter and the circulation before considering other measures.',
    'Children, older adults and pregnant women have different normal values and may hide serious illness behind apparently normal vital signs.',
  ],
  examTips: [
    'In a lump or ulcer case, begin with site, size in two dimensions and position relative to bony landmarks; examiners notice when a candidate measures rather than guesses.',
    'For any scrotal swelling, state whether you can get above it, whether the testis is separately palpable and whether it transilluminates; these three answers usually make the diagnosis.',
    'When asked to calculate an ABPI, say aloud that you use the higher of the two brachial pressures and the higher ankle pressure for each leg.',
    'Know the rule of nines for adults and why it fails in children, and state that the resuscitation volume is timed from the burn, not from arrival.',
    'Give the GCS in components and know the descriptors for each motor score; misgrading localising and normal flexion is a common error.',
    'Distinguish true from apparent limb shortening clearly, and name the landmarks used for each measurement.',
    'In viva questions on postoperative oliguria, the expected first steps are to check catheter patency and assess volume status, not to give furosemide.',
  ],
  clinicalPearls: [
    'If the observations and the patient disagree, believe the patient and repeat the observations yourself.',
    'A patient who is breathing fast and cannot finish a sentence is sick, whatever the SpO2 says.',
    'In dark skin, look for pallor in the conjunctiva and palmar creases and for cyanosis in the tongue, not the fingers.',
    'A blocked catheter is the commonest cause of sudden anuria on a surgical ward; flush it before you panic.',
    'A spleen has a notch and you cannot get above it; a kidney is ballotable and you can get above it.',
    'An old burn scar that ulcerates and will not heal is a Marjolin\'s ulcer until a biopsy from its edge says otherwise.',
    'Mark the edge of spreading cellulitis with a skin pen and the time; the next examiner will know at a glance whether it is advancing.',
    'In an older adult on a beta-blocker, a heart rate of 70 does not exclude haemorrhage.',
  ],
  commonMistakes: [
    'Recording sizes as "small", "large" or "the size of an orange" instead of measuring in centimetres.',
    'Using a standard adult cuff on an obese arm and treating the resulting falsely high blood pressure.',
    'Counting the respiratory rate for 10–15 seconds, or writing a default value of 18 without counting.',
    'Overestimating burn area by including erythema or by using the adult rule of nines in a small child, leading to fluid overload.',
    'Timing the first half of the resuscitation volume from arrival at hospital rather than from the time of the burn.',
    'Using the lower brachial pressure to calculate the ABPI, or accepting a high ABPI in a diabetic as proof of normal perfusion.',
    'Failing to weigh patients and then dosing drugs and fluids on guessed weights.',
    'Giving diuretics for postoperative oliguria without first excluding a blocked catheter and hypovolaemia.',
    'Omitting the hernial orifices, external genitalia or a comparison with the opposite limb because of incomplete exposure.',
  ],
  references: [
    'Bickley LS, Szilagyi PG, Hoffman RM, Soriano RP. Bates\' Guide to Physical Examination and History Taking. 13th ed. Philadelphia: Wolters Kluwer; 2021.',
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Burnand KG, Black J, Corbett SA, Thomas WEG. Browse\'s Introduction to the Symptoms and Signs of Surgical Disease. 5th ed. Boca Raton: CRC Press; 2014.',
    'Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. Updated report of a working party. London: RCP; 2017.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.',
    'Muntner P, Shimbo D, Carey RM, et al. Measurement of blood pressure in humans: a scientific statement from the American Heart Association. Hypertension. 2019;73(5):e35–e66.',
    'Sjoding MW, Dickson RP, Iwashyna TJ, Gay SE, Valley TS. Racial bias in pulse oximetry measurement. N Engl J Med. 2020;383(25):2477–2478.',
    'Aboyans V, Criqui MH, Abraham P, et al. Measurement and interpretation of the ankle-brachial index: a scientific statement from the American Heart Association. Circulation. 2012;126(24):2890–2909.',
    'Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227–1235.',
    'WHO Multicentre Growth Reference Study Group. WHO Child Growth Standards: length/height-for-age, weight-for-age, weight-for-length, weight-for-height and body mass index-for-age. Geneva: World Health Organization; 2006.',
    'Elia M, editor. The \'MUST\' Report: Nutritional screening of adults, a multidisciplinary responsibility. Redditch: Malnutrition Advisory Group, BAPEN; 2003.',
    'Advanced Life Support Group. Advanced Paediatric Life Support: A Practical Approach to Emergencies. 6th ed. Chichester: Wiley-Blackwell; 2016.',
    'Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.',
    'Rockwood K, Song X, MacKnight C, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ. 2005;173(5):489–495.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old woman with a BMI of 41 kg/m² is seen in the surgical outpatient clinic before a cholecystectomy. Her mid-arm circumference is 42 cm. The nurse has recorded a blood pressure of 168/102 mmHg using the standard adult cuff, which was the only cuff in the room. She has no previous history of hypertension. What is the most appropriate next step?',
      options: [
        'Start an antihypertensive and postpone surgery until the pressure is controlled',
        'Repeat the measurement with a cuff whose bladder encircles about 80% of the arm',
        'Repeat the measurement with the same cuff on the forearm and accept the lower value',
        'Accept the reading because oscillometric devices correct for arm size',
        'Refer for ambulatory monitoring before any repeat measurement in clinic',
      ],
      correctAnswer: 1,
      explanation: 'A cuff that is too small for the arm overestimates blood pressure, often by a clinically important margin, and this is a common error in obese patients. The bladder should encircle about 80% of the arm circumference, so a large adult or thigh cuff is needed. Treating or postponing on an artefactual reading is wrong. A forearm reading is not interchangeable with brachial pressure. Automated devices do not correct for cuff size. Ambulatory monitoring may be useful later, but only after a correctly measured clinic reading.',
    },
    {
      id: 'q2',
      question: 'A 58-year-old man is on the ward on the second day after a laparotomy for perforated peptic ulcer. He is alert and breathing room air. His observations are: respiratory rate 24 per minute, SpO2 93%, blood pressure 105/70 mmHg, pulse 115 per minute and temperature 38.4 °C. What is his NEWS2 score and the appropriate response?',
      options: [
        'Score 4; continue routine four-hourly observations',
        'Score 5; urgent review by the ward nurse in charge only',
        'Score 6; urgent review within the next ward round',
        'Score 8; emergency assessment by a team with critical care competence',
        'Score 10; immediate cardiopulmonary resuscitation call',
      ],
      correctAnswer: 3,
      explanation: 'Respiratory rate 24 scores 2, SpO2 93% on scale 1 scores 2, air scores 0, systolic 105 scores 1, pulse 115 scores 2, alert scores 0 and temperature 38.4 scores 1, giving 8. A score of 7 or more is high risk and needs an emergency response from a clinician or team with critical care skills. The lower scores result from omitting parameters. Waiting for the next ward round is unsafe. He has a pulse and is breathing, so a cardiac arrest call is not appropriate, although he may be developing septic shock.',
    },
    {
      id: 'q3',
      question: 'A 62-year-old Nigerian man with dark skin is breathless two days after an emergency laparotomy. His respiratory rate is 30 per minute, he is using accessory muscles and he is drowsy, but the pulse oximeter on his finger reads 95% on 4 L/min of oxygen with a good waveform. What is the most appropriate next investigation?',
      options: [
        'Arterial blood gas analysis',
        'Repeat pulse oximetry on the earlobe',
        'Chest radiograph only, since the saturation is satisfactory',
        'Peak expiratory flow measurement',
        'Repeat the oximetry after removing the oxygen for 10 minutes',
      ],
      correctAnswer: 0,
      explanation: 'Pulse oximeters can overestimate arterial saturation in patients with darker skin, and oximetry says nothing about carbon dioxide retention. This man is tachypnoeic, using accessory muscles and drowsy, so the clinical picture overrides a reassuring number. An arterial blood gas measures oxygen and carbon dioxide tensions and acid–base status directly. Changing the probe site does not remove the bias. A chest radiograph is useful but not instead of the gas. Removing oxygen from a deteriorating patient is dangerous.',
    },
    {
      id: 'q4',
      question: 'A 70 kg man sustains flame burns to the whole anterior trunk and the whole right upper limb, all partial thickness. He reaches hospital two hours after the injury. Your unit uses the ATLS 10th edition rate. How much crystalloid should he receive in the period up to eight hours after the burn?',
      options: [
        '1,890 mL over the eight hours after arrival',
        '3,780 mL over the eight hours after the burn',
        '945 mL over the eight hours after the burn',
        '7,560 mL over the 24 hours after the burn',
        '1,890 mL, timed from the burn, so it must be given over the six hours after arrival',
      ],
      correctAnswer: 4,
      explanation: 'The burn is 18% plus 9%, or 27% TBSA. ATLS gives 2 × 70 × 27 = 3,780 mL in 24 hours for an adult thermal burn, half (1,890 mL) in the first 8 hours from the time of the burn. Because two hours have passed, that volume is given over the remaining six hours, then titrated to urine output. Timing from arrival is a common error. 3,780 mL is the full 24-hour volume. 945 mL halves the correct figure again. 7,560 mL is the historical Parkland 4 mL figure, now replaced by ATLS 2 mL for adult thermal burns.',
    },
    {
      id: 'q5',
      question: 'A 48-year-old farmer has had an ulcer on the scar of a childhood flame burn on his right leg for 14 months. It bleeds on contact, has a raised everted edge and an indurated base, and there are firm enlarged inguinal lymph nodes on the same side. What is the most appropriate next step?',
      options: [
        'Swab for culture and start a prolonged course of antibiotics',
        'Apply four-layer compression bandaging after measuring the ABPI',
        'Incisional biopsy from the edge, including a margin of normal skin',
        'Split-skin grafting of the ulcer after debridement',
        'Fine-needle aspiration of the ulcer floor',
      ],
      correctAnswer: 2,
      explanation: 'A chronic ulcer in an old burn scar with an everted edge, contact bleeding and regional lymphadenopathy is a Marjolin\'s ulcer, a squamous cell carcinoma, until proved otherwise. The diagnosis is made by biopsy from the edge, where viable tumour meets normal skin. Antibiotics and compression treat other ulcers and delay diagnosis. Grafting an unbiopsied malignancy is inappropriate. Sampling the floor often yields only necrotic slough and inflammatory cells, giving a false negative.',
    },
    {
      id: 'q6',
      question: 'On the fifth day after a hip hemiarthroplasty, a 76-year-old woman complains that her left calf feels tight. You want to quantify the swelling in a way that can be used in the Wells score and repeated by others. How should you measure it?',
      options: [
        'Measure both calves with a tape 10 cm below the tibial tuberosity and compare',
        'Measure the left calf at its widest point and compare with the previous day',
        'Measure both ankles just above the malleoli',
        'Estimate the swelling visually and grade it as mild, moderate or severe',
        'Measure both thighs 15 cm above the patella',
      ],
      correctAnswer: 0,
      explanation: 'In the Wells score for deep vein thrombosis, calf swelling counts when the circumference is more than 3 cm greater than the asymptomatic side, measured 10 cm below the tibial tuberosity. Using a fixed bony landmark on both legs allows reproducible comparison. The widest point varies between observers and positions. Ankle swelling is common after surgery and less specific. Visual grading is not reproducible. Thigh measurement is not the Wells criterion, although whole-leg swelling scores separately.',
    },
    {
      id: 'q7',
      question: 'A 66-year-old smoker has a non-healing ulcer on the right great toe. Doppler systolic pressures are: right brachial 140 mmHg, left brachial 120 mmHg, right dorsalis pedis 50 mmHg and right posterior tibial 63 mmHg. What is the right ABPI and its interpretation?',
      options: [
        '0.36; severe ischaemia, using the dorsalis pedis value',
        '0.53; moderate disease, using the left brachial value',
        '0.45; severe disease needing urgent vascular assessment',
        '0.90; borderline result',
        '1.12; normal perfusion',
      ],
      correctAnswer: 2,
      explanation: 'The ABPI uses the higher ankle pressure for that leg (63 mmHg) divided by the higher brachial pressure (140 mmHg), giving 0.45. A value below 0.5 indicates severe arterial disease, consistent with tissue loss, and needs urgent vascular assessment; compression is contraindicated. Using the lower ankle pressure gives 0.36, and using the lower brachial pressure gives 0.53, both methodological errors. The other values do not arise from these figures and would wrongly reassure.',
    },
    {
      id: 'q8',
      question: 'A 59-year-old man with long-standing type 2 diabetes and chronic kidney disease has a painful ulcer on the heel. His foot is cool and the pedal pulses are impalpable, but the ABPI on that side is 1.6. What is the best interpretation and next step?',
      options: [
        'Perfusion is excellent; apply full compression bandaging',
        'The result shows venous disease; elevate the leg',
        'The result is normal, so the ulcer is neuropathic and needs offloading only',
        'Repeat the ABPI with a larger ankle cuff and accept the second result',
        'The arteries are likely incompressible; measure toe pressures or analyse Doppler waveforms',
      ],
      correctAnswer: 4,
      explanation: 'An ABPI above about 1.3–1.4 usually means the tibial arteries are calcified and cannot be compressed by the cuff, which is common in diabetes and chronic kidney disease. Such a value is unreliable and may hide severe ischaemia, as the cool foot and absent pulses suggest here. Toe pressures, toe–brachial index or Doppler waveform analysis are needed. Applying compression could cause necrosis. Calling the result normal or venous ignores the clinical signs. A different cuff will not overcome calcification.',
    },
    {
      id: 'q9',
      question: 'A 35-year-old man walks with a limp after a hip infection in childhood. With the pelvis squared, the distance from each anterior superior iliac spine to the medial malleolus is 88 cm on both sides. The distance from the umbilicus to the medial malleolus is 92 cm on the right and 96 cm on the left. What does this most likely indicate?',
      options: [
        'True shortening of the right femur',
        'Pelvic tilt from a fixed deformity, such as an adduction contracture of the right hip',
        'True shortening of the right tibia',
        'Measurement error, since apparent lengths should always equal true lengths',
        'Lengthening of the left femur from overgrowth',
      ],
      correctAnswer: 1,
      explanation: 'True length (anterior superior iliac spine to medial malleolus) is equal, so there is no loss of bone length. Apparent length, measured from a midline point, is shorter on the right, which occurs when the pelvis is tilted by a fixed deformity: a fixed adduction deformity of the right hip raises the right side of the pelvis. True shortening of the femur or tibia would reduce the true length. Apparent and true lengths differ whenever the pelvis is not square, so this is not simply error.',
    },
    {
      id: 'q10',
      question: 'A 27-year-old motorcyclist is brought in after a crash. His eyes open only when you apply pressure to his nail bed, he says random words that make no sense in context, and when you press on the supraorbital notch he brings his hand up above his chin towards the stimulus. How should you record his Glasgow Coma Scale?',
      options: [
        'E2 V2 M5, total 9',
        'E2 V3 M4, total 9',
        'E3 V3 M5, total 11',
        'E2 V3 M5, total 10',
        'E2 V4 M5, total 11',
      ],
      correctAnswer: 3,
      explanation: 'Eye opening only to pressure scores 2. Inappropriate words, recognisable but not conversational, score 3; incomprehensible sounds would score 2 and confused conversation 4. Moving the hand towards a central stimulus is localising, which scores 5; normal flexion (withdrawal) scores 4. The correct record is E2 V3 M5, total 10. Reporting the components matters because different combinations give the same total, as two of the distractors show.',
    },
    {
      id: 'q11',
      question: 'An 18-month-old boy is listed for elective repair of an inguinal hernia. In the preoperative clinic he looks thin, has no oedema, and his left mid-upper arm circumference is 11.0 cm. What is the most appropriate interpretation and plan?',
      options: [
        'Normal for age; proceed with surgery as planned',
        'Moderate acute malnutrition; proceed but add oral supplements afterwards',
        'Stunting; proceed because height-for-age does not affect surgery',
        'Overweight for age; advise dietary review',
        'Severe acute malnutrition; assess for complications and start therapeutic feeding, deferring elective surgery',
      ],
      correctAnswer: 4,
      explanation: 'For children aged 6–59 months, a MUAC below 11.5 cm indicates severe acute malnutrition, which increases the risk of infection, poor healing and anaesthetic complications. Elective surgery should be deferred while he is assessed for complications and treated with therapeutic feeding, unless the hernia becomes incarcerated. Moderate acute malnutrition corresponds to 11.5–12.5 cm. MUAC does not measure stunting, which is low height-for-age. He is clearly not overweight.',
    },
    {
      id: 'q12',
      question: 'A 2-year-old girl is brought to the emergency room with severe dehydration from vomiting. The scales are broken and she cannot be weighed. Using the APLS formula for children aged 1–5 years, what is her estimated weight?',
      options: [
        '12 kg',
        '8 kg',
        '16 kg',
        '20 kg',
        '6 kg',
      ],
      correctAnswer: 0,
      explanation: 'The APLS formula for children aged 1–5 years is (2 × age in years) + 8, giving 12 kg for a 2-year-old. The older single formula, (age + 4) × 2, also gives 12 kg. 8 kg underestimates, 16 kg and 20 kg overestimate, and 6 kg would be expected in a young infant. All formulas tend to overestimate weight in malnourished children, so she should be weighed as soon as working scales are available and doses rechecked.',
    },
    {
      id: 'q13',
      question: 'A 30-year-old man has a large mass in the left upper quadrant. Which combination of findings most strongly suggests that it is the spleen rather than the left kidney?',
      options: [
        'It is ballotable and resonant to percussion over its anterior surface',
        'You can get above it and it moves vertically downwards with inspiration',
        'It is tender in the renal angle and fills the loin',
        'You cannot get above it, it has a notch and it moves diagonally towards the right iliac fossa',
        'It transilluminates and fluctuates',
      ],
      correctAnswer: 3,
      explanation: 'The spleen enlarges from under the left costal margin, so you cannot get above it; it has a palpable notch on its medial border, is dull to percussion and moves diagonally towards the right iliac fossa on inspiration. A kidney is ballotable, resonant anteriorly because colon lies in front of it, fills the loin, moves vertically and allows you to get above it. Transillumination and fluctuation describe superficial fluid-filled lumps, not intra-abdominal organs.',
    },
    {
      id: 'q14',
      question: 'A 64-year-old woman has a tender, irreducible groin lump that appeared 12 hours ago and she has been vomiting. On examination the neck of the lump lies below and lateral to the pubic tubercle. What is the most likely diagnosis?',
      options: [
        'Incarcerated direct inguinal hernia',
        'Incarcerated indirect inguinal hernia',
        'Strangulated femoral hernia',
        'Saphena varix',
        'Inguinal lymphadenitis',
      ],
      correctAnswer: 2,
      explanation: 'A hernia whose neck lies below and lateral to the pubic tubercle is femoral; inguinal hernias lie above and medial to it. Femoral hernias are more common in women, have a narrow rigid neck and frequently strangulate, which fits the tender irreducible lump with vomiting. A saphena varix is soft, compressible and has a cough thrill, disappearing on lying. Lymphadenitis can be tender but does not cause obstruction and usually has a source of infection.',
    },
    {
      id: 'q15',
      question: 'A 40-year-old man has a painless scrotal swelling for one year. You can get above it, the testis cannot be felt separately, and the swelling transilluminates brightly. What is the most likely diagnosis?',
      options: [
        'Epididymal cyst',
        'Vaginal hydrocele',
        'Indirect inguinoscrotal hernia',
        'Testicular tumour',
        'Varicocele',
      ],
      correctAnswer: 1,
      explanation: 'Being able to get above the swelling places it within the scrotum rather than descending from the abdomen, which excludes an inguinoscrotal hernia. A vaginal hydrocele surrounds the testis, so the testis is not separately palpable, and it transilluminates brightly. An epididymal cyst also transilluminates but lies separately above and behind a palpable testis. A tumour is solid and does not transilluminate. A varicocele feels like a bag of worms and empties on lying.',
    },
    {
      id: 'q16',
      question: 'A 72-year-old hypertensive man has a pulsatile mass just above and to the left of the umbilicus. You want to know whether the pulsation is expansile. Which finding confirms expansile pulsation?',
      options: [
        'The mass becomes less obvious when he lifts his head off the pillow',
        'Both fingers are lifted upwards together in time with the pulse',
        'Fingers placed on either side of the mass are pushed apart with each beat',
        'A bruit is heard over the mass with the stethoscope',
        'The mass moves downwards with inspiration',
      ],
      correctAnswer: 2,
      explanation: 'In expansile pulsation, the mass itself enlarges with each beat, so fingers placed on either side are pushed apart; this suggests an abdominal aortic aneurysm. When both fingers move in the same direction, the pulsation is transmitted from an underlying artery, as with a mass lying over a normal aorta. A bruit indicates turbulent flow but not expansion. Head lifting tests whether a mass is in the abdominal wall. Movement with respiration suggests a mass attached to the liver, spleen or kidney.',
    },
    {
      id: 'q17',
      question: 'A 70 kg man has had a right hemicolectomy. Over the last three hours his catheter has drained 20 mL, 18 mL and 15 mL. His pulse is 104 per minute, blood pressure 110/68 mmHg and his peripheries are cool. What is the most appropriate first action?',
      options: [
        'Check catheter patency and assess his volume status at the bedside',
        'Give intravenous furosemide 40 mg',
        'Request an urgent renal ultrasound',
        'Increase his maintenance fluid rate and review at the next ward round',
        'Remove the catheter and allow him to void naturally',
      ],
      correctAnswer: 0,
      explanation: 'His target urine output is at least 0.5 mL/kg/h, or 35 mL/h, so he is oliguric. The first step is to exclude a blocked catheter by flushing it or palpating the bladder, and to assess the circulation: tachycardia and cool peripheries suggest hypovolaemia, which calls for a fluid challenge and reassessment. Furosemide in a dry patient worsens hypovolaemia. Ultrasound may come later. Waiting for the ward round is unsafe, and removing the catheter loses the ability to monitor hourly output.',
    },
    {
      id: 'q18',
      question: 'An 80-year-old woman on bisoprolol for hypertension falls and fractures her pelvis. In the emergency room her pulse is 72 per minute and her blood pressure is 112/70 mmHg. Her clinic records show a usual blood pressure of about 165/95 mmHg. What is the best interpretation?',
      options: [
        'Her vital signs are normal and exclude significant bleeding',
        'She may have significant blood loss masked by beta-blockade and pre-existing hypertension',
        'The low blood pressure is due to her antihypertensive and can be ignored',
        'A pulse of 72 rules out class III haemorrhage',
        'She needs only analgesia and four-hourly observations',
      ],
      correctAnswer: 1,
      explanation: 'Pelvic fractures can bleed heavily. Beta-blockers blunt the tachycardic response to blood loss, and in a patient whose usual systolic pressure is 165 mmHg, a reading of 112 mmHg is a large fall and may represent relative hypotension. She needs careful assessment for haemorrhage, close monitoring and early senior involvement. A normal-looking pulse does not exclude major blood loss in this group, so calling the signs normal, blaming the drug or offering routine observations would be unsafe.',
    },
    {
      id: 'q19',
      question: 'A woman at 32 weeks of gestation is brought in after a road traffic crash. She is lying flat on a spinal board, pale and sweaty, with a pulse of 118 per minute and blood pressure of 86/50 mmHg. What is the most appropriate immediate action, alongside the primary survey?',
      options: [
        'Raise the foot of the trolley to increase venous return',
        'Arrange an immediate ultrasound scan of the fetus before any treatment',
        'Delay fluids because her blood volume is increased in pregnancy',
        'Give a vasopressor to restore her blood pressure',
        'Displace the uterus to the left manually or tilt the board to the left while resuscitating',
      ],
      correctAnswer: 4,
      explanation: 'After about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return and worsening hypotension. Manual uterine displacement to the left or tilting the spinal board to the left relieves this and is part of resuscitation, while bleeding is sought and treated. Raising the legs does not relieve caval compression. Fetal assessment matters but follows maternal resuscitation. Her increased blood volume means she may already have lost a lot, so fluids should not be delayed. Vasopressors are not first-line in haemorrhage.',
    },
    {
      id: 'q20',
      question: 'Two house officers measure a chronic leg ulcer on the same morning. One records 6.5 × 4 cm and the other 5 × 3 cm. The consultant wants measurements that can be compared week by week to judge healing. Which approach best improves reliability?',
      options: [
        'Average the two measurements and use that as the baseline',
        'Ask each officer to measure on alternate weeks',
        'Rely on the patient\'s report of whether the ulcer is getting smaller',
        'Use a standard method: same position, longest length and perpendicular width, same ruler, a photograph with a scale, and ideally the same observer',
        'Measure only the depth, since length and width are unreliable',
      ],
      correctAnswer: 3,
      explanation: 'Inter-observer variation is a major source of measurement error. Reliability improves when the method is standardised: the same patient position, agreed axes (longest length and perpendicular width), the same instrument, a dated photograph with a scale and, where possible, the same observer. Averaging two inconsistent methods does not remove the error. Alternating observers increases variation. Patient impressions are useful but not a measurement. Depth alone misses most of the information about healing.',
    },
    {
      id: 'q21',
      question: 'A 25-year-old Nigerian woman with dark skin presents with fatigue and heavy menstrual bleeding before an elective operation. You want to assess her clinically for anaemia before the blood results return. Where is pallor most reliably detected?',
      options: [
        'The skin of the forearm',
        'The skin of the face and cheeks',
        'The dorsum of the hands',
        'The lower palpebral conjunctiva and the palmar creases',
        'The soles of the feet after standing',
      ],
      correctAnswer: 3,
      explanation: 'In darker skin, pallor is seen best where pigment is least: the lower palpebral conjunctiva, the palmar creases, the nail beds and the tongue. Pale palmar creases suggest marked anaemia. Forearm, facial and hand skin are heavily pigmented, so pallor is hard to see there. The soles are thick and their colour varies with pressure and standing. Clinical pallor is only an estimate; the haemoglobin concentration must still be measured before surgery.',
    },
    {
      id: 'q22',
      question: 'Eighteen hours after an uncomplicated open inguinal hernia repair under spinal anaesthesia, a 50-year-old man has a temperature of 38.1 °C. He is comfortable, his pulse is 88 per minute, his wound is clean and his chest is clear. What is the most appropriate action?',
      options: [
        'Start intravenous broad-spectrum antibiotics immediately',
        'Examine the wound, chest, cannula sites and calves, encourage mobilisation, and observe without antibiotics',
        'Remove the sutures to drain any collection',
        'Request an urgent CT scan of the abdomen and pelvis',
        'Give treatment for malaria without testing',
      ],
      correctAnswer: 1,
      explanation: 'Low-grade fever in the first 24–48 hours after surgery is commonly due to the inflammatory response to tissue injury. With normal other signs and a clean wound, the right approach is a focused search for a source (wound, chest, cannula, calves, urine), mobilisation and observation rather than reflex antibiotics. Removing sutures without signs of collection is harmful. CT is not indicated. Malaria is common in Nigeria and should be tested for if fever persists, not treated blindly.',
    },
    {
      id: 'q23',
      question: 'A venous leg ulcer measured 6 cm long and 4 cm wide at the start of compression therapy. Four weeks later it measures 4 cm by 3 cm, using the same method and the same observer. Using length multiplied by width, what is the percentage reduction in area?',
      options: [
        '25%',
        '33%',
        '40%',
        '45%',
        '50%',
      ],
      correctAnswer: 4,
      explanation: 'The initial area is 6 × 4 = 24 cm² and the later area is 4 × 3 = 12 cm², a reduction of 12 cm², which is 50% of the starting area. A reduction of this size over four weeks suggests the ulcer is on track to heal. 33% is the reduction in length alone and 25% the reduction in width alone, common errors when one dimension is used. Length multiplied by width overestimates the true area of an irregular ulcer, but used consistently it tracks change.',
    },
    {
      id: 'q24',
      question: 'A 4-year-old boy is carried into the emergency room on a cold, rainy morning after a minor fall. He is alert and playful, with a heart rate of 110 per minute and normal breathing. His capillary refill time is 4 seconds at the fingertip but 2 seconds over the sternum. What is the best interpretation?',
      options: [
        'Peripheral vasoconstriction from cold; warm him, recheck and interpret with other signs',
        'Compensated hypovolaemic shock needing an immediate fluid bolus',
        'Septic shock needing antibiotics within one hour',
        'Heart failure requiring diuretics',
        'Hypothermia requiring active external rewarming in intensive care',
      ],
      correctAnswer: 0,
      explanation: 'Capillary refill time is strongly affected by ambient temperature. Prolonged peripheral refill with normal central refill in a cold, alert child with a normal heart rate for age (95–140 at 2–5 years) suggests peripheral vasoconstriction from cold. He should be warmed and reassessed, with refill interpreted alongside other signs. Nothing else suggests hypovolaemia, sepsis or heart failure. A cold peripheral refill does not mean significant hypothermia, which would be confirmed by measuring core temperature.',
    },
    {
      id: 'q25',
      question: 'A 52-year-old woman awaiting a ventral hernia repair is 1.60 m tall and weighs 90 kg. What is her body mass index and WHO category?',
      options: [
        '28.1 kg/m²; overweight',
        '31.6 kg/m²; obesity class I',
        '35.2 kg/m²; obesity class II',
        '40.5 kg/m²; obesity class III',
        '56.3 kg/m²; obesity class III',
      ],
      correctAnswer: 2,
      explanation: 'BMI is weight in kilograms divided by height in metres squared: 90 ÷ (1.60 × 1.60) = 90 ÷ 2.56 = 35.2 kg/m², which falls in obesity class II (35.0–39.9). The figure 56.3 results from dividing by height without squaring it. The other values arise from arithmetic slips and would misclassify her risk. Obesity is a modifiable risk factor for hernia recurrence and wound complications, so weight loss before elective repair is often advised.',
    },
  ],
};

export default article;
