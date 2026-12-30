import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Fluid and Electrolyte Management in the Surgical Patient`,

  overview: `Intravenous fluid is the drug that house officers prescribe more often than any other, and it is the drug they are taught least about. Every surgical patient who cannot eat or drink, who is bleeding, vomiting, burnt, septic or simply fasted for theatre depends on a fluid prescription written by the most junior doctor on the team, usually late in the day and often without a recent examination. Too little fluid causes hypoperfusion, acute kidney injury, ileus and anastomotic failure. Too much causes tissue oedema, pulmonary congestion, delayed return of gut function, wound breakdown and dilutional hyponatraemia. The wrong fluid causes hyponatraemic encephalopathy in children and young women, hyperchloraemic acidosis, hyperglycaemia and potassium disorders that can stop the heart.

This lecture treats fluid as a prescription drug with an indication, a dose, a route, a duration and side effects. It starts with the physiology of the body water compartments and the surgical stress response, because a prescriber who understands where a litre of fluid goes will rarely make a dangerous error. It then works through the composition of the fluids available on a Nigerian ward, a structured approach to assessing volume status, the NICE "5 Rs" framework (resuscitation, routine maintenance, replacement, redistribution and reassessment), and resuscitation in haemorrhage, sepsis and burns. The second half deals with the electrolyte disorders that house officers must recognise and treat safely at night: sodium, potassium, calcium, magnesium and phosphate, followed by the acid–base consequences of fluid therapy. It closes with children, the elderly, pregnancy, organ failure, the complications of fluid therapy and practice where laboratory results take a day and the only fluids in the store are normal saline, Ringer's lactate and dextrose saline.

The aim is that by the end of your first year you can walk to any bedside, decide whether the patient needs fluid at all, choose the right fluid and volume, write an unambiguous prescription, and know exactly when to look again.`,

  learningObjectives: [
    `Describe the body fluid compartments, the forces that move water and sodium between them, and predict where an infused litre of each common fluid will distribute`,
    `Explain how the metabolic stress response to surgery alters water, sodium and potassium handling in the first 24–72 hours after operation`,
    `Assess volume status clinically and with laboratory tests, and recognise the limits of each sign in the elderly, children and pregnancy`,
    `Apply the 5 Rs framework to write safe maintenance, replacement and resuscitation prescriptions for adults and children, including burns resuscitation`,
    `Diagnose and manage hyponatraemia, hypernatraemia, hypokalaemia and hyperkalaemia, including the emergency treatment of life-threatening presentations and safe correction rates`,
    `Recognise and treat disorders of calcium, magnesium and phosphate, including refeeding syndrome`,
    `Interpret common acid–base consequences of fluid therapy and gastrointestinal losses, such as hyperchloraemic acidosis and hypochloraemic alkalosis`,
    `Adapt fluid and electrolyte practice to resource-limited settings without compromising safety`,
  ],

  sections: [
    {
      title: `Why Fluid Prescribing Matters`,
      content: `Intravenous fluid therapy is one of the commonest interventions in hospital, and in surgical wards almost every patient receives it at some point. It is also one of the commonest sources of avoidable harm. The UK National Confidential Enquiry into Perioperative Deaths (NCEPOD) highlighted fluid imbalance as a contributor to deaths after surgery in its 1999 report on the extremes of age, and the NICE guideline on intravenous fluids in adults (CG174) was written because complications of inappropriate fluid prescribing were judged to be common, under-recognised and largely preventable.

The people who write most fluid prescriptions are the least experienced. Lobo and colleagues surveyed house officers and found that many could not state the sodium content of 0.9% saline or the daily sodium requirement of an adult, and that postoperative patients were frequently given several litres of sodium and water more than they needed. Similar gaps are found wherever junior doctors are asked, and there is no reason to believe that our own wards are different.

In West African surgical practice the stakes are, if anything, higher. Patients often present late, after days of vomiting from intestinal obstruction, peritonitis from typhoid perforation, or burns treated at home before arrival. Many are already dehydrated, hypokalaemic or in acute kidney injury when first seen. Laboratory results may take many hours, electrolyte analysers may be unavailable at night, and the choice of fluids in the ward store is limited. Clinical judgement, careful charting and a disciplined prescribing routine therefore carry more weight here than in a hospital with point-of-care blood gas machines on every ward.`,
      subsections: [
        {
          title: `Fluid as a Drug`,
          content: `Think of every bag of fluid as you would think of an antibiotic. Before prescribing, answer five questions:

1. Does this patient need intravenous fluid at all, or can they drink or be fed enterally?
2. What is the indication: resuscitation, maintenance, replacement of ongoing losses, or correction of an electrolyte disorder?
3. Which fluid, with what sodium, potassium and glucose content, suits that indication?
4. What volume and rate, calculated for this patient's weight, age and comorbidity?
5. When and how will the response be reassessed, and who will do it?

A prescription that cannot answer these questions is a guess. "IVF 3 L/24 h" written for every patient regardless of weight, losses or electrolytes is the single most common unsafe fluid prescription on surgical wards.`,
        },
        {
          title: `Patterns of Harm`,
          content: `The harms of fluid therapy fall into recognisable patterns, and most can be prevented by the habits taught in this lecture.

| Error | Typical scenario | Consequence |
|---|---|---|
| Too little | Fasted patient with vomiting given only "keep vein open" fluid | Hypovolaemia, acute kidney injury, ileus |
| Too much | Elderly patient given 3 L/day of saline for several days | Oedema, pulmonary congestion, delayed gut recovery, wound breakdown |
| Wrong sodium content | Large volumes of 5% dextrose or 0.18% saline after surgery | Acute hyponatraemia, cerebral oedema, seizures |
| Wrong chloride load | Several litres of 0.9% saline | Hyperchloraemic metabolic acidosis |
| Potassium errors | Undiluted KCl bolus or no potassium for days | Cardiac arrest, ileus, arrhythmia |
| Wrong patient group | Adult regimen used in a child or a frail elderly patient | Overload or hyponatraemic encephalopathy |
| No reassessment | Same prescription renewed for several days | Cumulative positive balance, unrecognised electrolyte drift |`,
        },
      ],
    },
    {
      title: `Body Fluid Compartments and Physiology`,
      content: `Water makes up about 60% of body weight in an adult man, about 50–55% in an adult woman (who has proportionally more fat, which contains little water), 70–80% in a term neonate, and less than 50% in the elderly. Fat is relatively dry tissue, so obese patients have a lower proportion of water than lean patients of the same weight.

Total body water is divided by cell membranes into the intracellular fluid (about two thirds) and the extracellular fluid (about one third). The extracellular fluid is further divided by the capillary wall into interstitial fluid (about three quarters of the extracellular fluid) and plasma (about one quarter). A small transcellular compartment includes cerebrospinal, pleural, peritoneal and synovial fluid and the gut lumen contents.

| Compartment | Fraction | Volume in a 70 kg man | Main cation | Main anions |
|---|---|---|---|---|
| Total body water | 60% of body weight | about 42 L | — | — |
| Intracellular fluid | two thirds of body water | about 28 L | Potassium (about 150 mmol/L) | Phosphate, proteins |
| Extracellular fluid | one third of body water | about 14 L | Sodium (about 140 mmol/L) | Chloride, bicarbonate |
| Interstitial fluid | three quarters of ECF | about 10.5 L | Sodium | Chloride, bicarbonate |
| Plasma | one quarter of ECF | about 3.5 L | Sodium | Chloride, bicarbonate, albumin |

Blood volume is about 70 mL/kg in an adult, 80 mL/kg in a child and 85–90 mL/kg in a neonate. In a 70 kg adult this is roughly 5 L, of which 3.5 L is plasma. Pregnancy increases plasma volume by 40–50% by the third trimester.`,
      subsections: [
        {
          title: `Osmolality and Tonicity`,
          content: `Water crosses cell membranes freely through aquaporins, so water moves until osmolality is equal inside and outside cells. Plasma osmolality is normally 275–295 mOsm/kg and can be estimated as:

**Calculated osmolality = 2 × sodium + glucose + urea** (all in mmol/L).

Sodium and its accompanying anions account for nearly all of the effective osmolality of the extracellular fluid, which is why the plasma sodium concentration is really a measure of the ratio of body sodium to body water. A low sodium almost always means relatively too much water, not too little sodium.

Tonicity is the effective osmolality: the part generated by solutes that do not cross cell membranes freely. Urea crosses membranes and so contributes to osmolality but not to tonicity. Glucose behaves as an effective osmole when insulin is lacking, which is why severe hyperglycaemia draws water out of cells and lowers the measured sodium.

A fluid's tonicity in the bag is not the same as its tonicity in the body. 5% dextrose is roughly isotonic in the bag (about 278 mOsm/L), so it does not haemolyse red cells, but once the glucose is taken up and metabolised it is pure water, and in the body it behaves as a severely hypotonic fluid.`,
        },
        {
          title: `Starling Forces and the Glycocalyx`,
          content: `Movement of fluid across the capillary wall depends on the balance between hydrostatic pressure, which pushes fluid out, and the oncotic pressure of plasma proteins, chiefly albumin, which holds fluid in. The classical Starling model predicted filtration at the arterial end of the capillary and reabsorption at the venous end.

The revised Starling principle, developed over the last two decades, recognises that the endothelium is lined by the **endothelial glycocalyx**, a gel layer of proteoglycans and glycoproteins. The oncotic gradient that matters is the one across the glycocalyx, not between plasma and the bulk interstitium. In most tissues there is little or no venous reabsorption at steady state; filtered fluid returns to the circulation mainly through lymphatics.

These insights have three practical consequences:

- Infused colloids do not "pull" oedema fluid back into the circulation in the way older teaching suggested.
- Damage to the glycocalyx by sepsis, major surgery, ischaemia–reperfusion, hyperglycaemia and rapid hypervolaemia increases capillary leak, so a greater fraction of any infused fluid ends up in the tissues.
- Lymphatic drainage is a limited outflow, and once it is overwhelmed, interstitial oedema accumulates in the gut wall, lungs and wounds.`,
        },
        {
          title: `Regulation of Water and Sodium`,
          content: `The body defends two separate variables: osmolality, by adjusting water, and effective circulating volume, by adjusting sodium.

| System | Stimulus | Effect |
|---|---|---|
| Antidiuretic hormone (ADH, vasopressin) | Rising osmolality (very sensitive), falling volume or pressure, pain, nausea, opioids, stress | Inserts aquaporin 2 into collecting ducts, retaining free water |
| Thirst | Rising osmolality, hypovolaemia, angiotensin II | Increases water intake; impaired in the elderly and unavailable to the fasted or sedated |
| Renin–angiotensin–aldosterone | Low renal perfusion, sympathetic activity, low sodium delivery | Aldosterone retains sodium and excretes potassium and hydrogen ions in the distal nephron |
| Atrial natriuretic peptide | Atrial stretch from volume expansion | Promotes sodium excretion |
| Sympathetic nervous system | Hypovolaemia, pain, stress | Vasoconstriction, renin release, sodium retention |

When volume falls sharply, the body sacrifices osmolality to protect volume: ADH is released even when plasma is dilute. This non-osmotic ADH release is the reason why surgical, septic and hypovolaemic patients retain water and become hyponatraemic when given hypotonic fluids.`,
        },
      ],
    },
    {
      title: `The Stress Response and Perioperative Fluid Shifts`,
      content: `Surgery, trauma, burns and sepsis trigger a neuroendocrine and inflammatory response that changes the way the body handles water and electrolytes for several days. The magnitude of the response is roughly proportional to the size of the injury: it is modest after a hernia repair, considerable after a laparotomy, and profound after major burns or polytrauma.

The key endocrine changes are a rise in ADH, activation of the renin–angiotensin–aldosterone system, a rise in cortisol, catecholamines and glucagon, and relative insulin resistance. Cytokines such as interleukin 6 drive the acute phase response and contribute to capillary leak.

The net effect for the fluid prescriber in the first 24–72 hours after a major operation is:

- **Water retention.** ADH levels remain high, so the patient cannot excrete a free water load. Urine output often falls to 0.5 mL/kg/h or less even when the patient is well filled.
- **Sodium retention.** Aldosterone reduces urinary sodium excretion, so any sodium given is largely retained and expands the extracellular fluid.
- **Potassium loss.** Aldosterone and tissue catabolism increase urinary potassium loss, although potassium released from damaged cells may initially raise the plasma level.
- **Hyperglycaemia.** Insulin resistance and catecholamines raise blood glucose, which is worsened by dextrose infusions.
- **Increased capillary permeability.** Albumin and fluid leak into the interstitium, the plasma albumin falls, and the patient gains weight.

As the patient recovers, usually from the second to fifth postoperative day, the retained fluid is mobilised and a spontaneous diuresis occurs. This is a sign of recovery and should not be chased with extra fluid.`,
      subsections: [
        {
          title: `Postoperative Oliguria`,
          content: `A urine output of 0.3–0.5 mL/kg/h in the first night after major surgery is common and is often a normal response to ADH and aldosterone rather than a sign of hypovolaemia. Reflexly giving bolus after bolus to "make urine" in a well-perfused patient produces oedema without protecting the kidney.

Before giving fluid for low urine output, check:

- Is the catheter patent? Flush it or palpate for a full bladder; a blocked catheter is the commonest cause of sudden anuria.
- Are there signs of hypoperfusion: tachycardia, hypotension, cool peripheries, prolonged capillary refill, confusion, rising lactate?
- What is the cumulative balance since the start of surgery, including losses and blood?
- Is there a surgical cause: bleeding, an abdominal compartment syndrome, a leak, or sepsis?
- Is there a renal cause: nephrotoxic drugs (NSAIDs, aminoglycosides, contrast), obstruction?

If there are signs of hypovolaemia, a fluid challenge is appropriate. If the patient is warm, well perfused and haemodynamically normal, it is usually safer to watch the trend over the next few hours and review again.`,
        },
        {
          title: `The Third Space Revisited`,
          content: `Older teaching held that major surgery caused large volumes of fluid to disappear into a non-functional "third space" and that this had to be replaced with several litres of extra crystalloid. Tracer studies have not confirmed a large fixed third space loss, and much of the oedema seen after surgery is now understood to be the product of the fluid we infuse together with endothelial injury.

What remains true is that fluid genuinely collects in some places: in obstructed bowel and its lumen, in the peritoneal cavity with peritonitis or ascites, in burnt and crushed tissue, and in the retroperitoneum with pancreatitis. These collections are lost from the circulation and must be replaced, but the volume should be judged from the patient's response, not from a fixed formula.`,
        },
        {
          title: `Restrictive, Liberal and Goal-Directed Fluid`,
          content: `Trials of perioperative fluid strategy have swung between two concerns. Brandstrup and colleagues showed in 2003 that a restrictive regimen reduced complications after colorectal surgery compared with a traditional liberal one, and enhanced recovery programmes adopted "zero balance" approaches. The RELIEF trial (Myles and colleagues, 2018) then randomised about 3,000 patients having major abdominal surgery and found no difference in disability-free survival between restrictive and moderately liberal regimens, but a higher rate of acute kidney injury in the restrictive group.

The practical message is moderation. Aim for a near-zero balance after the patient has been adequately resuscitated, avoid both large positive balances and hypovolaemia, and individualise. Goal-directed therapy using cardiac output monitoring is used in some centres for high-risk patients, but most of our wards must rely on careful clinical assessment.`,
        },
      ],
    },
    {
      title: `Daily Requirements, the 5 Rs and Prescribing`,
      content: `The NICE adult guideline (CG174) organises fluid prescribing into five steps, often remembered as the **5 Rs**:

1. Resuscitation: restore circulating volume in a patient who is hypovolaemic.
2. Routine maintenance: provide the normal daily needs of a patient who cannot take enough orally or enterally.
3. Replacement: replace existing deficits and ongoing abnormal losses, such as nasogastric aspirate, stoma or fistula output and drain losses.
4. Redistribution: recognise fluid that has moved within the body, such as oedema, sepsis-related leak, ascites and gut wall oedema, and complex problems such as cardiac, renal and liver failure.
5. Reassessment: review the patient, the fluid balance and the electrolytes regularly, and stop intravenous fluid as soon as it is no longer needed.

The routine maintenance needs of a stable adult, as recommended by NICE, are:

| Requirement | Per kg per day | For a 70 kg adult per day |
|---|---|---|
| Water | 25–30 mL/kg | 1,750–2,100 mL |
| Sodium | about 1 mmol/kg | about 70 mmol |
| Potassium | about 1 mmol/kg | about 70 mmol |
| Chloride | about 1 mmol/kg | about 70 mmol |
| Glucose | 50–100 g/day in total | 50–100 g (limits starvation ketosis; it is not nutrition) |

For patients who are obese, use ideal body weight rather than actual weight; fluid requirements rarely exceed 3 L/day for anyone. For patients who are older or frail, have renal impairment or cardiac failure, or are malnourished and at risk of refeeding syndrome, NICE suggests prescribing at the lower end, 20–25 mL/kg/day.`,
      subsections: [
        {
          title: `Insensible and Sensible Losses`,
          content: `A healthy adult loses about 500–1,000 mL/day of water through the skin and respiratory tract without noticing it. These insensible losses rise with fever (by roughly 10–15% for every degree Celsius above normal), with a high ambient temperature, with tachypnoea, and with large open wounds or burns. In a hot, unairconditioned ward in the dry season they may be considerably greater than textbook values.

Urine output is usually the largest sensible loss. A minimum urine volume of roughly 500 mL/day is needed to excrete the daily solute load in a person with normally concentrating kidneys, and a normal adult passes 1–2 L/day.`,
        },
        {
          title: `Ongoing Abnormal Losses`,
          content: `Gastrointestinal secretions are large in volume and differ greatly in composition. The table gives approximate values (in mmol/L) for guidance; when losses are large and prolonged, measure them or check plasma electrolytes frequently.

| Source | Typical daily volume | Sodium | Potassium | Chloride | Bicarbonate |
|---|---|---|---|---|---|
| Gastric (vomiting, NG aspirate) | 1.5–2.5 L | 20–60 | 10–15 | 100–140 | 0 |
| Bile | 0.5–1 L | about 145 | about 5 | about 105 | about 30 |
| Pancreatic juice | 1–1.5 L | 125–140 | about 8 | about 55 | about 85 |
| Small bowel and fresh ileostomy | 1.5–3 L | about 140 | about 5 | 125–135 | 10–30 |
| Diarrhoea or colostomy | variable | 30–140 | 30–70 | variable | 20–80 |
| Sweat | variable | 20–70 | 5–10 | 20–70 | 0 |

Several practical rules follow. Gastric losses are rich in chloride and hydrogen ion and cause a hypochloraemic, hypokalaemic metabolic alkalosis. Small bowel, biliary and pancreatic losses are close to plasma in sodium and are best replaced with 0.9% saline or a balanced crystalloid, millilitre for millilitre, with added potassium. Diarrhoea is relatively rich in potassium and bicarbonate, so it causes hypokalaemia with metabolic acidosis.`,
        },
        {
          title: `Worked Examples in Adults`,
          content: `**A fasted 70 kg adult with no losses.** Needs about 2 L of water, 70 mmol of sodium, 70 mmol of potassium and 50–100 g of glucose. One reasonable regimen is 2 L of 0.18% saline with 4% glucose, each litre containing 20–27 mmol of potassium chloride, which gives 60 mmol of sodium, 40–54 mmol of potassium and 80 g of glucose. An alternative, increasingly preferred because of the risk of hyponatraemia, is 1 L of balanced crystalloid plus 1 L of 5% dextrose with potassium added to each, with the plasma sodium checked daily.

**The same patient with 1.5 L/day of nasogastric aspirate.** Add the losses on top of maintenance: about 1.5 L of 0.9% saline with 20 mmol/L of potassium chloride, adjusted to plasma electrolytes, giving a total of about 3.5 L in 24 hours.

**A 45 kg frail woman with heart failure.** Maintenance at 20–25 mL/kg/day is about 0.9–1.1 L, with sodium and potassium about 1 mmol/kg/day, reviewed daily, with early return to oral intake as the main goal.

None of these regimens should run unchanged for more than 24 hours without review of the patient, the chart and the electrolytes.`,
        },
        {
          title: `A Daily Prescribing Routine`,
          content: `Once resuscitation is complete, the prescription has two components: routine maintenance and replacement of ongoing losses. Write them separately so that each can be adjusted independently.

A safe daily routine for the house officer is:

1. Review the patient at the bedside: perfusion, oedema, chest, abdomen, wounds and drains.
2. Read the observation chart, the 24-hour and cumulative fluid balance, and the daily weight.
3. Check the most recent urea, creatinine and electrolytes; request them daily while the patient is on intravenous fluids, more often if abnormal or losses are large.
4. Decide whether the patient can now drink or be fed enterally; if so, reduce or stop intravenous fluid.
5. Calculate maintenance from weight and comorbidity, add measured ongoing losses, and subtract oral, enteral and drug infusion volumes.
6. Choose fluids and additives based on electrolytes and the type of loss.
7. Write the prescription clearly for a defined period (usually no more than 24 hours) with a named review time.`,
        },
        {
          title: `Writing an Unambiguous Prescription`,
          content: `Every line of a fluid prescription must state:

- The fluid by its full name (for example "sodium chloride 0.9%", not "NS" or "saline").
- Any additive with its dose in mmol, preferably as a premixed bag (for example "sodium chloride 0.9% with potassium chloride 20 mmol in 1 L").
- The volume and the rate in mL/h, or the duration.
- The route and the line (peripheral or central).
- The start time, your name, signature and contact.

Avoid open-ended entries such as "continue IV fluids" or "IVF 1 L 8 hourly" without composition. Remember that drug infusions, antibiotic diluents, flushes and enteral feed contribute water and sodium; in small or frail patients these can amount to a litre or more per day and must be counted.`,
        },
        {
          title: `A Postoperative Day-by-Day Plan`,
          content: `| Period | Physiology | Practical approach |
|---|---|---|
| Day of surgery | Anaesthetic vasodilatation, blood loss, stress response begins | Replace measured losses; avoid large positive balance; check haemoglobin if significant bleeding |
| First postoperative night | High ADH and aldosterone, oliguria common | Maintenance at the lower end; bolus only for signs of hypoperfusion; avoid hypotonic excess |
| Days 1–2 | Sodium and water retention continue; potassium losses rise | Daily electrolytes; add potassium once urine output is adequate; start oral fluids early in line with enhanced recovery |
| Days 2–5 | Mobilisation of retained fluid, diuresis | Reduce intravenous fluid as oral intake rises; do not chase the diuresis; watch potassium and magnesium |
| Complications at any stage | Ileus, leak, sepsis, bleeding | Reassess from first principles; replace losses; escalate early |

Enhanced recovery after surgery (ERAS) programmes encourage drinking clear fluids up to two hours before anaesthesia, carbohydrate loading, avoidance of routine nasogastric tubes, early oral intake after surgery, and stopping intravenous fluids as early as possible, often on the first postoperative day.`,
        },
        {
          title: `Replacing Specific Losses`,
          content: `- **Nasogastric aspirate or vomiting.** Replace with 0.9% saline with 20 mmol/L of potassium chloride, millilitre for millilitre, guided by plasma chloride and potassium.
- **High-output stoma or fistula.** Replace with 0.9% saline or balanced crystalloid with potassium. Restrict hypotonic oral fluids (water, tea, soft drinks), which increase stoma output and sodium loss, and give an oral rehydration solution with a sodium content of at least 90 mmol/L, such as the St Mark's solution. Check magnesium regularly.
- **Diarrhoea.** Balanced crystalloid with potassium; oral rehydration salts where the patient can drink.
- **Drain losses.** Serous losses are replaced with crystalloid; blood with blood; large chylous or pancreatic losses need specialist input.
- **Polyuria.** In the diuretic phase of acute kidney injury or after relief of urinary obstruction, matching the urine output millilitre for millilitre can perpetuate the diuresis; replace a proportion and check electrolytes frequently.`,
        },
      ],
    },
    {
      title: `Intravenous Fluids: Composition and Choice`,
      content: `Know the composition of every fluid on your ward as well as you know the dose of paracetamol. The values below are approximate and vary slightly by manufacturer.

| Fluid | Sodium | Potassium | Chloride | Other | Osmolarity (mOsm/L) |
|---|---|---|---|---|---|
| Plasma (normal) | 135–145 | 3.5–5.0 | 95–105 | Bicarbonate 22–29 | 275–295 |
| 0.9% sodium chloride | 154 | 0 | 154 | pH about 5.5 | 308 |
| Hartmann's solution | 131 | 5 | 111 | Calcium 2, lactate 29 | about 278 |
| Ringer's lactate | 130 | 4 | 109 | Calcium 1.5, lactate 28 | about 273 |
| Plasma-Lyte 148 | 140 | 5 | 98 | Magnesium 1.5, acetate 27, gluconate 23 | about 294 |
| 5% dextrose | 0 | 0 | 0 | Glucose 50 g/L | about 278 |
| 10% dextrose | 0 | 0 | 0 | Glucose 100 g/L | about 555 |
| 0.18% saline with 4% glucose | 30 | 0 | 30 | Glucose 40 g/L | about 284 |
| 0.45% saline with 5% glucose | 77 | 0 | 77 | Glucose 50 g/L | about 432 |
| 0.9% saline with 5% glucose | 154 | 0 | 154 | Glucose 50 g/L | about 586 |
| Succinylated gelatin 4% | 154 | 0 | 120 | Gelatin 40 g/L | about 274 |
| Human albumin 4–5% | about 140 | low | variable | Albumin 40–50 g/L | about 300 |

All concentrations are in mmol/L. In Nigerian practice "dextrose saline" usually means 4.3% dextrose with 0.18% saline, which contains only 30 mmol/L of sodium.`,
      subsections: [
        {
          title: `Where Does a Litre Go?`,
          content: `Because sodium is confined to the extracellular fluid and water distributes across all compartments, the effect of a litre on plasma volume can be predicted from its sodium content.

| Fluid infused (1 L) | Distribution | Approximate gain in plasma volume |
|---|---|---|
| 0.9% saline or balanced crystalloid | Extracellular fluid only | about 200–250 mL |
| 5% dextrose | Total body water | about 70–80 mL |
| 0.18% saline with 4% glucose | Mostly total body water | about 100 mL |
| Colloid (gelatin, albumin 5%) | Initially plasma | 500–800 mL early, less with capillary leak |
| Whole blood | Plasma and red cells | nearly all, while bleeding is controlled |

These are textbook approximations for a patient with an intact endothelium. In sepsis or after major surgery, less stays in the vessels; in hypovolaemia, crystalloid is retained in the circulation for longer than in normovolaemia. The key lesson stands: dextrose and hypotonic fluids are never resuscitation fluids.`,
        },
        {
          title: `Crystalloids: Saline Versus Balanced`,
          content: `0.9% saline contains 154 mmol/L of chloride, about 50% more than plasma. Large volumes cause a hyperchloraemic metabolic acidosis, renal vasoconstriction and reduced glomerular filtration in experimental studies. Balanced crystalloids such as Hartmann's, Ringer's lactate and Plasma-Lyte have a lower chloride content and contain a buffer (lactate, acetate or gluconate) that is metabolised to bicarbonate.

Large pragmatic trials have compared the two. In the SMART trial (Semler and colleagues, 2018) in about 15,800 critically ill adults, balanced crystalloids were associated with a small reduction in the composite of death, new renal replacement therapy or persistent renal dysfunction. Two later large trials in intensive care, BaSICS (2021) and PLUS (2022), found no significant difference in mortality. The Surviving Sepsis Campaign (2021) suggests balanced crystalloids over saline. NICE CG174 accepts any crystalloid with sodium 130–154 mmol/L for resuscitation but warns that large volumes of 0.9% saline cause hyperchloraemic acidosis. In practice, balanced crystalloids are a sensible default for large volumes, and saline is safe in moderate volumes.

Specific situations favour one or the other:

- **0.9% saline** is preferred in traumatic brain injury and other states where hypotonic fluid could worsen cerebral oedema (Ringer's lactate is slightly hypotonic), and for replacing gastric losses with hypochloraemic alkalosis.
- **Balanced crystalloids** are preferred for large-volume resuscitation in sepsis, burns and trauma, and in diabetic ketoacidosis many units now use them once resuscitation is under way.
- The potassium in Hartmann's (5 mmol/L) does not usually raise plasma potassium, even in renal impairment, because the fluid's potassium is close to plasma and saline-induced acidosis itself shifts potassium out of cells.
- The lactate in Hartmann's is metabolised by the liver; infusion raises plasma lactate only slightly unless there is severe liver failure, and it does not cause lactic acidosis.`,
        },
        {
          title: `Dextrose-Containing Fluids`,
          content: `5% dextrose provides water and a small amount of energy (about 170 kcal/L). It is used to provide free water in hypernatraemia, as part of maintenance regimens, and as a carrier for drugs. 10% and higher concentrations treat or prevent hypoglycaemia, for example in diabetic patients on insulin infusions, neonates and patients with liver failure.

Hypotonic maintenance fluids (5% dextrose, 0.18% saline with 4% glucose) are the commonest cause of acute hospital-acquired hyponatraemia, because the postoperative patient cannot excrete free water. They must be used in modest volumes, never for resuscitation or replacement, and with daily sodium monitoring. In children, NICE now recommends isotonic maintenance fluids.

Glucose is not nutrition. 3 L of 5% dextrose provides only about 500 kcal and no protein. A patient who will not eat for more than about five to seven days needs a proper plan for enteral or parenteral nutrition.`,
        },
        {
          title: `Colloids and Blood Products`,
          content: `Colloids contain large molecules that are retained in the circulation for longer than crystalloid. They include albumin, gelatins and hydroxyethyl starch (HES). The evidence on colloids is one of the clearest lessons in modern fluid therapy:

- The **SAFE** trial (2004) compared 4% albumin with saline in about 7,000 ICU patients and found no difference in mortality; a later analysis found increased mortality with albumin in traumatic brain injury.
- The **6S** trial (2012) found that HES 130/0.42 increased mortality and renal replacement therapy compared with Ringer's acetate in severe sepsis, and the **CHEST** trial (2012) found more renal replacement therapy with HES than saline.
- European regulators restricted and then suspended HES licences because of the risk of kidney injury, bleeding and death.

Colloids therefore have few indications in the general surgical ward. Gelatins are sometimes used for short-term volume expansion during anaesthesia; albumin has specific roles in large-volume paracentesis and some hepatology and burns protocols. Bleeding patients need blood, not colloid. Fresh frozen plasma is a coagulation product, not a volume expander.`,
        },
      ],
    },
    {
      title: `Assessing Volume Status`,
      content: `No single sign reliably measures intravascular volume. Assessment combines the history, examination, charts, laboratory tests and the patient's response to a fluid challenge. Always look at the patient: the fluid chart is a record of what was written, not necessarily what happened.

**History.** Duration of fasting, vomiting, diarrhoea, stoma output, bleeding, drains, burns, fever, thirst, dizziness on standing, urine volume and colour, and drugs (diuretics, ACE inhibitors, laxatives). Previous cardiac, renal or liver disease changes what is safe.

**Examination.** Heart rate, blood pressure and postural change, respiratory rate, capillary refill time (normal under 2–3 seconds, measured centrally on the sternum or a finger held at heart level), peripheral temperature, conscious level, mucous membranes, skin turgor, jugular venous pressure, oedema (sacral in bed-bound patients), lung bases and the abdomen.

**Charts.** Trends matter more than single values: the observation chart, the 24-hour and cumulative fluid balance, hourly urine output in catheterised patients, drain outputs and daily weight.`,
      subsections: [
        {
          title: `Clinical Grading of Dehydration`,
          content: `The degree of dehydration is traditionally estimated as a percentage of body weight lost. These grades are approximate, overlap with each other and are less reliable in the elderly, in malnutrition and in obesity.

| Feature | Mild (about 5%) | Moderate (about 10%) | Severe (15% or more) |
|---|---|---|---|
| Thirst and mucosa | Thirsty, dry mouth | Very dry mucosa | Parched; may be unable to drink |
| Heart rate | Normal | Increased | Marked tachycardia, weak pulse |
| Blood pressure | Normal | Postural drop | Hypotension, shock |
| Capillary refill | Normal | Prolonged | Markedly prolonged, cold peripheries |
| Skin turgor | Normal | Reduced | Very reduced |
| Urine output | Reduced, concentrated | Oliguria | Anuria |
| Mental state | Alert | Restless or lethargic | Confused, drowsy, comatose |

Skin turgor is unreliable in the elderly, whose skin has lost elasticity, and in malnourished children. Sunken eyes and a sunken fontanelle are useful in infants. A tachycardia may be absent in patients on beta blockers, and hypotension is a late sign in young adults and in children, who maintain blood pressure until they decompensate abruptly.`,
        },
        {
          title: `Laboratory Interpretation`,
          content: `| Test | Finding | Interpretation |
|---|---|---|
| Urea and creatinine | Urea rising out of proportion to creatinine | Suggests hypovolaemia (prerenal state); also upper gastrointestinal bleeding, high protein intake, steroids, catabolism |
| Creatinine | Rise of 26.5 micromol/L or more within 48 hours, 1.5 times baseline within 7 days, or urine under 0.5 mL/kg/h for 6 hours | Acute kidney injury (KDIGO criteria); look for prerenal, renal and postrenal causes |
| Sodium | Low or high | Reflects water balance relative to sodium, not volume status by itself |
| Potassium | Low or high | Losses, shifts, renal function, drugs |
| Bicarbonate and chloride | Low bicarbonate with high chloride | Hyperchloraemic acidosis from saline or diarrhoea |
| Lactate | Above 2 mmol/L | Hypoperfusion until proved otherwise; trend after resuscitation is more useful than a single value |
| Haemoglobin or haematocrit | Rising | Haemoconcentration from plasma loss (burns, dehydration) |
| Haemoglobin | Falling | Bleeding or dilution; early after acute haemorrhage it may be normal |
| Urine sodium | Under 20 mmol/L | Avid renal sodium retention, consistent with hypovolaemia, if no diuretics |
| Urine osmolality | High (over 500 mOsm/kg) | Concentrated urine, consistent with ADH action |
| Albumin | Low | Marker of inflammation and capillary leak more than nutrition or volume |

A normal haemoglobin immediately after major haemorrhage is falsely reassuring, because the remaining blood has not yet been diluted by interstitial fluid or infused crystalloid.`,
        },
        {
          title: `Fluid Challenge and Responsiveness`,
          content: `A fluid challenge tests whether the heart is on the steep part of its Starling curve, that is, whether more preload will increase cardiac output. It is both a diagnostic and a therapeutic manoeuvre.

1. Define what you are trying to improve (for example heart rate, blood pressure, capillary refill, urine output or lactate) and what would make you stop (crackles, rising respiratory rate, falling oxygen saturation, raised JVP).
2. Give a defined volume quickly: in adults NICE recommends 500 mL of a crystalloid containing 130–154 mmol/L of sodium over less than 15 minutes.
3. Reassess immediately and record the response.
4. Repeat if the patient responds and is still hypovolaemic, up to about 2,000 mL in total, then seek expert help if more seems to be needed.

The passive leg raise, which returns about 300 mL of blood from the legs to the central circulation, is a useful reversible test in patients who cannot safely receive a challenge. A patient who does not respond to fluid needs a different explanation and treatment, not more fluid.`,
        },
        {
          title: `The Fluid Balance Chart and Daily Weight`,
          content: `A fluid balance chart is only as good as its entries. Every input (intravenous, oral, enteral feed, drug infusions and flushes) and every output (urine, vomit, nasogastric aspirate, drains, stoma, estimated wound and insensible losses) must be recorded and totalled at least once per 24 hours, with a running cumulative balance.

Daily weighing on the same scale, at the same time, in similar clothing is the most reliable bedside measure of total body water change: an acute change of 1 kg in weight corresponds to about 1 L of fluid. Weight does not tell you where the fluid is; a patient can be oedematous and intravascularly depleted at the same time.`,
        },
      ],
    },
    {
      title: `Fluid Resuscitation`,
      content: `Resuscitation fluid aims to restore tissue perfusion in a hypovolaemic patient. It is given quickly, in boluses, with reassessment after each, and stopped when perfusion is restored or when further fluid is no longer helping.

The NICE adult algorithm can be summarised as follows:

1. Assess the patient using an ABCDE approach and identify the cause of deficit.
2. If the patient needs fluid resuscitation, give a 500 mL bolus of crystalloid containing sodium in the range 130–154 mmol/L over less than 15 minutes.
3. Reassess using ABCDE, heart rate, blood pressure, capillary refill, respiratory rate, JVP, urine output, lactate and conscious level.
4. If the patient still needs fluid, give a further 250–500 mL bolus and reassess.
5. After 2,000 mL, or earlier if the patient is not responding, seek expert help from a senior, the critical care outreach team or an anaesthetist.
6. Once resuscitated, move to maintenance and replacement planning; do not let resuscitation rates run on by default.

Signs of shock that do not respond to fluid suggest ongoing bleeding, sepsis needing vasopressors, cardiogenic shock, tension pneumothorax, tamponade, or an adrenal or anaphylactic cause, all of which require a senior and a specific treatment.`,
      subsections: [
        {
          title: `Haemorrhagic Shock`,
          content: `In bleeding patients the priority is to stop the bleeding, and the fluid of choice is blood. The ATLS classification estimates the degree of haemorrhage from physiological signs:

| Parameter | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss | Up to 15% | 15–30% | 31–40% | Over 40% |
| Approximate loss in a 70 kg adult | Up to 750 mL | 750–1,500 mL | 1,500–2,000 mL | Over 2,000 mL |
| Heart rate | Normal | Normal or slightly raised | Raised | Markedly raised |
| Systolic blood pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal | Slightly anxious | Anxious or confused | Confused or lethargic |
| Base deficit | 0 to minus 2 | minus 2 to minus 6 | minus 6 to minus 10 | minus 10 or worse |

The 10th edition of ATLS advises an initial crystalloid volume of no more than 1 L in adults (20 mL/kg in children) and early transfusion when there is evidence of class III or IV haemorrhage. Large volumes of crystalloid dilute clotting factors, cause hypothermia and acidosis (the lethal triad with coagulopathy), and worsen outcome.

Damage control resuscitation principles include:

- Control the source of bleeding as early as possible, in theatre or by interventional means.
- Activate the massive transfusion protocol early, giving red cells, plasma and platelets in a balanced ratio.
- Give tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours within 3 hours of injury (CRASH-2), and in postpartum haemorrhage within 3 hours of birth (WOMAN trial).
- Accept a lower blood pressure (permissive hypotension) in penetrating trauma without head injury until bleeding is controlled; avoid this in traumatic brain injury.
- Keep the patient warm and correct ionised calcium.`,
        },
        {
          title: `Sepsis`,
          content: `Sepsis causes hypovolaemia through vasodilatation, capillary leak, reduced intake and losses. The 2021 Surviving Sepsis Campaign guidelines suggest at least 30 mL/kg of intravenous crystalloid within the first 3 hours for sepsis-induced hypoperfusion or septic shock, with balanced crystalloids preferred, and frequent reassessment. This is a weak recommendation and is not a fixed dose: the volume should be guided by the response, and the elderly and those with cardiac or renal disease may need less.

If the mean arterial pressure remains below 65 mmHg despite adequate fluid, a vasopressor (noradrenaline) is needed, which requires high dependency or intensive care. Source control (drainage of pus, resection of dead bowel, debridement of necrotising soft tissue infection) and early antibiotics are as important as fluid.`,
        },
        {
          title: `Burns Resuscitation`,
          content: `Burns of more than about 15% of total body surface area (TBSA) in adults, or about 10% in children, cause a capillary leak large enough to need formal intravenous resuscitation. Superficial (erythema only) burns are not counted.

Our unit protocol is the **ATLS 10th edition** starting rate:

**Fluid in the first 24 hours = rate × weight (kg) × %TBSA**, of Ringer's lactate or Hartmann's solution, where the rate is **2 mL** for adult thermal burns, **3 mL** for children under 14 (or 30 kg or less when the age is unknown) and **4 mL** for high-voltage electrical injury. Half is given in the first 8 hours from the time of burn (not from arrival) and half in the next 16 hours.

The historical **Parkland formula** used 4 mL × weight × %TBSA for every thermal burn. It has been replaced by ATLS 2 mL for adult thermal burns because "fluid creep" (giving much more than needed) is associated with compartment syndromes, pulmonary oedema and death.

Formulas give a starting rate only. Titrate hourly to urine output: **0.5–1 mL/kg/h in adults** and **1–1.5 mL/kg/h in children**, and 1–1.5 mL/kg/h when there is pigmenturia (myoglobin or haemoglobin) or high-voltage electrical injury, until the urine clears. Children also need maintenance fluid containing glucose in addition to the resuscitation formula, because their glycogen stores are small.

**Worked example.** A 70 kg man sustains 30% TBSA flame burns at 08:00 and arrives at 10:00. ATLS gives 2 × 70 × 30 = 4,200 mL in 24 hours. Half (2,100 mL) is due by 16:00, eight hours after the burn. Two hours have already passed, so 2,100 mL must be given over the next 6 hours, at 350 mL/h, then 2,100 mL over the following 16 hours, at about 130 mL/h, all adjusted to urine output. (The old Parkland 4 mL figure would have been double this, 8,400 mL.)`,
        },
      ],
    },
    {
      title: `Disorders of Sodium`,
      content: `The normal plasma sodium is 135–145 mmol/L. Because sodium concentration reflects the ratio of sodium to water, the first question in any sodium disorder is not "how much sodium?" but "what is happening to water?". The second question is how quickly the disorder developed, because the brain adapts to changes in osmolality over about 48 hours, and both the symptoms and the safe speed of correction depend on that adaptation.`,
      subsections: [
        {
          title: `Hyponatraemia: Definitions and Classification`,
          content: `Hyponatraemia is a plasma sodium below 135 mmol/L. It is mild at 130–134, moderate at 125–129 and profound below 125 mmol/L (European guideline, 2014). It is **acute** if documented to have developed within 48 hours and **chronic** if it is older or of unknown duration.

First exclude non-hypotonic causes:

- **Hyperglycaemia** draws water from cells and lowers sodium. Correct the sodium by adding about 2.4 mmol/L for every 5.5 mmol/L rise in glucose above normal (some sources use 1.6 mmol/L).
- **Hypertonic infusions** such as mannitol, or absorption of glycine during transurethral resection of the prostate or hysteroscopy (the TURP syndrome).
- **Pseudohyponatraemia** from severe hyperlipidaemia or hyperproteinaemia with older laboratory methods.

Then classify true hypotonic hyponatraemia by volume status:

| Volume status | Causes | Urine sodium | Treatment principle |
|---|---|---|---|
| Hypovolaemic | Vomiting, diarrhoea, fistulae, burns, diuretics (especially thiazides), cerebral salt wasting, adrenal insufficiency | Under 20–30 mmol/L with extrarenal losses; over 30 with renal losses | Restore volume with isotonic crystalloid |
| Euvolaemic | SIADH (postoperative state, pain, nausea, drugs, pneumonia, intracranial disease, malignancy), hypothyroidism, glucocorticoid deficiency, excess hypotonic intravenous fluid, primary polydipsia | Usually over 30 mmol/L | Restrict free water, treat cause |
| Hypervolaemic | Heart failure, cirrhosis, nephrotic syndrome, advanced kidney failure | Usually low unless on diuretics | Restrict water and sodium, treat underlying disease, diuretics |

The diagnosis of SIADH requires low plasma osmolality (under 275 mOsm/kg), inappropriately concentrated urine (over 100 mOsm/kg), urine sodium over 30 mmol/L on a normal salt intake, clinical euvolaemia, and normal thyroid and adrenal function, with no recent diuretics.`,
        },
        {
          title: `Postoperative Hyponatraemia`,
          content: `Postoperative patients are primed to develop acute hyponatraemia: ADH is high from pain, nausea, opioids, anaesthesia and the stress response, so free water given as 5% dextrose or 0.18% saline is retained. Premenopausal women and children are at particular risk of hyponatraemic encephalopathy, because of differences in brain-to-skull ratio and the effects of sex hormones on brain adaptation, and deaths have been reported in previously healthy young patients after routine surgery.

Symptoms of acute hyponatraemia reflect cerebral oedema:

- Moderately severe: nausea without vomiting, confusion, headache.
- Severe: vomiting, seizures, reduced consciousness (Glasgow Coma Scale 8 or less), cardiorespiratory distress, and in the worst cases brain herniation and death.

Prevention is far easier than treatment: avoid large volumes of hypotonic fluid, check sodium daily on intravenous fluids, and be wary of the young woman who is drowsy and vomiting on the first postoperative day.`,
        },
        {
          title: `Treating Hyponatraemia Safely`,
          content: `**Severe symptoms, at any sodium level.** This is an emergency. The European guideline (2014) recommends:

1. Give 150 mL of 3% hypertonic saline IV over 20 minutes.
2. Check the sodium after 20 minutes while giving a second 150 mL over 20 minutes.
3. Repeat up to twice more, aiming for a rise of 5 mmol/L in the first hour, which usually relieves symptoms.
4. Then stop hypertonic saline, keep a line open with the smallest feasible volume of 0.9% saline, treat the cause, and limit the total rise to 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent 24 hours.

In children, paediatric protocols commonly use about 2 mL/kg of 3% saline (often capped at 100 mL) over about 10 minutes, repeated if symptoms persist; doses differ between protocols, so follow your paediatric unit's guidance. Hypertonic saline should be given with senior involvement in a monitored area.

**Moderately severe symptoms.** A single 150 mL bolus of 3% saline over 20 minutes, aiming for a rise of about 5 mmol/L per 24 hours, with frequent monitoring.

**No or mild symptoms.** Treat the cause. Give isotonic crystalloid for hypovolaemia; restrict fluid (often to about 800–1,000 mL/day) for SIADH; stop thiazides and offending drugs. Never give 0.9% saline blindly to a patient with SIADH: the kidney excretes the sodium in concentrated urine and retains the water, and the sodium may fall further.`,
        },
        {
          title: `Osmotic Demyelination Syndrome`,
          content: `When chronic hyponatraemia is corrected too quickly, brain cells that have shed osmolytes to adapt cannot reaccumulate them fast enough and shrink, causing demyelination, particularly of the pons. The syndrome typically appears two to six days after overcorrection, with dysarthria, dysphagia, quadriparesis, behavioural change, a "locked-in" state or death.

Risk factors include a sodium of 120 mmol/L or less, chronic alcohol use, malnutrition, hypokalaemia, liver disease and thiazide use. In these high-risk patients, many experts recommend limiting correction to 8 mmol/L in 24 hours. Rapid overcorrection commonly happens when the cause is removed and a water diuresis begins, for example when hypovolaemia is corrected or desmopressin is stopped. If urine output suddenly increases, check the sodium every two to four hours. Overcorrection can be reversed under senior supervision with 5% dextrose and, if needed, desmopressin.`,
        },
        {
          title: `Hypernatraemia`,
          content: `Hypernatraemia (sodium above 145 mmol/L) almost always means a water deficit, usually because the patient cannot drink: the elderly, the unconscious, intubated or confused patient, infants, and those with severe burns or fever. Other causes include diabetes insipidus (after pituitary surgery or head injury), osmotic diuresis from hyperglycaemia or mannitol, and iatrogenic sodium loading with hypertonic saline or sodium bicarbonate.

Symptoms include thirst, lethargy, irritability, weakness, seizures and coma. Shrinkage of the brain can tear bridging veins and cause intracranial haemorrhage.

**Free water deficit = total body water × (current sodium ÷ 140 minus 1)**, where total body water is weight multiplied by 0.6 in young men, 0.5 in young women and elderly men, and 0.45 in elderly women. For a 70 kg elderly man with a sodium of 160 mmol/L, total body water is about 35 L, and the deficit is 35 × (160 ÷ 140 minus 1), or about 5 L, to which ongoing losses must be added.

Replace water orally or via nasogastric tube if possible, or as 5% dextrose intravenously. In chronic hypernatraemia aim to lower the sodium by no more than 10–12 mmol/L per 24 hours (about 0.5 mmol/L/h), because rapid correction causes cerebral oedema, especially in children. Hypovolaemic patients first need circulating volume restored with isotonic crystalloid. Monitor glucose when large volumes of dextrose are given.`,
        },
      ],
    },
    {
      title: `Disorders of Potassium`,
      content: `About 98% of the body's potassium is inside cells, so the plasma potassium (normally 3.5–5.0 mmol/L in most laboratories, upper limit 5.3–5.5 in some) is a small window onto a large store. It is changed by losses and gains (gut, kidneys, intake, infusions) and by shifts between cells and plasma. Insulin, beta-2 agonists and alkalosis drive potassium into cells; insulin deficiency, acidosis, cell breakdown and some drugs release it. Because the resting membrane potential of heart and muscle depends on the ratio of intracellular to extracellular potassium, both high and low values cause arrhythmia and weakness.`,
      subsections: [
        {
          title: `Hypokalaemia`,
          content: `Hypokalaemia (potassium below 3.5 mmol/L; severe below 2.5 mmol/L) is very common on surgical wards.

**Causes:**

- Gastrointestinal loss: vomiting, nasogastric aspiration, diarrhoea, high-output stomas and fistulae, laxative misuse, villous adenoma of the rectum.
- Renal loss: loop and thiazide diuretics, hyperaldosteronism, the stress response, hypomagnesaemia, osmotic diuresis, the diuretic phase of acute kidney injury.
- Shift into cells: insulin (especially treatment of diabetic ketoacidosis), beta-2 agonists, alkalosis, refeeding.
- Inadequate intake: prolonged fasting with potassium-free intravenous fluids.

**Features:** muscle weakness, cramps, paralytic ileus (an important and preventable cause of delayed recovery after abdominal surgery), constipation, polyuria, and arrhythmias, particularly in patients on digoxin or with ischaemic heart disease. ECG changes include flattened or inverted T waves, prominent U waves, ST depression and a prolonged apparent QT (QU) interval.

**Management:**

- Mild (3.0–3.4 mmol/L) and able to swallow: oral potassium chloride, for example 40–80 mmol/day in divided doses, with food.
- Moderate or severe, symptomatic, or unable to swallow: intravenous potassium chloride in a premixed bag.
- A useful rule of thumb is that a fall of 1 mmol/L below 3.5 represents a total deficit of roughly 200–400 mmol, so replacement takes days, not hours.
- Always check and correct magnesium: hypokalaemia will not correct while magnesium is low, because magnesium deficiency increases renal potassium loss.`,
        },
        {
          title: `Potassium Chloride Safety`,
          content: `Concentrated potassium chloride has killed patients when given as an undiluted bolus or when mistaken for another drug. A 10 mL ampoule of 15% potassium chloride contains 20 mmol (2 mmol/mL). Safety rules:

- **Never** give potassium chloride as an intravenous bolus or push.
- Use premixed bags (for example 20 mmol or 40 mmol in 1 L of 0.9% saline) wherever possible. If you must add an ampoule to a bag, invert the bag several times to mix it, label it clearly and never add potassium to a bag that is already running.
- Through a **peripheral** line, the usual maximum is 10 mmol/h and a concentration of no more than 40 mmol/L, because higher concentrations cause pain and phlebitis. Local policies differ; some allow up to 20 mmol/h with continuous cardiac monitoring.
- Faster rates or higher concentrations (for example 20 mmol in 100 mL over one hour) require a central line, an infusion pump and continuous ECG monitoring in a high dependency area.
- Do not give intravenous potassium to an anuric patient or before urine output is established, except under senior guidance with close monitoring.
- Store concentrated ampoules separately from other drugs, ideally as controlled stock.`,
        },
        {
          title: `Hyperkalaemia`,
          content: `Hyperkalaemia is graded by the UK Kidney Association (2020) as mild at 5.5–5.9, moderate at 6.0–6.4 and severe at 6.5 mmol/L or more. It is an emergency when severe or accompanied by ECG changes, regardless of the number.

**Causes in surgical patients:**

| Mechanism | Examples |
|---|---|
| Reduced excretion | Acute kidney injury, chronic kidney disease, ACE inhibitors, angiotensin receptor blockers, spironolactone, NSAIDs, trimethoprim, heparin |
| Release from cells | Rhabdomyolysis and crush injury, reperfusion of an ischaemic limb or bowel, burns, tumour lysis, haemolysis, massive transfusion of stored blood, metabolic acidosis, insulin deficiency |
| Drugs at anaesthesia | Suxamethonium (contraindicated after the first day or two following burns, crush injury, spinal cord injury and denervation) |
| Excess intake | Potassium in intravenous fluids or supplements in renal failure |
| Spurious | Haemolysed sample, prolonged tourniquet, fist clenching, delayed transport, very high white cell or platelet counts, drawing above a potassium-containing drip |

**ECG changes,** roughly in order of increasing severity: tall peaked T waves, prolonged PR interval and flattened P waves, widened QRS complex, sine wave pattern, ventricular fibrillation or asystole. The ECG can be normal even at dangerous levels, and arrest can occur without warning.`,
        },
        {
          title: `Emergency Treatment of Hyperkalaemia`,
          content: `Treatment follows five steps. Doses below follow the UK Kidney Association 2020 guideline; check your local protocol.

1. **Protect the heart.** If there are ECG changes, give calcium: 30 mL of 10% calcium gluconate IV over 5–10 minutes (or 10 mL of 10% calcium chloride, preferably via a central line). This stabilises the myocardium within minutes but does not lower potassium. Repeat if ECG changes persist after 5–10 minutes.
2. **Shift potassium into cells.** Give 10 units of soluble insulin with 25 g of glucose (for example 50 mL of 50% glucose or 125 mL of 20% glucose) IV over 15 minutes. This lowers potassium by about 0.6–1.0 mmol/L within 30–60 minutes and lasts several hours. Monitor capillary glucose for at least six hours, because hypoglycaemia is common, especially in renal failure. Nebulised salbutamol 10–20 mg adds to the effect but should not be used alone.
3. **Remove potassium from the body.** Treat the cause; stop offending drugs; give potassium binders; ensure urine flow in a volume-depleted patient; arrange haemodialysis or haemofiltration for refractory hyperkalaemia, especially with oliguric kidney injury.
4. **Monitor.** Recheck potassium within one to two hours and repeatedly afterwards, because the shift treatments wear off.
5. **Prevent recurrence.** Review the drug chart, the fluid prescription and the cause.

Sodium bicarbonate has a limited role, mainly in severe metabolic acidosis under senior guidance. Do not delay calcium in a patient with ECG changes while waiting for a repeat sample.`,
        },
      ],
    },
    {
      title: `Calcium, Magnesium and Phosphate`,
      content: `These three ions are measured less often than sodium and potassium but are frequently abnormal in surgical patients, particularly after thyroid and parathyroid surgery, in pancreatitis, with high-output stomas and fistulae, in massive transfusion, and when malnourished patients start feeding.`,
      subsections: [
        {
          title: `Hypocalcaemia`,
          content: `About 40% of plasma calcium is bound to albumin, so total calcium must be corrected for a low albumin: **corrected calcium = measured calcium + 0.02 × (40 minus albumin in g/L)**, in mmol/L. Ionised calcium, measured on a blood gas analyser, is the most accurate measure where available. The normal corrected range is about 2.2–2.6 mmol/L.

Surgical causes include post-thyroidectomy and parathyroidectomy hypoparathyroidism ("hungry bone" syndrome after parathyroidectomy), acute pancreatitis, massive transfusion (citrate binds calcium), rhabdomyolysis, hypomagnesaemia, vitamin D deficiency and renal failure.

Features include perioral and peripheral paraesthesia, muscle cramps, carpopedal spasm, Trousseau's sign (carpal spasm when a blood pressure cuff is inflated above systolic pressure for up to three minutes), Chvostek's sign (twitching of facial muscles when the facial nerve is tapped anterior to the ear), laryngospasm, seizures and a prolonged QT interval.

**Acute symptomatic hypocalcaemia** (or corrected calcium below about 1.9 mmol/L): give 10–20 mL of 10% calcium gluconate diluted in 50–100 mL of 5% dextrose IV over 10 minutes with ECG monitoring, followed by a continuous infusion (for example 100 mL of 10% calcium gluconate in 1 L of 0.9% saline or 5% dextrose at about 50–100 mL/h, adjusted to calcium levels), as in the Society for Endocrinology emergency guidance. Correct magnesium. Calcium is irritant: extravasation causes tissue necrosis, so use a good vein and check the site. Calcium must not be given in the same line as bicarbonate or phosphate, which precipitate. Start oral calcium and, where hypoparathyroidism is the cause, activated vitamin D (alfacalcidol or calcitriol).`,
        },
        {
          title: `Hypercalcaemia`,
          content: `Hypercalcaemia (corrected calcium above about 2.6 mmol/L) is less common on surgical wards than hypocalcaemia but must be recognised. In surgical patients the two leading causes are primary hyperparathyroidism and malignancy (bone metastases, myeloma, or tumours secreting parathyroid hormone-related peptide, including squamous cell carcinomas of the head, neck and skin). Prolonged immobilisation, thiazides and excess vitamin D are other causes.

Features are summarised by the old phrase "bones, stones, groans and psychic moans": bone pain, renal stones, polyuria and thirst, constipation, nausea, abdominal pain and pancreatitis, confusion and drowsiness, and a short QT interval. The polyuria causes dehydration, which reduces renal calcium excretion and drives the level higher.

| Severity | Corrected calcium | Typical approach |
|---|---|---|
| Mild | up to about 3.0 mmol/L | Encourage oral fluids, stop thiazides and calcium or vitamin D supplements, find the cause |
| Moderate | about 3.0–3.5 mmol/L | Treat as severe if symptomatic or rising |
| Severe | above about 3.5 mmol/L, or symptomatic | Admit; intravenous rehydration with 0.9% saline, then a bisphosphonate |

Severe or symptomatic hypercalcaemia is treated first with intravenous 0.9% saline, often 3–4 L in the first 24 hours if the heart and kidneys allow, with careful fluid balance in the elderly. Once the patient is rehydrated, an intravenous bisphosphonate is given under senior guidance (for example zoledronic acid 4 mg IV over at least 15 minutes, or pamidronate, with dose adjustment in renal impairment); the effect takes two to four days. Loop diuretics are no longer routine and are used only to manage fluid overload. Refractory cases need senior and specialist input.`,
        },
        {
          title: `Magnesium`,
          content: `Hypomagnesaemia (below about 0.7 mmol/L) is common with high-output stomas and fistulae, diarrhoea, diuretics, alcohol misuse, proton pump inhibitors, refeeding and pancreatitis. It causes weakness, tremor, tetany, seizures, arrhythmias (including torsades de pointes), and refractory hypokalaemia and hypocalcaemia, because magnesium is needed for parathyroid hormone release and renal potassium conservation.

Mild deficiency can be treated orally, although oral magnesium causes diarrhoea and is poorly absorbed in short bowel. Severe or symptomatic deficiency needs intravenous magnesium sulfate, for example 20 mmol (5 g) over several hours in 0.9% saline or 5% dextrose, repeated according to levels; for torsades de pointes 2 g (8 mmol) is given over 10–15 minutes. Reduce doses in renal impairment, where hypermagnesaemia can cause loss of reflexes, respiratory depression and heart block. The same toxicity is monitored with magnesium sulfate infusions in pre-eclampsia.`,
        },
        {
          title: `Phosphate and Refeeding Syndrome`,
          content: `Refeeding syndrome is the potentially fatal shift of fluid and electrolytes that occurs when a malnourished patient begins to receive nutrition. Carbohydrate stimulates insulin release, which drives phosphate, potassium and magnesium into cells and causes sodium and water retention. Thiamine is consumed in carbohydrate metabolism. The result can be severe hypophosphataemia (with respiratory muscle weakness, heart failure, confusion and haemolysis), hypokalaemia, hypomagnesaemia, fluid overload and Wernicke's encephalopathy.

NICE CG32 identifies patients at **high risk** if they have one of: body mass index under 16 kg/m², unintentional weight loss over 15% in the previous three to six months, little or no nutritional intake for more than ten days, or low potassium, phosphate or magnesium before feeding. They are also high risk with two of: body mass index under 18.5 kg/m², weight loss over 10% in three to six months, little or no intake for more than five days, or a history of alcohol misuse or drugs such as insulin, chemotherapy, antacids or diuretics.

In high-risk patients, NICE advises starting nutrition at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases), increasing slowly over four to seven days; giving thiamine and a vitamin B complex before and during the first ten days of feeding; and providing and monitoring potassium, phosphate and magnesium. Check these electrolytes before feeding and daily for at least the first few days. Mild hypophosphataemia (about 0.3–0.6 mmol/L) can often be replaced orally; severe hypophosphataemia (below about 0.3 mmol/L) or symptoms need intravenous phosphate according to the local protocol, given slowly, avoided or reduced in renal impairment, and never in the same line as calcium. Surgical patients at risk include those with enterocutaneous fistulae, gastric outlet obstruction, oesophageal cancer, chronic wounds and pressure injuries, and the many patients in our setting who present after weeks of poor intake.`,
        },
      ],
    },
    {
      title: `Acid–Base Effects of Fluids and Losses`,
      content: `Fluids and gastrointestinal losses change acid–base balance in predictable ways, and recognising the pattern prevents mistaken diagnoses and harmful treatment. A full acid–base assessment requires a blood gas, but the bicarbonate (or total CO₂) and chloride on a routine electrolyte report give useful clues.

**Anion gap = sodium minus (chloride + bicarbonate)**, normally about 8–12 mmol/L without potassium (laboratory ranges differ, and the gap falls by about 2.5 mmol/L for every 10 g/L fall in albumin).

| Pattern | Typical surgical causes | Clues |
|---|---|---|
| Metabolic acidosis, raised anion gap | Lactic acidosis from shock, ischaemic bowel or sepsis; diabetic ketoacidosis; renal failure; toxins | High lactate, ketones, high urea and creatinine |
| Metabolic acidosis, normal anion gap (hyperchloraemic) | Large volumes of 0.9% saline; diarrhoea; pancreatic or small bowel fistula; ureteric diversion into bowel | High chloride, low bicarbonate, normal lactate |
| Metabolic alkalosis, hypochloraemic | Vomiting or nasogastric losses from gastric outlet obstruction; diuretics | Low chloride, low potassium, high bicarbonate |
| Respiratory acidosis | Opioid excess, residual neuromuscular block, splinting from abdominal pain | Raised CO₂, drowsiness |
| Respiratory alkalosis | Pain, anxiety, early sepsis, pulmonary embolism | Low CO₂, tachypnoea |`,
      subsections: [
        {
          title: `Hyperchloraemic Acidosis From Saline`,
          content: `After several litres of 0.9% saline, the plasma chloride rises and bicarbonate falls, producing a normal anion gap metabolic acidosis. The patient is often otherwise well, with a normal lactate. The danger is misinterpreting the low bicarbonate as ongoing hypoperfusion and giving yet more saline, which worsens it. Check the chloride and lactate. If the acidosis is hyperchloraemic, switch to a balanced crystalloid and reduce the volume given; no specific treatment is usually required.`,
        },
        {
          title: `Gastric Outlet Obstruction and Pyloric Stenosis`,
          content: `Prolonged vomiting of gastric contents, as in infantile hypertrophic pyloric stenosis or adult gastric outlet obstruction from peptic stricture or gastric cancer, causes the loss of hydrogen and chloride ions and water. The result is a **hypochloraemic, hypokalaemic metabolic alkalosis**.

The kidney initially excretes bicarbonate in alkaline urine. As volume depletion worsens, the priority becomes sodium and water retention: aldosterone drives sodium reabsorption in the distal nephron in exchange for potassium and hydrogen ions. With potassium depleted, more hydrogen ions are excreted, producing **paradoxical aciduria** (acid urine despite systemic alkalosis), which perpetuates the alkalosis.

Treatment is resuscitation with chloride-rich fluid (0.9% saline) and potassium replacement once urine output is established. The alkalosis corrects only when chloride and volume are restored. In infants with pyloric stenosis, surgery is not an emergency: the alkalosis must be corrected first because it causes postoperative apnoea after anaesthesia. Many units use 0.9% saline with 5% glucose and added potassium chloride, and wait until the chloride is above about 100 mmol/L and bicarbonate below about 28–30 mmol/L before operating; thresholds vary between units.`,
        },
        {
          title: `Lactate in Context`,
          content: `A raised lactate is the most useful single marker of hypoperfusion and should prompt a search for shock, bleeding, ischaemic bowel, necrotising infection or a compartment syndrome. However, lactate also rises with adrenaline and salbutamol infusions, liver failure, metformin, thiamine deficiency and seizures. A falling lactate after resuscitation is reassuring; a rising lactate despite resuscitation demands senior review. Hartmann's solution does not cause clinically important lactic acidosis in patients with normal liver function.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Most fluid disasters happen in patients who differ from the 70 kg adult on which standard regimens are based. Each group below needs specific adjustment.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have a higher proportion of body water, a higher metabolic rate and surface area relative to weight, small glycogen stores, and a greater tendency to hyponatraemic encephalopathy. Weigh every child; estimated weights are a frequent source of error.

**Maintenance (Holliday–Segar method):**

| Weight band | Per day | Per hour |
|---|---|---|
| First 10 kg | 100 mL/kg | 4 mL/kg |
| Second 10 kg (11–20 kg) | 50 mL/kg | 2 mL/kg |
| Each kg above 20 kg | 20 mL/kg | 1 mL/kg |

For example, a 24 kg child needs 40 + 20 + 4 = 64 mL/h. Many children's units cap maintenance at the adult equivalent of about 2–2.5 L/day.

NICE NG29 (2015, updated 2020) recommends **isotonic crystalloids** with sodium 131–154 mmol/L, with or without glucose, for routine maintenance, and restricting maintenance to 50–80% of the calculated volume in children at risk of high ADH (after surgery, with pain, nausea, central nervous system infection, pneumonia or bronchiolitis). Plasma electrolytes and glucose should be measured at the start and at least every 24 hours. Neonates have separate regimens with 10% glucose.

For **resuscitation**, NG29 recommends a bolus of 10 mL/kg of glucose-free crystalloid with sodium 131–154 mmol/L over less than 10 minutes, reassessing after each bolus. ATLS uses 20 mL/kg for trauma. Hypotension in a child is a pre-arrest sign.

**The FEAST trial** (Maitland and colleagues, 2011) randomised more than 3,000 children with severe febrile illness and impaired perfusion in Kenya, Uganda and Tanzania. Fluid boluses of albumin or saline increased mortality at 48 hours compared with no bolus. Children with gastroenteritis, severe malnutrition and burns were excluded. In African settings, WHO guidance therefore reserves fluid boluses for children with shock (including hypotension or the combination of cold extremities, prolonged capillary refill and a weak fast pulse) and recommends careful maintenance fluid with close monitoring otherwise. Children with **severe acute malnutrition** need specific, slower rehydration protocols (such as ReSoMal orally), because their hearts tolerate volume poorly.`,
        },
        {
          title: `The Elderly`,
          content: `Older patients have less total body water, a blunted thirst response, reduced renal concentrating and diluting ability, and often take diuretics, ACE inhibitors or NSAIDs. They become dehydrated easily, cannot excrete excess water or sodium efficiently, and develop both hyponatraemia and pulmonary oedema more readily. Tachycardia may be blunted by beta blockers, and a "normal" blood pressure may be relative hypotension in a patient who is usually hypertensive.

Practical approach: prescribe maintenance at 20–25 mL/kg/day, give boluses of 250 mL rather than 500 mL with reassessment when cardiac function is uncertain, weigh daily, check electrolytes daily, encourage oral intake and help with drinking, and review medications that affect fluid handling.`,
        },
        {
          title: `Pregnancy and the Puerperium`,
          content: `Plasma volume rises by 40–50% by the third trimester, more than red cell mass, giving a physiological dilutional anaemia. Plasma sodium falls by about 4–5 mmol/L and osmolality by about 10 mOsm/kg. Colloid oncotic pressure is reduced, and pregnant women develop pulmonary oedema more readily, particularly in pre-eclampsia.

Key points:

- Aortocaval compression after about 20 weeks reduces venous return in the supine position; use left lateral tilt during resuscitation.
- The young, fit pregnant woman can lose a large volume of blood before her blood pressure falls.
- In **pre-eclampsia**, capillary leak and oliguria are common; NICE NG133 advises limiting maintenance fluids to 80 mL/h unless there are other ongoing losses such as haemorrhage. Do not chase oliguria with repeated boluses.
- Oxytocin has an antidiuretic effect, and large infusions in hypotonic fluid have caused hyponatraemic seizures; give oxytocin in small volumes of isotonic fluid.
- Postpartum haemorrhage needs blood, uterotonics and tranexamic acid, not large volumes of crystalloid.`,
        },
        {
          title: `Heart, Kidney and Liver Disease`,
          content: `| Condition | Problem | Approach |
|---|---|---|
| Heart failure | Narrow margin between hypovolaemia and pulmonary oedema | Small boluses (250 mL) with reassessment; maintenance 20–25 mL/kg/day or less; daily weight; early senior input |
| Acute kidney injury | Cannot excrete water, sodium, potassium; oliguric phase prone to overload and hyperkalaemia | Restore volume if depleted, then match input to output plus insensible losses; avoid potassium in fluids until urine output and plasma potassium allow; stop nephrotoxins |
| Chronic kidney disease or dialysis | Fixed sodium and water excretion | Discuss with the renal team; maintenance often well below standard |
| Cirrhosis | Low effective arterial volume despite total body sodium and water excess; ascites, hyponatraemia | Avoid sodium-rich fluids where possible; albumin after large-volume paracentesis; glucose monitoring |
| Diabetes | Hyperglycaemia from stress and dextrose fluids | Variable-rate insulin infusion with glucose-containing substrate fluid per local protocol; potassium monitoring |`,
        },
      ],
    },
    {
      title: `Complications of Fluid Therapy`,
      content: `Every intravenous infusion carries risk, from the cannula to the fluid itself. House officers should be able to recognise and manage the following.

| Complication | Recognition | Management and prevention |
|---|---|---|
| Fluid overload and pulmonary oedema | Breathlessness, tachypnoea, falling saturation, crackles, raised JVP, rising weight, peripheral and sacral oedema | Stop fluids, sit up, oxygen, consider a loop diuretic, seek senior help; prevent with weight-based prescribing and reassessment |
| Gut and wound oedema | Prolonged ileus, anastomotic and wound breakdown | Avoid large positive balances; return to enteral intake early |
| Acute hyponatraemia | Headache, nausea, vomiting, confusion, seizures after hypotonic fluids | See sodium section; prevent with isotonic or limited hypotonic fluid and daily sodium |
| Hyperchloraemic acidosis | Low bicarbonate with high chloride and normal lactate | Switch to balanced crystalloid |
| Hyperglycaemia | High capillary glucose, osmotic diuresis | Monitor glucose with dextrose infusions, particularly in diabetics and the septic |
| Potassium errors | Arrhythmia, cardiac arrest | Premixed bags, rate limits, cardiac monitoring for high rates |
| Thrombophlebitis | Pain, redness, cord along the vein | Remove cannula, document using a phlebitis score, resite; review cannulae daily and remove those not in use |
| Extravasation | Swelling, pain, blanching or blistering at the cannula site | Stop infusion, aspirate through the cannula, elevate, mark the area, seek plastic surgical advice early for calcium, potassium, hypertonic dextrose, bicarbonate, contrast or vasopressors |
| Catheter-related bloodstream infection | Fever, rigors, inflamed site | Remove the line, culture, treat; insert with aseptic technique and review daily |
| Air embolism | Sudden breathlessness, hypotension during line changes | Left lateral head-down position, oxygen; prevent by priming lines and clamping central lines |

Extravasation injuries are particularly relevant to plastic surgeons: calcium salts, hypertonic dextrose, concentrated potassium, sodium bicarbonate and radiological contrast can cause full-thickness skin necrosis on the hand and forearm, especially in infants and sedated patients who cannot complain of pain. Early recognition and referral, and in selected cases saline washout (the Gault technique), reduce tissue loss.`,
      subsections: [
        {
          title: `When Fluid Is the Wrong Answer`,
          content: `Hypotension, tachycardia and oliguria are not always hypovolaemia. Consider these alternatives before giving another bolus:

- **Cardiogenic shock**: myocardial infarction, arrhythmia, a patient with known poor ventricular function; raised JVP and crackles.
- **Obstructive shock**: tension pneumothorax, cardiac tamponade, massive pulmonary embolism.
- **Distributive shock not responding to fluid**: sepsis needing vasopressors, anaphylaxis needing adrenaline, high spinal or epidural block.
- **Endocrine causes**: adrenal insufficiency in patients on long-term steroids who missed doses or have not had perioperative cover.
- **Surgical bleeding**: needs blood and source control, not crystalloid.
- **Postrenal obstruction**: a blocked catheter or retention.

A patient who has had 2 L of fluid without improvement needs a senior review, not a third litre.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `The principles in this lecture apply everywhere, but their delivery has to fit the realities of many Nigerian and West African hospitals: limited choice of fluids, laboratories that may be closed at night or report results late, shortages of infusion pumps, scales and urinary catheters, intermittent electricity, and patients who pay for each bag of fluid. Good practice under these conditions depends on simple, disciplined habits.`,
      subsections: [
        {
          title: `Making the Most of Available Fluids`,
          content: `Most wards have 0.9% saline, Ringer's lactate, 5% and 10% dextrose and dextrose saline (4.3% dextrose with 0.18% saline). With these alone, every common need can be met safely:

- **Resuscitation and replacement**: Ringer's lactate or 0.9% saline. Never dextrose or dextrose saline.
- **Maintenance in adults**: a combination of an isotonic crystalloid and a dextrose solution, with potassium added once urine output is established, adjusted to daily or alternate-day electrolytes. Avoid running dextrose saline as the sole fluid for days.
- **Maintenance in children**: 0.9% saline with added glucose (for example 50 mL of 50% dextrose added to 500 mL of 0.9% saline gives about 4.5% glucose), or locally available premixed isotonic glucose-containing fluid, per departmental protocol.
- **Gastric losses**: 0.9% saline with potassium.
- **Potassium**: 15% KCl ampoules (20 mmol in 10 mL) added to bags with strict mixing and labelling where premixed bags are not stocked.

Where patients pay for fluids, a precise prescription also saves families money and avoids unnecessary bags.`,
        },
        {
          title: `Monitoring Without Laboratories`,
          content: `When electrolytes cannot be measured promptly, rely more heavily on:

- Careful, repeated clinical examination by the same person where possible.
- A properly kept fluid balance chart; train nurses and relatives to record oral intake and to save and measure urine with a graduated jug or urine bag.
- Daily weight with a simple bathroom scale, used consistently.
- Urine dipstick (specific gravity, glucose, ketones, blood) and capillary glucose.
- An ECG when hyperkalaemia or hypokalaemia is suspected; the ECG is often available when the laboratory is not.
- Conservative choices: isotonic fluids and modest volumes are safer when you cannot check the sodium.

Interpret results with their limitations. Samples that wait hours before analysis, or are taken from an arm with a running drip, give misleading values; a high potassium in a haemolysed or delayed sample with a normal ECG should be repeated before aggressive treatment.`,
        },
        {
          title: `Oral and Enteral Routes`,
          content: `The gut is the safest and cheapest route for fluid and electrolytes. Oral rehydration salts (WHO low-osmolarity formulation, 75 mmol/L sodium) treat most diarrhoeal dehydration in children and adults, and diarrhoeal disease remains a leading cause of death in children under five in sub-Saharan Africa. Patients after minor and moderate surgery can usually drink within hours. Nasogastric feeding or fluid can maintain hydration in patients who cannot swallow but have a working gut. Every day, ask whether the drip can come down.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Treat intravenous fluid as a drug: state the indication, fluid, volume, rate, additives and review time on every prescription`,
    `Use the 5 Rs: resuscitation, routine maintenance, replacement, redistribution and reassessment`,
    `Adult maintenance is 25–30 mL/kg/day of water with about 1 mmol/kg/day each of sodium, potassium and chloride, and 50–100 g/day of glucose; use 20–25 mL/kg/day in the frail, elderly and those with cardiac or renal disease`,
    `Resuscitate adults with 500 mL boluses of crystalloid containing 130–154 mmol/L of sodium over less than 15 minutes, reassessing after each, and seek senior help after 2 L`,
    `Only about a quarter of a litre of isotonic crystalloid and less than a tenth of a litre of 5% dextrose stays in the circulation; dextrose is never a resuscitation fluid`,
    `Postoperative patients retain water and sodium because of ADH and aldosterone; hypotonic fluid in excess causes acute, sometimes fatal, hyponatraemia`,
    `Severe symptomatic hyponatraemia is treated with 150 mL of 3% saline over 20 minutes, repeated as needed; total correction should not exceed 10 mmol/L in the first 24 hours (8 in high-risk patients)`,
    `In hyperkalaemia with ECG changes give 30 mL of 10% calcium gluconate first, then insulin with glucose, then remove potassium and monitor glucose`,
    `Never give potassium chloride as a bolus; peripheral infusion is usually limited to 10 mmol/h and 40 mmol/L, and always check magnesium in refractory hypokalaemia`,
    `Bleeding patients need haemorrhage control and blood, not litres of crystalloid; give tranexamic acid within 3 hours`,
    `Burns over about 15% TBSA in adults (10% in children) need formal resuscitation titrated to urine output of 0.5–1 mL/kg/h in adults and 1–1.5 mL/kg/h in children; the unit starts at ATLS 2 mL/kg/%TBSA (3 mL children, 4 mL high-voltage electrical)`,
    `Children need weighed, isotonic maintenance fluid by the Holliday–Segar method and 10 mL/kg resuscitation boluses; FEAST showed boluses can harm febrile African children without shock`,
  ],

  examTips: [
    `Learn the composition of 0.9% saline, Hartmann's, 5% dextrose and dextrose saline in mmol/L; a table question is almost certain`,
    `Practise calculations: adult maintenance, Holliday–Segar hourly rates, ATLS burn fluid volumes with time from injury, free water deficit and corrected calcium`,
    `For hyponatraemia, always state volume status, acuity and symptoms before treatment, and quote the safe correction limits`,
    `Know the sequence of hyperkalaemia ECG changes and the three-part emergency treatment: stabilise, shift, remove`,
    `Explain the biochemistry of pyloric stenosis, including paradoxical aciduria, and why surgery waits for correction`,
    `Be able to name the landmark trials (SAFE, 6S, CHEST, SMART, RELIEF, FEAST) and their single key finding`,
  ],

  clinicalPearls: [
    `The commonest cause of sudden anuria in a catheterised patient is a blocked catheter; flush it before giving a bolus`,
    `A drowsy, vomiting young woman on the first night after surgery has hyponatraemia until proved otherwise; check the sodium now, not in the morning`,
    `A normal haemoglobin straight after major haemorrhage is falsely reassuring; judge blood loss by physiology and the scene`,
    `If hypokalaemia will not correct, the magnesium is almost always low`,
    `In a haemolysed or delayed sample with a normal ECG, repeat the potassium before giving insulin and glucose, but never delay calcium if the ECG is abnormal`,
    `Postoperative diuresis around the third day is recovery; do not chase it with more fluid`,
    `Count every millilitre of antibiotic diluent, drug infusion and flush in small children and frail adults; it can add up to a litre a day`,
    `Calcium, potassium and hypertonic dextrose extravasation in the hand can cause full-thickness necrosis; check cannula sites and refer early`,
  ],

  commonMistakes: [
    `Prescribing a standard "3 L/day" regardless of weight, age, comorbidity, losses or electrolytes`,
    `Using 5% dextrose or dextrose saline to resuscitate a hypovolaemic patient or to replace gastrointestinal losses`,
    `Giving repeated boluses for physiological postoperative oliguria in a well-perfused patient, or without checking the catheter`,
    `Treating SIADH with 0.9% saline, or correcting chronic hyponatraemia faster than 10 mmol/L in 24 hours`,
    `Adding potassium to a running bag, giving it too fast through a peripheral line, or giving it to an anuric patient`,
    `Renewing the same fluid prescription for days without examining the patient or checking the electrolytes`,
    `Giving several litres of crystalloid to a bleeding patient instead of blood and haemorrhage control`,
    `Calculating burn fluid timing from hospital arrival rather than from the time of burn, or using the historical Parkland 4 mL rate for an adult thermal burn`,
  ],

  references: [
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). London: NICE; 2013, updated 2017.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NG29). London: NICE; 2015, updated 2020.`,
    `Powell-Tuck J, Gosling P, Lobo DN, et al. British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP). 2008, updated 2011.`,
    `Myburgh JA, Mythen MG. Resuscitation fluids. N Engl J Med 2013;369:1243–1251.`,
    `Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014;170:G1–G47.`,
    `UK Kidney Association (Renal Association). Clinical practice guidelines: treatment of acute hyperkalaemia in adults. 2020.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). N Engl J Med 2011;364:2483–2495.`,
    `Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults (SMART). N Engl J Med 2018;378:829–839.`,
    `Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery (RELIEF). N Engl J Med 2018;378:2263–2274.`,
    `Perner A, Haase N, Guttormsen AB, et al. Hydroxyethyl starch 130/0.42 versus Ringer's acetate in severe sepsis (6S). N Engl J Med 2012;367:124–134.`,
    `Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics 1957;19:823–832.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: ACS; 2018.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med 2021;49:e1063–e1143.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32). London: NICE; 2006, updated 2017.`,
    `Lobo DN, Dube MG, Neal KR, et al. Problems with solutions: drowning in the brine of an inadequate knowledge base. Clin Nutr 2001;20:125–130.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 70 kg man is nil by mouth on the first day after repair of a strangulated inguinal hernia with a short small bowel resection. He has no nasogastric tube, no drains, normal observations and normal urea and electrolytes. Which 24-hour intravenous prescription best meets his routine maintenance needs?`,
      options: [
        `3 L of 0.9% sodium chloride with 20 mmol potassium chloride in each litre`,
        `About 2 L of fluid providing roughly 70 mmol sodium, 70 mmol potassium and 50–100 g glucose`,
        `1 L of 5% dextrose without additives`,
        `3 L of Hartmann's solution without potassium`,
        `4 L of dextrose saline (4.3%/0.18%) with 40 mmol potassium chloride in each litre`,
      ],
      correctAnswer: 1,
      explanation: `NICE CG174 maintenance is 25–30 mL/kg/day of water (about 2 L for 70 kg) with about 1 mmol/kg/day each of sodium and potassium and 50–100 g glucose. Three litres of saline gives 462 mmol of sodium, more than six times his need, and causes oedema and hyperchloraemia. One litre of dextrose is too little water and no electrolytes. Hartmann's alone provides excess sodium and too little potassium. Four litres of dextrose saline is excessive water and risks hyponatraemia, and 160 mmol potassium is too much.`,
    },
    {
      id: `q2`,
      question: `A nurse reports that a hypotensive patient was given 1 L of 5% dextrose "to fill him up" over an hour before you arrived. Approximately how much of that litre is expected to remain in the intravascular space once the glucose has been metabolised?`,
      options: [
        `About 1,000 mL`,
        `About 750 mL`,
        `About 250 mL`,
        `About 70–80 mL`,
        `None, because dextrose stays entirely within cells`,
      ],
      correctAnswer: 3,
      explanation: `Once glucose is metabolised, 5% dextrose is free water and distributes across total body water. Plasma is about 3.5 L of a 42 L total, roughly one twelfth, so only about 70–80 mL stays in the circulation. About 250 mL is the figure for an isotonic crystalloid, which is confined to the extracellular fluid. Colloids initially remain mostly intravascular. Dextrose does not stay entirely in cells; it spreads in proportion to each compartment's water. This is why dextrose is never a resuscitation fluid.`,
    },
    {
      id: `q3`,
      question: `Two days after a laparotomy, a patient who has received 3 L of 0.9% sodium chloride daily is warm, alert and haemodynamically normal with a good urine output. Results: sodium 142, chloride 116, bicarbonate 17 mmol/L, lactate 1.1 mmol/L, glucose normal, creatinine normal. What is the most likely explanation for the low bicarbonate?`,
      options: [
        `Hyperchloraemic metabolic acidosis from large volumes of 0.9% saline`,
        `Lactic acidosis from occult mesenteric ischaemia`,
        `Diabetic ketoacidosis precipitated by surgery`,
        `Acute kidney injury with retained organic acids`,
        `Contraction alkalosis with compensatory bicarbonate loss`,
      ],
      correctAnswer: 0,
      explanation: `The anion gap is 142 minus (116 + 17) = 9, which is normal, with a high chloride and a normal lactate: the pattern of hyperchloraemic acidosis from saline's 154 mmol/L chloride. Mesenteric ischaemia would raise lactate and the anion gap. Ketoacidosis needs hyperglycaemia and ketones with a raised gap. Renal failure is excluded by normal creatinine. Contraction alkalosis would raise, not lower, bicarbonate. The right response is to switch to a balanced crystalloid and reduce the volume, not to give more saline.`,
    },
    {
      id: `q4`,
      question: `A 26-year-old woman had a laparoscopic appendicectomy yesterday. Overnight she received 3 L of 5% dextrose. She now has a headache, has vomited twice, is confused and has just had a generalised seizure. Plasma sodium is 119 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `Restrict fluids to 800 mL/day and recheck sodium in the morning`,
        `1 L of 0.9% sodium chloride over 4 hours`,
        `Oral tolvaptan 15 mg`,
        `Furosemide 40 mg IV with 0.9% saline`,
        `150 mL of 3% hypertonic saline IV over 20 minutes, then recheck sodium`,
      ],
      correctAnswer: 4,
      explanation: `This is acute postoperative hyponatraemia from hypotonic fluid in a high-ADH state, with severe symptoms (vomiting, seizure). The European guideline recommends 150 mL of 3% saline over 20 minutes, repeated as needed, aiming for a 5 mmol/L rise in the first hour. Fluid restriction is far too slow for cerebral oedema. Isotonic saline raises sodium only slightly and may be excreted in concentrated urine. Tolvaptan is not an emergency treatment and risks overcorrection. Furosemide is not first-line and delays effective therapy.`,
    },
    {
      id: `q5`,
      question: `A 64-year-old malnourished man with chronic alcohol use is admitted with a sodium of 112 mmol/L found incidentally; he is mildly unsteady but alert, and the duration is unknown. His potassium is 2.9 mmol/L. What is the maximum rise in sodium you should aim not to exceed in the first 24 hours?`,
      options: [
        `20 mmol/L`,
        `15 mmol/L`,
        `8 mmol/L`,
        `2 mmol/L`,
        `25 mmol/L`,
      ],
      correctAnswer: 2,
      explanation: `Hyponatraemia of unknown duration is treated as chronic. Alcohol misuse, malnutrition, hypokalaemia and a sodium under 120 mmol/L put him at high risk of osmotic demyelination, for which many experts limit correction to 8 mmol/L in 24 hours; the general limit is 10. Rises of 15–25 mmol/L risk pontine demyelination. A target of 2 mmol/L is unnecessarily slow and leaves him exposed to falls and complications. Check sodium frequently and watch for a sudden water diuresis once the hypokalaemia and volume deficit are corrected.`,
    },
    {
      id: `q6`,
      question: `A 58-year-old man with chronic kidney disease is reviewed after an amputation for diabetic foot sepsis. Potassium is 7.1 mmol/L and the ECG shows peaked T waves and a widened QRS. What should be given first?`,
      options: [
        `10 units soluble insulin with 25 g glucose IV`,
        `Salbutamol 10 mg nebulised`,
        `30 mL of 10% calcium gluconate IV over 5–10 minutes`,
        `Calcium resonium 15 g orally`,
        `100 mL of 8.4% sodium bicarbonate IV`,
      ],
      correctAnswer: 2,
      explanation: `With ECG changes, the immediate threat is arrhythmia. Calcium stabilises the myocardial membrane within minutes; the UK Kidney Association dose is 30 mL of 10% calcium gluconate, repeated if changes persist. Insulin with glucose is the most effective shift therapy and should follow immediately, but takes 15–30 minutes to work and does not protect the heart. Salbutamol is an adjunct only. Binders act over hours. Bicarbonate has a limited role in severe acidosis and is not first-line.`,
    },
    {
      id: `q7`,
      question: `A 52-year-old woman has prolonged ileus with 2 L/day of nasogastric aspirate after a laparotomy. Potassium is 2.4 mmol/L, magnesium is normal, urine output is good and she has only a peripheral cannula. Which prescription is most appropriate?`,
      options: [
        `40 mmol potassium chloride in 1 L of 0.9% saline over 4 hours, with cardiac monitoring and repeat potassium`,
        `20 mmol potassium chloride as a slow IV push over 2 minutes`,
        `40 mmol potassium chloride in 100 mL of saline over 1 hour peripherally`,
        `Oral slow-release potassium tablets 600 mg twice daily only`,
        `80 mmol potassium chloride added to a 500 mL bag already running`,
      ],
      correctAnswer: 0,
      explanation: `Severe hypokalaemia with ileus needs intravenous replacement within peripheral safety limits: 40 mmol in 1 L over 4 hours is 10 mmol/h at 40 mmol/L, which is appropriate, ideally with ECG monitoring and repeat levels. Potassium must never be given as a push; it can cause cardiac arrest. 40 mmol in 100 mL over 1 hour is a central-line concentration and rate. Oral tablets will not be absorbed in ileus and are far too little. Adding concentrate to a running bag causes layering and lethal bolus delivery.`,
    },
    {
      id: `q8`,
      question: `A patient with a high-output ileostomy has had 120 mmol of intravenous potassium chloride over two days, yet the potassium remains 2.9 mmol/L. Urine output is normal. What is the most appropriate next step?`,
      options: [
        `Increase peripheral potassium chloride to 40 mmol/h`,
        `Start spironolactone`,
        `Give intravenous sodium bicarbonate`,
        `Stop potassium replacement and recheck in a week`,
        `Measure and correct the serum magnesium`,
      ],
      correctAnswer: 4,
      explanation: `High-output stomas cause magnesium loss, and hypomagnesaemia increases renal potassium wasting, so hypokalaemia remains refractory until magnesium is replaced. Giving 40 mmol/h peripherally is dangerous and exceeds safe limits. Spironolactone is not the first step and does not address the cause. Bicarbonate drives potassium into cells and would worsen the measured level. Stopping replacement risks arrhythmia and ileus. Also review stoma output management, including restricting hypotonic drinks and using a high-sodium oral rehydration solution.`,
    },
    {
      id: `q9`,
      question: `A 5-week-old boy has projectile non-bilious vomiting and a palpable pyloric "olive". Results: sodium 131, potassium 3.0, chloride 86, bicarbonate 35 mmol/L. He is moderately dehydrated. What is the most appropriate next step?`,
      options: [
        `Pyloromyotomy tonight to stop further losses`,
        `IV resuscitation and 0.9% saline with 5% glucose, adding potassium once passing urine, and operate after electrolytes correct`,
        `0.18% saline with 4% glucose at maintenance rate before surgery tomorrow`,
        `IV sodium bicarbonate to correct the acid–base disturbance`,
        `Oral rehydration solution only and discharge with review`,
      ],
      correctAnswer: 1,
      explanation: `Pyloric stenosis causes hypochloraemic, hypokalaemic metabolic alkalosis, and the infant must be resuscitated with chloride-rich isotonic fluid and potassium before surgery; uncorrected alkalosis causes postoperative apnoea. Surgery is not an emergency. Hypotonic 0.18% saline provides little chloride and risks hyponatraemia, and NICE recommends isotonic fluids in children. Bicarbonate would worsen the alkalosis. Oral fluids are vomited, and discharge would be dangerous for a dehydrated infant needing surgery.`,
    },
    {
      id: `q10`,
      question: `A 70 kg man sustains 30% TBSA deep partial-thickness flame burns at 08:00 and reaches your emergency unit at 10:00. Your unit uses the ATLS 10th edition rate. At what rate should Ringer's lactate run until 16:00?`,
      options: [
        `175 mL/h`,
        `263 mL/h`,
        `525 mL/h`,
        `350 mL/h`,
        `700 mL/h`,
      ],
      correctAnswer: 3,
      explanation: `ATLS gives 2 × 70 × 30 = 4,200 mL in 24 hours, half (2,100 mL) in the first 8 hours from the time of burn, not arrival. Two hours have elapsed, so 2,100 mL must be given over the remaining 6 hours: 350 mL/h. 263 mL/h wrongly spreads half the volume over 8 hours from arrival; 175 mL/h is the full 24-hour volume averaged; 525 mL/h uses the child rate of 3 mL; 700 mL/h is the historical Parkland 4 mL figure, now replaced for adult thermal burns. The rate is then titrated to urine output of 0.5–1 mL/kg/h.`,
    },
    {
      id: `q11`,
      question: `A 24-year-old man arrives after a stab wound to the abdomen. Heart rate 132/min, blood pressure 84/60 mmHg, respiratory rate 30/min, confused, cool peripheries, negligible urine. Two large-bore cannulae are in place. What is the best fluid strategy?`,
      options: [
        `Give 3 L of Hartmann's solution rapidly, then reassess`,
        `Give 1 L of dextrose saline and 1 L of 0.9% saline`,
        `Give 1 L of gelatin colloid before considering blood`,
        `Limit crystalloid, activate massive transfusion, give tranexamic acid and arrange immediate surgical control`,
        `Start a noradrenaline infusion to restore blood pressure`,
      ],
      correctAnswer: 3,
      explanation: `He has class III–IV haemorrhagic shock. ATLS advises no more than 1 L of initial crystalloid, early blood and plasma through a massive transfusion protocol, tranexamic acid within 3 hours, and urgent haemorrhage control, with permissive hypotension in penetrating trauma without head injury. Three litres of crystalloid causes dilutional coagulopathy and hypothermia. Dextrose saline does not expand plasma. Colloid offers no advantage and delays blood. Vasopressors in uncontrolled haemorrhage mask hypovolaemia and worsen tissue perfusion.`,
    },
    {
      id: `q12`,
      question: `A 3-year-old girl in a Nigerian district hospital has a fever of 39.5 °C, malaria on rapid test, heart rate 150/min, capillary refill 3 seconds, normal blood pressure for age, is alert and has no diarrhoea or malnutrition. What is the most appropriate fluid management?`,
      options: [
        `20 mL/kg 0.9% saline bolus, repeated until capillary refill normalises`,
        `Careful maintenance fluid, treat malaria, monitor closely, and reserve boluses for shock`,
        `20 mL/kg 5% albumin bolus over one hour`,
        `60 mL/kg of crystalloid within the first hour`,
        `Withhold all fluids until haemoglobin is known`,
      ],
      correctAnswer: 1,
      explanation: `In the FEAST trial, boluses of saline or albumin in African children with severe febrile illness and impaired perfusion, but without hypotensive shock, increased 48-hour mortality. WHO guidance therefore reserves boluses for children in shock and recommends careful maintenance with monitoring otherwise. Repeated saline or albumin boluses and 60 mL/kg in an hour are the regimens associated with harm. Withholding all fluid risks dehydration and hypoglycaemia. Antimalarial treatment, glucose monitoring and transfusion if severely anaemic are also needed.`,
    },
    {
      id: `q13`,
      question: `A 24 kg boy is nil by mouth after an appendicectomy and needs intravenous maintenance fluid. Using the Holliday–Segar method, which prescription is most appropriate before any reduction for ADH risk?`,
      options: [
        `48 mL/h of 0.9% saline with 5% glucose`,
        `56 mL/h of 0.9% saline with 5% glucose`,
        `64 mL/h of 0.9% saline with 5% glucose`,
        `72 mL/h of 0.18% saline with 4% glucose`,
        `96 mL/h of 0.9% saline with 5% glucose`,
      ],
      correctAnswer: 2,
      explanation: `Holliday–Segar hourly rates are 4 mL/kg for the first 10 kg (40), 2 mL/kg for the next 10 kg (20) and 1 mL/kg above 20 kg (4), totalling 64 mL/h. NICE NG29 recommends isotonic fluid with sodium 131–154 mmol/L, and after surgery the volume may be restricted to 50–80% because of ADH. Hypotonic 0.18% saline risks hyponatraemic encephalopathy and 72 mL/h is miscalculated. 48 and 56 mL/h are calculation errors, and 96 mL/h is 4 mL/kg/h for the whole weight.`,
    },
    {
      id: `q14`,
      question: `A blood sample taken at a rural health centre for a well 40-year-old man with normal renal function arrives at the laboratory six hours later and reports potassium 6.8 mmol/L with "slight haemolysis". He is asymptomatic and his ECG is normal. What is the most appropriate action?`,
      options: [
        `Take a fresh, non-haemolysed sample for urgent analysis and repeat the ECG`,
        `Give 30 mL of 10% calcium gluconate immediately`,
        `Give insulin and glucose and recheck in two hours`,
        `Refer for emergency haemodialysis`,
        `Start oral calcium resonium for three days`,
      ],
      correctAnswer: 0,
      explanation: `Delayed transport and haemolysis release potassium from cells, causing pseudohyperkalaemia, which is common when samples travel long distances. With no risk factors, no symptoms and a normal ECG, the right step is an urgent repeat sample processed promptly. Calcium is indicated for ECG changes, which are absent. Insulin–glucose risks hypoglycaemia if the value is spurious. Dialysis and binders treat true hyperkalaemia. If the ECG were abnormal, calcium should not wait for the repeat result.`,
    },
    {
      id: `q15`,
      question: `A frail 78-year-old woman weighing 50 kg with heart failure (ejection fraction 30%) is nil by mouth after a hip hemiarthroplasty. She is haemodynamically stable with normal electrolytes. Which maintenance plan is most appropriate?`,
      options: [
        `30 mL/kg/day of 0.9% saline with a 500 mL bolus each morning`,
        `3 L/day of Hartmann's solution to protect her kidneys`,
        `No intravenous fluid until she is able to drink`,
        `2.5 L/day of dextrose saline with potassium`,
        `About 1–1.25 L/day (20–25 mL/kg) with appropriate sodium and potassium, daily weight and early oral intake`,
      ],
      correctAnswer: 4,
      explanation: `NICE suggests 20–25 mL/kg/day for older, frail patients and those with cardiac failure, which is 1–1.25 L for 50 kg, with daily review, weights and electrolytes and an early return to oral fluids. Thirty mL/kg of saline with routine boluses and 3 L of Hartmann's risk pulmonary oedema. Withholding fluid risks dehydration and delirium. Dextrose saline at 2.5 L is excessive water and risks hyponatraemia in an elderly woman with high ADH after surgery.`,
    },
    {
      id: `q16`,
      question: `Six hours after an elective laparotomy, a 70 kg man has passed 20 mL/h of urine for two hours. He is warm, heart rate 82/min, blood pressure 132/78 mmHg, capillary refill under 2 seconds, lactate 1.0 mmol/L. He has a urinary catheter. What should you do first?`,
      options: [
        `Give a 1 L crystalloid bolus over 30 minutes`,
        `Give furosemide 40 mg IV`,
        `Start a low-dose dopamine infusion`,
        `Increase his maintenance infusion to 200 mL/h`,
        `Check and flush the catheter and reassess clinically, recognising likely stress-related oliguria`,
      ],
      correctAnswer: 4,
      explanation: `He is well perfused, and modest oliguria early after surgery commonly reflects ADH and aldosterone rather than hypovolaemia. First exclude a blocked catheter, then review the cumulative balance and trend. A fluid challenge is indicated only if there are signs of hypoperfusion; reflex boluses or a high maintenance rate cause oedema without protecting the kidneys. Furosemide may increase urine without improving renal outcomes and can worsen hypovolaemia. Low-dose dopamine has no proven renal protective effect.`,
    },
    {
      id: `q17`,
      question: `A 66-year-old man with community-acquired pneumonia has a sodium of 127 mmol/L on routine bloods. He is clinically euvolaemic and has no neurological symptoms. Plasma osmolality 258 mOsm/kg, urine osmolality 480 mOsm/kg, urine sodium 52 mmol/L, normal thyroid function and cortisol, no diuretics. What is the most appropriate management?`,
      options: [
        `0.9% sodium chloride infusion at 125 mL/h`,
        `5% dextrose at maintenance rate`,
        `Fluid restriction to about 800–1,000 mL/day and treatment of the pneumonia`,
        `150 mL of 3% saline every 20 minutes until sodium is 135`,
        `Furosemide 80 mg IV twice daily alone`,
      ],
      correctAnswer: 2,
      explanation: `These findings meet the criteria for SIADH, here due to pneumonia, without symptoms, so treatment is fluid restriction and management of the cause, with regular sodium checks. In SIADH the kidney excretes infused sodium in concentrated urine and retains water, so 0.9% saline may lower the sodium further. Dextrose is free water and worsens it. Hypertonic saline is reserved for moderately severe or severe symptoms, and targeting 135 would overcorrect. Furosemide alone causes volume depletion.`,
    },
    {
      id: `q18`,
      question: `A 70 kg elderly man from a care home is admitted drowsy after several days of poor intake. Plasma sodium is 160 mmol/L; he is not hypotensive. Approximately what is his free water deficit, and how should it be corrected?`,
      options: [
        `1 L, given as 0.9% saline over 2 hours`,
        `2.5 L, given as 5% dextrose over 6 hours`,
        `3.5 L, given as 0.45% saline over 12 hours`,
        `About 5 L, replaced over roughly 48 hours aiming to lower sodium by no more than 10–12 mmol/L per day`,
        `10 L, replaced within 24 hours to prevent seizures`,
      ],
      correctAnswer: 3,
      explanation: `Total body water in an elderly man is about 0.5 × 70 = 35 L. Deficit = 35 × (160 ÷ 140 minus 1) = 5 L, plus ongoing losses. Chronic hypernatraemia should be corrected by no more than 10–12 mmol/L per 24 hours to avoid cerebral oedema, so replacement is spread over about 48 hours, enterally where possible or as 5% dextrose, with frequent sodium checks. The other volumes are miscalculations, and 2.5 L over 6 hours or any replacement within 24 hours corrects too quickly.`,
    },
    {
      id: `q19`,
      question: `On the morning after total thyroidectomy for a large multinodular goitre, a 45-year-old woman reports tingling around her mouth and fingers. She has carpopedal spasm. Corrected calcium is 1.72 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `10–20 mL of 10% calcium gluconate diluted in 50–100 mL of 5% dextrose IV over 10 minutes with ECG monitoring, then an infusion`,
        `Oral calcium carbonate 1 g three times daily alone`,
        `10 mL of 10% calcium chloride undiluted into a hand vein over 1 minute`,
        `Intravenous magnesium sulfate alone`,
        `Oral alfacalcidol alone and recheck in 48 hours`,
      ],
      correctAnswer: 0,
      explanation: `Symptomatic hypocalcaemia after thyroidectomy (from parathyroid injury) needs intravenous calcium: 10–20 mL of 10% calcium gluconate diluted and given over 10 minutes with ECG monitoring, followed by an infusion, then oral calcium and activated vitamin D. Oral calcium alone is too slow with tetany. Undiluted calcium chloride into a small hand vein risks severe extravasation necrosis. Magnesium should be checked and corrected but will not treat this alone. Alfacalcidol takes days to act.`,
    },
    {
      id: `q20`,
      question: `A 38-year-old man with an enterocutaneous fistula has a body mass index of 15 kg/m² and has eaten almost nothing for two weeks. Nasojejunal feeding is to start today. Which is the most important measure to prevent a dangerous complication?`,
      options: [
        `Start at the full target of 35 kcal/kg/day to reverse catabolism quickly`,
        `Start at no more than 10 kcal/kg/day, give thiamine before feeding, and monitor and replace phosphate, potassium and magnesium`,
        `Withhold feeding until the serum albumin is normal`,
        `Give 3 L of 5% dextrose daily instead of feed for the first week`,
        `Check albumin weekly as the main marker of refeeding risk`,
      ],
      correctAnswer: 1,
      explanation: `With a BMI under 16 and little intake for over ten days, he is at high risk of refeeding syndrome. NICE CG32 advises starting at no more than 10 kcal/kg/day, increasing over four to seven days, with thiamine and B vitamins before feeding and close monitoring and replacement of phosphate, potassium and magnesium. Full feeding on day one precipitates severe hypophosphataemia. Albumin reflects inflammation and is not a reason to delay feeding or to monitor refeeding. Dextrose alone triggers refeeding and provides no protein.`,
    },
    {
      id: `q21`,
      question: `A 60-year-old woman with acute kidney injury from vomiting and diarrhoea is hypotensive and clearly hypovolaemic. Potassium is 5.6 mmol/L. A colleague says Hartmann's solution must be avoided because it contains potassium. What is the best response?`,
      options: [
        `A balanced crystalloid is acceptable; its 5 mmol/L of potassium rarely raises plasma potassium, and saline-induced acidosis can itself raise potassium`,
        `Withhold all intravenous fluid until the potassium is below 5.0 mmol/L`,
        `Resuscitate with 5% dextrose, which contains no potassium`,
        `Use hydroxyethyl starch, which has no potassium and protects the kidneys`,
        `Infuse 8.4% sodium bicarbonate as the resuscitation fluid`,
      ],
      correctAnswer: 0,
      explanation: `Hartmann's potassium (5 mmol/L) is close to plasma, so infusing it barely changes plasma potassium, while hyperchloraemic acidosis from large volumes of saline shifts potassium out of cells. Either isotonic crystalloid is acceptable with monitoring; restoring volume is what improves renal potassium excretion. Withholding fluid worsens the kidney injury. Dextrose does not expand plasma. Starches increase kidney injury and mortality. Hypertonic bicarbonate is not a resuscitation fluid and causes sodium overload.`,
    },
    {
      id: `q22`,
      question: `In the intensive care unit, a registrar proposes resuscitating a patient with septic shock using hydroxyethyl starch because "it stays in the vessels longer". Which response is best supported by the evidence?`,
      options: [
        `Starch is preferred because it needs a smaller volume than crystalloid`,
        `Starch is safe provided the total dose stays below 50 mL/kg`,
        `Starch is the colloid of choice when renal function is impaired`,
        `Albumin is harmful in sepsis, so starch is the only colloid option`,
        `Starch should be avoided, as trials showed more kidney injury and death, and crystalloid should be used`,
      ],
      correctAnswer: 4,
      explanation: `The 6S trial showed higher mortality and more renal replacement therapy with HES 130/0.42 than with Ringer's acetate in severe sepsis, and CHEST showed more renal replacement therapy than with saline. Regulators restricted and later suspended HES licences. The modest volume-sparing effect did not translate into benefit. No dose threshold makes HES safe in sepsis, and it is especially harmful in renal impairment. SAFE found albumin neither better nor worse than saline overall, so the statement about albumin is wrong.`,
    },
    {
      id: `q23`,
      question: `A 55-year-old man with a peptic pyloric stricture has vomited for six days. He is dehydrated with a metabolic alkalosis, yet his urine pH is 5.0. Which mechanism best explains the acid urine?`,
      options: [
        `Loss of bicarbonate in vomit lowers urinary bicarbonate excretion`,
        `Volume depletion drives aldosterone-mediated sodium reabsorption in exchange for hydrogen ions, which increases as potassium is depleted`,
        `Respiratory compensation for alkalosis raises CO₂ and acidifies the urine directly`,
        `Lactic acidosis from hypoperfusion is excreted in the urine`,
        `Ketone bodies from starvation make the urine acidic`,
      ],
      correctAnswer: 1,
      explanation: `Gastric losses remove hydrogen and chloride ions. With worsening volume depletion, aldosterone drives distal sodium reabsorption in exchange for potassium and hydrogen ions; as potassium becomes depleted, more hydrogen ions are secreted, producing paradoxical aciduria that perpetuates the alkalosis. Vomit contains acid, not bicarbonate. Respiratory compensation is modest and does not explain the urine pH. There is no lactic acidosis in the stem's pattern. Starvation ketones contribute little compared with the renal mechanism and do not explain the classic finding.`,
    },
    {
      id: `q24`,
      question: `A 72-year-old woman is hypotensive (86/50 mmHg) on the ward after a hemicolectomy. After a 500 mL crystalloid bolus her blood pressure and heart rate are unchanged, she has new bibasal crackles, her respiratory rate has risen to 28/min and saturation has fallen from 96% to 90% on air. What is the most appropriate next step?`,
      options: [
        `Give a further 500 mL bolus over 15 minutes`,
        `Give 1 L of crystalloid over 30 minutes`,
        `Stop the fluid, sit her up, give oxygen and obtain urgent senior or critical care review for non-hypovolaemic causes`,
        `Give furosemide 80 mg IV and continue maintenance at 150 mL/h`,
        `Change to 5% dextrose to avoid sodium loading`,
      ],
      correctAnswer: 2,
      explanation: `She did not respond to fluid and now has signs of pulmonary oedema, which are stop criteria for a fluid challenge. Hypotension unresponsive to fluid suggests cardiogenic shock (for example a perioperative myocardial infarction), sepsis needing vasopressors, bleeding or an obstructive cause, all needing urgent senior input, ECG and investigations. More boluses will worsen oxygenation. Furosemide in a hypotensive patient may worsen perfusion and does not address the cause, and continuing high maintenance makes no sense. Dextrose is not a solution.`,
    },
    {
      id: `q25`,
      question: `A 47-year-old woman has a new ileostomy producing 1.5 L/day. She drinks large amounts of water and tea because she feels thirsty, and her urine output is low. What is the best approach to her fluid management?`,
      options: [
        `Encourage more plain water to replace stoma losses`,
        `Replace losses with 5% dextrose intravenously`,
        `Replace losses with dextrose saline (4.3%/0.18%)`,
        `Replace losses with isotonic crystalloid containing potassium, restrict hypotonic drinks and give a high-sodium oral rehydration solution`,
        `Restrict all oral and intravenous fluids to reduce stoma output`,
      ],
      correctAnswer: 3,
      explanation: `Ileostomy fluid contains about 140 mmol/L of sodium, so losses are replaced millilitre for millilitre with 0.9% saline or balanced crystalloid with potassium. Hypotonic drinks draw sodium into the bowel lumen and increase output, so they are restricted, and a solution with at least 90 mmol/L of sodium, such as St Mark's, is used orally. Water, 5% dextrose and dextrose saline do not replace sodium and worsen depletion. Restricting all fluid would cause dehydration and kidney injury. Check magnesium too.`,
    },
  ],
};

export default article;
