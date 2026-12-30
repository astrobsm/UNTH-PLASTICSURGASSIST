import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Intra-abdominal Hypertension and Abdominal Compartment Syndrome`,

  overview: `Every surgeon has seen the patient: a young man brought in after a road traffic crash, taken to theatre for a ruptured spleen and a mesenteric tear, given many litres of crystalloid and several units of blood, and closed tightly at the end of a long night. By the next morning he is on the ventilator in the intensive care unit with a tense, distended abdomen, rising airway pressures, a falling urine output and a blood pressure that will not hold without more fluid. More fluid is given, the abdomen becomes tighter, and the cycle accelerates. That patient has abdominal compartment syndrome (ACS), and unless someone measures the intra-abdominal pressure and acts on it, he will die of multiple organ failure that was both predictable and treatable.

The abdomen behaves as a closed compartment with a limited ability to stretch. When its contents increase faster than its walls can accommodate them, the pressure inside rises, and that pressure is transmitted to every organ within it and, through the diaphragm, to the chest and the head. Intra-abdominal hypertension (IAH) is the graded rise in this pressure; ACS is the point at which the pressure causes new organ dysfunction. The two are not rare curiosities of trauma surgery. They occur in emergency general surgery, severe acute pancreatitis, sepsis, major burns, ruptured abdominal aortic aneurysm, liver disease with tense ascites, large incisional hernia repair and in neonates after closure of abdominal wall defects. Because the clinical examination of the abdomen is unreliable for detecting raised pressure, the diagnosis depends on measurement, and the simplest measurement is through the urinary catheter that almost every critically ill patient already has.

This lecture follows the framework of the World Society of the Abdominal Compartment Syndrome (WSACS, now the Abdominal Compartment Society), whose consensus definitions and clinical practice guidelines are the international reference. It begins with definitions and the historical background, then covers epidemiology and risk factors, the applied physiology of the abdominal compartment, and the pathophysiology of organ dysfunction system by system. It sets out the grading of IAH, the types of ACS and the classification of the open abdomen, the clinical features and the technique and pitfalls of intra-abdominal pressure measurement, and then the stepwise medical management, the indications and technique of decompressive laparotomy, the management of the open abdomen and temporary abdominal closure, and the long road to definitive abdominal wall closure. Specific settings (trauma, burns, pancreatitis, peritonitis, hernia surgery), special groups (children, pregnant women, the obese and the elderly), complications and prognosis are considered in turn. A final section addresses practice in resource-limited settings such as ours, where commercial monitoring kits and negative pressure devices may not be available but where the principles, and a manometer made from a giving set and a ruler, can still save lives.

For the final-year student, the core requirement is to know the definitions, to recognise who is at risk, to understand why a tense abdomen causes oliguria and hypoxia, and to know that the treatment of established ACS is decompression. For the resident preparing for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, the lecture provides the depth required to discuss the pathophysiology, defend a management algorithm, perform and troubleshoot bladder pressure measurement, and manage the open abdomen to closure.`,

  learningObjectives: [
    `Define intra-abdominal pressure, intra-abdominal hypertension, abdominal compartment syndrome and abdominal perfusion pressure according to the WSACS consensus, and state the normal values in adults and children`,
    `Grade intra-abdominal hypertension and classify abdominal compartment syndrome as primary, secondary or recurrent, giving clinical examples of each`,
    `Identify patients at risk of intra-abdominal hypertension from the four major groups of risk factors and institute appropriate pressure monitoring`,
    `Explain the pathophysiological effects of raised intra-abdominal pressure on the cardiovascular, respiratory, renal, gastrointestinal, hepatic and central nervous systems, including the misleading effect on filling pressures`,
    `Perform and interpret intravesical pressure measurement, including the standard technique, low-cost improvised methods and the common sources of error`,
    `Outline the stepwise non-operative management of intra-abdominal hypertension using the five therapeutic targets of the WSACS algorithm`,
    `State the indications for and describe the technique of decompressive laparotomy, including anticipation and management of reperfusion syndrome`,
    `Describe the classification of the open abdomen, the options for temporary abdominal closure and the strategies for achieving early definitive fascial closure while avoiding enteroatmospheric fistula`,
    `Adapt the prevention, monitoring and management of intra-abdominal hypertension to children, pregnant women, the obese and practice in resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Grading and Classification`,
      content: `Precise definitions matter in this subject because, before the consensus work that began with the first world congress in 2004, studies used different thresholds and different measurement methods, and their results could not be compared. The WSACS consensus definitions, first published in 2006 and updated in 2013, are now used almost universally and are the definitions expected in examinations.`,
      subsections: [
        {
          title: `Historical background`,
          content: `The effects of raised abdominal pressure on breathing and urine output were described in the nineteenth century by physiologists such as Marey and Wendt, and later surgeons recognised that closing the abdomen under tension after repair of large hernias or abdominal wall defects in infants could cause respiratory failure. Gross, in his description of the staged repair of omphalocele, emphasised that forcing the viscera back into a small abdomen could be fatal.

The modern era began in the 1980s. Kron, Harman and Nolan in 1984 described measurement of intra-abdominal pressure through the urinary bladder and showed that oliguric patients with high pressures after major abdominal operations improved after re-exploration and decompression. The expansion of damage control surgery for trauma in the 1990s produced a new population of patients who received massive resuscitation and developed ACS, and Burch and colleagues proposed one of the first grading systems. The concept of secondary ACS, in patients with no abdominal injury at all but who had received massive resuscitation for extra-abdominal trauma or burns, was established in the late 1990s and early 2000s. WSACS was founded in 2004 and published its definitions in 2006, its first management guidelines in 2007, and the updated consensus definitions and clinical practice guidelines in 2013, the latter using the GRADE methodology.`,
        },
        {
          title: `The WSACS consensus definitions`,
          content: `The key definitions from the 2013 consensus are summarised below. They should be learnt word for word.

| Term | Definition |
| --- | --- |
| Intra-abdominal pressure (IAP) | The steady-state pressure concealed within the abdominal cavity |
| Reference standard measurement | Intermittent intravesical pressure, with a maximal instillation volume of 25 mL of sterile saline |
| Expression of IAP | In mmHg, measured at end-expiration in the supine position after ensuring abdominal muscle contractions are absent, with the transducer zeroed at the mid-axillary line |
| Normal IAP | About 5–7 mmHg in critically ill adults |
| Intra-abdominal hypertension (IAH) | Sustained or repeated pathological elevation of IAP of 12 mmHg or more |
| Abdominal compartment syndrome (ACS) | Sustained IAP above 20 mmHg (with or without an APP below 60 mmHg) associated with new organ dysfunction or failure |
| Abdominal perfusion pressure (APP) | Mean arterial pressure minus IAP |
| Primary ACS | ACS associated with injury or disease in the abdominopelvic region that frequently requires early surgical or interventional radiological intervention |
| Secondary ACS | ACS due to conditions that do not originate from the abdominopelvic region |
| Recurrent ACS | ACS that redevelops after previous surgical or medical treatment of primary or secondary ACS |

Two features of these definitions deserve emphasis. First, IAH is defined by a sustained or repeated elevation; a single high reading during coughing, straining or a ventilator dyssynchrony does not count. Second, ACS is defined by the combination of pressure and new organ dysfunction. A patient with an IAP of 24 mmHg but normal and stable organ function has grade III IAH, not ACS, although he is at very high risk and needs urgent attention.`,
        },
        {
          title: `Derived and related concepts`,
          content: `Several derived quantities help to explain the effects of IAP on organ perfusion.

- **Abdominal perfusion pressure (APP)** is MAP minus IAP. It is analogous to cerebral perfusion pressure and describes the net pressure driving blood into the abdominal viscera. An APP below 60 mmHg has been associated with worse survival in observational studies.
- **Filtration gradient (FG)** is the mechanical force across the glomerulus. It is the glomerular filtration pressure (approximately MAP minus IAP) minus the proximal tubular pressure (approximately equal to IAP), so FG is approximately MAP minus twice the IAP. This explains why the kidney is so sensitive to raised IAP: each rise in IAP has double the effect on filtration that it has on perfusion.
- **Abdominal compliance** is the change in abdominal volume per unit change in IAP. It is a measure of how easily the abdomen expands and is determined mainly by the elasticity of the abdominal wall and diaphragm.
- **Polycompartment syndrome** describes the situation in which two or more anatomical compartments (abdomen, thorax, cranium, limbs, pelvis) have raised pressures simultaneously, each worsening the others.
- **Abdominal thoracic index** describes the proportion of IAP transmitted to the thorax; on average about half is transmitted, but the range between patients is wide.
- **Open abdomen** is any abdomen requiring temporary abdominal closure because the skin and fascia are not closed after laparotomy, and **lateralisation of the abdominal wall** is the progressive retraction of the musculofascial edges away from the midline that makes delayed closure difficult.`,
        },
        {
          title: `Grades of intra-abdominal hypertension`,
          content: `| Grade | IAP (mmHg) | Usual implication |
| --- | --- | --- |
| I | 12–15 | Monitor; start general preventive measures and treat the cause |
| II | 16–20 | Escalate non-operative measures; close monitoring for organ dysfunction |
| III | 21–25 | Aggressive non-operative management; ACS likely if organ dysfunction present; prepare for decompression |
| IV | Above 25 | Very high risk; decompression usually required if organ dysfunction present or pressure persistent |

The grade is only part of the assessment. A patient with grade II IAH and a falling cardiac output, rising lactate and oliguria may be in more danger than a patient with grade III IAH whose organs are functioning and whose pressure is falling. The trend over serial measurements is more informative than any single value.`,
        },
        {
          title: `Primary, secondary and recurrent ACS`,
          content: `| Type | Mechanism | Typical examples |
| --- | --- | --- |
| Primary | Injury or disease in the abdominopelvic region, often needing early surgery or interventional radiology | Abdominal trauma with haemoperitoneum, ruptured abdominal aortic aneurysm, severe acute pancreatitis, generalised peritonitis, pelvic fracture with retroperitoneal haematoma, liver transplantation, packing after damage control surgery |
| Secondary | Conditions outside the abdominopelvic region, usually through capillary leak and massive resuscitation | Major burns, septic shock from pneumonia or soft tissue infection, extra-abdominal trauma with massive resuscitation, cardiac arrest with prolonged resuscitation |
| Recurrent | ACS that redevelops after previous treatment of primary or secondary ACS | Early closure of the open abdomen under tension, recurrent ACS within a temporary closure that is too tight, renewed haemorrhage or fluid overload |

Recurrent ACS was formerly called tertiary ACS. It is important to recognise that ACS can develop in an open abdomen if the temporary closure does not allow enough expansion; the open abdomen is not proof against ACS, and IAP should still be measured.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `IAH is common in critically ill patients, and ACS, although less common, carries a high mortality. Reported frequencies vary widely with the population studied, the threshold used and how often pressure is measured. Multicentre observational studies in mixed intensive care populations, many led by Malbrain and colleagues, found IAH (IAP of 12 mmHg or more) in roughly a third to a half of patients at some point in their stay, and ACS in a smaller proportion, of the order of a few per cent to around ten per cent depending on case mix. IAH on admission or developing during the stay has been independently associated with mortality in several cohorts. The incidence of ACS in trauma fell after the widespread adoption of damage control resuscitation with restricted crystalloid, illustrating that much secondary ACS is iatrogenic.`,
      subsections: [
        {
          title: `Risk factors for IAH and ACS`,
          content: `WSACS groups the risk factors by the mechanism through which they raise IAP. Any patient admitted to the intensive care unit or with new or progressive organ failure should be screened against this list, and IAP should be measured if any risk factor is present.

| Mechanism | Examples |
| --- | --- |
| Diminished abdominal wall compliance | Abdominal surgery with tight closure, major trauma, major burns with circumferential truncal eschar, prone positioning, raised head of bed, high body mass index and central obesity, repair of large incisional hernia with loss of domain |
| Increased intraluminal contents | Gastroparesis, gastric distension, ileus, colonic pseudo-obstruction, volvulus, mechanical bowel obstruction |
| Increased intra-abdominal contents | Haemoperitoneum, pneumoperitoneum, ascites, liver dysfunction with ascites, intra-abdominal or retroperitoneal masses and haematoma, peritoneal dialysis, abdominal packing, acute pancreatitis with collections |
| Capillary leak and fluid resuscitation | Massive fluid resuscitation or a large positive fluid balance (an often quoted threshold is more than 5 L in 24 hours), multiple transfusions (more than 10 units in 24 hours), acidosis, hypothermia, coagulopathy, sepsis and septic shock, major burns, damage control laparotomy |
| Others | Age, bacteraemia, mechanical ventilation, PEEP above 10 cmH2O, peritonitis, pneumonia, shock or hypotension, oliguria |

The triad of acidosis, hypothermia and coagulopathy, familiar from damage control surgery, is also a marker of high risk for ACS, because the patients who have it are those who have received the most resuscitation and whose tissues are leaking most.`,
        },
        {
          title: `The Nigerian and West African context`,
          content: `There are no large population-based data on the incidence of IAH or ACS in Nigeria or West Africa, and published reports from the region are mainly small single-centre series and case reports. It is therefore not possible to give reliable local incidence figures. What can be said with confidence is that the conditions that produce IAH are common in our practice: penetrating and blunt abdominal trauma from road traffic crashes and violence, late presentation of generalised peritonitis from typhoid ileal perforation and perforated peptic ulcer, intestinal obstruction from sigmoid volvulus and adhesions, severe acute pancreatitis, large burns, obstetric haemorrhage, and neonatal abdominal wall defects such as gastroschisis and omphalocele. Many of these patients present late, after long transfers, already dehydrated, septic and with grossly distended bowel, and many then receive large volumes of crystalloid because blood products are scarce.

Routine IAP monitoring is not yet standard in many intensive care units in the region, so ACS is probably underdiagnosed, being recorded instead as postoperative renal failure, respiratory failure or sepsis. The practical lesson for the resident is that the risk factors are everywhere, and that the only way to know the IAP is to measure it.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology of the Abdomen`,
      content: `The abdominal cavity is bounded by relatively rigid structures (the vertebral column, the pelvis and the costal margin) and by flexible ones (the diaphragm and the anterolateral abdominal wall). Its contents (the viscera, their blood, the intraluminal gas, fluid and faeces, and any peritoneal or retroperitoneal fluid) are largely incompressible liquids and soft tissues. The pressure within this compartment therefore depends on the relationship between the volume of the contents and the compliance of the walls.`,
      subsections: [
        {
          title: `The pressure–volume relationship`,
          content: `The abdominal pressure–volume curve is not linear. At low volumes, the abdominal wall stretches easily and large increases in volume produce only small rises in pressure, which is why laparoscopic insufflation of 3–5 L of carbon dioxide raises IAP only to around 12–15 mmHg, and why patients with slowly accumulating ascites or large tumours tolerate enormous volumes. Beyond a critical volume, compliance falls steeply and small further increases in volume cause large rises in pressure. Conversely, on this steep part of the curve, removing a small volume (by nasogastric aspiration, paracentesis or neuromuscular blockade) produces a disproportionately large fall in pressure, which is the physiological basis of the less invasive treatments.

The speed of volume increase is as important as the volume itself. Chronic increases (pregnancy, obesity, ascites, large tumours) allow the abdominal wall to adapt, and these patients may have resting pressures of 10–15 mmHg without organ dysfunction. Acute increases over hours (haemorrhage, bowel oedema, massive resuscitation) do not allow adaptation, and the same pressure may cause organ failure. Abdominal wall compliance is reduced by pain, tight closure, burns eschar, oedema of the abdominal wall itself, and contraction of the abdominal muscles in an agitated or dyssynchronous ventilated patient.`,
        },
        {
          title: `Normal and physiological values`,
          content: `IAP in a healthy adult at rest is close to atmospheric, usually 0–5 mmHg, and rises transiently with coughing, straining and the Valsalva manoeuvre to well over 50 mmHg without harm. In the critically ill adult a baseline of about 5–7 mmHg is usual. Morbidly obese adults and women in late pregnancy may have chronically higher values. In critically ill children, the normal range is approximately 4–10 mmHg, which is why the paediatric thresholds are lower.

IAP is influenced by posture (higher with the head of the bed raised and in the prone position), by respiration (higher at end-inspiration, which is why it is measured at end-expiration), by positive end-expiratory pressure and by abdominal muscle activity. The diaphragm transmits a proportion of IAP into the thorax, and a proportion of intrathoracic pressure is in turn transmitted to the intracranial and venous compartments. These interactions underlie the multisystem effects of IAH.`,
        },
      ],
    },
    {
      title: `Pathophysiology of Organ Dysfunction`,
      content: `Raised IAP impairs organ function by three broad mechanisms: direct compression of organs and blood vessels within the abdomen, cephalad displacement of the diaphragm with transmission of pressure into the thorax, and reduced perfusion pressure across the whole splanchnic and renal circulation. The effects begin at pressures well below the threshold for ACS; organ dysfunction is a continuum, and different patients decompensate at different levels depending on their volume status, cardiac reserve and the rate of rise.`,
      subsections: [
        {
          title: `Cardiovascular effects`,
          content: `Raised IAP compresses the inferior vena cava and portal vein, reducing venous return, and raises intrathoracic pressure, which further impedes venous return and compresses the heart. Systemic vascular resistance rises because of direct compression of the aorta and splanchnic arterial beds. The result is a fall in stroke volume and cardiac output, at first compensated by tachycardia and vasoconstriction. Hypovolaemia greatly magnifies these effects, which is why a patient with IAH can be tipped into profound hypotension by sedation or by a small haemorrhage.

The most important practical consequence is that conventional filling pressures become misleading. Because part of the IAP is transmitted to the thorax, the central venous pressure and pulmonary artery occlusion pressure rise even though the transmural filling pressure, and the true preload, may be low. A high CVP in a patient with IAH does not mean he is fluid overloaded, and a CVP that looks "normal" may conceal severe hypovolaemia. Dynamic indices such as pulse pressure variation are also affected; IAH tends to increase them, so they may suggest fluid responsiveness falsely. Volumetric measures (such as global end-diastolic volume index where available), echocardiography and the clinical response to small fluid challenges are more reliable. The lower limb venous stasis of IAH also increases the risk of deep vein thrombosis.`,
        },
        {
          title: `Respiratory effects`,
          content: `The diaphragm is pushed upwards, reducing functional residual capacity and causing compressive basal atelectasis. Chest wall compliance (strictly, the compliance of the combined chest wall and abdomen) falls, so for a given tidal volume the peak and plateau airway pressures rise. Ventilation–perfusion mismatch, shunt and dead space increase, producing hypoxaemia and hypercapnia. In the spontaneously breathing patient, the increased work of breathing leads to respiratory fatigue and the need for intubation; in the ventilated patient, rising airway pressures and difficulty oxygenating are often the first signs noticed by the nursing staff.

The picture can mimic acute respiratory distress syndrome, and indeed IAH contributes to lung injury through atelectasis and through the systemic inflammatory effects of gut ischaemia. Because the stiff chest wall rather than the lung accounts for much of the high plateau pressure, the transpulmonary pressure may be less elevated than the airway pressure suggests. Ventilator settings must take the IAP into account: a higher PEEP may be needed to counteract the compressive atelectasis, and the best management of the respiratory problem is to lower the IAP. Dramatic improvement in compliance and oxygenation within minutes of decompression is characteristic.`,
        },
        {
          title: `Renal effects`,
          content: `The kidney is one of the organs most sensitive to raised IAP, and oliguria is often the earliest sign of ACS. The mechanisms are reduced renal perfusion (falling cardiac output and APP), compression of the renal veins and renal parenchyma raising venous and interstitial pressure, increased renal vascular resistance, and activation of the renin–angiotensin–aldosterone system and antidiuretic hormone. The filtration gradient falls by roughly twice the rise in IAP. In classic clinical observations, oliguria commonly develops at IAP around 15 mmHg and anuria at pressures around 30 mmHg, but individual thresholds vary. Ureteric compression is not the main mechanism, and ureteric stenting does not reverse the oliguria.

The clinical importance is twofold. First, oliguria in a patient with a tense abdomen should prompt measurement of the IAP before more fluid is given, because more fluid may make matters worse. Second, the acute kidney injury of ACS is often reversible if decompression is timely, with a diuresis frequently beginning within hours.`,
        },
        {
          title: `Gastrointestinal and hepatic effects`,
          content: `Raised IAP reduces mesenteric arterial flow and intestinal mucosal perfusion, even at moderate pressures, while venous compression causes bowel wall oedema. Mucosal ischaemia leads to acidosis, loss of barrier function and probably bacterial translocation, release of inflammatory mediators and further capillary leak. The oedematous bowel occupies more volume, raising IAP further. This is the vicious cycle at the heart of ACS: raised pressure causes ischaemia and oedema, which raise the pressure further. The gut is therefore described as the motor of multiple organ dysfunction in these patients.

Hepatic arterial, portal venous and hepatic microcirculatory flow all fall with raised IAP, impairing hepatic function, lactate clearance and drug metabolism. A persistently raised lactate in a patient with IAH may reflect both splanchnic hypoperfusion and impaired hepatic clearance.`,
        },
        {
          title: `Central nervous system and abdominal wall`,
          content: `Raised IAP increases intrathoracic and central venous pressure, impeding cerebral venous outflow and raising intracranial pressure, while the fall in cardiac output may reduce mean arterial pressure. Cerebral perfusion pressure therefore falls. This is particularly important in the patient with combined head and abdominal injuries, in whom raised IAP may contribute to refractory intracranial hypertension; decompressive laparotomy has been reported to lower intracranial pressure in such patients.

The abdominal wall itself is affected. Rectus sheath blood flow falls, contributing to wound ischaemia, infection and dehiscence, and the oedematous, poorly compliant wall is itself a cause of raised IAP. Peripheral effects include reduced lower limb venous return and raised femoral venous pressure.`,
        },
        {
          title: `Summary of organ effects`,
          content: `| System | Main mechanisms | Clinical findings |
| --- | --- | --- |
| Cardiovascular | Reduced venous return, raised SVR, raised intrathoracic pressure | Tachycardia, hypotension, falling cardiac output, falsely high CVP |
| Respiratory | Diaphragmatic elevation, reduced chest wall compliance, atelectasis | Rising peak and plateau pressures, hypoxaemia, hypercapnia |
| Renal | Renal venous and parenchymal compression, reduced perfusion and filtration gradient | Oliguria progressing to anuria, rising creatinine |
| Gut | Mesenteric hypoperfusion, venous congestion, mucosal ischaemia | Ileus, bowel oedema, acidosis, rising lactate, translocation |
| Liver | Reduced hepatic arterial and portal flow | Impaired lactate clearance and synthetic function |
| Central nervous system | Impaired cerebral venous drainage, reduced perfusion pressure | Raised intracranial pressure, falling cerebral perfusion pressure |
| Abdominal wall | Reduced rectus sheath blood flow, oedema | Wound infection, dehiscence, reduced compliance |`,
        },
      ],
    },
    {
      title: `Clinical Features and Recognition`,
      content: `ACS is a diagnosis that is made by thinking of it and measuring the pressure. The classic patient is ventilated, sedated and has a distended abdomen, but distension is neither sensitive nor specific, and clinical examination of the abdomen has been shown to be a poor predictor of IAP, with sensitivity of the order of 40–60%. Clinical estimation should never replace measurement.`,
      subsections: [
        {
          title: `Symptoms and signs`,
          content: `In the awake patient, IAH may produce abdominal pain and fullness, breathlessness, an inability to lie flat, nausea and reduced urine output. Most patients with significant IAH, however, are critically ill, sedated and ventilated, and the features are those of evolving organ dysfunction:

- a tense, distended abdomen (often, but not always)
- oliguria or anuria despite apparently adequate resuscitation
- rising peak and plateau airway pressures, falling tidal volumes in pressure-controlled modes, hypoxaemia and hypercapnia
- hypotension, tachycardia and an increasing vasopressor requirement, with a high or rising CVP
- rising lactate and metabolic acidosis
- raised intracranial pressure in the head-injured patient
- in the spontaneously breathing patient, tachypnoea, use of accessory muscles and paradoxical breathing

The combination of a tense abdomen, high airway pressures and oliguria in a patient who has received massive resuscitation should be regarded as ACS until proven otherwise.`,
        },
        {
          title: `Who should be screened?`,
          content: `WSACS recommends measuring IAP when any known risk factor for IAH or ACS is present in a critically ill or injured patient. In practice, this means a baseline measurement in every patient admitted to the intensive care unit after emergency laparotomy, damage control surgery, major trauma, major burns, severe acute pancreatitis or massive resuscitation, and in any patient with new or progressive organ failure. If the first measurement shows IAH, serial measurements should continue, generally at least every 4–6 hours (more often in unstable patients or continuously where available) until the risk has resolved. If the baseline is normal but risk factors persist, measurement should be repeated.

Early warning in the ward is important. The patient who has had a long emergency laparotomy for peritonitis, has a distended abdomen and is passing little urine on the first postoperative night may be managed in a high dependency or general ward in our setting, and the nursing staff should be taught to measure bladder pressure in such patients.`,
        },
      ],
    },
    {
      title: `Measurement of Intra-abdominal Pressure`,
      content: `Because the abdominal contents behave largely as fluid, the pressure in any free-floating, compliant intra-abdominal viscus reflects the IAP. The urinary bladder is convenient, safe and almost always already catheterised in critically ill patients, and intermittent intravesical measurement is the reference standard. Direct intraperitoneal measurement (for example through a peritoneal dialysis catheter or during laparoscopy) is accurate but rarely practical.`,
      subsections: [
        {
          title: `Standard intravesical technique`,
          content: `The steps of the standard technique with a pressure transducer are as follows.

1. Explain the procedure and ensure the patient is supine and flat, with no abdominal muscle contraction; in the ventilated patient adequate sedation is usually sufficient.
2. Using aseptic technique, connect a pressure transducer and a syringe of sterile saline to the aspiration port of the urinary catheter or through a three-way tap system, so that the closed urinary drainage system need not be repeatedly broken.
3. Zero the transducer at the level of the mid-axillary line at the iliac crest.
4. Allow the bladder to drain fully, then clamp the drainage tubing distal to the measuring port.
5. Instil no more than 25 mL of sterile saline into the bladder (in children 1 mL per kg, with a minimum of 3 mL and a maximum of 25 mL).
6. Wait about 30–60 seconds for the detrusor muscle to relax.
7. Read the pressure at end-expiration, in mmHg.
8. Unclamp the drainage tubing and record the value, remembering to subtract the instilled volume from the urine output.

Commercial closed systems simplify this and reduce the risk of urinary tract infection. Continuous measurement through three-way catheters or balloon-tipped gastric catheters is available in some units.`,
        },
        {
          title: `Improvised and low-cost methods`,
          content: `Where transducers are not available, IAP can be measured with a simple fluid column manometer, the principle used in measuring central venous pressure with a water manometer. A typical method is to clamp the catheter, instil up to 25 mL of saline, then connect a length of sterile intravenous giving set tubing filled with saline to the catheter sampling port, hold it vertically against a ruler with the zero point at the mid-axillary line at the iliac crest, open the system and read the height of the meniscus at end-expiration. Alternatively, the drainage tube itself can be held vertically after instillation.

The reading obtained is in centimetres of water, and must be converted: 1 mmHg is equal to about 1.36 cmH2O, so the reading in cmH2O is divided by 1.36 to give mmHg. Thus a column height of 27 cm corresponds to about 20 mmHg. Failure to convert units is a common error that overestimates IAP by a third. The meniscus will oscillate with respiration, and the reading is taken at the bottom of the swing in the ventilated patient (end-expiration). These methods are cheap, reproducible with practice and entirely adequate for clinical decisions, and every intensive care and high dependency unit should have a written protocol for them.`,
        },
        {
          title: `Sources of error`,
          content: `| Source of error | Effect | Prevention |
| --- | --- | --- |
| Head of bed elevated | Overestimates IAP | Measure supine and flat, or record the angle and be consistent |
| Abdominal muscle contraction, pain, agitation, coughing | Overestimates IAP | Ensure adequate analgesia and sedation; measure at rest |
| Wrong zero level | Under or overestimates | Zero at the mid-axillary line at the iliac crest |
| Instillation volume above 25 mL | Overestimates IAP | Limit to 25 mL in adults |
| Reading at end-inspiration | Overestimates IAP | Read at end-expiration |
| Small, contracted or neurogenic bladder, pelvic haematoma, pelvic packing, bladder trauma | Unreliable or impossible | Use intragastric or other route |
| Failure to convert cmH2O to mmHg | Overestimates by about a third | Divide cmH2O by 1.36 |
| Air in the system or kinked tubing | Damped or erroneous trace | Flush and check the system |

Bladder pressure cannot be used after bladder injury, and is unreliable in patients with a neurogenic bladder or adhesions. In these circumstances, intragastric pressure measured through a nasogastric tube or a balloon-tipped gastric catheter is an alternative.`,
        },
      ],
    },
    {
      title: `Other Investigations and Their Interpretation`,
      content: `IAP measurement is the diagnostic test; other investigations establish the cause, measure the severity of organ dysfunction and guide resuscitation. None of them diagnoses ACS on its own.`,
      subsections: [
        {
          title: `Laboratory and bedside investigations`,
          content: `- **Arterial blood gas and lactate**: metabolic acidosis and rising lactate indicate hypoperfusion; hypercapnia and hypoxaemia reflect respiratory compromise. Lactate trends are useful for monitoring the response to decompression.
- **Serum electrolytes, urea and creatinine**: acute kidney injury and hyperkalaemia, which matter particularly before decompression because reperfusion may raise the potassium further.
- **Full blood count and coagulation profile**: anaemia, ongoing haemorrhage and coagulopathy, which may need correction before or during surgery.
- **Serum amylase or lipase, liver function tests**: for pancreatitis and hepatic dysfunction.
- **Ventilator parameters**: peak and plateau pressures, compliance and the PaO2/FiO2 ratio, recorded alongside IAP.
- **Haemodynamic assessment**: echocardiography or other cardiac output monitoring where available, interpreted with the knowledge that CVP is falsely elevated.`,
        },
        {
          title: `Imaging`,
          content: `Imaging cannot measure IAP but helps to find the cause and the target for treatment. Bedside ultrasound identifies free fluid amenable to percutaneous drainage, distended bowel loops and bladder size. Plain abdominal radiographs show gaseous distension, pseudo-obstruction and volvulus. Computed tomography, when the patient is stable enough to travel, may show the so-called round belly sign (an increased ratio of anteroposterior to transverse abdominal diameter), compression of the inferior vena cava, bowel wall thickening with enhancement, elevation of the diaphragm and direct renal compression, and it defines collections, haematomas and pancreatic necrosis. These signs are supportive but not diagnostic. A critically ill patient with suspected ACS should not be taken to the radiology department simply to confirm what bladder pressure has already shown.`,
        },
        {
          title: `Differential diagnosis of the components`,
          content: `ACS presents with features that each have other causes. The table helps to distinguish them at the bedside.

| Finding | Alternative causes | Pointers to ACS |
| --- | --- | --- |
| Oliguria | Hypovolaemia, sepsis-associated AKI, obstructed catheter, nephrotoxins | High IAP, tense abdomen, worsening with fluid, high CVP |
| High airway pressures | ARDS, pneumothorax, bronchospasm, blocked tube, endobronchial intubation | Bilateral basal atelectasis, high IAP, improvement with neuromuscular blockade |
| Hypotension | Haemorrhage, septic shock, myocardial dysfunction, tension pneumothorax | Falling cardiac output with high CVP and high IAP |
| Abdominal distension | Ileus, obstruction, ascites, haematoma, obesity | Measured IAP above 20 mmHg with new organ dysfunction |
| Rising lactate | Ongoing haemorrhage, sepsis, mesenteric ischaemia, liver failure | Concurrent rise in IAP and response to decompression |`,
        },
      ],
    },
    {
      title: `Medical (Non-operative) Management`,
      content: `The management of IAH is directed at the underlying cause, the support of failing organs and specific measures to lower the IAP. WSACS organises the specific measures into five therapeutic targets, applied in a stepwise escalation, with IAP measured regularly and the response recorded. The general aim is to keep the IAP at or below 15 mmHg. The strength of evidence for most individual measures is low, but they are physiologically sensible, cheap and usually safe, and a protocolised approach to monitoring and management has been associated with improved outcomes.`,
      subsections: [
        {
          title: `The five therapeutic targets`,
          content: `1. Evacuate intraluminal contents: insert a nasogastric tube and, where colonic distension is present, a rectal tube; stop or reduce enteral feeding temporarily; give prokinetic agents such as metoclopramide or erythromycin where appropriate; use enemas; consider neostigmine for colonic pseudo-obstruction once mechanical obstruction has been excluded (a commonly used adult regimen is 2 mg intravenously over 3–5 minutes with cardiac monitoring and atropine at hand, because bradycardia is the main hazard), and colonoscopic decompression if it fails.
2. Evacuate intra-abdominal space-occupying lesions: ultrasound to identify fluid; percutaneous catheter drainage of ascites, blood or collections (WSACS suggests this when it is technically feasible and an alternative to laparotomy); drainage of pancreatic or other collections.
3. Improve abdominal wall compliance: ensure adequate analgesia and sedation; remove constrictive dressings and abdominal binders; avoid raising the head of the bed above about 20–30 degrees where possible (balancing this against the aspiration risk); consider reverse Trendelenburg position; escharotomy for circumferential truncal burns; and consider a brief trial of neuromuscular blockade in moderate to severe IAH while other treatments take effect.
4. Optimise fluid administration: avoid excessive resuscitation; aim for a neutral or negative fluid balance by about the third day once initial resuscitation is complete; consider diuretics in the haemodynamically stable patient once resuscitation is complete, and renal replacement therapy with ultrafiltration if fluid overload persists; in trauma, use damage control resuscitation with blood products in a high plasma to red cell ratio rather than large volumes of crystalloid.
5. Optimise systemic and regional perfusion: goal-directed resuscitation with careful assessment of preload (not CVP alone) and vasopressors when needed to maintain an adequate mean arterial pressure and APP.`,
        },
        {
          title: `Stepwise escalation`,
          content: `The WSACS management algorithm escalates through three levels within each target, from the simplest and safest measures to the most invasive. A practical summary is shown below.

| Level | Typical measures |
| --- | --- |
| First line | Nasogastric and rectal decompression, adequate analgesia and sedation, supine position, avoid tight dressings, avoid positive fluid balance, prokinetics |
| Second line | Percutaneous drainage of fluid, enemas, neostigmine for colonic pseudo-obstruction, diuretics or ultrafiltration, deeper sedation, brief trial of neuromuscular blockade |
| Third line | Colonoscopic decompression, surgical evacuation of lesions, and decompressive laparotomy if IAP remains above 20 mmHg with new or worsening organ dysfunction |

At each step, the IAP is remeasured and the response assessed. If the IAP falls and organ function improves, the measures are continued and gradually withdrawn as the cause resolves. If the IAP remains above 20 mmHg with organ dysfunction despite these measures, the patient has refractory ACS and decompression should follow without further delay.`,
        },
        {
          title: `Strength of the WSACS 2013 guidance`,
          content: `Part II candidates are often asked which measures are well supported and which are not. The 2013 guideline used GRADE, distinguishing strong recommendations ("we recommend") from weak suggestions ("we suggest"), and left several questions without any recommendation. A simplified, paraphrased summary is shown below; the original document should be consulted for the exact wording and evidence grades.

| Strength | Examples |
| --- | --- |
| Recommended | Measure IAP when any risk factor is present; use protocolised monitoring and management; make efforts to avoid sustained IAH; decompressive laparotomy for overt ACS; efforts toward early or same-hospital-stay fascial closure of the open abdomen |
| Suggested | Brief trials of neuromuscular blockade; attention to body position; nasogastric or rectal decompression when the stomach or colon is dilated; neostigmine for established colonic ileus; percutaneous catheter drainage when technically possible; a protocol to avoid a positive cumulative fluid balance after initial resuscitation; high plasma to red cell ratios in trauma; the prophylactic open abdomen in trauma damage control; negative pressure temporary closure |
| No recommendation | Diuretics, albumin and renal replacement therapy specifically to lower IAP, and use of APP as a resuscitation target |

The practical message is that the pillars of the approach (measure, follow a protocol, avoid fluid overload and decompress overt ACS) rest on the firmest ground, while many individual medical measures are used because they are logical and cheap, not because trials have proved them.`,
        },
        {
          title: `Fluid management in detail`,
          content: `Fluid is both the treatment of hypovolaemia and the cause of secondary ACS. In the early phase of shock, resuscitation is necessary, but the goal should be adequate perfusion with the least volume. Crystalloids leak rapidly into the interstitium of the gut and abdominal wall in patients with capillary leak, and large volumes are strongly associated with IAH. After the first 24–48 hours, sustained positive fluid balance should be actively avoided, and fluid removal (de-resuscitation) considered once the patient is stable.

The choice of fluid has been debated. Hypertonic solutions and colloids reduce the volume needed but have not been proven to reduce ACS, and some colloids (hydroxyethyl starches) are associated with kidney injury and should be avoided. WSACS made no firm recommendation on albumin or diuretics because of insufficient evidence. In trauma, the shift to damage control resuscitation, with permissive hypotension until haemorrhage control and early blood products in ratios approaching one unit of plasma to one or two units of red cells, has been associated with a marked fall in secondary ACS. In burns, avoiding "fluid creep", the tendency to give much more than the formula predicts, is the main preventive measure.`,
        },
        {
          title: `Ventilation and sedation`,
          content: `In the ventilated patient, lung protective ventilation remains appropriate, but airway pressure limits must be interpreted with the knowledge that part of the plateau pressure is due to the stiff abdominal wall. Higher levels of PEEP may be needed to counteract compression atelectasis, and some intensivists set PEEP with reference to the measured IAP or to oesophageal pressure. Sedation and analgesia reduce abdominal muscle tone and improve compliance; opioid analgesia should be adequate, though opioids may worsen ileus. Neuromuscular blockade can produce a useful fall in IAP in moderate IAH, buying time for other measures, but its effect lasts only as long as the infusion, and it carries the risks of prolonged paralysis and critical illness weakness, so it should be a short trial and not a long-term substitute for decompression.`,
        },
      ],
    },
    {
      title: `Surgical Decompression`,
      content: `Decompressive laparotomy is the definitive treatment of established ACS refractory to medical measures. WSACS recommends decompressive laparotomy in cases of overt ACS compared with strategies that do not use it. The commonest error is not doing it, or doing it too late, after the organ dysfunction has become irreversible.`,
      subsections: [
        {
          title: `Indications and timing`,
          content: `Decompression is indicated in the following situations:

- ACS (sustained IAP above 20 mmHg with new organ dysfunction) that does not respond promptly to non-operative measures
- grade IV IAH with progressive organ dysfunction, even before every medical measure has been exhausted, when the cause is surgical (for example ongoing haemorrhage or bowel ischaemia)
- primary ACS in which the cause itself requires laparotomy, such as continued bleeding or an abdominal catastrophe, when decompression is part of the operation
- recurrent ACS in a patient with a temporary closure that has become too tight

The decision is clinical and is based on the trend in IAP, the severity and trend of organ dysfunction and the response to medical treatment. There is no fixed time limit, but once the diagnosis of refractory ACS is made, decompression should follow within hours, not days. Waiting for the creatinine to peak, the patient to become anuric or the vasopressor requirement to reach a maximum is waiting for irreversibility.`,
        },
        {
          title: `Technique of decompressive laparotomy`,
          content: `Decompression is normally performed in the operating theatre, but if the patient is too unstable to move it can be carried out at the bedside in the intensive care unit with appropriate lighting, instruments, suction, diathermy and anaesthetic support.

1. Prepare for reperfusion before the incision: correct hypovolaemia, check potassium and acid–base status, have calcium, sodium bicarbonate and vasopressors ready, and warn the anaesthetist.
2. Make a full-length midline incision from xiphisternum to pubis through skin and linea alba, opening the peritoneum along the full length so that the abdominal contents can expand.
3. Address any cause: control bleeding, remove packs or replace them, evacuate haematoma or fluid, resect ischaemic bowel, and wash out contamination.
4. Do not attempt to close the fascia. Apply a temporary abdominal closure that protects the viscera and allows expansion, preferably a negative pressure technique.
5. Remeasure IAP after closure to confirm that the temporary closure itself is not causing a raised pressure.
6. Plan the second look, usually within 24–48 hours, and the strategy for definitive closure.

Alternatives in selected patients include subcutaneous linea alba fasciotomy, in which the linea alba is divided through small skin incisions leaving the skin and peritoneum intact (described mainly in severe acute pancreatitis), and transverse laparostomy. These preserve the skin cover but produce a large hernia, and they should be used only by surgeons familiar with them.`,
        },
        {
          title: `Reperfusion and the physiological response`,
          content: `When the abdomen is opened, the sudden fall in IAP is usually followed by an immediate improvement in venous return, cardiac output, airway pressures and, over the following hours, urine output. However, the release of the compression also reperfuses ischaemic splanchnic and lower limb tissues and causes a sudden fall in systemic vascular resistance. The resulting reperfusion syndrome may produce severe hypotension, washout of acid metabolites and potassium, arrhythmias and even cardiac arrest.

Prevention depends on anticipation: ensure adequate intravascular volume before decompression, monitor potassium and acid–base status, and have calcium salts (for example 10 mL of 10% calcium chloride or 30 mL of 10% calcium gluconate intravenously in an adult), sodium bicarbonate and vasopressors immediately available. Arrhythmias from hyperkalaemia are treated in the standard way with intravenous calcium, insulin with glucose and correction of acidosis. Failure of the physiology to improve after decompression suggests either that the organ dysfunction is already irreversible, that there is another cause (such as ongoing sepsis or haemorrhage), or that the temporary closure is too tight.`,
        },
        {
          title: `Prophylactic open abdomen`,
          content: `In damage control surgery for trauma, and in some patients with severe intra-abdominal sepsis or after ruptured aortic aneurysm repair, the surgeon may choose to leave the abdomen open at the first operation rather than close under tension. WSACS suggests that the prophylactic open abdomen be considered in trauma damage control laparotomy, especially in patients with physiological exhaustion (acidosis, hypothermia, coagulopathy), massive resuscitation, gross visceral oedema or packing. Practical indicators that primary closure is unsafe include visceral oedema that prevents approximation of the fascia without tension, a rise in airway pressures when the abdominal wall is approximated, and an IAP above about 20 mmHg measured with the fascia temporarily approximated. The benefit is prevention of ACS; the cost is the morbidity of the open abdomen. For intra-abdominal sepsis without these features, the evidence does not support routine use of the open abdomen, and the decision is individual.`,
        },
      ],
    },
    {
      title: `The Open Abdomen and Temporary Closure`,
      content: `Once the abdomen is open, the priorities are to protect the viscera, contain and measure the peritoneal fluid, prevent lateral retraction of the fascia, avoid the formation of adhesions between bowel and abdominal wall, prevent enteroatmospheric fistula, and achieve definitive fascial closure as early as the patient's condition allows. WSACS (as a weak suggestion) and the World Society of Emergency Surgery both favour negative pressure wound therapy, ideally with continuous fascial traction, as the preferred method of temporary abdominal closure, and WSACS recommends that efforts be made to achieve early or same-hospital-stay fascial closure.`,
      subsections: [
        {
          title: `Classification of the open abdomen`,
          content: `The Björck classification, proposed in 2009 and revised in 2016, grades the open abdomen by contamination, the presence of an enteric leak and the degree of fixation of the viscera to the wound edges. Higher grades are associated with lower closure rates and higher morbidity.

| Grade | Description |
| --- | --- |
| 1A | Clean, no fixation |
| 1B | Contaminated, no fixation |
| 1C | Enteric leak, no fixation |
| 2A | Clean, developing fixation |
| 2B | Contaminated, developing fixation |
| 2C | Enteric leak, developing fixation |
| 3A | Clean, frozen abdomen |
| 3B | Contaminated, frozen abdomen |
| 4 | Established enteroatmospheric fistula with frozen abdomen |

In the original 2009 version, grade 3 was fistula formation and grade 4 the frozen abdomen; the 2016 amendment added the C categories for an enteric leak that can still be controlled by closure, diversion or exteriorisation, split grade 3 into clean and contaminated frozen abdomen, and moved the established fistula to the highest grade. Older textbooks may still print the 2009 version.

The progression from grade 1 to grade 3 or 4 is time-dependent. After about 7–10 days the viscera adhere to each other and to the edges of the wound, and the abdominal wall retracts laterally, making fascial closure increasingly unlikely. This is why early, repeated attempts at closure are emphasised.`,
        },
        {
          title: `Methods of temporary abdominal closure`,
          content: `| Method | Description | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Skin-only closure (towel clips or running suture) | Skin closed, fascia left open | Quick, cheap | High risk of recurrent ACS; no fluid control; obsolete except in extreme situations |
| Bogotá bag | Sterile plastic sheet (often an opened intravenous fluid or urine bag) sutured to skin or fascia | Cheap, widely available, allows inspection of bowel | Poor fluid control, no traction, fascial retraction, lower closure rates |
| Vacuum pack (Barker technique) | Perforated plastic sheet over viscera, moist towels or gauze, suction drains and an adhesive drape, connected to wall suction | Cheap, controls fluid, can be improvised | Less fascial traction than mesh methods |
| Commercial NPWT systems | Visceral protective layer, foam and controlled negative pressure | Good fluid control, protects viscera, higher closure rates, fewer dressing changes | Expensive, not always available |
| Wittmann patch and dynamic retention sutures | Hook-and-loop sheets sutured to the fascia and tightened progressively | Prevents fascial retraction | Requires repeated operations, cost of device |
| Mesh-mediated fascial traction with NPWT | Temporary mesh sutured to the fascial edges and tightened at each dressing change, combined with negative pressure | Among the highest reported delayed primary fascial closure rates | Requires repeated theatre visits, mesh is removed at closure |

Whatever the method, a non-adherent visceral protective layer must lie between the bowel and any foam or gauze, extending well under the abdominal wall laterally, to prevent adhesions and fistulation. Foam or gauze must never be placed directly on exposed bowel.`,
        },
        {
          title: `Strategy for definitive closure`,
          content: `The aim is primary fascial closure, ideally within the first week, before visceral fixation and lateralisation make it impossible. The typical approach is a return to theatre every 48–72 hours for dressing change, inspection and progressive approximation of the fascia, combined with active fluid removal (diuresis or ultrafiltration) to reduce visceral oedema. Mesh-mediated traction or dynamic retention sutures prevent lateralisation. IAP and airway pressures are checked when the fascia is approximated; if the pressure rises unacceptably, the closure is too early.

If fascial closure cannot be achieved, the options are bridging with an absorbable mesh (biological meshes are expensive, and WSACS 2013 suggested that they not be used routinely for early closure), or a planned ventral hernia, in which the granulating viscera are covered by a split-thickness skin graft or by skin flaps once granulation tissue has formed. The resulting giant hernia is repaired electively 6–12 months later, when the graft can be pinched free of the underlying bowel, using component separation techniques (anterior or posterior) with or without mesh. Permanent synthetic mesh placed directly on bowel in a contaminated open abdomen has a high rate of erosion and fistulation and is generally avoided.`,
        },
        {
          title: `Enteroatmospheric fistula`,
          content: `An enteroatmospheric fistula is a fistula opening into the open abdomen, with no overlying soft tissue, so that there is no track to mature and spontaneous closure is very rare. It is one of the most feared complications of the open abdomen and is associated with high morbidity and mortality. Risk factors include delayed closure, bowel anastomoses in the open abdomen, direct contact between bowel and dressings, and repeated manipulation.

Management principles are control of sepsis, control and isolation of the effluent (with fistula adaptors, isolating rings within the NPWT dressing, or conversion to a stoma where the anatomy allows), meticulous skin and wound care, correction of fluid and electrolyte losses, nutritional support (parenteral if the output is high, with enteral feeding distal or proximal where possible) and, once the patient has recovered and the abdomen has softened, definitive reconstruction with resection of the fistula and abdominal wall repair, usually after 6–12 months.`,
        },
        {
          title: `Nutrition and care of the open abdomen`,
          content: `Patients with an open abdomen lose large amounts of protein-rich fluid through the dressing, of the order of grams of nitrogen per litre, and are highly catabolic. WSES recommends early enteral nutrition when the bowel is in continuity and there is no contraindication, and observational studies associate it with higher fascial closure rates and fewer fistulae. The volume and composition of the peritoneal effluent should be recorded and included in fluid balance and nitrogen calculations. Other components of care include thromboprophylaxis, antibiotics guided by cultures rather than prolonged empirical courses, and regular measurement of IAP even with the abdomen open.`,
        },
      ],
    },
    {
      title: `Specific Clinical Settings`,
      content: `The principles above apply across conditions, but each setting has particular features that alter prevention and treatment.`,
      subsections: [
        {
          title: `Trauma and damage control surgery`,
          content: `Trauma was the setting in which ACS was first widely recognised, both primary (haemoperitoneum, retroperitoneal haematoma, packing, bowel oedema) and secondary (massive resuscitation for extra-abdominal injury). The adoption of damage control resuscitation, with restricted crystalloid, permissive hypotension until haemorrhage is controlled, early blood products, tranexamic acid within three hours of injury (1 g intravenously over 10 minutes, then 1 g over 8 hours, as in CRASH-2), and the prophylactic open abdomen after damage control laparotomy, has reduced its incidence substantially. Patients with packs in situ must have IAP monitored, because continued bleeding beneath the packs can cause ACS within hours. Pelvic fractures with large retroperitoneal haematoma may cause ACS without any intraperitoneal injury; in these patients bladder pressure may be unreliable if there is bladder compression or injury.`,
        },
        {
          title: `Burns`,
          content: `Major burns, typically above about 30% of total body surface area, require large volumes of resuscitation fluid, and capillary leak is generalised. Secondary ACS in burns is associated with resuscitation volumes well in excess of formula predictions. Prevention focuses on titrating fluid to urine output targets (about 0.5 mL/kg/hour in adults and 1 mL/kg/hour in children) rather than giving the full formula volume regardless of response, and on avoiding fluid creep. Circumferential full-thickness burns of the trunk restrict both chest and abdominal wall expansion, and escharotomy along the anterior axillary lines and across the costal margins may lower IAP and improve ventilation dramatically. IAP should be monitored in all patients with major burns.`,
        },
        {
          title: `Severe acute pancreatitis`,
          content: `IAH is frequent in severe acute pancreatitis and is associated with organ failure and mortality. Its causes include aggressive fluid resuscitation, retroperitoneal inflammation and oedema, ascites, peripancreatic collections and ileus. The modern approach to pancreatitis emphasises goal-directed rather than aggressive fluid resuscitation. When IAH develops, the non-operative measures are applied, and percutaneous catheter drainage of ascites or collections under ultrasound or CT guidance is often effective and avoids laparotomy. Decompressive laparotomy (or subcutaneous linea alba fasciotomy) is reserved for refractory ACS, and it should not be confused with necrosectomy; the retroperitoneum is not opened at decompression unless there is a separate indication, because early surgery on sterile or immature necrosis increases mortality.`,
        },
        {
          title: `Peritonitis and emergency general surgery`,
          content: `Patients with generalised peritonitis from perforated viscus or anastomotic leak are at risk of IAH from bowel oedema, ileus, contamination and fluid resuscitation for septic shock. In our setting, late presentation of typhoid perforation and perforated peptic ulcer, and gangrenous sigmoid volvulus, produce exactly this picture. The abdomen should not be closed under tension at the end of the operation; if the fascia cannot be approximated without tension, consider leaving it open with a temporary closure, and in all such patients measure IAP postoperatively. Abdominal closure in these patients should be performed with a technique that respects the abdominal wall, and the use of tight mass closure in grossly distended abdomens is a recognised precipitant of postoperative ACS.`,
        },
        {
          title: `Hernia repair, aortic surgery and others`,
          content: `Repair of a giant incisional hernia with loss of domain, in which a large volume of viscera has lived outside the abdominal cavity for years, can cause acute IAH when the contents are returned. Preoperative assessment of the hernia sac volume relative to the abdominal cavity, progressive preoperative pneumoperitoneum and botulinum toxin injection of the lateral abdominal muscles are used to prepare such patients, and IAP or airway pressure should be monitored during closure. Ruptured abdominal aortic aneurysm repair, particularly endovascular repair with continued bleeding into the retroperitoneum, is a well-recognised cause of primary ACS. Liver transplantation, massive ascites, and laparoscopic surgery (where insufflation pressure is controlled) are other settings, and in obstetrics, massive postpartum haemorrhage with large-volume transfusion and haemoperitoneum after uterine rupture or ruptured ectopic gestation can produce ACS.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The definitions and thresholds above were developed mainly in adults. Children, pregnant women, the obese and the elderly differ in their baseline pressures, their tolerance of raised pressure and the conditions that cause IAH.`,
      subsections: [
        {
          title: `Neonates and children`,
          content: `The 2013 WSACS consensus included, for the first time, separate paediatric definitions. The normal IAP in critically ill children is about 4–10 mmHg. Paediatric IAH is defined as a sustained or repeated pathological elevation of IAP above 10 mmHg, and paediatric ACS as a sustained elevation of IAP above 10 mmHg associated with new or worsening organ dysfunction attributable to raised IAP. APP is calculated in the same way as in adults, but because normal mean arterial pressure varies with age, no single paediatric APP target has been agreed. Bladder pressure is measured with an instillation volume of 1 mL/kg, with a minimum of 3 mL and a maximum of 25 mL.

The classic paediatric settings are closure of gastroschisis and omphalocele, repair of congenital diaphragmatic hernia, necrotising enterocolitis, abdominal tumours such as Wilms tumour and neuroblastoma, trauma, burns and sepsis requiring massive resuscitation. In abdominal wall defects, staged reduction using a preformed silo with gradual reduction over several days, rather than forced primary closure, avoids ACS; during reduction, rising ventilatory pressures, falling urine output, lower limb venous congestion and raised bladder or intragastric pressure indicate that the reduction is too fast. Children develop ACS at lower pressures than adults, and the signs are subtler, so a low threshold for measurement is needed.`,
        },
        {
          title: `Pregnancy`,
          content: `Pregnancy is a state of chronic, gradually increasing IAP, to which the abdominal wall adapts, and the normal values in late pregnancy are higher than in non-pregnant adults. Data on the thresholds at which pregnant women develop organ dysfunction are limited, and the standard definitions should be applied with caution. Acute rises in IAP in pregnancy may result from pre-eclampsia with ascites, ovarian hyperstimulation syndrome, haemoperitoneum or massive haemorrhage and resuscitation around delivery. The gravid uterus also compresses the inferior vena cava in the supine position, so left lateral tilt is essential, and measurement technique must be standardised. Decisions about decompression in the pregnant woman involve the obstetric team and include consideration of delivery of the fetus.`,
        },
        {
          title: `The obese and the elderly`,
          content: `Patients with central obesity have chronically elevated IAP, often in the range of 9–14 mmHg, which is tolerated because it develops slowly. This baseline makes them more likely to cross the threshold for IAH with any acute insult, and it contributes to the higher rates of wound dehiscence and incisional hernia after laparotomy. Measurements should be interpreted against the patient's own trend.

Elderly patients have less cardiac, renal and respiratory reserve, and may decompensate at lower pressures; age is listed among the risk factors for IAH. They are also more susceptible to the complications of the open abdomen and prolonged intensive care. The decision to leave the abdomen open or to decompress must take into account the patient's physiological reserve and goals of care, but age alone is not a reason to withhold decompression from a patient with ACS.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `The complications in a patient with IAH arise from the raised pressure itself, from the treatments used to lower it and from the open abdomen.`,
      subsections: [
        {
          title: `Complications`,
          content: `| Phase | Complications |
| --- | --- |
| Untreated IAH and ACS | Acute kidney injury, respiratory failure, low cardiac output, gut ischaemia and translocation, raised intracranial pressure, multiple organ dysfunction, death |
| Medical measures | Aspiration with a flat position, critical illness weakness after neuromuscular blockade, hypovolaemia from over-aggressive diuresis, complications of percutaneous drainage (bleeding, bowel injury) |
| Decompression | Reperfusion syndrome, hypotension, hyperkalaemia and arrhythmia, haemorrhage, recurrent ACS |
| Open abdomen | Fluid and protein loss, hypothermia, enteroatmospheric fistula, intra-abdominal abscess, frozen abdomen, failure of fascial closure, giant ventral hernia, prolonged ventilation and intensive care stay |
| Late | Planned ventral hernia, chronic pain, reduced quality of life, need for complex abdominal wall reconstruction |`,
        },
        {
          title: `Prognosis`,
          content: `Untreated established ACS has been described as almost uniformly fatal, and even with decompression the mortality reported in published series is high, commonly around half or more, reflecting both the severity of the underlying illness and delays in diagnosis. Outcome depends on the underlying cause, the patient's physiological reserve, the speed with which raised pressure is recognised and treated, and the subsequent management of the open abdomen. IAH itself, even without ACS, has been associated with increased mortality and organ failure in observational studies, and prevention (careful fluid management, avoidance of tight closure, the prophylactic open abdomen where indicated) and early recognition by routine measurement are the most effective ways to improve outcomes. Among survivors, the long-term burden is largely that of the abdominal wall: those who achieve early primary fascial closure have much better outcomes than those left with a planned ventral hernia or an enteroatmospheric fistula.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on IAH and ACS comes from well-resourced intensive care units, but the principles transfer directly to hospitals with limited facilities. The tools needed to diagnose ACS are a urinary catheter, sterile saline, a giving set and a ruler. The tools needed to treat it are a scalpel, an operating theatre and the willingness to leave an abdomen open.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Measurement**: adopt a written protocol for fluid column bladder pressure measurement in the intensive care unit, the high dependency unit and the surgical wards, and train nurses to perform it, record it on the observation chart and report values above agreed thresholds. Convert cmH2O to mmHg by dividing by 1.36.
- **Fluid stewardship**: blood products are scarce and crystalloid is cheap, which tempts over-resuscitation. Prescribe fluid against measured endpoints (urine output, lactate where available, capillary refill and clinical response), review the cumulative balance daily and stop maintenance fluids that are no longer needed.
- **Temporary abdominal closure**: where commercial NPWT is unavailable, an improvised vacuum pack (perforated sterile plastic sheet over the bowel, moist gauze or towels, two suction drains and an adhesive drape, connected to wall or portable suction at a moderate pressure, Barker's original description using about 100–150 mmHg) is effective and inexpensive; a Bogotá bag made from a sterile intravenous fluid bag is an acceptable alternative where suction is unreliable.
- **Prevention at the first operation**: in a grossly distended, oedematous abdomen at the end of laparotomy for peritonitis or trauma, it is safer to leave the fascia open with a temporary closure than to force closure; the decision should be made by the senior surgeon present.
- **Ward-level care**: when intensive care beds are full, patients at risk must still have IAP and urine output monitored in the ward, with clear escalation plans.
- **Nutrition**: early enteral feeding with locally prepared feeds is feasible and important when parenteral nutrition is expensive or unavailable.`,
        },
        {
          title: `Transfer and team decisions`,
          content: `Patients with ACS in a district hospital may need transfer to a centre with intensive care. Transfer itself is hazardous, and if the patient has refractory ACS, decompression before transfer, with an improvised temporary closure, may be safer than a long journey with a tense abdomen. The receiving team should be contacted early, the IAP and organ function documented, and the open abdomen secured for transport. Finally, decompression and the open abdomen commit the patient and family to a long and expensive course of treatment. Honest, early discussion with the family, involving the consultant, about the purpose of the treatment, the likely duration and the possibility of a planned ventral hernia repair later, is part of good care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Intra-abdominal hypertension is a sustained or repeated IAP of 12 mmHg or more; normal IAP in critically ill adults is about 5–7 mmHg`,
    `Abdominal compartment syndrome is a sustained IAP above 20 mmHg with new organ dysfunction or failure; pressure without organ dysfunction is IAH, not ACS`,
    `IAH is graded I (12–15), II (16–20), III (21–25) and IV (above 25 mmHg)`,
    `Primary ACS arises from abdominopelvic disease or injury, secondary ACS from extra-abdominal conditions and massive resuscitation, and recurrent ACS after previous treatment`,
    `Abdominal perfusion pressure is MAP minus IAP, and the renal filtration gradient is approximately MAP minus twice the IAP, explaining the early oliguria`,
    `Clinical examination is unreliable for detecting IAH; the reference standard is intermittent bladder pressure with no more than 25 mL saline, supine, at end-expiration, zeroed at the mid-axillary line`,
    `Raised IAP falsely elevates CVP and pulmonary artery occlusion pressure, so a high CVP does not exclude hypovolaemia`,
    `Non-operative management targets five areas: intraluminal contents, intra-abdominal collections, abdominal wall compliance, fluid balance and perfusion`,
    `Over-resuscitation with crystalloid is a major and preventable cause of secondary ACS; damage control resuscitation has reduced its incidence`,
    `Refractory ACS requires decompressive laparotomy without delay, with preparation for reperfusion hypotension and hyperkalaemia`,
    `Negative pressure temporary closure is preferred for the open abdomen, with efforts toward early fascial closure to prevent frozen abdomen and enteroatmospheric fistula`,
    `In children, IAH is an IAP above 10 mmHg, and ACS can occur at lower pressures; staged silo reduction prevents ACS in gastroschisis`,
  ],

  examTips: [
    `Quote the WSACS definitions exactly, including the measurement conditions (supine, end-expiration, mid-axillary zero, maximum 25 mL instillation); examiners use them to test precision`,
    `When asked about a ventilated, oliguric postoperative patient with a distended abdomen, mention bladder pressure measurement early in your answer, before more fluid`,
    `Draw and explain the abdominal pressure–volume curve; it explains both why ACS develops suddenly and why small volume removal works`,
    `Be ready to write the formulas APP = MAP − IAP and FG = MAP − 2 × IAP and to explain why the kidney fails early`,
    `In the clinical or viva, describe the improvised water manometer and the conversion of cmH2O to mmHg by dividing by 1.36; it shows practical understanding relevant to our hospitals`,
    `For Part II, be able to compare temporary abdominal closure methods in a table and state the Björck classification of the open abdomen`,
    `Always distinguish IAH from ACS in your answer; candidates lose marks for calling any raised pressure ACS`,
  ],

  clinicalPearls: [
    `The patient who needs more and more fluid to maintain urine output after a big laparotomy may be developing ACS; measure the bladder pressure before the next bolus`,
    `A tight abdomen at closure is a warning, not a challenge; if the fascia only comes together under tension or the airway pressure jumps as you close, leave it open`,
    `High airway pressures, oliguria and a tense abdomen in the same patient should prompt bladder pressure measurement within the hour`,
    `A trial of neuromuscular blockade that lowers the IAP and improves ventilation confirms that the abdominal wall is part of the problem, but it buys time only; it is not a cure`,
    `An open abdomen can still develop ACS if the temporary closure is too tight; keep measuring IAP after decompression`,
    `Before decompressing, tell the anaesthetist, fill the patient and have calcium and bicarbonate drawn up; the abdomen opening is the moment of maximum cardiovascular risk`,
    `In children, a rise in ventilatory pressure and lower limb congestion during reduction of a gastroschisis signals that you are going too fast`,
    `Never place foam or gauze directly on exposed bowel; always use a visceral protective layer extending under the abdominal wall`,
  ],

  commonMistakes: [
    `Relying on clinical examination of the abdomen to exclude raised IAP instead of measuring it`,
    `Treating oliguria in a patient with IAH with repeated fluid boluses guided by a high CVP, which worsens bowel oedema and the IAP`,
    `Measuring bladder pressure with the head of the bed raised, the patient straining, too large an instillation volume or without converting cmH2O to mmHg`,
    `Diagnosing ACS on pressure alone, or failing to diagnose it because the pressure is "only" 22 mmHg when organ dysfunction is already present`,
    `Delaying decompression in refractory ACS while waiting for organ failure to become obvious or irreversible`,
    `Decompressing without preparing for reperfusion syndrome, leading to cardiovascular collapse on the table`,
    `Leaving the abdomen open for too long without a plan for progressive closure, allowing a frozen abdomen and fistula to develop`,
    `Placing permanent synthetic mesh directly on bowel in a contaminated open abdomen`,
  ],

  references: [
    `Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.`,
    `Malbrain ML, Cheatham ML, Kirkpatrick A, et al. Results from the International Conference of Experts on Intra-abdominal Hypertension and Abdominal Compartment Syndrome. I. Definitions. Intensive Care Med. 2006;32(11):1722–1732.`,
    `Cheatham ML, Malbrain ML, Kirkpatrick A, et al. Results from the International Conference of Experts on Intra-abdominal Hypertension and Abdominal Compartment Syndrome. II. Recommendations. Intensive Care Med. 2007;33(6):951–962.`,
    `Kron IL, Harman PK, Nolan SP. The measurement of intra-abdominal pressure as a criterion for abdominal re-exploration. Ann Surg. 1984;199(1):28–30.`,
    `Coccolini F, Roberts D, Ansaloni L, et al. The open abdomen in trauma and non-trauma patients: WSES guidelines. World J Emerg Surg. 2018;13:7.`,
    `Björck M, Kirkpatrick AW, Cheatham M, et al. Amended classification of the open abdomen. Scand J Surg. 2016;105(1):5–10.`,
    `Barker DE, Kaufman HJ, Smith LA, et al. Vacuum pack technique of temporary abdominal closure: a 7-year experience with 112 patients. J Trauma. 2000;48(2):201–207.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man is ventilated in the intensive care unit 12 hours after laparotomy for a ruptured spleen and mesenteric laceration, during which he received 9 L of crystalloid and 6 units of blood. His abdomen is distended, his urine output has fallen to 10 mL/hour, peak airway pressure has risen from 24 to 38 cmH2O and his CVP is 18 mmHg. What is the most appropriate next step?`,
      options: [
        `A 1 L crystalloid bolus to improve renal perfusion`,
        `Intravenous furosemide 40 mg to promote diuresis`,
        `Measurement of intravesical pressure`,
        `Urgent CT scan of the abdomen`,
        `Bronchoscopy to exclude a mucus plug`,
      ],
      correctAnswer: 2,
      explanation: `This picture of a tense abdomen, oliguria, rising airway pressures and high CVP after massive resuscitation strongly suggests ACS, and the diagnosis is made by bladder pressure measurement. More fluid would worsen bowel oedema and IAP, and the high CVP is partly an artefact of transmitted abdominal pressure. Furosemide does not address the cause and may cause hypotension. CT means transferring an unstable patient for information that bladder pressure gives at the bedside, and bronchoscopy ignores the abdominal cause.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman with severe acute pancreatitis has a measured intravesical pressure of 23 mmHg on two occasions 4 hours apart. She is breathing spontaneously, her urine output is 1 mL/kg/hour, creatinine and lactate are normal and her oxygen requirement is unchanged. How is her condition best described?`,
      options: [
        `Grade III intra-abdominal hypertension`,
        `Primary abdominal compartment syndrome`,
        `Grade IV intra-abdominal hypertension`,
        `Secondary abdominal compartment syndrome`,
        `Grade II intra-abdominal hypertension`,
      ],
      correctAnswer: 0,
      explanation: `An IAP of 21–25 mmHg is grade III IAH. ACS requires sustained IAP above 20 mmHg together with new organ dysfunction, and she has none, so neither primary nor secondary ACS is correct, although pancreatitis would cause primary ACS if organ failure developed. Grade IV is above 25 mmHg and grade II is 16–20 mmHg. She needs close monitoring and active non-operative measures because she is at high risk of progressing.`,
    },
    {
      id: 'q3',
      question: `A house officer is asked to measure bladder pressure in a ventilated patient. Which of the following steps is correct according to the WSACS standard technique?`,
      options: [
        `Instil 100 mL of saline to ensure the bladder is adequately filled`,
        `Zero the transducer at the level of the symphysis pubis`,
        `Take the reading at end-inspiration when the trace is highest`,
        `Elevate the head of the bed to 45 degrees to reduce aspiration risk during measurement`,
        `Read the pressure at end-expiration with the patient supine and the transducer zeroed at the mid-axillary line`,
      ],
      correctAnswer: 4,
      explanation: `The standard is supine, end-expiration, transducer zeroed at the mid-axillary line at the iliac crest, after instilling no more than 25 mL of saline. Large instillation volumes overestimate IAP. The symphysis pubis is not the reference level and gives different readings. End-inspiration overestimates pressure because the diaphragm descends. Elevating the head of the bed raises the measured IAP; position should be supine, or at least consistent and recorded, at the time of measurement.`,
    },
    {
      id: 'q4',
      question: `In a hospital without pressure transducers, a nurse measures bladder pressure using a saline-filled giving set held against a ruler, zeroed at the mid-axillary line. The meniscus settles at 34 cm at end-expiration. What is the approximate intra-abdominal pressure in mmHg?`,
      options: [
        `34 mmHg`,
        `25 mmHg`,
        `46 mmHg`,
        `17 mmHg`,
        `12 mmHg`,
      ],
      correctAnswer: 1,
      explanation: `A water column reading is in cmH2O, and 1 mmHg equals about 1.36 cmH2O, so 34 divided by 1.36 is approximately 25 mmHg, at the upper end of grade III IAH. Reporting 34 mmHg forgets the conversion and overestimates by about a third. Multiplying rather than dividing gives 46, halving the value gives 17, and 12 has no basis. Getting the unit right matters because thresholds for IAH and ACS are in mmHg.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old woman with 45% total body surface area flame burns, including circumferential full-thickness burns of the trunk, received resuscitation fluid far exceeding the calculated ATLS volume, and even the historical Parkland volume. On day two she is ventilated with rising airway pressures, oliguria and a bladder pressure of 26 mmHg. She has no abdominal injury. Which type of compartment syndrome is this, and what is the first specific intervention?`,
      options: [
        `Primary ACS; immediate decompressive laparotomy`,
        `Recurrent ACS; removal of the temporary closure`,
        `Primary ACS; percutaneous drainage of ascites`,
        `Secondary ACS; truncal escharotomy and fluid restriction toward targets`,
        `Secondary ACS; increase fluids to restore urine output`,
      ],
      correctAnswer: 3,
      explanation: `ACS arising from a condition outside the abdominopelvic region, here burns with capillary leak and excessive resuscitation, is secondary ACS. Circumferential truncal eschar reduces abdominal wall compliance, and escharotomy often lowers IAP dramatically, alongside titrating fluid to urine output targets. Primary ACS implies abdominopelvic pathology. Recurrent ACS follows previous treatment. Laparotomy is reserved for failure of these measures, and more fluid would worsen the pressure. Drainage helps only if there is substantial free fluid.`,
    },
    {
      id: 'q6',
      question: `Which formula best explains why oliguria is often the earliest sign of rising intra-abdominal pressure?`,
      options: [
        `Filtration gradient approximately equals mean arterial pressure minus twice the intra-abdominal pressure`,
        `Abdominal perfusion pressure equals mean arterial pressure minus central venous pressure`,
        `Filtration gradient equals intra-abdominal pressure minus proximal tubular pressure`,
        `Renal perfusion pressure equals intra-abdominal pressure minus renal venous pressure`,
        `Cerebral perfusion pressure equals mean arterial pressure minus intra-abdominal pressure`,
      ],
      correctAnswer: 0,
      explanation: `The filtration gradient is glomerular filtration pressure (MAP minus IAP) minus proximal tubular pressure (approximately IAP), giving MAP minus twice the IAP, so each rise in IAP has double the effect on filtration. APP is MAP minus IAP, not CVP. The other formulas misplace the terms: IAP is not the driving pressure for filtration or renal perfusion, and cerebral perfusion pressure is MAP minus intracranial pressure, not IAP.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old man has IAP of 18 mmHg on the second day after laparotomy for a perforated sigmoid diverticulum with faecal peritonitis. He is ventilated, stable on a low-dose noradrenaline infusion and passing 0.6 mL/kg/hour of urine. Abdominal radiograph shows gaseous distension of the stomach and colon. Which is the most appropriate initial management?`,
      options: [
        `Immediate decompressive laparotomy`,
        `Continuous neuromuscular blockade for 7 days`,
        `Nasogastric and rectal decompression, adequate sedation and analgesia, and avoiding positive fluid balance, with repeat IAP measurement`,
        `A 2 L crystalloid bolus to increase abdominal perfusion pressure`,
        `Elevate the head of the bed to 45 degrees`,
      ],
      correctAnswer: 2,
      explanation: `He has grade II IAH without clear ACS, and first-line measures target intraluminal contents (nasogastric and rectal tubes), wall compliance (sedation, analgesia) and fluid balance, with serial IAP. Decompression is for refractory ACS. Neuromuscular blockade is used as a brief trial, not prolonged, because of weakness and because its effect stops with the infusion. Large fluid boluses worsen bowel oedema. Raising the head of the bed increases IAP.`,
    },
    {
      id: 'q8',
      question: `A ventilated patient with grade III intra-abdominal hypertension has a CVP of 20 mmHg, mean arterial pressure of 62 mmHg on noradrenaline and a falling urine output. A colleague suggests diuretics because "the CVP shows he is overloaded". What is the best response?`,
      options: [
        `Agree, because CVP is an accurate measure of preload in IAH`,
        `Agree, but give a fluid bolus first to protect the kidneys`,
        `Disagree, because CVP is reduced in IAH and he is actually underfilled`,
        `Disagree, because diuretics are contraindicated in all critically ill patients`,
        `Disagree, because transmitted intra-abdominal pressure falsely raises CVP, so preload should be assessed by other means`,
      ],
      correctAnswer: 4,
      explanation: `Part of the IAP is transmitted to the thorax, raising CVP even when transmural filling pressure and true preload are low, so a high CVP does not prove overload. Preload should be judged by echocardiography, volumetric indices or response to small challenges. CVP is therefore not an accurate measure here. IAH raises rather than lowers the CVP. Diuretics are not contraindicated in all critically ill patients and may help a stable, overloaded patient after resuscitation.`,
    },
    {
      id: 'q9',
      question: `A 25-year-old motorcyclist underwent damage control laparotomy with liver packing, and the abdomen was closed with a running skin suture only. Six hours later his bladder pressure is 30 mmHg, airway pressures have risen sharply and he is anuric. What is the most appropriate management?`,
      options: [
        `Neuromuscular blockade and repeat measurement in 6 hours`,
        `Urgent return to theatre for decompression, removal of skin closure and application of a temporary abdominal closure`,
        `Percutaneous drainage of the haemoperitoneum under ultrasound`,
        `Renal replacement therapy for anuria`,
        `Increase PEEP and continue observation`,
      ],
      correctAnswer: 1,
      explanation: `This is established primary ACS with grade IV IAH and multiple organ failure after packing, and skin-only closure is a recognised cause. Urgent decompression with a temporary closure and assessment for ongoing bleeding beneath the packs is required. Neuromuscular blockade may lower IAP briefly but delaying six hours risks irreversible organ failure. Percutaneous drainage cannot treat clotted haemoperitoneum and packs. Renal replacement and higher PEEP treat consequences, not the cause.`,
    },
    {
      id: 'q10',
      question: `During decompressive laparotomy for abdominal compartment syndrome, the anaesthetist reports sudden hypotension and peaked T waves immediately after the peritoneum is opened. Which is the most likely explanation?`,
      options: [
        `Tension pneumothorax from high airway pressures`,
        `Anaphylaxis to the skin preparation`,
        `Air embolism from the inferior vena cava`,
        `Reperfusion syndrome with washout of potassium and acid metabolites`,
        `Increased venous return causing acute fluid overload`,
      ],
      correctAnswer: 3,
      explanation: `Sudden release of IAP reperfuses ischaemic splanchnic and lower limb tissues, washing potassium, lactate and other metabolites into the circulation, while systemic vascular resistance falls, producing hypotension and hyperkalaemic ECG changes. It should be anticipated with volume loading and calcium and bicarbonate drawn up. Tension pneumothorax and anaphylaxis do not explain the timing or peaked T waves. Air embolism is rare. Increased venous return improves rather than impairs cardiac output.`,
    },
    {
      id: 'q11',
      question: `A 40-year-old woman with severe acute pancreatitis has IAP of 22 mmHg, worsening oliguria and increasing oxygen requirement despite nasogastric drainage, sedation and fluid restriction. Ultrasound shows a large volume of free peritoneal fluid. What is the most appropriate next step?`,
      options: [
        `Open necrosectomy`,
        `Decompressive laparotomy with retroperitoneal debridement`,
        `Endoscopic retrograde cholangiopancreatography`,
        `Ultrasound-guided percutaneous catheter drainage of the ascites`,
        `Increase fluids to raise abdominal perfusion pressure`,
      ],
      correctAnswer: 3,
      explanation: `With ACS and a large volume of free fluid, percutaneous catheter drainage is a less invasive measure that often lowers IAP enough to avoid laparotomy, and WSACS suggests it when technically feasible. Early necrosectomy or retroperitoneal debridement on immature necrosis increases mortality and is not part of decompression. ERCP is for cholangitis or obstruction, not for IAH. More fluid would worsen the pressure. Laparotomy remains the option if drainage fails.`,
    },
    {
      id: 'q12',
      question: `A newborn with gastroschisis undergoes attempted primary reduction and closure. As the bowel is reduced, the peak ventilatory pressure rises from 18 to 32 cmH2O and both legs become dusky. What is the most appropriate action?`,
      options: [
        `Complete the closure and increase ventilatory pressures`,
        `Abandon forced closure and place a silo for staged reduction`,
        `Give a fluid bolus of 20 mL/kg and continue closure`,
        `Close the skin only over the reduced bowel`,
        `Give neuromuscular blockade and complete fascial closure`,
      ],
      correctAnswer: 1,
      explanation: `Rising ventilatory pressure and lower limb venous congestion during reduction indicate that intra-abdominal pressure is too high, threatening ACS, and staged reduction with a silo allows the abdominal cavity to accommodate the bowel gradually. Completing the closure or closing skin under tension risks ACS, bowel ischaemia and renal failure. A fluid bolus does not address the pressure. Neuromuscular blockade may help slightly but forcing closure despite these signs is unsafe.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old man has an open abdomen with a negative pressure temporary closure after decompression for ACS. On day 3, during dressing change, the bowel is clean, not adherent to the abdominal wall, and there is no leak. How is this open abdomen classified by the Björck system?`,
      options: [
        `Grade 1A`,
        `Grade 1B`,
        `Grade 2A`,
        `Grade 3`,
        `Grade 4`,
      ],
      correctAnswer: 0,
      explanation: `Björck grade 1A is a clean open abdomen without fixation of the bowel to the abdominal wall, which has the best prospect of early fascial closure. Grade 1B is contaminated without fixation. Grade 2A is clean with developing fixation. Grade 3 (A clean, B contaminated) is a frozen abdomen, and grade 4 is a frozen abdomen with an established enteroatmospheric fistula. Recognising the grade guides the urgency of attempts at closure.`,
    },
    {
      id: 'q14',
      question: `A trauma surgeon is completing a laparotomy for multiple small bowel injuries in a patient who has received massive transfusion. The bowel is grossly oedematous, the patient's temperature is 34.5 °C, pH is 7.15 and there is diffuse oozing. When the fascia is held together, peak airway pressure rises by 12 cmH2O. What is the best course of action?`,
      options: [
        `Close the fascia with a continuous mass closure and monitor IAP`,
        `Close the fascia with interrupted retention sutures`,
        `Close the skin only and leave the fascia open`,
        `Resect the oedematous bowel to create room for closure`,
        `Leave the abdomen open with a negative pressure temporary closure and plan re-look after resuscitation`,
      ],
      correctAnswer: 4,
      explanation: `This patient has physiological exhaustion (hypothermia, acidosis, coagulopathy), visceral oedema and a sharp rise in airway pressure on approximation, all indications for a prophylactic open abdomen with temporary closure. Fascial or retention suture closure under tension risks ACS. Skin-only closure provides no fluid control and also causes recurrent ACS. Resecting viable oedematous bowel to make space is inappropriate and harmful; the oedema resolves with time and resuscitation.`,
    },
    {
      id: 'q15',
      question: `A 38-year-old man with ACS after damage control laparotomy has been decompressed and managed with negative pressure therapy. On day 5, the fascia can be approximated with some tension and he is haemodynamically stable on no vasopressors with a negative fluid balance. Which management strategy is most likely to achieve primary fascial closure?`,
      options: [
        `Leave the abdomen open until granulation covers the bowel, then skin graft`,
        `Place a permanent polypropylene mesh directly on the bowel as a bridge`,
        `Progressive fascial approximation with mesh-mediated traction or dynamic sutures at serial dressing changes, with continued fluid removal`,
        `Defer all attempts at closure for 6 weeks`,
        `Close the skin and leave the fascial defect for later repair`,
      ],
      correctAnswer: 2,
      explanation: `Early and progressive fascial approximation, preventing lateral retraction with mesh-mediated traction or dynamic retention sutures while removing fluid, gives the highest delayed primary closure rates. Waiting for granulation and grafting produces a planned ventral hernia and should be the fallback. Permanent synthetic mesh on bowel risks erosion and fistula. Delaying six weeks allows a frozen abdomen. Skin-only closure leaves a hernia and risks recurrent ACS.`,
    },
    {
      id: 'q16',
      question: `In a critically ill patient with IAH, which method is the least reliable way of determining that intra-abdominal pressure is raised?`,
      options: [
        `Serial bladder pressure measurements`,
        `Clinical examination of abdominal girth and tension`,
        `Intragastric pressure measurement through a nasogastric tube`,
        `Direct intraperitoneal pressure through a peritoneal dialysis catheter`,
        `Continuous bladder pressure monitoring through a three-way catheter`,
      ],
      correctAnswer: 1,
      explanation: `Clinical assessment of the abdomen detects raised IAP in only about half of cases, so it should never replace measurement. Intermittent bladder pressure is the reference standard, and continuous intravesical monitoring uses the same principle. Intragastric pressure is a validated alternative when bladder measurement is not possible. Direct intraperitoneal pressure is accurate though rarely practical. Each of these measures pressure, whereas examination merely estimates it, unreliably.`,
    },
    {
      id: 'q17',
      question: `A 70-year-old man is ventilated after open repair of a ruptured abdominal aortic aneurysm. His bladder pressure is 15 mmHg and mean arterial pressure is 70 mmHg. Calculate his abdominal perfusion pressure and its significance.`,
      options: [
        `85 mmHg; adequate`,
        `40 mmHg; dangerously low`,
        `70 mmHg; normal, IAP is irrelevant`,
        `25 mmHg; grade IV IAH`,
        `55 mmHg; below the threshold of 60 mmHg associated with worse outcomes`,
      ],
      correctAnswer: 4,
      explanation: `APP is MAP minus IAP, so 70 minus 15 gives 55 mmHg, below the 60 mmHg value associated with worse survival in observational studies; he also has grade I IAH. Adding the values gives 85, which is wrong. Subtracting twice the IAP gives 40, which is the approximate filtration gradient, not the APP. Ignoring IAP misses the point of the calculation, and 25 is neither the APP nor a grade.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old woman develops an enteroatmospheric fistula in an open abdomen on day 12 after decompression for ACS. Which is the most appropriate principle of management at this stage?`,
      options: [
        `Immediate laparotomy to resect the fistula and close the abdomen`,
        `Primary suture repair of the fistula in the open abdomen`,
        `Isolation of the effluent from the rest of the wound within the negative pressure dressing, nutritional support and delayed definitive repair`,
        `Placement of permanent mesh over the fistula`,
        `Stop enteral feeding permanently and await spontaneous closure`,
      ],
      correctAnswer: 2,
      explanation: `An enteroatmospheric fistula has no track and rarely closes spontaneously, so management is control of sepsis, isolation of effluent (fistula adaptors or rings in the NPWT dressing), skin care, fluid and nutritional support, and definitive resection with abdominal wall reconstruction months later. Early laparotomy in a frozen abdomen causes further enterotomies. Suture repair in this setting usually fails. Permanent mesh would erode and become infected. Waiting for spontaneous closure is unrealistic.`,
    },
    {
      id: 'q19',
      question: `A 55-year-old woman develops ACS after repair of a giant incisional hernia with loss of domain. Which preoperative measure is most likely to have reduced this risk?`,
      options: [
        `Progressive preoperative pneumoperitoneum or botulinum toxin injection of the lateral abdominal muscles`,
        `Preoperative bowel preparation alone`,
        `Routine placement of a ureteric stent`,
        `Preoperative fluid loading`,
        `Tight abdominal binder for one month before surgery`,
      ],
      correctAnswer: 0,
      explanation: `In loss of domain, returning the viscera to a contracted abdominal cavity raises IAP. Progressive preoperative pneumoperitoneum enlarges the cavity, and botulinum toxin relaxes the lateral muscles, both improving compliance and allowing closure with less tension. Bowel preparation has little effect on volume. Ureteric stents do not prevent the renal effects of IAH, which are due to venous and parenchymal compression. Fluid loading and binders would increase, not reduce, the pressure.`,
    },
    {
      id: 'q20',
      question: `Which statement about the effect of raised intra-abdominal pressure on the respiratory system is correct?`,
      options: [
        `Functional residual capacity increases due to diaphragmatic splinting`,
        `Chest wall compliance increases, lowering plateau pressure`,
        `The high plateau pressure always reflects equal alveolar overdistension`,
        `Cephalad displacement of the diaphragm causes basal atelectasis, reduced compliance, hypoxaemia and hypercapnia`,
        `Respiratory effects occur only once IAP exceeds 40 mmHg`,
      ],
      correctAnswer: 3,
      explanation: `Raised IAP pushes the diaphragm up, causing compressive atelectasis, reduced functional residual capacity and reduced chest wall compliance, so airway pressures rise and gas exchange deteriorates. FRC falls, not rises, and chest wall compliance decreases. Much of the high plateau pressure reflects the stiff abdominal wall, so it overestimates transpulmonary pressure and alveolar distension. Respiratory effects begin at much lower pressures, well within the range of grade II IAH.`,
    },
    {
      id: 'q21',
      question: `A patient with ACS has decompressive laparotomy and a vacuum pack closure. Twelve hours later, airway pressures and urine output initially improved but have now worsened again, and bladder pressure is 24 mmHg. What is the most likely diagnosis?`,
      options: [
        `Recurrent ACS, possibly from a temporary closure that is too tight or ongoing bleeding`,
        `Normal postoperative findings requiring no action`,
        `Primary ACS from the original cause, untreated`,
        `Ureteric obstruction from the vacuum pack`,
        `Measurement artefact, because IAP cannot rise in an open abdomen`,
      ],
      correctAnswer: 0,
      explanation: `ACS that redevelops after treatment is recurrent ACS, and it can occur within an open abdomen when the temporary closure is too tight, haemorrhage continues or resuscitation is excessive. It needs reassessment and usually loosening of the closure or re-exploration. It is not a normal finding. The original primary ACS was treated by decompression, so this is recurrence. Ureteric obstruction is not the mechanism, and the belief that an open abdomen cannot develop raised pressure is a dangerous error.`,
    },
    {
      id: 'q22',
      question: `A 6-year-old girl weighing 20 kg with septic shock from pneumonia has received large-volume resuscitation. Bladder pressure measured with 20 mL saline is 13 mmHg on repeated readings, and urine output has fallen to 0.3 mL/kg/hour with rising creatinine. How should this be interpreted?`,
      options: [
        `Normal for a critically ill child`,
        `Grade I IAH by adult criteria only, with no significance in children`,
        `Measurement invalid because 25 mL must be instilled in all patients`,
        `Paediatric ACS, because IAP above 10 mmHg with new organ dysfunction meets the paediatric definition`,
        `Primary ACS requiring immediate laparotomy`,
      ],
      correctAnswer: 3,
      explanation: `Paediatric IAH is a sustained IAP above 10 mmHg and paediatric ACS is a sustained IAP above 10 mmHg with new or worsening organ dysfunction, which she has. Normal IAP in critically ill children is about 4–10 mmHg. Instillation volume in children is 1 mL/kg, minimum 3 mL and maximum 25 mL, so 20 mL is correct. This is secondary, not primary, ACS, and non-operative measures come first, with decompression if refractory.`,
    },
    {
      id: 'q23',
      question: `A 42-year-old man with IAP of 19 mmHg after emergency laparotomy is given a trial of neuromuscular blockade. His IAP falls to 13 mmHg and airway pressures improve. What does this response indicate about his management?`,
      options: [
        `He has been cured and the blockade can be stopped`,
        `Abdominal wall tone contributes to his IAH, and blockade may buy time while other measures address the cause`,
        `He should remain paralysed for at least two weeks`,
        `He has ACS and requires immediate laparotomy`,
        `Bladder pressure measurement was inaccurate before blockade`,
      ],
      correctAnswer: 1,
      explanation: `A fall in IAP with neuromuscular blockade shows that abdominal wall muscle tone contributes to the pressure. Blockade improves compliance temporarily and is suggested as a brief trial while the cause is treated, but its effect ends when the infusion stops, so the underlying problem must be addressed. Prolonged paralysis risks critical illness weakness. The response does not prove ACS, which needs pressure above 20 mmHg with organ dysfunction, nor does it imply measurement error.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old man with a typhoid ileal perforation and generalised peritonitis undergoes laparotomy in a district hospital without commercial negative pressure devices. At the end of surgery the bowel is oedematous and the fascia cannot be approximated without tension. Which temporary closure is most appropriate?`,
      options: [
        `Forced continuous fascial mass closure`,
        `Skin closure with towel clips`,
        `Permanent polypropylene mesh sutured to the fascia over the bowel`,
        `Leave the abdomen open with gauze packed directly onto the bowel`,
        `Improvised vacuum pack with a perforated plastic sheet over the bowel, moist gauze, drains and adhesive drape connected to suction`,
      ],
      correctAnswer: 4,
      explanation: `An improvised vacuum pack (Barker technique) protects the viscera, controls peritoneal fluid and is inexpensive, making it suitable when commercial devices are unavailable. Forced closure under tension risks ACS. Towel clip skin closure is obsolete and associated with recurrent ACS. Permanent synthetic mesh on contaminated bowel risks erosion and fistulation. Gauze placed directly on bowel adheres and causes enteroatmospheric fistula; a visceral protective layer is essential.`,
    },
    {
      id: 'q25',
      question: `A 29-year-old woman with massive postpartum haemorrhage received 14 units of red cells and 8 L of crystalloid. She is ventilated with a tense abdomen, an IAP of 27 mmHg, anuria and a rising lactate despite nasogastric drainage, sedation and neuromuscular blockade. What is the definitive treatment?`,
      options: [
        `Further neuromuscular blockade and repeat measurement in 12 hours`,
        `Renal replacement therapy alone`,
        `Decompressive laparotomy with temporary abdominal closure after preparing for reperfusion`,
        `Diuretic infusion to remove fluid`,
        `Percutaneous drainage despite no free fluid on ultrasound`,
      ],
      correctAnswer: 2,
      explanation: `She has refractory ACS with grade IV IAH and multiple organ failure despite medical measures, and decompressive laparotomy with temporary closure is the definitive treatment, with volume loading and calcium and bicarbonate ready for reperfusion. Waiting a further 12 hours risks irreversible organ failure. Renal replacement and diuretics remove fluid slowly and do not relieve established compartment syndrome. Percutaneous drainage is useful only when there is drainable fluid.`,
    },
  ],
};

export default article;
