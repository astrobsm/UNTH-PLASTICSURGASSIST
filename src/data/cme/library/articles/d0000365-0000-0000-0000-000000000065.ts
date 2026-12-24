import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Fluid and Electrolyte Therapy: Perioperative Management`,

  overview: `Intravenous fluid is the commonest drug a surgical patient receives, and it is often the least thought about. It is prescribed at night by the most junior member of the team, it is continued for days by habit, and its effects are rarely checked against a weight, a fluid balance chart or a set of electrolytes. Yet too little fluid produces hypovolaemia, poor tissue perfusion, acute kidney injury and anastomotic failure, while too much produces tissue oedema, ileus, pulmonary congestion, wound complications and dilutional hyponatraemia. The wrong fluid can be as harmful as the wrong volume: hypotonic dextrose solutions given to a postoperative patient whose antidiuretic hormone is high can cause fatal hyponatraemic encephalopathy, and large volumes of 0.9% saline cause hyperchloraemic acidosis.

Surveys of doctors in training in several countries have repeatedly shown gaps in basic knowledge of the composition of common fluids and of daily water and electrolyte requirements, and national enquiries into perioperative deaths in the United Kingdom have identified poor fluid management as a recurring contributor. This led to the British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP) and later to the NICE guideline on intravenous fluid therapy in adults in hospital (CG174), whose "5 Rs" framework is used in this lecture. In Nigerian practice the stakes are higher still. Many of our emergency surgical patients present late with intestinal obstruction, typhoid perforation, strangulated hernias, gastric outlet obstruction or generalised peritonitis, already depleted of water, sodium and potassium. Laboratory results may take hours, point-of-care blood gas analysis is not always available, infusion pumps are scarce, and the families pay for each bag of fluid. Fluid therapy must therefore be planned from first principles and monitored with simple, reliable bedside tools.

This lecture begins with the physiology of the body fluid compartments and the metabolic response to surgery, because they explain why postoperative patients retain water and sodium. It then describes the composition and choice of intravenous fluids and the evidence comparing them, the assessment of fluid status, and a structured approach to prescribing. Pre-, intra- and postoperative management are considered in turn, followed by the recognition and correction of disorders of sodium, potassium, calcium, magnesium and phosphate, and of acid–base balance. The lecture closes with special groups (children, the elderly, pregnant women and patients with cardiac or renal disease) and with practical guidance for fluid therapy where resources are limited.`,

  learningObjectives: [
    `Describe the distribution of total body water and electrolytes between the fluid compartments, and explain fluid movement using the revised Starling principle and the endothelial glycocalyx`,
    `Explain how the neuroendocrine response to surgery alters water and sodium handling, and apply this to the choice of postoperative fluids`,
    `State the composition of the commonly available crystalloid and colloid solutions, and summarise the evidence comparing saline, balanced crystalloids, albumin, gelatins and starches`,
    `Assess fluid status using history, examination, charts, laboratory results and tests of fluid responsiveness, and prescribe resuscitation, maintenance and replacement fluids using the 5 Rs framework`,
    `Plan fluid therapy before, during and after surgery, including fasting guidance, goal-directed therapy and enhanced recovery principles`,
    `Recognise, investigate and safely correct disorders of sodium, potassium, calcium, magnesium and phosphate, including the refeeding syndrome, within accepted rates of correction`,
    `Interpret arterial blood gases in surgical patients using the anion gap and expected compensation, and manage hypochloraemic alkalosis from gastric outlet obstruction and pyloric stenosis`,
    `Adapt fluid therapy for children, the elderly, pregnant women, patients with cardiac or renal disease, and for practice where monitoring and fluid choices are limited`,
  ],

  sections: [
    {
      title: `Why Perioperative Fluid Therapy Matters`,
      content: `Fluid therapy in surgery has three distinct purposes, and confusing them is the root of most errors. Resuscitation restores an effective circulating volume in a patient who is hypovolaemic or shocked. Maintenance supplies the normal daily requirement of water, electrolytes and some glucose to a patient who cannot eat or drink. Replacement makes good ongoing abnormal losses, such as nasogastric aspirate, fistula output, diarrhoea, drain fluid or bleeding. Each purpose has its own volume, rate and composition, and a single "drip" running at a fixed rate cannot serve all three.

The relationship between the volume of fluid given and outcome after surgery is often described as U-shaped. At one extreme, hypovolaemia reduces cardiac output and oxygen delivery, so that the gut, kidney and healing wound become ischaemic. At the other, salt and water overload expands the interstitial space, causing oedema of the bowel wall and anastomosis, delayed return of gut function, impaired wound healing, pulmonary oedema and weight gain that may take days to resolve. The aim is not "restrictive" or "liberal" therapy as a slogan but the right amount for that patient at that time, which is best judged by repeated reassessment.

Fluid prescribing is a high-risk activity. Concentrated potassium chloride given too quickly has caused cardiac arrest, which is why many hospitals now stock only premixed potassium-containing bags in general wards. Hypotonic fluids in children and in postoperative adults have caused deaths from hyponatraemic cerebral oedema. Hydroxyethyl starch solutions, once widely used, were shown to increase kidney injury and mortality in critically ill and septic patients and have been withdrawn or tightly restricted. A surgeon must therefore know the fluids as well as any other drug.`,
      subsections: [
        {
          title: `Definitions used in this lecture`,
          content: `- **Crystalloid:** a solution of small molecules (electrolytes, glucose, buffers) in water that passes freely across capillary walls.
- **Colloid:** a solution containing large molecules (albumin, gelatin, starch, dextran) that are retained in the circulation for longer than crystalloid.
- **Balanced (buffered) crystalloid:** a crystalloid whose electrolyte composition is closer to plasma than 0.9% saline, with a lower chloride and an organic anion (lactate, acetate or gluconate) that is metabolised to bicarbonate.
- **Osmolality:** the number of osmoles of solute per kilogram of water (mOsm/kg); osmolarity is per litre of solution. Plasma osmolality is normally 275–295 mOsm/kg.
- **Tonicity:** the effective osmolality, determined by solutes that do not cross cell membranes freely (mainly sodium in the extracellular fluid). Glucose and urea contribute to osmolality but, once glucose is metabolised, a dextrose solution behaves as free water.
- **Fluid responsiveness:** an increase in stroke volume or cardiac output of about 10–15% after a fluid challenge, showing that the heart is on the steep part of its Frank–Starling curve.`,
        },
        {
          title: `The burden in Nigerian surgical practice`,
          content: `Reliable national figures for perioperative fluid and electrolyte disorders in Nigeria do not exist, but the pattern of disease seen in our emergency theatres makes them common. Late presentation is the rule rather than the exception for intestinal obstruction, perforated typhoid ileitis, perforated peptic ulcer, strangulated hernia and abdominal trauma. Patients often arrive after days of vomiting, poor intake, fever and third-space losses into obstructed bowel or the peritoneal cavity. Neonates and infants with congenital obstruction, and children with gastroenteritis complicating surgical disease, are especially vulnerable.

Several practical features of our setting shape fluid therapy. Electrolyte results may not be available out of hours, so clinical assessment carries more weight. Fluid choice may be limited to 0.9% saline, 5% dextrose, a dextrose–saline mixture (commonly 4.3% dextrose in 0.18% saline) and Ringer's lactate or Hartmann's solution. Gravity drips are more common than infusion pumps, so rates must be converted to drops per minute and checked at the bedside. Fluid balance charts are often incomplete. Each of these is addressed later in this lecture.`,
        },
      ],
    },
    {
      title: `Body Fluid Compartments and Electrolytes`,
      content: `Water makes up about 60% of body weight in an adult man and about 50% in an adult woman, because fat contains little water and women have a higher proportion of body fat. The proportion falls with age and obesity and is higher in infants (about 75–80% at birth, higher still in preterm neonates). For a 70 kg man, total body water is therefore about 42 litres.

Total body water is divided into two main compartments separated by cell membranes. The intracellular fluid (ICF) contains about two thirds of total body water (about 28 L in a 70 kg man), and the extracellular fluid (ECF) about one third (about 14 L). The ECF is further divided by the capillary wall into interstitial fluid (about three quarters of the ECF, roughly 10–11 L) and plasma (about one quarter, roughly 3–3.5 L). A small transcellular component includes cerebrospinal, synovial, pleural, peritoneal and gastrointestinal fluids; in disease, the gut lumen and the peritoneal cavity can sequester many litres.

The electrolyte composition of the compartments differs sharply. Sodium is the main extracellular cation and potassium the main intracellular cation, a gradient maintained by the sodium–potassium ATPase pump in every cell membrane. Water moves freely across cell membranes in response to differences in osmolality, so a fall in extracellular sodium concentration draws water into cells (cerebral oedema) and a rise draws water out of them (cerebral shrinkage).`,
      subsections: [
        {
          title: `Compartment sizes in a 70 kg adult man`,
          content: `| Compartment | Share of body weight | Approximate volume | Main cation | Main anions |
|---|---|---|---|---|
| Total body water | 60% | 42 L | – | – |
| Intracellular fluid | 40% | 28 L | Potassium (about 150 mmol/L) | Phosphate, proteins |
| Extracellular fluid | 20% | 14 L | Sodium (135–145 mmol/L) | Chloride, bicarbonate |
| Interstitial fluid | 15% | 10.5 L | Sodium | Chloride, bicarbonate |
| Plasma | 5% | 3.5 L | Sodium | Chloride, bicarbonate, proteins |

Blood volume is about 70 mL/kg in an adult (about 5 L at 70 kg), about 80–85 mL/kg in a child and about 85–90 mL/kg in a term neonate. These figures are used to estimate the proportion of circulating volume lost in haemorrhage.`,
        },
        {
          title: `Where infused fluids go`,
          content: `The compartment that an infused fluid occupies at equilibrium depends on its sodium content and on whether its solute stays in the vessels.

- **5% dextrose:** the glucose is metabolised and the water distributes across total body water in proportion to compartment size. Only about one twelfth (roughly 80 mL per litre) remains in the plasma. It is a source of free water, not a resuscitation fluid.
- **Isotonic crystalloid (0.9% saline, Hartmann's, Plasma-Lyte):** sodium is largely excluded from cells, so the fluid distributes across the ECF. In theory only about one quarter (250 mL per litre) remains intravascular at equilibrium, although in hypovolaemia more is retained in the circulation for a period.
- **Colloid (albumin, gelatin):** initially stays mainly in the plasma, but the effect is shorter and smaller than classic teaching suggested, especially when the endothelium is damaged by sepsis or major surgery.

This is why a fluid challenge with dextrose does almost nothing for a shocked patient, and why a large volume of crystalloid is needed for a modest, transient rise in plasma volume.`,
        },
        {
          title: `The revised Starling principle and glycocalyx`,
          content: `The classical Starling equation describes fluid movement across the capillary wall as the balance between hydrostatic pressure, pushing fluid out, and plasma oncotic pressure, pulling it back. The older teaching held that fluid filters out at the arterial end and is reabsorbed at the venous end. Work over the last two decades, summarised by Levick and Michel, showed that this is largely wrong in most tissues. The endothelial surface is lined by the glycocalyx, a gel layer of proteoglycans and glycoproteins. The oncotic gradient that matters is between plasma and the narrow space just beneath the glycocalyx, not the interstitium as a whole. In the steady state there is little or no reabsorption at the venous end; filtered fluid returns to the circulation mainly through the lymphatics.

The clinical consequences are important. The glycocalyx is damaged by sepsis, ischaemia–reperfusion, major surgery, hyperglycaemia and by hypervolaemia itself (rapid infusion releases atrial natriuretic peptide, which sheds the glycocalyx). Once it is damaged, both crystalloids and colloids leak more readily, oedema develops, and giving colloid to "pull fluid back" is ineffective. This helps to explain why large trials have shown little clinical advantage of colloids over crystalloids. It also explains the context sensitivity of infused fluid: in a hypovolaemic patient with low capillary pressure, crystalloid is retained in the circulation better than in a normovolaemic one, so volume expansion is most efficient when it is truly needed.`,
        },
      ],
    },
    {
      title: `The Metabolic Response to Surgery and Fluid Balance`,
      content: `Surgery, trauma and sepsis trigger a coordinated neuroendocrine and inflammatory response that conserves water and sodium and excretes potassium. Understanding it prevents two classic errors: treating normal postoperative oliguria with repeated fluid boluses, and giving large volumes of hypotonic fluid to a patient who cannot excrete free water.

Afferent nerve impulses from the wound, hypovolaemia, pain, nausea and opioids stimulate the hypothalamus and pituitary. Antidiuretic hormone (arginine vasopressin) secretion rises, increasing water reabsorption in the collecting ducts and producing a small volume of concentrated urine. Activation of the renin–angiotensin–aldosterone system increases sodium reabsorption in the distal nephron in exchange for potassium and hydrogen ions. Cortisol and catecholamines rise, causing hyperglycaemia, protein catabolism and potassium loss from cells.

The result, for the first 24–48 hours or longer after major surgery, is a tendency to retain both sodium and water, with urine output often falling to about 0.5 mL/kg/h or a little less in a well-resuscitated patient. Potassium excretion rises, and potassium is released from damaged tissues. A patient in this phase who is given several litres of 5% dextrose or dextrose–saline cannot excrete the free water and becomes hyponatraemic. A patient given several litres of 0.9% saline cannot excrete the sodium load quickly and becomes oedematous and weight gain follows.`,
      subsections: [
        {
          title: `Phases of the response`,
          content: `The response is traditionally described in phases, although the boundaries are blurred.

| Phase | Approximate timing | Fluid and electrolyte features |
|---|---|---|
| Ebb (shock) phase | First hours | Reduced metabolic rate, hypovolaemia, vasoconstriction, high catecholamines |
| Flow (catabolic) phase | Day 1 to about day 5–7, longer after major trauma or sepsis | High ADH and aldosterone, water and sodium retention, potassium loss, hyperglycaemia, negative nitrogen balance |
| Anabolic (recovery) phase | Weeks | Diuresis of retained fluid (mobilisation of oedema), restoration of protein stores and weight |

The spontaneous diuresis of recovery is a sign of resolution, not of a renal problem, and does not need to be "chased" with extra fluid. In contrast, failure of this diuresis, persistent oliguria and rising weight suggest a complication such as sepsis, anastomotic leak or acute kidney injury.`,
        },
        {
          title: `Practical consequences for prescribing`,
          content: `- Avoid large volumes of hypotonic fluid after surgery; when fluids are needed for maintenance, keep the total volume modest and check sodium daily.
- Interpret a urine output of around 0.5 mL/kg/h in the first postoperative day in the context of the whole patient; it is often appropriate and is not by itself an indication for a fluid bolus.
- Do not give potassium routinely in the first few hours after major tissue injury or massive transfusion without checking the level, but expect the need for potassium replacement from about the second day as losses continue.
- Expect weight gain after major surgery with liberal fluids; a gain of 2–3 kg reflects 2–3 L of retained salt and water and should prompt a review of the prescription.`,
        },
      ],
    },
    {
      title: `Intravenous Fluids: Composition and Choice`,
      content: `Every surgeon should be able to state, without looking, the sodium, potassium and chloride content of the fluids on the ward. Normal plasma contains sodium 135–145 mmol/L, potassium 3.5–5.0 mmol/L, chloride 95–106 mmol/L and bicarbonate 22–29 mmol/L, with an osmolality of 275–295 mOsm/kg. Compare this with the composition of the commonly available fluids in the table. Values vary slightly between manufacturers, so check the bag in your own hospital.`,
      subsections: [
        {
          title: `Composition of common crystalloids`,
          content: `| Fluid | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | Buffer or other | Approximate osmolarity |
|---|---|---|---|---|---|
| Plasma (for comparison) | 135–145 | 3.5–5.0 | 95–106 | Bicarbonate 22–29 | 275–295 mOsm/kg |
| 0.9% sodium chloride | 154 | 0 | 154 | None | 308 mOsm/L |
| Hartmann's (compound sodium lactate) | 131 | 5 | 111 | Lactate 29, calcium 2 | 278 mOsm/L |
| Ringer's lactate | 130 | 4 | 109 | Lactate 28, calcium about 1.5 | 273 mOsm/L |
| Plasma-Lyte 148 | 140 | 5 | 98 | Acetate 27, gluconate 23, magnesium 1.5 | 294 mOsm/L |
| 5% dextrose | 0 | 0 | 0 | Glucose 50 g/L | 278 mOsm/L |
| 4% dextrose in 0.18% saline | 30 | 0 | 30 | Glucose 40 g/L | 284 mOsm/L |
| 4.3% dextrose in 0.18% saline | 31 | 0 | 31 | Glucose 43 g/L | about 300 mOsm/L |
| 0.45% sodium chloride | 77 | 0 | 77 | None | 154 mOsm/L |
| 5% dextrose in 0.9% saline | 154 | 0 | 154 | Glucose 50 g/L | about 586 mOsm/L |
| 3% sodium chloride | 513 | 0 | 513 | None | 1027 mOsm/L |
| 8.4% sodium bicarbonate | 1000 | 0 | 0 | Bicarbonate 1000 | 2000 mOsm/L |

Note three points. First, a dextrose-containing fluid may be iso-osmolar in the bag but is hypotonic in the body once the glucose is metabolised; 4% or 4.3% dextrose in 0.18% saline is effectively about one fifth of a litre of saline plus four fifths of a litre of free water. Second, 0.9% saline contains about 50% more chloride than plasma. Third, 1 L of 5% dextrose provides only 200 kcal, enough to reduce ketosis but not to nourish.`,
        },
        {
          title: `0.9% saline versus balanced crystalloids`,
          content: `0.9% saline was never "normal"; its sodium and especially its chloride concentration exceed those of plasma. Large volumes cause a hyperchloraemic (normal anion gap) metabolic acidosis, and in experimental and observational studies high chloride loads reduce renal blood flow. Balanced solutions avoid this by replacing some chloride with lactate, acetate or gluconate.

The evidence from large randomised trials is mixed. The SMART trial (Semler and colleagues, 2018) in adult intensive care patients and the SALT-ED trial in emergency department patients found a small reduction in a composite of death, new renal replacement therapy and persistent renal dysfunction with balanced crystalloids compared with saline. Later large trials in intensive care, BaSICS (2021) and PLUS (2022), found no significant difference in 90-day mortality. Most guidelines now prefer a balanced crystalloid for resuscitation and large-volume replacement in surgical patients, while accepting 0.9% saline as safe in moderate volumes.

There are specific situations in which saline is preferred. In traumatic brain injury, slightly hypotonic fluids such as Hartmann's and Ringer's lactate (measured osmolality below plasma) may worsen cerebral oedema, so 0.9% saline is usually chosen. In hypochloraemic alkalosis from vomiting or nasogastric loss, saline replaces the missing chloride. Concerns that lactate-containing fluids worsen lactic acidosis or are dangerous in liver disease are largely unfounded in usual volumes; infused lactate is metabolised to bicarbonate, and a raised lactate in shock reflects hypoperfusion, not the fluid. The small amount of potassium in Hartmann's does not contraindicate it in hyperkalaemia or renal failure; saline-induced acidosis may raise potassium more.`,
        },
        {
          title: `Colloids: albumin, gelatins and starches`,
          content: `Colloids were once thought to expand plasma volume three to five times more than crystalloids. In large trials the ratio was closer to 1 : 1.3–1.5, and no mortality benefit has been shown.

- **Albumin (4–5% and 20–25%):** the SAFE trial (2004) compared 4% albumin with saline in about 7000 intensive care patients and found no difference in 28-day mortality, but a subgroup analysis suggested higher mortality with albumin in traumatic brain injury. Albumin is expensive and is reserved for selected indications such as large-volume paracentesis in cirrhosis, some patients with sepsis already given large volumes of crystalloid, and some burn protocols.
- **Gelatins (succinylated gelatin):** cheaper, short-acting, and still used in some centres for short-term volume expansion. They carry a higher risk of anaphylactoid reactions than crystalloids, and evidence of benefit over crystalloid is lacking.
- **Hydroxyethyl starch (HES):** the 6S (2012) and CHEST (2012) trials showed increased renal replacement therapy (and, in 6S, increased mortality) with HES in severe sepsis and critical illness. Regulatory agencies in Europe and elsewhere restricted and then suspended HES licences. It should not be used in sepsis, burns, renal impairment or critical illness.
- **Dextrans:** largely obsolete for resuscitation because of anaphylaxis, coagulopathy and renal injury.

Blood and blood products are the correct fluids to replace major haemorrhage and are discussed in the library article on transfusion. Crystalloid and colloid do not carry oxygen, and excessive crystalloid in bleeding patients causes dilutional coagulopathy and hypothermia.`,
        },
      ],
    },
    {
      title: `Assessing Fluid Status`,
      content: `There is no single measure of volume status. Assessment combines the history, examination, charts and investigations, and its most important tool is repetition: the trend over hours tells more than any single value. The NICE guideline recommends assessing every patient's fluid and electrolyte needs at the start of therapy and at least daily thereafter, and more often during resuscitation.

The history establishes intake and losses: duration of vomiting, diarrhoea, poor oral intake, bleeding, fever, polyuria, the volume of stoma or fistula output, and drugs such as diuretics, laxatives and ACE inhibitors. The examination looks for signs of hypovolaemia and of overload, remembering that most signs are late and insensitive.`,
      subsections: [
        {
          title: `Clinical signs of hypovolaemia and overload`,
          content: `| Feature | Suggests hypovolaemia | Suggests fluid overload |
|---|---|---|
| Heart rate | Tachycardia (may be absent with beta-blockers, in the elderly or in athletes) | Usually normal; tachycardia if pulmonary oedema |
| Blood pressure | Postural drop, then hypotension (systolic below 100 mmHg is a late sign) | Normal or high |
| Peripheries | Cool, capillary refill longer than 2 seconds | Warm, peripheral or sacral oedema |
| Jugular venous pressure | Low, not visible lying flat | Raised |
| Respiratory rate and chest | Raised respiratory rate (metabolic acidosis) | Raised respiratory rate, basal crackles, effusions |
| Mucous membranes and skin | Dry, reduced skin turgor (unreliable in the elderly) | Puffy face and eyelids, chemosis |
| Urine output | Low, concentrated | May be low if renal or cardiac failure |
| Weight | Falling | Rising, often 2 kg or more above admission |
| Mental state | Confusion, agitation, drowsiness | Confusion if hyponatraemia |

The NICE guideline lists indicators that a patient needs urgent fluid resuscitation: systolic blood pressure below 100 mmHg, heart rate above 90 beats/min, capillary refill longer than 2 seconds or cold peripheries, respiratory rate above 20 breaths/min, a National Early Warning Score of 5 or more, or a positive passive leg raising test. These are prompts for assessment, not automatic triggers for a bolus.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `- **Serum urea and creatinine:** a urea rising disproportionately to creatinine suggests dehydration or gastrointestinal bleeding; a rising creatinine suggests acute kidney injury, which may be prerenal.
- **Sodium:** reflects water balance relative to sodium, not total body sodium. A hypovolaemic patient may be hyponatraemic, normonatraemic or hypernatraemic.
- **Potassium, chloride and bicarbonate:** vomiting causes hypochloraemic, hypokalaemic alkalosis; diarrhoea and fistula losses cause hypokalaemic, normal anion gap acidosis.
- **Haemoglobin and haematocrit:** a raised haematocrit suggests haemoconcentration; after haemorrhage the haemoglobin may be normal until fluid shifts or infusion dilute it.
- **Lactate:** a raised lactate (above 2 mmol/L, and especially above 4 mmol/L) suggests tissue hypoperfusion, though it also rises with adrenaline, liver failure and metformin. Falling lactate is a useful marker of adequate resuscitation.
- **Urine sodium and osmolality:** in a patient not given diuretics, a urine sodium below 20 mmol/L suggests avid renal sodium retention from hypovolaemia; urine osmolality helps classify hyponatraemia.
- **Fluid balance chart and daily weight:** the cumulative balance and the weight trend are essential, though charts underestimate insensible losses (about 500–1000 mL/day in adults, more with fever, tachypnoea and open abdomens).`,
        },
        {
          title: `Fluid challenges and dynamic tests`,
          content: `Static measures such as a single central venous pressure poorly predict whether a patient will increase cardiac output with fluid. Dynamic tests are better.

1. Fluid challenge: a defined volume of crystalloid, commonly 250–500 mL (NICE uses 500 mL in adults over less than 15 minutes), given quickly while watching heart rate, blood pressure, capillary refill, mental state and, where available, stroke volume. A sustained improvement suggests fluid responsiveness; no improvement or signs of congestion means further fluid is unlikely to help.
2. Passive leg raising: moving the patient from semi-recumbent to supine with the legs raised to 45 degrees transfers about 300 mL of venous blood to the chest. An increase in cardiac output or stroke volume of about 10% or more, measured by a monitor or echocardiography, predicts fluid responsiveness without giving any fluid. A rise in blood pressure alone is less reliable.
3. Stroke volume and pulse pressure variation: in fully ventilated patients in sinus rhythm with tidal volumes of about 8 mL/kg, variation above about 12–13% suggests fluid responsiveness. These indices are invalid with spontaneous breathing, arrhythmia, low tidal volumes and an open chest.
4. Ultrasound: inferior vena cava size and collapsibility, lung B-lines and focused echocardiography add information but must be interpreted in context.

Being fluid responsive does not mean the patient needs fluid; healthy people are fluid responsive. Fluid is indicated when the patient is both hypoperfused and responsive.`,
        },
      ],
    },
    {
      title: `Prescribing Fluids: The 5 Rs Approach`,
      content: `The NICE guideline CG174 organises intravenous fluid prescribing around five Rs: Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment. Each prescription should state the purpose of each fluid, the type, volume, rate and the time it will be reviewed. Where patients can drink, oral fluid is preferred and intravenous fluid stopped as soon as possible.`,
      subsections: [
        {
          title: `Resuscitation`,
          content: `For an adult with signs of hypovolaemia, NICE recommends a bolus of 500 mL of a crystalloid containing sodium 130–154 mmol/L over less than 15 minutes, followed by reassessment using the ABCDE approach. Further boluses of 250–500 mL may be given if the patient still needs resuscitation. If 2000 mL has been given and the patient still needs more, seek senior or critical care help. Do not use starches, and do not use dextrose solutions or 0.18% saline for resuscitation.

The source of hypovolaemia must be treated at the same time: control bleeding, drain sepsis, decompress obstruction. In haemorrhagic shock from trauma, permissive hypotension with early blood and blood products is preferred to large volumes of crystalloid until bleeding is controlled (except in head injury, where cerebral perfusion pressure must be protected). For sepsis, the Surviving Sepsis Campaign 2021 guideline suggests at least 30 mL/kg of crystalloid within the first 3 hours for sepsis-induced hypoperfusion, guided by repeated assessment, with balanced crystalloids suggested over saline. This is a weak recommendation, and many clinicians give the volume in smaller steps with reassessment.`,
        },
        {
          title: `Estimating blood loss: ATLS classes of haemorrhage`,
          content: `The Advanced Trauma Life Support (ATLS) classification links the estimated loss of circulating volume to physiological signs. It is a guide, not a rule: young adults compensate well, and the elderly, those on beta-blockers and pregnant women may show few signs until late.

| Class | Estimated blood loss | Heart rate | Blood pressure and pulse pressure | Urine output and mental state | Base deficit (mmol/L) | Need for blood |
|---|---|---|---|---|---|---|
| I | Up to 15% | Normal | Normal | Normal | 0 to −2 | Monitor |
| II | 15–30% | Normal or raised | Systolic normal, pulse pressure narrowed | Normal, possibly anxious | −2 to −6 | Possible |
| III | 31–40% | Raised | Systolic normal or falling, pulse pressure narrowed | Reduced output, confused | −6 to −10 | Yes |
| IV | More than 40% | Markedly raised | Systolic low, pulse pressure narrowed | Minimal output, drowsy | Worse than −10 | Massive transfusion protocol |

The current (10th) edition of ATLS recommends an initial crystalloid bolus of no more than about 1 L in adults (20 mL/kg in children) and early blood products, rather than the older 2 L crystalloid bolus. A patient who responds only transiently, or not at all, to the first bolus is still bleeding and needs blood and haemorrhage control in theatre or by interventional radiology.`,
        },
        {
          title: `Routine maintenance requirements`,
          content: `For an adult who cannot drink, the NICE guideline suggests the following daily requirements as a starting point.

| Component | Daily requirement (adult) | For a 70 kg adult |
|---|---|---|
| Water | 25–30 mL/kg/day | About 1750–2100 mL |
| Sodium | About 1 mmol/kg/day | About 70 mmol |
| Potassium | About 1 mmol/kg/day | About 70 mmol |
| Chloride | About 1 mmol/kg/day | About 70 mmol |
| Glucose | 50–100 g/day | To limit starvation ketosis, not to provide nutrition |

A reasonable prescription for a 70 kg adult is therefore about 2 L/day of 4% dextrose in 0.18% saline with 20 mmol of potassium chloride in each litre (about 60 mmol sodium, 40 mmol potassium, 80 g glucose), adjusted by daily electrolytes. Many surgical teams instead use a balanced crystalloid with some dextrose, which reduces the risk of hyponatraemia but gives more sodium. For obese patients, calculate on ideal body weight. For older, frail patients, or those with cardiac or renal failure or malnutrition, start lower at 20–25 mL/kg/day. The older "3 L a day" regimen of 1 L saline and 2 L dextrose overestimates water needs in many adults.

Maintenance therapy should not usually exceed a few days; a patient who still cannot eat after about five days, or sooner if malnourished, needs nutritional support, enteral if the gut works.`,
        },
        {
          title: `Replacement and redistribution`,
          content: `Replacement fluid makes good measured or estimated ongoing losses in addition to maintenance, with a fluid that resembles what is being lost. The composition of gastrointestinal secretions is the key.

| Secretion | Typical daily volume | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | HCO3 (mmol/L) |
|---|---|---|---|---|---|
| Gastric | 1.5–2.5 L | 20–80 | 5–20 | 100–150 | 0 |
| Bile | 0.5–1 L | 130–160 | 5–10 | 90–120 | 30–50 |
| Pancreatic | 0.7–1.5 L | 130–150 | 5–10 | 50–90 | 80–120 |
| Small bowel and ileostomy | variable | 100–140 | 5–15 | 90–130 | 20–40 |
| Diarrhoea (secretory) | variable | 30–140 | 30–70 | 20–100 | 20–60 |

Values are approximate and vary widely. In practice, losses from the upper gut are replaced millilitre for millilitre with 0.9% saline containing potassium chloride (for example 20 mmol/L), because gastric fluid is rich in chloride and hydrogen ions. Losses from the small bowel, biliary or pancreatic fistulae are replaced with a balanced crystalloid or 0.9% saline with potassium, with bicarbonate supplements for large pancreatic losses. Measure the output every 4–6 hours and adjust; an undrained ileus, an open abdomen or a large burn can lose litres that never appear on the chart.

Redistribution refers to fluid moving into the interstitium or third spaces in sepsis, major surgery, pancreatitis, hypoalbuminaemia and cardiac, renal or liver failure. These patients may be intravascularly dry yet total body overloaded. They need careful, frequently reviewed prescriptions, often expert input, and avoidance of large maintenance volumes.`,
        },
        {
          title: `Reassessment and safe prescribing`,
          content: `- Review every intravenous fluid prescription at least daily, and after every bolus.
- Check urea, creatinine and electrolytes at least daily while on intravenous fluids, more often with large losses or abnormal results.
- Record and add up the fluid balance chart, and weigh the patient daily where possible.
- Stop intravenous fluids as soon as the patient can drink adequately; fluids "to keep the vein open" are rarely needed.
- Prescribe potassium as a premixed bag where available; never add concentrated potassium chloride to a bag that is already hanging, and mix any addition thoroughly.
- Write the purpose of each fluid (resuscitation, maintenance or replacement) on the chart so that the next doctor knows why it is running.`,
        },
      ],
    },
    {
      title: `Preoperative Fluid Management`,
      content: `Preoperative fluid management has two aims. For elective patients, it is to bring them to theatre euvolaemic and not dehydrated by unnecessarily long fasting. For emergency patients, it is to correct deficits of volume and electrolytes enough to make anaesthesia and surgery safe, without delaying source control in conditions that cannot wait.`,
      subsections: [
        {
          title: `Fasting and carbohydrate loading`,
          content: `Prolonged "nil by mouth from midnight" fasting is unnecessary for most patients and leaves them thirsty, hungry, insulin resistant and relatively hypovolaemic at induction. Guidelines from the American Society of Anesthesiologists and the European Society of Anaesthesiology and Intensive Care agree on the following for healthy elective patients.

| Intake | Minimum fasting time before anaesthesia |
|---|---|
| Clear fluids (water, clear juice without pulp, black tea or coffee) | 2 hours |
| Breast milk | 4 hours |
| Infant formula and non-human milk | 6 hours |
| Light meal | 6 hours |
| Fatty or fried food, heavy meal | 8 hours or more |

European paediatric guidance (2022) allows clear fluids in children up to 1 hour before anaesthesia. Enhanced recovery after surgery (ERAS) protocols add preoperative carbohydrate loading with a clear carbohydrate drink the evening before and 2–3 hours before surgery, which reduces postoperative insulin resistance and thirst. These rules are modified for patients with delayed gastric emptying, bowel obstruction, achalasia, poorly controlled diabetes, advanced pregnancy and for emergency surgery, in whom a rapid sequence induction is used.

Routine mechanical bowel preparation causes significant water and electrolyte loss, especially in the elderly. Where it is used, patients need oral fluids or intravenous fluid to prevent dehydration and hypokalaemia.`,
        },
        {
          title: `Correcting deficits in emergency surgery`,
          content: `A patient with intestinal obstruction, peritonitis or prolonged vomiting may have lost 10% or more of body weight as fluid. A practical approach is as follows.

1. Assess the severity of hypovolaemia clinically and start resuscitation immediately with balanced crystalloid boluses, reassessing after each.
2. Insert a urinary catheter in sick patients to measure hourly urine output, and a nasogastric tube in obstruction to decompress the stomach and measure loss.
3. Send urea, electrolytes, creatinine, glucose and, where available, a blood gas and lactate; correct severe hypokalaemia before induction if possible, because it predisposes to arrhythmias and prolonged ileus.
4. Estimate the remaining deficit and replace it over the next few hours with isotonic fluid while treating the cause.
5. Decide on the timing of surgery with the anaesthetist. Resuscitation should restore perfusion but must not delay surgery for uncontrolled sepsis or ischaemic bowel; in these patients the operation is part of resuscitation.

Signs that resuscitation is adequate include a falling heart rate, improving blood pressure and capillary refill, a urine output above about 0.5 mL/kg/h, improved mental state and a falling lactate. Chasing a single number, such as urine output in established acute kidney injury, can lead to overload.`,
        },
        {
          title: `Gastric outlet obstruction and pyloric stenosis`,
          content: `Prolonged vomiting of gastric contents, as in benign gastric outlet obstruction from chronic peptic ulcer disease (still common in Nigeria), gastric cancer or infantile hypertrophic pyloric stenosis, produces a characteristic pattern: hypochloraemic, hypokalaemic metabolic alkalosis. Loss of hydrogen and chloride ions in vomit generates the alkalosis. Hypovolaemia stimulates aldosterone, so the kidney reabsorbs sodium in exchange for potassium and hydrogen ions, worsening hypokalaemia and producing paradoxical aciduria (acid urine despite systemic alkalosis). The kidney cannot excrete the excess bicarbonate until chloride and volume are restored.

Treatment is intravenous 0.9% saline with added potassium chloride, which supplies the missing chloride and volume and allows the kidney to excrete bicarbonate. Infants with pyloric stenosis are resuscitated with isotonic fluid containing dextrose and potassium, and pyloromyotomy is delayed until the alkalosis is corrected; many units aim for a chloride above about 100 mmol/L and bicarbonate below about 28 mmol/L, because alkalosis predisposes to postoperative apnoea. Pyloric stenosis is a medical emergency but a surgical urgency, not a surgical emergency.`,
        },
      ],
    },
    {
      title: `Intraoperative Fluid Therapy`,
      content: `Intraoperative fluid management is shared with the anaesthetist, but the surgeon must understand it because operative conduct, blood loss, bowel handling and the duration of surgery all influence it, and because its consequences appear on the surgical ward.

The old practice of replacing large "third space" losses with 10–15 mL/kg/h of crystalloid during laparotomy was based on flawed measurements. Insensible evaporative loss from an open abdomen is much smaller than once thought, roughly 1 mL/kg/h or less, and fluid does not disappear into a non-functional third compartment in uncomplicated surgery. Liberal regimens of this kind caused weight gains of several kilograms and were associated with more complications.`,
      subsections: [
        {
          title: `Restrictive, liberal and zero-balance regimens`,
          content: `Brandstrup and colleagues (2003) showed that a restricted intraoperative regimen aimed at maintaining body weight reduced cardiopulmonary and tissue-healing complications after colorectal surgery compared with a standard liberal regimen. This and similar trials led to enthusiasm for restrictive fluids. The RELIEF trial (Myles and colleagues, 2018), in about 3000 patients having major abdominal surgery, then compared a restrictive regimen with a moderately liberal one. Disability-free survival was similar, but the restrictive group had a higher rate of acute kidney injury and of surgical site infection.

The current consensus is that the aim is a near-zero or modestly positive fluid balance by the end of surgery, avoiding both overload and hypovolaemia. In practice this means a background infusion of balanced crystalloid at a modest rate (commonly about 1–4 mL/kg/h depending on the procedure), with additional fluid given in boluses for measured losses and haemodynamic need, and blood loss replaced according to the haemoglobin and the clinical situation.`,
        },
        {
          title: `Goal-directed fluid therapy`,
          content: `Goal-directed fluid therapy (GDFT) uses a cardiac output monitor (oesophageal Doppler, pulse contour analysis or similar) to give fluid boluses, often 200–250 mL, when stroke volume rises by about 10% or more, and to stop when it no longer does. Early trials suggested fewer complications and a shorter stay. The OPTIMISE trial (Pearse and colleagues, 2014) of cardiac output–guided haemodynamic therapy in high-risk gastrointestinal surgery did not show a significant reduction in its primary outcome, although an accompanying meta-analysis suggested benefit. The larger OPTIMISE II trial, reported in 2024, also did not show a reduction in its primary outcome of postoperative infection. Within modern ERAS pathways the advantage of GDFT is therefore smaller than first claimed, and it is now used mainly in high-risk patients and major surgery where monitors are available.

Where cardiac output monitors are not available, as in most Nigerian theatres, the same principles apply using clinical signs, invasive or non-invasive blood pressure, heart rate, urine output, capillary refill, blood loss estimation and, where possible, lactate and haemoglobin.`,
        },
        {
          title: `Practical intraoperative points for the surgeon`,
          content: `- Tell the anaesthetist about expected blood loss, major vessel dissection, bowel manipulation and planned anastomoses before starting.
- Estimate blood loss by weighing swabs (1 g roughly equals 1 mL) and measuring suction, subtracting irrigation fluid.
- Remember that vasodilatation from spinal or epidural anaesthesia causes hypotension without true hypovolaemia; vasopressors are usually more appropriate than repeated boluses.
- During transurethral resection of the prostate and operative hysteroscopy, irrigation with hypotonic glycine or water can be absorbed in large volumes, causing hyponatraemia and fluid overload (the transurethral resection syndrome). Bipolar systems using saline irrigation reduce the hyponatraemia risk but not the risk of overload.
- At the end of the operation, the handover to the ward should state the volume given, losses, urine output, blood products and the planned postoperative fluid prescription.`,
        },
      ],
    },
    {
      title: `Postoperative Fluids and Enhanced Recovery`,
      content: `After surgery, the guiding principle is to return to oral intake as early as safely possible and to stop intravenous fluids when the patient is drinking. ERAS pathways allow most patients to drink within hours of colorectal, gynaecological and many other operations and to eat on the first postoperative day. Early oral intake reduces the duration of ileus and the risk of overload.

When intravenous fluids are needed, the prescription should be built from three parts: maintenance, replacement of measured losses, and any resuscitation boluses needed after reassessment. The patient should be reviewed on the ward round with the observation chart, fluid balance chart, weight and electrolytes side by side.`,
      subsections: [
        {
          title: `Postoperative oliguria`,
          content: `Oliguria in the first 24 hours after surgery is common and usually reflects the antidiuretic response, not hypovolaemia. The common error is a reflex series of fluid boluses, which produces overload without improving renal outcome. A structured approach is better.

1. Check the catheter is not blocked or kinked; flush it or perform a bladder scan if in doubt. In a patient without a catheter, exclude urinary retention.
2. Review the whole patient: heart rate, blood pressure, capillary refill, respiratory rate, temperature, mental state, abdominal findings and drain outputs. Look for bleeding, sepsis or abdominal compartment syndrome.
3. Review the fluid balance, weight, urea, creatinine, potassium and lactate.
4. If there are signs of hypovolaemia, give a fluid challenge (for example 250–500 mL of balanced crystalloid) and reassess.
5. If the patient is well perfused and the balance is positive, continue observation rather than giving more fluid; stop nephrotoxins (NSAIDs, aminoglycosides, contrast where possible), and review drug doses.
6. Do not give furosemide to "make urine" in a hypovolaemic patient; diuretics are used only for confirmed overload.

A rising creatinine (an increase of 26 micromol/L or more within 48 hours, or 1.5 times baseline within 7 days) or urine output below 0.5 mL/kg/h for more than 6 hours meets the KDIGO definition of acute kidney injury and needs a full assessment.`,
        },
        {
          title: `Ileus, nasogastric loss and fistulae`,
          content: `Postoperative ileus prolongs intravenous fluid needs and is itself worsened by fluid overload, hypokalaemia, hypomagnesaemia, opioids and electrolyte disturbance. Correct potassium (aim above about 4.0 mmol/L) and magnesium, minimise opioids, and avoid excess sodium and water.

High-output stomas and enterocutaneous fistulae (often defined as more than 1.5–2 L/day) can cause rapid dehydration, hyponatraemia, hypokalaemia and hypomagnesaemia. Counter-intuitively, drinking large volumes of hypotonic fluid (water, tea, soft drinks) increases the output, because sodium is drawn into the gut lumen and lost. Management includes restricting oral hypotonic fluid to about 500–1000 mL/day, giving a glucose–saline oral rehydration solution with a sodium content of at least 90 mmol/L, replacing losses intravenously as described, giving loperamide and a proton pump inhibitor, and nutritional support. The standard WHO low-osmolarity oral rehydration solution contains 75 mmol/L of sodium and is designed for diarrhoea rather than for high-output stomas, but is a reasonable alternative where higher-sodium solutions are unavailable.`,
        },
      ],
    },
    {
      title: `Disorders of Sodium and Water`,
      content: `Plasma sodium concentration reflects the balance between total body sodium and total body water. Hyponatraemia is usually a problem of too much water relative to sodium, and hypernatraemia of too little water. Symptoms depend on the level and, crucially, on the speed of change, because brain cells adapt to chronic changes over about 48 hours by losing or gaining osmolytes. A chronic disorder must therefore be corrected slowly, while an acute one causing severe symptoms must be treated promptly.`,
      subsections: [
        {
          title: `Hyponatraemia: causes in surgical patients`,
          content: `Hyponatraemia (sodium below 135 mmol/L) is the commonest electrolyte disorder in hospital. It is classified as mild (130–134 mmol/L), moderate (125–129 mmol/L) or profound (below 125 mmol/L), and as acute (under 48 hours) or chronic. Assessment starts by confirming low plasma osmolality (excluding pseudohyponatraemia from hyperlipidaemia or hyperproteinaemia, and hypertonic hyponatraemia from hyperglycaemia or mannitol), then assessing volume status and urine sodium and osmolality.

| Volume status | Common surgical causes | Urine sodium |
|---|---|---|
| Hypovolaemic | Vomiting, diarrhoea, fistula and stoma loss, third-space loss, diuretics, adrenal insufficiency, cerebral salt wasting | Usually below 20–30 mmol/L with extrarenal loss; higher with renal loss or diuretics |
| Euvolaemic | Postoperative SIADH from pain, nausea and opioids, hypotonic fluids, absorption of irrigation fluid (TUR syndrome), pulmonary or cerebral pathology, drugs (carbamazepine, SSRIs, oxytocin) | Usually above 30 mmol/L, urine osmolality above 100 mOsm/kg |
| Hypervolaemic | Cardiac failure, cirrhosis, nephrotic syndrome, renal failure, iatrogenic water overload | Variable; low in heart failure and cirrhosis unless on diuretics |

In the postoperative patient the commonest mechanism is a combination of high ADH and administered hypotonic fluid. Premenopausal women and children appear especially vulnerable to hyponatraemic encephalopathy, which can occur at sodium concentrations that adults tolerate.`,
        },
        {
          title: `Treating severe symptomatic hyponatraemia`,
          content: `Severe symptoms (vomiting, seizures, reduced consciousness, cardiorespiratory distress) indicate cerebral oedema and need immediate treatment with hypertonic saline, regardless of whether the hyponatraemia is acute or chronic. The European clinical practice guideline (Spasovski and colleagues, 2014) recommends:

1. 150 mL of 3% saline intravenously over 20 minutes.
2. Check the serum sodium after 20 minutes while giving a second 150 mL of 3% saline over 20 minutes.
3. Repeat up to a total of three boluses, aiming for a rise of about 5 mmol/L in the first hour, which usually relieves symptoms.
4. Then stop hypertonic saline, keep the line open with a small volume of 0.9% saline, and treat the cause.
5. Limit the rise to 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent 24 hours.

North American recommendations (Verbalis and colleagues, 2013) use 100 mL boluses of 3% saline and suggest a lower limit (about 8 mmol/L in 24 hours) in patients at high risk of osmotic demyelination: those with sodium of 105 mmol/L or less, alcoholism, malnutrition, hypokalaemia or liver disease. Measure sodium every 4–6 hours during correction. Patients with hypovolaemia may correct too fast once volume is restored and ADH falls, producing a brisk water diuresis; if the limit is exceeded, giving 5% dextrose and desmopressin under specialist guidance can re-lower the sodium.

Osmotic demyelination syndrome (central pontine myelinolysis) presents 2–6 days after over-rapid correction with dysarthria, dysphagia, quadriparesis, behavioural change and, at worst, a locked-in state. It is often irreversible, which is why correction limits matter.`,
        },
        {
          title: `Treating non-severe and chronic hyponatraemia`,
          content: `- **Hypovolaemic:** restore volume with 0.9% saline or a balanced crystalloid and treat the losses; stop diuretics.
- **Euvolaemic (SIADH):** stop hypotonic fluids, restrict fluid intake (often to about 800–1000 mL/day), treat pain and nausea, review drugs, and switch any necessary intravenous fluid to an isotonic one. Specialist options include oral urea, and vasopressin receptor antagonists (tolvaptan) used with great care because of overcorrection.
- **Hypervolaemic:** restrict fluid and sodium and treat the underlying heart, liver or kidney failure, often with loop diuretics.

In every case, check whether the hyponatraemia is new and whether it was caused by the fluid prescription. Isotonic maintenance fluids, modest volumes and daily sodium measurement prevent most postoperative hyponatraemia.`,
        },
        {
          title: `Hypernatraemia`,
          content: `Hypernatraemia (sodium above 145 mmol/L) indicates a deficit of water relative to sodium. It occurs when water loss is not matched by intake: elderly, sedated, intubated or confused patients who cannot reach water or express thirst; fever, burns and open wounds; osmotic diuresis from hyperglycaemia or mannitol; diabetes insipidus after head injury or pituitary surgery; and iatrogenic sodium loading with hypertonic saline or sodium bicarbonate. Features include thirst, lethargy, irritability, weakness, confusion, seizures and coma; in infants, intracranial haemorrhage can occur.

The free water deficit can be estimated as: water deficit = total body water × (measured sodium ÷ 140 − 1), where total body water is about 0.6 × weight in young men, 0.5 in young women and the elderly man, and 0.45 in elderly women. Replace the deficit with oral or enteral water or intravenous 5% dextrose (or 0.45% saline if there is also sodium depletion), in addition to ongoing losses. In chronic hypernatraemia, lower sodium by no more than about 10–12 mmol/L in 24 hours (about 0.5 mmol/L/h) to avoid cerebral oedema; acute hypernatraemia of a few hours' duration can be corrected faster. Hypovolaemic patients first need volume resuscitation with isotonic fluid.`,
        },
      ],
    },
    {
      title: `Disorders of Potassium`,
      content: `About 98% of the body's potassium is intracellular, so serum potassium is a poor guide to total body stores, and it is strongly affected by shifts between cells and the ECF. Insulin, beta-2 agonists and alkalosis drive potassium into cells; acidosis, cell damage, insulin deficiency and hyperosmolality move it out. Both low and high potassium cause dangerous arrhythmias, and both are common after surgery.`,
      subsections: [
        {
          title: `Hypokalaemia`,
          content: `Hypokalaemia (potassium below 3.5 mmol/L; severe below 2.5 mmol/L) is very common in surgical patients. Causes include gastrointestinal loss (vomiting, nasogastric drainage, diarrhoea, fistulae, villous adenomas), renal loss (diuretics, hyperaldosteronism, hypomagnesaemia, the alkalosis of vomiting), inadequate intake with potassium-free fluids, and shifts into cells (insulin, beta-agonists, alkalosis, refeeding).

Features include muscle weakness, cramps, constipation and paralytic ileus, and cardiac effects: ECG changes of T wave flattening, ST depression, prominent U waves and an apparently prolonged QT (really QU), with atrial and ventricular ectopy and arrhythmias, particularly with digoxin.

Management:

- Mild hypokalaemia in a patient who can swallow: oral potassium chloride, commonly 40–80 mmol/day in divided doses.
- Intravenous potassium on a general ward: use a premixed bag; a commonly used safe limit is a concentration of no more than 40 mmol/L and a rate of no more than 10 mmol/h through a peripheral cannula. Faster rates (up to about 20 mmol/h, and occasionally more) require a central line, an infusion pump and continuous ECG monitoring in a high-dependency area. Local policies differ; follow your hospital's protocol.
- Never give potassium as an intravenous push. One gram of potassium chloride contains about 13.4 mmol of potassium; a 10 mL ampoule of 15% potassium chloride contains about 20 mmol.
- Check and correct magnesium: hypomagnesaemia increases renal potassium loss and makes hypokalaemia refractory to replacement.
- Recheck potassium after each 40–60 mmol in severe cases, and correct before elective surgery where possible.`,
        },
        {
          title: `Hyperkalaemia`,
          content: `Hyperkalaemia (potassium above 5.5 mmol/L; severe 6.5 mmol/L or more) is dangerous because it can cause sudden ventricular fibrillation or asystole. First exclude spurious hyperkalaemia from a haemolysed sample, delayed processing, a tight tourniquet or a sample taken from a drip arm; but if the ECG is abnormal, treat immediately rather than waiting for a repeat.

Causes in surgical patients include acute kidney injury, tissue breakdown (crush injury, rhabdomyolysis after prolonged immobility or tourniquet use, ischaemic limbs, reperfusion after revascularisation, tumour lysis), massive or old-stored blood transfusion, acidosis, drugs (ACE inhibitors, angiotensin receptor blockers, spironolactone, NSAIDs, trimethoprim, heparin) and suxamethonium in patients with burns, denervation or prolonged immobility. In these patients extrajunctional acetylcholine receptors proliferate from about 24–48 hours after the injury, and suxamethonium can release enough potassium to cause cardiac arrest.

ECG changes progress roughly as: tall peaked T waves, prolonged PR interval, flattened or absent P waves, widened QRS, a sine wave pattern, then ventricular fibrillation or asystole. The ECG may be normal even at high levels, so a normal ECG does not exclude danger.`,
        },
        {
          title: `Emergency treatment of hyperkalaemia`,
          content: `The UK Kidney Association guideline (2020) and the Resuscitation Council UK describe a stepwise approach.

| Step | Treatment (adult) | Onset and purpose |
|---|---|---|
| Protect the heart | 10% calcium gluconate 30 mL IV over 5–10 minutes (or 10% calcium chloride 10 mL, preferably via a large vein) if there are ECG changes | Within minutes; stabilises the myocardium, does not lower potassium; repeat if ECG changes persist |
| Shift potassium into cells | Soluble insulin 10 units in 25 g of glucose IV over 15 minutes | 15–30 minutes, lasts 4–6 hours; monitor glucose hourly for at least 6 hours, as hypoglycaemia is common |
| Shift potassium into cells | Salbutamol 10–20 mg by nebuliser (adjunct) | About 30 minutes; avoid high doses in tachyarrhythmia |
| Remove potassium | Potassium binders (sodium zirconium cyclosilicate, patiromer or calcium resonium), loop diuretics if not oliguric, treat the cause | Hours |
| Remove potassium | Haemodialysis or haemofiltration for refractory hyperkalaemia, especially with anuria or severe acidosis | Definitive |

Sodium bicarbonate is not recommended routinely; it may help when there is a severe metabolic acidosis, but evidence for its potassium-lowering effect is weak. Older texts and some guidelines give 10 mL of 10% calcium gluconate, repeated as needed; the larger 30 mL dose reflects the 2020 UK guidance. Stop all potassium-containing fluids and potassium-raising drugs, monitor the ECG continuously, and recheck potassium within 1–2 hours.`,
        },
      ],
    },
    {
      title: `Calcium, Magnesium and Phosphate`,
      content: `Disorders of the divalent ions are less often thought about than those of sodium and potassium, but they matter in surgical patients: hypocalcaemia after thyroid and parathyroid surgery, massive transfusion and pancreatitis; hypercalcaemia of malignancy; hypomagnesaemia with diarrhoea, fistulae, alcohol and proton pump inhibitors; and hypophosphataemia in the refeeding syndrome. Magnesium and potassium deficits often occur together.`,
      subsections: [
        {
          title: `Calcium`,
          content: `About half of plasma calcium is ionised (the active fraction), about 40% is bound to albumin and the rest is complexed. Total calcium must therefore be interpreted with the albumin. A widely used correction is: corrected calcium (mmol/L) = measured calcium + 0.02 × (40 − albumin in g/L). This correction is imperfect, especially in critical illness, and an ionised calcium from a blood gas analyser is more reliable where available. Alkalosis increases binding and lowers ionised calcium, which is why hyperventilation causes tetany.

Hypocalcaemia (corrected calcium below about 2.1–2.2 mmol/L) causes perioral and peripheral paraesthesiae, muscle cramps, carpopedal spasm, laryngospasm, seizures and a prolonged QT interval. Chvostek's sign (facial twitching on tapping the facial nerve) and Trousseau's sign (carpal spasm with a cuff inflated above systolic pressure for up to 3 minutes) are classic. Surgical causes include hypoparathyroidism after thyroidectomy or parathyroidectomy (including hungry bone syndrome), massive transfusion (citrate binds calcium), acute pancreatitis, rhabdomyolysis and severe hypomagnesaemia.

Symptomatic or severe hypocalcaemia is treated with 10–20 mL of 10% calcium gluconate diluted in 50–100 mL of 5% dextrose given intravenously over about 10 minutes with ECG monitoring, followed by a continuous infusion of calcium gluconate if needed, and oral calcium with active vitamin D (alfacalcidol or calcitriol) for postsurgical hypoparathyroidism. Calcium chloride contains about three times as much calcium per millilitre and is irritant; it is preferably given through a central or large vein. Correct magnesium as well, because hypomagnesaemia impairs parathyroid hormone secretion and action.

Hypercalcaemia (corrected calcium above 2.6 mmol/L) in surgical practice is usually due to primary hyperparathyroidism or malignancy. It causes thirst, polyuria, dehydration, constipation, abdominal pain, confusion and renal stones. Severe hypercalcaemia (above about 3.5 mmol/L) is treated with intravenous 0.9% saline rehydration (often 3–4 L in the first 24 hours if cardiac function allows), then an intravenous bisphosphonate such as zoledronic acid or pamidronate, and treatment of the cause.`,
        },
        {
          title: `Magnesium`,
          content: `Hypomagnesaemia (below about 0.7 mmol/L) is common after gastrointestinal losses, high-output stomas, prolonged proton pump inhibitor use, alcohol excess, diuretics, refeeding and in critical illness. It causes weakness, tremor, tetany, seizures and arrhythmias, including torsades de pointes, and it makes hypokalaemia and hypocalcaemia refractory.

Severe or symptomatic deficiency is treated with intravenous magnesium sulfate. Regimens vary: for arrhythmia or seizures, 2 g (8 mmol) over 10–15 minutes; for non-urgent replacement, larger doses (commonly 20–40 mmol) are given slowly over 12–24 hours. Oral magnesium salts are poorly absorbed and cause diarrhoea. Reduce doses in renal impairment and monitor levels and reflexes. Hypermagnesaemia is uncommon outside renal failure and treatment of pre-eclampsia; it causes loss of tendon reflexes, respiratory depression and heart block, and is reversed with intravenous calcium gluconate.`,
        },
        {
          title: `Phosphate and the refeeding syndrome`,
          content: `Hypophosphataemia causes muscle weakness, including respiratory muscle failure and difficulty weaning from ventilation, myocardial dysfunction, confusion, haemolysis and impaired white cell function. Its most important surgical setting is the refeeding syndrome.

When a starved or malnourished patient is fed, insulin secretion drives glucose, phosphate, potassium and magnesium into cells, causing a rapid fall in their plasma levels, together with sodium and water retention and thiamine deficiency. The result can be cardiac failure, arrhythmias, respiratory failure, seizures, Wernicke's encephalopathy and death. Patients at risk are common on Nigerian surgical wards: oesophageal and gastric cancer with dysphagia, gastric outlet obstruction, enterocutaneous fistulae, chronic alcohol use, prolonged fasting and severe weight loss.

The NICE guideline on nutrition support (CG32) identifies high-risk patients as those with one of: body mass index below 16 kg/m², unintentional weight loss of more than 15% in 3–6 months, little or no nutritional intake for more than 10 days, or low potassium, phosphate or magnesium before feeding; or two of: BMI below 18.5 kg/m², weight loss above 10% in 3–6 months, little or no intake for more than 5 days, or a history of alcohol misuse or certain drugs (insulin, chemotherapy, antacids, diuretics).

For high-risk patients, NICE recommends starting nutrition at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases such as BMI below 14 kg/m²), increasing slowly to full needs over 4–7 days; giving thiamine and a vitamin B complex before feeding begins and for the first 10 days; and supplementing and checking potassium, phosphate and magnesium daily during the first week unless levels are already high. Feeding should not be withheld until electrolytes are normal; it is started cautiously while they are corrected.`,
        },
      ],
    },
    {
      title: `Acid–Base Disorders in Surgical Patients`,
      content: `Acid–base disorders are common in surgical patients and frequently signal the severity of illness. A systematic approach to the arterial or venous blood gas avoids mistakes. Normal arterial values are pH 7.35–7.45, PaCO2 4.7–6.0 kPa (35–45 mmHg), bicarbonate 22–26 mmol/L and base excess between −2 and +2 mmol/L.`,
      subsections: [
        {
          title: `A stepwise approach to the blood gas`,
          content: `1. Look at the patient and the clinical context first.
2. Assess oxygenation (PaO2 relative to the inspired oxygen).
3. Look at the pH: below 7.35 is acidaemia, above 7.45 is alkalaemia.
4. Identify the primary process: a low bicarbonate with acidaemia is a metabolic acidosis; a high PaCO2 with acidaemia is a respiratory acidosis; a high bicarbonate with alkalaemia is a metabolic alkalosis; a low PaCO2 with alkalaemia is a respiratory alkalosis.
5. Check the compensation. In metabolic acidosis, the expected PaCO2 (in mmHg) is 1.5 × bicarbonate + 8 (± 2), known as Winter's formula. A PaCO2 higher than expected indicates a coexisting respiratory acidosis, for example from opioids, exhaustion or abdominal splinting.
6. In a metabolic acidosis, calculate the anion gap: sodium − (chloride + bicarbonate). The normal range depends on the laboratory, commonly about 8–12 mmol/L without potassium. Hypoalbuminaemia lowers the anion gap by about 2.5 mmol/L for each 10 g/L fall in albumin, which can hide a raised gap.
7. Measure the lactate and glucose, and ketones where relevant.`,
        },
        {
          title: `Common surgical acid–base patterns`,
          content: `| Disorder | Typical surgical causes | Key findings |
|---|---|---|
| High anion gap metabolic acidosis | Lactic acidosis from shock, sepsis, ischaemic bowel, limb ischaemia; diabetic ketoacidosis; acute kidney injury; toxins | Low bicarbonate, raised anion gap, raised lactate or ketones |
| Normal anion gap (hyperchloraemic) metabolic acidosis | Large volumes of 0.9% saline; diarrhoea; pancreatic, biliary or small bowel fistula; ureterosigmoidostomy and ileal conduit; renal tubular acidosis | Low bicarbonate, high chloride, normal anion gap |
| Metabolic alkalosis | Vomiting, nasogastric drainage, gastric outlet obstruction, pyloric stenosis, diuretics, massive transfusion (citrate), hypokalaemia | High bicarbonate, often low chloride and potassium |
| Respiratory acidosis | Opioids, residual neuromuscular block, abdominal splinting, chronic lung disease, exhaustion | High PaCO2 |
| Respiratory alkalosis | Pain, anxiety, early sepsis, pulmonary embolism, hypoxaemia | Low PaCO2 |

Ischaemic bowel deserves special mention: a patient with severe abdominal pain out of proportion to the findings and a rising lactate and metabolic acidosis should be assumed to have mesenteric ischaemia until proven otherwise, although a normal lactate does not exclude it early on.`,
        },
        {
          title: `Treating acid–base disorders`,
          content: `The principle is to treat the cause. Lactic acidosis from hypoperfusion responds to restoration of perfusion and source control; bicarbonate does not improve outcome in most cases and can worsen intracellular acidosis, cause hypernatraemia, fluid overload and a fall in ionised calcium. Sodium bicarbonate is considered in severe metabolic acidosis (pH below about 7.1–7.2) with acute kidney injury, in some poisonings, and in hyperkalaemia with severe acidosis, usually on specialist advice.

Hyperchloraemic acidosis from saline is limited by switching to a balanced crystalloid. Metabolic alkalosis from vomiting responds to 0.9% saline with potassium chloride, as described for gastric outlet obstruction; the alkalosis is "chloride responsive", and in these patients a urine chloride below about 20 mmol/L confirms the mechanism. Respiratory acidosis needs treatment of the cause, reversal of opioids or neuromuscular block where appropriate, and ventilatory support if severe.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Fluid physiology differs across age and conditions, and the margin for error is narrower in children, the elderly, pregnant women and patients with organ failure. Practice in resource-limited settings also requires adaptation, not abandonment, of the principles above.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have a higher proportion of body water, higher metabolic rate and turnover, and smaller reserves, so they dehydrate faster. Maintenance volume is calculated by the Holliday–Segar method:

| Body weight | Daily volume | Hourly rate (the 4/2/1 rule) |
|---|---|---|
| First 10 kg | 100 mL/kg/day | 4 mL/kg/h |
| Second 10 kg (11–20 kg) | 50 mL/kg/day | 2 mL/kg/h |
| Each kg above 20 kg | 20 mL/kg/day | 1 mL/kg/h |

For example, a 15 kg child needs 1000 + 250 = 1250 mL/day, about 52 mL/h. The NICE guideline on intravenous fluids in children (NG29) recommends isotonic crystalloids containing sodium 131–154 mmol/L (such as 0.9% saline with 5% glucose, or a balanced solution with glucose) for routine maintenance, and recommends restricting maintenance to 50–80% of the Holliday–Segar volume in children at risk of high ADH, including after surgery. This is because hypotonic fluids such as 4% or 4.3% dextrose in 0.18% saline have caused deaths from hyponatraemic encephalopathy in children. For resuscitation, NICE NG29 recommends a bolus of 10 mL/kg of crystalloid over less than 10 minutes, with reassessment; the FEAST trial in African children with febrile illness and impaired perfusion (without hypotensive shock) found higher mortality with fluid boluses, which reinforces cautious, reassessed boluses in children who are not in hypotensive shock. Neonates have separate fluid regimens that change daily over the first week of life and need glucose monitoring.

In our setting, 4.3% dextrose in 0.18% saline remains widely stocked and is used for young children in many Nigerian units for maintenance in defined circumstances. If it is used, keep volumes conservative, measure sodium at least daily, switch to isotonic fluid if sodium falls or there are risk factors for raised ADH, and never use it for resuscitation or replacement of losses.`,
        },
        {
          title: `The elderly`,
          content: `Older patients have less total body water, impaired thirst, reduced renal concentrating ability, reduced cardiac reserve and frequently take diuretics, ACE inhibitors and NSAIDs. They become dehydrated and hypernatraemic easily, yet also develop pulmonary oedema from modest volumes. Use lower maintenance volumes (20–25 mL/kg/day), smaller boluses (250 mL) with reassessment, daily weights, and early return to oral intake. Hyponatraemia in the elderly increases falls, confusion and fractures, and thiazides are a common contributor.`,
        },
        {
          title: `Pregnancy`,
          content: `Pregnancy expands plasma volume by about 40–50% and red cell mass by less, causing physiological haemodilution. Plasma osmolality and sodium fall by a few units, and blood pressure falls in the second trimester. A pregnant woman can lose a large volume of blood before showing tachycardia and hypotension, and aortocaval compression in the supine position after about 20 weeks reduces venous return, so position her with left lateral tilt or uterine displacement.

In pre-eclampsia, capillary leak and reduced oncotic pressure make pulmonary oedema a leading cause of morbidity. The NICE guideline on hypertension in pregnancy (NG133) advises limiting maintenance fluids to 80 mL/h unless there are ongoing losses such as haemorrhage, and not using volume expansion routinely; oliguria in pre-eclampsia is usually tolerated if creatinine is stable. Prolonged high-dose oxytocin infusions in large volumes of 5% dextrose can cause water intoxication because of oxytocin's antidiuretic effect; use isotonic diluents and concentrated infusions.`,
        },
        {
          title: `Cardiac, renal and liver disease`,
          content: `- **Heart failure:** use small boluses with frequent reassessment, lower maintenance volumes, sodium restriction and early involvement of anaesthesia or cardiology. Avoid both hypovolaemia and overload; a patient on diuretics and ACE inhibitors before surgery needs these reviewed.
- **Chronic kidney disease and dialysis:** potassium, sodium and water are excreted poorly. Avoid large volumes, measure electrolytes frequently, and coordinate dialysis around surgery. Balanced crystalloids are acceptable and are not contraindicated by their small potassium content.
- **Liver disease:** total body sodium and water are high while the effective circulating volume is low. Avoid sodium-rich maintenance fluids, use albumin for large-volume paracentesis, and watch for hyponatraemia and hypoglycaemia.
- **Burns:** large burns need formal resuscitation formulae (the Parkland formula of 4 mL/kg per % total body surface area over 24 hours, or the lower starting volumes in current ATLS guidance), titrated to urine output; this is covered in the library article on burns.`,
        },
        {
          title: `Diabetes and perioperative glucose`,
          content: `Surgery raises blood glucose through the stress response, and poorly controlled diabetes adds an osmotic diuresis that drains water, sodium and potassium. Diabetic ketoacidosis can present with abdominal pain that mimics a surgical abdomen, and it must be excluded (glucose, ketones and a blood gas) before laparotomy is considered.

- Minor surgery with an expected short fast: most patients can be managed by adjusting their usual medicines, placing them first on the list and checking capillary glucose at least hourly around the procedure.
- Longer fasting (more than one missed meal) or poor control: a variable rate intravenous insulin infusion is given with a glucose-containing substrate fluid with potassium, running continuously so that insulin never runs without glucose.
- The UK Joint British Diabetes Societies guidance has used 5% glucose in 0.45% saline with potassium as the substrate, and more recent revisions favour an isotonic option (5% glucose in 0.9% saline with potassium) because of hyponatraemia; follow your local protocol and check sodium and potassium daily.
- A commonly quoted perioperative target is capillary glucose of about 6–10 mmol/L (up to 12 mmol/L acceptable); treat values below 4 mmol/L promptly.
- Restart the usual regimen once the patient is eating, overlapping the first subcutaneous insulin dose with the infusion.
- Sodium–glucose cotransporter 2 inhibitors (the "gliflozins") can cause euglycaemic ketoacidosis after surgery and are stopped before major surgery: UK guidance advises the day before and the day of surgery, while the US Food and Drug Administration advises 3–4 days before.`,
        },
        {
          title: `Fluid therapy with limited resources`,
          content: `The principles do not change when resources are limited, but the tools do.

- **Monitoring without monitors:** rely on serial clinical assessment, a properly kept fluid balance chart, hourly urine output from a catheter in sick patients, and daily weights on a ward scale. Train nurses to report specific triggers (urine below 0.5 mL/kg/h for 2 hours, heart rate above 110 beats/min, systolic pressure below 90 mmHg).
- **Without infusion pumps:** convert rates to drops per minute. With a standard giving set of 20 drops/mL, drops per minute equals the hourly volume in millilitres divided by 3; with a paediatric burette (microdrop set, 60 drops/mL), drops per minute equals millilitres per hour. Use burettes for children to prevent accidental overload.
- **When laboratory results are delayed:** treat clinically while awaiting results, prioritise potassium and sodium measurement in high-risk patients, and avoid potassium-containing fluids in oliguric patients until potassium is known.
- **Limited fluid choice:** Ringer's lactate or Hartmann's and 0.9% saline are sufficient for nearly all resuscitation and replacement. Add potassium chloride for maintenance and gastrointestinal losses. Reserve 5% dextrose and dextrose–saline for maintenance and free water deficits.
- **Cost:** patients' families often pay for each bag. A thoughtful prescription that stops intravenous fluid as soon as oral intake resumes saves money as well as harm. Oral rehydration solution is cheap and effective for many patients who can drink.
- **Safety:** where concentrated potassium chloride ampoules must be stocked, store them separately, label them clearly, require a second check for additions, and mix the bag well.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Total body water is about 60% of body weight in men and 50% in women; two thirds is intracellular and one third extracellular, and the plasma is only about one quarter of the extracellular fluid.`,
    `Separate every prescription into resuscitation, maintenance and replacement, and reassess at least daily (the NICE 5 Rs).`,
    `5% dextrose and dextrose–saline are effectively free water once the glucose is metabolised; they must never be used for resuscitation or replacement of losses.`,
    `0.9% saline contains 154 mmol/L of chloride and in large volumes causes hyperchloraemic acidosis; balanced crystalloids are generally preferred for large-volume resuscitation, while saline is preferred in brain injury and hypochloraemic alkalosis.`,
    `Colloids offer no survival advantage over crystalloids, and hydroxyethyl starch increases kidney injury and mortality in sepsis and critical illness.`,
    `Adult maintenance is about 25–30 mL/kg/day of water with about 1 mmol/kg/day each of sodium, potassium and chloride and 50–100 g/day of glucose; use less in the frail, elderly and those with organ failure.`,
    `The metabolic response to surgery retains water and sodium; postoperative oliguria is often physiological, and hypotonic fluids after surgery cause hyponatraemia.`,
    `Severe symptomatic hyponatraemia is treated with 3% saline boluses aiming for a 5 mmol/L rise, but the total rise is limited (about 10 mmol/L in the first 24 hours, less in high-risk patients) to avoid osmotic demyelination.`,
    `Intravenous potassium on a general ward should not usually exceed 10 mmol/h peripherally; never give it as a push, and correct magnesium in refractory hypokalaemia.`,
    `Hyperkalaemia with ECG changes is treated first with intravenous calcium to stabilise the myocardium, then insulin–glucose and salbutamol to shift potassium, then measures to remove it.`,
    `Vomiting of gastric contents causes hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium chloride before surgery.`,
    `Malnourished patients at risk of refeeding syndrome are fed slowly (starting at no more than 10 kcal/kg/day) with thiamine and daily phosphate, potassium and magnesium.`,
    `Children need isotonic maintenance fluids by the Holliday–Segar method, often restricted after surgery, and resuscitation boluses of 10 mL/kg with reassessment.`,
  ],

  examTips: [
    `Learn the composition table: examiners often ask for the sodium, potassium and chloride content of 0.9% saline, Hartmann's and dextrose–saline, and how each distributes between the compartments.`,
    `For a viva on postoperative fluids, structure the answer by the 5 Rs and finish with how you would monitor the patient; give actual volumes and electrolytes for a stated weight.`,
    `In the gastric outlet obstruction or pyloric stenosis question, explain the mechanism of paradoxical aciduria step by step and state that correction comes before surgery.`,
    `Quote correction limits for sodium and the rates for potassium accurately, and state that guidelines differ (European versus North American for hyponatraemia).`,
    `In blood gas questions, always state the primary disorder, check compensation with Winter's formula, and calculate the anion gap before naming causes.`,
    `When asked about crystalloid versus colloid, mention SAFE, 6S and CHEST, and SMART versus BaSICS and PLUS; examiners reward evidence, not opinion.`,
    `Know the Holliday–Segar calculation and be ready to work one out in the exam for a stated weight, and explain why hypotonic fluids are dangerous in children.`,
  ],

  clinicalPearls: [
    `A daily weight is the cheapest and most underused fluid monitor on a surgical ward; a gain of 1 kg is about 1 L of retained fluid.`,
    `If you cannot say why a drip is running, it probably should not be.`,
    `A patient with high-output stoma who is "always thirsty and drinking lots of water" is making the output worse; restrict hypotonic drinks and give a high-sodium oral rehydration solution.`,
    `A normal sodium does not mean normal volume; patients with intestinal obstruction may have lost litres of isotonic fluid with an unchanged sodium.`,
    `In an oliguric postoperative patient, check the catheter before you give fluid, and think about bleeding, sepsis and abdominal compartment syndrome before you give more.`,
    `When hypokalaemia will not correct despite adequate replacement, measure the magnesium.`,
    `Never treat hyperkalaemia on a single unexplained high result if the sample was haemolysed and the ECG is normal; repeat it promptly. Never wait for a repeat if the ECG is abnormal.`,
    `Hartmann's solution is not contraindicated in renal failure or hyperkalaemia; its 5 mmol/L of potassium is less than the plasma level and it avoids the acidosis that saline causes.`,
  ],

  commonMistakes: [
    `Using 5% dextrose or dextrose–saline as a resuscitation bolus, or to replace nasogastric or fistula losses.`,
    `Prescribing a fixed "1 saline, 2 dextrose" regimen for days without checking electrolytes, weight or the reason for the fluids.`,
    `Giving repeated fluid boluses for physiological postoperative oliguria in a well-perfused patient, producing oedema and ileus.`,
    `Correcting chronic hyponatraemia too quickly, or failing to give hypertonic saline to a patient with seizures from acute hyponatraemia.`,
    `Adding concentrated potassium chloride to a hanging bag, running potassium too fast through a peripheral line, or giving it to an anuric patient without checking the level.`,
    `Taking an alkalotic, hypokalaemic patient with gastric outlet obstruction or pyloric stenosis to theatre before the deficits are corrected.`,
    `Starting full feeding in a severely malnourished patient without thiamine and electrolyte monitoring, precipitating refeeding syndrome.`,
    `Using hypotonic maintenance fluids in children after surgery and failing to measure their sodium.`,
  ],

  references: [
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital. Clinical guideline CG174. London: NICE; 2013 (updated 2017).`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE guideline NG29. London: NICE; 2015 (updated 2020).`,
    `Powell-Tuck J, Gosling P, Lobo DN, et al. British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP). 2008, updated 2011.`,
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Joint British Diabetes Societies for Inpatient Care (JBDS-IP). Perioperative care of people with diabetes undergoing surgery. JBDS-IP guideline (current revision).`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1–G47.`,
    `Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med. 2013;126(10 Suppl 1):S1–S42.`,
    `Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery. N Engl J Med. 2018;378(24):2263–2274.`,
    `Brandstrup B, Tønnesen H, Beier-Holgersen R, et al. Effects of intravenous fluid restriction on postoperative complications: comparison of two perioperative fluid regimens. Ann Surg. 2003;238(5):641–648.`,
    `Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults. N Engl J Med. 2018;378(9):829–839.`,
    `Finfer S, Bellomo R, Boyce N, et al. A comparison of albumin and saline for fluid resuscitation in the intensive care unit (SAFE). N Engl J Med. 2004;350(22):2247–2256.`,
    `Perner A, Haase N, Guttormsen AB, et al. Hydroxyethyl starch 130/0.42 versus Ringer's acetate in severe sepsis (6S). N Engl J Med. 2012;367(2):124–134.`,
    `Myburgh JA, Finfer S, Bellomo R, et al. Hydroxyethyl starch or saline for fluid resuscitation in intensive care (CHEST). N Engl J Med. 2012;367(20):1901–1911.`,
    `Levick JR, Michel CC. Microvascular fluid exchange and the revised Starling principle. Cardiovasc Res. 2010;87(2):198–210.`,
    `Pearse RM, Harrison DA, MacDonald N, et al. Effect of a perioperative, cardiac output-guided hemodynamic therapy algorithm on outcomes following major gastrointestinal surgery (OPTIMISE). JAMA. 2014;311(21):2181–2190.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med. 2011;364(26):2483–2495.`,
    `UK Kidney Association (formerly Renal Association). Clinical practice guidelines: treatment of acute hyperkalaemia in adults. 2020.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 70 kg man is nil by mouth on the first day after an open right hemicolectomy. He is haemodynamically stable, his urine output is 40 mL/h, and his sodium and potassium are normal. He has a nasogastric tube draining 100 mL/day. Which intravenous prescription best meets his maintenance requirements for the next 24 hours?`,
      options: [
        `3 L of 0.9% saline with 20 mmol of potassium chloride in each litre`,
        `3 L of 5% dextrose without additives`,
        `2 L of 4% dextrose in 0.18% saline with 20 mmol of potassium chloride in each litre`,
        `1 L of Hartmann's solution over 24 hours`,
        `4 L of Hartmann's solution over 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `Adult maintenance is about 25–30 mL/kg/day of water (about 1.75–2.1 L for 70 kg), with about 1 mmol/kg/day of sodium and potassium and 50–100 g of glucose. Two litres of 4% dextrose in 0.18% saline with potassium gives about 60 mmol sodium, 40 mmol potassium and 80 g glucose. Three litres of saline is a large sodium and chloride load causing oedema. Three litres of dextrose alone risks hyponatraemia and gives no electrolytes. One litre is too little and four litres too much.`,
    },
    {
      id: 'q2',
      question: `A 48-year-old man with a long history of dyspepsia has vomited undigested food daily for two weeks. He has a succussion splash. Results: sodium 132 mmol/L, potassium 2.6 mmol/L, chloride 80 mmol/L, bicarbonate 38 mmol/L, urea 14 mmol/L; his urine is acidic. What is the most appropriate initial fluid therapy?`,
      options: [
        `0.9% saline with added potassium chloride`,
        `Hartmann's solution with added potassium chloride`,
        `5% dextrose with added potassium chloride`,
        `4% dextrose in 0.18% saline at maintenance rate`,
        `Dilute hydrochloric acid infusion through a central line`,
      ],
      correctAnswer: 0,
      explanation: `This is hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria from gastric outlet obstruction. The kidney cannot excrete the excess bicarbonate until volume and chloride are restored, so 0.9% saline (154 mmol/L chloride) with potassium chloride is the correct fluid. Hartmann's contains less chloride and lactate is converted to bicarbonate, which adds alkali. Dextrose solutions give free water, not chloride or volume. Hydrochloric acid is reserved for rare, refractory severe alkalosis.`,
    },
    {
      id: 'q3',
      question: `A 62-year-old man with chronic kidney disease is admitted for drainage of a perianal abscess. Preoperative potassium is 7.1 mmol/L on a non-haemolysed sample, and the ECG shows peaked T waves and a widened QRS complex. What should be given first?`,
      options: [
        `Soluble insulin 10 units with 25 g of glucose intravenously`,
        `Salbutamol 10 mg by nebuliser`,
        `Calcium resonium 15 g orally`,
        `8.4% sodium bicarbonate 50 mL intravenously`,
        `10% calcium gluconate intravenously over 5–10 minutes`,
      ],
      correctAnswer: 4,
      explanation: `With ECG changes, the immediate priority is to stabilise the myocardium with intravenous calcium, which acts within minutes but does not lower potassium. Insulin–glucose and salbutamol are the next steps to shift potassium into cells; they take 15–30 minutes. Potassium binders act over hours and are not first-line in an emergency. Sodium bicarbonate is not routinely recommended and is considered only with severe acidosis. Surgery should be postponed until the potassium is controlled.`,
    },
    {
      id: 'q4',
      question: `A 38-year-old woman had an abdominal hysterectomy two days ago and has received 4 L of 5% dextrose since surgery. She is now confused, vomiting and has a generalised seizure. Her sodium is 118 mmol/L; on admission it was 139 mmol/L. What is the most appropriate immediate management?`,
      options: [
        `Restrict fluid intake to 800 mL/day and recheck sodium in 24 hours`,
        `Give 150 mL of 3% saline over 20 minutes, recheck sodium and repeat if needed`,
        `Give 1 L of 0.9% saline over 1 hour`,
        `Start oral tolvaptan`,
        `Give 3% saline to raise sodium to 135 mmol/L within 6 hours`,
      ],
      correctAnswer: 1,
      explanation: `This is acute, severe symptomatic hyponatraemia from hypotonic fluid with high postoperative ADH. Seizures mean cerebral oedema, so hypertonic saline boluses are needed immediately, aiming for a rise of about 5 mmol/L. Fluid restriction alone is too slow. Isotonic saline may not raise sodium in SIADH and can worsen it. Tolvaptan is not an emergency treatment. Correcting to normal within hours exceeds the safe limit of about 10 mmol/L in 24 hours.`,
    },
    {
      id: 'q5',
      question: `A 66-year-old ventilated patient in intensive care two hours after a laparotomy for perforated diverticulitis has a blood pressure of 88/50 mmHg and heart rate 112 beats/min. He is in sinus rhythm. The team wants to know whether further fluid will increase his cardiac output. Which assessment best predicts this?`,
      options: [
        `A central venous pressure of 4 mmHg`,
        `A urine output of 0.3 mL/kg/h over the last hour`,
        `A serum lactate of 3.5 mmol/L`,
        `A passive leg raise with measurement of stroke volume`,
        `A capillary refill time of 4 seconds`,
      ],
      correctAnswer: 3,
      explanation: `Passive leg raising transfers about 300 mL of venous blood centrally; a stroke volume rise of about 10% or more predicts fluid responsiveness without giving fluid. A single central venous pressure is a poor predictor of responsiveness. Urine output, lactate and capillary refill indicate hypoperfusion but do not tell you whether the heart will respond to fluid; vasodilatation or myocardial dysfunction may need vasopressors or inotropes instead.`,
    },
    {
      id: 'q6',
      question: `A 4-year-old boy weighing 15 kg is nil by mouth after an appendicectomy. He is well perfused with normal electrolytes. What is his full maintenance fluid rate according to the Holliday–Segar method?`,
      options: [
        `About 52 mL/h`,
        `About 40 mL/h`,
        `About 60 mL/h`,
        `About 75 mL/h`,
        `About 30 mL/h`,
      ],
      correctAnswer: 0,
      explanation: `Holliday–Segar gives 100 mL/kg/day for the first 10 kg (1000 mL) and 50 mL/kg/day for the next 10 kg (250 mL for 5 kg), totalling 1250 mL/day, about 52 mL/h. By the 4/2/1 rule this is 40 + 10 = 50 mL/h, essentially the same. The other values are miscalculations. NICE advises that after surgery children may need restriction to 50–80% of this volume because of high ADH, using an isotonic fluid.`,
    },
    {
      id: 'q7',
      question: `Six hours after an elective anterior resection, a 59-year-old woman has passed 20 mL/h of urine for two hours. Her heart rate is 78 beats/min, blood pressure 132/80 mmHg, peripheries are warm, lactate is 1.1 mmol/L and creatinine is unchanged. Her fluid balance is 3 L positive. What is the most appropriate next step?`,
      options: [
        `Give furosemide 40 mg intravenously`,
        `Give 1 L of 0.9% saline over 30 minutes`,
        `Check catheter patency and continue observation without a fluid bolus`,
        `Start a low-dose dopamine infusion`,
        `Refer urgently for haemodialysis`,
      ],
      correctAnswer: 2,
      explanation: `She is well perfused, haemodynamically normal and fluid positive, so the oliguria is most likely the physiological antidiuretic response to surgery. Check that the catheter is not blocked and keep observing. A litre bolus risks overload without benefit. Furosemide does not prevent kidney injury and is used only for proven overload. Low-dose dopamine does not protect the kidney. There is no indication for dialysis: no hyperkalaemia, acidosis or overload.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old man has a high-output ileostomy after an emergency subtotal colectomy. His potassium has remained at 2.9 mmol/L for three days despite 80 mmol/day of intravenous potassium chloride. He takes omeprazole. What is the most appropriate next step?`,
      options: [
        `Increase potassium chloride to 40 mmol/h through his peripheral cannula`,
        `Start spironolactone`,
        `Switch to oral potassium bicarbonate`,
        `Give 8.4% sodium bicarbonate`,
        `Measure serum magnesium and replace it if low`,
      ],
      correctAnswer: 4,
      explanation: `Hypokalaemia that does not correct with adequate replacement suggests hypomagnesaemia, which increases renal potassium loss. High-output stomas and proton pump inhibitors both cause magnesium deficiency. Potassium at 40 mmol/h through a peripheral line is dangerous. Spironolactone does not address the cause and risks later hyperkalaemia. Oral potassium bicarbonate is no better absorbed with a high output. Bicarbonate shifts potassium into cells and would lower it further.`,
    },
    {
      id: 'q9',
      question: `A 58-year-old man with carcinoma of the oesophagus has eaten almost nothing for two weeks and has lost 18% of his weight in three months; his BMI is 15 kg/m². A feeding jejunostomy is placed. How should feeding be started?`,
      options: [
        `At his full target of 30 kcal/kg/day immediately to reverse catabolism`,
        `At no more than 10 kcal/kg/day with thiamine before feeding and daily phosphate, potassium and magnesium`,
        `Only after his serum albumin rises above 35 g/L`,
        `By full-target parenteral nutrition instead of enteral feeding`,
        `At full target, with electrolytes checked after one week`,
      ],
      correctAnswer: 1,
      explanation: `He meets NICE high-risk criteria for refeeding syndrome (BMI below 16, weight loss above 15%, little intake for more than 10 days). Feeding should start at no more than 10 kcal/kg/day, rising over 4–7 days, with thiamine first and daily electrolyte checks and supplementation. Full feeding immediately risks hypophosphataemia, arrhythmia and heart failure. Albumin reflects inflammation, not nutrition. Parenteral nutrition carries the same refeeding risk and is unnecessary with a working gut.`,
    },
    {
      id: 'q10',
      question: `Twenty hours after a total thyroidectomy for a toxic multinodular goitre, a 41-year-old woman reports tingling around her mouth and fingers. Trousseau's sign is positive. Her corrected calcium is 1.75 mmol/L and her ECG shows a prolonged QT. What is the most appropriate immediate treatment?`,
      options: [
        `Oral calcium carbonate 1 g three times daily`,
        `10% calcium chloride 10 mL as a rapid push through a hand vein`,
        `Intravenous magnesium sulfate alone`,
        `10% calcium gluconate 10–20 mL in 50–100 mL 5% dextrose over about 10 minutes, then an infusion`,
        `Oral alfacalcidol alone`,
      ],
      correctAnswer: 3,
      explanation: `Symptomatic hypocalcaemia with a positive Trousseau's sign and QT prolongation needs intravenous calcium. Calcium gluconate diluted and given over about 10 minutes with ECG monitoring, followed by an infusion and then oral calcium with active vitamin D, is standard. Oral calcium alone is too slow. Calcium chloride is irritant and should go through a large or central vein, not as a rapid push into a hand vein. Magnesium should be checked but is not sufficient alone. Alfacalcidol takes days.`,
    },
    {
      id: 'q11',
      question: `A 30-year-old man was resuscitated with 8 L of 0.9% saline after a road traffic injury. He is now warm and well perfused. Results: sodium 140 mmol/L, chloride 118 mmol/L, bicarbonate 16 mmol/L, lactate 1.0 mmol/L, glucose 6 mmol/L, creatinine normal. What is the most likely cause of his acidosis?`,
      options: [
        `Lactic acidosis from persistent hypoperfusion`,
        `Hyperchloraemic acidosis from the saline`,
        `Ketoacidosis from stress hyperglycaemia`,
        `Acidosis from acute kidney injury`,
        `Respiratory acidosis from chest injury`,
      ],
      correctAnswer: 1,
      explanation: `The anion gap is 140 − (118 + 16) = 6 mmol/L, which is normal, and chloride is high. A normal anion gap acidosis after large-volume saline is hyperchloraemic acidosis. Lactic acidosis and ketoacidosis raise the anion gap, and his lactate and glucose are normal. Renal failure is excluded by a normal creatinine. Respiratory acidosis is defined by a high PaCO2, not a low bicarbonate. Switching to a balanced crystalloid helps.`,
    },
    {
      id: 'q12',
      question: `An 80-year-old woman weighing 60 kg, drowsy after a hip hemiarthroplasty, has had little to drink for four days. Her sodium is 160 mmol/L and she is haemodynamically stable. What is the most appropriate plan?`,
      options: [
        `Give 3% saline to prevent cerebral oedema`,
        `Replace the whole water deficit with 5% dextrose over 6 hours`,
        `Give 0.9% saline at 1 L/h`,
        `Give intravenous furosemide to remove excess sodium`,
        `Replace a water deficit of about 4 L over about 48 hours, lowering sodium by no more than about 10 mmol/L per day`,
      ],
      correctAnswer: 4,
      explanation: `For an elderly woman total body water is about 0.45 × 60 = 27 L, so the deficit is 27 × (160 ÷ 140 − 1), about 3.9 L. This chronic hypernatraemia should be corrected slowly, by about 10 mmol/L per day, with 5% dextrose or enteral water plus ongoing losses. Rapid correction over 6 hours risks cerebral oedema. Hypertonic saline worsens hypernatraemia. Rapid saline adds sodium without free water. Furosemide causes further water loss.`,
    },
    {
      id: 'q13',
      question: `A healthy 35-year-old man is listed for elective inguinal hernia repair under general anaesthesia, with surgery due to start at 10:00, and asks what he may eat and drink beforehand. Under current fasting guidelines, which advice is correct?`,
      options: [
        `He may eat a light meal until 04:00 and drink clear fluids until 08:00`,
        `He should take nothing by mouth from midnight`,
        `He may drink clear fluids until 09:30`,
        `He may eat a light meal until 06:00`,
        `He may drink tea with milk until 08:30`,
      ],
      correctAnswer: 0,
      explanation: `For healthy elective adults, guidelines allow a light meal up to 6 hours and clear fluids up to 2 hours before anaesthesia, so his last light meal may be at 04:00 and his last clear drink at 08:00; nil by mouth from midnight is unnecessarily long and causes thirst, dehydration and insulin resistance. Clear fluids at 09:30 would be only 30 minutes before induction, inside the 2-hour window. A light meal at 06:00 is only 4 hours before. Milky tea counts as non-human milk, requiring 6 hours.`,
    },
    {
      id: 'q14',
      question: `A 25-year-old motorcyclist has a severe traumatic brain injury and a fractured femur. His blood pressure is 95/60 mmHg and he is being prepared for CT and theatre. Which intravenous fluid is most appropriate for initial volume resuscitation while blood is prepared?`,
      options: [
        `5% dextrose`,
        `4.5% human albumin solution`,
        `Hartmann's solution`,
        `0.9% sodium chloride`,
        `6% hydroxyethyl starch`,
      ],
      correctAnswer: 3,
      explanation: `In traumatic brain injury, isotonic 0.9% saline is preferred because Hartmann's and Ringer's lactate are slightly hypotonic and may worsen cerebral oedema; Hartmann's is the strongest distractor and is reasonable in other trauma. Dextrose is hypotonic and harmful in brain injury. In the SAFE trial, albumin was associated with higher mortality in the brain injury subgroup. Hydroxyethyl starch increases kidney injury and is no longer recommended. Blood should follow for haemorrhage.`,
    },
    {
      id: 'q15',
      question: `A 19-year-old woman has generalised peritonitis from a perforated typhoid ileal ulcer. She is febrile, her blood pressure is 82/50 mmHg, heart rate 128 beats/min, capillary refill 5 seconds and lactate 4.8 mmol/L. Which initial resuscitation is most appropriate before laparotomy?`,
      options: [
        `6% hydroxyethyl starch 500 mL boluses`,
        `5% dextrose 1 L over 1 hour`,
        `Boluses of balanced crystalloid with reassessment after each, up to about 30 mL/kg in the first 3 hours`,
        `20% human albumin 100 mL as the first-line fluid`,
        `0.45% saline at 200 mL/h`,
      ],
      correctAnswer: 2,
      explanation: `This is septic shock. Guidelines suggest at least 30 mL/kg of crystalloid in the first 3 hours, preferably balanced, given as boluses with reassessment, alongside antibiotics and urgent source control. Hydroxyethyl starch increases kidney injury and mortality in sepsis and should not be used. Dextrose and 0.45% saline are hypotonic and do not expand the circulation. Albumin may be added later in patients needing large volumes but is not first-line.`,
    },
    {
      id: 'q16',
      question: `During a transurethral resection of the prostate under spinal anaesthesia lasting 90 minutes, using glycine irrigation, a 72-year-old man becomes restless and nauseated, complains of blurred vision and develops bradycardia and hypertension. His sodium is 117 mmol/L. What is the most likely cause?`,
      options: [
        `Haemorrhage from the prostatic bed`,
        `A high spinal block`,
        `Bacteraemia from instrumentation`,
        `Acute myocardial infarction`,
        `Absorption of hypotonic irrigation fluid`,
      ],
      correctAnswer: 4,
      explanation: `This is the transurethral resection syndrome: absorption of large volumes of hypotonic glycine irrigation through opened prostatic venous sinuses causes dilutional hyponatraemia, volume overload (hypertension and reflex bradycardia) and glycine toxicity (visual disturbance). Haemorrhage causes tachycardia and hypotension. A high spinal causes hypotension and arm weakness without hyponatraemia. Bacteraemia causes fever and rigors. Myocardial infarction does not explain the sodium of 117 mmol/L.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old man with 40% burns is taken to theatre on the tenth day for excision and grafting. Shortly after induction with propofol and suxamethonium he has a ventricular arrhythmia; his potassium is 8.2 mmol/L. What is the most likely mechanism?`,
      options: [
        `Release of potassium through proliferated extrajunctional acetylcholine receptors`,
        `Malignant hyperthermia triggered by suxamethonium`,
        `Anaphylaxis to the neuromuscular blocker`,
        `Hypocalcaemia from previous transfusion`,
        `Rhabdomyolysis from a tourniquet`,
      ],
      correctAnswer: 0,
      explanation: `After burns, denervation or prolonged immobility, extrajunctional acetylcholine receptors proliferate from about 24–48 hours. Suxamethonium depolarises them all and releases enough potassium to cause arrhythmia or arrest, so it is avoided in these patients. Malignant hyperthermia also raises potassium, but with rising end-tidal carbon dioxide, rigidity and hyperthermia. Anaphylaxis causes hypotension and bronchospasm. Hypocalcaemia and tourniquet rhabdomyolysis do not explain an immediate potassium surge after induction.`,
    },
    {
      id: 'q18',
      question: `A 50-year-old woman has a proximal small bowel enterocutaneous fistula draining 2 L/day, eight days after an anastomotic leak. She is receiving maintenance fluids. How should the fistula losses be replaced?`,
      options: [
        `5% dextrose millilitre for millilitre`,
        `4% dextrose in 0.18% saline millilitre for millilitre`,
        `0.9% saline or a balanced crystalloid millilitre for millilitre, with added potassium`,
        `Encourage free oral water to match the output`,
        `4.5% human albumin solution millilitre for millilitre`,
      ],
      correctAnswer: 2,
      explanation: `Small bowel fluid contains sodium of about 100–140 mmol/L with potassium and bicarbonate, so losses are replaced volume for volume with an isotonic crystalloid plus potassium. Dextrose and dextrose–saline are mostly free water and cause hyponatraemia. Drinking free water increases fistula output by drawing sodium into the bowel; hypotonic oral fluids should be restricted and a high-sodium rehydration solution used. Albumin is expensive and does not match the electrolyte loss.`,
    },
    {
      id: 'q19',
      question: `A 6-week-old boy has had projectile non-bilious vomiting for five days and a palpable pyloric "olive". Results: sodium 133 mmol/L, potassium 3.1 mmol/L, chloride 88 mmol/L, bicarbonate 34 mmol/L. What is the most appropriate next step?`,
      options: [
        `Pyloromyotomy on the next available list today`,
        `A Hartmann's bolus and pyloromyotomy within the hour`,
        `4.3% dextrose in 0.18% saline at maintenance rate and theatre when available`,
        `Isotonic saline with glucose and potassium until chloride and bicarbonate are corrected, then pyloromyotomy`,
        `Oral rehydration solution and discharge with review in a week`,
      ],
      correctAnswer: 3,
      explanation: `Pyloric stenosis causes hypochloraemic, hypokalaemic alkalosis. Alkalosis predisposes to postoperative apnoea, so surgery waits until it is corrected, commonly to chloride above about 100 mmol/L and bicarbonate below about 28 mmol/L, using isotonic saline with glucose and potassium. Immediate surgery is unsafe because the condition is a medical emergency, not a surgical one. Hypotonic dextrose–saline corrects chloride poorly and risks hyponatraemia. Oral rehydration is inappropriate with persistent vomiting.`,
    },
    {
      id: 'q20',
      question: `A 29-year-old woman with severe pre-eclampsia has had a caesarean section and is on magnesium sulfate. Over four hours her urine output has averaged 20 mL/h. Her blood pressure is 150/100 mmHg, oxygen saturation 96% in air, creatinine stable and there is no bleeding. What is the most appropriate fluid management?`,
      options: [
        `A 1 L crystalloid bolus to achieve 0.5 mL/kg/h of urine`,
        `Limit total intravenous fluid to about 80 mL/h and accept the oliguria while monitoring`,
        `Intravenous furosemide 40 mg`,
        `A low-dose dopamine infusion`,
        `20% albumin infusion to raise oncotic pressure`,
      ],
      correctAnswer: 1,
      explanation: `In pre-eclampsia, capillary leak and low oncotic pressure make pulmonary oedema a major risk. NICE advises limiting maintenance fluid to about 80 mL/h unless there are ongoing losses, and not using volume expansion; oliguria is tolerated if creatinine is stable. A fluid bolus risks pulmonary oedema. Furosemide is used only for proven overload. Dopamine does not protect the kidney. Albumin has no proven benefit and also risks overload. Monitor magnesium closely because oliguria raises its level.`,
    },
    {
      id: 'q21',
      question: `A 64-year-old man with prolonged ileus three days after a laparotomy for adhesive obstruction is draining 1.5 L/day from his nasogastric tube. He is on maintenance fluids. Which fluid is most appropriate to replace the nasogastric loss?`,
      options: [
        `5% dextrose millilitre for millilitre`,
        `Hartmann's solution millilitre for millilitre`,
        `4% dextrose in 0.18% saline millilitre for millilitre`,
        `0.9% saline with added potassium chloride millilitre for millilitre`,
        `No replacement, as nasogastric loss is insignificant`,
      ],
      correctAnswer: 3,
      explanation: `Gastric aspirate is rich in chloride and hydrogen ions with some sodium and potassium; losing it causes hypochloraemic, hypokalaemic alkalosis. Replacement with 0.9% saline plus potassium chloride restores chloride and potassium. Hartmann's is the strongest distractor but has less chloride, and its lactate is metabolised to bicarbonate, which could worsen alkalosis. Dextrose solutions are free water and cause hyponatraemia. A loss of 1.5 L/day is significant and must be replaced.`,
    },
    {
      id: 'q22',
      question: `Four days after a small bowel resection, a 55-year-old man has a sodium of 126 mmol/L (138 mmol/L before surgery). He is clinically euvolaemic and asymptomatic, on morphine and nauseated, and has received 3 L/day of 4.3% dextrose in 0.18% saline. Urine osmolality is 450 mOsm/kg and urine sodium 50 mmol/L. What is the most appropriate management?`,
      options: [
        `Give 150 mL of 3% saline over 20 minutes`,
        `Stop the hypotonic fluid, restrict fluid intake and treat nausea and pain`,
        `Increase the dextrose–saline to 4 L/day`,
        `Start demeclocycline`,
        `Give 2 L of 0.9% saline rapidly`,
      ],
      correctAnswer: 1,
      explanation: `This is asymptomatic hyponatraemia with SIADH features (euvolaemia, concentrated urine, urine sodium above 30 mmol/L) driven by pain, nausea, opioids and hypotonic fluid. Management is to stop the hypotonic fluid, restrict intake, use isotonic fluid if any is needed, and treat the causes. Hypertonic saline is reserved for severe symptoms. More dextrose–saline worsens it. Demeclocycline is a slow, rarely used option. Rapid saline is unhelpful in SIADH because the sodium is excreted and water retained.`,
    },
    {
      id: 'q23',
      question: `A malnourished 70-year-old woman, five days after surgery for perforated peptic ulcer, has a total calcium of 1.90 mmol/L and albumin of 20 g/L. She has no symptoms, and Chvostek's and Trousseau's signs are negative. What is the most appropriate action?`,
      options: [
        `Give intravenous 10% calcium gluconate`,
        `Start oral calcium supplements`,
        `Start oral alfacalcidol`,
        `Give intravenous magnesium sulfate empirically`,
        `No calcium treatment; her corrected calcium is normal, ideally confirmed with ionised calcium`,
      ],
      correctAnswer: 4,
      explanation: `Corrected calcium is 1.90 + 0.02 × (40 − 20) = 2.30 mmol/L, which is normal. The low total reflects hypoalbuminaemia, not true hypocalcaemia, and she has no symptoms or signs. Ionised calcium confirms this best. Intravenous or oral calcium and vitamin D would treat a laboratory artefact and risk hypercalcaemia. Magnesium should be measured if indicated, not given blindly. The priority is her nutrition.`,
    },
    {
      id: 'q24',
      question: `A 65-year-old man is having an elective open sigmoid colectomy within an enhanced recovery pathway. No cardiac output monitor is available. Which intraoperative fluid strategy is best supported by current evidence?`,
      options: [
        `A modest background balanced crystalloid infusion with boluses for measured losses and haemodynamic need, aiming for a near-zero to modestly positive balance`,
        `Crystalloid at 10–15 mL/kg/h to replace third-space losses`,
        `Strict restriction to a total of 1 L regardless of losses`,
        `Colloid only, to minimise the total volume`,
        `5% dextrose as the background infusion`,
      ],
      correctAnswer: 0,
      explanation: `Current consensus, influenced by the RELIEF trial, aims for a near-zero to modestly positive balance with balanced crystalloid and additional fluid for losses and need. RELIEF found more acute kidney injury and wound infection with a strictly restrictive regimen. The old practice of replacing large third-space losses caused overload and complications. Colloids have no proven advantage. Dextrose is hypotonic and inappropriate as an intraoperative background fluid.`,
    },
    {
      id: 'q25',
      question: `On the second day after an emergency laparotomy, a 52-year-old woman on a general ward has a potassium of 2.8 mmol/L. Her ECG shows flattened T waves and U waves without arrhythmia, and she has a peripheral cannula. Her urine output is normal. Which prescription is safest and most appropriate?`,
      options: [
        `20 mmol of potassium chloride as an undiluted intravenous injection over 5 minutes`,
        `40 mmol of potassium chloride in 100 mL of saline over 30 minutes peripherally`,
        `40 mmol of potassium chloride in 1 L of 0.9% saline over 4 hours, then recheck`,
        `Oral potassium 8 mmol once daily`,
        `80 mmol of potassium chloride in 500 mL over 1 hour`,
      ],
      correctAnswer: 2,
      explanation: `On a general ward with a peripheral line, potassium should not usually exceed about 40 mmol/L or 10 mmol/h; 40 mmol in 1 L over 4 hours meets both, followed by a repeat level and a magnesium check. Undiluted bolus potassium can cause cardiac arrest and must never be given. Both 40 mmol over 30 minutes and 80 mmol over 1 hour are far too fast and concentrated for a peripheral line. A small daily oral dose is inadequate for this deficit.`,
    },
  ],
};

export default article;
