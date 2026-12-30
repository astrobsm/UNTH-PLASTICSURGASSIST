import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Fluid, Electrolyte and Acid–Base Management in Surgery',
  overview: `Every surgical patient receives a fluid prescription, and almost every serious surgical illness disturbs water, sodium, potassium or hydrogen ion balance. Vomiting from gastric outlet obstruction, a closed loop of strangulated bowel, typhoid ileal perforation with peritonitis, a high-output enterocutaneous fistula, a major burn, crush injury, the stress response after laparotomy and the hypotonic drip left running overnight on a child all produce predictable, measurable and largely preventable derangements. Intravenous fluids are drugs: they have indications, doses, contraindications and adverse effects, and their misuse is a recognised cause of avoidable death. The United Kingdom National Patient Safety Agency issued an alert in 2007 after children died from hyponatraemia caused by hypotonic postoperative fluids, and the National Confidential Enquiry into Patient Outcome and Death in the UK has repeatedly identified poor fluid prescribing in surgical deaths.

In West African practice the problems are sharpened by late presentation, delayed or unavailable laboratory results, limited access to blood gas analysis, intermittent supply of balanced crystalloids and 3% saline, gravity infusion sets without pumps, and wards where fluid balance charts are hard to keep accurately. The safe surgeon therefore needs two skills at once: a firm grasp of the physiology that allows the right decision from first principles, and a disciplined bedside routine of assessment, prescription and reassessment that works even when the laboratory does not.

This lecture begins with the body fluid compartments, osmolality and tonicity, and the forces governing fluid movement, including the revised Starling principle and the endothelial glycocalyx. It then covers the hormonal regulation of water and sodium and the surgical stress response, clinical and laboratory assessment of fluid status, the composition and choice of intravenous fluids with the evidence behind them, and a structured approach to prescribing based on the five Rs of resuscitation, routine maintenance, replacement, redistribution and reassessment. Perioperative fluid management, disorders of sodium, potassium, calcium, magnesium and phosphate, and a systematic approach to acid–base interpretation follow. The final sections deal with surgical problem areas (gastrointestinal losses and fistulae, burns, transurethral resection syndrome, refeeding), special groups (children, older adults and pregnant women), complications of fluid therapy, and safe practice in resource-limited settings. The examiner in the WACS and NPMCN Part I examinations expects you to calculate, interpret and justify, not merely recall numbers; the worked examples and self-assessment questions are written with that in mind.`,
  learningObjectives: [
    'Describe the body fluid compartments, their composition and the physiological principles (osmolality, tonicity, Starling forces and the glycocalyx) that govern fluid distribution',
    'Explain the hormonal regulation of water and sodium balance and how the metabolic response to surgery alters it',
    'Assess fluid status clinically and with laboratory tests, and interpret urine output, urea, creatinine, haematocrit and lactate in context',
    'Compare the composition, distribution and evidence base of the common crystalloids, colloids and blood products, and choose an appropriate fluid for resuscitation, maintenance and replacement',
    'Calculate maintenance and replacement requirements for adults and children, including the Holliday–Segar method, burns formulae, free water deficit and drip rates',
    'Recognise, investigate and manage disorders of sodium, potassium, calcium, magnesium and phosphate, including the emergency treatment of severe hyponatraemia, hyperkalaemia and hypocalcaemia',
    'Interpret an arterial blood gas systematically, including compensation, the anion gap and mixed disorders, and relate the findings to surgical conditions',
    'Adapt fluid and electrolyte management safely for children, older adults, pregnant women and resource-limited settings'
  ],
  sections: [
    {
      title: 'Body Fluid Compartments and Their Composition',
      content: `Water is the largest single constituent of the body. In a lean young adult man total body water (TBW) is about 60% of body weight, about 42 L in a 70 kg man. Because adipose tissue contains little water, TBW is lower in women (about 50–55%), in the obese and in the elderly (about 45–50%), and higher in infants (about 75–80% at term and higher still in preterm neonates). These differences matter: the same fluid loss is proportionately more dangerous in an infant, and an obese patient prescribed fluid by actual body weight will be overloaded.

TBW is divided into two main compartments separated by cell membranes. About two thirds (roughly 40% of body weight) is intracellular fluid (ICF), and one third (roughly 20% of body weight) is extracellular fluid (ECF). The ECF is further divided by the capillary endothelium into interstitial fluid (about three quarters of ECF, 15% of body weight) and plasma (about one quarter of ECF, 5% of body weight, roughly 3.5 L). Blood volume, plasma plus red cells, is about 70 mL/kg in adults, 80 mL/kg in children and 85–90 mL/kg in neonates. A small transcellular compartment (cerebrospinal, synovial, pleural, peritoneal and gastrointestinal fluid) is normally negligible but becomes important when the gut is obstructed or the peritoneum inflamed.

| Compartment | Share of body weight | Volume in 70 kg man | Main cation | Main anions |
| --- | --- | --- | --- | --- |
| Total body water | 60% | about 42 L | – | – |
| Intracellular fluid | 40% | about 28 L | Potassium (about 150 mmol/L) | Phosphate, proteins |
| Extracellular fluid | 20% | about 14 L | Sodium (about 140 mmol/L) | Chloride, bicarbonate |
| Interstitial fluid | 15% | about 10.5 L | Sodium | Chloride, bicarbonate |
| Plasma | 5% | about 3.5 L | Sodium | Chloride, bicarbonate, albumin |

The asymmetric distribution of sodium and potassium is maintained by the sodium–potassium ATPase pump, which uses a large fraction of resting energy expenditure. When cells are starved of oxygen, as in shock, the pump fails, sodium and water enter cells and potassium leaks out. Roughly 98% of total body potassium is intracellular, which is why the serum potassium is a poor guide to total body stores and why cell lysis, acidosis and insulin deficiency raise it quickly.`,
      subsections: [
        {
          title: 'Osmolality, Osmolarity and Tonicity',
          content: `Osmolality is the number of osmotically active particles per kilogram of water (mOsm/kg); osmolarity is per litre of solution. Normal plasma osmolality is about 275–295 mOsm/kg. It can be estimated as 2 × sodium + glucose + urea (all in mmol/L). The difference between measured and calculated osmolality, the osmolar gap, is normally under about 10 mOsm/kg; a raised gap suggests an unmeasured osmole such as ethanol, methanol, ethylene glycol, mannitol or glycine absorbed during endoscopic surgery.

Tonicity, or effective osmolality, refers only to solutes that do not cross cell membranes freely and therefore move water. Sodium and glucose (in the absence of insulin) are effective osmoles; urea crosses membranes and is an ineffective osmole. This is why uraemia raises osmolality without shrinking cells, whereas hypernatraemia and hyperglycaemia draw water out of cells, including brain cells.

A fluid can be iso-osmolar in the bag yet hypotonic in the body. Five per cent dextrose has an osmolarity of about 278 mOsm/L, but the glucose is metabolised within minutes and the net effect is the infusion of free water, which distributes across all compartments in proportion to their size. Only about one twelfth of an infused litre of 5% dextrose remains in the plasma. Isotonic sodium-containing crystalloids, by contrast, distribute through the ECF only, so roughly a quarter to a fifth remains intravascular once equilibration is complete.`
        },
        {
          title: 'Starling Forces and the Glycocalyx',
          content: `The classical Starling principle describes filtration across the capillary wall as the balance between hydrostatic pressure pushing fluid out and plasma oncotic pressure (mainly from albumin, about 25 mmHg) holding it in, with filtration at the arterial end and reabsorption at the venous end. Modern work has refined this. The luminal surface of the endothelium is lined by the glycocalyx, a layer of proteoglycans and glycoproteins that acts as the true semipermeable barrier. The oncotic pressure that matters is the difference between plasma and the small space just beneath the glycocalyx, not the interstitium as a whole.

The revised Starling principle has three practical consequences. First, in most capillaries there is no sustained venous reabsorption; filtered fluid returns to the circulation mainly through lymphatics. Second, colloids are not as volume-sparing as once believed: in clinical trials the ratio of crystalloid to colloid volume needed for the same haemodynamic effect has been nearer 1.5 to 1 than the theoretical ratio of 3 or 4 to 1, and third, the glycocalyx is damaged by sepsis, ischaemia–reperfusion, surgery, hyperglycaemia and hypervolaemia itself (atrial natriuretic peptide released by overfilling sheds the glycocalyx). Overzealous infusion therefore increases capillary leak and tissue oedema, impairing wound and anastomotic healing, gut function and gas exchange.

The old concept of a third space, a non-functional extracellular compartment that sequestered fluid after surgery and had to be filled with large crystalloid volumes, has largely been abandoned. Fluid lost into oedematous tissue and the bowel wall is real, but it is a consequence of capillary leak and excessive infusion, not a deficit that requires replacement by more fluid.`
        }
      ]
    },
    {
      title: 'Regulation of Water and Sodium Balance',
      content: `Water balance and sodium balance are controlled by separate but interacting systems, and confusing the two is the root of most errors in managing sodium disorders. The serum sodium concentration reflects the ratio of sodium to water and is regulated mainly by water handling. Total body sodium determines ECF volume and is regulated by the kidney's handling of salt.

A healthy adult takes in and loses about 2.5 L of water a day. Losses comprise urine (about 1,500 mL), insensible loss through skin and lungs (about 700–1,000 mL, rising by roughly 10% for each degree Celsius of fever and much more with tachypnoea, open wounds or a hot environment) and faeces (about 100–200 mL). Metabolism produces about 300 mL of water daily. The kidney must excrete a solute load of about 600–800 mOsm/day; because maximum urine concentration in adults is about 1,200 mOsm/kg, the minimum obligatory urine volume is roughly 500 mL/day. Neonates and older adults concentrate urine less well and need more water to excrete the same solute load.`,
      subsections: [
        {
          title: 'Antidiuretic Hormone and Thirst',
          content: `Antidiuretic hormone (ADH, arginine vasopressin) is synthesised in the supraoptic and paraventricular nuclei of the hypothalamus and released from the posterior pituitary. Osmoreceptors trigger release when plasma osmolality rises by as little as 1–2%. ADH acts on V2 receptors in the collecting duct, inserting aquaporin-2 water channels and concentrating the urine. Thirst is triggered at a slightly higher osmolality and is the main defence against hypernatraemia; hypernatraemia therefore occurs mainly in those who cannot drink or ask for water: the unconscious, intubated, sedated, very young and very old.

ADH is also released by non-osmotic stimuli: a fall in effective circulating volume of more than about 10%, pain, nausea and vomiting, stress, surgery, positive pressure ventilation, intracranial pathology, pulmonary disease and drugs including opioids, carbamazepine, selective serotonin reuptake inhibitors, cyclophosphamide and vincristine. When volume and osmolality conflict, volume wins: a hypovolaemic patient will retain water and become hyponatraemic rather than allow the circulation to collapse. This is the physiological basis of postoperative hyponatraemia.`
        },
        {
          title: 'Renin–Angiotensin–Aldosterone and Natriuretic Peptides',
          content: `Sodium balance is sensed as effective arterial blood volume by baroreceptors in the carotid sinus, aortic arch, atria and the juxtaglomerular apparatus of the kidney. Reduced renal perfusion and sympathetic stimulation release renin, which converts angiotensinogen to angiotensin I; angiotensin-converting enzyme then produces angiotensin II, a potent vasoconstrictor that also stimulates proximal tubular sodium reabsorption, thirst, ADH release and aldosterone secretion from the zona glomerulosa. Aldosterone acts on the distal nephron to reabsorb sodium in exchange for potassium and hydrogen ions, which is why volume depletion with high aldosterone tends to cause hypokalaemia and metabolic alkalosis.

Atrial and brain natriuretic peptides are released in response to atrial and ventricular stretch, promote sodium excretion and oppose the renin–angiotensin system. Drugs commonly given to surgical patients modify these systems: angiotensin-converting enzyme inhibitors, angiotensin receptor blockers, spironolactone and non-steroidal anti-inflammatory drugs impair potassium excretion and renal autoregulation, and loop and thiazide diuretics cause sodium, potassium and magnesium loss.`
        },
        {
          title: 'The Metabolic Response to Surgery',
          content: `Tissue injury, pain, hypovolaemia and anaesthesia trigger the neuroendocrine stress response: increased sympathetic activity, cortisol, catecholamines, ADH, renin, aldosterone and growth hormone. For the first 24–72 hours after major surgery the kidney avidly retains sodium and water. Urine output commonly falls to around 0.5 mL/kg/h even when the patient is adequately filled, urinary sodium falls and the ability to excrete a water load is impaired.

The practical consequences are threefold. Low urine output in the first postoperative day is often physiological and must be interpreted together with the whole clinical picture rather than treated automatically with repeated boluses. Patients given hypotonic fluids in this period are at high risk of hyponatraemia. Patients given generous saline accumulate sodium that they cannot excrete for days; a positive balance of several litres after major abdominal surgery is associated with weight gain, ileus, oedema and complications. The goal after surgery is therefore to give what is needed, monitor closely and return to oral intake as early as possible.`
        }
      ]
    },
    {
      title: 'Clinical and Laboratory Assessment of Fluid Status',
      content: `No single sign or test measures fluid status reliably. Assessment combines the history, examination, charts and investigations, and is repeated, because the response to treatment is often more informative than any single measurement.

The history identifies the likely deficit and its composition: duration and volume of vomiting, diarrhoea, stoma or fistula output, nasogastric aspirates, drain losses, polyuria, fever, intake, bleeding and the fluids already given. Medication history (diuretics, angiotensin-converting enzyme inhibitors, steroids, laxatives) and comorbidity (heart failure, renal disease, cirrhosis, diabetes) change both the diagnosis and the safe rate of correction.

Examination looks for signs of ECF depletion or excess. Signs of depletion include thirst, dry mucous membranes, reduced skin turgor (unreliable in the elderly), sunken eyes, tachycardia, postural hypotension, cool peripheries, capillary refill over 2 seconds, a low or invisible jugular venous pressure, oliguria and altered consciousness. Signs of overload include a raised jugular venous pressure, peripheral and sacral oedema, basal crackles, a third heart sound, tachypnoea, falling oxygen saturation and weight gain.

| Feature | Mild (about 3–5% weight) | Moderate (about 6–9%) | Severe (10% or more) |
| --- | --- | --- | --- |
| Thirst and mucosa | Thirsty, mucosa slightly dry | Very thirsty, dry mucosa | Too ill to drink, parched |
| Pulse | Normal | Tachycardia | Marked tachycardia, weak pulse |
| Blood pressure | Normal | Postural drop | Hypotension |
| Capillary refill | Normal | Delayed | Markedly delayed, mottled skin |
| Urine output | Slightly reduced | Oliguria | Oliguria or anuria |
| Mental state | Alert | Restless or lethargic | Drowsy, confused or comatose |

The percentages in this table are approximate; clinical estimation of the degree of dehydration is imprecise in both adults and children, and the response to measured fluid is the real test.`,
      subsections: [
        {
          title: 'Charts, Weight and Urine Output',
          content: `Daily weight on the same scale is the most accurate bedside measure of change in total body water; in the short term, a change of 1 kg represents about 1 L of fluid. Fluid balance charts are often inaccurate because insensible losses and unmeasured losses are omitted, but a cumulative chart reviewed daily still reveals trends such as a steadily rising positive balance.

Urine output is a useful but imperfect marker of renal perfusion. In adults the usual target is at least 0.5 mL/kg/h; in children 1 mL/kg/h; in infants 1–2 mL/kg/h. Before attributing oliguria to hypovolaemia, check that the catheter is not blocked or kinked and that the bladder is not palpable. Remember that the stress response reduces urine output after surgery, that osmotic diuresis (glycosuria, mannitol, contrast) maintains urine output despite hypovolaemia, and that established acute kidney injury produces oliguria that fluid will not correct.`
        },
        {
          title: 'Laboratory Tests and Their Interpretation',
          content: `- **Urea and creatinine:** a urea rising out of proportion to creatinine suggests pre-renal hypovolaemia, but also occurs with upper gastrointestinal bleeding, catabolism and steroid therapy.
- **Haematocrit and haemoglobin:** a rising haematocrit indicates haemoconcentration from plasma loss (for example in burns or peritonitis); in haemorrhage the haemoglobin falls only after fluid has redistributed or been infused.
- **Serum sodium:** reflects water relative to sodium and does not by itself indicate volume status.
- **Urinary sodium and osmolality:** a urinary sodium under 20 mmol/L suggests renal sodium conservation (hypovolaemia with intact kidneys), unless the patient has received diuretics; urine osmolality shows whether ADH is acting.
- **Lactate and base deficit:** markers of tissue hypoperfusion; serial values are more useful than a single result.
- **Albumin:** falls quickly in inflammation and dilution and is a poor nutritional or volume marker in the acute phase.
- **Blood glucose:** essential in children, diabetics and patients on dextrose infusions.

Dynamic assessment is often more useful than static measurements. A fluid challenge (for example 250–500 mL of crystalloid over 15 minutes in an adult) with measurement of pulse, blood pressure, capillary refill, urine output and lactate tests whether the patient is fluid responsive. A passive leg raise produces an internal autotransfusion of about 300 mL and, where cardiac output can be measured, predicts fluid responsiveness without giving any fluid. Central venous pressure as a single value is a poor predictor of fluid responsiveness and should not be used alone to direct resuscitation.`
        }
      ]
    },
    {
      title: 'Intravenous Fluids: Composition and Evidence',
      content: `Intravenous fluids fall into three groups: crystalloids (solutions of electrolytes and/or glucose in water), colloids (solutions containing large molecules that remain longer in the circulation) and blood products. Knowing the composition of each fluid allows you to predict where it will go and what it will do to the patient's sodium, chloride and acid–base status.

| Fluid | Sodium (mmol/L) | Potassium (mmol/L) | Chloride (mmol/L) | Buffer (mmol/L) | Approximate osmolarity |
| --- | --- | --- | --- | --- | --- |
| Plasma (reference) | 135–145 | 3.5–5.0 | 95–105 | Bicarbonate 22–26 | 275–295 |
| 0.9% sodium chloride | 154 | 0 | 154 | None | 308 |
| Hartmann's solution | 131 | 5 | 111 | Lactate 29 | 278 |
| Ringer's lactate | 130 | 4 | 109 | Lactate 28 | 273 |
| Plasma-Lyte 148 | 140 | 5 | 98 | Acetate 27, gluconate 23 | 294 |
| 5% dextrose | 0 | 0 | 0 | None | 278 (glucose 50 g/L) |
| 4% dextrose with 0.18% saline | 30 | 0 | 30 | None | about 285 (glucose 40 g/L) |
| 4.3% dextrose with 0.18% saline | 30 | 0 | 30 | None | about 300 (glucose 43 g/L) |

Hartmann's and Ringer's lactate also contain calcium (about 2 mmol/L and 1.5 mmol/L respectively); Plasma-Lyte 148 contains magnesium 1.5 mmol/L. The calcium in lactated solutions means they should not be run through the same line as citrated blood, although compatibility with blood is less of a problem in practice than once believed.`,
      subsections: [
        {
          title: 'Crystalloids: Saline Versus Balanced Solutions',
          content: `0.9% sodium chloride is called normal saline, but it is not physiological: its chloride concentration is about 50% higher than plasma and it contains no buffer. Large volumes cause hyperchloraemic metabolic acidosis, and in animal and human volunteer studies high chloride loads reduce renal blood flow. Balanced crystalloids (Hartmann's, Ringer's lactate, Plasma-Lyte) have a chloride content closer to plasma and contain a metabolisable anion that generates bicarbonate.

Large pragmatic trials have compared them. The SMART trial in about 15,000 critically ill adults (Semler and colleagues, 2018) found a small reduction in the composite of death, new renal replacement therapy or persistent renal dysfunction with balanced crystalloids. The SPLIT, PLUS and BaSICS trials found no significant difference in mortality. The reasonable summary is that balanced crystalloids are an appropriate default for resuscitation and replacement in most surgical patients, that saline is preferred where chloride is needed (hypochloraemic alkalosis from vomiting) or where hypotonicity must be avoided (traumatic brain injury; Hartmann's and Ringer's lactate are mildly hypotonic), and that the volume given matters more than the brand.

Lactate in Hartmann's is metabolised mainly by the liver to bicarbonate. It does not worsen lactic acidosis in shock in any clinically important way, and Hartmann's is not contraindicated in hyperkalaemia: its potassium content (5 mmol/L) is lower than that of a hyperkalaemic patient's plasma, and saline-induced acidosis tends to raise potassium more.`
        },
        {
          title: 'Colloids and Albumin',
          content: `Colloids include human albumin (4–5% and 20%), gelatins (succinylated or urea-linked) and hydroxyethyl starches. Dextrans are now rarely used. The theoretical advantage of colloids, a smaller volume for the same expansion, is smaller than expected in practice because of glycocalyx damage.

Key trial evidence:
- The SAFE study (Finfer and colleagues, 2004) found that 4% albumin and 0.9% saline gave similar 28-day mortality in about 7,000 intensive care patients, but a subgroup analysis showed higher mortality with albumin in traumatic brain injury.
- The 6S and CHEST trials (both 2012) showed that hydroxyethyl starch increased the need for renal replacement therapy, and in 6S increased mortality, in septic and critically ill patients. European regulators have since severely restricted, and then moved to withdraw, starch solutions; they should not be used in sepsis, critical illness, burns or renal impairment.
- Gelatins carry a risk of anaphylactoid reactions and have no proven outcome advantage over crystalloids.

Albumin 20% has defined uses: after large-volume paracentesis in cirrhosis, in hepatorenal syndrome and occasionally in severe hypoalbuminaemia with resistant oedema in specialist hands. It is expensive and not a treatment for low albumin in the surgical patient.`
        },
        {
          title: 'Blood and Blood Products',
          content: `Red cells are the only fluid that restores oxygen-carrying capacity. In haemorrhage, crystalloid should be limited and blood given early, ideally in a balanced ratio with plasma and platelets as part of damage control resuscitation; this is covered in detail in the lecture on shock. Outside active bleeding, restrictive transfusion thresholds (haemoglobin about 70 g/L in most stable adults, higher in acute coronary syndromes) are supported by randomised trials. Each unit of red cells raises the haemoglobin by roughly 10 g/L in an average adult. Before major elective surgery the maximum allowable blood loss can be estimated as estimated blood volume × (starting haematocrit − lowest acceptable haematocrit) ÷ starting haematocrit; for a 70 kg adult (blood volume about 4,900 mL) with a haematocrit falling from 0.40 to an accepted 0.25 this is about 1,800 mL. The figure helps plan cross-matching and the timing of transfusion, but clinical signs and measured haemoglobin override it. Remember that stored blood is a source of potassium, citrate (which binds calcium) and cold, all of which matter in massive transfusion.`
        }
      ]
    },
    {
      title: 'Prescribing and Resuscitation: The Five Rs',
      content: `The NICE guideline on intravenous fluid therapy in adults in hospital (CG174) organises prescribing around five Rs: Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment. Before prescribing, ask whether the patient needs intravenous fluid at all. If the patient can drink or take enteral feeds, that route is safer and cheaper; intravenous fluid should be stopped as soon as it is no longer needed.

A fluid prescription should state the fluid, the volume, the rate and the reason (resuscitation, maintenance or replacement), and should be reviewed clinically at least daily. Electrolytes should be measured daily in patients receiving resuscitation or replacement fluid, in children and whenever losses are large or the patient is unstable; NICE allows less frequent checks (for example twice weekly) in stable adults on maintenance fluid alone, and local protocols vary.`,
      subsections: [
        {
          title: 'Routine Maintenance in Adults',
          content: `NICE recommends that adults needing routine maintenance receive approximately:
- **Water:** 25–30 mL/kg/day.
- **Potassium, sodium and chloride:** about 1 mmol/kg/day of each.
- **Glucose:** 50–100 g/day to limit starvation ketosis (this does not meet nutritional needs).

For a 70 kg adult this means roughly 1,750–2,100 mL of water, 70 mmol of sodium and 70 mmol of potassium per day. One practical regimen is about 2 L of 4% dextrose with 0.18% saline with 20–40 mmol of potassium chloride per litre over 24 hours, or a combination of 0.9% saline and 5% dextrose providing similar totals. Prescribe by ideal body weight in the obese. Consider a lower volume of 20–25 mL/kg/day in older or frail patients, those with renal impairment or heart failure, and those who are malnourished and at risk of refeeding syndrome.

Maintenance fluid is often given in excess because insensible losses are overestimated and because drugs, flushes and feeds are not counted. Hypotonic maintenance fluid in the early postoperative period carries a risk of hyponatraemia; in patients at high risk, isotonic maintenance with careful volume control and daily sodium measurement is increasingly preferred.`
        },
        {
          title: 'Replacement of Ongoing Losses',
          content: `Replacement fluid covers losses over and above normal maintenance: gastrointestinal, drain, stoma, fistula, burn, polyuric and insensible losses from fever or open abdomen. Estimate the volume from charts and the composition from the source, and replace with a fluid of similar composition.

| Source | Typical volume per day | Sodium (mmol/L) | Potassium (mmol/L) | Chloride (mmol/L) | Bicarbonate (mmol/L) |
| --- | --- | --- | --- | --- | --- |
| Saliva | 1,000–1,500 mL | 10–40 | 20–30 | 10–30 | 20–30 |
| Stomach | 1,500–2,500 mL | 40–70 | 10–15 | 100–140 | 0 |
| Bile | 500–1,000 mL | 130–150 | 5–10 | 90–110 | 30–40 |
| Pancreatic juice | 500–1,000 mL | 130–150 | 5–10 | 50–80 | 70–110 |
| Small bowel and fresh ileostomy | 1,000–3,000 mL | 110–140 | 5–10 | 90–120 | 20–40 |
| Diarrhoea | Variable | 30–140 | 20–80 | 30–120 | 20–50 |

These are approximate ranges; published values vary. The important patterns are that gastric juice is rich in hydrogen and chloride, pancreatic and biliary secretions are rich in bicarbonate, small bowel losses are nearly isotonic with plasma, and diarrhoea and colonic fluid are relatively rich in potassium. Gastric losses are usually replaced with 0.9% saline with added potassium chloride; small bowel, biliary and pancreatic losses with a balanced crystalloid, adding bicarbonate only for large pancreatic or duodenal fistula losses with documented acidosis.`
        },
        {
          title: 'Redistribution and Reassessment',
          content: `Redistribution refers to patients whose fluid is in the wrong place: those with sepsis and capillary leak, hypoalbuminaemia, ascites, gross oedema, cardiac, renal or hepatic failure. They may be intravascularly depleted yet total body overloaded. Such patients need smaller, more frequent reassessed boluses, early vasopressor support in sepsis, and senior or critical care input rather than a generic regimen.

Reassessment is the step most often omitted. Every patient on intravenous fluids should have a daily review of clinical status, weight, fluid balance, electrolytes and the original indication. The question is always whether the patient still needs intravenous fluid, and if so whether the type, volume and rate are still correct.`
        },
        {
          title: 'Resuscitation Boluses and Targets',
          content: `Resuscitation fluid restores intravascular volume in a patient with hypovolaemia or hypoperfusion. The approach should be structured: recognise the need (tachycardia, hypotension, delayed capillary refill, oliguria, altered mentation, raised lactate), control the source of loss, give a measured bolus, reassess and repeat as needed.

For adults NICE recommends a bolus of 500 mL of crystalloid containing sodium in the range 130–154 mmol/L over less than 15 minutes, followed by reassessment. After about 2,000 mL without improvement, seek expert help. In patients with cardiac failure, frail elderly patients or those with known renal impairment, smaller boluses of 250 mL are prudent.

The goals of resuscitation are physiological, not numerical: a falling heart rate, a rising blood pressure, warm peripheries, capillary refill under 2 seconds, improving mental state, urine output of at least 0.5 mL/kg/h and falling lactate. Continued large-volume crystalloid infusion in a patient who is not responding is harmful; it suggests ongoing bleeding, sepsis needing source control and vasopressors, or a cardiac or obstructive cause of shock.`
        },
        {
          title: 'Haemorrhage and Trauma',
          content: `In haemorrhagic shock crystalloid dilutes clotting factors, worsens acidosis and hypothermia and increases bleeding. The modern approach is damage control resuscitation: early control of bleeding, permissive hypotension in penetrating trauma without head injury until surgical control (a palpable radial pulse or systolic about 80–90 mmHg), early blood and plasma, tranexamic acid within 3 hours of injury, and prevention of hypothermia. ATLS (10th edition) recommends an initial bolus of 1 L of warmed isotonic crystalloid in adults and 20 mL/kg in children, with early blood if there is no sustained response. In traumatic brain injury hypotension is particularly harmful and a higher pressure is maintained.`
        },
        {
          title: 'Sepsis and Children: The FEAST Lesson',
          content: `In sepsis with hypoperfusion, the Surviving Sepsis Campaign 2021 suggests at least 30 mL/kg of intravenous crystalloid within the first 3 hours for adults, given in boluses with reassessment, early antibiotics, source control and vasopressors if hypotension persists. This recommendation is weak and based on low-quality evidence; the volume should be individualised.

The FEAST trial (Maitland and colleagues, 2011) is essential knowledge for any doctor working in Africa. In more than 3,000 children with severe febrile illness and impaired perfusion in Kenya, Uganda and Tanzania, fluid boluses of 20–40 mL/kg of saline or albumin increased 48-hour mortality compared with no bolus (maintenance fluids only). Children with severe hypotension were not part of the main comparison, children with gastroenteritis, severe malnutrition, burns or trauma were excluded, and the findings apply most directly to settings without intensive care. FEAST does not mean that children with hypovolaemia from gastroenteritis, burns or haemorrhage should not receive fluid; it means that liberal boluses for febrile illness with poor perfusion, often from malaria or sepsis with severe anaemia, are not benign and that each bolus must be justified and reassessed.`
        }
      ]
    },
    {
      title: 'Perioperative Fluid Management',
      content: `Perioperative fluid therapy aims to keep the patient euvolaemic: to avoid both the hypovolaemia that causes organ hypoperfusion and the overload that causes oedema, ileus and cardiopulmonary complications. Enhanced recovery after surgery (ERAS) programmes integrate fluid management with reduced fasting, early feeding and early mobilisation.`,
      subsections: [
        {
          title: 'Before Surgery',
          content: `Prolonged fasting produces dehydration and insulin resistance without reducing aspiration risk. Most anaesthetic guidelines allow clear fluids until 2 hours before anaesthesia and food until 6 hours before, with breast milk until 4 hours in infants. Some recent paediatric anaesthesia consensus statements allow clear fluids until 1 hour before induction in children, and local policy should be followed. Carbohydrate drinks the evening before and 2 hours before surgery are part of many ERAS protocols, although caution is needed in diabetes and gastroparesis. Mechanical bowel preparation causes significant fluid and electrolyte loss and, where it is used, intravenous or oral replacement should be planned.

The patient presenting for emergency surgery with peritonitis, obstruction or perforation is often severely depleted. Resuscitate before induction, because anaesthesia abolishes sympathetic compensation and can precipitate profound hypotension. Resuscitation should not delay source control in patients who fail to respond, such as those with ongoing haemorrhage or necrotic bowel; the operation is part of the resuscitation.`
        },
        {
          title: 'During Surgery',
          content: `Intraoperative needs include replacement of preoperative deficit, blood loss, evaporative loss from open cavities and anaesthetic vasodilatation (which is better treated with a vasopressor than with repeated fluid). Two approaches dominated past debate: liberal regimens and restrictive regimens. The RELIEF trial (Myles and colleagues, 2018) randomised about 3,000 patients undergoing major abdominal surgery and found that a restrictive regimen did not improve disability-free survival and was associated with more acute kidney injury and surgical site infection than a moderately liberal regimen. The current position is a moderately liberal, near-zero balance strategy: avoid both excess and deficit.

Goal-directed fluid therapy uses stroke volume or cardiac output monitoring (oesophageal Doppler, pulse contour analysis) to give boluses only when they increase stroke volume. It has been shown to reduce complications in some high-risk patients, particularly in studies from before ERAS, but its benefit in fully implemented ERAS pathways is less certain. Where such monitoring is not available, which is the usual situation in Nigerian theatres, careful attention to blood loss, urine output, heart rate trends and the anaesthetist's clinical judgement remain the mainstays.`
        },
        {
          title: 'After Surgery',
          content: `The stress response causes sodium and water retention for 24–72 hours. Postoperative fluids should therefore be modest, with early resumption of oral intake when the gut allows; after many operations, including uncomplicated colorectal resections in ERAS programmes, patients can drink on the day of surgery.

When reviewing a postoperative patient, distinguish:
- Physiological low urine output in a warm, well-perfused patient with normal heart rate and lactate, which needs observation rather than repeated boluses.
- True hypovolaemia from bleeding, third spacing into the bowel or ongoing losses, which needs measured fluid and identification of the cause.
- Early sepsis or anastomotic leak, in which tachycardia and oliguria are warning signs that must not be masked by fluid alone.
- Acute kidney injury, which may need fluid restriction rather than more fluid once euvolaemia is established.

Daily electrolytes and weight, documentation of all losses and a clear plan to stop intravenous fluids are the hallmarks of good postoperative care.`
        }
      ]
    },
    {
      title: 'Disorders of Sodium Concentration',
      content: `The normal serum sodium is 135–145 mmol/L. Disorders of sodium concentration are disorders of water balance until proven otherwise. Hyponatraemia is the commonest electrolyte disorder in hospital practice and is associated with increased morbidity and mortality, partly as a marker of underlying disease and partly through direct effects on the brain, falls and fractures. Both hyponatraemia and its overly rapid correction can cause permanent brain injury.`,
      subsections: [
        {
          title: 'Hyponatraemia: Classification',
          content: `First confirm true hypotonic hyponatraemia. Pseudohyponatraemia, a laboratory artefact from severe hyperlipidaemia or paraproteinaemia with indirect ion-selective electrodes, has normal measured osmolality. Hypertonic hyponatraemia results from osmotically active solutes that draw water out of cells: hyperglycaemia (sodium falls by about 1.6–2.4 mmol/L for every 5.5 mmol/L rise in glucose), mannitol, and glycine or sorbitol absorbed during endoscopic surgery. Only hypotonic hyponatraemia is then classified by volume status.

| Volume status | Causes in surgical practice | Urinary sodium |
| --- | --- | --- |
| Hypovolaemic, extrarenal loss | Vomiting, diarrhoea, fistula, burns, peritonitis, pancreatitis | Usually under 20–30 mmol/L |
| Hypovolaemic, renal loss | Diuretics, adrenal insufficiency, cerebral salt wasting, salt-losing nephropathy | Usually over 20–30 mmol/L |
| Euvolaemic | SIADH, excess hypotonic fluid after surgery, hypothyroidism, glucocorticoid deficiency, TURP syndrome | Usually over 30 mmol/L |
| Hypervolaemic | Heart failure, cirrhosis, nephrotic syndrome, advanced renal failure | Low, unless on diuretics |

The European clinical practice guideline (Spasovski and colleagues, 2014) recommends a diagnostic sequence based on serum osmolality, then urine osmolality (under 100 mOsm/kg suggests excess water intake or low solute intake), then urinary sodium (30 mmol/L as the cut-off) and finally clinical volume status. SIADH is a diagnosis of exclusion: hypotonic hyponatraemia with urine osmolality over 100 mOsm/kg, urinary sodium over 30 mmol/L with normal intake, clinical euvolaemia, normal thyroid and adrenal function and no recent diuretic use.`
        },
        {
          title: 'Hyponatraemia: Clinical Features and Causes',
          content: `Symptoms depend on the level and especially the speed of fall, because the brain adapts to chronic hyponatraemia (present for more than 48 hours) by losing intracellular osmoles over 24–48 hours. Moderately severe features include nausea, headache and confusion; severe features include vomiting, seizures, reduced consciousness (Glasgow Coma Scale 8 or less) and cardiorespiratory arrest from cerebral oedema and herniation. Premenopausal women, children and patients with hypoxia or intracranial pathology are at greatest risk of hyponatraemic encephalopathy.

In surgical wards the commonest causes are hypotonic fluid infusion in the presence of non-osmotic ADH release, thiazide diuretics, gastrointestinal losses replaced with water, SIADH from pain, nausea, opioids, chest infection or intracranial disease, and absorption of irrigating fluid. Cerebral salt wasting after subarachnoid haemorrhage or head injury resembles SIADH biochemically but the patient is volume depleted; fluid restriction in this setting is dangerous, and the distinction depends on careful assessment of volume.`
        },
        {
          title: 'Hyponatraemia: Treatment',
          content: `Treatment is determined by symptoms first and by cause second.

Severe symptoms (seizures, reduced consciousness, vomiting from cerebral oedema), whatever the duration:
1. Give 150 mL of 3% sodium chloride intravenously over 20 minutes.
2. Check the serum sodium after 20 minutes while giving a second 150 mL over 20 minutes.
3. Repeat this cycle (up to three infusions in total) until the sodium has risen by 5 mmol/L or symptoms improve.
4. If symptoms improve, stop hypertonic saline, keep the line open with a minimal volume of 0.9% saline and treat the cause.
5. Limit the rise to 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent 24 hours.

Moderately severe symptoms warrant a single 150 mL infusion of 3% saline over 20 minutes and close monitoring. Asymptomatic chronic hyponatraemia should be managed according to the cause: stop hypotonic fluids and offending drugs; give isotonic saline or balanced crystalloid for hypovolaemia; restrict fluid (for example to about 800–1,000 mL/day) for SIADH, adding oral urea or other measures under specialist guidance; and treat heart failure or cirrhosis with fluid and sodium restriction and diuretics.

Overly rapid correction of chronic hyponatraemia causes osmotic demyelination syndrome (central pontine and extrapontine myelinolysis): dysarthria, dysphagia, quadriparesis and locked-in syndrome, appearing days after correction. Risk is highest with sodium under 120 mmol/L, alcoholism, malnutrition, hypokalaemia and advanced liver disease. Overcorrection often happens when a hypovolaemic patient is filled and ADH release suddenly stops, producing a water diuresis; urine output over about 100 mL/h should prompt hourly sodium checks. If the limit is exceeded, re-lowering with 5% dextrose and desmopressin under expert advice can be considered.`
        },
        {
          title: 'Hypernatraemia',
          content: `Hypernatraemia (sodium over 145 mmol/L) always indicates hypertonicity and cellular dehydration. It usually reflects water loss exceeding intake in a patient who cannot drink: the elderly, unconscious or intubated patient; burns; fever with tachypnoea; osmotic diuresis from hyperglycaemia, mannitol or high-protein enteral feeds; and diabetes insipidus after head injury or pituitary surgery, which presents with polyuria of dilute urine (urine osmolality often under 300 mOsm/kg) despite a rising sodium. Less commonly it results from sodium gain, such as hypertonic saline or sodium bicarbonate infusion.

Features include thirst, lethargy, irritability, confusion, seizures and coma; brain shrinkage can tear bridging veins and cause intracranial haemorrhage, particularly in infants. The free water deficit can be estimated as TBW × ((serum sodium ÷ 140) − 1). For a 70 kg elderly man (TBW about 0.5 × 70 = 35 L) with sodium 160 mmol/L the deficit is about 35 × 0.14, roughly 5 L, to which ongoing losses must be added.

Correct hypovolaemia first with isotonic fluid if the patient is shocked. Then replace free water orally or via nasogastric tube where possible, or with 5% dextrose intravenously. In chronic hypernatraemia limit the fall to about 10 mmol/L in 24 hours (roughly 0.5 mmol/L per hour) to avoid cerebral oedema; hypernatraemia that has developed over hours can be corrected more quickly. Central diabetes insipidus is treated with desmopressin and careful matching of input to output.`
        }
      ]
    },
    {
      title: 'Disorders of Potassium',
      content: `The normal serum potassium is 3.5–5.0 mmol/L (slightly different reference ranges are used by different laboratories). Because the resting membrane potential depends on the ratio of intracellular to extracellular potassium, small changes in serum concentration have large effects on cardiac, skeletal and smooth muscle. Potassium is shifted into cells by insulin, beta-2 agonists and alkalosis, and out of cells by acidosis, insulin deficiency, hyperosmolality, beta-blockade and cell damage.`,
      subsections: [
        {
          title: 'Hypokalaemia',
          content: `Causes in surgical patients include gastrointestinal loss (vomiting and nasogastric drainage cause renal potassium loss through secondary hyperaldosteronism and alkalosis, while diarrhoea, villous adenoma, fistulae and ileostomy cause direct loss), diuretics, inadequate intake in prolonged intravenous therapy without potassium, intracellular shift from insulin, beta-agonists and alkalosis, refeeding syndrome, and hypomagnesaemia, which causes renal potassium wasting and makes hypokalaemia resistant to replacement.

Features include muscle weakness, paralytic ileus (an important cause of prolonged postoperative ileus), cramps, constipation, polyuria and arrhythmias. ECG changes progress through T-wave flattening, ST depression, prominent U waves and a prolonged apparent QT (QU) interval to ventricular arrhythmias; hypokalaemia potentiates digoxin toxicity.

Management:
- Treat the cause and check magnesium.
- Mild hypokalaemia (3.0–3.4 mmol/L) is usually treated orally, for example potassium chloride 40–80 mmol/day in divided doses, unless the patient cannot take oral medication.
- Intravenous replacement should use premixed bags where possible. A common safe limit through a peripheral vein is 40 mmol/L concentration at no more than 10 mmol/h; higher rates (up to 20 mmol/h and occasionally more) and higher concentrations require a central line, an infusion pump and continuous ECG monitoring in a high-dependency setting. Local protocols vary and should be followed.
- Concentrated potassium chloride ampoules must never be given as a bolus and should be stored and checked as high-risk medicines; inadvertent bolus injection causes cardiac arrest.
- Recheck the serum potassium after replacement and adjust; each 10 mmol of potassium raises the serum level only modestly and total deficits in severe depletion can be several hundred millimoles.`
        },
        {
          title: 'Hyperkalaemia: Causes and Recognition',
          content: `The UK Kidney Association 2020 guideline classifies hyperkalaemia as mild (5.5–5.9 mmol/L), moderate (6.0–6.4 mmol/L) and severe (6.5 mmol/L or more). Exclude pseudohyperkalaemia from haemolysis of the sample, prolonged tourniquet time, fist clenching, delayed processing or very high platelet or white cell counts; if the patient is well and the ECG is normal, repeat the sample urgently, but do not delay treatment while waiting if the ECG is abnormal.

Surgical causes include acute kidney injury, tissue breakdown (crush injury, rhabdomyolysis, compartment syndrome, reperfusion after revascularisation of an ischaemic limb, necrotic bowel, tumour lysis), massive transfusion of stored blood, metabolic acidosis, suxamethonium in patients with burns, denervation, crush injury or prolonged immobility (dangerous from about 24–48 hours after the injury and for months afterwards), adrenal insufficiency and drugs (angiotensin-converting enzyme inhibitors, angiotensin receptor blockers, spironolactone, non-steroidal anti-inflammatory drugs, trimethoprim, heparin and potassium supplements).

ECG changes, which correlate imperfectly with the potassium level, progress through tall peaked T waves, PR prolongation and flattening or loss of P waves, QRS widening, a sine-wave pattern, and ventricular fibrillation or asystole. Symptoms are often absent until arrest; muscle weakness and paralysis can occur.`
        },
        {
          title: 'Hyperkalaemia: Emergency Treatment',
          content: `Treatment has three aims: protect the heart, shift potassium into cells and remove potassium from the body. The doses below follow the UK Kidney Association 2020 guideline for adults; local protocols may differ in detail.

1. Protect the myocardium if there are ECG changes: 30 mL of 10% calcium gluconate (or 10 mL of 10% calcium chloride, preferably via a large or central vein) intravenously over 5–10 minutes. Repeat after 5–10 minutes if the ECG changes persist. Calcium does not lower the potassium; its effect lasts 30–60 minutes.
2. Shift potassium into cells: 10 units of soluble insulin in 25 g of glucose (for example 50 mL of 50% or 125 mL of 20% glucose) intravenously over 15 minutes, which lowers potassium by about 0.6–1.0 mmol/L within 30–60 minutes for 4–6 hours. Monitor capillary glucose for at least 6 hours because hypoglycaemia is common, especially in renal failure; a follow-on 10% glucose infusion is advised if pre-treatment glucose is low.
3. Add nebulised salbutamol 10–20 mg for severe hyperkalaemia, as an adjunct to insulin and glucose (it causes tachycardia and is less effective in some patients).
4. Sodium bicarbonate may be considered in hyperkalaemia with significant metabolic acidosis, but it is not a first-line shifting agent.
5. Remove potassium: stop potassium-containing fluids and causative drugs; treat the cause (relieve obstruction, debride necrotic tissue, treat rhabdomyolysis); use potassium binders (sodium zirconium cyclosilicate or patiromer where available, or calcium resonium); and arrange urgent haemodialysis for refractory hyperkalaemia, especially with acute kidney injury, anuria or ongoing tissue breakdown.

Recheck potassium within 1 hour and repeatedly over the following 24 hours because the shifting treatments wear off.`
        }
      ]
    },
    {
      title: 'Calcium, Magnesium and Phosphate',
      content: `These divalent ions are often forgotten until a patient develops tetany after thyroidectomy, refractory hypokalaemia, arrhythmias or respiratory failure on starting nutrition. Normal adult reference values are approximately: total calcium 2.2–2.6 mmol/L, ionised calcium 1.1–1.3 mmol/L, magnesium 0.7–1.0 mmol/L and phosphate 0.8–1.5 mmol/L.

About 45% of plasma calcium is protein bound, mainly to albumin, so total calcium falls in hypoalbuminaemia without any change in the physiologically active ionised fraction. A widely used correction is corrected calcium = measured calcium + 0.02 × (40 − albumin in g/L). This formula is imperfect, and where available, ionised calcium on a blood gas analyser is preferred, especially in critical illness. Alkalosis increases protein binding and lowers ionised calcium, which is why hyperventilation can cause tingling and carpopedal spasm.`,
      subsections: [
        {
          title: 'Hypocalcaemia',
          content: `Surgical causes include hypoparathyroidism after total thyroidectomy or parathyroidectomy (the latter including hungry bone syndrome, when remineralising bone takes up calcium rapidly), acute pancreatitis (calcium saponification in fat necrosis), massive transfusion (citrate chelation), hypomagnesaemia, vitamin D deficiency, renal failure and rhabdomyolysis in the early phase.

Features reflect neuromuscular excitability: perioral and digital paraesthesia, muscle cramps, carpopedal spasm, laryngospasm, seizures, Chvostek's sign (facial twitching on tapping the facial nerve) and Trousseau's sign (carpal spasm with a blood pressure cuff inflated above systolic pressure for up to 3 minutes). The ECG shows a prolonged QT interval.

Acute symptomatic hypocalcaemia is an emergency. Give 10–20 mL of 10% calcium gluconate diluted in 50–100 mL of 5% dextrose intravenously over 10 minutes with ECG monitoring, followed by a continuous calcium gluconate infusion titrated to serum calcium, as in the Society for Endocrinology emergency guidance. Correct magnesium, because hypocalcaemia will not correct while magnesium is low. Oral calcium and active vitamin D (alfacalcidol or calcitriol) are started for postoperative hypoparathyroidism. Calcium extravasation causes severe tissue necrosis; use a secure large vein.`
        },
        {
          title: 'Hypercalcaemia',
          content: `The two dominant causes are primary hyperparathyroidism (common in outpatients) and malignancy (common in inpatients, through bone metastases, parathyroid hormone-related peptide or myeloma). Features are summarised as bones, stones, abdominal groans and psychic moans: bone pain, renal stones, polyuria and dehydration, constipation, nausea, peptic ulceration, pancreatitis, confusion and, in severe cases, coma and a shortened QT interval.

Management of severe hypercalcaemia (corrected calcium over about 3.5 mmol/L, or symptomatic) begins with intravenous rehydration with 0.9% saline, often 3–4 L in the first 24 hours if cardiac and renal function allow, because polyuria from nephrogenic diabetes insipidus causes dehydration that worsens the hypercalcaemia. Bisphosphonates follow once the patient is rehydrated (for example zoledronic acid 4 mg intravenously over at least 15 minutes, or pamidronate), with effect over 2–4 days. Calcitonin acts within hours but briefly. Loop diuretics are reserved for fluid overload once rehydrated. Treat the underlying cause; parathyroidectomy is curative for primary hyperparathyroidism.`
        },
        {
          title: 'Magnesium and Phosphate',
          content: `Hypomagnesaemia occurs with gastrointestinal losses (high-output stomas, fistulae, diarrhoea), diuretics, alcoholism, proton pump inhibitors, refeeding and some drugs (aminoglycosides, amphotericin, cisplatin). It causes weakness, tremor, tetany, seizures and arrhythmias including torsades de pointes, and it makes hypokalaemia and hypocalcaemia refractory. Intravenous magnesium sulfate is used for severe or symptomatic deficiency; for torsades or seizures 2 g (8 mmol) over 10–15 minutes is standard, and for non-urgent replacement around 20 mmol over several hours is common, with dose reduction in renal impairment. Monitor for hypermagnesaemia (loss of reflexes, respiratory depression), which is a particular risk in pregnant women receiving magnesium for eclampsia.

Hypophosphataemia is the biochemical hallmark of refeeding syndrome and also occurs with alcoholism, diabetic ketoacidosis treatment and respiratory alkalosis. Severe deficiency (under about 0.3 mmol/L) causes muscle weakness, respiratory failure and difficulty weaning from ventilation, myocardial dysfunction, haemolysis, confusion and seizures. Replacement is oral where possible and intravenous (according to local protocol) for severe or symptomatic deficiency. Hyperphosphataemia is mainly a problem of renal failure, tumour lysis and rhabdomyolysis.`
        }
      ]
    },
    {
      title: 'Acid–Base Physiology and Interpretation',
      content: `The hydrogen ion concentration of extracellular fluid is held within narrow limits (pH 7.35–7.45, about 35–45 nmol/L of hydrogen ion) by three mechanisms acting over different timescales: chemical buffers (bicarbonate, haemoglobin, plasma proteins and phosphate) act within seconds; the lungs adjust carbon dioxide elimination within minutes; and the kidneys adjust bicarbonate reabsorption and hydrogen ion excretion over hours to days.

The Henderson–Hasselbalch equation relates the three key variables: pH = 6.1 + log (bicarbonate ÷ (0.03 × PaCO2 in mmHg)). The pH therefore depends on the ratio of bicarbonate (the metabolic component) to carbon dioxide (the respiratory component). The Stewart or physicochemical approach analyses the same data in terms of the strong ion difference, total weak acids (mainly albumin and phosphate) and PaCO2; it explains why saline causes acidosis (by lowering the strong ion difference) and why hypoalbuminaemia causes alkalosis, but the traditional bicarbonate approach with the anion gap is adequate for most clinical purposes and examinations.

Normal arterial values are approximately: pH 7.35–7.45; PaCO2 4.7–6.0 kPa (35–45 mmHg); PaO2 over 10.6 kPa (80 mmHg) on room air; bicarbonate 22–26 mmol/L; base excess −2 to +2 mmol/L; lactate under 2 mmol/L.`,
      subsections: [
        {
          title: 'A Systematic Approach to the Blood Gas',
          content: `1. Assess the patient and note the inspired oxygen, because the gas must be interpreted in clinical context.
2. Look at the oxygenation: is the patient hypoxaemic, and is the PaO2 appropriate for the inspired oxygen?
3. Look at the pH: acidaemia (under 7.35) or alkalaemia (over 7.45).
4. Identify the primary process: if PaCO2 moves in the direction that explains the pH, the process is respiratory; if bicarbonate or base excess does, it is metabolic.
5. Check compensation using the expected values in the table below; a result outside the expected range indicates a second, mixed disorder.
6. In metabolic acidosis, calculate the anion gap, correcting for albumin, and if it is raised consider the delta ratio to detect a coexisting normal gap acidosis or metabolic alkalosis.
7. Integrate the result with the clinical findings and other tests (lactate, glucose, ketones, creatinine, chloride, osmolar gap).

| Primary disorder | Primary change | Expected compensation |
| --- | --- | --- |
| Metabolic acidosis | Bicarbonate falls | PaCO2 (mmHg) = 1.5 × bicarbonate + 8 (± 2), Winter's formula |
| Metabolic alkalosis | Bicarbonate rises | PaCO2 rises about 0.7 mmHg per 1 mmol/L rise in bicarbonate |
| Acute respiratory acidosis | PaCO2 rises | Bicarbonate rises about 1 mmol/L per 10 mmHg rise in PaCO2 |
| Chronic respiratory acidosis | PaCO2 rises | Bicarbonate rises about 3.5–4 mmol/L per 10 mmHg rise |
| Acute respiratory alkalosis | PaCO2 falls | Bicarbonate falls about 2 mmol/L per 10 mmHg fall |
| Chronic respiratory alkalosis | PaCO2 falls | Bicarbonate falls about 4–5 mmol/L per 10 mmHg fall |

Compensation never fully normalises the pH except occasionally in chronic respiratory alkalosis; a normal pH with clearly abnormal PaCO2 and bicarbonate suggests a mixed disorder. To convert kPa to mmHg multiply by 7.5.`
        },
        {
          title: 'Metabolic Acidosis and the Anion Gap',
          content: `The anion gap is the difference between measured cations and anions: sodium − (chloride + bicarbonate). It is typically about 8–12 mmol/L when potassium is excluded, but the normal range depends on the laboratory. Because albumin is the main unmeasured anion, the gap falls by about 2.5 mmol/L for every 10 g/L fall in albumin; a corrected anion gap = anion gap + 0.25 × (40 − albumin in g/L). Failing to correct for the low albumin common in surgical patients hides a raised gap.

The delta ratio compares the rise in the anion gap with the fall in bicarbonate: (anion gap − 12) ÷ (24 − bicarbonate). As a rough guide, a ratio under 0.4 suggests a pure normal gap acidosis, 0.4–0.8 a combined raised and normal gap acidosis, 0.8–2 a pure raised gap acidosis, and over 2 a raised gap acidosis with a coexisting metabolic alkalosis (for example a vomiting patient with ketoacidosis) or a pre-existing compensated respiratory acidosis. The cut-offs are approximate and the ratio supports, rather than replaces, clinical judgement.

| Type | Mechanism | Surgical examples |
| --- | --- | --- |
| Raised anion gap | Addition of an acid with an unmeasured anion | Lactic acidosis from shock, mesenteric ischaemia, necrotising infection or limb ischaemia; diabetic ketoacidosis; starvation or alcoholic ketoacidosis; acute kidney injury; salicylate, methanol or ethylene glycol poisoning |
| Normal anion gap (hyperchloraemic) | Loss of bicarbonate or gain of chloride | Large-volume 0.9% saline; diarrhoea; pancreatic, biliary or small bowel fistula; ureterosigmoidostomy or ileal conduit; renal tubular acidosis; acetazolamide |

Lactic acidosis is the commonest raised gap acidosis in surgery. Type A results from tissue hypoperfusion or hypoxia (shock, ischaemic bowel, compartment syndrome); type B occurs without hypoperfusion (liver failure, metformin, adrenaline infusion, some malignancies, thiamine deficiency). A rising lactate with abdominal pain out of proportion to signs should prompt urgent consideration of mesenteric ischaemia, although a normal lactate does not exclude it.

Treatment of metabolic acidosis is treatment of the cause: restore perfusion, control sepsis, resect dead bowel, give insulin and fluid in diabetic ketoacidosis, and dialyse in renal failure. Intravenous sodium bicarbonate does not improve outcomes in lactic acidosis in general and generates carbon dioxide, which worsens intracellular acidosis if ventilation is not increased. It is considered in severe acidaemia (pH under about 7.1–7.2) with acute kidney injury, in hyperkalaemia with acidosis, in normal gap acidosis from bicarbonate loss and in some poisonings; guidance differs between bodies.`
        },
        {
          title: 'Metabolic Alkalosis: Gastric Outlet Obstruction',
          content: `Metabolic alkalosis requires both a generating process (loss of acid or gain of alkali) and a maintaining process (usually volume depletion, chloride depletion and hypokalaemia that prevent the kidney excreting bicarbonate). Causes include vomiting and nasogastric drainage, diuretics, hypokalaemia, excess bicarbonate or citrate (massive transfusion), and mineralocorticoid excess.

Gastric outlet obstruction from chronic duodenal ulcer or gastric cancer, and infantile hypertrophic pyloric stenosis, are the classic surgical examples and favourite examination questions. Persistent vomiting of gastric juice loses hydrogen and chloride ions, generating a hypochloraemic metabolic alkalosis. Volume depletion stimulates aldosterone, which promotes sodium reabsorption in exchange for potassium and hydrogen ions in the distal nephron, producing hypokalaemia. Initially the urine is alkaline as bicarbonate is excreted with sodium; as volume and chloride depletion worsen, the kidney must retain sodium at all costs, and with little chloride available it does so by exchanging hydrogen and potassium, producing paradoxical aciduria despite systemic alkalosis. Ionised calcium falls with the alkalosis and tetany may occur.

Treatment is intravenous 0.9% saline (which supplies the needed chloride) with generous potassium chloride supplementation, guided by serial electrolytes, before surgery. With volume and chloride restored, the kidney excretes the excess bicarbonate. Correction may take 24–72 hours in severe cases, and operating before correction risks arrhythmia and postoperative hypoventilation. In pyloric stenosis, the operation should wait until the bicarbonate and chloride are normal.`
        },
        {
          title: 'Respiratory Acid–Base Disorders',
          content: `Respiratory acidosis results from alveolar hypoventilation: opioid or sedative excess, residual neuromuscular blockade, pain-limited breathing after upper abdominal or thoracic surgery, chest wall injury (flail chest), abdominal compartment syndrome, neuromuscular disease, chronic obstructive pulmonary disease and exhaustion. Treatment is of the cause and support of ventilation, from naloxone and analgesia to non-invasive or invasive ventilation.

Respiratory alkalosis results from hyperventilation: pain, anxiety, hypoxaemia, pulmonary embolism, early sepsis, salicylate poisoning, liver failure, pregnancy and overventilation on a ventilator. Unexplained tachypnoea with respiratory alkalosis in a postoperative patient should prompt consideration of sepsis, pulmonary embolism and evolving metabolic acidosis before it is attributed to anxiety.`
        }
      ]
    },
    {
      title: 'Surgical Problem Areas',
      content: `Some surgical conditions produce such characteristic disturbances that they deserve specific attention. Recognising the pattern allows anticipation rather than reaction.`,
      subsections: [
        {
          title: 'Intestinal Obstruction, Fistulae and Stomas',
          content: `In small bowel obstruction, fluid is lost by vomiting and sequestered in the distended bowel lumen and oedematous bowel wall. Losses are nearly isotonic and can amount to several litres; patients present with hypovolaemia, raised urea and often hypokalaemia. Resuscitation with balanced crystalloid plus potassium, nasogastric decompression with measured replacement, urinary catheterisation and hourly urine output monitoring precede surgery, which should not be delayed by attempts at complete correction when strangulation is suspected.

Enterocutaneous fistulae are classified by output: low (under 200 mL/day), moderate (200–500 mL/day) and high (over 500 mL/day). High-output proximal fistulae and high-output stomas cause dehydration, hyponatraemia, hypomagnesaemia, hypokalaemia and acute kidney injury. The management of a high-output stoma or fistula includes:
- Measuring all losses accurately and replacing them with intravenous balanced crystalloid while needed.
- Restricting oral hypotonic fluids (water, tea, juice) to about 500–1,000 mL/day, because they draw sodium into the lumen and increase output.
- Giving an oral glucose–electrolyte solution with a sodium concentration of at least about 90 mmol/L (for example the St Mark's solution) to sip through the day; standard WHO reduced-osmolarity ORS (sodium 75 mmol/L) is a practical alternative where the stronger solution cannot be made.
- Using antimotility and antisecretory drugs (loperamide in high doses, codeine, proton pump inhibitors) and treating sepsis and nutrition as part of the SNAP approach (control of sepsis, nutrition, definition of the anatomy and a planned definitive procedure, with protection of the skin throughout).
- Monitoring urinary sodium: a value under 20 mmol/L indicates sodium depletion even when the serum sodium is normal.`
        },
        {
          title: 'Burns',
          content: `Major burns cause massive capillary leak in the burned tissue and, above about 20–25% total body surface area (TBSA) in adults, throughout the body. Without resuscitation, hypovolaemic burn shock develops over hours. Formal resuscitation is generally required for burns of more than 15% TBSA in adults and 10% in children.

The unit protocol, ATLS (10th edition), estimates crystalloid (Hartmann's or Ringer's lactate) for the first 24 hours as 2 mL × weight in kg × % TBSA in adults with thermal burns, 3 mL in children under 14 (or 30 kg or less when the age is unknown) and 4 mL in high-voltage electrical injury, with half given in the first 8 hours from the time of the burn (not from the time of arrival) and half over the next 16 hours. The historical Parkland formula used 4 mL for every thermal burn and has been replaced by ATLS 2 mL for adult thermal burns; every formula is only a starting point. Children also need maintenance fluid with glucose in addition. The rate is titrated hourly to urine output: 0.5–1 mL/kg/h in adults and 1–1.5 mL/kg/h in children, and 1–1.5 mL/kg/h in high-voltage electrical injury or pigmenturia. Overresuscitation, so-called fluid creep, causes abdominal and limb compartment syndromes, pulmonary oedema and deepening of burns. The detailed management of burns is covered in the burns lectures.`
        },
        {
          title: 'TURP Syndrome and Irrigation Fluids',
          content: `During transurethral resection of the prostate or hysteroscopic surgery, hypotonic electrolyte-free irrigating fluids (commonly 1.5% glycine, osmolarity about 200 mOsm/L) are used with monopolar diathermy. Absorption through open venous sinuses causes dilutional hyponatraemia, fluid overload and glycine toxicity. The risk increases with long resection time, high irrigation pressure and large glands. Features include hypertension followed by hypotension, bradycardia, restlessness, confusion, nausea, visual disturbance (glycine is an inhibitory retinal neurotransmitter, causing transient blindness), seizures and coma. The measured osmolality may be near normal while sodium is very low because glycine is osmotically active.

Management is to stop the procedure as soon as possible, stop absorption, give oxygen, measure sodium and osmolality, restrict fluid and give a loop diuretic for overload, and use hypertonic saline for severe symptomatic hyponatraemia as described earlier. Bipolar resection with saline irrigation largely avoids the problem.`
        },
        {
          title: 'Refeeding Syndrome',
          content: `Refeeding syndrome comprises the metabolic and clinical consequences of reintroducing nutrition (enteral, parenteral or oral) after a period of starvation. Insulin secretion drives glucose, phosphate, potassium and magnesium into cells, causing hypophosphataemia, hypokalaemia and hypomagnesaemia, together with sodium and water retention and thiamine deficiency. Complications include arrhythmia, heart failure, respiratory failure, rhabdomyolysis, seizures and Wernicke's encephalopathy.

NICE (CG32) identifies patients at high risk as those with one or more of: body mass index under 16 kg/m², unintentional weight loss over 15% in 3–6 months, little or no intake for more than 10 days, or low potassium, phosphate or magnesium before feeding; or two or more of: body mass index under 18.5 kg/m², weight loss over 10% in 3–6 months, little or no intake for more than 5 days, or a history of alcohol misuse or drugs such as insulin, chemotherapy, antacids or diuretics. In high-risk patients start nutrition at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases), increase slowly, give thiamine and vitamin B supplements before and during the first days of feeding, and monitor and replace phosphate, potassium and magnesium daily. Patients with chronic fistulae, malignant dysphagia, prolonged ileus and severe malnutrition, all common on Nigerian surgical wards, are typical candidates.`
        }
      ]
    },
    {
      title: 'Special Groups: Children, Older Adults and Pregnancy',
      content: `Physiological differences in body composition, renal function and hormonal responses change both the requirements and the safe margins of fluid therapy in these groups.`,
      subsections: [
        {
          title: 'Children: Maintenance and Dehydration',
          content: `Children have a higher TBW, larger body surface area relative to weight, higher metabolic rate and limited glycogen reserves, so they become dehydrated and hypoglycaemic quickly. Their maintenance needs are estimated by the Holliday–Segar method (1957):

| Weight band | Per 24 hours | Per hour (4–2–1 rule) |
| --- | --- | --- |
| First 10 kg | 100 mL/kg | 4 mL/kg |
| Next 10 kg (11–20 kg) | 50 mL/kg | 2 mL/kg |
| Each kg over 20 kg | 20 mL/kg | 1 mL/kg |

For a 15 kg child this gives 1,000 + 250 = 1,250 mL/day, about 52 mL/h; for a 25 kg child 1,000 + 500 + 100 = 1,600 mL/day. The calculation usually caps at adult maintenance (about 2,000–2,500 mL/day).

Hospital-acquired hyponatraemia from hypotonic maintenance fluids has caused deaths and neurological injury in children, because illness, surgery, pain and nausea all stimulate ADH. The NICE guideline NG29 and the American Academy of Pediatrics guideline (Feld and colleagues, 2018) therefore recommend isotonic crystalloids with sodium 131–154 mmol/L, with glucose added as required, for routine maintenance in most children beyond the neonatal period, measurement of electrolytes and glucose at the start and at least daily, and restriction to 50–80% of calculated maintenance volume when ADH secretion is likely. Hypotonic solutions such as 4.3% dextrose with 0.18% saline remain widely stocked; where they are used, volumes should be restricted and sodium monitored closely, and they should not be used for replacement or resuscitation. Neonates have their own specific regimens.

Resuscitation boluses in children: NICE NG29 recommends 10 mL/kg of crystalloid over less than 10 minutes with reassessment, whereas ATLS and older guidance use 20 mL/kg; the FEAST trial counsels particular caution in febrile children with impaired perfusion but without hypotension in settings without intensive care.

For acute diarrhoea, the WHO treatment manual remains the standard: Plan A (no dehydration) home fluids and ORS after each stool; Plan B (some dehydration) ORS 75 mL/kg over 4 hours under supervision; Plan C (severe dehydration) intravenous Ringer's lactate 100 mL/kg (in infants under 12 months, 30 mL/kg over 1 hour then 70 mL/kg over 5 hours; in older children, 30 mL/kg over 30 minutes then 70 mL/kg over 2.5 hours), with zinc supplementation for 10–14 days. Severely malnourished children need a different, slower regimen with specific rehydration solutions.`
        },
        {
          title: 'Older Adults',
          content: `Older patients have lower TBW, reduced thirst perception, reduced urine concentrating ability and reduced ability to excrete a sodium or water load. Many take diuretics, angiotensin-converting enzyme inhibitors, non-steroidal anti-inflammatory drugs or antidepressants that predispose to hyponatraemia, hyperkalaemia or acute kidney injury. Cardiac reserve is limited, so both hypovolaemia and overload are tolerated poorly. Skin turgor is unreliable, and a normal creatinine can conceal markedly reduced renal function because of low muscle mass. Use lower maintenance volumes (20–25 mL/kg/day), smaller boluses (250 mL) with frequent reassessment, daily weights and electrolytes, and early review of drugs that affect fluid balance.`
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy produces profound physiological changes: plasma volume rises by about 40–50% by the third trimester, more than red cell mass, producing physiological haemodilution; the osmotic threshold for ADH release and thirst resets so that plasma osmolality falls by about 10 mOsm/kg and serum sodium by about 4–5 mmol/L; glomerular filtration rises by about 50%, so creatinine and urea are lower than in non-pregnant women; and progesterone stimulates ventilation, producing a compensated respiratory alkalosis with PaCO2 around 4.0 kPa (about 30 mmHg) and bicarbonate around 18–22 mmol/L. A PaCO2 that would be normal in a non-pregnant woman may signal impending respiratory failure in pregnancy.

Practical points for the surgeon include the following. Aortocaval compression after about 20 weeks reduces venous return, so resuscitate with left lateral uterine displacement. A pregnant woman can lose a large volume of blood before showing signs, and fetal distress may be the first sign of maternal hypovolaemia. In severe pre-eclampsia, NICE NG133 advises limiting maintenance fluids to 80 mL/hour unless there are ongoing losses, because of the risk of pulmonary oedema. Oxytocin has an antidiuretic effect, and large volumes given in hypotonic fluid can cause water intoxication. In hyperemesis gravidarum, give thiamine before dextrose-containing fluids, replace potassium, and correct hyponatraemia slowly. Magnesium sulfate for eclampsia requires monitoring of reflexes, respiratory rate and urine output.`
        }
      ]
    },
    {
      title: 'Complications of Intravenous Fluid Therapy',
      content: `Intravenous fluid therapy is associated with a wide range of complications, many of them avoidable through careful prescribing and monitoring.

| Complication | Typical cause | Prevention and management |
| --- | --- | --- |
| Fluid overload and pulmonary oedema | Excess volume, cardiac or renal impairment, oxytocin | Weight-based prescribing, daily review, stop fluids, oxygen, diuretic, ventilatory support |
| Hyponatraemia | Hypotonic fluids with ADH excess | Isotonic fluids where ADH is likely, daily sodium, correct cautiously |
| Hyperchloraemic acidosis | Large volumes of 0.9% saline | Balanced crystalloids for large-volume resuscitation |
| Hyperkalaemia or hypokalaemia | Inappropriate potassium content or rate | Prescribe potassium explicitly, premixed bags, monitoring |
| Hyperglycaemia or hypoglycaemia | Dextrose in diabetics, or none in children | Glucose monitoring, appropriate glucose content |
| Thrombophlebitis and line infection | Cannula left too long, irritant fluids, poor asepsis | Daily cannula inspection with a phlebitis score, resite when indicated |
| Extravasation injury | Calcium, potassium, dextrose 10–50%, vasopressors | Large or central veins for irritants, stop at first sign, elevate, specialist advice |
| Air embolism | Disconnected central line, pressure bags with air | Secure connections, head-down position when inserting or removing central lines |
| Anaphylaxis | Gelatins, dextrans, blood products | Avoid unnecessary colloids, standard anaphylaxis treatment |

Fluid overload deserves emphasis. It is insidious, often recognised only when the patient becomes breathless, and it is associated with longer hospital stay, ileus, impaired anastomotic healing, wound complications and pulmonary complications. A cumulative positive balance of several litres, weight gain and new oedema should prompt a review of every source of fluid, including drug diluents and line flushes.`,
      subsections: [
        {
          title: 'Prescribing Errors to Avoid',
          content: `Common errors seen on surgical wards include writing "1 L 8 hourly" automatically without considering requirements; forgetting potassium in patients on prolonged intravenous therapy; continuing intravenous fluids when the patient is drinking; giving dextrose solutions for resuscitation; using 0.18% saline or 5% dextrose to replace gastrointestinal losses; failing to count drug infusions, flushes and feeds; prescribing by actual weight in the obese; and not measuring electrolytes daily. Each of these errors has caused avoidable harm, and each is prevented by asking the five Rs questions at every prescription.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `In many Nigerian and West African hospitals the tools assumed by international guidelines are not reliably available: electrolyte results may take a day or more, blood gas analysers may be absent or out of reagents, infusion pumps are few, balanced crystalloids and 3% saline are sometimes out of stock, and nursing staff may be responsible for many patients. Good fluid management is still possible, but it depends on discipline and on making the best use of simple measurements.`,
      subsections: [
        {
          title: 'Bedside Monitoring Without a Laboratory',
          content: `- Weigh patients daily wherever possible; ward scales are cheap and weight change is the best measure of fluid balance.
- Keep a clear input and output chart with hourly urine output for sick patients; a urinary catheter with a measuring bag is a valuable monitoring tool in the shocked or septic patient, but should be removed when no longer needed.
- Use capillary refill time, pulse, blood pressure, mental state and the jugular venous pressure repeatedly; serial trends matter more than single values.
- Use a 12-lead ECG or cardiac monitor as a surrogate for potassium when results are delayed; peaked T waves or a widened QRS in a patient at risk of hyperkalaemia justify emergency treatment.
- Use capillary glucose monitoring routinely in children, diabetics and patients on dextrose.
- Prioritise electrolyte requests for patients with vomiting, high-output losses, burns, renal impairment, confusion or prolonged intravenous therapy, and request a repeat before major decisions.`
        },
        {
          title: 'Gravity Infusions and Drip Rates',
          content: `Without pumps, fluids run by gravity, and the prescribed rate must be converted into drops per minute. The formula is: drops per minute = (volume in mL × drop factor in drops per mL) ÷ time in minutes. Standard adult giving sets usually deliver 20 drops/mL (some brands 15 drops/mL; check the packet), blood sets 15 drops/mL and paediatric burette (microdrip) sets 60 drops/mL. With a microdrip set the number of drops per minute equals the number of millilitres per hour.

For example, 1 L over 8 hours with a 20 drops/mL set is 1,000 × 20 ÷ 480, about 42 drops per minute. For children, always use a burette or measured chamber so that only a limited volume (for example one or two hours' fluid) can run in if the clamp is left open; uncontrolled free flow of a litre bag into a small child is a recurrent cause of fatal overload and hyponatraemia. Label bags with start time and expected finish time and check rates at each observation round.`
        },
        {
          title: 'Using the Gut and Oral Rehydration',
          content: `The gut is the safest and cheapest route for fluid. WHO reduced-osmolarity oral rehydration solution (sodium 75 mmol/L, glucose 75 mmol/L, total osmolarity 245 mOsm/L) is effective in most dehydrated patients with a functioning gut, including adults with diarrhoeal illness, and can be given by nasogastric tube in patients who cannot drink. Postoperative patients should resume oral fluids early, and patients with high-output stomas benefit from oral glucose–electrolyte solutions rather than water. Enteral feeding should be started early when intravenous fluids would otherwise be prolonged.`
        },
        {
          title: 'Safe Systems When Supplies Are Limited',
          content: `When balanced crystalloids are unavailable, 0.9% saline is an acceptable resuscitation and replacement fluid in most patients, with attention to chloride and acid–base status during prolonged use. Potassium should be added to maintenance and replacement fluids under a clear protocol, using premixed bags where possible, and concentrated potassium ampoules should be stored separately and double-checked. Hypertonic saline, where not commercially available, should be prepared by the pharmacy under a written protocol rather than mixed ad hoc at the bedside, because errors in concentration are dangerous. Units should agree standard fluid charts, standard regimens for common situations (gastric outlet obstruction, intestinal obstruction, burns, paediatric maintenance) and escalation criteria, and should include fluid prescribing in induction teaching for new house officers and residents.`
        },
        {
          title: 'Prognosis and Outcomes',
          content: `Outcome depends more on the underlying condition, speed of recognition and quality of reassessment than on the choice of fluid. Severe hyponatraemia carries a high risk of death and neurological injury when untreated or corrected too fast; severe hyperkalaemia is a common preventable cause of in-hospital cardiac arrest; and both persistent hyperlactataemia and cumulative fluid overload are associated with worse survival in surgical and critical care patients. Most of the harm described in this lecture follows from failure to monitor rather than from lack of sophisticated equipment, which means that a disciplined ward team can prevent much of it.`
        }
      ]
    }
  ],
  keyPoints: [
    'Total body water is about 60% of body weight in a lean adult man (about 42 L), lower in women, the obese and the elderly, and higher in infants; two thirds is intracellular and one third extracellular',
    'Serum sodium reflects water balance relative to sodium; ECF volume reflects total body sodium. Assess volume status separately from the sodium concentration',
    '5% dextrose is free water and distributes throughout total body water; isotonic crystalloids distribute through the ECF and only a quarter to a fifth remains intravascular',
    'Adult maintenance is about 25–30 mL/kg/day of water, 1 mmol/kg/day of sodium, potassium and chloride, and 50–100 g/day of glucose; use 20–25 mL/kg/day in the frail, cardiac and renal patients',
    'Every fluid prescription should follow the five Rs: resuscitation, routine maintenance, replacement, redistribution and reassessment',
    'Balanced crystalloids are a reasonable default for resuscitation and replacement; 0.9% saline causes hyperchloraemic acidosis in large volumes but is preferred for hypochloraemic alkalosis and brain injury',
    'Hydroxyethyl starch increases kidney injury and should not be used in sepsis or critical illness; albumin offers no general survival advantage over saline',
    'Severe symptomatic hyponatraemia is treated with 150 mL of 3% saline over 20 minutes, repeated as needed to raise sodium by 5 mmol/L, with a 24-hour rise limited to 10 mmol/L',
    'Hyperkalaemia with ECG changes needs immediate intravenous calcium, then insulin with glucose and salbutamol to shift potassium, and measures to remove it',
    'Gastric outlet obstruction produces hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium before surgery',
    'In metabolic acidosis, calculate the anion gap corrected for albumin and check compensation with Winter\'s formula',
    'Children should usually receive isotonic maintenance fluid with glucose, volume restricted when ADH is likely, and the FEAST trial warns against liberal boluses in febrile children without hypotension'
  ],
  examTips: [
    'Be ready to calculate: Holliday–Segar maintenance, ATLS burns fluid volume and hourly rate, free water deficit, anion gap, corrected calcium, Winter\'s formula and drip rates in drops per minute',
    'When asked about gastric outlet obstruction or pyloric stenosis, explain the mechanism of paradoxical aciduria step by step: hydrogen and chloride loss, volume depletion, aldosterone, then distal hydrogen and potassium exchange',
    'For hyponatraemia, structure the answer as confirm hypotonicity, assess symptoms, assess volume, then urine osmolality and sodium, and always state the correction limits and the risk of osmotic demyelination',
    'For hyperkalaemia, list treatment in the order protect, shift, remove, and give doses with units and routes',
    'Quote the evidence by name when discussing fluid choice: SAFE, 6S and CHEST for colloids, SMART for balanced crystalloids, RELIEF for perioperative fluid strategy and FEAST for paediatric boluses in Africa',
    'Draw and label the fluid compartments with volumes for a 70 kg man; examiners often start a viva this way and then ask where a litre of saline or dextrose will go'
  ],
  clinicalPearls: [
    'Oliguria on the first postoperative evening in a warm, alert patient with a normal pulse is usually the stress response; check the catheter and the whole patient before giving bolus after bolus',
    'Hypokalaemia that will not correct despite replacement is usually hypomagnesaemia; check and replace magnesium',
    'A normal serum sodium does not exclude sodium depletion in a patient with a high-output stoma; a urinary sodium under 20 mmol/L reveals it',
    'Watch the urine output after starting treatment of chronic hyponatraemia: a sudden water diuresis means the sodium is about to rise too fast',
    'Peaked T waves in a patient with crush injury, burns or reperfusion of an ischaemic limb should be treated as hyperkalaemia before the laboratory result returns',
    'Never give suxamethonium to a patient with major burns, denervation or crush injury beyond the first day; the potassium surge can be fatal',
    'In children, put a burette between the bag and the patient; free flow of a whole bag is a preventable cause of death',
    'Tachypnoea with a low PaCO2 in a postoperative patient may be compensation for metabolic acidosis from ischaemia or sepsis, not anxiety'
  ],
  commonMistakes: [
    'Prescribing the same 3 L a day of fluid to every patient regardless of weight, age, comorbidity and oral intake',
    'Using 5% dextrose or 4% dextrose with 0.18% saline for resuscitation or to replace gastrointestinal losses, causing hyponatraemia',
    'Correcting chronic hyponatraemia too quickly, or failing to treat severe symptomatic hyponatraemia urgently because of fear of osmotic demyelination',
    'Giving concentrated potassium chloride as a bolus or too fast through a peripheral line without monitoring',
    'Forgetting that hypoalbuminaemia lowers both the total calcium and the anion gap, leading to unnecessary calcium or a missed acidosis',
    'Treating persistent hypotension in sepsis with repeated crystalloid boluses instead of early vasopressors and source control',
    'Delaying surgery for strangulated bowel or ongoing bleeding in an attempt to achieve perfect biochemical correction first'
  ],
  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). London: NICE; 2013, updated 2017.',
    'National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NG29). London: NICE; 2015, updated 2020.',
    'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1–G47.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364(26):2483–2495.',
    'Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults. N Engl J Med. 2018;378(9):829–839.',
    'Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery. N Engl J Med. 2018;378(24):2263–2274.',
    'Finfer S, Bellomo R, Boyce N, et al. A comparison of albumin and saline for fluid resuscitation in the intensive care unit. N Engl J Med. 2004;350(22):2247–2256.',
    'Perner A, Haase N, Guttormsen AB, et al. Hydroxyethyl starch 130/0.42 versus Ringer\'s acetate in severe sepsis. N Engl J Med. 2012;367(2):124–134.',
    'Feld LG, Neuspiel DR, Foster BA, et al. Clinical practice guideline: maintenance intravenous fluids in children. Pediatrics. 2018;142(6):e20183083.',
    'Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823–832.',
    'UK Kidney Association. Clinical practice guideline: treatment of acute hyperkalaemia in adults. 2020.',
    'World Health Organization. The treatment of diarrhoea: a manual for physicians and other senior health workers. 4th rev. Geneva: WHO; 2005.',
    'Woodcock TE, Woodcock TM. Revised Starling equation and the glycocalyx model of transvascular fluid exchange: an improved paradigm for prescribing intravenous fluid therapy. Br J Anaesth. 2012;108(3):384–394.',
    'National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32). London: NICE; 2006, updated 2017.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 70 kg man is nil by mouth for 48 hours after an uncomplicated open appendicectomy. He is euvolaemic with normal renal and cardiac function and no abnormal losses. Which daily intravenous prescription best meets his routine maintenance needs?',
      options: [
        'About 1,000 mL of water, 35 mmol of sodium and no potassium',
        'About 2,000 mL of water, 70 mmol of sodium and 70 mmol of potassium',
        'About 3,000 mL of water, 450 mmol of sodium and 20 mmol of potassium',
        'About 3,000 mL of 5% dextrose with no added electrolytes',
        'About 4,000 mL of Hartmann\'s solution with 20 mmol of potassium'
      ],
      correctAnswer: 1,
      explanation: 'NICE recommends about 25–30 mL/kg/day of water and roughly 1 mmol/kg/day each of sodium, potassium and chloride, with 50–100 g/day of glucose. For 70 kg that is about 1,750–2,100 mL, 70 mmol sodium and 70 mmol potassium. One litre is too little. Three litres of saline (450 mmol sodium) is a large sodium load the stressed kidney cannot excrete. Three litres of dextrose alone risks hyponatraemia and hypokalaemia. Four litres of Hartmann\'s is excessive volume and sodium.'
    },
    {
      id: 'q2',
      question: 'A 45-year-old man with a long history of dyspepsia has vomited undigested food daily for 2 weeks. He is dehydrated. Bloods show sodium 132 mmol/L, potassium 2.6 mmol/L, chloride 78 mmol/L, bicarbonate 38 mmol/L, urea 14 mmol/L, and his urine is acidic (pH 5.0). Which is the most appropriate initial fluid therapy?',
      options: [
        '5% dextrose with 20 mmol/L potassium chloride',
        'Hartmann\'s solution without added potassium',
        '4% dextrose with 0.18% saline at maintenance rate',
        '0.9% sodium chloride with generous potassium chloride supplementation',
        '8.4% sodium bicarbonate to correct the urinary acidity'
      ],
      correctAnswer: 3,
      explanation: 'This is gastric outlet obstruction with hypochloraemic hypokalaemic metabolic alkalosis and paradoxical aciduria. The kidney retains sodium by exchanging hydrogen and potassium because chloride is depleted. Correction requires volume, chloride and potassium: 0.9% saline with potassium chloride. Dextrose solutions provide free water but little chloride and worsen hyponatraemia. Hartmann\'s supplies less chloride and a bicarbonate precursor, which is unhelpful in alkalosis. Bicarbonate would worsen a dangerous alkalosis; the acid urine reflects chloride depletion.'
    },
    {
      id: 'q3',
      question: 'A 30-year-old man is admitted 18 hours after being trapped under a collapsed wall with a crushed thigh. He is passing little dark urine. Potassium is 7.1 mmol/L, and the ECG shows peaked T waves and a QRS duration of 140 ms. What is the first drug to give?',
      options: [
        '30 mL of 10% calcium gluconate intravenously over 5–10 minutes',
        '10 units of soluble insulin with 25 g of glucose intravenously',
        'Nebulised salbutamol 10–20 mg',
        '50 mL of 8.4% sodium bicarbonate intravenously',
        'Calcium resonium 15 g orally'
      ],
      correctAnswer: 0,
      explanation: 'With ECG changes, the immediate priority is myocardial protection with intravenous calcium, which stabilises the membrane within minutes, although it does not lower potassium. Insulin with glucose and salbutamol are the next steps to shift potassium into cells, but they act over 15–30 minutes and do not protect against arrhythmia first. Bicarbonate is not a first-line agent. Oral binders act over hours and do nothing for an imminent arrest; urgent dialysis is likely to be needed in crush-related kidney injury.'
    },
    {
      id: 'q4',
      question: 'A 38-year-old woman had a hysterectomy 2 days ago and has received 3 L of 5% dextrose daily for nausea. She becomes confused and has a generalised seizure. Serum sodium is 118 mmol/L. After airway management, what is the most appropriate next step?',
      options: [
        'Restrict fluid to 800 mL/day and recheck sodium in 24 hours',
        'Infuse 0.9% saline at 125 mL/h and recheck sodium in 6 hours',
        'Give 150 mL of 3% saline intravenously over 20 minutes and recheck sodium',
        'Give oral tolvaptan and allow free fluids',
        'Give intravenous furosemide 40 mg and 5% dextrose'
      ],
      correctAnswer: 2,
      explanation: 'Acute postoperative hyponatraemia with seizures is a neurological emergency caused by cerebral oedema; premenopausal women are especially vulnerable. Guidelines recommend 150 mL of 3% saline over 20 minutes, repeated after a sodium check until about a 5 mmol/L rise or symptom resolution. Fluid restriction is too slow for seizures. Isotonic saline at maintenance rate raises sodium too slowly and may be excreted in concentrated urine. Tolvaptan is not used for emergencies. Furosemide with dextrose would add more free water.'
    },
    {
      id: 'q5',
      question: 'A 62-year-old malnourished man with alcohol use disorder has a serum sodium of 112 mmol/L but no neurological symptoms. He is being treated for chronic hyponatraemia. Which correction target best minimises the risk of osmotic demyelination?',
      options: [
        'Raise sodium to 135 mmol/L within 12 hours',
        'Raise sodium by 20 mmol/L in the first 24 hours',
        'Raise sodium by at least 15 mmol/L in 24 hours to prevent seizures',
        'Avoid any rise in sodium for the first 48 hours',
        'Raise sodium by no more than about 8 mmol/L in each 24 hours, and never more than 10 mmol/L'
      ],
      correctAnswer: 4,
      explanation: 'Alcoholism, malnutrition and a sodium under 120 mmol/L place him at high risk of osmotic demyelination, so cautious correction is needed. Guidelines limit the rise to 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent day, with lower targets in high-risk patients. Rises of 15–20 mmol/L or full normalisation within hours are the classic precipitants of demyelination. Withholding all correction leaves him exposed to the risks of profound hyponatraemia and is not recommended.'
    },
    {
      id: 'q6',
      question: 'Twelve hours after total thyroidectomy for a large multinodular goitre, a 41-year-old woman reports tingling around her mouth and develops carpal spasm when the blood pressure cuff is inflated. Corrected calcium is 1.72 mmol/L. What is the most appropriate immediate treatment?',
      options: [
        'Oral calcium carbonate 1 g three times daily',
        'Intramuscular calcium gluconate 10 mL into each buttock',
        '10–20 mL of 10% calcium gluconate in 5% dextrose intravenously over 10 minutes with ECG monitoring',
        'Oral alfacalcidol alone and recheck calcium in 48 hours',
        'Intravenous magnesium sulfate alone'
      ],
      correctAnswer: 2,
      explanation: 'Symptomatic hypocalcaemia with a positive Trousseau sign after thyroidectomy reflects parathyroid injury and requires intravenous calcium gluconate over about 10 minutes with ECG monitoring, followed by an infusion. Oral calcium and alfacalcidol are needed but act too slowly as sole treatment of tetany. Intramuscular calcium causes tissue necrosis and must not be used. Magnesium should be checked and corrected, because hypomagnesaemia prevents correction of calcium, but it is not the primary treatment here.'
    },
    {
      id: 'q7',
      question: 'A 15 kg 3-year-old boy is nil by mouth after reduction of an intussusception. He is haemodynamically stable with no ongoing losses. Using the Holliday–Segar method, what is his calculated 24-hour maintenance requirement?',
      options: [
        '1,250 mL',
        '750 mL',
        '1,500 mL',
        '1,800 mL',
        '2,250 mL'
      ],
      correctAnswer: 0,
      explanation: 'Holliday–Segar gives 100 mL/kg for the first 10 kg (1,000 mL), 50 mL/kg for the next 10 kg (5 kg × 50 = 250 mL) and 20 mL/kg thereafter, totalling 1,250 mL/day, about 52 mL/h. 750 mL underestimates the first band. 1,500 mL incorrectly applies 100 mL/kg throughout the first 15 kg. The other options greatly overestimate. After surgery, ADH release means many children should receive isotonic fluid restricted to 50–80% of this figure.'
    },
    {
      id: 'q8',
      question: 'You are teaching about paediatric resuscitation in a district hospital without intensive care. A colleague asks what the FEAST trial in East African children with severe febrile illness and impaired perfusion (but without severe hypotension) showed. Which statement is correct?',
      options: [
        'Albumin boluses reduced mortality compared with saline boluses',
        'Saline boluses of 20–40 mL/kg reduced mortality compared with maintenance fluid alone',
        'Boluses improved survival only in children with malaria',
        'There was no difference in mortality between bolus and no-bolus groups',
        'Fluid boluses of saline or albumin increased 48-hour mortality compared with no bolus'
      ],
      correctAnswer: 4,
      explanation: 'FEAST randomised over 3,000 children in Kenya, Uganda and Tanzania and found that boluses of 20–40 mL/kg of saline or albumin increased 48-hour mortality compared with no bolus; albumin was no better than saline. Benefit was not seen in any subgroup, including malaria. Severe hypotension was outside the main comparison and gastroenteritis was excluded, so it does not prohibit fluid for hypovolaemia; it shows that liberal boluses for febrile illness with poor perfusion are harmful without intensive care.'
    },
    {
      id: 'q9',
      question: 'Which of the following surgical conditions is most likely to cause a normal anion gap (hyperchloraemic) metabolic acidosis?',
      options: [
        'Acute mesenteric ischaemia with bowel infarction',
        'High-output pancreatic fistula after pancreatic surgery',
        'Untreated diabetic ketoacidosis presenting as abdominal pain',
        'Rhabdomyolysis with oliguric acute kidney injury',
        'Septic shock from faecal peritonitis'
      ],
      correctAnswer: 1,
      explanation: 'Pancreatic juice is rich in bicarbonate, and its loss through a fistula causes a normal anion gap acidosis, with the kidney retaining chloride to preserve electroneutrality. Mesenteric ischaemia and septic shock produce lactic acidosis, and diabetic ketoacidosis produces ketoacids: all raised gap acidoses with unmeasured anions. Oliguric renal failure retains sulphate, phosphate and organic anions, also raising the gap. Other normal gap causes include diarrhoea, saline excess and ureterosigmoidostomy.'
    },
    {
      id: 'q10',
      question: 'A 58-year-old woman with perforated diverticulitis has received morphine for pain. Arterial gas: pH 7.08, PaCO2 5.3 kPa (40 mmHg), bicarbonate 12 mmol/L, lactate 7 mmol/L. Which interpretation is most accurate?',
      options: [
        'Fully compensated metabolic acidosis',
        'Primary respiratory acidosis with renal compensation',
        'Metabolic acidosis with appropriate respiratory compensation',
        'Metabolic acidosis with a coexisting respiratory acidosis',
        'Metabolic acidosis with a coexisting respiratory alkalosis'
      ],
      correctAnswer: 3,
      explanation: 'Winter\'s formula predicts PaCO2 = 1.5 × 12 + 8 = 26 ± 2 mmHg (about 3.2–3.7 kPa). Her PaCO2 of 40 mmHg is far higher than expected, so ventilation is inadequate for the acidosis: a coexisting respiratory acidosis, likely from opioids, exhaustion or splinting. Compensation is not appropriate, and the pH of 7.08 shows it is not complete. Primary respiratory acidosis would raise bicarbonate, not lower it. A respiratory alkalosis would require a PaCO2 below 24 mmHg.'
    },
    {
      id: 'q11',
      question: 'A 60 kg man arrives 2 hours after sustaining 40% total body surface area flame burns. No fluid has been given. Using the ATLS 10th edition rate, at what rate should Hartmann\'s solution run until 8 hours after the burn?',
      options: [
        '300 mL/h',
        '200 mL/h',
        '600 mL/h',
        '400 mL/h',
        '800 mL/h'
      ],
      correctAnswer: 3,
      explanation: 'ATLS gives 2 × 60 × 40 = 4,800 mL in 24 hours for an adult thermal burn, half (2,400 mL) in the first 8 hours from the time of burn. Two hours have passed without fluid, so 2,400 mL must be given over the remaining 6 hours: 400 mL/h. 300 mL/h wrongly spreads it over 8 hours from arrival. 200 mL/h is the full 24-hour volume averaged. 600 mL/h uses the child rate of 3 mL, and 800 mL/h is the historical Parkland 4 mL figure, now replaced for adult thermal burns. The rate must then be titrated to urine output.'
    },
    {
      id: 'q12',
      question: 'An 80-year-old 70 kg man is found at home after several days unable to drink following a stroke. He is drowsy; serum sodium is 160 mmol/L. Using total body water of 50% of body weight, what is his approximate free water deficit?',
      options: [
        '2 L',
        '5 L',
        '8 L',
        '10 L',
        '14 L'
      ],
      correctAnswer: 1,
      explanation: 'Free water deficit = TBW × ((sodium ÷ 140) − 1). TBW in an older man is about 0.5 × 70 = 35 L; 160 ÷ 140 is about 1.14, so the deficit is about 35 × 0.14, roughly 5 L. Using 60% gives about 6 L, still nearer 5 L than the other options. Ongoing losses must be added. Chronic hypernatraemia should fall by no more than about 10 mmol/L in 24 hours, so this deficit is replaced over 48 hours or more.'
    },
    {
      id: 'q13',
      question: 'Forty-five minutes into a transurethral resection of a large prostate using monopolar diathermy and 1.5% glycine irrigation under spinal anaesthesia, a 72-year-old man becomes restless, nauseated and complains he cannot see. His pulse is 48/min and blood pressure 180/100 mmHg. What is the most likely cause?',
      options: [
        'High spinal block',
        'Myocardial infarction',
        'Bladder perforation with extravasation of urine',
        'Anaphylaxis to the local anaesthetic',
        'Absorption of hypotonic irrigation fluid causing hyponatraemia and fluid overload'
      ],
      correctAnswer: 4,
      explanation: 'TURP syndrome results from absorption of glycine irrigant through prostatic venous sinuses, causing dilutional hyponatraemia, circulatory overload (hypertension with reflex bradycardia) and glycine toxicity, which produces transient blindness. The long resection of a large gland is a risk factor. A high spinal block causes hypotension and bradycardia, not hypertension. Myocardial infarction does not explain visual loss. Bladder perforation causes abdominal pain, and anaphylaxis causes hypotension and tachycardia.'
    },
    {
      id: 'q14',
      question: 'Six hours after an elective open hernia repair, a nurse reports that a 70 kg man has passed only 50 mL of urine in 2 hours through a urinary catheter. He is alert, warm and comfortable, with pulse 78/min and blood pressure 130/80 mmHg. What should you do first?',
      options: [
        'Check that the catheter is patent and the bladder is not distended',
        'Give 40 mg of intravenous furosemide',
        'Give 1,000 mL of 0.9% saline over 30 minutes',
        'Insert a central venous catheter to measure central venous pressure',
        'Start a dopamine infusion at a renal dose'
      ],
      correctAnswer: 0,
      explanation: 'The commonest cause of sudden low catheter output is a blocked or kinked catheter, so check patency and palpate the bladder first. If it is patent, a warm, alert patient with normal haemodynamics is most likely showing the physiological stress response; if in doubt, give a modest 250–500 mL bolus and reassess. Furosemide without assessment risks hypovolaemia. A litre bolus is excessive as a first step. Central venous pressure alone poorly predicts fluid responsiveness, and renal-dose dopamine does not protect the kidney.'
    },
    {
      id: 'q15',
      question: 'A 50-year-old woman with a prolonged ileus has a potassium of 2.8 mmol/L and a normal ECG. She has only a peripheral cannula on a general ward without cardiac monitoring and cannot take oral medication. Which prescription is most appropriate?',
      options: [
        '20 mmol of potassium chloride as a slow intravenous push over 5 minutes',
        '40 mmol of potassium chloride in 100 mL of saline over 1 hour peripherally',
        '40 mmol of potassium chloride in 1 L of 0.9% saline over at least 4 hours',
        '80 mmol of potassium chloride in 500 mL of 5% dextrose over 2 hours',
        'No replacement until the magnesium result is available'
      ],
      correctAnswer: 2,
      explanation: 'Without cardiac monitoring and through a peripheral vein, a common safe limit is a concentration of about 40 mmol/L at no more than 10 mmol/h, ideally as a premixed bag; 40 mmol in 1 L over 4 hours or more meets this. A bolus can cause cardiac arrest. 40 mmol in 100 mL over an hour, or 80 mmol over 2 hours, needs a central line and monitoring. Magnesium should be checked and replaced, but potassium replacement should not wait.'
    },
    {
      id: 'q16',
      question: 'A 35-year-old woman with a high-output enterocutaneous fistula and weight loss of 20% over 4 months starts parenteral nutrition at full calculated requirements. On the third day she becomes weak, breathless and confused, and develops an arrhythmia. Which biochemical abnormality is most characteristic of this complication?',
      options: [
        'Hypophosphataemia',
        'Hypernatraemia',
        'Hypercalcaemia',
        'Hyperkalaemia',
        'Hypermagnesaemia'
      ],
      correctAnswer: 0,
      explanation: 'This is refeeding syndrome. Insulin released by feeding drives phosphate, potassium and magnesium into cells; hypophosphataemia is the hallmark and causes respiratory muscle weakness, cardiac dysfunction and confusion. Potassium and magnesium fall rather than rise, and sodium and water are retained, so hypernatraemia is not typical. Calcium is not usually raised. With over 15% weight loss she was high risk and should have started at no more than 10 kcal/kg/day with thiamine and daily electrolyte monitoring.'
    },
    {
      id: 'q17',
      question: 'A 25-year-old man with typhoid ileal perforation receives 6 L of 0.9% saline over 12 hours during resuscitation and laparotomy. He is now warm with a normal lactate. Bloods: sodium 145, chloride 120, bicarbonate 17 mmol/L, with an arterial pH of 7.30 on the blood gas. What is the most likely explanation for the acid–base disturbance?',
      options: [
        'Ongoing lactic acidosis from occult hypoperfusion',
        'Acute kidney injury with retained organic acids',
        'Hyperchloraemic metabolic acidosis from the saline load',
        'Respiratory acidosis from residual anaesthesia',
        'Starvation ketoacidosis'
      ],
      correctAnswer: 2,
      explanation: 'The anion gap is 145 − (120 + 17) = 8 mmol/L, which is normal, and lactate is normal: a hyperchloraemic normal gap acidosis, the predictable effect of large volumes of 0.9% saline with 154 mmol/L chloride. Lactic acidosis, renal failure and ketoacidosis all raise the anion gap. A primary respiratory acidosis would raise bicarbonate, not lower it. Management is to switch to a balanced crystalloid and avoid further unnecessary saline; bicarbonate is not usually needed.'
    },
    {
      id: 'q18',
      question: 'A 55-year-old woman in septic shock from an infected necrotic leg ulcer needs further volume expansion after 2 L of crystalloid. Which fluid should be avoided because it increases the need for renal replacement therapy in this group?',
      options: [
        '4–5% human albumin',
        'Hartmann\'s solution',
        'Plasma-Lyte 148',
        'Hydroxyethyl starch',
        '0.9% sodium chloride'
      ],
      correctAnswer: 3,
      explanation: 'The 6S and CHEST trials showed that hydroxyethyl starch increased the need for renal replacement therapy in sepsis and critical illness, with higher mortality in 6S; regulators have restricted its use. Balanced crystalloids are first line in sepsis. Albumin may be considered when large volumes of crystalloid are required, as the SAFE study showed it is safe in most patients. Saline is acceptable, although large volumes cause hyperchloraemic acidosis.'
    },
    {
      id: 'q19',
      question: 'A 29-year-old woman at 34 weeks of gestation is assessed before emergency appendicectomy. She is well oxygenated and comfortable. Which arterial blood gas result is most consistent with normal pregnancy?',
      options: [
        'pH 7.30, PaCO2 6.5 kPa, bicarbonate 24 mmol/L',
        'pH 7.40, PaCO2 5.3 kPa, bicarbonate 24 mmol/L',
        'pH 7.50, PaCO2 5.3 kPa, bicarbonate 30 mmol/L',
        'pH 7.32, PaCO2 3.5 kPa, bicarbonate 13 mmol/L',
        'pH 7.44, PaCO2 4.0 kPa, bicarbonate 20 mmol/L'
      ],
      correctAnswer: 4,
      explanation: 'Progesterone stimulates ventilation, producing a chronic respiratory alkalosis with PaCO2 around 4.0 kPa (about 30 mmHg) and renal compensation lowering bicarbonate to about 18–22 mmol/L, so the pH is near normal or slightly alkaline. The non-pregnant normal values in B would actually suggest relative hypoventilation in pregnancy. The respiratory acidosis in A is abnormal. C is a metabolic alkalosis, and D is a metabolic acidosis with respiratory compensation, which needs investigation.'
    },
    {
      id: 'q20',
      question: 'A 48-year-old man has a new ileostomy after emergency colectomy. Its output is 2.5 L/day. He is thirsty and drinking large volumes of water, his creatinine is rising and urinary sodium is 8 mmol/L. Which oral fluid advice is most appropriate?',
      options: [
        'Encourage at least 4 L/day of water to match the output',
        'Restrict hypotonic drinks to about 1 L/day and sip an oral glucose–saline solution with sodium about 90 mmol/L',
        'Replace water with fruit juice to provide potassium',
        'Stop all oral fluids and give 5% dextrose intravenously',
        'Give oral sodium bicarbonate and continue free water'
      ],
      correctAnswer: 1,
      explanation: 'Hypotonic fluids such as water draw sodium into the small bowel lumen and increase stoma output, worsening sodium depletion, which the low urinary sodium confirms. Management restricts hypotonic drinks and gives a glucose–electrolyte solution with sodium of at least about 90 mmol/L, such as St Mark\'s solution, plus antimotility drugs and intravenous replacement as needed. Water or juice worsen output. Dextrose intravenously is free water and does not replace sodium. Bicarbonate does not address the problem.'
    },
    {
      id: 'q21',
      question: 'A 26-year-old man with 35% total body surface area burns sustained 3 weeks ago is scheduled for tangential excision and grafting. Which anaesthetic drug carries the greatest risk of causing a life-threatening rise in serum potassium?',
      options: [
        'Propofol',
        'Ketamine',
        'Rocuronium',
        'Fentanyl',
        'Suxamethonium'
      ],
      correctAnswer: 4,
      explanation: 'After major burns, crush injury, denervation or prolonged immobility, extrajunctional acetylcholine receptors proliferate across muscle membranes. Suxamethonium depolarises them all, causing a massive potassium efflux that can precipitate cardiac arrest. The risk begins from about 24–48 hours after the injury and persists for months. Rocuronium, a non-depolarising agent, does not cause this, though higher doses may be needed in burns. Propofol, ketamine and fentanyl do not cause hyperkalaemia.'
    },
    {
      id: 'q22',
      question: 'A 64-year-old woman with metastatic breast cancer presents with confusion, polyuria, constipation and dehydration. Corrected calcium is 3.7 mmol/L and creatinine is mildly raised. What is the most appropriate first treatment?',
      options: [
        'Intravenous furosemide 80 mg',
        'Intravenous rehydration with 0.9% saline',
        'Intravenous zoledronic acid before any fluid',
        'Oral prednisolone 40 mg',
        'Urgent parathyroidectomy'
      ],
      correctAnswer: 1,
      explanation: 'Hypercalcaemia causes nephrogenic diabetes insipidus and dehydration, which reduce renal calcium excretion. The first step is rehydration with 0.9% saline, often several litres in 24 hours as cardiac function allows. Bisphosphonates such as zoledronic acid follow once rehydrated, as giving them to a dehydrated patient with impaired renal function adds nephrotoxic risk. Furosemide before rehydration worsens dehydration. Steroids help in lymphoma or vitamin D excess, and parathyroidectomy treats primary hyperparathyroidism, not malignancy.'
    },
    {
      id: 'q23',
      question: 'A 52-year-old man recovering from a complicated laparotomy has no symptoms. Total calcium is 1.90 mmol/L and albumin is 20 g/L. What is the best interpretation and action?',
      options: [
        'The corrected calcium is about 2.30 mmol/L; no calcium replacement is needed',
        'He has severe hypocalcaemia needing intravenous calcium gluconate',
        'He has hypercalcaemia masked by hypoalbuminaemia',
        'He needs oral calcium and vitamin D for chronic hypocalcaemia',
        'He has hypoparathyroidism and needs urgent parathyroid hormone measurement'
      ],
      correctAnswer: 0,
      explanation: 'Corrected calcium = 1.90 + 0.02 × (40 − 20) = 2.30 mmol/L, within normal limits. The low total calcium reflects reduced albumin binding, not a fall in ionised calcium, and he is asymptomatic. Treating with intravenous or oral calcium would be unnecessary. Hypercalcaemia and hypoparathyroidism are not supported. The correction formula is imperfect, so where doubt remains, an ionised calcium on a blood gas analyser is the best confirmatory test.'
    },
    {
      id: 'q24',
      question: 'On a ward without infusion pumps, you prescribe 1 L of Hartmann\'s solution over 8 hours using a standard adult giving set that delivers 20 drops/mL. What drip rate should the nurse set?',
      options: [
        'About 14 drops per minute',
        'About 21 drops per minute',
        'About 31 drops per minute',
        'About 42 drops per minute',
        'About 125 drops per minute'
      ],
      correctAnswer: 3,
      explanation: 'Drops per minute = (volume in mL × drop factor) ÷ time in minutes = (1,000 × 20) ÷ 480 = about 42 drops per minute. 125 is the rate in mL/h, which equals drops per minute only with a 60 drops/mL microdrip set. 21 drops per minute uses the wrong drop factor or doubles the time, and 14 and 31 are arithmetic errors. Always check the drop factor on the packet and recheck the rate at each observation round.'
    },
    {
      id: 'q25',
      question: 'A 2-year-old 12 kg girl has had watery diarrhoea for 2 days. She is restless and irritable, drinks eagerly, has sunken eyes and her skin pinch returns slowly. She is not lethargic and has a good pulse. According to the WHO plan, what is the most appropriate management?',
      options: [
        'Home fluids and ORS after each loose stool (Plan A)',
        'Intravenous Ringer\'s lactate 100 mL/kg over 3 hours (Plan C)',
        'ORS 75 mL/kg (about 900 mL) over 4 hours under observation (Plan B), with zinc',
        'Intravenous 0.9% saline 20 mL/kg bolus repeated until she passes urine',
        'Nil by mouth and intravenous 4.3% dextrose with 0.18% saline at maintenance rate'
      ],
      correctAnswer: 2,
      explanation: 'Restlessness, eager thirst, sunken eyes and slow skin pinch indicate some dehydration, managed by WHO Plan B: about 75 mL/kg of ORS over 4 hours with reassessment, plus zinc. Plan A is for no dehydration. Plan C intravenous therapy is for severe dehydration with lethargy, inability to drink or a very slow skin pinch. Repeated boluses are unnecessary when the gut works. Keeping her nil by mouth on hypotonic fluid wastes the oral route and risks hyponatraemia.'
    }
  ]
};

export default article;
