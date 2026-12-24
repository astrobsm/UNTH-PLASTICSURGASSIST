import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Cardiac Tamponade: Recognition and Emergency Management`,

  overview: `Cardiac tamponade is one of the few conditions in surgery in which a patient can be dying in front of you from a problem that a needle, a small incision or a few minutes of operating will reverse completely. A young man stabbed in the chest who arrives pale, restless and hypotensive may have nothing more than a small wound in his right ventricle and a few hundred millilitres of blood trapped around his heart. If the tamponade is recognised and released, he walks out of hospital. If he is given litres of fluid, sent for a chest X-ray, intubated in a hurry or simply watched, he arrests. The same physiology, unfolding more slowly, kills the woman with an enlarging tuberculous effusion on a medical ward, the elderly man whose heart ruptures after a myocardial infarction, and the child whose central venous catheter has eroded through the right atrium.

This lecture builds the subject from first principles for the student on the Surgery 2 posting (general and emergency surgery) and adds the depth that a house officer and junior resident need for safe emergency work and for the WACS and NPMCN Part I examinations. It starts with definitions, history and the size of the problem, then revises the applied anatomy of the pericardium and the physiology that explains every sign of tamponade: the pericardial pressure–volume curve, ventricular interdependence and the mechanism of pulsus paradoxus. It sets out the causes and classifications, the clinical features and their real value, the investigations (with particular emphasis on bedside ultrasound, which has transformed the diagnosis), and the differential diagnosis of the shocked patient with distended neck veins.

The second half is about action. It sets out step by step resuscitation and decision algorithms for traumatic and medical tamponade, the technique and pitfalls of pericardiocentesis, the operative principles of the subxiphoid pericardial window, median sternotomy, anterolateral thoracotomy and resuscitative (emergency department) thoracotomy, and the repair of cardiac wounds. It then covers the important medical causes that a surgeon is often called to drain, particularly tuberculous pericarditis, which dominates large effusions in sub-Saharan Africa, malignant, uraemic, purulent and post-operative effusions, and haemopericardium from aortic dissection, where the usual rules are reversed. It closes with complications, prognosis, special groups (children, the elderly and pregnant women) and how to practise safely where echocardiography, a cardiothoracic surgeon and a blood bank may not be immediately available. The recommendations follow standard surgical and trauma textbooks, the Advanced Trauma Life Support programme, the European Society of Cardiology guidelines on pericardial diseases and the guideline of the Eastern Association for the Surgery of Trauma on emergency department thoracotomy. Where guidelines differ, the lecture says so.`,

  learningObjectives: [
    `Define cardiac tamponade and distinguish it from pericardial effusion, haemopericardium and constrictive pericarditis`,
    `Explain the pericardial pressure–volume relationship, ventricular interdependence and the mechanisms of pulsus paradoxus and Kussmaul sign`,
    `List the traumatic, iatrogenic and medical causes of tamponade, including the causes most relevant to Nigeria and sub-Saharan Africa`,
    `Recognise the clinical features of tamponade, measure pulsus paradoxus correctly and state the limitations of Beck triad`,
    `Interpret the ECG, chest radiograph, eFAST and echocardiographic findings of tamponade and use them to guide management`,
    `Differentiate tamponade from tension pneumothorax, massive pulmonary embolism, right ventricular infarction and other causes of obstructive shock`,
    `Outline a step by step resuscitation and decision algorithm for traumatic and for medical tamponade, including the hazards of positive pressure ventilation`,
    `Describe the indications, technique and complications of pericardiocentesis, subxiphoid pericardial window, sternotomy and resuscitative thoracotomy`,
    `Plan the investigation and treatment of tuberculous, malignant, uraemic, purulent and post-operative pericardial effusions`,
    `Adapt the management of tamponade to children, the elderly, pregnant women and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, History and Epidemiology`,
      content: `**Cardiac tamponade** is a clinical and haemodynamic syndrome in which the accumulation of fluid, pus, blood, clot or gas in the pericardial space raises the intrapericardial pressure enough to impair filling of the heart, reducing stroke volume and cardiac output. It is a continuum rather than an all-or-none event: as pericardial pressure rises, compensation is first adequate, then marginal, and finally fails with obstructive shock and cardiac arrest.

Several terms must be used precisely, because examiners and colleagues use them precisely.

- **Pericardial effusion**: an increase in the fluid in the pericardial sac above the normal 10–50 mL of serous fluid. An effusion may be haemodynamically trivial or may cause tamponade.
- **Haemopericardium**: blood in the pericardial sac, most often from trauma, cardiac rupture after myocardial infarction, aortic dissection or an iatrogenic perforation.
- **Pyopericardium (purulent pericarditis)**: pus in the pericardial sac.
- **Pneumopericardium**: air in the pericardial sac; rarely, tension pneumopericardium causes tamponade, usually in ventilated neonates or after trauma.
- **Constrictive pericarditis**: a thickened, often calcified, non-compliant pericardium that restricts diastolic filling chronically. It produces some of the same signs but is a different disease with a different treatment.
- **Effusive-constrictive pericarditis**: tamponade physiology from an effusion together with a constricting visceral pericardium, so that filling pressures remain raised after the fluid has been drained.

The concept is old. Richard Lower described the compression of the heart by pericardial fluid in the seventeenth century, and the first pericardial aspirations were reported in the nineteenth century. Claude Beck, an American cardiac surgeon, described two cardiac compression triads in the 1930s; the acute triad of falling arterial pressure, rising venous pressure and a small quiet heart is the one that bears his name. Adolf Kussmaul described pulsus paradoxus and the paradoxical inspiratory rise in venous pressure in the nineteenth century. In the modern era, surgeon-performed ultrasound in the trauma bay, introduced widely in the 1990s, made it possible to detect haemopericardium within a minute of arrival.

**Epidemiology.** There is no reliable population incidence of cardiac tamponade, because it is a complication of many diseases rather than a disease of its own. What is known is the pattern of causes:

- In high-income countries, the commonest causes of medical tamponade are malignancy, iatrogenic perforation during cardiac procedures, post-cardiac surgery effusions, idiopathic or viral pericarditis, and renal failure.
- In sub-Saharan Africa, including Nigeria, **tuberculosis** is the leading cause of large pericardial effusion, and the HIV epidemic has increased its frequency. Many patients present late with large effusions and tamponade.
- **Trauma** is the main surgical cause. Penetrating cardiac injury from stab wounds and gunshot wounds is the classic cause of acute tamponade; blunt cardiac rupture after road traffic crashes and falls is less common and carries a higher mortality, as many victims die at the scene. In Nigerian practice, road traffic crashes, interpersonal violence, armed robbery and communal conflicts produce a steady stream of chest injuries, but published local series are small and do not allow a reliable national estimate.

Most patients with penetrating cardiac injuries never reach hospital alive. Those who do reach hospital often do so because tamponade has, paradoxically, slowed the bleeding from the cardiac wound; they then die of the tamponade itself unless it is relieved. This is the window in which the house officer and the junior resident make the difference.`,
      subsections: [
        {
          title: `Why this topic matters in emergency surgery`,
          content: `Cardiac tamponade is a reversible cause of cardiac arrest: it is one of the "T"s (tension pneumothorax, tamponade, thrombosis, toxins) in the "4 Hs and 4 Ts" of advanced life support. Every doctor who works in an emergency room should be able to recognise it, confirm it with a bedside ultrasound probe, and know who to call and what to prepare. A surgical trainee should in addition understand the indications for, and the steps of, a pericardial window, a sternotomy and a resuscitative thoracotomy, even if a cardiothoracic surgeon will normally perform the definitive repair.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Pericardium`,
      content: `The pericardium is a double-layered sac that encloses the heart and the roots of the great vessels.

- **Fibrous pericardium**: a tough, relatively inelastic outer layer of collagen. Superiorly it blends with the adventitia of the great vessels; inferiorly it is fused with the central tendon of the diaphragm; anteriorly it is attached to the back of the sternum by the superior and inferior sternopericardial ligaments.
- **Serous pericardium**: a thin mesothelial membrane with a **parietal layer**, which lines the fibrous pericardium, and a **visceral layer (epicardium)**, which covers the heart and great vessels. The potential space between them is the **pericardial cavity**.
- **Pericardial sinuses**: the **transverse sinus** lies behind the ascending aorta and pulmonary trunk and in front of the superior vena cava and left atrium; a finger passed through it allows the surgeon to encircle the great arteries for clamping. The **oblique sinus** is a blind recess behind the left atrium, bounded by the pulmonary veins.

The normal pericardial cavity contains about 10–50 mL of a plasma ultrafiltrate that lubricates the moving heart. The parietal pericardium is supplied by the pericardiacophrenic arteries and innervated by the **phrenic nerves**, which run on the lateral surface of the fibrous pericardium on each side, in front of the lung root. This is why pericardial pain may be referred to the shoulder tip and why a surgeon opening the pericardium must open it longitudinally **anterior to the phrenic nerve**.`,
      subsections: [
        {
          title: `Surface anatomy and the precordial danger zone`,
          content: `The heart lies behind the sternum and the left third to sixth costal cartilages, with the right ventricle forming most of the anterior surface, the right atrium the right border, and the left ventricle the apex and most of the left border. This explains why the **right ventricle is the chamber most often injured** by penetrating trauma, followed by the left ventricle, with atrial and multiple chamber injuries less common.

The **precordial danger zone** (the "cardiac box") is the area bounded superiorly by the clavicles, inferiorly by the costal margins and laterally by the midclavicular lines. Any penetrating wound in this area, and any gunshot wound with a trajectory that could cross the mediastinum (for example, entry and exit wounds on opposite sides of the chest, or a transmediastinal path on imaging), must be assumed to involve the heart until proved otherwise. Wounds outside the box, including epigastric, axillary and back wounds, can still injure the heart, so the box guides suspicion rather than excluding injury.`,
        },
        {
          title: `Anatomy for needles and incisions`,
          content: `The **subxiphoid approach** to the pericardium passes below the xiphoid process, through the linea alba or just to the left of the xiphisternal junction, behind the costal margin, and upward through the diaphragmatic attachment to the inferior pericardium. Structures at risk include the left lobe of the liver, the stomach and colon below, the right ventricle (the nearest chamber), the internal thoracic (mammary) vessels laterally, and the coronary arteries on the heart surface.

The **apical approach** enters in the fifth or sixth intercostal space at or just inside the cardiac apex, close to the upper border of the rib to avoid the intercostal neurovascular bundle; it risks the pleura and lung and the left anterior descending artery's apical branches.

The **parasternal approach** in the fifth intercostal space close to the sternal edge risks the internal thoracic artery, which runs about 1–2 cm lateral to the sternal border. For a **left anterolateral thoracotomy**, the incision follows the fifth intercostal space (below the nipple in men, in the inframammary fold in women) from the sternum to the mid-axillary line.`,
        },
      ],
    },
    {
      title: `Physiology and Pathophysiology`,
      content: `Normal intrapericardial pressure is close to pleural pressure: around zero, becoming slightly negative during inspiration. This allows the transmural pressure (intracavitary minus pericardial) to drive filling of the thin-walled atria and right ventricle at low venous pressures.

**The pericardial pressure–volume curve** is the key to understanding tamponade. The curve is flat at first: small increments of fluid produce little rise in pressure, because the pericardium has a small **reserve volume**. Once that reserve is used up, the curve turns steeply upward, and each further small increment produces a large rise in pressure. The shape of the curve depends on the **rate** of accumulation:

- **Rapid accumulation** (trauma, cardiac rupture, iatrogenic perforation): the fibrous pericardium cannot stretch in minutes, so as little as 100–200 mL may cause tamponade.
- **Slow accumulation** (tuberculosis, malignancy, uraemia, hypothyroidism): the pericardium stretches and remodels over weeks, so the curve shifts to the right and effusions of 1–2 litres or more may be tolerated before tamponade appears.

The same steep curve explains a vital practical fact: because the patient is on the steep part of the curve, **removing a small volume (often 20–50 mL) produces a large fall in pericardial pressure and a dramatic improvement** in blood pressure. Conversely, a small further accumulation can tip a compensated patient into arrest.`,
      subsections: [
        {
          title: `From raised pericardial pressure to shock`,
          content: `As pericardial pressure rises, it is transmitted to all four chambers. The sequence is:

1. Pericardial pressure rises and first exceeds the low diastolic pressure of the right atrium and right ventricle, the thinnest-walled and lowest-pressure chambers.
2. Transmural filling pressure falls, so the chambers fill less; right atrial collapse in late diastole and early systole, then right ventricular diastolic collapse, appear on echocardiography.
3. Diastolic pressures in all chambers rise and **equalise** with the pericardial pressure, typically at around 15–20 mmHg in established tamponade.
4. Ventricular filling, stroke volume and cardiac output fall.
5. Compensation follows: sympathetic activation produces tachycardia, peripheral vasoconstriction and increased contractility; the pulse pressure narrows; venous pressure rises to maintain some filling gradient.
6. When compensation is exhausted, coronary perfusion falls, the myocardium becomes ischaemic and bradycardia, pulseless electrical activity (PEA) and cardiac arrest follow.

Tachycardia is the main compensatory mechanism. Drugs or procedures that slow the heart (beta blockers, high-dose opioids, vagal stimulation) or reduce venous return (diuretics, nitrates, vasodilating anaesthetic agents, positive pressure ventilation) can therefore precipitate collapse.`,
        },
        {
          title: `Ventricular interdependence and pulsus paradoxus`,
          content: `Within a fixed pericardial volume, the two ventricles compete for space. During normal inspiration, negative intrathoracic pressure increases venous return to the right heart and slightly reduces left ventricular filling, so systolic pressure falls by a few mmHg (normally less than 10 mmHg).

In tamponade, this interdependence is exaggerated:

- Inspiration increases right ventricular filling, but the right ventricle cannot expand outward against the tense pericardium, so the interventricular septum bulges to the left.
- Left ventricular filling falls further because the pulmonary veins, exposed to negative intrathoracic pressure, pool blood while the pressure in the pericardium does not fall as much.
- Left ventricular stroke volume and systolic pressure fall during inspiration by more than 10 mmHg: this is **pulsus paradoxus**. The name is a misnomer: it is not a paradox but an exaggeration of a normal phenomenon. Kussmaul called it paradoxical because the pulse disappeared at the wrist while the heart was still beating.

Pulsus paradoxus may be **absent** in tamponade when interdependence cannot occur: severe left ventricular dysfunction with high left ventricular diastolic pressure, aortic regurgitation, atrial septal defect, severe right ventricular hypertrophy, regional (loculated) effusions, and positive pressure ventilation. It may be **present without tamponade** in severe asthma and chronic obstructive pulmonary disease, massive pulmonary embolism, tension pneumothorax, hypovolaemic shock and, occasionally, constrictive pericarditis.`,
        },
        {
          title: `Venous signs: the x descent and Kussmaul sign`,
          content: `In tamponade, the jugular venous pressure is raised, and the waveform shows a **preserved x descent with an absent or blunted y descent**, because blood can enter the heart only during ventricular ejection, when the total cardiac volume falls. In constrictive pericarditis, by contrast, early diastolic filling is rapid and then halts abruptly, so the y descent is prominent.

**Kussmaul sign**, a rise (or failure to fall) of the jugular venous pressure on inspiration, is classically a feature of **constrictive pericarditis**, restrictive cardiomyopathy and right ventricular infarction. It is uncommon in pure tamponade, because in tamponade the inspiratory fall in intrathoracic pressure is still transmitted through the fluid to the heart. Seeing a prominent Kussmaul sign should make you think of constriction, effusive-constrictive disease or right ventricular infarction.`,
        },
        {
          title: `Low-pressure and regional tamponade`,
          content: `**Low-pressure tamponade** occurs when the patient is also hypovolaemic (haemorrhage, dehydration, over-dialysis, diuretics). Pericardial pressure is only modestly raised, but so are the depleted intracardiac pressures, so tamponade physiology exists with a normal or low jugular venous pressure. The classic sign of distended neck veins is absent, and the diagnosis is made by echocardiography. A trauma patient with haemopericardium and major abdominal bleeding is the surgical example.

**Regional (localised) tamponade** occurs when a loculated effusion or clot compresses one or two chambers, usually the atria, after cardiac surgery or with purulent pericarditis. The classical signs may be absent, transthoracic views may miss the collection, and transoesophageal echocardiography or CT may be needed. Suspect it in any patient who becomes hypotensive with rising filling pressures in the days after cardiac surgery.`,
        },
      ],
    },
    {
      title: `Aetiology and Classification`,
      content: `Tamponade can be classified by cause, by speed of onset and by haemodynamic pattern. Each classification has practical consequences.`,
      subsections: [
        {
          title: `Causes of cardiac tamponade`,
          content: `| Group | Causes | Usual fluid | Usual onset |
|---|---|---|---|
| Penetrating trauma | Stab wounds, gunshot wounds, impalement, rib fragments | Blood and clot | Acute (minutes) |
| Blunt trauma | Chamber rupture, atrial appendage tears, coronary or pericardial vessel injury | Blood | Acute |
| Iatrogenic | Central venous catheters, pacing wires, cardiac catheterisation and PCI, pericardiocentesis, oesophageal or mediastinal surgery | Blood | Acute |
| Post-cardiac surgery | Surgical bleeding, post-pericardiotomy syndrome | Blood, clot or serous | Hours to weeks |
| Cardiovascular | Free wall rupture after myocardial infarction, type A aortic dissection, ruptured aneurysm | Blood | Acute |
| Infective | Tuberculosis, bacterial (purulent), viral, fungal, HIV-associated | Exudate or pus | Subacute to chronic |
| Neoplastic | Lung and breast cancer, lymphoma, leukaemia, Kaposi sarcoma, mesothelioma | Often blood-stained | Subacute |
| Metabolic | Uraemia, dialysis, severe hypothyroidism | Serous or blood-stained | Subacute |
| Inflammatory | Systemic lupus erythematosus, rheumatoid arthritis, post-radiation | Exudate | Subacute |
| Drugs and anticoagulation | Warfarin and other anticoagulants, thrombolysis, hydralazine, minoxidil | Blood or serous | Variable |`,
        },
        {
          title: `Classification by speed and haemodynamic pattern`,
          content: `| Type | Mechanism | Key clinical point |
|---|---|---|
| Acute (surgical) tamponade | Rapid haemopericardium; small volume | Hypotension and arrest within minutes; needs immediate release and usually surgery |
| Subacute (medical) tamponade | Slow effusion; large volume | Breathlessness, oedema, raised JVP; time for diagnosis and planned drainage |
| Low-pressure tamponade | Effusion plus hypovolaemia | JVP not raised; fluid challenge may help; echo makes the diagnosis |
| Regional tamponade | Loculated fluid or clot on one or two chambers | Classical signs absent; often after cardiac surgery; may need TOE or CT |
| Effusive-constrictive | Effusion plus constricting visceral pericardium | Filling pressures stay high after drainage; may need pericardiectomy |`,
        },
        {
          title: `Grading the size of an effusion`,
          content: `The European Society of Cardiology grades effusions by the end-diastolic echo-free space between the pericardial layers.

| Grade | Echo-free space in diastole | Comment |
|---|---|---|
| Mild (small) | Less than 10 mm | Often posterior only |
| Moderate | 10–20 mm | Usually circumferential |
| Large | More than 20 mm | Swinging heart may be seen |

Size and haemodynamic significance are not the same thing. A rapid 10 mm haemopericardium in a stabbed patient can be lethal, while a slowly accumulated 30 mm tuberculous effusion may be tolerated for weeks. Tamponade is a clinical and echocardiographic diagnosis of **haemodynamic compromise**, not a size.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The clinical picture depends on how fast the fluid accumulated, the patient's volume status and the underlying cause.

**Acute traumatic tamponade.** The typical patient has a penetrating wound in or near the precordial box and is anxious, restless, pale, sweaty and tachycardic, with cold peripheries and hypotension that responds poorly or only transiently to fluid. The neck veins may be distended, but in a hypovolaemic patient they are often flat. Heart sounds are difficult to judge in a noisy resuscitation room. The patient may deteriorate suddenly into PEA. Agitation and air hunger in a stabbed patient should never be dismissed as alcohol or anxiety.

**Subacute medical tamponade.** The patient reports progressive dyspnoea, orthopnoea, chest discomfort or fullness, fatigue, cough and abdominal distension, often with weight loss, fever and night sweats if the cause is tuberculosis. Examination shows tachycardia, a raised jugular venous pressure, tender hepatomegaly, ascites and peripheral oedema, quiet heart sounds and sometimes a pericardial rub. Pulsus paradoxus is usually present. Hypotension is a late sign.`,
      subsections: [
        {
          title: `Beck triad and its limitations`,
          content: `**Beck triad** is hypotension, distended neck veins and muffled (distant) heart sounds. It is the most quoted sign in examinations and the least reliable at the bedside:

- The full triad is present in only a minority of patients with tamponade, particularly acute traumatic tamponade.
- Distended neck veins are absent in hypovolaemia (low-pressure tamponade), which is common in trauma.
- Muffled heart sounds are hard to judge in a noisy resuscitation room and are not specific.
- Hypotension is a late sign; compensated tamponade can present with tachycardia and a normal blood pressure.

The practical lesson is that **the absence of Beck triad does not exclude tamponade**. Any shocked patient with a precordial wound has tamponade until a pericardial ultrasound view says otherwise.`,
        },
        {
          title: `Measuring pulsus paradoxus properly`,
          content: `Pulsus paradoxus can be felt as a weakening or disappearance of the radial pulse on inspiration when it is large, but it should be measured with a sphygmomanometer:

1. Ask the patient to breathe quietly and normally; do not ask for deep breaths, which exaggerate the fall.
2. Inflate the cuff above the systolic pressure and deflate slowly.
3. Note the pressure at which Korotkoff sounds are first heard, only during expiration.
4. Continue deflating slowly and note the pressure at which sounds are heard throughout the respiratory cycle.
5. The difference between the two readings is the paradox; more than 10 mmHg is abnormal.

On an arterial line or a pulse oximeter plethysmograph, pulsus paradoxus appears as a cyclical fall in the waveform amplitude with inspiration. A large paradox in a patient with a known effusion strongly supports tamponade; a small or absent paradox does not exclude it if any of the conditions listed in the physiology section is present.`,
        },
        {
          title: `Signs and their meaning`,
          content: `| Sign | Mechanism | Value |
|---|---|---|
| Tachycardia | Compensation for low stroke volume | Almost universal; non-specific |
| Hypotension and narrow pulse pressure | Low stroke volume | Late; absence does not exclude |
| Raised JVP with absent y descent | High right atrial pressure; filling only in systole | Useful in medical tamponade; absent if hypovolaemic |
| Pulsus paradoxus over 10 mmHg | Exaggerated ventricular interdependence | Good supportive sign; false negatives and positives |
| Muffled heart sounds | Fluid between heart and chest wall | Poor in acute trauma |
| Pericardial rub | Inflamed layers | May persist even with a large effusion |
| Ewart sign | Large effusion compresses left lower lobe: dullness and bronchial breathing below left scapula | Large chronic effusions only |
| Kussmaul sign | Failure of inspiratory venous fall | Suggests constriction or RV infarction rather than tamponade |
| PEA arrest | Failure of all compensation | Treat as tamponade in a chest wound until excluded |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `In acute traumatic tamponade, investigations must never delay treatment. The only test that matters in the resuscitation room is a **pericardial ultrasound view**, done during the primary survey. In subacute medical tamponade, there is usually time to establish the diagnosis, assess severity and plan drainage, and investigations to identify the cause matter as much as those that confirm tamponade.`,
      subsections: [
        {
          title: `Bedside ultrasound and eFAST`,
          content: `The **subxiphoid (subcostal) view** of the FAST or extended FAST (eFAST) examination looks for fluid in the pericardium. A black (anechoic) stripe between the bright pericardium and the heart indicates fluid; fresh clot may appear grey (echogenic) and can be mistaken for myocardium by the inexperienced operator. If the subxiphoid window is poor (obesity, epigastric wound, surgical emphysema), use a parasternal long-axis view.

Surgeon-performed ultrasound for penetrating precordial wounds is rapid, repeatable and highly accurate in experienced hands, and has largely replaced diagnostic subxiphoid windows in stable patients. Two important pitfalls:

- **False negative with a haemothorax**: if the cardiac wound also opens the pericardium widely into the pleura, blood drains into the chest, and the pericardial view may show little fluid. A large left haemothorax with a precordial wound should prompt a repeat scan after chest drain insertion, or direct surgical exploration.
- **False positive**: an epicardial fat pad, usually anterior, can mimic a small effusion; fat moves with the heart and has a speckled texture, and a pleural effusion may be confused with pericardial fluid (pleural fluid lies posterior to the descending aorta on a parasternal long-axis view, pericardial fluid anterior to it).

A negative initial scan in a stable patient with a precordial wound should be **repeated** after a short interval, as bleeding may be slow.`,
        },
        {
          title: `Echocardiographic signs of tamponade`,
          content: `Formal transthoracic echocardiography is the investigation of choice for medical tamponade and for any patient in whom there is time. It confirms the effusion, measures its size and distribution, demonstrates haemodynamic compromise, guides the needle and looks for the cause (for example, a dissection flap, ventricular dysfunction or a mass).

| Sign | Meaning | Sensitivity or specificity |
|---|---|---|
| Right atrial collapse in late diastole or early systole | Pericardial pressure exceeds RA pressure | Early and sensitive; collapse lasting more than a third of the cycle is more specific |
| Right ventricular diastolic collapse | Pericardial pressure exceeds RV diastolic pressure | More specific; may be absent with RV hypertrophy or pulmonary hypertension |
| Left atrial collapse | Pericardial pressure exceeds LA pressure | Seen in only about a quarter of cases, but highly specific |
| Plethoric IVC (dilated, less than 50% inspiratory collapse) | Raised right atrial pressure | Very sensitive; a collapsing IVC makes tamponade unlikely except in low-pressure tamponade |
| Exaggerated respiratory variation in mitral and tricuspid inflow (Doppler) | Echo correlate of pulsus paradoxus | Supportive |
| Inspiratory septal shift to the left | Ventricular interdependence | Supportive |
| Swinging heart | Large effusion; correlate of electrical alternans | Large effusions |

The diagnosis of tamponade is made by combining the clinical picture with these signs; no single echocardiographic sign is diagnostic on its own.`,
        },
        {
          title: `ECG, chest X-ray and CT`,
          content: `**Electrocardiogram.** Common findings are sinus tachycardia and **low-voltage QRS complexes** (limb lead QRS amplitude less than 5 mm and chest lead amplitude less than 10 mm). **Electrical alternans**, a beat-to-beat alternation of QRS amplitude or axis, reflects the heart swinging within a large effusion; it is highly specific for a large effusion with tamponade but insensitive. Diffuse ST elevation and PR depression suggest pericarditis. Bradycardia and PEA are pre-arrest signs.

**Chest radiograph.** In acute haemopericardium the cardiac silhouette is usually **normal**, because only a small volume is involved; a normal film never excludes tamponade. A slowly accumulated large effusion produces an enlarged, globular ("water-bottle" or "flask-shaped") heart with clear lung fields. The film may show the cause or associated injuries: haemothorax, pneumothorax, a widened mediastinum, a retained missile or pulmonary tuberculosis.

**CT.** Contrast-enhanced CT is not a test for the unstable patient. In stable patients it shows the size, density and distribution of pericardial fluid (blood has a high attenuation), pericardial thickening and calcification, loculation, mediastinal and pulmonary disease, lymphadenopathy, tumour, aortic dissection and missile trajectories. CT reflux of contrast into the IVC and hepatic veins, and flattening of the heart, may be seen in tamponade.

**Invasive haemodynamics.** At cardiac catheterisation or with a central venous line, tamponade shows elevated right atrial pressure with equalisation of diastolic pressures. This is rarely needed for diagnosis but is useful when the picture is mixed (for example, suspected effusive-constrictive disease).`,
        },
        {
          title: `Analysis of pericardial fluid`,
          content: `Fluid removed from a medical effusion should be analysed to find the cause. Send:

- Appearance: blood-stained fluid is common in tuberculosis and malignancy; frank blood that clots suggests a cardiac puncture or active bleeding, while defibrinated blood from a long-standing haemopericardium does not clot.
- Biochemistry: protein, lactate dehydrogenase and glucose (low glucose suggests purulent or tuberculous disease); haematocrit if bleeding is uncertain.
- Cell count and differential: lymphocyte-predominant exudate suggests tuberculosis or malignancy; neutrophils suggest bacterial infection.
- Microbiology: Gram stain and culture, Ziehl–Neelsen stain, mycobacterial culture and a nucleic acid amplification test such as Xpert MTB/RIF.
- **Adenosine deaminase (ADA)** and, where available, unstimulated interferon-gamma: a raised ADA (the ESC guideline uses a cut-off above 40 U/L) strongly supports tuberculous pericarditis in a high-prevalence setting.
- Cytology for malignant cells, and tumour markers where relevant.

Fluid analysis has a modest yield for tuberculosis by culture, so diagnosis in endemic areas often rests on a compatible picture, a lymphocytic exudate with raised ADA, evidence of tuberculosis elsewhere (sputum, lymph node) and response to treatment. Pericardial biopsy at the time of a pericardial window increases the yield.`,
        },
        {
          title: `Differential diagnosis of obstructive shock`,
          content: `Cardiac tamponade is one of the causes of **obstructive shock**: shock in which cardiac output falls because of a mechanical obstruction to filling or ejection, not because of loss of volume or failure of the pump. In a trauma patient with hypotension and distended neck veins, the main alternatives are tension pneumothorax, blunt myocardial injury and air embolism. In a medical patient, they are massive pulmonary embolism, right ventricular infarction, acute heart failure and constrictive pericarditis.

| Condition | Key distinguishing features | Bedside test |
|---|---|---|
| Cardiac tamponade | Precordial wound or known effusion; equal air entry; quiet heart | Pericardial fluid with RA or RV collapse on ultrasound |
| Tension pneumothorax | Absent breath sounds, hyperresonance, tracheal deviation (late), rising airway pressure if ventilated | Clinical diagnosis; absent lung sliding on ultrasound; immediate decompression |
| Massive pulmonary embolism | Risk factors, sudden collapse, hypoxia, no effusion | Dilated RV with no effusion, McConnell sign; CT pulmonary angiography if stable |
| Right ventricular infarction | Inferior STEMI, clear lungs, Kussmaul sign, hypotension worse with nitrates | ST elevation in V4R; dilated hypokinetic RV, no effusion |
| Cardiogenic shock (LV failure) | Pulmonary oedema, crackles, gallop | Poor LV function, B-lines, no collapse of chambers |
| Constrictive pericarditis | Chronic course, prominent y descent, Kussmaul sign, pericardial knock, calcification | Thickened pericardium, septal bounce, little or no effusion |
| Hypovolaemic shock | Obvious bleeding, flat neck veins | Collapsing IVC, small hyperdynamic heart, no effusion (beware low-pressure tamponade) |
| Blunt cardiac injury | Steering wheel or sternal fracture, arrhythmias | Wall motion abnormality, raised troponin, possibly a small effusion |

In the resuscitation room, tension pneumothorax and tamponade can coexist, especially after a left chest stab wound. Decompress the chest first if tension is present, then re-examine the pericardium.

**Tamponade versus constrictive pericarditis** is a favourite examination comparison, and in tuberculous disease the two can merge as effusive-constrictive pericarditis.

| Feature | Cardiac tamponade | Constrictive pericarditis |
|---|---|---|
| Onset | Acute or subacute | Chronic (months to years) |
| Jugular venous waveform | Prominent x descent, absent y descent | Prominent, steep y descent (Friedreich sign) |
| Kussmaul sign | Uncommon | Common |
| Pulsus paradoxus | Common | Uncommon (about a third) |
| Pericardial knock | Absent | Often present |
| Chest radiograph | Globular heart if the effusion is large | Normal size heart, pericardial calcification |
| Echocardiography | Effusion with RA and RV collapse | Thickened pericardium, septal bounce, little or no effusion |
| Treatment | Drainage | Treat the cause; pericardiectomy if persistent |`,
        },
      ],
    },
    {
      title: `Initial Resuscitation and Decision Algorithms`,
      content: `The principles are the same whatever the cause: recognise early, support the heart's filling, avoid anything that reduces venous return or slows the heart, confirm with ultrasound, and **release the tamponade** by the safest route available, as fast as the patient's condition demands.`,
      subsections: [
        {
          title: `Resuscitation principles`,
          content: `- **Call for help early**: the senior surgical resident or consultant, the cardiothoracic team if available, the anaesthetist and theatre. Activate the major haemorrhage protocol if trauma.
- **Airway and breathing**: give high-flow oxygen. Allow the patient to sit up if they wish; many patients with tamponade breathe better semi-upright.
- **Avoid positive pressure ventilation and induction of anaesthesia until the pericardium can be opened immediately**. Positive intrathoracic pressure reduces venous return, and induction agents cause vasodilatation and loss of sympathetic drive. Together they can convert a talking patient into an arrest. If intubation is unavoidable, the surgeon should be scrubbed with the chest prepared and draped, the induction dose reduced (ketamine is commonly chosen because it preserves sympathetic tone), and ventilation set with low tidal volumes and minimal PEEP.
- **Circulation**: insert two large-bore cannulae. A **modest fluid bolus** (for example, 250–500 mL of crystalloid, or blood in a bleeding trauma patient) may temporarily improve filling, especially in low-pressure tamponade; large volumes do not help and in trauma increase bleeding and coagulopathy. Use permissive hypotension principles for penetrating trauma until haemorrhage is controlled.
- **Drugs**: avoid diuretics, nitrates and other vasodilators, and beta blockers. Inotropes and vasopressors (for example, noradrenaline or adrenaline infusions) buy only minutes and are a bridge to drainage, not a treatment.
- **Anticoagulation**: stop anticoagulants and antiplatelet drugs if the cause is bleeding; reverse warfarin with vitamin K and prothrombin complex concentrate or fresh frozen plasma; correct uraemic platelet dysfunction and coagulopathy.
- **Monitoring**: continuous ECG, pulse oximetry, frequent blood pressure, urine output; an arterial line if time permits. Do not insert a central line through the neck in a dying patient just to measure CVP.`,
        },
        {
          title: `Algorithm for penetrating chest trauma`,
          content: `1. Primary survey (ABCDE) with immediate eFAST, including the pericardial and both pleural views.
2. Patient in cardiac arrest, or arrested within the last few minutes with a penetrating chest wound: perform **resuscitative thoracotomy** in the resuscitation room if a trained operator is present.
3. Patient in shock (peri-arrest) with pericardial fluid: transfer **immediately to theatre** for sternotomy or thoracotomy. If theatre and a surgeon are not immediately available and the patient is deteriorating, perform **pericardiocentesis** as a temporising bridge, or a subxiphoid pericardial window by an experienced surgeon.
4. Patient haemodynamically stable with pericardial fluid on ultrasound: arrange urgent operative exploration in theatre, usually via **median sternotomy**. In some trauma centres a subxiphoid window followed by drainage alone is used when the bleeding has stopped (see the operative section).
5. Patient stable with no pericardial fluid but a wound in the box: repeat ultrasound, observe in a monitored area, and look for associated haemothorax, pneumothorax and abdominal injury. If ultrasound is equivocal or the pleural cavity is full of blood, explore.
6. Treat associated injuries: insert a chest drain for haemothorax or pneumothorax; a massive or ongoing haemothorax with a precordial wound mandates thoracotomy.

The Advanced Trauma Life Support programme describes pericardiocentesis as a **temporising** measure for use only when definitive surgical care is not available; aspiration of clotted blood frequently fails, and needle aspiration can give false reassurance or injure the heart. It is not a substitute for operative repair.`,
        },
        {
          title: `Algorithm for medical (non-traumatic) tamponade`,
          content: `1. Confirm the effusion and tamponade physiology with echocardiography; record size, distribution and the best window for drainage.
2. Patient in shock or peri-arrest: **immediate echo-guided pericardiocentesis** at the bedside, with fluid support while preparing.
3. Patient with tamponade but not in shock: urgent pericardiocentesis within hours, by the most experienced operator available, under echocardiographic or fluoroscopic guidance.
4. Choose **surgical drainage** (subxiphoid window or thoracotomy) instead of a needle when the effusion is purulent, loculated, posterior or largely clotted, when there is a haemopericardium from aortic dissection or ventricular rupture, when biopsy is needed, or when the effusion has recurred after needle drainage.
5. Send fluid for diagnosis and treat the cause (anti-tuberculous therapy, chemotherapy, dialysis, antibiotics and so on).
6. Leave a pericardial catheter to drain until the output is low, and repeat echocardiography to confirm resolution and watch for constriction.

The ESC working group proposed a **triage scoring system** that combines aetiology, clinical presentation and echocardiographic findings to decide whether a stable patient with an effusion needs immediate pericardiocentesis or can be drained electively. Its principle is the important one for juniors: a patient with tamponade physiology on a slowly accumulated effusion may be stable now but can deteriorate quickly, so drainage is never "routine".`,
        },
        {
          title: `When the usual rules reverse: aortic dissection`,
          content: `Haemopericardium from a **type A aortic dissection** is a special case. Needle drainage can raise the arterial pressure and extend the dissection or cause free rupture, and it does nothing to fix the cause. The treatment is **emergency surgical repair of the aorta**. The ESC guideline lists aortic dissection as a major contraindication to pericardiocentesis; it allows only controlled drainage of very small volumes, aiming to keep the blood pressure around 90 mmHg systolic, when the patient is in extremis and no surgery is immediately possible. The same principle applies to free wall rupture after myocardial infarction: surgery is the only definitive treatment, and needle drainage is a bridge at most.

Suspect dissection in a patient with tearing chest or back pain, a pulse or blood pressure difference between the arms, a new aortic regurgitation murmur, hypertension or Marfan habitus, and a dilated aortic root or intimal flap on echocardiography.`,
        },
      ],
    },
    {
      title: `Pericardiocentesis`,
      content: `Pericardiocentesis is the percutaneous aspiration of the pericardial space with a needle, followed, in most medical cases, by insertion of a catheter over a guidewire. It is the treatment of choice for most medical tamponade and a temporising bridge in traumatic tamponade.

**Indications**

- Cardiac tamponade from a free-flowing medical effusion.
- Diagnostic aspiration of an effusion of uncertain cause (for example, suspected tuberculosis, malignancy or purulent pericarditis), when the information will change management.
- Bridge to surgery in traumatic tamponade when surgery cannot be performed immediately.
- Pulseless electrical activity in a patient with a known or suspected effusion, as part of resuscitation.

**Contraindications**

- **Major**: aortic dissection, and free wall rupture after myocardial infarction (surgery instead).
- **Relative**: uncorrected coagulopathy or anticoagulation, and platelet count below about 50 × 10⁹/L, when the procedure is not life-saving.
- **Relative**: small, posterior or loculated effusions without a safe window.
- **Relative**: clotted haemopericardium after trauma or surgery (needle aspiration usually fails).

In a dying patient, there are no absolute contraindications except the availability of an immediate surgical alternative.`,
      subsections: [
        {
          title: `Preparation and equipment`,
          content: `- Explain the procedure and obtain consent where possible; in extremis proceed in the patient's best interest.
- Monitoring: ECG, oxygen saturation and blood pressure; a defibrillator and resuscitation drugs at hand.
- Position: semi-recumbent at about 30–45 degrees so that the fluid pools inferiorly and anteriorly.
- Echocardiography to choose the site with the largest fluid depth and the shortest safe path, and to guide the needle. Fluoroscopy is used in catheter laboratories.
- Equipment: skin antiseptic, sterile drapes, local anaesthetic (1% or 2% lidocaine), an 18 G needle at least 8–10 cm long (a dedicated pericardiocentesis set or a long cannula-over-needle), a 20 mL or larger syringe, a three-way tap, a J-tipped guidewire, a dilator, a pigtail drainage catheter and a closed drainage bag.
- Sedation, if any, must be minimal; do not give generous opioids or benzodiazepines to a patient in tamponade.`,
        },
        {
          title: `Step by step: the subxiphoid approach`,
          content: `1. Prepare and drape the skin; infiltrate local anaesthetic 1–2 cm below and to the left of the xiphisternal junction.
2. Insert the needle at that point, at an angle of about 30–45 degrees to the skin, so that it passes just under the costal margin.
3. Aim towards the **left shoulder** (some operators aim at the tip of the left scapula or the left mid-clavicle), advancing slowly while aspirating continuously.
4. Watch the echo image or the ECG; a "give" may be felt as the needle enters the pericardium.
5. When fluid is aspirated, stop advancing. Confirm the position by echocardiography (an injection of a few millilitres of agitated saline appears as bubbles in the pericardium, not in a chamber).
6. Pass a J-wire through the needle, remove the needle, dilate the track and insert a pigtail catheter over the wire.
7. Aspirate the fluid gradually and connect the catheter to closed drainage. Removing even 20–50 mL in acute tamponade can produce dramatic improvement.
8. Secure the catheter, obtain a chest radiograph to exclude pneumothorax, and repeat the echocardiogram.

**Echo-guided apical or parasternal approaches** are increasingly favoured in medical practice because they allow the needle to be placed where the fluid is deepest and closest to the skin; the operator follows the path chosen on the echo image and always passes over the upper border of a rib.

In a peri-arrest trauma patient without ultrasound, a **blind subxiphoid aspiration** may be attempted as a last resort. Connecting an ECG lead to the needle to detect injury current (ST elevation) when the myocardium is touched is an old technique; it is unreliable and has been largely abandoned where ultrasound is available.`,
        },
        {
          title: `Interpreting what comes out`,
          content: `- **Fluid that does not clot** in a syringe or gallipot suggests defibrinated pericardial blood or an effusion; blood from a chamber usually clots. This is a rough guide only: fresh traumatic haemopericardium may also clot.
- In a medical (non-haemorrhagic) effusion, a sample with a haematocrit similar to venous blood, a pulsatile flow or the wire seen in a chamber on echo suggests a **cardiac puncture**. In traumatic haemopericardium the aspirate is blood whatever its source, so rely on the echo image and the haemodynamic response rather than on the colour of the fluid. Stop, withdraw the needle and re-image.
- Haemodynamic improvement as fluid is removed confirms that the needle is in the pericardium and that tamponade was present.
- Failure to aspirate in a trauma patient with clear ultrasound evidence of haemopericardium usually means **clot**, not absence of tamponade, and is an indication for immediate surgery.`,
        },
        {
          title: `Complications and aftercare`,
          content: `| Complication | Prevention or management |
|---|---|
| Puncture or laceration of a cardiac chamber (usually RV) | Echo guidance; stop advancing when fluid appears; surgical repair if bleeding continues |
| Coronary artery or internal thoracic artery laceration | Correct angle and site; surgical repair |
| Arrhythmias (ventricular ectopics, VT, vasovagal bradycardia) | Withdraw needle slightly; atropine for vagal bradycardia; defibrillator ready |
| Pneumothorax | Avoid apical/parasternal approach without echo; chest drain if large |
| Injury to liver, stomach or colon | Keep subxiphoid needle close under the costal margin; avoid steep angles |
| Air embolism | Keep the system closed; use a three-way tap |
| Pericardial decompression syndrome (sudden LV failure or pulmonary oedema after drainage) | Drain large chronic effusions gradually, for example no more than about 1 L at first |
| Infection | Aseptic technique; remove the catheter as soon as possible |
| Recurrence | Extended catheter drainage; pericardial window if recurrent |

After the procedure, leave the catheter in situ with intermittent or continuous drainage until the output falls to a low level (the ESC guideline suggests removal when output is below about 30 mL in 24 hours), then remove it and repeat echocardiography before discharge and at follow-up.`,
        },
      ],
    },
    {
      title: `Operative Management of Traumatic Tamponade`,
      content: `The definitive treatment of traumatic tamponade is to **open the pericardium, evacuate the blood and clot, find the bleeding point and repair it**. The choice of approach depends on the patient's condition, the site of the wound, the suspected associated injuries and the skills present. Every surgical trainee should understand these operations, because when a cardiac wound presents at night in a general hospital it is often the general surgeon who must act.`,
      subsections: [
        {
          title: `Subxiphoid pericardial window`,
          content: `A subxiphoid pericardial window is a small upper midline incision (about 5–8 cm) over the xiphoid, through which the xiphoid is excised or retracted, the pre-pericardial fat swept aside and the inferior pericardium grasped and opened under direct vision.

**Uses**

- **Diagnostic** window in a stable patient with a wound in the box when ultrasound is unavailable or equivocal, or during laparotomy for an abdominal wound when haemopericardium is suspected (a transdiaphragmatic window can be made from within the abdomen).
- **Therapeutic** drainage of medical effusions, with pericardial biopsy for diagnosis.
- **Drainage of haemopericardium** in selected stable trauma patients, once the bleeding has stopped.

If blood is found at a diagnostic window in a trauma patient, the classic teaching is to proceed to sternotomy. A randomised trial from Cape Town (Nicol and colleagues, 2014) showed that, in haemodynamically stable patients with a penetrating injury and haemopericardium at subxiphoid window, in whom bleeding had stopped after washout, **pericardial drainage and washout alone** was as safe as sternotomy and shortened hospital stay. This strategy belongs in experienced trauma units with immediate access to sternotomy if bleeding recurs; it is not a licence for a junior to close a window over an active cardiac wound.`,
        },
        {
          title: `Median sternotomy`,
          content: `Median sternotomy is the standard incision for an anterior precordial stab wound in a patient who reaches theatre. It gives excellent access to the right ventricle, right atrium, the anterior left ventricle, the ascending aorta and the great vessels, and can be extended into the neck or combined with a laparotomy.

Key steps:

1. Prepare and drape from chin to knees, so that a laparotomy, groin access or a thoracotomy can be added.
2. Do not induce anaesthesia until the surgeon is scrubbed and ready to open (see the resuscitation section).
3. Make a midline skin incision from the sternal notch to below the xiphoid, divide the sternum with a sternal saw or, where none is available, a Lebsche knife or Gigli saw.
4. Open the pericardium vertically in the midline, release the blood and clot, and immediately control the bleeding point with a finger.
5. Repair the wound and inspect the entire heart, including the posterior surface, which requires careful lifting of the heart and can cause arrhythmia and hypotension.
6. Close the pericardium loosely or leave it open, insert mediastinal drains, and close the sternum with steel wires.`,
        },
        {
          title: `Anterolateral and clamshell thoracotomy`,
          content: `A **left anterolateral thoracotomy** in the fifth intercostal space is the incision for the patient in extremis, for resuscitative thoracotomy, and when the wound is lateral or associated with left pleural bleeding. It is quick, needs no sternal saw and allows cross-clamping of the descending aorta, open cardiac massage and access to the left lung hilum. Its limitation is poor access to the right heart and great vessels.

The incision can be extended across the sternum (dividing it transversely with a Gigli saw, heavy scissors or a Lebsche knife) into a right anterolateral thoracotomy, creating a **bilateral anterior (clamshell) thoracotomy**. This gives outstanding exposure of both pleural cavities, the whole anterior heart and the great vessels. Remember to ligate both internal thoracic arteries when the patient regains a blood pressure, or they will bleed briskly.`,
        },
        {
          title: `Repairing the cardiac wound`,
          content: `- **Temporary control**: a finger over the wound is the best initial haemostat. Larger wounds can be controlled by inserting a Foley catheter through the hole, inflating the balloon and drawing it gently back against the wall; take care not to pull it through or enlarge the tear. Skin staples can approximate the edges of a ventricular wound temporarily in desperate situations.
- **Ventricular wounds**: repair with interrupted or horizontal mattress sutures of 2-0 or 3-0 polypropylene on a large curved needle (finer 3-0 or 4-0 sutures for the thin atrium), usually buttressed with Teflon or pericardial pledgets because ventricular muscle tears easily.
- **Wounds next to a coronary artery**: place horizontal mattress sutures **beneath** the artery so that it is not narrowed or occluded.
- **Atrial wounds**: the thin atrial wall is controlled with a side-biting (Satinsky) clamp and closed with a continuous polypropylene suture.
- **Coronary artery injury**: distal small branches may be ligated; proximal major arteries require repair or bypass grafting, usually on cardiopulmonary bypass by a cardiac surgeon.
- **Complex injuries** (valvular, septal or posterior wounds, or massive destruction) may need cardiopulmonary bypass and are best managed in cardiothoracic units, but the immediate goal of releasing tamponade and controlling haemorrhage can and must be achieved first.

After repair, look for associated injuries: lung, internal thoracic and intercostal vessels, diaphragm and abdominal viscera. Before closing, ask the anaesthetist about rhythm, blood pressure and coagulation, and give antibiotics and tetanus prophylaxis.`,
        },
        {
          title: `Resuscitative (emergency department) thoracotomy`,
          content: `Resuscitative thoracotomy is performed in the resuscitation room on a patient in, or at the point of, traumatic cardiac arrest. Its aims are to **release tamponade**, **control cardiac or intrathoracic haemorrhage**, perform **open cardiac massage**, **cross-clamp the descending aorta** to redistribute the remaining blood volume to the heart and brain, and control massive air embolism or bronchovenous fistula.

The best results are in **penetrating cardiac injury with tamponade** in a patient who has had signs of life within a short time of arrival; results after blunt trauma, and in patients with no signs of life at any time, are dismal. The Eastern Association for the Surgery of Trauma guideline (2015) strongly recommends the procedure for pulseless patients with signs of life after penetrating thoracic injury; conditionally recommends it for penetrating thoracic injury without signs of life, penetrating extrathoracic injury (with or without signs of life) and blunt injury with signs of life; and conditionally recommends against it for blunt injury with no signs of life. Other bodies, including the Western Trauma Association, use limits on the duration of pre-hospital CPR beyond which the operation is not performed; these limits differ between guidelines.

**Technique in outline**

1. Intubate and ventilate; continue CPR while preparing; do not waste time on preparation beyond a splash of antiseptic.
2. Make a left anterolateral incision in the fifth intercostal space from the sternum to the mid-axillary line, cut through the intercostal muscles and insert a rib spreader.
3. Open the pericardium widely with scissors in a longitudinal line **anterior to the phrenic nerve**, from the apex towards the root of the aorta, and deliver the heart and clot.
4. Control any cardiac wound with a finger, Foley balloon, staples or sutures.
5. Start internal cardiac massage with two hands (one behind, one in front), compressing from the apex towards the base.
6. Cross-clamp the descending aorta above the diaphragm, after separating it from the oesophagus (a nasogastric tube helps identify the oesophagus), if there is ongoing haemorrhage below or profound hypotension.
7. Defibrillate ventricular fibrillation with internal paddles, starting at about 10–20 J and rarely needing more than 50 J, much lower than external energies.
8. If a pulse returns, transfer to theatre for definitive repair; if not, the decision to stop is made by the team leader.

Resuscitative thoracotomy exposes staff to blood and sharp rib edges, so universal precautions are essential. It should be undertaken only where there is a surgeon able to proceed to definitive surgery, blood to transfuse and a theatre to go to; otherwise it adds a large wound to a death.`,
        },
      ],
    },
    {
      title: `Medical Causes the Surgeon Is Asked to Drain`,
      content: `General and cardiothoracic surgeons in Nigerian teaching hospitals are often asked to drain or biopsy pericardial effusions referred by physicians. Understanding the cause guides the choice between needle and surgical drainage and the treatment that follows.`,
      subsections: [
        {
          title: `Tuberculous pericarditis`,
          content: `Tuberculosis is the commonest cause of large pericardial effusion in sub-Saharan Africa, and it is strongly associated with HIV infection. It spreads to the pericardium from mediastinal lymph nodes or by haematogenous spread. The natural history passes through stages: dry fibrinous pericarditis, effusion (often large, exudative and blood-stained), absorption with granuloma and thickening, and finally constriction. Effusive-constrictive disease is common.

**Presentation**: weeks of breathlessness, cough, chest pain, fever, night sweats and weight loss, with a raised jugular venous pressure, hepatomegaly, ascites and oedema, and a large globular heart on the chest radiograph.

**Diagnosis**: echocardiography often shows a large effusion with fibrin strands ("shaggy" fibrinous strands), sometimes loculated. Pericardial fluid is a lymphocytic exudate; a raised ADA or unstimulated interferon-gamma supports the diagnosis; acid-fast bacilli are rarely seen; Xpert MTB/RIF and culture add yield. In high-burden settings, a probable diagnosis allowing treatment is often made on clinical and fluid findings, and HIV testing is mandatory.

**Treatment**

- **Drainage** for tamponade; many experts favour complete drainage of large effusions, through a catheter or a window with biopsy.
- **Standard anti-tuberculous therapy** (rifampicin, isoniazid, pyrazinamide and ethambutol for two months, then rifampicin and isoniazid for four months) according to the national tuberculosis programme.
- **Antiretroviral therapy** for patients with HIV, timed according to national guidelines.
- **Adjunctive corticosteroids** remain debated. The IMPI trial (Mayosi and colleagues, 2014), conducted in Africa, found that prednisolone did not reduce the combined outcome of death, tamponade requiring drainage and constriction, although it reduced the incidence of constriction and hospitalisation; it was associated with an increase in HIV-associated cancers. The ESC 2015 guideline suggests that adjunctive steroids may be considered in HIV-negative patients and avoided in HIV-positive patients. Follow your national and unit policy.
- **Pericardiectomy** for constriction that does not improve with anti-tuberculous therapy; the ESC guideline suggests considering it if the patient is not improving or is deteriorating after 4–8 weeks of treatment.`,
        },
        {
          title: `Malignant effusions`,
          content: `Malignant pericardial effusion results from direct invasion or metastasis, most commonly from carcinoma of the lung and breast, lymphoma and leukaemia, and in HIV-positive patients Kaposi sarcoma and lymphoma. It is often blood-stained, recurs frequently and signals advanced disease with a poor prognosis.

Management aims at symptom control: pericardiocentesis with **extended catheter drainage** to reduce recurrence, a **subxiphoid window** (which also provides tissue), intrapericardial sclerosing or cytotoxic agents in selected cases, percutaneous balloon pericardiotomy, and systemic treatment of the cancer. The choice should reflect the patient's overall prognosis and wishes, and palliative care should be involved early.`,
        },
        {
          title: `Uraemic, purulent and post-operative effusions`,
          content: `**Uraemic and dialysis-associated pericarditis.** Effusion in renal failure may be due to uraemia before dialysis or to inadequate dialysis. Treatment is intensive dialysis (heparin-free or with minimal heparin to reduce bleeding into the pericardium); drainage is needed for tamponade or large effusions that do not respond. Beware of low-pressure tamponade after fluid removal on dialysis, and of hypotension during dialysis as a presenting feature.

**Purulent pericarditis.** A bacterial infection of the pericardium, usually from contiguous spread (pneumonia, empyema, mediastinitis, subphrenic abscess, a chest wound) or haematogenous spread; Staphylococcus aureus and Streptococcus pneumoniae are common organisms, and children in tropical Africa are notably affected. Patients are septic and may develop tamponade rapidly. Treatment is **urgent drainage** (a surgical window is often preferred because the pus is thick and loculated), intravenous antibiotics guided by culture, intrapericardial irrigation and, in selected cases, intrapericardial fibrinolysis; early pericardiectomy may be needed for dense adhesions or constriction. Untreated, it is almost uniformly fatal.

**After cardiac surgery.** Bleeding in the first hours after surgery may cause tamponade, often regional and clotted; signs include falling blood pressure, rising filling pressures, falling urine output and sudden cessation of chest drain output (a blocked drain). The treatment is **re-exploration**, which may have to be done in the intensive care unit. Later effusions arise from post-pericardiotomy syndrome or anticoagulation.

**Iatrogenic perforation.** Perforation during central venous cannulation, pacing, catheterisation or ablation produces acute haemopericardium. Stop and reverse anticoagulation, drain by needle, and call the cardiac surgeon if bleeding continues.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `**Complications of tamponade itself**

- Obstructive shock, metabolic acidosis and multi-organ failure: acute kidney injury, ischaemic hepatitis, mesenteric ischaemia.
- Cardiac arrest with PEA, then asystole; hypoxic brain injury in survivors of prolonged arrest.
- Recurrence after drainage, particularly in malignant and tuberculous disease.
- Progression to constrictive or effusive-constrictive pericarditis, particularly in tuberculous and purulent disease.

**Complications of treatment**

- Pericardiocentesis complications (see the pericardiocentesis section).
- **Pericardial decompression syndrome**: paradoxical haemodynamic deterioration, with acute left or right ventricular failure and pulmonary oedema, after drainage of a large chronic effusion. It is rare and its mechanism is uncertain; gradual drainage and caution in patients with impaired ventricular function reduce the risk.
- Operative complications: haemorrhage, arrhythmia, sternal wound infection and mediastinitis, phrenic nerve injury, pneumothorax and empyema, and missed injuries (coronary artery, valvular or septal injuries, which may present days to weeks later with heart failure or a new murmur).
- **Post-pericardiotomy syndrome**: fever, pleuritic chest pain, pericardial and pleural effusions weeks after cardiac injury or surgery; treated with anti-inflammatory drugs and colchicine according to cardiology guidance, with drainage if tamponade recurs.

**Follow-up after a penetrating cardiac injury** should include a clinical examination and echocardiogram before discharge and at follow-up, because septal defects, valve injuries, ventricular aneurysms and pericardial effusions can be missed at the initial operation.

**Prognosis** depends on the cause, speed and timing of treatment:

- Patients with **stab wounds** who reach hospital with signs of life and undergo prompt surgery do well; survival after **gunshot wounds** and multiple chamber injuries is much poorer, and outcomes after **blunt cardiac rupture** are the worst.
- Tamponade itself, by limiting blood loss, may improve the chance of reaching hospital alive after a stab wound, but only if it is relieved promptly once there.
- Survival after resuscitative thoracotomy is best for penetrating cardiac wounds and very poor after blunt trauma without signs of life.
- In medical tamponade, prognosis is that of the underlying disease: excellent after idiopathic or viral effusions, good with treated tuberculosis (though constriction may follow), and poor in malignant disease.`,
    },
    {
      title: `Special Groups`,
      content: `The principles of recognition and drainage are the same in every patient, but children, the elderly and pregnant women have different causes, different physiology and different technical requirements.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `- **Causes**: post-cardiac surgery effusions; **purulent pericarditis** (notably in tropical Africa, often with Staphylococcus aureus and an associated pneumonia, osteomyelitis or skin infection); tuberculous pericarditis; viral pericarditis; malignancy (lymphoma, leukaemia); rheumatic and connective tissue disease; and trauma (less common than in adults, but child abuse and road traffic crashes occur).
- **Neonates and infants with central lines**: a percutaneously inserted central catheter or umbilical venous catheter whose tip lies within the heart can erode through the atrial wall and cause sudden tamponade. Any neonate with a central line who collapses unexpectedly should have the pericardium scanned immediately, and the catheter tip should lie outside the cardiac silhouette.
- **Signs**: tachycardia, tachypnoea, poor feeding, irritability, hepatomegaly and poor perfusion; raised neck veins are hard to see in an infant, and pulsus paradoxus is difficult to measure. Echocardiography is the diagnostic test.
- **Drainage**: the subxiphoid echo-guided approach with appropriately small needles and catheters; volumes that produce tamponade are much smaller, so small aspirates matter. Fluid boluses are calculated by weight (for example, 10 mL/kg of crystalloid or blood, reassessing after each bolus). Purulent pericarditis in children often needs surgical drainage.`,
        },
        {
          title: `The elderly`,
          content: `- Causes shift towards malignancy, iatrogenic perforation during cardiac procedures, free wall rupture after myocardial infarction, aortic dissection, anticoagulant-associated bleeding and renal failure.
- Presentation may be atypical: confusion, falls, fatigue or unexplained hypotension, with symptoms attributed to heart failure. Diuretics given for presumed heart failure can precipitate collapse.
- Coexisting conditions such as left ventricular dysfunction, aortic regurgitation and atrial fibrillation may mask pulsus paradoxus and alter echo signs.
- Anticoagulation is common; check and reverse it before elective drainage when possible.
- Decisions about surgery for malignant effusions should take account of prognosis, frailty and the patient's wishes.`,
        },
        {
          title: `Pregnancy`,
          content: `- A small, physiological pericardial effusion is common in the third trimester and is not a cause for alarm; tamponade in pregnancy is rare.
- The causes of pathological effusion and tamponade are the same as outside pregnancy (tuberculosis, viral, autoimmune, malignancy, aortic dissection in Marfan syndrome, trauma).
- Echocardiography is safe and is the diagnostic test of choice. Chest radiography with shielding and CT can be used when needed; do not withhold necessary imaging.
- Positioning: after about 20 weeks of gestation, aortocaval compression by the gravid uterus reduces venous return and will worsen tamponade. Use left lateral tilt or manual displacement of the uterus to the left.
- Pericardiocentesis can be performed safely under echo guidance; involve the obstetric team and monitor the fetus when viable.
- In traumatic cardiac arrest beyond about 20 weeks, resuscitative hysterotomy (perimortem caesarean delivery) is part of maternal resuscitation and should be considered alongside resuscitative thoracotomy, following standard maternal resuscitation guidance.
- Drugs: anti-tuberculous drugs used in standard first-line regimens are considered acceptable in pregnancy; colchicine and some other drugs used in pericarditis need specialist advice.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many patients with cardiac tamponade in Nigeria present to general hospitals, private clinics or the emergency rooms of teaching hospitals at night, often after delay in transport, and sometimes without a cardiothoracic surgeon, a working echocardiography machine or immediately available blood. Good outcomes in this setting depend on preparation, simple equipment and clear decisions.`,
      subsections: [
        {
          title: `Recognition without sophisticated equipment`,
          content: `- **Think of tamponade** in every shocked patient with a wound in or near the precordial box, every patient with a known large effusion who becomes hypotensive, and every PEA arrest in a patient with a chest wound or effusion.
- **Learn the subxiphoid view**: a basic portable ultrasound machine with a curvilinear probe is enough for the pericardial view, and focused training of house officers and residents in eFAST is one of the most cost-effective interventions for trauma care.
- Without ultrasound, rely on the clinical picture: mechanism, wound site, shock unresponsive to fluid, distended neck veins (if not hypovolaemic), pulsus paradoxus, low-voltage ECG and electrical alternans. A normal chest X-ray does not exclude acute tamponade.
- Do not send an unstable patient across the hospital to radiology for an echocardiogram or CT.`,
        },
        {
          title: `Drainage and surgery with limited resources`,
          content: `- **Prepare a pericardiocentesis set** and a thoracotomy tray in the emergency room in advance, checked at each shift: long needles or cannula-over-needle devices, three-way taps, syringes, guidewires and pigtail catheters (a central venous catheter kit can be adapted), a scalpel, rib spreader, large scissors, Gigli saw or Lebsche knife, vascular clamps, polypropylene sutures, pledgets and Foley catheters.
- In a patient with traumatic tamponade who is deteriorating and cannot reach theatre immediately, a **subxiphoid needle aspiration** may buy time for transfer or for the surgeon to arrive; then operate. A **subxiphoid pericardial window** can be performed under local anaesthesia by a trained general surgeon and is often safer than a blind needle.
- A trained general surgeon can perform a **left anterolateral thoracotomy** or **median sternotomy** (a Gigli saw passed behind the sternum, or a Lebsche knife, will divide it) and place pledgeted sutures in a ventricular wound. The surgeon should not refer a patient with an exsanguinating cardiac wound to a distant centre if the tamponade can be released and the wound controlled locally.
- For medical effusions, echo-guided catheter drainage or a subxiphoid window under local anaesthesia, with pericardial biopsy for histology and culture, is widely achievable and gives tissue for the diagnosis of tuberculosis and malignancy.
- **Blood**: mobilise the blood bank early; group-specific or O-negative (or O-positive for men) blood may be required. Encourage voluntary donor programmes, as family replacement donation delays transfusion.`,
        },
        {
          title: `Transfer, teamwork and audit`,
          content: `- Transfer only patients stable enough to survive the journey, and only after the tamponade has been released or decompressed if it is life-threatening; a patient with a pericardial catheter in situ should travel with a doctor able to aspirate it.
- Communicate early with the receiving cardiothoracic unit; send a written summary, the ultrasound findings and imaging.
- Train regularly in eFAST, pericardiocentesis on simulators and thoracotomy on animal or cadaver models where possible, and use team drills for chest trauma in the emergency room.
- Audit every case of penetrating chest trauma and every tamponade drainage: time to recognition, time to ultrasound, time to drainage, complications and outcome. Local audit data are needed because published Nigerian series are few and small.`,
        },
      ],
    },
    {
      title: `Summary: A Practical Approach`,
      content: `Bringing the lecture together, a practical approach to the patient with suspected tamponade can be summarised in five questions.

1. Could this be tamponade? Think of it in shock with a chest wound, in a known effusion, in PEA arrest, after cardiac procedures and in a patient with a central line who collapses.
2. Is there fluid around the heart, and is it compressing the heart? Use the subxiphoid ultrasound view within minutes, and formal echocardiography when there is time.
3. How fast is the patient deteriorating? Arrest calls for resuscitative thoracotomy (penetrating trauma) or immediate pericardiocentesis (medical); shock calls for immediate release; a stable patient allows planned drainage or surgery.
4. Which route is safest? Needle drainage for free-flowing medical effusions; surgery for trauma, clot, pus, loculated effusions, aortic dissection and ventricular rupture; a window when tissue is needed or the effusion recurs.
5. What caused it, and how will recurrence and constriction be prevented? Treat tuberculosis, malignancy, uraemia and infection, repair the injury, and follow up with echocardiography.

| Situation | First action | Definitive treatment |
|---|---|---|
| Penetrating chest wound, arrest with recent signs of life | Resuscitative thoracotomy | Repair in theatre |
| Penetrating chest wound, shock, pericardial fluid | Theatre now; needle only as a bridge | Sternotomy or thoracotomy and repair |
| Penetrating chest wound, stable, pericardial fluid | Urgent theatre | Sternotomy, or window and drainage in selected units |
| Medical effusion with tamponade | Echo-guided pericardiocentesis | Treat the cause; catheter drainage; window if recurrent |
| Type A dissection with haemopericardium | Emergency cardiac surgery | Aortic repair; avoid needle drainage |
| Purulent pericarditis | Surgical drainage and antibiotics | Drainage, irrigation, possibly pericardiectomy |

The single most important practical message is that tamponade is reversible, and that the commonest causes of death from it are failure to think of it, delay for unnecessary investigations, and the induction of anaesthesia or positive pressure ventilation before the pericardium can be opened.`,
    },
  ],

  keyPoints: [
    `Cardiac tamponade is a haemodynamic diagnosis: pericardial fluid raises intrapericardial pressure enough to impair cardiac filling and reduce cardiac output; the size of the effusion alone does not define it.`,
    `The pericardial pressure–volume curve is steep once reserve volume is used, so rapid accumulation of 100–200 mL can cause tamponade, while slowly accumulated effusions of over a litre may be tolerated.`,
    `On the steep part of the curve, removing as little as 20–50 mL produces a large fall in pericardial pressure and dramatic haemodynamic improvement.`,
    `Pulsus paradoxus (an inspiratory fall in systolic pressure of more than 10 mmHg) reflects exaggerated ventricular interdependence; it may be absent with LV dysfunction, aortic regurgitation, atrial septal defect, loculated effusion or positive pressure ventilation.`,
    `Beck triad (hypotension, distended neck veins, muffled heart sounds) is present in a minority of cases; hypovolaemic trauma patients often have flat neck veins (low-pressure tamponade).`,
    `The subxiphoid view of eFAST is the key bedside test in trauma; a large left haemothorax can cause a false negative pericardial scan, and stable patients with a negative first scan should be rescanned.`,
    `Right atrial and right ventricular diastolic collapse and a plethoric IVC are the main echocardiographic signs of tamponade; ECG shows low voltage and sometimes electrical alternans; the chest X-ray is often normal in acute haemopericardium.`,
    `Avoid positive pressure ventilation, induction of anaesthesia, diuretics and vasodilators until the pericardium can be opened; a modest fluid bolus may help temporarily.`,
    `Definitive treatment of traumatic tamponade is surgical (sternotomy or thoracotomy with repair); pericardiocentesis is a temporising bridge and often fails because of clot.`,
    `Resuscitative thoracotomy gives its best results in penetrating cardiac injury with recent signs of life and its worst after blunt trauma without signs of life.`,
    `Echo-guided pericardiocentesis with catheter drainage is the treatment of choice for most medical tamponade, but needle drainage is avoided in aortic dissection and free wall rupture, where surgery is required.`,
    `Tuberculosis, often with HIV, is the leading cause of large pericardial effusion in sub-Saharan Africa; treat with standard anti-tuberculous therapy, test for HIV, and watch for constriction.`,
  ],

  examTips: [
    `When asked for the signs of tamponade, give Beck triad but immediately state its limitations and add tachycardia, pulsus paradoxus, raised JVP with absent y descent, and the echocardiographic signs; examiners reward understanding over recitation.`,
    `Be able to explain pulsus paradoxus mechanistically (ventricular interdependence in a fixed pericardial space) and to describe how to measure it with a sphygmomanometer; also list the conditions in which it is absent despite tamponade.`,
    `In a viva on a stabbed chest, state the sequence clearly: ABCDE, eFAST, then theatre for sternotomy or thoracotomy; mention pericardiocentesis only as a bridge, and say why (clot, injury, false reassurance).`,
    `Distinguish tamponade from constrictive pericarditis in a table: acute versus chronic, absent versus prominent y descent, Kussmaul sign uncommon versus common, pulsus paradoxus common versus uncommon, effusion versus thickened or calcified pericardium, drainage versus pericardiectomy.`,
    `Always mention tuberculosis and HIV when asked about the causes of pericardial effusion in a Nigerian setting, and know the fluid tests (lymphocytic exudate, ADA, Xpert MTB/RIF) and the IMPI trial result on steroids.`,
    `Know the special exceptions: aortic dissection and ventricular rupture (avoid needle, operate), purulent effusions (surgical drainage), and low-pressure tamponade (no raised JVP).`,
    `For an operative question, describe opening the pericardium anterior to the phrenic nerve, finger control of the wound, pledgeted polypropylene sutures and placing sutures beneath, not across, a coronary artery.`,
  ],

  clinicalPearls: [
    `A shocked patient with a stab wound in the precordial box has a cardiac injury and tamponade until a pericardial scan or an operation proves otherwise.`,
    `The patient with tamponade who is talking and sitting up may arrest the moment you lay them flat, sedate them or start positive pressure ventilation: have the surgeon scrubbed before induction.`,
    `When an aspirate from a medical effusion does not clot in the syringe, it has probably come from the pericardium; brisk, clotting, pulsatile blood suggests you may be in a ventricle, so stop and re-image.`,
    `A failed aspiration in a trauma patient with ultrasound evidence of haemopericardium means clot, not safety: take the patient to theatre.`,
    `Flat neck veins do not exclude tamponade in a bleeding patient; look at the heart with ultrasound rather than at the neck.`,
    `Sudden cessation of drainage from chest drains after cardiac surgery, with falling blood pressure, is tamponade from a blocked drain until proved otherwise.`,
    `A neonate with a central line who collapses suddenly should have the pericardium scanned at once; the catheter tip may have eroded through the atrium.`,
    `In a young adult with a large effusion, fever and weight loss in Nigeria, think tuberculosis first, test for HIV, and send the fluid for ADA and Xpert.`,
  ],

  commonMistakes: [
    `Waiting for the complete Beck triad before considering tamponade, or excluding tamponade because the neck veins are flat in a hypovolaemic patient.`,
    `Sending a hypotensive patient with a precordial wound for a chest radiograph, echocardiogram or CT outside the resuscitation room instead of scanning at the bedside and going to theatre.`,
    `Treating pericardiocentesis as definitive treatment for traumatic tamponade, or being reassured by a dry tap when clot is present.`,
    `Inducing general anaesthesia or starting positive pressure ventilation before the surgeon is scrubbed and ready to open the chest, causing cardiovascular collapse.`,
    `Giving diuretics or nitrates to a patient with a raised JVP and breathlessness who in fact has tamponade from a large effusion misdiagnosed as heart failure.`,
    `Performing needle pericardiocentesis for haemopericardium from aortic dissection instead of calling for emergency aortic surgery.`,
    `Failing to rescan after a negative initial FAST in a stable patient with a precordial wound, or missing a false negative caused by blood decompressing into a large haemothorax.`,
    `Draining a tuberculous effusion without sending fluid for ADA, mycobacterial tests and cytology, without testing for HIV, and without follow-up for constriction.`,
  ],

  references: [
    `O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapters on thoracic trauma and cardiac surgery.)`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921–2964.`,
    `Spodick DH. Acute cardiac tamponade. N Engl J Med. 2003;349(7):684–690.`,
    `Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159–173.`,
    `Mayosi BM, Ntsekhe M, Bosch J, et al; IMPI Trial Investigators. Prednisolone and Mycobacterium indicus pranii in tuberculous pericarditis. N Engl J Med. 2014;371(12):1121–1130.`,
    `Nicol AJ, Navsaria PH, Hommes M, et al. Sternotomy or drainage for a hemopericardium after penetrating trauma: a randomized controlled trial. Ann Surg. 2014;259(3):438–442.`,
    `Rozycki GS, Ballard RB, Feliciano DV, Schmidt JA, Pennington SD. Surgeon-performed ultrasound for the assessment of truncal injuries: lessons learned from 1540 patients. Ann Surg. 1998;228(4):557–567.`,
    `Moore EE, Feliciano DV, Mattox KL (eds). Trauma. 9th ed. New York: McGraw-Hill; 2021.`,
    `Ristić AD, Imazio M, Adler Y, et al. Triage strategy for urgent management of cardiac tamponade: a position statement of the European Society of Cardiology Working Group on Myocardial and Pericardial Diseases. Eur Heart J. 2014;35(34):2279–2284.`,
    `Beck CS. Two cardiac compression triads. JAMA. 1935;104(9):714–716.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 23-year-old man is brought to the emergency room 20 minutes after a stab wound just left of the sternum in the fourth intercostal space. He is restless, pulse 128/min, blood pressure 82/60 mmHg, neck veins flat and breath sounds equal. After 500 mL of crystalloid his blood pressure is 86/64 mmHg. What is the most appropriate next step?`,
      options: [
        `Chest radiograph to look for an enlarged cardiac silhouette`,
        `Subxiphoid ultrasound of the pericardium during the primary survey`,
        `Further 2 litres of crystalloid and reassessment of the neck veins`,
        `Formal transthoracic echocardiography in the cardiology department`,
        `Contrast-enhanced CT of the chest to assess the wound track`,
      ],
      correctAnswer: 1,
      explanation: `A stab wound in the precordial box with shock is cardiac injury until proved otherwise; flat neck veins are common in hypovolaemic (low-pressure) tamponade. The subxiphoid FAST view at the bedside confirms haemopericardium within a minute. The chest radiograph is usually normal in acute haemopericardium. Large crystalloid volumes worsen bleeding without fixing tamponade. Sending a shocked patient for formal echocardiography or CT outside the resuscitation room risks arrest in transit.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old woman with a large tuberculous pericardial effusion has a blood pressure of 100/70 mmHg on expiration. On slow cuff deflation during quiet breathing, Korotkoff sounds are first heard at 100 mmHg during expiration only and throughout respiration at 82 mmHg. Which statement best interprets this finding?`,
      options: [
        `It is a normal respiratory variation in systolic pressure`,
        `It indicates pulsus alternans from left ventricular failure`,
        `It is Kussmaul sign and suggests constrictive pericarditis`,
        `It is a pulsus paradoxus of 18 mmHg supporting tamponade physiology`,
        `It is a pulsus bisferiens suggesting aortic regurgitation`,
      ],
      correctAnswer: 3,
      explanation: `The difference between the pressure at which sounds are heard only in expiration and the pressure at which they are heard throughout is the paradox: 100 minus 82 equals 18 mmHg, above the 10 mmHg threshold. With a large effusion this supports tamponade. Normal variation is under 10 mmHg. Pulsus alternans is a beat-to-beat alternation in strength unrelated to respiration. Kussmaul sign concerns jugular venous pressure, not arterial pressure, and pulsus bisferiens is a double-peaked pulse.`,
    },
    {
      id: 'q3',
      question: `During echocardiography of a breathless patient with a 25 mm circumferential effusion, which finding most specifically indicates that the effusion is causing tamponade?`,
      options: [
        `Right ventricular collapse during diastole`,
        `A circumferential echo-free space larger than 20 mm`,
        `Fibrinous strands within the pericardial fluid`,
        `Thickening of the parietal pericardium`,
        `Mild left ventricular hypertrophy`,
      ],
      correctAnswer: 0,
      explanation: `Right ventricular diastolic collapse occurs when pericardial pressure exceeds right ventricular diastolic pressure and is one of the more specific echocardiographic signs of tamponade. The size of an effusion grades it but does not define haemodynamic compromise; slowly accumulated large effusions may be tolerated. Fibrinous strands suggest an exudate such as tuberculosis. Pericardial thickening suggests constriction or chronic inflammation, and left ventricular hypertrophy is unrelated and may even prevent chamber collapse.`,
    },
    {
      id: 'q4',
      question: `A 28-year-old man with a precordial stab wound and haemopericardium on FAST becomes more hypotensive while the theatre is being prepared. A doctor performs subxiphoid needle aspiration and withdraws only 5 mL of blood, after which nothing more can be aspirated. The patient remains hypotensive. What is the best interpretation and action?`,
      options: [
        `The FAST was a false positive and the patient should be investigated for another cause of shock`,
        `Repeat the needle aspiration through the apical approach`,
        `Start a noradrenaline infusion and observe in the intensive care unit`,
        `Insert a left chest drain to treat a presumed haemothorax`,
        `Clotted haemopericardium is likely and the patient needs immediate sternotomy or thoracotomy`,
      ],
      correctAnswer: 4,
      explanation: `Fresh haemopericardium in trauma often clots, so a needle may aspirate little or nothing despite tamponade. A dry or poor tap must not be taken as reassurance; the patient needs immediate operative release and repair. Assuming a false positive scan ignores the mechanism and findings. Repeated needling risks cardiac and coronary injury without solving the clot. Vasopressors only buy minutes, and a chest drain treats a haemothorax that has not been demonstrated.`,
    },
    {
      id: 'q5',
      question: `A haemodynamically unstable patient with a stab wound and tamponade is being prepared for sternotomy. The anaesthetist wishes to induce general anaesthesia and intubate in the anaesthetic room while the surgeons scrub. Why is this dangerous?`,
      options: [
        `Intubation stimulates the vagus nerve and causes atrial fibrillation`,
        `Neuromuscular blockade increases pericardial bleeding`,
        `Vasodilatation from induction agents and positive pressure ventilation reduce venous return and can cause arrest`,
        `Induction agents depress myocardial contractility, which is the main compensatory mechanism in tamponade`,
        `Intubation raises the pulmonary artery pressure and causes right ventricular rupture`,
      ],
      correctAnswer: 2,
      explanation: `In tamponade, filling depends on venous return and sympathetic tone. Induction agents cause vasodilatation and loss of sympathetic drive, and positive intrathoracic pressure further reduces venous return, so patients often arrest at induction. The surgeon should be scrubbed with the chest prepped before induction. Tachycardia and vasoconstriction, not contractility, are the main compensations. Vagal atrial fibrillation, increased bleeding from paralysis and ventricular rupture from intubation are not the recognised mechanisms.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old woman is admitted with a three-month history of breathlessness, night sweats, weight loss and abdominal swelling. She has a raised JVP, hepatomegaly, ascites and a globular heart on chest X-ray. Echocardiography shows a 30 mm effusion with fibrin strands and right atrial collapse. HIV test is positive. Pericardial fluid is a lymphocytic exudate. Which test on the fluid best supports the most likely diagnosis?`,
      options: [
        `Adenosine deaminase level`,
        `Amylase level`,
        `Triglyceride level`,
        `Haematocrit compared with venous blood`,
        `Rheumatoid factor`,
      ],
      correctAnswer: 0,
      explanation: `The picture of a subacute large exudative lymphocytic effusion with constitutional symptoms in an HIV-positive patient in Africa strongly suggests tuberculous pericarditis. A raised adenosine deaminase in pericardial fluid supports this diagnosis, alongside Xpert MTB/RIF and culture. Amylase is raised with oesophageal rupture or pancreatitis, triglyceride in chylopericardium, and the haematocrit helps to distinguish frank haemorrhage. Rheumatoid factor is not a useful test for this presentation.`,
    },
    {
      id: 'q7',
      question: `A 62-year-old man presents with sudden severe tearing chest pain radiating to the back, a blood pressure of 85/50 mmHg in the right arm and 60/40 mmHg in the left, and a new early diastolic murmur. Bedside echocardiography shows a dilated aortic root with an intimal flap and a moderate pericardial effusion with right atrial collapse. What is the most appropriate management?`,
      options: [
        `Immediate needle pericardiocentesis with complete drainage of the effusion`,
        `Intravenous beta blocker and admission to the cardiac care unit`,
        `Emergency surgical repair of the aorta, avoiding routine needle drainage`,
        `Thrombolysis for presumed acute myocardial infarction`,
        `Intravenous furosemide and nitrate infusion`,
      ],
      correctAnswer: 2,
      explanation: `This is a type A aortic dissection with haemopericardium. Needle drainage can raise arterial pressure and extend the dissection or cause free rupture, so the definitive and recommended treatment is emergency aortic surgery; only controlled small-volume drainage is allowed in extremis when surgery is unavailable. Beta blockade alone is inappropriate in a hypotensive patient with tamponade. Thrombolysis could be fatal, and diuretics with nitrates reduce preload and precipitate collapse.`,
    },
    {
      id: 'q8',
      question: `A 19-year-old man is brought in after a single stab wound to the left chest. He lost his pulse two minutes before arrival, and paramedics report he was talking at the scene. The monitor shows PEA. A trained surgeon is present and theatre is available. What is the most appropriate immediate step?`,
      options: [
        `Continue closed chest compressions and give adrenaline for 20 minutes before reassessing`,
        `Perform blind subxiphoid needle aspiration and continue external CPR`,
        `Insert bilateral chest drains and transfer to the CT scanner`,
        `Declare death because traumatic arrest has a negligible survival`,
        `Perform resuscitative left anterolateral thoracotomy and open the pericardium`,
      ],
      correctAnswer: 4,
      explanation: `Penetrating thoracic injury with recent signs of life and arrest just before arrival is the strongest indication for resuscitative thoracotomy, which releases tamponade, controls the cardiac wound and allows internal massage. Prolonged external CPR is ineffective in tamponade or empty hearts. Needle aspiration often fails because of clot. Chest drains may be needed but CT has no place in arrest, and outcomes in this group are good enough that death should not be declared.`,
    },
    {
      id: 'q9',
      question: `A 25-year-old man with a stab wound in the left parasternal region is stable. The pericardial FAST view shows no fluid, but the left pleural view shows a large haemothorax, and a chest drain immediately drains 1,600 mL of blood. What is the most important concern?`,
      options: [
        `The pericardial scan is reliable, so cardiac injury is excluded`,
        `A cardiac wound may be decompressing into the pleura, causing a false negative pericardial scan`,
        `The haemothorax is from the internal thoracic artery and will stop with observation`,
        `He requires CT pulmonary angiography to exclude pulmonary embolism`,
        `He should have pericardiocentesis to confirm the negative FAST`,
      ],
      correctAnswer: 1,
      explanation: `When a cardiac wound communicates with a torn pericardium, blood drains into the pleural cavity and the pericardial view may show little fluid, a recognised false negative. An immediate drain output of this size after a precordial wound also mandates thoracotomy. Assuming the pericardial scan excludes injury is the classic error. Internal thoracic artery bleeding at this volume does not stop with observation. Pulmonary embolism is irrelevant, and pericardiocentesis without fluid is dangerous.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old woman with known lung cancer has a large pericardial effusion and is short of breath. She is given intravenous furosemide on the ward for presumed heart failure. An hour later she is confused and her blood pressure is 70/50 mmHg. What is the most likely explanation?`,
      options: [
        `Hypokalaemia from furosemide causing ventricular arrhythmia`,
        `Anaphylaxis to furosemide`,
        `Progression of pulmonary metastases`,
        `Reduced preload from diuresis precipitating decompensated tamponade`,
        `Hyponatraemic encephalopathy`,
      ],
      correctAnswer: 3,
      explanation: `In tamponade, filling depends on high venous pressure. A diuretic lowers preload and can convert compensated tamponade into shock, particularly when a large malignant effusion has been mistaken for heart failure. She needs urgent echocardiography and pericardiocentesis. Hypokalaemic arrhythmia within an hour is unlikely and would show on the monitor. Anaphylaxis to furosemide is rare and would produce other features. Metastatic progression and hyponatraemia do not explain sudden hypotension after a diuretic.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man with a free-flowing 25 mm circumferential effusion and tamponade from presumed tuberculosis is to undergo pericardiocentesis. Which technique is most appropriate?`,
      options: [
        `Blind apical needle aspiration without imaging, removing all fluid as fast as possible`,
        `Needle aspiration with the patient lying flat, needle aimed at the right shoulder`,
        `Echo-guided aspiration with the patient semi-recumbent, followed by a pigtail catheter left for drainage`,
        `Aspiration through the fourth intercostal space just lateral to the sternal edge`,
        `Aspiration only after the patient has been intubated and ventilated`,
      ],
      correctAnswer: 2,
      explanation: `Echo-guided pericardiocentesis in the semi-recumbent position, with insertion of a pigtail catheter over a wire for continued drainage, is the standard approach for a free-flowing medical effusion; it improves safety and reduces recurrence. Blind apical puncture and very rapid drainage increase injury and decompression syndrome risks. Lying flat and aiming at the right shoulder are incorrect. A parasternal puncture close to the sternum risks the internal thoracic artery, and ventilation before drainage may precipitate collapse.`,
    },
    {
      id: 'q12',
      question: `Which physiological mechanism best explains why acute haemopericardium of 150 mL can cause cardiac arrest, while a tuberculous effusion of 1,500 mL may present only with breathlessness?`,
      options: [
        `The rate of accumulation determines whether the pericardium can stretch, shifting the pressure–volume curve`,
        `Blood is denser than serous fluid and compresses the heart more`,
        `Tuberculous fluid is absorbed by the epicardium as fast as it forms`,
        `Acute haemopericardium causes coronary vasospasm`,
        `The left ventricle hypertrophies to resist chronic effusions`,
      ],
      correctAnswer: 0,
      explanation: `The pericardium has a small reserve volume and then a steep pressure–volume curve. Over weeks it stretches and remodels, shifting the curve to the right so that large chronic effusions are tolerated; in minutes it cannot, so a small volume raises pressure steeply. Fluid density does not materially change pericardial pressure. Effusions accumulate because formation exceeds absorption. Coronary vasospasm and ventricular hypertrophy are not the explanations.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old man presents in shock two days after an inferior myocardial infarction. He has a raised JVP that rises further on inspiration, clear lung fields and hypotension that worsened after sublingual nitrate. ECG shows ST elevation in V4R. Echocardiography shows a dilated, poorly contracting right ventricle and no pericardial effusion. What is the most likely diagnosis?`,
      options: [
        `Cardiac tamponade from free wall rupture`,
        `Tension pneumothorax`,
        `Constrictive pericarditis`,
        `Massive pulmonary embolism`,
        `Right ventricular infarction`,
      ],
      correctAnswer: 4,
      explanation: `Inferior infarction with ST elevation in V4R, raised JVP with Kussmaul sign, clear lungs, nitrate sensitivity and a dilated hypokinetic right ventricle without effusion is right ventricular infarction, an important mimic of tamponade. Free wall rupture would produce a pericardial effusion. Tension pneumothorax has unilateral chest signs. Constriction is chronic with a thickened pericardium. Massive pulmonary embolism also dilates the RV, but the recent inferior infarction, V4R elevation and nitrate sensitivity point to RV infarction.`,
    },
    {
      id: 'q14',
      question: `A haemodynamically stable 30-year-old man with a precordial stab wound has haemopericardium found at a subxiphoid pericardial window in a major trauma centre. After washout, there is no further bleeding. According to the randomised trial evidence from Cape Town, what is an acceptable option in this unit?`,
      options: [
        `Mandatory median sternotomy in every case`,
        `Closure of the window without a drain and early discharge`,
        `Repeat pericardiocentesis every six hours`,
        `Pericardial washout and drainage without sternotomy, with sternotomy available if bleeding recurs`,
        `Left anterolateral thoracotomy to inspect the posterior heart`,
      ],
      correctAnswer: 3,
      explanation: `Nicol and colleagues randomised stable patients with haemopericardium at window, in whom bleeding had stopped, to drainage or sternotomy; drainage and washout was safe and shortened hospital stay. This applies to experienced trauma units with sternotomy immediately available. Mandatory sternotomy was the older teaching but is no longer the only option. Closing without a drain removes the safety net. Repeated needle aspiration and a routine thoracotomy are not supported.`,
    },
    {
      id: 'q15',
      question: `At resuscitative thoracotomy for a left chest stab wound, the surgeon finds a tense, blue pericardium. How should the pericardium be opened?`,
      options: [
        `Transversely across the front of the heart at the level of the atrioventricular groove`,
        `Longitudinally, anterior and parallel to the phrenic nerve`,
        `Longitudinally, posterior to the phrenic nerve along the lung hilum`,
        `By needle aspiration through the opened chest only`,
        `By a small stab incision over the apex without extending it`,
      ],
      correctAnswer: 1,
      explanation: `The pericardium is opened longitudinally, anterior to and parallel with the left phrenic nerve, from the apex towards the aortic root, to release clot and deliver the heart while preserving the nerve. A transverse incision risks the coronary arteries and gives poor exposure. Opening behind the nerve near the hilum risks the nerve and the pulmonary vessels. Needle aspiration and a small apical stab do not evacuate clot or allow wound repair and cardiac massage.`,
    },
    {
      id: 'q16',
      question: `During repair of a 1.5 cm right ventricular stab wound adjacent to the left anterior descending artery, which technique is most appropriate?`,
      options: [
        `Ligation of the left anterior descending artery to gain access to the wound`,
        `Simple sutures passing across the artery to close the wound edges`,
        `Electrocautery to the wound edges until bleeding stops`,
        `Application of skin staples as the definitive repair`,
        `Pledgeted horizontal mattress polypropylene sutures placed beneath the artery`,
      ],
      correctAnswer: 4,
      explanation: `Wounds beside a coronary artery are closed with horizontal mattress sutures passed beneath the artery, usually pledgeted to stop them cutting through friable muscle, so that the vessel is neither narrowed nor occluded. Ligating or sewing across the left anterior descending artery causes a large anterior infarction. Cautery does not close a ventricular wound. Staples can be a temporary measure in desperate situations but are not a definitive repair.`,
    },
    {
      id: 'q17',
      question: `Four hours after coronary artery bypass grafting, a patient's blood pressure falls, central venous pressure rises, urine output falls and the mediastinal drains, which were draining briskly, suddenly stop draining. Transthoracic echocardiography is technically poor. What is the most likely diagnosis?`,
      options: [
        `Regional tamponade from clot after the drains have blocked`,
        `Hypovolaemia from inadequate fluid replacement`,
        `Perioperative myocardial infarction of the inferior wall`,
        `Vasoplegic syndrome from cardiopulmonary bypass`,
        `Tension pneumothorax on the side of the internal thoracic artery harvest`,
      ],
      correctAnswer: 0,
      explanation: `Sudden cessation of drainage with falling blood pressure, rising venous pressure and oliguria after cardiac surgery strongly suggests clotted drains and tamponade, often regional and poorly seen on transthoracic echo; transoesophageal echocardiography or re-exploration is needed. Hypovolaemia would lower venous pressure. Infarction and vasoplegia do not explain the sudden drain cessation. Tension pneumothorax is possible after mammary harvest but would produce unilateral chest signs and rising airway pressures.`,
    },
    {
      id: 'q18',
      question: `A 6-year-old boy in a rural hospital has fever for ten days, a recent staphylococcal skin abscess, tachycardia, hepatomegaly and a large pericardial effusion with thick echogenic material and loculations on ultrasound. What is the most appropriate definitive management?`,
      options: [
        `Oral antibiotics and repeat ultrasound in two weeks`,
        `Anti-tuberculous therapy without drainage`,
        `Surgical drainage through a subxiphoid window with intravenous antibiotics`,
        `Repeated small-volume needle aspirations daily`,
        `High-dose aspirin and colchicine`,
      ],
      correctAnswer: 2,
      explanation: `Purulent pericarditis in a child, often staphylococcal and notable in tropical Africa, is a surgical emergency. The thick loculated pus drains poorly by needle, so surgical drainage through a subxiphoid window with irrigation and intravenous antibiotics guided by culture is preferred. Oral antibiotics and observation allow rapid progression to tamponade and death. Empirical anti-tuberculous therapy without drainage misses the diagnosis. Anti-inflammatory therapy alone is for viral or idiopathic pericarditis.`,
    },
    {
      id: 'q19',
      question: `A preterm neonate with a percutaneously inserted central catheter suddenly becomes bradycardic and poorly perfused. Chest X-ray shows the catheter tip projecting over the right atrium. What is the most important immediate investigation?`,
      options: [
        `Blood culture and septic screen before antibiotics`,
        `Bedside ultrasound of the pericardium`,
        `Cranial ultrasound for intraventricular haemorrhage`,
        `Repeat chest X-ray with a lateral view`,
        `Serum electrolytes and glucose`,
      ],
      correctAnswer: 1,
      explanation: `A central catheter whose tip lies within the heart can erode the atrial wall and cause sudden tamponade, which is reversible with prompt aspiration. A bedside pericardial ultrasound is the key immediate test. Sepsis, intraventricular haemorrhage and metabolic disturbance must also be considered but do not take priority over a rapidly reversible cause. A repeat X-ray wastes time and does not show the effusion reliably.`,
    },
    {
      id: 'q20',
      question: `A 29-year-old woman at 32 weeks' gestation has a large pericardial effusion with tamponade from presumed tuberculosis. Which measure is most appropriate while preparing for drainage?`,
      options: [
        `Lay her supine to improve cerebral perfusion`,
        `Defer echocardiography until after delivery to protect the fetus`,
        `Give intravenous furosemide to reduce pulmonary congestion`,
        `Position her with left lateral tilt or manual uterine displacement and proceed to echo-guided pericardiocentesis`,
        `Arrange immediate caesarean section before any drainage`,
      ],
      correctAnswer: 3,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava when the mother lies supine, reducing venous return and worsening tamponade, so left lateral tilt or manual uterine displacement is essential. Echo-guided pericardiocentesis is safe in pregnancy. Echocardiography is entirely safe and must not be deferred. Diuretics reduce preload and may cause collapse. Delivery does not treat maternal tamponade and should not delay drainage.`,
    },
    {
      id: 'q21',
      question: `Which ECG finding is most specific for a large pericardial effusion with tamponade?`,
      options: [
        `Electrical alternans`,
        `Sinus tachycardia`,
        `Diffuse ST elevation with PR depression`,
        `Right bundle branch block`,
        `Prolonged QT interval`,
      ],
      correctAnswer: 0,
      explanation: `Electrical alternans, a beat-to-beat change in QRS amplitude or axis, reflects the heart swinging within a large effusion and is highly specific, though insensitive, for tamponade. Sinus tachycardia is almost universal but non-specific. Diffuse ST elevation with PR depression indicates pericarditis, which may occur with or without effusion. Right bundle branch block and QT prolongation are not features of tamponade.`,
    },
    {
      id: 'q22',
      question: `In which of the following patients with a large pericardial effusion is pulsus paradoxus most likely to be absent despite true tamponade?`,
      options: [
        `A young woman with a viral effusion breathing spontaneously`,
        `A man with a tuberculous effusion and normal ventricular function`,
        `A patient with severe aortic regurgitation`,
        `A patient with a malignant effusion and sinus tachycardia`,
        `A patient with a uraemic effusion awaiting dialysis`,
      ],
      correctAnswer: 2,
      explanation: `Pulsus paradoxus depends on exaggerated ventricular interdependence. In severe aortic regurgitation, the left ventricle fills from the aorta as well as the left atrium, so its inspiratory filling does not fall in the usual way and the paradox may be absent. The same applies to severe left ventricular dysfunction, atrial septal defect, loculated effusions and positive pressure ventilation. The other patients, breathing spontaneously with normal interdependence, would be expected to show it.`,
    },
    {
      id: 'q23',
      question: `A 35-year-old man with HIV and confirmed tuberculous pericarditis has had his effusion drained. Regarding adjunctive prednisolone, which statement best reflects the IMPI trial and the ESC 2015 guidance?`,
      options: [
        `Prednisolone significantly reduced mortality and is mandatory for all patients`,
        `Prednisolone prevented all cases of constriction and replaces pericardiectomy`,
        `Prednisolone is contraindicated in all patients with tuberculosis`,
        `Prednisolone should replace anti-tuberculous therapy in HIV-positive patients`,
        `Prednisolone did not reduce the combined outcome and increased HIV-associated cancers, so it is generally avoided in HIV-positive patients`,
      ],
      correctAnswer: 4,
      explanation: `In the IMPI trial, prednisolone did not reduce the composite of death, cardiac tamponade requiring drainage or constriction, although it reduced constriction and hospitalisation; it increased HIV-associated cancers. The ESC 2015 guideline therefore suggests steroids may be considered in HIV-negative patients and avoided in HIV-positive patients. It did not reduce mortality or abolish constriction. Steroids are not universally contraindicated and never replace anti-tuberculous drugs.`,
    },
    {
      id: 'q24',
      question: `A patient is on chronic haemodialysis with a large pericardial effusion. After a session with large fluid removal, he becomes hypotensive. His jugular venous pressure is not visible, but echocardiography shows right atrial and right ventricular diastolic collapse. Which term best describes this situation?`,
      options: [
        `Effusive-constrictive pericarditis`,
        `Low-pressure tamponade`,
        `Regional tamponade`,
        `Pericardial decompression syndrome`,
        `Constrictive pericarditis`,
      ],
      correctAnswer: 1,
      explanation: `In low-pressure tamponade, hypovolaemia (here from fluid removal on dialysis) lowers intracardiac pressures, so even a modest pericardial pressure compresses the chambers; the JVP is not raised and echocardiography makes the diagnosis. A cautious fluid bolus and drainage help. Effusive-constrictive disease has persistently high filling pressures after drainage. Regional tamponade involves loculated fluid on one or two chambers. Decompression syndrome follows drainage, and constriction has no effusion causing collapse.`,
    },
    {
      id: 'q25',
      question: `In a district hospital without a cardiothoracic surgeon, a 24-year-old man with a precordial stab wound has tamponade confirmed on ultrasound and is deteriorating. The nearest cardiothoracic unit is three hours away. A general surgeon trained in trauma is present. What is the most appropriate course?`,
      options: [
        `Transfer immediately by road without intervention`,
        `Give large volumes of crystalloid and transfer when the blood pressure improves`,
        `Intubate and ventilate before transfer to protect the airway`,
        `Release the tamponade locally (needle as a bridge, then window, sternotomy or thoracotomy) and control the wound before considering transfer`,
        `Observe in the ward and repeat ultrasound in six hours`,
      ],
      correctAnswer: 3,
      explanation: `A deteriorating patient with tamponade is unlikely to survive a three-hour journey. The tamponade should be released locally, by needle aspiration as a bridge and then by a window, sternotomy or thoracotomy with control of the cardiac wound by a trained surgeon, before transfer for any further care. Transfer without intervention or with large crystalloid volumes risks death in transit. Intubation without opening the pericardium can cause arrest, and observation is unsafe.`,
    },
  ],
};

export default article;
