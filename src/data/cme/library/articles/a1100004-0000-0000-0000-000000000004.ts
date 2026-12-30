import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Fluid and Electrolyte Management in Surgical Patients',
  overview: `Almost every surgical patient receives intravenous fluid, and almost every house officer writes fluid prescriptions within the first week of the job. It is one of the commonest things we do in surgery and one of the easiest to do badly. Too little fluid leaves the kidney, the gut and the wound underperfused; too much drowns the lungs, swells the bowel wall, stretches anastomoses and delays recovery. The wrong fluid can kill: hypotonic maintenance fluid has caused fatal hyponatraemic brain swelling in healthy children after minor operations, and an unchecked potassium infusion can stop the heart.

This lecture builds fluid and electrolyte management from first principles. We start with where water and salt live in the body and what moves them, then look at how surgery and injury change those rules through the stress response. We then turn to the practical skills: assessing volume status at the bedside, understanding what is actually in each bag of fluid, and writing a prescription that covers the five purposes of intravenous therapy (resuscitation, routine maintenance, replacement, redistribution and reassessment). The later sections deal with the electrolyte disorders that the surgical house officer meets on the ward and in the emergency room: sodium, potassium, calcium, magnesium and phosphate, followed by the acid–base disturbances that travel with them.

Throughout, we keep two settings in mind. The first is the well-resourced theatre and ward described in international guidelines. The second is the reality in many Nigerian and West African hospitals: intermittent laboratory access, limited choice of fluids, no infusion pumps on many wards, and nurses caring for many patients at once. Good fluid practice is possible in both settings, but in the second it depends far more on clinical examination, a properly kept fluid balance chart and a doctor who goes back to see the patient.

By the end of the lecture you should be able to look at a surgical patient, decide whether they need fluid at all, choose which fluid, how much and how fast, and know what to check and when to stop.`,
  learningObjectives: [
    'Describe the distribution of total body water between the intracellular, interstitial and intravascular compartments, and explain the Starling forces, the endothelial glycocalyx and osmotic gradients that govern movement between them.',
    'Explain the metabolic and endocrine response to surgery (antidiuretic hormone, the renin–angiotensin–aldosterone system and cortisol) and its consequences for postoperative water and sodium handling.',
    'Assess the volume status of a surgical patient using history, examination, fluid balance charts, laboratory tests and dynamic tests such as the passive leg raise and fluid challenge.',
    'Compare the composition, distribution and appropriate uses of the common crystalloids and colloids available in Nigerian hospitals, including 0.9% saline, Ringer’s lactate (Hartmann’s), dextrose solutions and dextrose saline.',
    'Write a safe, individualised intravenous fluid prescription for adults and children covering resuscitation, maintenance and replacement of ongoing losses, using the 5 Rs framework.',
    'Recognise, investigate and manage hyponatraemia and hypernatraemia, observing safe limits of correction.',
    'Recognise hypokalaemia and hyperkalaemia, replace potassium safely, and deliver emergency treatment of severe hyperkalaemia in the correct order.',
    'Identify and treat disorders of calcium, magnesium and phosphate seen after thyroid and parathyroid surgery, in pancreatitis, during massive transfusion and in refeeding syndrome.',
    'Interpret an arterial or venous blood gas in a surgical patient, including the hypochloraemic hypokalaemic metabolic alkalosis of gastric outlet obstruction and the hyperchloraemic acidosis of saline excess.',
    'Adapt fluid and electrolyte management to children, the elderly, pregnant women, patients with cardiac or renal disease, and resource-limited wards.',
  ],
  sections: [
    {
      title: 'Why Fluid Management Matters in Surgery',
      content: `Fluid therapy is a drug treatment. Like any drug it has an indication, a dose, a rate, side effects and a need for monitoring, and it should be prescribed by a doctor who has examined the patient. Treating the drip as a background routine ("one litre of saline, two of dextrose, every day") is the root of most fluid errors on surgical wards.

**Definitions you will use throughout this lecture:**

- **Total body water (TBW):** all the water in the body, roughly 60% of body weight in a lean adult man.
- **Hypovolaemia:** a reduced circulating (intravascular) volume, whatever the total body water.
- **Dehydration:** strictly, loss of water in excess of sodium, which raises plasma sodium and osmolality. In everyday speech it is used loosely for any fluid deficit; be precise in your notes.
- **Osmolality:** the number of osmotically active particles per kilogram of water (mOsm/kg). Normal plasma osmolality is about 275–295 mOsm/kg.
- **Tonicity:** the effective osmolality, meaning the part generated by solutes that cannot freely cross cell membranes (mainly sodium and glucose). Tonicity determines whether cells swell or shrink.
- **Isotonic, hypotonic and hypertonic fluids:** described relative to plasma, after any glucose in the bag has been metabolised.
- **Maintenance:** the water and electrolytes needed to replace normal daily losses in a patient who is not eating or drinking.
- **Ongoing losses:** abnormal losses that continue after admission, such as nasogastric aspirate, vomiting, diarrhoea, stoma or fistula output, drains, and evaporative loss from burns or open wounds.

**The scale of the problem.** Hyponatraemia is the commonest electrolyte disorder in hospitalised patients worldwide, and surgical patients are especially exposed because of the stress response and hypotonic fluid. In the United Kingdom the National Confidential Enquiry into Patient Outcome and Death (NCEPOD) reported in 1999 (Extremes of Age) that fluid management in elderly surgical patients was often poorly prescribed and poorly monitored, and called for greater awareness of the morbidity and mortality that fluid imbalance can cause. Subsequent national guidance (the British GIFTASUP consensus of 2008 and NICE guideline CG174 in 2013) was written largely because audits kept finding the same faults: prescriptions written without examination, excessive saline, no record of losses, and no daily electrolyte check in patients on intravenous fluids. Paediatric deaths from hospital-acquired hyponatraemia led to a UK patient safety alert in 2007 withdrawing 0.18% saline with 4% glucose from general paediatric use.

Reliable population data from Nigeria and West Africa are limited. What is well documented in our setting is the burden of the conditions that produce severe fluid and electrolyte derangement: late-presenting intestinal obstruction, typhoid ileal perforation, peritonitis, gastric outlet obstruction from peptic ulcer disease or malignancy, burns, trauma from road traffic crashes, and obstructive uropathy. Patients often arrive after days of vomiting or poor intake, already hypovolaemic and hypokalaemic, so the house officer in a Nigerian emergency room meets profound derangements more often than a colleague in a high-income country.

**Consequences of getting it wrong:**

| Error | Typical consequences |
|---|---|
| Under-resuscitation | Hypotension, acute kidney injury, lactic acidosis, gut ischaemia, anastomotic leak, cardiac arrest |
| Over-resuscitation | Pulmonary oedema, hypoxia, bowel wall oedema and prolonged ileus, wound and anastomotic breakdown, abdominal compartment syndrome |
| Wrong fluid (hypotonic) | Hyponatraemia, cerebral oedema, seizures, death, especially in children and young women |
| Excess 0.9% saline | Hyperchloraemic metabolic acidosis, sodium and water retention, oedema, possible renal vasoconstriction |
| Unmonitored potassium | Arrhythmia, cardiac arrest from rapid infusion or failure to stop in renal failure |

Most of these harms are avoidable with a simple discipline: examine, calculate, prescribe for a defined period, record, and reassess.`,
    },
    {
      title: 'Body Fluids: Compartments, Movement and Regulation',
      content: `Understanding where water lives explains why different fluids behave so differently once they enter a vein, and understanding the hormones that regulate water and sodium explains how the body responds to what we infuse.`,
      subsections: [
        {
          title: 'Total body water and its distribution',
          content: `Total body water is about 60% of body weight in a lean adult man and about 50–55% in a woman, because adipose tissue contains little water and women carry proportionally more fat. It falls with age as muscle mass declines, to around 50% in the elderly man and 45% in the elderly woman. It is highest in the newborn, at around 75–80%, which is why infants become dehydrated so quickly.

TBW is divided roughly two thirds intracellular and one third extracellular. The extracellular fluid (ECF) is itself split into interstitial fluid (about three quarters) and plasma (about one quarter). A small transcellular fraction (cerebrospinal fluid, joint fluid, gut secretions) is usually ignored in calculations but matters greatly in bowel obstruction, where litres of fluid collect in the gut lumen.

| Compartment | Share of body weight | Volume in a 70 kg man |
|---|---|---|
| Total body water | About 60% | About 42 L |
| Intracellular fluid | About 40% | About 28 L |
| Extracellular fluid | About 20% | About 14 L |
| Interstitial fluid | About 15% | About 10.5 L |
| Plasma | About 5% | About 3.5 L |
| Blood volume (plasma plus cells) | About 7% | About 5 L |

The two big compartments have very different chemistry. ECF is rich in sodium (135–145 mmol/L) and chloride, with little potassium (3.5–5.0 mmol/L). ICF is rich in potassium (about 150 mmol/L), magnesium and phosphate, with little sodium. The sodium–potassium ATPase pump maintains this gradient at a large energy cost, and it is why plasma potassium is such a poor guide to total body potassium: 98% of the body's potassium is inside cells.`,
        },
        {
          title: 'Osmolality, tonicity and water shifts',
          content: `Water crosses cell membranes freely through aquaporins, so the intracellular and extracellular compartments always come to the same osmolality. If the ECF becomes hypotonic, water moves into cells and they swell; if it becomes hypertonic, water leaves cells and they shrink. Brain cells are trapped inside a rigid skull, which is why sodium disorders present with neurological symptoms.

Plasma osmolality can be estimated as:

**Calculated osmolality = (2 × sodium) + glucose + urea, all in mmol/L**

Urea crosses cell membranes freely, so it adds to measured osmolality without causing water shifts; it is an "ineffective osmole". Tonicity is therefore approximately (2 × sodium) + glucose. The difference between measured and calculated osmolality, the osmolar gap, is normally under 10 mOsm/kg; a larger gap suggests an unmeasured solute such as mannitol, glycine absorbed during transurethral resection, ethanol or methanol.

Sodium is the main determinant of ECF tonicity. The key teaching point follows: **plasma sodium concentration tells you about water balance relative to sodium, not about total body sodium.** A patient with heart failure can be grossly sodium overloaded and still have a low plasma sodium, while a patient with severe diarrhoea can have a normal plasma sodium despite a large sodium deficit. Volume status is judged clinically; sodium concentration is a measure of water handling.`,
        },
        {
          title: 'Starling forces and the glycocalyx',
          content: `Movement of fluid between plasma and interstitium was classically described by Starling's principle: filtration out of the capillary is driven by capillary hydrostatic pressure and opposed by the oncotic pressure of plasma proteins, chiefly albumin. The older teaching was that fluid filtered at the arterial end and was reabsorbed at the venous end.

The revised Starling model, developed over the last two decades, places the endothelial glycocalyx at the centre. This is a gel-like layer of proteoglycans and glycoproteins lining the endothelium. The oncotic gradient that matters is the one across the glycocalyx, between plasma and the small protected space just beneath it, rather than the gradient between plasma and the whole interstitium. In most capillaries there is little or no reabsorption at the venous end; filtered fluid returns to the circulation through the lymphatics.

Three clinical consequences follow:

1. The glycocalyx is damaged by inflammation, sepsis, ischaemia–reperfusion, surgery, trauma and by rapid overexpansion of the circulation (which releases atrial natriuretic peptide). A damaged glycocalyx leaks, so infused fluid of any type escapes into the tissues.
2. Colloids stay in the circulation only modestly longer than crystalloids when the glycocalyx is injured, which is part of why trials have not shown clinical benefit from colloids in critical illness.
3. Infused fluid given to a patient who is not hypovolaemic does not stay where it is put. It ends up as interstitial oedema in the gut wall, lungs and wound.`,
        },
        {
          title: 'Where each infused fluid goes',
          content: `When you infuse a fluid, it distributes according to its sodium content and tonicity:

- **Isotonic sodium-containing crystalloids** (0.9% saline, Ringer's lactate) distribute through the whole ECF. In a healthy circulation only about a quarter to a fifth remains in plasma once equilibrium is reached, although the intravascular effect is greater and more prolonged in a hypovolaemic patient.
- **5% dextrose** is isotonic in the bag, but the glucose is metabolised and what remains is free water. That water distributes throughout total body water, so only about one twelfth stays in plasma. It is a vehicle for water, never a resuscitation fluid.
- **Colloids** (albumin, gelatins, starches) contain large molecules that are largely retained in plasma while the endothelium is intact, giving more plasma expansion per millilitre in the short term.
- **Blood** stays in the circulation and also restores oxygen-carrying capacity.

This is the physiological reason why you resuscitate with isotonic crystalloid or blood, and why replacing blood loss with dextrose is dangerous.`,
        },
        {
          title: 'Normal daily balance',
          content: `The body regulates water and sodium through separate but interacting systems, and knowing them explains the predictable behaviour of the postoperative patient. A healthy adult takes in about 2.5 L of water per day: roughly 1.5 L as drinks, about 0.8 L in food, and about 0.3 L produced by oxidation of food (metabolic water). Output is balanced: about 1.5 L of urine, 0.1–0.2 L in faeces, and around 0.8 L of insensible loss through skin and breath. Insensible loss rises by roughly 10% for every degree Celsius of fever, and much more with tachypnoea, hot humid wards, open wounds and burns.

The daily requirement of sodium is about 1 mmol/kg and of potassium about 1 mmol/kg in an adult. The kidney can produce urine as dilute as about 50 mOsm/kg or as concentrated as about 1,200 mOsm/kg, but it needs to excrete an obligatory solute load, so the minimum urine output compatible with excreting daily waste is about 400–500 mL per day in an adult on a normal diet.`,
        },
        {
          title: 'Antidiuretic hormone and thirst',
          content: `Antidiuretic hormone (ADH, arginine vasopressin) is released from the posterior pituitary in response to a rise in plasma osmolality, detected by osmoreceptors in the hypothalamus. It inserts aquaporin channels into the collecting duct so that water is reabsorbed and urine is concentrated. Thirst is triggered by the same osmotic stimulus.

ADH is also released by non-osmotic stimuli, and these are the stimuli that dominate after surgery: hypovolaemia and hypotension (through baroreceptors), pain, nausea and vomiting, stress, opioids, and many drugs. When non-osmotic stimuli are present, ADH continues to be secreted even when plasma is already dilute. The patient therefore retains any free water given to them.`,
        },
        {
          title: 'The renin–angiotensin–aldosterone system',
          content: `Reduced renal perfusion, sympathetic stimulation and low sodium delivery to the macula densa release renin. Renin converts angiotensinogen to angiotensin I, which angiotensin-converting enzyme converts to angiotensin II. Angiotensin II causes vasoconstriction, stimulates thirst and ADH release, and drives aldosterone secretion from the adrenal cortex. Aldosterone acts on the distal nephron to reabsorb sodium and water and to excrete potassium and hydrogen ions.

This is why the hypovolaemic surgical patient passes small volumes of concentrated urine low in sodium (often under 20 mmol/L), and why prolonged vomiting or nasogastric drainage produces potassium wasting in the urine.`,
        },
      ],
    },
    {
      title: 'The Metabolic Response to Surgery and Injury',
      content: `Surgery, trauma, burns and sepsis provoke a coordinated neuroendocrine and inflammatory response. It evolved to keep an injured animal alive until it could heal, and in fluid terms it has one main message: **conserve salt and water.**`,
      subsections: [
        {
          title: 'Endocrine changes after surgery',
          content: `Within hours of incision the patient shows:

- **Raised ADH** from pain, opioids, nausea, hypovolaemia and the stress response, lasting typically 2–4 days after major surgery and longer if complications develop. Water is retained and urine output falls even when the circulation is adequate.
- **Raised aldosterone** through the renin–angiotensin system, causing sodium retention and potassium excretion.
- **Raised cortisol, catecholamines and glucagon**, producing hyperglycaemia, protein catabolism and insulin resistance.
- **A cytokine response** (interleukin 6 and others) proportional to the magnitude of tissue injury, which increases capillary permeability.

The practical consequences for the house officer are three. First, a low urine output in the first 24 hours after major surgery is often a normal hormonal response rather than a sign of hypovolaemia; chase it with assessment, not reflex boluses. Second, the patient's ability to excrete a sodium load is impaired, so liberal saline produces weight gain and oedema. Third, the ability to excrete free water is impaired, so hypotonic fluid produces hyponatraemia. Older textbooks taught that the postoperative patient needed little sodium for the first day or two; modern guidance instead emphasises restricting total volume and avoiding both sodium overload and hypotonic overload.`,
        },
        {
          title: 'The third space revisited',
          content: `Generations of surgeons were taught to replace large "third space" losses during abdominal surgery, sometimes 10–15 mL/kg/h. The concept came from tracer studies in the 1960s whose methods have since been criticised. Careful measurements now suggest that a functional third space, meaning fluid sequestered outside both the circulation and the normal interstitium, is small in elective surgery, and that much of the fluid formerly attributed to it was iatrogenic oedema from over-infusion.

This does not mean that fluid sequestration never occurs. In established bowel obstruction several litres can be lost into the bowel lumen and wall. In peritonitis and pancreatitis large volumes leak into the peritoneal cavity and retroperitoneum. In major burns the capillary leak is massive. These losses are real, they are lost from the effective circulation, and they must be replaced. What has changed is the recognition that routine high-volume replacement in uncomplicated elective surgery causes harm.`,
        },
        {
          title: 'Capillary leak and the resolution phase',
          content: `In sepsis, major trauma and after large operations, inflammation damages the glycocalyx and the capillaries leak. Fluid given during this phase moves into the tissues, so patients can be oedematous yet intravascularly depleted. As inflammation settles, usually over several days, the leak closes and interstitial fluid returns to the circulation. This is the "mobilisation" or diuretic phase: urine output rises, and in patients with poor cardiac or renal reserve the returning fluid can precipitate pulmonary oedema. The fluid balance chart and daily weights help you anticipate this. In the resolution phase the correct action is usually to stop or reduce intravenous fluid, not to chase a positive balance.`,
        },
      ],
    },
    {
      title: 'Assessing Fluid Status at the Bedside',
      content: `No formula replaces examining the patient. Before any fluid prescription ask three questions: does this patient need fluid at all, why, and what is the evidence? Assessment combines history, examination, charts and tests; no single sign is reliable on its own.`,
      subsections: [
        {
          title: 'History and charts',
          content: `Ask about intake and losses: duration of vomiting, diarrhoea, poor oral intake, fever, thirst, urine volume and colour, dizziness on standing, and the volume of any bleeding. Ask about cardiac, renal and liver disease, diuretics, ACE inhibitors and other drugs that change fluid handling.

Then read the charts. A properly kept fluid balance chart records every input (oral, intravenous, drug infusions, blood) and every output (urine, nasogastric aspirate, vomit, drains, stoma, stool). The 24-hour balance is a useful trend but remember that the chart does not include insensible loss, so a recorded balance of zero in a febrile patient is in reality a deficit. Daily weight on the same scale at the same time is the most accurate measure of change in total body water: an acute change of 1 kg corresponds to roughly 1 L of fluid. Look at the observation chart for trends in heart rate, blood pressure, respiratory rate and urine output rather than single values.`,
        },
        {
          title: 'Clinical signs of hypovolaemia and overload',
          content: `**Signs of fluid deficit, roughly in order of severity:**

| Severity (approximate deficit) | Clinical features |
|---|---|
| Mild (about 5% of body weight) | Thirst, dry mucous membranes, concentrated urine, mild tachycardia |
| Moderate (about 5–10%) | Tachycardia, postural hypotension, reduced skin turgor, capillary refill over 2 seconds, oliguria, cool peripheries |
| Severe (over 10%) | Supine hypotension, rapid thready pulse, confusion or drowsiness, anuria, mottled skin, metabolic acidosis |

**Signs of fluid overload:** peripheral and sacral oedema, raised jugular venous pressure, basal crepitations, a third heart sound, tachypnoea and falling oxygen saturation, weight gain, chemosis, and a strongly positive cumulative balance.

Interpret signs with care. Skin turgor is unreliable in the elderly. Tachycardia may be due to pain, fever, anxiety or arrhythmia, and may be blunted by beta blockers or spinal anaesthesia. Young fit patients compensate so well that blood pressure falls only after a large loss; hypotension in a young trauma patient is a late and ominous sign. Oedema in the elderly or malnourished may reflect low albumin or immobility rather than excess circulating volume, and such a patient can be oedematous and hypovolaemic at the same time.`,
        },
        {
          title: 'Urine output and its interpretation',
          content: `Urine output is the most widely available marker of organ perfusion on a Nigerian surgical ward. Aim for at least 0.5 mL/kg/h in adults and 1 mL/kg/h in children. In a sick patient, measure hourly with a urinary catheter and a graduated collection bag; a catheter draining into a bag that is emptied once a shift gives no useful information.

Oliguria has three groups of causes, and the house officer must think through them before reaching for a bolus:

1. Prerenal: hypovolaemia, low cardiac output, sepsis with vasodilatation, abdominal compartment syndrome.
2. Renal: acute tubular injury from prolonged hypoperfusion, nephrotoxic drugs (aminoglycosides, non-steroidal anti-inflammatory drugs, contrast), rhabdomyolysis.
3. Postrenal: a blocked or kinked catheter, clot retention, ureteric injury, bladder outlet obstruction.

Always flush or change a catheter before diagnosing oliguria. Remember that a modest fall in urine output on the first postoperative day can be hormonal, and that the urine output target is not a reason to give fluid to a patient who is clinically well filled.`,
        },
        {
          title: 'Laboratory tests and what they tell you',
          content: `| Test | Suggests hypovolaemia | Notes |
|---|---|---|
| Urea and creatinine | Urea rising out of proportion to creatinine | Urea also rises with upper GI bleeding, catabolism, steroids |
| Haematocrit and haemoglobin | Rise from haemoconcentration | Falls after haemorrhage only once fluid shifts or is infused |
| Plasma sodium | Variable | Reflects water balance, not volume |
| Urine sodium | Under 20 mmol/L | Unreliable after diuretics or in renal disease |
| Urine osmolality | Over 500 mOsm/kg | Shows ADH is acting |
| Serum lactate | Over 2 mmol/L | Marker of hypoperfusion; also raised by adrenaline, liver failure |
| Base excess | More negative than minus 2 | Also changed by chloride load |

NICE CG174 recommends that patients on intravenous fluids have urea and electrolytes measured at least daily while on fluids, more often if there are ongoing losses or abnormal results, and that weight and full blood count are reviewed regularly. Where laboratory access is limited, prioritise the patients most at risk: those with large GI losses, the elderly, children, patients with renal impairment and anyone on potassium infusions.`,
        },
        {
          title: 'Dynamic tests of fluid responsiveness',
          content: `A patient is "fluid responsive" if their stroke volume rises by more than about 10–15% after a fluid challenge. Only about half of critically ill patients are responsive, so giving fluid to all hypotensive patients means half receive fluid that does them no good.

- **The fluid challenge:** give a defined volume rapidly (NICE suggests 500 mL of crystalloid containing sodium 130–154 mmol/L over less than 15 minutes in adults) and reassess heart rate, blood pressure, capillary refill, mental state and urine output. If they improve, the patient was fluid responsive and a further challenge may be considered. If they do not, or signs of overload appear, stop and seek senior help.
- **Passive leg raising:** lifting the legs to 45 degrees from a semi-recumbent position transfers about 300 mL of blood from the legs to the central circulation. A rise in pulse pressure or measured stroke volume predicts fluid responsiveness without infusing anything. It is unsuitable after lower limb trauma or with raised intra-abdominal pressure.
- **Monitored measures in theatre and the ICU:** pulse pressure variation and stroke volume variation in ventilated patients, oesophageal Doppler and other cardiac output monitors. Central venous pressure as a single number is a poor predictor of fluid responsiveness and should not be used alone to decide on fluid.

Bedside ultrasound of the inferior vena cava and lungs is increasingly available in Nigerian teaching hospitals. It adds information but requires training and should be interpreted alongside the clinical picture.`,
        },
      ],
    },
    {
      title: 'Intravenous Fluids: What Is in the Bag',
      content: `You cannot prescribe a fluid sensibly without knowing its composition. Learn the table below; it is examined often and used every day.

| Fluid (per litre) | Sodium (mmol) | Potassium (mmol) | Chloride (mmol) | Other | Glucose (g) |
|---|---|---|---|---|---|
| Plasma (for comparison) | 135–145 | 3.5–5.0 | 95–105 | Bicarbonate 22–29 | Fasting about 1 |
| 0.9% sodium chloride | 154 | 0 | 154 | None | 0 |
| Ringer's lactate (Hartmann's) | 131 | 5 | 111 | Lactate 29, calcium 2 | 0 |
| Plasma-Lyte 148 | 140 | 5 | 98 | Acetate 27, gluconate 23, magnesium 1.5 | 0 |
| 5% dextrose | 0 | 0 | 0 | None | 50 |
| Dextrose 4% with 0.18% saline | 31 | 0 | 31 | None | 40 |
| Dextrose 4.3% with 0.18% saline | 31 | 0 | 31 | None | 43 |
| 0.9% saline with 5% dextrose | 154 | 0 | 154 | None | 50 |
| 10% dextrose | 0 | 0 | 0 | None | 100 |
| 4.5% human albumin | About 140 | Under 2 | Variable | Albumin 45 g | 0 |
| Succinylated gelatin (Gelofusine) | 154 | 0 | 120 | Gelatin 40 g | 0 |

Note that 4% and 4.3% dextrose with 0.18% saline are the same fluid in different formulations; local packs commonly use the 4.3% product. Ringer's lactate composition varies slightly between manufacturers.`,
      subsections: [
        {
          title: 'Crystalloids: saline versus balanced solutions',
          content: `**0.9% sodium chloride** ("normal saline") is not normal. It contains much more chloride than plasma (154 versus about 100 mmol/L). Large volumes cause a hyperchloraemic metabolic acidosis, and in experimental studies high chloride loads reduce renal blood flow. It remains the fluid of choice when chloride is needed, for example in the hypochloraemic alkalosis of gastric outlet obstruction, in patients with significant hyponatraemia, and as the vehicle for many drugs. It is also preferred in traumatic brain injury because Ringer's lactate is slightly hypotonic.

**Balanced crystalloids** (Ringer's lactate, Hartmann's solution, Plasma-Lyte) have a chloride content closer to plasma and contain a buffer (lactate or acetate) that the liver metabolises to bicarbonate. Large pragmatic trials in critically ill adults, notably the SMART trial (Semler and colleagues, 2018), found a small reduction in a composite of death, new renal replacement therapy and persistent renal dysfunction with balanced crystalloids compared with saline. Later large trials (PLUS and BaSICS) did not show a clear mortality difference, so guidelines differ on how strongly to recommend them. For most surgical patients needing substantial volumes, a balanced crystalloid is a reasonable default.

Common misconceptions about Ringer's lactate: the small amount of potassium (5 mmol/L) does not meaningfully raise plasma potassium even in renal impairment, and in fact saline-induced acidosis tends to raise potassium more. The lactate in the bag does not cause lactic acidosis in patients with a functioning liver, and it does not invalidate lactate measurement as a marker of perfusion. Because it contains calcium, do not run Ringer's lactate through the same line as citrated blood.`,
        },
        {
          title: 'Glucose-containing fluids',
          content: `**5% dextrose** provides free water with a little energy (each litre gives 50 g glucose, about 200 kcal). It is used to supply the free water component of maintenance and to correct hypernatraemia. It must never be used for resuscitation, and large volumes given alone cause hyponatraemia.

**Dextrose saline** (4% or 4.3% dextrose with 0.18% saline) is hypotonic once the glucose is metabolised: its sodium content of 31 mmol/L is about a fifth of plasma. It was historically the standard maintenance fluid for adults and children. Two to three litres a day roughly meet an adult's water and sodium needs on paper, but in a postoperative patient with high ADH levels it can cause dangerous hyponatraemia. In children it has been withdrawn from general use in the UK and largely replaced by isotonic fluids. In adults NICE still lists it as an option for routine maintenance, provided plasma sodium is monitored, but it should be avoided in patients already hyponatraemic, after major surgery, in neurosurgical patients and in those with high ADH states.

**10% dextrose** is used for hypoglycaemia, for neonatal maintenance and as part of insulin infusion regimens. **50% dextrose** is irritant to veins and is used in small volumes for hypoglycaemia and in the treatment of hyperkalaemia.`,
        },
        {
          title: 'Colloids and blood',
          content: `Colloids contain large molecules intended to stay in the circulation. In theory less volume is needed for the same plasma expansion; in practice the difference in critically ill patients is modest (a ratio of roughly 1 to 1.3 rather than the 1 to 3 once taught).

- **Hydroxyethyl starches** increased acute kidney injury, the need for renal replacement therapy and, in severe sepsis, mortality in large trials (including 6S and CHEST). European regulators restricted them in 2013 and in 2022 the European Medicines Agency recommended suspending their marketing authorisations; they should not be used in sepsis, critical illness or burns.
- **Gelatins** are widely available in Nigeria. They carry a small risk of anaphylactoid reactions, have no proven outcome benefit over crystalloids, and their effect is short-lived.
- **Human albumin** was shown to be as safe as saline for ICU resuscitation in the SAFE trial (Finfer and colleagues, 2004), but no better overall and harmful in traumatic brain injury. It is expensive and has specific uses: large-volume paracentesis in cirrhosis, spontaneous bacterial peritonitis, hepatorenal syndrome, and some guidelines suggest it in septic shock after large crystalloid volumes.
- **Blood and blood products** are the correct replacement for haemorrhage. Crystalloid buys time but dilutes clotting factors and haemoglobin. In major haemorrhage, activate the massive transfusion protocol and give red cells, plasma and platelets in balanced ratios guided by clinical response and laboratory or point-of-care tests.

Crystalloids are cheaper, more available and at least as effective as synthetic colloids for most surgical resuscitation. For a house officer the sensible rule is crystalloid for volume, blood for blood loss.`,
        },
      ],
    },
    {
      title: 'Prescribing Intravenous Fluids: The 5 Rs',
      content: `NICE CG174 organises intravenous fluid therapy around five Rs: **Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment.** Every prescription should state which purpose it serves. A patient may need more than one at the same time: a man with small bowel obstruction may need resuscitation boluses now, maintenance fluid for the day and replacement of nasogastric losses as they occur.

A useful habit before writing any prescription:

1. Can the patient drink? If the gut works and the patient can drink safely, oral fluid is preferable and intravenous fluid should stop.
2. Is the patient hypovolaemic now? If yes, resuscitate first (see the next section).
3. What are the patient's maintenance needs for the next 24 hours?
4. Are there ongoing abnormal losses, and what is their composition?
5. Are there electrolyte abnormalities to correct, or a redistribution problem such as sepsis, oedema or hypoalbuminaemia?
6. When will this be reviewed, by whom, and with which tests?`,
      subsections: [
        {
          title: 'Routine maintenance in adults',
          content: `NICE CG174 recommends that adult maintenance fluid should initially be restricted to:

- **Water:** 25–30 mL/kg/day.
- **Sodium, potassium and chloride:** about 1 mmol/kg/day of each.
- **Glucose:** 50–100 g/day to limit starvation ketosis (this does not meet nutritional needs).

For patients who are obese, use ideal body weight. NICE advises considering less (for example 20–25 mL/kg/day) for patients who are older or frail, have renal impairment or cardiac failure, or are malnourished and at risk of refeeding syndrome. Many clinicians also stay at the lower end in the early postoperative period, when ADH is high.

**Worked example: a 70 kg man, nil by mouth after an uncomplicated laparotomy, no abnormal losses.**

- Water: 70 × 25–30 = about 1.75–2.1 L per day.
- Sodium: about 70 mmol; potassium: about 70 mmol; glucose: 50–100 g.
- One way to meet this is 2 L of dextrose 4% with 0.18% saline (62 mmol sodium, 80 g glucose), with potassium chloride 40 mmol in one litre and 20 mmol in the other (60 mmol potassium, close to the 1 mmol/kg target), or premixed potassium-containing bags where available, with oral intake restarted early.
- An alternative used in many units is 1 L of 0.9% saline (or Ringer's lactate) plus 1 L of 5% dextrose, with potassium added in the same way. This gives more sodium (154 mmol from saline, about twice the requirement) and may be preferred when sodium is low normal.
- Never exceed 40 mmol of potassium per litre in a bag that will run through a peripheral cannula on an open ward.

Prescribing 3 L of fluid a day "because that is what we always give" exceeds NICE maintenance for most adults and, over several days, contributes to oedema and ileus. Add potassium only after confirming that the patient is passing urine and that plasma potassium is not raised.`,
        },
        {
          title: 'Replacement of ongoing losses',
          content: `Abnormal losses should be measured, recorded and replaced in addition to maintenance, with a fluid that matches their composition. The approximate electrolyte content of body fluids is worth learning:

| Fluid lost | Volume per day (approx.) | Sodium (mmol/L) | Potassium (mmol/L) | Chloride (mmol/L) | Bicarbonate (mmol/L) |
|---|---|---|---|---|---|
| Gastric aspirate or vomit | 1–2.5 L | 20–80 | 5–20 | 100–150 | 0 |
| Bile | 0.5–1 L | 130–150 | 5–10 | 80–120 | 30–50 |
| Pancreatic juice | 0.5–1 L | 130–150 | 5–10 | 40–80 | 70–110 |
| Small bowel (jejunal or ileal) | 2–3 L | 100–140 | 5–15 | 90–130 | 20–40 |
| High-output ileostomy | 1–2 L | 100–130 | 10–20 | 90–110 | 20–30 |
| Diarrhoea | Variable | 30–140 | 30–70 | 40–120 | 20–80 |
| Sweat | Variable | 30–70 | 5–10 | 30–70 | 0 |

Two practical rules follow. Gastric losses are rich in chloride and hydrogen ions and moderately rich in potassium, so they are replaced with 0.9% saline with added potassium. Small bowel, biliary and pancreatic losses are close to plasma sodium with significant bicarbonate, so a balanced crystalloid such as Ringer's lactate is a good match. Replace measured losses millilitre for millilitre, usually over the following 4–6 hours, and review the volume at least twice a day. In patients with high-output stomas or fistulas, also check magnesium, which is easily lost.`,
        },
        {
          title: 'Worked example: adhesive small bowel obstruction',
          content: `A 50 kg woman presents with four days of colicky pain, distension and bilious vomiting after a previous caesarean section. Pulse is 116 per minute, blood pressure 98/64 mmHg, capillary refill 3 seconds, tongue dry, and she has passed little urine today. Sodium is 133 mmol/L, potassium 3.1 mmol/L, urea 14 mmol/L and creatinine 130 µmol/L.

The prescription covers several of the 5 Rs at once:

1. Resuscitation: two cannulae, bloods including group and save, then 500 mL Ringer's lactate or 0.9% saline over less than 15 minutes. Reassess pulse, blood pressure, capillary refill and mental state after each bolus and repeat as needed; seek senior help if more than 2 L is required.
2. Decompression and monitoring: wide-bore nasogastric tube on free drainage with 4-hourly aspiration, urinary catheter with hourly measurement, and a fluid balance chart opened at once.
3. Maintenance: about 25–30 mL/kg/day (1.25–1.5 L), once the circulation is restored, with potassium added when she is passing urine; her low potassium means she needs more than the routine 1 mmol/kg.
4. Replacement: add the measured nasogastric aspirate, millilitre for millilitre, every 4–6 hours. Bilious aspirate from obstructed small bowel is closer to plasma than pure gastric juice, so a balanced crystalloid or saline with potassium is appropriate.
5. Reassessment: review within a few hours, then at least twice daily; repeat urea and electrolytes the next morning, or sooner if potassium is being given or losses are large.

If she develops fever, peritonism, a rising lactate or persistent tachycardia despite fluid, suspect strangulation: resuscitation then continues in theatre, not on the ward.`,
        },
        {
          title: 'Redistribution and reassessment',
          content: `Redistribution refers to patients whose fluid is in the wrong place: gross oedema from sepsis, hypoalbuminaemia, cirrhosis or cardiac failure, often with a depleted circulation. These patients are difficult and need senior input; simply giving more crystalloid worsens the oedema. Management focuses on treating the cause, supporting the circulation with judicious fluid and sometimes vasopressors in a high-dependency setting, and later, when the leak has settled, removing excess fluid.

Reassessment means seeing the patient again. NICE recommends reviewing every patient on intravenous fluids at least daily, with clinical examination, fluid balance, weight and electrolytes. A prescription should cover a defined period (often 24 hours, split into bags with stated rates) and should be stopped as soon as the patient can drink. Many complications of fluid therapy come not from the first prescription but from the third or fourth, copied forward without review.`,
        },
        {
          title: 'Giving fluids safely on the ward',
          content: `Rate errors are common where infusion pumps are scarce. With a standard adult giving set delivering 20 drops per mL, the drip rate in drops per minute is the volume in mL divided by the time in minutes, multiplied by twenty; thus a litre over 8 hours is about 42 drops per minute; a litre over 12 hours is about 28 drops per minute. Always read the drop factor on the packet, because blood giving sets commonly deliver 15 drops per mL. Paediatric burettes and microdrip sets deliver 60 drops per mL, so drops per minute then equal mL per hour.

For children, small adults and any infusion containing potassium at more than maintenance concentrations, use a burette or volumetric pump and limit the volume in the bag or chamber, so that a runaway infusion cannot deliver a dangerous amount. Label every bag with any added electrolytes. Use premixed potassium-containing bags where available; if potassium must be added on the ward, invert the bag several times, because concentrated potassium layers at the bottom and can be infused as a bolus. Never give potassium chloride concentrate as an intravenous push.`,
        },
      ],
    },
    {
      title: 'Resuscitation of Hypovolaemia and Shock',
      content: `Resuscitation is the urgent restoration of circulating volume to restore tissue perfusion. The approach is ABCDE: secure the airway, give oxygen, gain wide-bore intravenous access (two 14 or 16 gauge cannulae in adults, or intraosseous access if veins cannot be found), send blood for full blood count, urea and electrolytes, glucose, lactate and group and crossmatch, and treat the cause in parallel with resuscitation.`,
      subsections: [
        {
          title: 'The fluid bolus approach',
          content: `For adults with signs of hypovolaemia (systolic pressure under 100 mmHg, heart rate over 90 per minute, capillary refill over 2 seconds, cold peripheries, respiratory rate over 20 per minute, or a NEWS2 score of 5 or more), NICE recommends a bolus of 500 mL of crystalloid containing sodium 130–154 mmol/L over less than 15 minutes, followed by reassessment. Further boluses of 250–500 mL may be given according to response. After 2 L, or sooner in frail patients or those with cardiac disease, seek senior advice.

For children, current UK guidance (NICE NG29) recommends boluses of 10 mL/kg of isotonic crystalloid over less than 10 minutes, with reassessment after each bolus; older teaching used 20 mL/kg. Neonates and children with cardiac disease, malaria or severe malnutrition need specialist protocols; the FEAST trial in East African children (2011) found increased mortality with fluid boluses in febrile children with impaired perfusion but without severe hypotension, a reminder that boluses carry real risk. The FEAST result applies to febrile medical illness and should not be used to withhold resuscitation from a child who is bleeding or has surgical losses.

Never resuscitate with dextrose solutions or dextrose saline. In a patient with diabetes the bolus is still saline or a balanced crystalloid.`,
        },
        {
          title: 'Haemorrhagic shock and trauma',
          content: `The ATLS classification estimates blood loss from clinical signs in an adult:

| Class | Blood loss (% of volume) | Heart rate | Blood pressure | Urine output | Mental state | Base deficit (mmol/L) |
|---|---|---|---|---|---|---|
| I | Up to 15% | Normal | Normal | Normal | Normal or slightly anxious | 0 to minus 2 |
| II | 15–30% | Normal or mildly raised | Normal, narrow pulse pressure | Normal or mildly reduced | Anxious | Minus 2 to minus 6 |
| III | 31–40% | Raised | Reduced | Reduced | Confused, reduced GCS | Minus 6 to minus 10 |
| IV | Over 40% | Markedly raised or falling | Markedly reduced | Minimal | Lethargic, reduced GCS | Below minus 10 |

The tenth edition added base deficit to the table and recommends blood products for class III and IV, and considering them in class II.

The modern ATLS approach (tenth edition) emphasises an initial crystalloid volume of no more than 1 L in adults before moving early to blood products, and the concept of damage control resuscitation: early haemorrhage control, balanced transfusion, prevention of hypothermia and acidosis, and tranexamic acid 1 g intravenously over 10 minutes within 3 hours of injury followed by 1 g over 8 hours (based on the CRASH-2 trial; benefit falls with delay, and starting after 3 hours was associated with harm). In penetrating torso trauma without head injury, permissive hypotension (a palpable radial pulse or a systolic pressure around 80–90 mmHg) until surgical control is reasonable; it is not appropriate in traumatic brain injury, where cerebral perfusion must be maintained.

The definitive treatment of haemorrhagic shock is stopping the bleeding. Fluid without surgical control is a holding measure.`,
        },
        {
          title: 'Septic shock and surgical sepsis',
          content: `In septic shock the Surviving Sepsis Campaign has suggested at least 30 mL/kg of intravenous crystalloid within the first 3 hours for sepsis-induced hypoperfusion, while recognising the evidence is of low quality and that further fluid should be guided by dynamic assessment. Balanced crystalloids are suggested over saline. If hypotension persists after adequate fluid, a vasopressor (noradrenaline) is started, ideally in a high-dependency setting with arterial monitoring. Source control (draining pus, resecting dead bowel, closing a perforation) is the definitive treatment.

In patients with peritonitis from typhoid ileal perforation or perforated peptic ulcer, a common emergency in Nigerian hospitals, preoperative resuscitation over a few hours (fluids, nasogastric decompression, catheterisation, antibiotics, correction of potassium) improves the safety of anaesthesia. Delaying surgery for many hours in pursuit of perfect numbers, however, allows ongoing contamination; the resuscitation and the decision to operate should run together under senior direction.`,
        },
        {
          title: 'Burns: a brief note',
          content: `Burns resuscitation is covered in detail elsewhere in the library. In outline, adults with burns over about 15% of total body surface area (10% in children) need formal resuscitation. The unit protocol is ATLS (10th edition): rate × weight in kg × percentage burn of Ringer's lactate in the first 24 hours from the time of injury, half in the first 8 hours, with a rate of 2 mL/kg/%TBSA in adults with thermal burns, 3 mL/kg/%TBSA in children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg/%TBSA for high-voltage electrical injury. The historical Parkland formula (4 mL/kg/%TBSA for every thermal burn) is now replaced by ATLS 2 mL for adult thermal burns, because it led to over-resuscitation (fluid creep). The rate is only a starting point: titrate to urine output of 0.5–1 mL/kg/h in adults and 1–1.5 mL/kg/h in children and in pigmenturia or high-voltage injury, and avoid "fluid creep", which causes compartment syndromes.`,
        },
      ],
    },
    {
      title: 'Perioperative Fluid Management',
      content: `Fluid management around elective surgery has changed substantially with enhanced recovery after surgery (ERAS) programmes. The aim is to bring the patient to theatre euvolaemic, keep them euvolaemic during surgery, and return them to oral intake as early as possible.`,
      subsections: [
        {
          title: 'Before surgery',
          content: `Prolonged fasting ("nil by mouth from midnight") leaves patients thirsty, hypovolaemic and insulin resistant without reducing aspiration risk. Most anaesthetic society guidelines now allow solid food until 6 hours before anaesthesia and clear fluids until 2 hours before; ERAS protocols add a carbohydrate drink in the hours before surgery for non-diabetic patients. Communicate with the ward so that patients whose operation is delayed are given fluids rather than left fasting all day.

Correct deficits before elective surgery. Patients with prolonged vomiting, bowel preparation (now used more selectively), diarrhoea or intestinal obstruction need resuscitation and correction of potassium, sodium and acid–base status first. For emergency surgery, the aim is adequate rather than perfect correction: a patient with gastric outlet obstruction can usually be optimised over 24–72 hours, whereas a patient with strangulated bowel needs rapid resuscitation and theatre within hours.`,
        },
        {
          title: 'During surgery',
          content: `Intraoperative fluid is the anaesthetist's domain, but surgeons should understand the principles. Blood loss is replaced with crystalloid or blood depending on volume and haemoglobin; insensible losses from the open abdomen are modest; and the old practice of large "third space" volumes has been abandoned.

The RELIEF trial (Myles and colleagues, 2018), in about 3,000 patients having major abdominal surgery, compared a restrictive regimen with a moderately liberal one. Disability-free survival was similar, but the restrictive group had more acute kidney injury and surgical site infection. The lesson is that **"restrictive" should mean avoiding excess, not deliberately running patients dry**; the RELIEF investigators suggested a moderately liberal approach that leaves a net positive balance of roughly 1–2 L at the end of major abdominal surgery, rather than the strict "zero balance" approach. Goal-directed fluid therapy uses cardiac output monitoring to give boluses only when stroke volume rises; it benefits higher-risk patients in some studies, though results within ERAS pathways are mixed.`,
        },
        {
          title: 'After surgery',
          content: `On the ward after surgery, the house officer should:

- Review the anaesthetic chart for fluid given, blood loss and urine output in theatre.
- Restart oral fluids as soon as safe. After most operations, including many bowel resections in ERAS pathways, patients can drink within hours. Stop intravenous fluid once oral intake is adequate rather than "keeping the drip up just in case".
- Prescribe maintenance at NICE volumes, with potassium once urine output is established.
- Replace measured losses (nasogastric aspirate, drains, stoma) with an appropriate fluid.
- Check urea and electrolytes on the first postoperative morning, and daily while on fluids.
- Recognise postoperative oliguria as a prompt for full assessment rather than an automatic fluid bolus.

A frequent ward scenario is the patient whose urine output is 25 mL/h for two hours on the first night after laparotomy. If the patient is warm, comfortable, with normal heart rate and blood pressure and a full catheter tubing, this is likely to be the hormonal response, and observation with a review in an hour or two is reasonable. If the patient is tachycardic, cool and hypotensive, give a bolus, look for bleeding and call for help.`,
        },
      ],
    },
    {
      title: 'Disorders of Sodium and Water',
      content: `Sodium disorders are disorders of water balance. Before treating any abnormal sodium, decide whether the result is real (a sample taken from the drip arm, or pseudohyponatraemia from severe hyperlipidaemia or paraproteinaemia), whether it is acute (under 48 hours) or chronic, whether the patient has symptoms, and what the volume status is.`,
      subsections: [
        {
          title: 'Hyponatraemia: classification and causes',
          content: `Hyponatraemia is plasma sodium under 135 mmol/L; it is described as mild at 130–134, moderate at 125–129 and profound below 125 mmol/L in the European guideline (Spasovski and colleagues, 2014). The first step is to measure plasma osmolality to exclude non-hypotonic causes: hyperglycaemia draws water out of cells and dilutes sodium (roughly 2.4 mmol/L fall in sodium for every 5.5 mmol/L rise in glucose above normal), as do mannitol and glycine.

Hypotonic hyponatraemia is then classified by volume status:

| Volume status | Common surgical causes | Urine sodium |
|---|---|---|
| Hypovolaemic | Vomiting, diarrhoea, fistula or stoma losses, diuretics, burns, pancreatitis, peritonitis | Under 30 mmol/L if extrarenal loss; higher with diuretics or adrenal insufficiency |
| Euvolaemic | SIADH (pain, nausea, opioids, chest infection, head injury, malignancy), hypotonic fluid with high ADH, hypothyroidism, glucocorticoid deficiency | Usually over 30 mmol/L |
| Hypervolaemic | Cardiac failure, cirrhosis, nephrotic syndrome, renal failure, excess fluid in a patient unable to excrete it | Low in heart failure and cirrhosis unless on diuretics |

Two surgical causes deserve special mention. **Postoperative hyponatraemia** results from high ADH combined with hypotonic intravenous fluid; it is most dangerous in children and premenopausal women, whose brains tolerate swelling poorly. **TURP syndrome** follows absorption of large volumes of glycine irrigation during transurethral resection of the prostate or hysteroscopic surgery, producing hyponatraemia, fluid overload, visual disturbance and confusion; bipolar resection with saline irrigation has reduced its frequency.`,
        },
        {
          title: 'Clinical features of hyponatraemia',
          content: `Symptoms depend more on the speed of fall than the absolute value. Acute falls cause cerebral oedema: headache, nausea and vomiting, confusion, drowsiness, seizures, respiratory arrest and coning. Chronic hyponatraemia, to which the brain has adapted by losing intracellular solutes, may be nearly asymptomatic even at quite low values, though it causes gait instability, falls and cognitive slowing in the elderly.

**Severe symptoms** (vomiting, seizures, reduced consciousness, cardiorespiratory distress) are a medical emergency regardless of the measured value. Postoperative nausea and vomiting in a young woman on dextrose saline should prompt an urgent sodium check rather than another antiemetic.`,
        },
        {
          title: 'Managing hyponatraemia safely',
          content: `**Severe symptoms (any cause):** give 150 mL of 3% hypertonic saline intravenously over 20 minutes, check sodium, and repeat once or twice until symptoms improve or sodium has risen by about 5 mmol/L (European guideline, 2014). Some guidelines use 100 mL boluses; protocols differ. In units without 3% saline, it can be prepared by pharmacy or by an agreed local method; agree this protocol before you need it. Manage in a high-dependency setting with senior involvement.

**Limits of correction:** the rise in sodium should not exceed 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent 24 hours in chronic hyponatraemia. In patients at high risk of osmotic demyelination (alcohol misuse, malnutrition, hypokalaemia, liver disease and sodium of 105 mmol/L or less, with many units including anyone under 120 mmol/L), the US expert panel (Verbalis and colleagues, 2013) sets a stricter limit of 8 mmol/L in any 24 hours and aims for a rise of only about 4–6 mmol/L per day. Overcorrection risks **osmotic demyelination syndrome**, which appears days later with dysarthria, dysphagia, quadriparesis and locked-in syndrome. If correction overshoots, stop the active treatment and seek specialist advice about relowering with 5% dextrose and desmopressin.

**Mild or moderate symptoms, or none:**

- Hypovolaemic: restore volume with 0.9% saline or a balanced crystalloid. As volume is restored ADH falls and the kidney may excrete water rapidly, so sodium can overcorrect; check sodium every 4–6 hours.
- Euvolaemic SIADH (a diagnosis that requires hypothyroidism and adrenal insufficiency to be excluded, and no recent diuretic): stop hypotonic fluid, treat the cause (pain, nausea, drugs, infection), and restrict fluid to about 800–1,000 mL per day. Saline alone often fails in SIADH and can worsen hyponatraemia if urine osmolality is high.
- Hypervolaemic: fluid restriction and treatment of the underlying condition, with diuretics where appropriate.`,
        },
        {
          title: 'Hypernatraemia',
          content: `Hypernatraemia (sodium over 145 mmol/L) always means a deficit of water relative to sodium. In surgical patients it is usually due to inadequate free water: unconscious, sedated or elderly patients who cannot drink, patients on high-volume saline, those with large insensible losses (fever, burns, hot wards), osmotic diuresis from hyperglycaemia or high-protein feeds, and diabetes insipidus after pituitary surgery or head injury, where large volumes of dilute urine are passed.

Features include thirst (if conscious), lethargy, irritability, confusion, seizures and coma; brain shrinkage can tear bridging veins and cause intracranial haemorrhage.

**Management:** treat the cause and replace water. The free water deficit can be estimated as:

**Water deficit (L) = TBW × ((plasma sodium ÷ 140) minus 1)**

For a 70 kg man (TBW about 42 L) with sodium 160 mmol/L the deficit is 42 × (160 ÷ 140 minus 1), about 6 L. Give it orally or by nasogastric tube if possible, otherwise as 5% dextrose (watching glucose), plus ongoing losses. In chronic hypernatraemia lower sodium by no more than about 10–12 mmol/L per 24 hours to avoid cerebral oedema. If the patient is also hypovolaemic, restore circulating volume first with isotonic crystalloid, then replace free water. Diabetes insipidus needs urine output and sodium measured closely and specialist advice on desmopressin.`,
        },
      ],
    },
    {
      title: 'Disorders of Potassium',
      content: `Potassium is the electrolyte most likely to kill a surgical patient quickly. The normal range is 3.5–5.0 mmol/L (some laboratories use 3.5–5.3). Because nearly all body potassium is intracellular, plasma levels are shifted by insulin, catecholamines and acid–base status as well as by total body stores. Always consider haemolysis or a delayed sample as a cause of unexpectedly high potassium, but never assume it without repeating the test and checking an ECG.`,
      subsections: [
        {
          title: 'Hypokalaemia',
          content: `**Causes in surgical patients:**

- GI loss: vomiting, nasogastric drainage, diarrhoea, fistulas, high-output stomas, villous adenoma of the rectum.
- Renal loss: loop and thiazide diuretics, hyperaldosteronism (including secondary hyperaldosteronism from hypovolaemia), metabolic alkalosis, osmotic diuresis, hypomagnesaemia, amphotericin.
- Shift into cells: insulin, beta-2 agonists (salbutamol), alkalosis, refeeding.
- Inadequate intake: prolonged intravenous fluid without potassium, starvation.

**Clinical features:** muscle weakness, cramps, paralytic ileus (an important and often missed cause of delayed return of bowel function after surgery), constipation, polyuria, and arrhythmias. ECG changes include flattened or inverted T waves, prominent U waves, ST depression and a prolonged QT interval; ventricular arrhythmias are more likely in patients on digoxin and with ischaemic heart disease.

**Replacement:**

- Mild (3.0–3.4 mmol/L) and able to swallow: oral potassium chloride, for example 40–80 mmol per day in divided doses, or potassium-rich food.
- Moderate to severe (under 3.0 mmol/L) or unable to take orally: intravenous potassium chloride in a premixed bag (for example 40 mmol in 1 L of 0.9% saline). A common safe ward rule is no faster than 10 mmol per hour through a peripheral cannula, with a concentration of no more than 40 mmol/L. Faster rates (up to 20 mmol per hour, occasionally more) need a central line, a pump and continuous cardiac monitoring in a high-dependency setting. Local policies differ; follow yours.
- Check and correct magnesium: hypokalaemia will not correct while the patient is hypomagnesaemic, because magnesium deficiency increases renal potassium wasting.
- Recheck potassium after each 40–60 mmol in significant deficit. As a rough guide, a fall of plasma potassium from 4 to 3 mmol/L represents a total deficit of around 200–400 mmol in an adult.`,
        },
        {
          title: 'Hyperkalaemia: causes and recognition',
          content: `**Causes in surgical patients:**

- Reduced excretion: acute kidney injury (prerenal from hypovolaemia, obstructive uropathy from prostatic enlargement or cervical cancer), chronic kidney disease, drugs (ACE inhibitors, angiotensin receptor blockers, spironolactone, NSAIDs, trimethoprim, heparin), adrenal insufficiency.
- Release from cells: crush injury and rhabdomyolysis, reperfusion after revascularisation of an ischaemic limb, compartment syndrome, tumour lysis, massive haemolysis, large-volume transfusion of stored blood, burns, acidosis, and suxamethonium in patients with burns, denervation or prolonged immobility.
- Excess intake: potassium infusions, especially continued after urine output falls.

**Severity** (UK Kidney Association): mild 5.5–5.9, moderate 6.0–6.4 and severe 6.5 mmol/L or above. **ECG changes** progress from tall peaked T waves to prolonged PR interval, loss of P waves, broadening of the QRS complex, a sine wave pattern, ventricular fibrillation and asystole. The ECG correlates poorly with the level, and cardiac arrest can occur without warning changes; any ECG change, or a potassium of 6.5 mmol/L or above, is an emergency.`,
        },
        {
          title: 'Emergency treatment of hyperkalaemia',
          content: `Treatment follows a fixed logic: **protect the heart, shift potassium into cells, remove potassium from the body, and prevent recurrence.** Attach a cardiac monitor and stop all potassium-containing fluids and causative drugs.

1. Protect the myocardium if there are ECG changes: intravenous calcium. The UK Kidney Association guideline recommends 30 mL of 10% calcium gluconate (or 10 mL of 10% calcium chloride, preferably through a large or central vein) over 5–10 minutes; many other protocols use 10 mL of 10% calcium gluconate and repeat it. Calcium does not lower potassium. Its effect starts within minutes but lasts only 30–60 minutes, so repeat if ECG changes persist. Use with caution in patients on digoxin.
2. Shift potassium into cells: soluble insulin 10 units with 25 g of glucose (50 mL of 50% glucose, or 125 mL of 20%) intravenously over 15 minutes. This lowers potassium by about 0.6–1.0 mmol/L, starting within 15 minutes, peaking at 30–60 minutes and lasting several hours. Monitor capillary glucose regularly for at least 6 hours, because hypoglycaemia is common, especially in renal failure; the UK Kidney Association adds a 10% glucose infusion when the pretreatment glucose is low (under about 7 mmol/L).
3. Add nebulised salbutamol 10–20 mg as an adjunct for severe hyperkalaemia; it is less reliable alone and causes tachycardia.
4. Remove potassium: treat the cause (relieve urinary obstruction with a catheter, restore volume in prerenal injury), use potassium binders (the UK Kidney Association now prefers sodium zirconium cyclosilicate or patiromer where available; calcium resonium is cheaper and more widely stocked but acts slowly and has weaker evidence), and arrange dialysis for refractory hyperkalaemia, particularly with oligoanuric renal failure.
5. Recheck potassium at 1, 2, 4, 6 and 24 hours, and review the drug chart and fluid prescription to prevent recurrence.

Sodium bicarbonate is not routinely recommended unless there is a significant metabolic acidosis, and it must never be given through the same line as calcium, which precipitates.`,
        },
      ],
    },
    {
      title: 'Calcium, Magnesium and Phosphate',
      content: `These divalent ions are less often measured than sodium and potassium, but their disturbances are common after specific operations and in the critically ill, and they cause serious morbidity when missed.`,
      subsections: [
        {
          title: 'Calcium physiology and correction for albumin',
          content: `Total plasma calcium is normally about 2.2–2.6 mmol/L. Around 45% is bound to albumin, a small fraction is complexed, and around 45% is free ionised calcium (about 1.1–1.3 mmol/L), which is the physiologically active part. Because hypoalbuminaemia is common in surgical patients, total calcium is often "corrected":

**Corrected calcium = measured calcium + 0.02 × (40 minus albumin in g/L)**

The formula is a widely used approximation; it is inaccurate in critical illness and renal failure, where measuring ionised calcium on a blood gas analyser is preferable. Alkalosis (including hyperventilation) increases binding of calcium to albumin and lowers ionised calcium, which explains perioral tingling in an anxious hyperventilating patient.`,
        },
        {
          title: 'Hypocalcaemia',
          content: `**Surgical causes:**

- After thyroidectomy, from parathyroid injury or devascularisation; usually transient, but sometimes permanent. Risk is higher with total thyroidectomy, central neck dissection and reoperation.
- After parathyroidectomy, especially "hungry bone syndrome" in patients with severe hyperparathyroid bone disease, where calcium, phosphate and magnesium are taken up avidly by bone.
- Acute pancreatitis, from saponification of fat; a low calcium is part of several severity scores.
- Massive transfusion, from citrate binding ionised calcium.
- Hypomagnesaemia, which impairs parathyroid hormone release and action.
- Rhabdomyolysis, tumour lysis and renal failure with high phosphate.

**Features:** perioral and digital paraesthesia, muscle cramps, carpopedal spasm, laryngospasm, seizures, and a prolonged QT interval with arrhythmias. **Chvostek's sign** is twitching of the facial muscles on tapping the facial nerve anterior to the ear; it is present in some normal people. **Trousseau's sign** is carpal spasm when a blood pressure cuff is inflated above systolic pressure for up to 3 minutes; it is more specific.

**Management:** for symptomatic or severe hypocalcaemia (corrected calcium under about 1.9 mmol/L), give 10–20 mL of 10% calcium gluconate in 50–100 mL of 5% dextrose intravenously over 10 minutes with ECG monitoring, followed by a calcium gluconate infusion if needed. Calcium gluconate is preferred peripherally because calcium chloride damages tissue if it extravasates. Correct magnesium. For mild or asymptomatic cases, oral calcium supplements, with activated vitamin D (alfacalcidol or calcitriol) when parathyroid function is impaired. After thyroidectomy, check calcium on the evening of surgery or the next morning according to local protocol, and ask patients about tingling before discharge.`,
        },
        {
          title: 'Hypercalcaemia',
          content: `In surgical practice the two commonest causes are primary hyperparathyroidism (outpatients, usually mild and chronic) and malignancy (inpatients, often severe and acute), from bone metastases or parathyroid hormone–related peptide secreted by tumours such as squamous carcinomas and breast cancer. Others include prolonged immobilisation, thiazides and vitamin D excess.

Symptoms are summarised as "bones, stones, abdominal groans and psychic moans": bone pain, renal stones, polyuria and thirst, constipation, nausea, pancreatitis, peptic ulceration, confusion and depression. Severe hypercalcaemia (over about 3.5 mmol/L) causes dehydration from nephrogenic diabetes insipidus, which raises calcium further in a vicious circle.

**Management of severe hypercalcaemia:** rehydrate with 0.9% saline, often 3–4 L in the first 24 hours if cardiac function allows, monitoring fluid balance closely. Once rehydrated, give an intravenous bisphosphonate, such as zoledronic acid 4 mg over at least 15 minutes (dose reduced in renal impairment) or pamidronate; calcium falls over 2–4 days. Loop diuretics are no longer routinely recommended except to treat fluid overload. Calcitonin acts quickly but briefly. Treat the underlying cause.`,
        },
        {
          title: 'Magnesium',
          content: `Normal plasma magnesium is about 0.7–1.0 mmol/L. **Hypomagnesaemia** is common in surgical patients with diarrhoea, high-output stomas and fistulas, prolonged nasogastric drainage, malnutrition, alcohol misuse, refeeding, pancreatitis, and on proton pump inhibitors or diuretics. It causes tremor, tetany, seizures and arrhythmias including torsades de pointes, and it perpetuates hypokalaemia and hypocalcaemia.

For severe or symptomatic deficiency, give magnesium sulfate intravenously, commonly 8–12 mmol (2–3 g, that is 4–6 mL of 50% magnesium sulfate diluted) over 15–60 minutes, followed by an infusion of about 40 mmol over 24 hours, adjusted to levels and renal function. Oral magnesium salts are poorly tolerated because they cause diarrhoea. **Hypermagnesaemia** is uncommon outside renal failure and magnesium therapy for pre-eclampsia; loss of tendon reflexes is the earliest warning sign, followed by respiratory depression. Treatment is to stop magnesium and give intravenous calcium gluconate.`,
        },
        {
          title: 'Phosphate and refeeding syndrome',
          content: `Normal plasma phosphate is about 0.8–1.5 mmol/L. **Refeeding syndrome** occurs when nutrition is restarted in a starved patient: insulin release drives phosphate, potassium and magnesium into cells, plasma levels fall sharply, and thiamine is consumed. Severe hypophosphataemia causes muscle weakness, respiratory failure, failure to wean from ventilation, cardiac failure, haemolysis, confusion and seizures.

Surgical patients at risk are common in our setting: those with gastric outlet obstruction, oesophageal cancer, enterocutaneous fistula, chronic alcohol use, severe malnutrition or prolonged starvation before presentation. NICE criteria (CG32) identify high risk as one or more of: body mass index under 16 kg/m², unintentional weight loss over 15% in 3–6 months, little or no intake for over 10 days, or low potassium, phosphate or magnesium before feeding; or two or more lesser criteria.

**Prevention:** start feeding slowly (NICE suggests a maximum of 10 kcal/kg/day initially in high-risk patients, and as little as 5 kcal/kg/day in extreme cases such as body mass index under 14 kg/m² or negligible intake for over 15 days, increasing to full needs over 4–7 days), give thiamine and a multivitamin before and during the early days of feeding, supplement potassium, phosphate and magnesium, and monitor electrolytes daily during the first week. Intravenous phosphate replacement for severe deficiency follows local protocols and needs caution in renal impairment.`,
        },
      ],
    },
    {
      title: 'Acid–Base Disorders in Surgical Patients',
      content: `Acid–base status is intimately tied to fluid and electrolyte balance. The surgical house officer should be able to interpret a blood gas systematically.`,
      subsections: [
        {
          title: 'A systematic approach to the blood gas',
          content: `Normal arterial values: pH 7.35–7.45, PaCO2 4.7–6.0 kPa (35–45 mmHg), bicarbonate 22–26 mmol/L, base excess between minus 2 and plus 2 mmol/L. A venous gas gives a pH and bicarbonate close enough to arterial values for most ward decisions, though not for oxygenation.

1. Look at the patient and the clinical context.
2. Assess oxygenation (on an arterial sample) in relation to inspired oxygen.
3. Is the pH acidaemic or alkalaemic?
4. Is the primary process respiratory (PaCO2 moved in the direction that explains the pH) or metabolic (bicarbonate moved in the direction that explains the pH)?
5. Is there compensation, and is it appropriate? The lungs compensate within minutes to hours; the kidneys take days.
6. In a metabolic acidosis, calculate the anion gap: sodium minus (chloride plus bicarbonate), normally about 8–12 mmol/L (laboratory dependent; add potassium in some formulas). Low albumin lowers the gap, so correct for it, roughly adding 2.5 mmol/L for every 10 g/L that albumin is below 40.`,
        },
        {
          title: 'Metabolic acidosis',
          content: `| Type | Mechanism | Surgical examples |
|---|---|---|
| Raised anion gap | Accumulation of unmeasured acids | Lactic acidosis from shock, sepsis, ischaemic bowel or limb; diabetic ketoacidosis; acute kidney injury; salicylate, methanol or ethylene glycol poisoning |
| Normal anion gap (hyperchloraemic) | Loss of bicarbonate or gain of chloride | Large-volume 0.9% saline; diarrhoea; pancreatic or small bowel fistula; ureterosigmoidostomy or ileal conduit; renal tubular acidosis |

A rising lactate in a postoperative patient with abdominal pain out of proportion to the findings should raise the possibility of mesenteric ischaemia or an anastomotic leak. Lactic acidosis is treated by restoring perfusion and treating the source; sodium bicarbonate is generally reserved for severe acidosis with specific indications and is a senior decision. A hyperchloraemic acidosis after several litres of saline usually resolves when the fluid is changed to a balanced crystalloid.`,
        },
        {
          title: 'Metabolic alkalosis of gastric outlet obstruction',
          content: `Gastric outlet obstruction from chronic duodenal ulcer, gastric cancer or, in infants, hypertrophic pyloric stenosis, produces a classic **hypochloraemic, hypokalaemic metabolic alkalosis**, a favourite examination topic and a common clinical problem in Nigeria where peptic ulcer disease often presents late.

The sequence is:

1. Vomiting of gastric juice loses hydrogen ions, chloride and water; bicarbonate generated by the parietal cells is retained, causing alkalosis.
2. Volume depletion activates aldosterone. The kidney reabsorbs sodium avidly; with chloride depleted, sodium is reabsorbed in exchange for potassium and hydrogen ions.
3. Potassium is lost in the urine, worsening hypokalaemia, and in severe cases hydrogen ions are excreted despite the alkalosis, giving **paradoxical aciduria**.

Correction requires chloride, volume and potassium: 0.9% saline with added potassium chloride, given steadily over 24–72 hours with daily (or more frequent) electrolytes, nasogastric decompression and proton pump inhibitor. The alkalosis will not correct until chloride and volume are replaced. Surgery is undertaken once the patient is euvolaemic with near-normal electrolytes. In infantile pyloric stenosis, correction before pyloromyotomy is mandatory, with typical targets of chloride above about 100 mmol/L and bicarbonate below about 28 mmol/L before anaesthesia, because uncorrected alkalosis causes postoperative apnoea.`,
        },
        {
          title: 'Respiratory disorders',
          content: `Respiratory acidosis in surgical patients follows hypoventilation: opioids, residual neuromuscular blockade, pain limiting breathing after upper abdominal or thoracic surgery, chest trauma, obesity and chronic lung disease. Treatment is to treat the cause and support ventilation. Respiratory alkalosis follows hyperventilation from pain, anxiety, hypoxia, pulmonary embolism or early sepsis; a respiratory alkalosis in a postoperative patient with unexplained tachypnoea should prompt a search for pulmonary embolism or sepsis rather than reassurance.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `The principles are the same in every patient, but the margins for error are narrower in some.`,
      subsections: [
        {
          title: 'Children',
          content: `Children have higher water requirements per kilogram, smaller reserves and more vulnerable brains. The Holliday–Segar method (1957) calculates hourly maintenance fluid:

| Body weight | Hourly rate | Daily volume |
|---|---|---|
| First 10 kg | 4 mL/kg/h | 100 mL/kg/day |
| Next 10 kg (11–20 kg) | Add 2 mL/kg/h | Add 50 mL/kg/day |
| Each kg over 20 kg | Add 1 mL/kg/h | Add 20 mL/kg/day |

So a 25 kg child needs 40 + 20 + 5 = 65 mL per hour, about 1,560 mL per day. Most guidelines cap maintenance at the adult equivalent, around 2–2.5 L per day for boys and 2 L for girls, and NICE NG29 advises considering restriction to 50–80% of calculated maintenance in children at risk of high ADH (postoperative, pain, nausea, meningitis, pneumonia, head injury); many local protocols use about two thirds.

**The type of maintenance fluid matters.** The American Academy of Pediatrics guideline (Feld and colleagues, 2018) and NICE NG29 recommend isotonic fluids with appropriate potassium and glucose (for example 0.9% saline with 5% dextrose, or a balanced crystalloid with glucose) for maintenance in most children aged 28 days to 18 years, because hypotonic fluids are associated with hospital-acquired hyponatraemia. Neonates need specialist regimens with 10% dextrose. Some local protocols in Nigeria still use dextrose 4.3% with 0.18% saline in young children; where this is the practice, volumes must be restricted, plasma sodium checked at least daily and the fluid changed promptly if sodium falls or symptoms appear. Measure sodium, glucose and weight before starting and regularly thereafter.

For dehydration from gastroenteritis, oral rehydration solution is first-line in children who can drink, following WHO guidance; intravenous fluids are for shock or failure of oral rehydration.`,
        },
        {
          title: 'The elderly',
          content: `Older patients have lower total body water, reduced thirst, a reduced ability to concentrate and dilute urine, and less cardiac reserve. They are at risk of both dehydration and overload, and NCEPOD found them particularly exposed to poor fluid prescribing. Use lower maintenance volumes (20–25 mL/kg/day), smaller resuscitation boluses (250 mL) with frequent reassessment, review drug charts for diuretics, ACE inhibitors and NSAIDs, and monitor sodium closely because thiazides, SSRIs and postoperative ADH make hyponatraemia common. Skin turgor and dry mouth are unreliable; rely on trends in weight, pulse, postural blood pressure, urine output and biochemistry.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy expands plasma volume by about 40–50% and red cell mass by less, producing physiological haemodilution. Blood pressure falls in mid pregnancy and heart rate rises, so normal values differ. Healthy pregnant women compensate for haemorrhage until a large volume is lost, and signs of shock appear late. From about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine; position her in left lateral tilt or manually displace the uterus during resuscitation.

Pre-eclampsia is a state of capillary leak with a contracted intravascular volume yet a high risk of pulmonary oedema; fluid is usually restricted to around 80 mL/h unless there are ongoing losses, following obstetric guidance. Hyperemesis gravidarum causes hypokalaemia, hyponatraemia and thiamine deficiency; give thiamine before glucose-containing fluids to avoid Wernicke encephalopathy. Pregnant surgical patients need joint care with obstetricians.`,
        },
        {
          title: 'Cardiac, renal and liver disease',
          content: `In heart failure, give smaller volumes, use cautious boluses (250 mL) with reassessment, avoid unnecessary sodium and involve seniors early. In chronic kidney disease, potassium excretion is limited, so avoid adding potassium without a recent level, and check whether the patient is oliguric or polyuric. Patients on dialysis need liaison with the renal team about volumes. In cirrhosis, total body sodium is high and plasma sodium often low; avoid large volumes of saline, and use albumin for large-volume paracentesis according to hepatology guidance.`,
        },
        {
          title: 'Constraints in resource-limited hospitals',
          content: `Many Nigerian hospitals face constraints that change how good fluid management is delivered, though not its principles: limited or delayed laboratory results, few blood gas analysers outside theatre and intensive care, a restricted choice of fluids (commonly 0.9% saline, Ringer's lactate, 5% dextrose, dextrose saline and 10% dextrose), few infusion pumps, irregular electricity, and high patient-to-nurse ratios. Patients frequently present late with severe derangement, and cost may limit tests and blood.`,
        },
        {
          title: 'Making safe practice possible',
          content: `- **Examine and chart.** A fluid balance chart with hourly urine output via a catheter and graduated bag is cheap and is often the most informative monitor available. Teach nurses and relatives what to record, including vomit and nasogastric aspirate.
- **Weigh patients.** A ward scale costs little and gives accurate daily fluid change.
- **Use the right fluids from what is available.** Ringer's lactate and 0.9% saline cover resuscitation and most replacement; 5% dextrose supplies free water; potassium chloride ampoules allow potassium replacement if handled carefully. Avoid using dextrose saline for resuscitation simply because it is the bag on the shelf.
- **Prioritise laboratory tests.** Where electrolytes cannot be measured daily for everyone, check them for patients with large GI losses, gastric outlet obstruction, intestinal obstruction, peritonitis, renal impairment, the elderly, children and anyone receiving potassium.
- **Use the ECG.** A 12-lead ECG is often obtainable faster than a potassium result, and peaked T waves or U waves change management immediately.
- **Make drip rates safe.** Calculate drops per minute, label bags, and use burettes for children. Avoid adding high concentrations of potassium to bags that will run unsupervised.
- **Use the gut.** Oral rehydration solution and early oral fluids after surgery are effective, cheap and safe, and reduce cannula-related infection.
- **Know your blood bank.** Group and crossmatch early for bleeding patients, mobilise donors where relatives are the main source, and use tranexamic acid, which is inexpensive and widely available.`,
        },
        {
          title: 'When to refer or escalate',
          content: `Escalate to a senior or transfer to a high-dependency or intensive care unit when the patient remains shocked after 2 L of crystalloid, when there is severe hyponatraemia with neurological features, hyperkalaemia with ECG changes or not responding to treatment, refractory oliguria with rising creatinine, severe acidosis, suspected fluid overload with hypoxia, or a child with shock. Early discussion with the anaesthetist is valuable in surgical emergencies, both for optimisation and for timing of surgery. Document the clinical findings, the fluid given and the response, so that the person taking over can see the trajectory.`,
        },
      ],
    },
    {
      title: 'Complications of Intravenous Fluid Therapy',
      content: `Complications arise from the fluid itself, from the way it is given and from the cannula.

| Complication | Cause | Prevention and management |
|---|---|---|
| Fluid overload, pulmonary oedema | Excess volume, poor cardiac or renal reserve, copying prescriptions | Daily review and weight; stop fluids; sit up, oxygen, loop diuretic, senior review |
| Hyponatraemia | Hypotonic fluids with high ADH | Avoid hypotonic fluids postoperatively; daily sodium; see sodium section |
| Hyperchloraemic acidosis | Large-volume 0.9% saline | Balanced crystalloid for large volumes |
| Hyperkalaemia or hypokalaemia | Over or under replacement | Check potassium before adding; safe rates; monitoring |
| Hyperglycaemia | Dextrose infusions in diabetes or stress | Monitor capillary glucose; adjust regimen |
| Thrombophlebitis | Irritant fluids, long dwell, poor asepsis | Review cannula daily; resite when indicated; visual infusion phlebitis score |
| Extravasation injury | Calcium, potassium, hypertonic glucose leaking into tissues | Use large veins; check site; stop infusion; elevate; plastic surgery opinion for tissue necrosis |
| Catheter-related bloodstream infection | Contaminated cannula or fluid | Aseptic insertion; remove unused cannulas; never reuse giving sets |
| Air embolism | Disconnected central lines, pressurised bags | Secure connections; head-down left lateral position if suspected |
| Abdominal compartment syndrome | Massive resuscitation in trauma, burns, pancreatitis | Monitor bladder pressure; decompression when indicated |

Extravasation deserves special mention in a plastic and reconstructive surgery unit: calcium salts, potassium chloride, hypertonic dextrose, sodium bicarbonate and vasopressors can cause full-thickness skin necrosis, particularly on the dorsum of the hand and foot in infants. Early recognition, stopping the infusion and early referral for consideration of saline washout limit damage.`,
      subsections: [
        {
          title: 'Prognosis and outcomes',
          content: `Fluid and electrolyte disorders are rarely the primary disease, but they modify outcome substantially. Hyponatraemia in hospitalised patients is consistently associated with longer stay and higher mortality, although part of this reflects the severity of the underlying illness. A large positive fluid balance in critically ill and postoperative patients is associated with worse outcomes, including more complications and higher mortality, in many observational studies. Iatrogenic hyponatraemic encephalopathy and osmotic demyelination carry significant mortality and permanent disability, yet both are largely preventable. Most patients with appropriately managed deficits recover completely once the underlying surgical problem is treated, which is why timely correction, followed by definitive surgery, is the core of good practice.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Intravenous fluid is a drug: prescribe it only after examining the patient, for a stated purpose (resuscitation, maintenance, replacement or redistribution), for a defined period, with a plan for reassessment.',
    'Total body water is about 60% of body weight in a lean adult man: two thirds intracellular, one third extracellular, of which about a quarter is plasma.',
    'Isotonic sodium-containing crystalloids distribute through the extracellular fluid; 5% dextrose distributes as free water through total body water and must never be used for resuscitation.',
    'The surgical stress response raises ADH and aldosterone for several days, so postoperative patients retain both water and sodium; hypotonic fluids cause hyponatraemia and excess saline causes oedema.',
    'Adult maintenance per NICE is 25–30 mL/kg/day of water, about 1 mmol/kg/day each of sodium, potassium and chloride, and 50–100 g/day of glucose; use less in the frail, elderly and those with cardiac or renal disease.',
    'Resuscitate adults with 500 mL boluses of isotonic crystalloid over less than 15 minutes and reassess after each; children receive 10 mL/kg boluses; haemorrhage needs blood and surgical control.',
    'Replace measured ongoing losses with fluids of matching composition: saline with potassium for gastric losses, balanced crystalloid for small bowel, biliary and pancreatic losses.',
    'Plasma sodium reflects water balance, not volume status; chronic hyponatraemia should rise by no more than 10 mmol/L in the first 24 hours and 8 mmol/L in each subsequent 24 hours, and by no more than 8 mmol/L in any 24 hours in patients at high risk of osmotic demyelination.',
    'Severe symptomatic hyponatraemia is treated with 150 mL boluses of 3% saline aiming for an initial rise of about 5 mmol/L, under senior supervision.',
    'In hyperkalaemia, protect the heart with intravenous calcium, shift potassium with insulin and glucose (plus salbutamol), remove potassium by treating the cause, binders or dialysis, and monitor glucose.',
    'Peripheral intravenous potassium should usually not exceed 10 mmol per hour; hypokalaemia will not correct until magnesium is replaced.',
    'Gastric outlet obstruction causes a hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria; it corrects only with saline and potassium chloride.',
    'Children need isotonic maintenance fluids calculated by Holliday–Segar, with daily sodium, glucose and weight monitoring.',
  ],
  examTips: [
    'Learn the composition of 0.9% saline, Ringer’s lactate, 5% dextrose and dextrose saline by heart, and be able to explain where each distributes after infusion.',
    'In any fluid prescription question, structure your answer around the 5 Rs and state the volume, fluid, additives, rate and monitoring plan.',
    'For hyperkalaemia, examiners expect the order: monitor and ECG, calcium to stabilise the myocardium, insulin and glucose to shift, then measures to remove potassium and correct the cause.',
    'For gastric outlet obstruction, explain step by step why the alkalosis is hypochloraemic and hypokalaemic, why paradoxical aciduria occurs, and why saline with potassium corrects it.',
    'When asked about hyponatraemia, always mention plasma osmolality, volume status, urine sodium and osmolality, and the maximum safe rate of correction with the risk of osmotic demyelination.',
    'Be ready to calculate Holliday–Segar maintenance for a child and NICE maintenance for an adult quickly and correctly, showing your working.',
    'Know the ATLS classes of haemorrhagic shock and that hypotension appears only in class III, with the modern emphasis on early blood products.',
  ],
  clinicalPearls: [
    'A recorded fluid balance of zero in a febrile, tachypnoeic patient on a hot ward is in reality a deficit, because insensible losses are not on the chart.',
    'Postoperative nausea, vomiting and headache in a young woman on dextrose saline is hyponatraemia until proven otherwise; check the sodium before giving another antiemetic.',
    'Before diagnosing postoperative oliguria, flush the catheter or look at the tubing: a blocked catheter has prompted many unnecessary fluid boluses.',
    'Failure of bowel function to return after laparotomy is often hypokalaemia; check potassium and magnesium before blaming the surgery.',
    'An unexpectedly high potassium from a difficult, slow, haemolysed sample should be repeated, but do an ECG while you wait rather than ignoring it.',
    'Daily weight on the same scale is the cheapest and most accurate measure of change in total body water on a ward without sophisticated monitoring.',
    'The urine output that does not rise after fluid in a well-filled patient is not a reason for another bolus; it is a reason to think about renal and postrenal causes.',
    'If a hypokalaemic patient keeps needing potassium and the level will not rise, check and replace magnesium.',
  ],
  commonMistakes: [
    'Copying the previous day’s fluid prescription without examining the patient, reviewing the chart or checking the electrolytes.',
    'Prescribing 3 L or more of maintenance fluid a day by habit in a small, elderly or postoperative patient, causing oedema, ileus and hyponatraemia.',
    'Using 5% dextrose or dextrose saline to resuscitate a hypovolaemic patient, or to replace blood loss.',
    'Adding potassium to intravenous fluid before confirming urine output and a recent normal or low potassium, or running concentrated potassium through a peripheral line too fast.',
    'Correcting chronic hyponatraemia too quickly, particularly by giving large volumes of saline to a patient whose ADH will switch off once volume is restored.',
    'Treating hyperkalaemia with insulin and glucose but forgetting calcium when the ECG is abnormal, or forgetting to monitor glucose for hours afterwards.',
    'Relying on central venous pressure or a single blood pressure reading to decide whether a patient needs fluid.',
    'Leaving the intravenous drip running after the patient is drinking well, "just in case".',
  ],
  references: [
    'National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital. Clinical guideline CG174. London: NICE; 2013 (updated 2017).',
    'National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE guideline NG29. London: NICE; 2015 (updated 2020).',
    'Powell-Tuck J, Gosling P, Lobo DN, et al. British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP). 2008, updated 2011.',
    'Williams NS, O’Connell PR, McCaskie AW, editors. Bailey and Love’s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.',
    'Brunicardi FC, editor. Schwartz’s Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on fluid and electrolyte management of the surgical patient.',
    'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. European Journal of Endocrinology. 2014;170(3):G1–G47.',
    'Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults. New England Journal of Medicine. 2018;378:829–839.',
    'Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery. New England Journal of Medicine. 2018;378:2263–2274.',
    'Finfer S, Bellomo R, Boyce N, et al. A comparison of albumin and saline for fluid resuscitation in the intensive care unit (SAFE). New England Journal of Medicine. 2004;350:2247–2256.',
    'Perner A, Haase N, Guttormsen AB, et al. Hydroxyethyl starch 130/0.42 versus Ringer’s acetate in severe sepsis. New England Journal of Medicine. 2012;367:124–134.',
    'Feld LG, Neuspiel DR, Foster BA, et al. Clinical practice guideline: maintenance intravenous fluids in children. Pediatrics. 2018;142(6):e20183083.',
    'Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823–832.',
    'UK Kidney Association (formerly Renal Association). Clinical practice guidelines: treatment of acute hyperkalaemia in adults. 2020.',
    'Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. American Journal of Medicine. 2013;126(10 Suppl 1):S1–S42.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Medicine. 2021;47:1181–1247.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). Lancet. 2010;376:23–32.',
    'Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). New England Journal of Medicine. 2011;364:2483–2495.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: ACS; 2018.',
    'National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 70 kg man has a litre of 5% dextrose infused intravenously over 4 hours. Once the glucose has been metabolised and the water has equilibrated, approximately how much of that litre remains in the intravascular compartment?',
      options: ['About 750 mL', 'About 80 mL', 'About 250 mL', 'About 500 mL', 'About 1,000 mL'],
      correctAnswer: 1,
      explanation: 'After the glucose is metabolised, 5% dextrose is effectively free water, which distributes throughout total body water. Plasma is about 5% of body weight out of a TBW of 60%, so roughly one twelfth (about 80 mL) stays in the circulation. About 250 mL is the figure for an isotonic crystalloid such as saline, which distributes only through the extracellular fluid. Values of 500–1,000 mL would apply only to colloids or blood. This is why dextrose is never a resuscitation fluid.',
    },
    {
      id: 'q2',
      question: 'A 62 kg woman is nil by mouth on the first day after an uncomplicated open cholecystectomy. She has no drains or nasogastric tube, normal renal function and a potassium of 4.0 mmol/L. Which 24-hour prescription best matches NICE adult maintenance recommendations?',
      options: [
        '3 L of 0.9% saline with no potassium',
        '1 L of 5% dextrose only',
        '3 L of dextrose saline with 20 mmol potassium chloride per litre',
        '1.5–1.8 L in total providing about 60 mmol sodium, 60 mmol potassium and 50–100 g glucose',
        '2 L of Ringer’s lactate plus 500 mL of gelatin',
      ],
      correctAnswer: 3,
      explanation: 'NICE recommends 25–30 mL/kg/day water (about 1.55–1.86 L for 62 kg), about 1 mmol/kg/day of sodium and potassium, and 50–100 g glucose. Option D meets this. Three litres of saline gives excessive sodium and chloride and no potassium. Three litres of dextrose saline exceeds the water requirement and risks hyponatraemia while ADH is high. One litre of dextrose is inadequate in water, sodium and potassium. Colloid has no role in routine maintenance.',
    },
    {
      id: 'q3',
      question: 'A 45 year old man presents with three weeks of projectile, non-bilious vomiting of undigested food. He has a long history of dyspepsia. He is dehydrated. Which set of blood results is most likely?',
      options: [
        'Low chloride, low potassium, high bicarbonate, with acidic urine',
        'High chloride, low potassium, low bicarbonate, with alkaline urine',
        'Low chloride, high potassium, low bicarbonate, with acidic urine',
        'Normal chloride, normal potassium, normal bicarbonate, with acidic urine',
        'Low sodium, high potassium, low bicarbonate, with alkaline urine',
      ],
      correctAnswer: 0,
      explanation: 'Gastric outlet obstruction causes loss of hydrogen and chloride ions with retention of bicarbonate, giving a hypochloraemic metabolic alkalosis. Volume depletion drives aldosterone, so sodium is reabsorbed in exchange for potassium and hydrogen ions, producing hypokalaemia and, late on, paradoxical acidic urine. A high chloride, low bicarbonate picture describes saline excess or diarrhoea. High potassium with acidosis suggests renal failure or adrenal insufficiency, not prolonged gastric vomiting.',
    },
    {
      id: 'q4',
      question: 'The patient in the previous question has sodium 132 mmol/L, potassium 2.6 mmol/L, chloride 82 mmol/L and bicarbonate 38 mmol/L, with a urine output of 30 mL/h after initial fluids. Which is the most appropriate intravenous fluid regimen?',
      options: [
        '5% dextrose with 20 mmol potassium chloride per litre',
        'Ringer’s lactate alone',
        '0.9% saline with 40 mmol potassium chloride per litre, given at no more than 10 mmol potassium per hour peripherally',
        '8.4% sodium bicarbonate infusion',
        '0.9% saline with 40 mmol potassium chloride given as a rapid intravenous bolus',
      ],
      correctAnswer: 2,
      explanation: 'The alkalosis is maintained by chloride and volume depletion and hypokalaemia, so the patient needs chloride, sodium and potassium: 0.9% saline with potassium chloride at a safe peripheral rate. Dextrose provides no sodium or chloride and will worsen hyponatraemia. Ringer’s lactate contains less chloride and a bicarbonate precursor, so it corrects the alkalosis poorly. Bicarbonate would worsen the alkalosis. Potassium chloride must never be given as a rapid bolus because it can cause cardiac arrest.',
    },
    {
      id: 'q5',
      question: 'A 28 year old woman is drowsy and has a seizure 20 hours after laparoscopic appendicectomy. She has received 3.5 L of dextrose 4.3% with 0.18% saline and has vomited repeatedly. Her sodium is 119 mmol/L. After securing the airway and stopping the infusion, what is the most appropriate immediate treatment?',
      options: [
        'Fluid restriction to 800 mL per day',
        '0.9% saline 1 L over 8 hours',
        'Intravenous furosemide 40 mg',
        'Oral sodium chloride tablets',
        '150 mL of 3% saline intravenously over 20 minutes, repeated after checking sodium if symptoms persist',
      ],
      correctAnswer: 4,
      explanation: 'This is acute postoperative hyponatraemic encephalopathy, caused by hypotonic fluid with high ADH. Severe symptoms such as seizures need urgent hypertonic saline: 150 mL of 3% saline over 20 minutes, repeated as needed until symptoms improve or sodium rises by about 5 mmol/L. Fluid restriction and oral salt are far too slow for a seizing patient. 0.9% saline at a slow rate may barely change sodium in SIADH. Furosemide alone does not raise sodium reliably and risks hypovolaemia.',
    },
    {
      id: 'q6',
      question: 'A 74 year old man with chronic hyponatraemia (sodium 114 mmol/L, minimal symptoms, history of alcohol misuse and malnutrition) is being treated. What is the safest maximum rise in plasma sodium over the first 24 hours?',
      options: ['20 mmol/L', '15 mmol/L', 'No more than 8 mmol/L, aiming for about 4–6 mmol/L', '12–14 mmol/L', 'There is no limit if he is asymptomatic'],
      correctAnswer: 2,
      explanation: 'In chronic hyponatraemia the brain has adapted by losing intracellular solutes, and rapid correction risks osmotic demyelination. The European guideline sets an upper limit of 10 mmol/L in the first 24 hours for all patients; for high-risk patients such as this man (alcohol misuse, malnutrition, sodium well under 120) the US expert panel limits correction to 8 mmol/L and aims for about 4–6. Rises of 12–20 mmol/L in a day are dangerous. Being asymptomatic does not remove the limit.',
    },
    {
      id: 'q7',
      question: 'A 58 year old man with obstructive uropathy from prostatic enlargement has a potassium of 7.1 mmol/L and an ECG showing peaked T waves and broad QRS complexes. Which drug should be given first?',
      options: [
        'Intravenous calcium gluconate 10%',
        'Intravenous soluble insulin with glucose',
        'Nebulised salbutamol',
        'Oral calcium resonium',
        'Intravenous sodium bicarbonate 8.4%',
      ],
      correctAnswer: 0,
      explanation: 'With ECG changes, the immediate priority is to stabilise the myocardium with intravenous calcium (the UK Kidney Association suggests 30 mL of 10% calcium gluconate). Calcium acts within minutes but does not lower potassium. Insulin with glucose is the next step to shift potassium into cells, with salbutamol as an adjunct. Resins act over hours and are not emergency treatment. Bicarbonate is not routine and is reserved for significant acidosis. Catheterisation to relieve obstruction will then address the cause.',
    },
    {
      id: 'q8',
      question: 'After treatment of hyperkalaemia with intravenous calcium and 10 units of soluble insulin with 25 g of glucose, a patient with acute kidney injury becomes sweaty and confused 2 hours later. What is the most likely explanation?',
      options: [
        'Rebound hyperkalaemia',
        'Hypercalcaemia from calcium gluconate',
        'Osmotic demyelination',
        'Hypomagnesaemia from insulin',
        'Hypoglycaemia',
      ],
      correctAnswer: 4,
      explanation: 'Hypoglycaemia is a common complication of insulin and glucose treatment for hyperkalaemia, especially in renal failure because insulin clearance is reduced, and it may occur several hours later. Capillary glucose should be monitored for at least 6 hours. Rebound hyperkalaemia occurs as the insulin effect wanes but does not cause sweating and confusion at this stage. Single doses of calcium gluconate rarely cause hypercalcaemia. Osmotic demyelination relates to sodium correction, not insulin.',
    },
    {
      id: 'q9',
      question: 'Five days after a right hemicolectomy, a 66 year old woman has abdominal distension, absent bowel sounds and no flatus. She has had 3 L of intravenous fluid daily without potassium, and nasogastric aspirates of 1 L/day. She is afebrile with a soft abdomen. Which investigation is most likely to reveal a correctable cause?',
      options: [
        'Abdominal CT with oral contrast',
        'Serum potassium and magnesium',
        'Blood cultures',
        'Serum amylase',
        'Colonoscopy',
      ],
      correctAnswer: 1,
      explanation: 'She has prolonged postoperative ileus after days of potassium-free fluids and nasogastric losses rich in potassium. Hypokalaemia, often with hypomagnesaemia, is a common and easily corrected cause of ileus. CT is appropriate if there are signs of leak, obstruction or sepsis, but she is afebrile with a soft abdomen, so simple electrolytes come first. Blood cultures and amylase are not indicated by the findings. Colonoscopy is contraindicated soon after an anastomosis.',
    },
    {
      id: 'q10',
      question: 'A 40 year old man has a high-output ileostomy draining 2 L per day after small bowel resection. Which fluid best matches his stoma losses for intravenous replacement?',
      options: [
        '5% dextrose',
        'Dextrose 4.3% with 0.18% saline',
        '10% dextrose',
        'Ringer’s lactate (Hartmann’s) with potassium as guided by levels',
        '4.5% human albumin',
      ],
      correctAnswer: 3,
      explanation: 'Small bowel and ileostomy effluent has a sodium content of roughly 100–140 mmol/L with bicarbonate and some potassium, close to a balanced crystalloid. Ringer’s lactate with potassium as needed is a good match. Dextrose solutions and dextrose saline contain little or no sodium and would cause hyponatraemia and volume depletion. Albumin is costly and unnecessary for replacing electrolyte-rich fluid losses. Magnesium should also be checked because it is easily lost from high-output stomas.',
    },
    {
      id: 'q11',
      question: 'A 30 year old motorcyclist arrives after a crash with a heart rate of 128 per minute, blood pressure 84/60 mmHg, confusion and a reduced urine output. A pelvic fracture is suspected. Which ATLS class of haemorrhage and initial approach is most appropriate?',
      options: [
        'Class III; limited crystalloid, early blood products, tranexamic acid and pelvic binder',
        'Class I; oral fluids and observation',
        'Class II; 2 L of crystalloid and reassess in 4 hours',
        'Class IV; vasopressor infusion before any fluid',
        'Class II; colloid infusion and CT before any blood',
      ],
      correctAnswer: 0,
      explanation: 'Tachycardia, hypotension and confusion with reduced urine output fit class III haemorrhage (about 31–40% blood loss). The modern ATLS approach limits initial crystalloid to about 1 L, moves early to blood products, gives tranexamic acid within 3 hours, and controls bleeding (pelvic binder, angioembolisation or surgery). Class I and II do not cause hypotension. Vasopressors before volume replacement are harmful in haemorrhage. Delaying blood for imaging in an unstable patient is inappropriate.',
    },
    {
      id: 'q12',
      question: 'A 5 year old boy weighing 18 kg is nil by mouth after an appendicectomy and is not hypovolaemic. Using the Holliday–Segar method, what is his full calculated maintenance rate?',
      options: ['48 mL/h', '72 mL/h', '56 mL/h', '64 mL/h', '90 mL/h'],
      correctAnswer: 2,
      explanation: 'Holliday–Segar gives 4 mL/kg/h for the first 10 kg (40 mL/h) and 2 mL/kg/h for the next 10 kg; 8 kg × 2 = 16 mL/h, totalling 56 mL/h. 72 mL/h would be 4 mL/kg/h for all 18 kg, an overestimate. 48 mL/h and 64 mL/h are arithmetic errors. After surgery NICE suggests considering restriction to 50–80% of this because of high ADH, using an isotonic fluid with glucose and monitoring sodium daily.',
    },
    {
      id: 'q13',
      question: 'Which maintenance fluid is recommended by NICE NG29 and the American Academy of Pediatrics for most hospitalised children beyond the neonatal period?',
      options: [
        '5% dextrose',
        '0.18% saline with 4% dextrose for all ages',
        '10% dextrose',
        '0.45% saline without glucose',
        'An isotonic crystalloid with glucose and appropriate potassium, such as 0.9% saline with 5% dextrose',
      ],
      correctAnswer: 4,
      explanation: 'Both NICE NG29 and the AAP 2018 guideline recommend isotonic maintenance fluids with glucose and potassium for most children aged 28 days to 18 years, because hypotonic fluids are associated with hospital-acquired hyponatraemia and deaths. 0.18% saline with dextrose is hypotonic and was withdrawn from general paediatric use in the UK. 5% and 10% dextrose provide no sodium. Glucose-free 0.45% saline is hypotonic and risks hypoglycaemia in children.',
    },
    {
      id: 'q14',
      question: 'Eighteen hours after total thyroidectomy, a 42 year old woman reports tingling around her mouth and in her fingers. Tapping anterior to her ear produces twitching of the upper lip. Her corrected calcium is 1.78 mmol/L. What is the most appropriate immediate management?',
      options: [
        'Oral calcium carbonate and review in 1 week',
        'Intravenous zoledronic acid',
        'Intravenous 0.9% saline and furosemide',
        'Intravenous 10% calcium gluconate 10–20 mL in dextrose over 10 minutes with ECG monitoring',
        'Reassurance, as this is anxiety-related hyperventilation',
      ],
      correctAnswer: 3,
      explanation: 'She has symptomatic hypocalcaemia from parathyroid injury, with a positive Chvostek sign and corrected calcium under 1.9 mmol/L. Intravenous calcium gluconate over 10 minutes with ECG monitoring is the immediate treatment, followed by infusion, oral calcium and activated vitamin D as needed, with magnesium checked. Oral calcium alone is too slow for symptomatic disease. Bisphosphonates and saline with furosemide treat hypercalcaemia. Attributing it to anxiety ignores a measured low calcium.',
    },
    {
      id: 'q15',
      question: 'A 68 year old woman with metastatic breast cancer is confused and constipated, with polyuria. Corrected calcium is 3.8 mmol/L and creatinine is mildly raised. What is the first step in management?',
      options: [
        'Intravenous calcium gluconate',
        'Intravenous 0.9% saline rehydration with close fluid balance monitoring',
        'Furosemide 80 mg intravenously before any fluid',
        'Oral phosphate',
        'Fluid restriction to 1 L per day',
      ],
      correctAnswer: 1,
      explanation: 'Severe hypercalcaemia of malignancy causes nephrogenic diabetes insipidus and volume depletion, which reduces calcium excretion. The first step is rehydration with 0.9% saline, followed by an intravenous bisphosphonate such as zoledronic acid once rehydrated. Furosemide before rehydration worsens dehydration and is now reserved for fluid overload. Calcium gluconate would make things worse. Oral phosphate is not standard. Fluid restriction would deepen the dehydration and raise calcium further.',
    },
    {
      id: 'q16',
      question: 'A 55 year old man with oesophageal cancer has eaten almost nothing for 3 weeks and has a BMI of 15 kg/m². A feeding jejunostomy is placed. On the third day of feeding he becomes weak and breathless. Which electrolyte disturbance is most characteristic of this syndrome?',
      options: [
        'Hyperkalaemia',
        'Hypercalcaemia',
        'Hypernatraemia',
        'Hypermagnesaemia',
        'Hypophosphataemia',
      ],
      correctAnswer: 4,
      explanation: 'This is refeeding syndrome. Insulin released by feeding drives phosphate, potassium and magnesium into cells, so hypophosphataemia (with hypokalaemia and hypomagnesaemia) is the hallmark, causing respiratory muscle weakness, cardiac failure and confusion. He meets NICE high-risk criteria (BMI under 16 and minimal intake for over 10 days), so feeding should have started at about 10 kcal/kg/day with thiamine and electrolyte supplements. The other options are raised levels, the opposite of what refeeding produces.',
    },
    {
      id: 'q17',
      question: 'A 70 year old man is oliguric (15 mL/h for 3 hours) on the night after an aortic aneurysm repair. Before giving a fluid bolus, what is the most important first action?',
      options: [
        'Check that the urinary catheter is patent by examining and flushing it',
        'Start a furosemide infusion',
        'Give 2 L of crystalloid rapidly',
        'Start dopamine at renal dose',
        'Insert a central venous catheter and aim for a CVP of 12 cmH2O',
      ],
      correctAnswer: 0,
      explanation: 'A blocked or kinked catheter is a common, easily missed cause of apparent oliguria and should be excluded first by examining and flushing it, then the patient is assessed for hypovolaemia, low cardiac output and renal causes. Furosemide masks the problem and may worsen prerenal injury. Large rapid boluses in an elderly vascular patient risk pulmonary oedema. Renal-dose dopamine has no proven benefit. A single CVP target is a poor guide to fluid responsiveness.',
    },
    {
      id: 'q18',
      question: 'A 35 year old man receives 6 L of 0.9% saline over 24 hours during resuscitation for peritonitis. His blood gas then shows pH 7.29, bicarbonate 17 mmol/L, chloride 118 mmol/L, sodium 142 mmol/L and lactate 1.2 mmol/L. What is the most likely cause of his acidosis?',
      options: [
        'Lactic acidosis from ongoing hypoperfusion',
        'Diabetic ketoacidosis',
        'Respiratory acidosis from opioids',
        'Hyperchloraemic acidosis from saline',
        'Acute kidney injury with raised anion gap',
      ],
      correctAnswer: 3,
      explanation: 'The anion gap is 142 minus (118 plus 17), which is 7 mmol/L, not raised, with a high chloride after large-volume saline: a hyperchloraemic metabolic acidosis. Switching to a balanced crystalloid usually resolves it. A normal lactate argues against hypoperfusion. Ketoacidosis and acute kidney injury produce a raised anion gap. A respiratory acidosis would show a raised PaCO2 with a normal or high bicarbonate, not a low bicarbonate.',
    },
    {
      id: 'q19',
      question: 'A 60 kg woman with severe sepsis from perforated typhoid ileitis is hypotensive. You give a 500 mL crystalloid bolus over 15 minutes. Her heart rate falls from 124 to 108 per minute and blood pressure rises from 82/50 to 96/60 mmHg; her chest is clear. What should you do next?',
      options: [
        'Stop fluids because she has responded',
        'Start a noradrenaline infusion on the ward without further fluid',
        'Give a further bolus of 250–500 mL and reassess, while arranging source control',
        'Give 3 L of crystalloid over the next hour without reassessment',
        'Switch to hydroxyethyl starch for the next bolus',
      ],
      correctAnswer: 2,
      explanation: 'She has shown fluid responsiveness and remains hypotensive and tachycardic, with no signs of overload, so a further bolus with reassessment is appropriate, while preparing for laparotomy. Stopping now leaves her under-resuscitated. Vasopressors are considered when hypotension persists despite adequate fluid, ideally with monitoring in a high-dependency setting. Giving 3 L without reassessment risks overload. Hydroxyethyl starch increases kidney injury and mortality in sepsis and should not be used.',
    },
    {
      id: 'q20',
      question: 'A 76 year old man has a sodium of 125 mmol/L on the third day after hip fracture fixation. He is clinically euvolaemic, taking morphine and complaining of pain and nausea. Plasma osmolality is 258 mOsm/kg, urine osmolality 480 mOsm/kg and urine sodium 55 mmol/L. Which is the most appropriate management?',
      options: [
        'Infuse 2 L of 0.9% saline over 12 hours',
        'Restrict fluid, stop hypotonic fluids and treat pain and nausea',
        'Give 3% saline 150 mL boluses',
        'Start 5% dextrose to dilute the urine',
        'Give oral water loading to suppress ADH',
      ],
      correctAnswer: 1,
      explanation: 'Euvolaemic hypotonic hyponatraemia with concentrated urine and a high urine sodium fits SIADH, driven here by pain, nausea and opioids. Management is fluid restriction, stopping hypotonic fluids and treating the causes, with cautious monitoring. Saline can worsen hyponatraemia in SIADH when urine osmolality exceeds that of the infusion, because the salt is excreted and the water retained. Hypertonic saline is for severe symptoms, which he does not have. Dextrose and water loading would lower sodium further.',
    },
    {
      id: 'q21',
      question: 'A potassium chloride infusion is to be given on a general surgical ward without an infusion pump or cardiac monitoring for a potassium of 2.9 mmol/L. Which is the safest arrangement?',
      options: [
        '40 mmol in 100 mL over 30 minutes through a peripheral cannula',
        '20 mmol given as a slow intravenous push',
        '80 mmol added to 500 mL dextrose over 2 hours',
        '40 mmol in 1 L of 0.9% saline, given at no more than 10 mmol per hour, with a repeat potassium after the bag',
        'Concentrated potassium chloride added to a running bag without mixing',
      ],
      correctAnswer: 3,
      explanation: 'Without a pump or monitoring, potassium should be given in a premixed or well-mixed dilute bag, usually no more than 40 mmol/L, at no more than 10 mmol per hour peripherally, with a repeat level. Forty mmol over 30 minutes and 80 mmol over 2 hours greatly exceed safe peripheral rates and concentrations. A potassium push can cause cardiac arrest. Adding concentrate to a running bag without inverting it can deliver a concentrated bolus from the bottom of the bag.',
    },
    {
      id: 'q22',
      question: 'An unconscious 50 year old man with a head injury has been on the ward for 4 days receiving only 0.9% saline. His sodium is 158 mmol/L, he weighs 70 kg and he is haemodynamically stable. What is his approximate free water deficit?',
      options: ['About 1 L', 'About 2 L', 'About 8 L', 'About 12 L', 'About 5 L'],
      correctAnswer: 4,
      explanation: 'Water deficit is TBW × ((sodium ÷ 140) minus 1). TBW for a 70 kg man is about 42 L; 158 ÷ 140 is about 1.13, so the deficit is 42 × 0.13, about 5.4 L. Figures of 1–2 L underestimate it, and 8–12 L overestimate it. It should be replaced gradually by nasogastric water or 5% dextrose, plus ongoing losses, lowering sodium by no more than about 10–12 mmol/L per 24 hours. Consider diabetes insipidus if urine output is high and dilute.',
    },
    {
      id: 'q23',
      question: 'A 3 year old child with gastroenteritis is alert, drinking eagerly, with dry mucous membranes and slightly reduced skin turgor but normal pulse and capillary refill. What is the most appropriate rehydration?',
      options: [
        'Intravenous 20 mL/kg bolus of 0.9% saline',
        'Oral rehydration solution in small frequent amounts',
        'Intravenous dextrose 4.3% with 0.18% saline at maintenance',
        'Nil by mouth and intravenous 10% dextrose',
        'Plain water only, as much as the child wants',
      ],
      correctAnswer: 1,
      explanation: 'This child has some dehydration without shock and can drink, so WHO guidance and NICE recommend oral rehydration solution given in small, frequent amounts. Intravenous boluses are reserved for shock or failure of oral rehydration, and NICE now uses 10 mL/kg rather than 20 mL/kg. Hypotonic intravenous fluid risks hyponatraemia and is unnecessary. Keeping the child nil by mouth is wrong. Plain water alone does not replace sodium and potassium losses.',
    },
    {
      id: 'q24',
      question: 'A 25 year old man with a crush injury to both thighs after a building collapse is about to undergo debridement under general anaesthesia. He has dark urine and a creatine kinase over 50,000 units/L. Which anaesthetic drug is most important to avoid because of its effect on potassium?',
      options: [
        'Suxamethonium',
        'Propofol',
        'Fentanyl',
        'Rocuronium',
        'Midazolam',
      ],
      correctAnswer: 0,
      explanation: 'Crush injury with rhabdomyolysis releases potassium from damaged muscle, and suxamethonium causes a further potassium release by depolarising muscle membranes, which can precipitate hyperkalaemic cardiac arrest. Rocuronium is a non-depolarising relaxant without this effect and is commonly used instead. Propofol, fentanyl and midazolam do not raise potassium significantly. These patients also need aggressive fluid to maintain high urine output and close potassium monitoring.',
    },
    {
      id: 'q25',
      question: 'Which statement about Ringer’s lactate (Hartmann’s solution) compared with 0.9% saline is correct?',
      options: [
        'Its potassium content makes it unsafe in all patients with renal impairment',
        'It causes lactic acidosis in patients with normal liver function',
        'It has a lower chloride content and contains a buffer metabolised to bicarbonate',
        'It is the preferred fluid for gastric outlet obstruction with metabolic alkalosis',
        'It is compatible with citrated blood in the same giving set',
      ],
      correctAnswer: 2,
      explanation: 'Ringer’s lactate has about 111 mmol/L chloride versus 154 in saline, and its lactate is metabolised by the liver to bicarbonate, so it causes less hyperchloraemic acidosis. Its 5 mmol/L potassium does not meaningfully raise plasma potassium, and saline acidosis may raise potassium more. It does not cause lactic acidosis with a working liver. Saline is preferred in gastric outlet obstruction because chloride is needed. Its calcium can clot citrated blood, so they should not share a line.',
    },
  ],
};

export default article;
