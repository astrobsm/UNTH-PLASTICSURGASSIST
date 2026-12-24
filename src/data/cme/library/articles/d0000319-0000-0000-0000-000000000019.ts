import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Fluids, Electrolytes and Surgical Nutrition: Perioperative Practice`,

  overview: `Every surgical patient needs water, electrolytes and energy, and almost every surgical patient at some point receives them through a drip or a tube rather than by mouth. Fluid and nutrition prescriptions are therefore the commonest prescriptions a surgical house officer or registrar writes, and they are among the most dangerous. Too little fluid causes hypovolaemia, acute kidney injury and anastomotic ischaemia; too much causes oedema, ileus, wound breakdown, pulmonary congestion and death. The wrong fluid causes hyponatraemia in children and young women, hyperchloraemic acidosis after large volumes of saline, and hyperkalaemia or hypokalaemia when potassium is ignored. Starving a malnourished patient delays healing and invites infection; feeding the same patient too fast can kill through refeeding syndrome.

In Nigerian and West African practice these problems are sharpened. Patients often present late with days of vomiting, intestinal obstruction, typhoid perforation or burns, already dehydrated and catabolic. Many are malnourished before admission because of poverty, chronic illness, cancer or prolonged dysphagia. Laboratory support for electrolytes, blood gases and phosphate may be slow or unavailable at night, balanced crystalloids may be out of stock, and parenteral nutrition is expensive and rarely available outside a few tertiary centres. The surgeon must therefore be able to make sound decisions at the bedside from history, examination, a fluid balance chart and a few simple tests.

This lecture is written for final-year students on Surgery 3 and for residents preparing for the Part I and Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It begins with the physiology of body fluid compartments and the metabolic response to surgery, then covers bedside assessment of fluid status, the composition and choice of intravenous fluids, the 5 Rs of fluid prescribing, perioperative fluid management, the major disorders of sodium, potassium, calcium, magnesium and phosphate, and the acid–base disorders seen on surgical wards. The second half deals with surgical nutrition: screening and assessment, estimating requirements, enteral and parenteral feeding, refeeding syndrome, and the special needs of children, the elderly and pregnant women. It ends with practical advice for safe practice where resources are limited. Burns resuscitation, shock and intestinal failure are covered in more detail in other library articles and are mentioned here only where they illustrate general principles.`,

  learningObjectives: [
    `Describe the distribution of total body water between the intracellular, interstitial and intravascular compartments, and explain how each common intravenous fluid distributes after infusion.`,
    `Explain the neuroendocrine and metabolic response to surgery and trauma, and its consequences for postoperative sodium, water and nutrient handling.`,
    `Assess fluid status at the bedside, interpret the fluid balance chart, serum electrolytes, urea and creatinine, and apply the 5 Rs to write a safe intravenous fluid prescription for an adult and a child.`,
    `Recognise, investigate and manage hyponatraemia, hypernatraemia, hypokalaemia, hyperkalaemia, and disorders of calcium, magnesium and phosphate in surgical patients, including safe rates of correction.`,
    `Interpret arterial or venous blood gases using a systematic approach, including the anion gap and expected compensation, and relate the common acid–base disorders to surgical conditions such as gastric outlet obstruction and high-output fistula.`,
    `Screen and assess surgical patients for malnutrition using validated tools and criteria, and estimate energy, protein, fluid and micronutrient requirements.`,
    `Choose between oral supplements, enteral tube feeding and parenteral nutrition, select the route of access, and prevent, recognise and treat their complications, including refeeding syndrome.`,
    `Adapt fluid and nutrition practice to children, the elderly, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Burden and Body Fluid Physiology`,
      content: `Fluid therapy and nutritional support are not ancillary tasks to be left to the most junior member of the team. They are treatments with clear indications, doses, side effects and monitoring requirements, and they influence surgical outcome as much as the choice of operation. A well-performed anastomosis will leak if the patient is profoundly hypovolaemic, grossly oedematous or severely malnourished. Rational fluid therapy is built on knowing where water and electrolytes live in the body, how they move between compartments, and how the kidney defends volume and osmolality.`,
      subsections: [
        {
          title: `Definitions`,
          content: `- **Total body water (TBW)** is all the water in the body, about 60% of body weight in a lean adult man and about 50–55% in a woman, because adipose tissue contains little water.
- **Dehydration** strictly means loss of water in excess of sodium, raising plasma osmolality; in common use it is applied loosely to any fluid deficit.
- **Hypovolaemia** means a reduced effective circulating (intravascular) volume. It is the deficit that threatens organ perfusion and is the main target of resuscitation.
- **Osmolality** is the concentration of osmotically active particles per kilogram of water; plasma osmolality is normally 275–295 mOsm/kg.
- **Tonicity** is the effective osmolality across cell membranes, determined by solutes such as sodium and glucose that do not cross freely. Urea contributes to osmolality but not to tonicity.
- **Malnutrition** is a state resulting from lack of intake or uptake of nutrition that leads to altered body composition and diminished physical and mental function. In surgical practice the important form is undernutrition, often combined with the inflammation of disease.
- **Nutritional support** is the provision of nutrients by oral supplements, enteral tube feeding or parenteral nutrition when normal diet does not meet requirements.`,
        },
        {
          title: `The burden of fluid and nutrition errors`,
          content: `Audits in high-income countries have repeatedly shown that intravenous fluid prescriptions are often poorly documented and that both over-infusion and under-infusion are common. The National Confidential Enquiry into Patient Outcome and Death in the United Kingdom found that fluid and electrolyte mismanagement contributed to deaths after surgery, and the NICE guideline on intravenous fluids in adults was written partly in response. Hospital-acquired hyponatraemia caused by hypotonic fluids has killed healthy children after minor surgery.

Malnutrition is common in surgical patients worldwide; studies using standard screening tools find a substantial proportion of patients admitted for major gastrointestinal surgery to be at nutritional risk, and malnourished patients have more infections, wound complications, longer stays and higher mortality. Precise prevalence figures for Nigerian surgical wards vary between studies and settings, but late presentation with obstruction, malignancy and chronic infection makes undernutrition a frequent finding at UNTH and similar centres. The practical lesson is that every surgical patient should be screened on admission, and every fluid prescription should be reviewed at least daily.`,
        },
        {
          title: `The compartments`,
          content: `For a 70 kg man, TBW is about 42 L. Two thirds (about 28 L) is intracellular fluid (ICF) and one third (about 14 L) is extracellular fluid (ECF). The ECF is divided into interstitial fluid (about three quarters, roughly 10–11 L) and plasma (about one quarter, roughly 3 L). Blood volume is about 70 mL/kg in adults (about 5 L), 80 mL/kg in children and 85–90 mL/kg in neonates.

| Compartment | Approximate volume (70 kg man) | Main cation | Main anions |
| --- | --- | --- | --- |
| Total body water | 42 L (60% of body weight) | – | – |
| Intracellular fluid | 28 L | Potassium (about 150 mmol/L) | Phosphate, proteins |
| Interstitial fluid | 10–11 L | Sodium (about 140 mmol/L) | Chloride, bicarbonate |
| Plasma | 3 L | Sodium (about 140 mmol/L) | Chloride, bicarbonate, albumin |

The proportion of body water is highest in neonates (about 75–80%) and falls with age and with obesity. Elderly patients and women therefore have smaller water reserves and tolerate losses less well, and dosing by total weight overestimates the water space of obese patients.`,
        },
        {
          title: `Movement of water between compartments`,
          content: `Water crosses cell membranes freely and moves to equalise osmolality. Sodium is largely confined to the ECF by the sodium–potassium ATPase pump, and potassium to the ICF, so sodium is the main determinant of ECF volume and of plasma tonicity. When pure water is gained, it distributes through all of TBW; when isotonic saline is gained, it stays in the ECF.

Movement across the capillary wall was classically described by the Starling equation, in which hydrostatic pressure pushes fluid out and plasma oncotic pressure (mainly albumin) holds it in. The revised Starling model recognises the endothelial glycocalyx, a gel layer on the luminal surface of the endothelium, as the true semipermeable barrier. Under normal conditions there is little reabsorption of fluid at the venous end of capillaries; filtered fluid returns to the circulation mainly through lymphatics. The glycocalyx is damaged by sepsis, major surgery, ischaemia–reperfusion and by hypervolaemia itself, which partly explains why infused colloids leak and why oedema develops after aggressive resuscitation.`,
        },
        {
          title: `Where infused fluids go`,
          content: `The distribution of an infused fluid follows from its sodium content and tonicity:

| Fluid infused (1 L) | Intravascular gain | Interstitial gain | Intracellular gain |
| --- | --- | --- | --- |
| 5% dextrose | about 70–80 mL | about 250 mL | about 670 mL |
| 0.9% saline or balanced crystalloid | about 200–250 mL (often less after the infusion stops) | about 750–800 mL | nil |
| 4–5% albumin or gelatin | most initially, falling with leak | the remainder | nil |

Glucose is metabolised and the remaining free water distributes through TBW, so dextrose solutions are useless for resuscitation and are given only to supply water and some glucose. Isotonic crystalloids expand the whole ECF and only about a quarter stays in plasma in health. These figures are approximate; in capillary leak states more crystalloid and more colloid leave the circulation.`,
        },
        {
          title: `Regulation of volume and osmolality`,
          content: `Two systems work together. Osmolality is controlled by osmoreceptors in the hypothalamus, which drive thirst and the release of antidiuretic hormone (ADH, vasopressin) from the posterior pituitary. ADH inserts aquaporin-2 channels in the collecting duct and concentrates the urine. A rise in plasma osmolality of only 1–2% stimulates ADH. Volume is controlled through baroreceptors in the atria, carotid sinus and afferent arteriole, which drive the renin–angiotensin–aldosterone system, the sympathetic nervous system and, when hypovolaemia is severe, non-osmotic ADH release. Aldosterone causes sodium reabsorption and potassium and hydrogen ion excretion in the distal nephron. Atrial natriuretic peptide opposes these effects.

The key clinical point is that when volume and osmolality conflict, volume wins. A hypovolaemic patient will secrete ADH and retain water even when plasma sodium is low, so giving hypotonic fluid to a hypovolaemic or postoperative patient is a recipe for hyponatraemia.`,
        },
        {
          title: `Daily requirements and losses`,
          content: `A healthy adult needs about 25–30 mL/kg/day of water, about 1 mmol/kg/day each of sodium, potassium and chloride, and 50–100 g/day of glucose to limit starvation ketosis. These are the figures used in the NICE adult guideline. Normal daily losses are urine (about 1–1.5 L, with an obligatory minimum of about 400–500 mL to excrete the solute load), faeces (100–200 mL), and insensible losses from skin and lungs (about 700–900 mL, partly offset by about 300 mL of water generated by metabolism). Insensible loss rises by roughly 10% for each degree Celsius of fever, and much more with open wounds, burns, open abdomen, hyperventilation and hot ward environments without air conditioning.

The gastrointestinal tract secretes 7–9 L of fluid per day, almost all of which is reabsorbed. Obstruction, vomiting, fistulae, stomas and diarrhoea can therefore produce very large losses of water and electrolytes, and the composition of the lost fluid determines the replacement.`,
        },
      ],
    },
    {
      title: `The Metabolic Response to Surgery and Trauma`,
      content: `Injury, whether from an accident or a planned laparotomy, triggers a coordinated neuroendocrine, inflammatory and metabolic response. It evolved to preserve circulating volume and to supply energy and substrate for healing, but in modern surgical care its effects are often harmful and are a main target of enhanced recovery programmes.`,
      subsections: [
        {
          title: `Neuroendocrine and inflammatory components`,
          content: `Afferent nerve signals from the wound and circulating cytokines (interleukin-1, interleukin-6, tumour necrosis factor) activate the hypothalamic–pituitary–adrenal axis and the sympathetic system. The results include:

- Increased cortisol, catecholamines, glucagon and growth hormone, with relative insulin resistance.
- Increased ADH and aldosterone, causing retention of water and sodium and loss of potassium.
- An acute phase response: the liver makes more C-reactive protein, fibrinogen and other acute phase proteins and less albumin.
- Increased capillary permeability, with albumin and water moving into the interstitium.

The magnitude of the response is proportional to the severity of injury and is increased by hypothermia, pain, starvation, sepsis and blood loss. Regional anaesthesia, minimally invasive surgery and good analgesia blunt it.`,
        },
        {
          title: `Ebb and flow phases`,
          content: `Cuthbertson described two phases. The **ebb phase** lasts about 24–48 hours and is characterised by reduced metabolic rate, hypovolaemia and hypoperfusion. It is followed by the **flow phase**, a hypermetabolic catabolic state with increased oxygen consumption, raised energy expenditure, hyperglycaemia, lipolysis and skeletal muscle proteolysis. Amino acids, especially glutamine and alanine, are released from muscle to supply gluconeogenesis, wound healing, immune cells and acute phase protein synthesis. This produces a negative nitrogen balance that cannot be fully reversed by feeding while the inflammatory drive persists. The flow phase gives way to an anabolic phase of recovery that may last weeks.

| Feature | Simple starvation | Starvation with injury or sepsis |
| --- | --- | --- |
| Metabolic rate | Falls | Rises |
| Main fuel | Fat and ketones after adaptation | Mixed, with glucose and protein breakdown |
| Ketosis | Marked | Suppressed |
| Protein breakdown | Reduced by adaptation | Markedly increased |
| Insulin | Low | High but with resistance |
| Response to feeding | Reverses quickly | Only partially reversed |`,
        },
        {
          title: `Consequences for fluid prescribing`,
          content: `Because of ADH and aldosterone, the postoperative patient retains water and sodium and excretes potassium for the first one to three days. Oliguria of about 0.5 mL/kg/h in the first postoperative day may be a normal physiological response rather than a sign of hypovolaemia, provided the patient is otherwise well perfused; reflexly giving bolus after bolus for this low urine output leads to salt and water overload. Conversely, a urine output that falls below this level, or that is accompanied by tachycardia, hypotension, cool peripheries or rising lactate, demands assessment.

The tendency to retain water makes hypotonic fluid dangerous after surgery, and the retention of sodium means a positive sodium balance accumulates easily when 0.9% saline is given in large volumes. Several days later, as capillary leak resolves, interstitial fluid is mobilised back into the circulation with a spontaneous diuresis; intravenous fluids should be reduced at this point to avoid overload, particularly in the elderly and those with cardiac disease.`,
        },
      ],
    },
    {
      title: `Assessing Fluid Status at the Bedside`,
      content: `No single sign or test measures fluid status. The surgeon combines history, examination, charts and investigations, and reassesses frequently, because the state of the patient changes over hours.`,
      subsections: [
        {
          title: `History and examination`,
          content: `The history establishes losses (vomiting, diarrhoea, nasogastric aspirate, stoma and drain output, bleeding, burns), intake, urine output, thirst and comorbidity such as heart failure, renal or liver disease. The examination looks for:

- Peripheral perfusion: capillary refill time (normal under 2 seconds when measured at the fingertip at heart level), temperature and colour of the extremities.
- Pulse rate and volume, blood pressure and postural change, respiratory rate (often the earliest sign of shock or overload) and conscious level.
- Mucous membranes, skin turgor and sunken eyes, which are useful in children but unreliable in the elderly.
- Jugular venous pressure, peripheral and sacral oedema, basal crackles and a third heart sound for overload.
- Urine output, ideally hourly via a catheter in the unstable patient; under 0.5 mL/kg/h in adults or under 1 mL/kg/h in children suggests inadequate perfusion.

Clinical estimation of the degree of dehydration as mild, moderate or severe is crude in adults but remains the basis of WHO guidance for children with diarrhoea.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Test | What it tells you | Pitfalls |
| --- | --- | --- |
| Serum sodium | Water balance relative to sodium, not volume | Can be normal in severe isotonic losses |
| Serum potassium | Deficit or excess, risk of arrhythmia | Haemolysed samples give false high values |
| Urea and creatinine | Renal function; a urea rise out of proportion to creatinine suggests prerenal state or upper GI bleeding | Low muscle mass lowers creatinine |
| Haematocrit | Rises with plasma loss (burns, peritonitis) | Falls with bleeding after equilibration |
| Serum lactate | Global hypoperfusion and its response to treatment | Also raised by adrenaline, liver failure, metformin, seizures |
| Base deficit and bicarbonate | Metabolic acidosis of shock | Hyperchloraemia from saline also lowers bicarbonate |
| Urinary sodium | Under 20 mmol/L suggests renal sodium conservation in hypovolaemia | Invalid after diuretics |
| Urine osmolality | Concentrating ability, ADH activity | Must be read with plasma osmolality |

Serial weights are a very useful and underused measure: in the short term, a change in body weight of 1 kg reflects a change of about 1 L in body water.`,
        },
        {
          title: `Fluid responsiveness and the fluid challenge`,
          content: `Fluid responsiveness means that the stroke volume rises significantly (usually defined as 10–15%) after a fluid bolus. Only about half of unstable critically ill patients are fluid responsive, and giving fluid to a non-responder causes harm without benefit. Static measures such as central venous pressure predict responsiveness poorly. Dynamic tests are better:

- **Fluid challenge**: give 250–500 mL of crystalloid over 5–15 minutes in adults and reassess pulse, blood pressure, capillary refill, respiratory rate and, if available, stroke volume. Repeat only if there was a response and the patient remains underfilled.
- **Passive leg raise**: raising the legs to 45 degrees from a semi-recumbent position transfers about 150–300 mL of blood to the central circulation and is a reversible test of responsiveness, best judged with a real-time cardiac output monitor.
- **Pulse pressure variation and stroke volume variation** in fully ventilated patients in sinus rhythm.
- **Point-of-care ultrasound**: inferior vena cava size and collapsibility, left ventricular function and lung B-lines add useful information when interpreted by a trained operator.`,
        },
        {
          title: `The fluid balance chart`,
          content: `The fluid balance chart is the surgeon's daily ledger. It should record all oral and intravenous intake, urine, nasogastric aspirates, vomit, drain, stoma and fistula outputs, with a running 24-hour total. Insensible losses are not measured and must be estimated. Common errors include charts that are not totalled, omission of drug infusions and flushes, and failure to recognise that a cumulative positive balance of several litres over several days usually means overload rather than ongoing need. Review the chart together with daily weight and serum electrolytes on every ward round, and write the next 24-hour fluid plan in the notes.`,
        },
      ],
    },
    {
      title: `Intravenous Fluids: Composition and Choice`,
      content: `Intravenous fluids are drugs. Each has a composition, an expected distribution, indications and adverse effects. The surgeon must know the content of the bags on the shelf.`,
      subsections: [
        {
          title: `Composition of common fluids`,
          content: `| Fluid | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | Buffer (mmol/L) | Other | Osmolarity (mOsm/L) |
| --- | --- | --- | --- | --- | --- | --- |
| Plasma (for comparison) | 135–145 | 3.5–5.0 | 95–105 | Bicarbonate 22–28 | Ca, Mg, protein | 275–295 |
| 0.9% sodium chloride | 154 | 0 | 154 | None | – | 308 |
| Hartmann's solution | 131 | 5 | 111 | Lactate 29 | Ca 2 | about 278 |
| Ringer's lactate (USP) | 130 | 4 | 109 | Lactate 28 | Ca 1.5 | about 273 |
| Plasma-Lyte 148 | 140 | 5 | 98 | Acetate 27, gluconate 23 | Mg 1.5 | about 294 |
| 5% dextrose | 0 | 0 | 0 | None | Glucose 50 g/L | 278 |
| 4% dextrose with 0.18% saline | 31 | 0 | 31 | None | Glucose 40 g/L | about 284 |
| 0.45% sodium chloride | 77 | 0 | 77 | None | – | 154 |
| 4–5% human albumin | about 140 | low | variable | – | Albumin 40–50 g/L | about 300 |

Glucose-containing fluids are isotonic in the bag but become hypotonic in the body once the glucose is metabolised. Lactate and acetate are metabolised mainly in the liver and muscle to bicarbonate; lactate from Hartmann's solution does not cause lactic acidosis, and a modest rise in measured lactate after infusion of Hartmann's in a patient with liver failure should not be misread as worsening shock.`,
        },
        {
          title: `Crystalloids: saline versus balanced solutions`,
          content: `Crystalloids are the first-line fluids for resuscitation and replacement. 0.9% saline contains far more chloride than plasma; infusion of large volumes causes hyperchloraemic metabolic acidosis, and in animal and observational studies, reduced renal blood flow. Balanced crystalloids such as Hartmann's solution, Ringer's lactate and Plasma-Lyte have a composition closer to plasma.

Large pragmatic trials have produced modest but consistent findings. The SMART trial in critically ill adults found a small reduction in the composite of death, new renal replacement therapy and persistent renal dysfunction with balanced crystalloids compared with saline. The later PLUS and BaSICS trials found no significant difference in mortality. Current practice, reflected in NICE and the Surviving Sepsis Campaign guidance, favours balanced crystalloids for most resuscitation, while 0.9% saline remains appropriate for hypochloraemic states such as gastric outlet obstruction and for patients with brain injury, in whom the slightly hypotonic balanced solutions may worsen cerebral oedema. Hartmann's solution contains potassium and calcium, but in small amounts that do not contraindicate its use in mild hyperkalaemia; it should not be given through the same line as citrated blood because calcium can cause clotting.`,
        },
        {
          title: `Colloids and blood products`,
          content: `Colloids contain large molecules that stay longer in the circulation and were thought to expand plasma volume more efficiently. In practice the advantage is small, often a ratio of about 1 to 1.5 rather than the theoretical 1 to 4, because capillary leak is common in the very patients who need resuscitation.

- **Hydroxyethyl starches** increased the need for renal replacement therapy in the CHEST trial and increased both renal replacement therapy and mortality in septic patients in the 6S trial. European regulators suspended their marketing authorisation in 2022 and other regulators have restricted them. They should not be used for resuscitation.
- **Gelatins** (for example succinylated gelatin) are still used in some centres. They carry a small risk of anaphylaxis and have no proven outcome advantage over crystalloids.
- **Human albumin** was shown in the SAFE trial to be as safe as saline for resuscitation in general intensive care patients, but associated with higher mortality in traumatic brain injury. It is expensive and is used mainly for specific indications such as large-volume paracentesis and selected patients with liver disease.
- **Blood and blood components** are the correct fluid for haemorrhage. In major haemorrhage, early balanced transfusion of red cells, plasma and platelets with tranexamic acid, and limiting crystalloid, improves outcome; these principles are covered in the article on haemorrhage and transfusion.`,
        },
        {
          title: `Glucose-containing fluids`,
          content: `Glucose 5% provides free water and about 200 kcal per litre, too little to count as nutrition. Its proper uses are to supply maintenance water, to correct hypernatraemia from water deficit, and to prevent hypoglycaemia in fasting diabetics on insulin and in children. Higher concentrations (10%, 20%, 50%) treat hypoglycaemia and are used with insulin in the management of hyperkalaemia. Dextrose–saline mixtures such as 4% dextrose with 0.18% saline are hypotonic in the body and should not be used as the sole maintenance fluid in children or as replacement for any sodium-containing loss.`,
        },
      ],
    },
    {
      title: `Prescribing Intravenous Fluids: The 5 Rs`,
      content: `The NICE guideline on intravenous fluid therapy in adults organises prescribing around five Rs: Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment. Every fluid prescription should state which of these it is for. Before prescribing, ask whether the patient can drink, because oral or enteral fluid is safer and cheaper, and stop intravenous fluids as soon as they are no longer needed.`,
      subsections: [
        {
          title: `Resuscitation`,
          content: `When a patient shows signs of hypovolaemia or shock, give a bolus of 500 mL of crystalloid containing sodium in the range 130–154 mmol/L over less than 15 minutes, then reassess using the ABCDE approach. Repeat boluses up to about 2,000 mL, after which senior help is needed. In patients with cardiac failure or the frail elderly, smaller boluses of 250 mL are prudent. Identify and treat the cause of hypovolaemia: haemorrhage needs surgical or endoscopic control and blood, sepsis needs source control and antibiotics. Glucose solutions have no place in resuscitation.

In children, boluses of 10 mL/kg of balanced crystalloid or 0.9% saline are now usual, reassessing after each, with 20 mL/kg reserved for clear hypovolaemic shock in settings with intensive care support. The FEAST trial, conducted in East African children with severe febrile illness and impaired perfusion but without hypotension, found that fluid boluses increased mortality compared with no bolus. This is a strong warning against reflexive bolus therapy in African children with febrile illness, malaria or severe anaemia; it does not apply to children with hypovolaemia from diarrhoea, haemorrhage or burns, who clearly need fluid.`,
        },
        {
          title: `Routine maintenance`,
          content: `For an adult who cannot drink but has no abnormal losses, NICE recommends 25–30 mL/kg/day of water, about 1 mmol/kg/day of sodium, potassium and chloride, and 50–100 g/day of glucose. For a 70 kg adult this is roughly 2–2.1 L of water, 70 mmol of sodium and 70 mmol of potassium. A practical regimen is about 2 L of 0.18% saline in 4% dextrose with 20–30 mmol potassium in each litre, adjusted for weight; this supplies about 60 mmol of sodium, 40–60 mmol of potassium and 80 g of glucose. Because this mixture is hypotonic, it must be stopped or changed if the sodium falls, and many units prefer an isotonic maintenance fluid in patients at risk of hyponatraemia. Lower volumes (about 20–25 mL/kg/day) suit the elderly, frail, those with renal or cardiac impairment and the malnourished at risk of refeeding.

Two cautions apply. First, maintenance fluids add up: drug infusions, antibiotic diluents and flushes contribute water and often sodium. Second, fluid that is given for maintenance should not be used to replace ongoing losses, which need a separate prescription. Intravenous maintenance should rarely continue beyond a few days; if the patient still cannot eat or drink, enteral or parenteral nutrition must be considered.`,
        },
        {
          title: `Replacement of abnormal losses`,
          content: `Losses from the gut and elsewhere should be measured and replaced with a fluid of similar composition.

| Source | Typical volume per day | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | HCO3 (mmol/L) | Suggested replacement |
| --- | --- | --- | --- | --- | --- | --- |
| Gastric (vomiting, NG aspirate) | 1–2.5 L | 20–60 | 10–15 | 100–140 | 0 | 0.9% saline with added potassium |
| Bile | 0.5–1 L | 135–145 | 5 | 90–110 | 30–40 | Balanced crystalloid |
| Pancreatic | 0.7–1.5 L | 135–145 | 5 | 60–90 | 70–115 | Balanced crystalloid, may need bicarbonate |
| Small bowel, high stoma or fistula | 1–3 L or more | 100–140 | 5–15 | 90–130 | 20–40 | Balanced crystalloid or saline with potassium |
| Diarrhoea, colonic | variable | 30–100 | 20–40 | 30–100 | 20–50 | Balanced crystalloid with potassium |
| Burns, peritonitis (plasma-like exudate) | variable | about 140 | 4–5 | about 100 | about 25 | Balanced crystalloid |

Ranges are approximate and vary widely between patients; when losses are large or prolonged, measuring the electrolyte content of the effluent and the urine sodium guides replacement.`,
        },
        {
          title: `Redistribution and reassessment`,
          content: `Redistribution covers the internal shifts that complicate surgical illness: oedema from capillary leak, fluid sequestered in obstructed bowel and the peritoneal cavity (the traditional third space), ascites, and the reverse mobilisation of fluid during recovery. Patients with sepsis, pancreatitis, burns, liver failure, cardiac failure and renal failure need individual prescriptions and careful monitoring rather than formulae.

Reassessment is the fifth R and the most often neglected. Every patient on intravenous fluids should have a daily review of clinical status, fluid balance, weight and electrolytes, with electrolytes checked at least daily during the first days of therapy and more often when losses are large or abnormalities are being corrected.`,
        },
        {
          title: `Maintenance fluids in children`,
          content: `Volume is traditionally calculated by the Holliday–Segar formula:

| Body weight | Per day | Per hour (4-2-1 rule) |
| --- | --- | --- |
| First 10 kg | 100 mL/kg | 4 mL/kg |
| Second 10 kg | 50 mL/kg | 2 mL/kg |
| Each kg above 20 kg | 20 mL/kg | 1 mL/kg |

For a 25 kg child this gives 1,000 + 500 + 100 = 1,600 mL/day, or about 65 mL/h. Holliday and Segar's original hypotonic regimen has been abandoned: because sick and postoperative children secrete ADH non-osmotically, hypotonic maintenance fluids cause hyponatraemia, cerebral oedema and death. The NICE guideline for children recommends isotonic crystalloids with sodium 131–154 mmol/L, with glucose added as needed, and many children with raised ADH should receive a restricted volume (about 50–80% of the calculated maintenance). Electrolytes and glucose should be measured at least daily. Neonates have distinct needs and are managed on neonatal protocols.`,
        },
      ],
    },
    {
      title: `Perioperative Fluid Management`,
      content: `The goal of perioperative fluid therapy is to keep the patient near zero fluid balance and normovolaemic, avoiding both the hypovolaemia that damages the gut and kidney and the overload that delays recovery. This principle underpins enhanced recovery after surgery (ERAS) programmes.`,
      subsections: [
        {
          title: `Before surgery`,
          content: `Prolonged fasting is unnecessary and harmful. Current anaesthesia guidelines allow solids up to 6 hours and clear fluids up to 2 hours before induction for most elective adult patients; children may have breast milk up to 4 hours and, in many guidelines, clear fluids closer to induction. Oral carbohydrate loading drinks the evening before and 2 hours before surgery reduce insulin resistance in non-diabetic patients and are part of ERAS. Routine mechanical bowel preparation causes dehydration and electrolyte loss and should be avoided or accompanied by intravenous fluids.

Emergency patients often arrive with major deficits from vomiting, obstruction or peritonitis. They should be resuscitated before induction to restore perfusion, guided by clinical signs, urine output and lactate, but surgery for ongoing haemorrhage or uncontrolled sepsis should not be delayed in a futile attempt to normalise every parameter. A patient with intestinal obstruction who has lost several litres needs a nasogastric tube, a urinary catheter, measured fluid resuscitation and correction of potassium, ideally over several hours, before laparotomy unless strangulation is suspected.`,
        },
        {
          title: `During surgery`,
          content: `The old practice of giving large volumes to replace a presumed third-space loss is no longer supported. Insensible losses from an open abdomen are smaller than once believed. Intraoperative fluid should replace measured blood loss and ongoing losses and maintain normovolaemia, with vasopressors used to treat the vasodilatation of anaesthesia rather than ever more fluid. Goal-directed fluid therapy using a cardiac output monitor to give boluses only when stroke volume rises is useful in high-risk patients and major surgery.

The RELIEF trial compared a restrictive with a liberal intravenous fluid regimen in major abdominal surgery and found no difference in disability-free survival, but more acute kidney injury with the restrictive approach. The message is not to starve the patient of fluid but to aim for moderate, near-zero balance: so-called restrictive regimens can be too restrictive.`,
        },
        {
          title: `After surgery`,
          content: `After surgery, intravenous fluids should be reduced and stopped as early as possible. Most patients after uncomplicated surgery, including many after bowel resection in ERAS programmes, can drink within hours and eat on the first postoperative day. When intravenous maintenance is necessary, prescribe it according to the NICE figures, add potassium once urine output is established, and replace measured losses separately. Low urine output in the first 24 hours should prompt clinical assessment rather than a reflex bolus. Persistent need for fluid beyond what is expected should raise suspicion of bleeding, sepsis, anastomotic leak, ileus or an unrecognised loss such as a high-output stoma.`,
        },
        {
          title: `Complications of fluid therapy`,
          content: `| Problem | Cause | Consequence |
| --- | --- | --- |
| Hypovolaemia | Under-replacement of losses, unrecognised bleeding | Acute kidney injury, anastomotic ischaemia, shock |
| Salt and water overload | Excess crystalloid, failure to reduce fluids during recovery | Oedema, ileus, pulmonary oedema, poor wound healing, abdominal compartment syndrome |
| Hyponatraemia | Hypotonic fluids with raised ADH | Cerebral oedema, seizures, death |
| Hyperchloraemic acidosis | Large volumes of 0.9% saline | Acidosis that may be misread as hypoperfusion |
| Hypokalaemia | Potassium-free fluids with ongoing losses | Ileus, arrhythmia, weakness |
| Hyperglycaemia | Glucose-containing fluids in stressed or diabetic patients | Infection, osmotic diuresis |
| Cannula complications | Poor technique, prolonged use | Phlebitis, extravasation, bloodstream infection |`,
        },
      ],
    },
    {
      title: `Disorders of Sodium and Water`,
      content: `Serum sodium reflects the balance between water and sodium, not total body sodium or volume. A patient may be hyponatraemic with too much body sodium (heart failure, cirrhosis), too little (vomiting, diuretics) or a normal amount (SIADH). Assessment of volume status is therefore central to diagnosis.`,
      subsections: [
        {
          title: `Hyponatraemia: causes`,
          content: `Hyponatraemia (serum sodium below 135 mmol/L; severe below 125 mmol/L) is the commonest electrolyte disorder in hospital. First confirm true hypotonic hyponatraemia: hyperglycaemia draws water out of cells and lowers sodium (pseudohyponatraemia in the strict sense applies to laboratory artefact from severe hyperlipidaemia or hyperproteinaemia), and absorption of glycine irrigation fluid during transurethral resection causes hyponatraemia with near-normal osmolality.

| Volume status | Urine sodium | Common surgical causes |
| --- | --- | --- |
| Hypovolaemic | Under 20–30 mmol/L (extrarenal loss) | Vomiting, diarrhoea, fistula, ileus, burns, losses replaced with water |
| Hypovolaemic | Over 20–30 mmol/L (renal loss) | Diuretics, adrenal insufficiency, cerebral salt wasting after head injury or neurosurgery |
| Euvolaemic | Usually over 30 mmol/L | SIADH (pain, nausea, opioids, pneumonia, head injury, malignancy), hypotonic fluids, hypothyroidism, glucocorticoid deficiency |
| Hypervolaemic | Usually under 20 mmol/L | Heart failure, cirrhosis, nephrotic syndrome, excess fluid administration |

Postoperative hyponatraemia is most often iatrogenic: hypotonic fluid given to a patient with raised ADH. Premenopausal women and children are at greatest risk of hyponatraemic encephalopathy.`,
        },
        {
          title: `Hyponatraemia: clinical features and treatment`,
          content: `Symptoms depend on the level and the speed of fall. Acute hyponatraemia (under 48 hours) can cause cerebral oedema with headache, nausea, vomiting, confusion, seizures, coma and respiratory arrest. Chronic hyponatraemia is better tolerated but causes falls, gait disturbance and cognitive impairment.

1. Severe symptoms (vomiting, seizures, reduced consciousness): give 150 mL of 3% hypertonic saline intravenously over 20 minutes, check sodium, and repeat once or twice until the sodium has risen by about 5 mmol/L or symptoms improve, as recommended by the European guideline. Manage in a high-dependency setting.
2. Moderate symptoms: a single infusion of hypertonic saline may be given while the cause is sought.
3. No or mild symptoms: treat the cause. Stop hypotonic fluids and offending drugs. Hypovolaemic patients need 0.9% saline or a balanced crystalloid. SIADH is treated by fluid restriction (often about 800–1,000 mL/day), with further options such as oral urea or vaptans in specialist hands. Hypervolaemic patients need restriction of water and sodium and treatment of the underlying condition.

The most important safety rule is the rate of correction. In chronic hyponatraemia, sodium should not rise by more than 10 mmol/L in the first 24 hours (8 mmol/L in high-risk patients such as alcoholics, the malnourished and those with hypokalaemia or liver disease). Overcorrection causes osmotic demyelination, with dysarthria, dysphagia, quadriparesis and a locked-in state appearing days later. If correction is too fast, stop saline, give 5% dextrose and consider desmopressin under senior guidance. Correcting hypovolaemia removes the stimulus to ADH and can produce a brisk water diuresis with dangerously fast correction, so monitor sodium every 4–6 hours.`,
        },
        {
          title: `Hypernatraemia`,
          content: `Hypernatraemia (sodium above 145 mmol/L) almost always reflects a deficit of water relative to sodium, and occurs in those who cannot access water or express thirst: the unconscious, the intubated, infants and the frail elderly. Causes include inadequate water intake, insensible losses from fever and burns, osmotic diuresis from hyperglycaemia or high-protein tube feeds, diabetes insipidus after head injury or pituitary surgery, and administration of hypertonic saline or sodium bicarbonate. Features include thirst, lethargy, irritability, confusion, seizures and, in rapid severe cases, intracranial haemorrhage from brain shrinkage.

Treatment restores circulating volume first if the patient is hypovolaemic (with isotonic crystalloid), then replaces the free water deficit, estimated as TBW multiplied by the ratio of (measured sodium divided by 140) minus one. Water can be given enterally via a nasogastric tube or as intravenous 5% dextrose. In chronic hypernatraemia, aim to lower sodium by no more than about 10–12 mmol/L per 24 hours to avoid cerebral oedema; acute hypernatraemia of a few hours' duration can be corrected faster. Ongoing losses must be added to the deficit, and diabetes insipidus needs desmopressin.`,
        },
      ],
    },
    {
      title: `Disorders of Potassium`,
      content: `About 98% of body potassium is intracellular, so serum potassium is a poor guide to total body stores but a good guide to the risk of arrhythmia. Potassium moves into cells with insulin, beta-adrenergic stimulation and alkalosis, and out of cells with acidosis, cell injury and insulin deficiency. The kidney is the main route of excretion, under the influence of aldosterone and distal sodium delivery.`,
      subsections: [
        {
          title: `Hypokalaemia`,
          content: `Hypokalaemia (potassium below 3.5 mmol/L; severe below 2.5 mmol/L) is very common in surgical patients. Causes include gastrointestinal losses (vomiting, nasogastric drainage, diarrhoea, villous adenoma of the rectum, ileostomy and fistula), renal losses (diuretics, the secondary hyperaldosteronism of volume depletion, metabolic alkalosis, hypomagnesaemia), potassium-free intravenous fluids, and intracellular shifts with insulin, salbutamol and refeeding.

Features are muscle weakness, paralytic ileus (a frequent and correctable cause of prolonged postoperative ileus), constipation, polyuria and arrhythmias. The ECG shows flattened T waves, ST depression, prominent U waves and a prolonged QU interval, with ventricular arrhythmias in severe cases and in patients on digoxin.

Treatment:
- Correct magnesium as well, because hypokalaemia is refractory while magnesium is low.
- Oral potassium chloride is safest for mild deficiency when the gut works.
- Intravenous potassium chloride is given in premixed bags, usually 20–40 mmol/L. For peripheral infusion, a rate not exceeding 10 mmol/h is a common safe limit on general wards; faster rates (up to about 20 mmol/h, occasionally more) require a central line, cardiac monitoring and a high-dependency setting, and local policies differ.
- Never give potassium as an undiluted bolus injection: it can cause cardiac arrest. Concentrated potassium ampoules should be stored separately and checked by two people.
- Each 1 mmol/L fall in serum potassium below normal may represent a deficit of hundreds of mmol, so monitor levels during replacement.`,
        },
        {
          title: `Hyperkalaemia`,
          content: `Hyperkalaemia (potassium above 5.5 mmol/L; severe at 6.5 mmol/L or above) is a medical emergency when severe or accompanied by ECG changes. Surgical causes include acute kidney injury, crush injury and rhabdomyolysis, reperfusion after revascularisation of an ischaemic limb, massive transfusion of stored blood, burns, tumour lysis, metabolic acidosis, suxamethonium in burns or denervation, and drugs such as ACE inhibitors, angiotensin receptor blockers, spironolactone and potassium supplements. Always exclude pseudohyperkalaemia from a haemolysed or delayed sample, a tight tourniquet or a very high platelet or white cell count, but do not delay treatment if the ECG is abnormal.

ECG changes progress through tall peaked T waves, flattening of P waves, PR prolongation, widening of the QRS complex, a sine-wave pattern, ventricular fibrillation and asystole. The level at which these appear varies, and a normal ECG does not exclude danger.

Treatment, following the UK Kidney Association guideline:
1. Protect the myocardium when there are ECG changes: 30 mL of 10% calcium gluconate (or 10 mL of 10% calcium chloride through a large or central vein) intravenously over 5–10 minutes, repeated if changes persist. Calcium does not lower potassium.
2. Shift potassium into cells: 10 units of soluble insulin with 25 g of glucose (for example 50 mL of 50% glucose) intravenously over 15 minutes, with capillary glucose monitoring for at least 6 hours because hypoglycaemia is common. Nebulised salbutamol 10–20 mg is an adjunct. Sodium bicarbonate has a limited role, mainly in severe metabolic acidosis.
3. Remove potassium from the body: treat the cause, stop offending drugs, restore renal perfusion, use potassium binders, and arrange haemodialysis for refractory hyperkalaemia, especially with anuric renal failure.
4. Recheck potassium frequently, because shifting agents act for only a few hours.`,
        },
      ],
    },
    {
      title: `Calcium, Magnesium and Phosphate`,
      content: `These divalent ions are often forgotten until they cause tetany, arrhythmia or respiratory failure. They are particularly important after thyroid and parathyroid surgery, in pancreatitis, with massive transfusion, in high-output intestinal losses and during refeeding.`,
      subsections: [
        {
          title: `Calcium`,
          content: `About half of plasma calcium is bound to albumin, so total calcium must be corrected for albumin: corrected calcium (mmol/L) is approximately measured calcium plus 0.02 multiplied by (40 minus albumin in g/L). Ionised calcium from a blood gas analyser is more accurate, especially in the critically ill. Alkalosis increases binding and lowers ionised calcium, which is why hyperventilation causes tingling.

**Hypocalcaemia** occurs after total thyroidectomy (from parathyroid injury or devascularisation), after parathyroidectomy (hungry bone syndrome, when remineralising bone takes up calcium), in acute pancreatitis, after massive transfusion (citrate binds calcium), with hypomagnesaemia, vitamin D deficiency and renal failure. Features include perioral and digital paraesthesia, carpopedal spasm, Chvostek's and Trousseau's signs, laryngospasm, seizures and a prolonged QT interval. Severe or symptomatic hypocalcaemia is treated with 10–20 mL of 10% calcium gluconate intravenously in 50–100 mL of 5% dextrose over about 10 minutes, followed by an infusion, with ECG monitoring; magnesium deficiency must be corrected at the same time. Milder or chronic cases need oral calcium and an active vitamin D analogue.

**Hypercalcaemia** in surgical practice is usually caused by primary hyperparathyroidism or malignancy (lytic bone metastases from breast, lung and kidney, myeloma, and humoral hypercalcaemia of malignancy mediated by parathyroid hormone-related peptide). Features are summarised as bones, stones, abdominal groans and psychic moans: bone pain, renal calculi, polyuria, constipation, pancreatitis, peptic ulcer, confusion and a short QT interval. Severe hypercalcaemia (corrected calcium above about 3.5 mmol/L) is treated with intravenous 0.9% saline to restore volume and promote calcium excretion, then an intravenous bisphosphonate such as zoledronic acid 4 mg or pamidronate, with calcitonin for rapid short-term effect and treatment of the cause.`,
        },
        {
          title: `Magnesium`,
          content: `Hypomagnesaemia is common with diarrhoea, high-output stomas and fistulae, malnutrition, alcohol excess, refeeding, diuretics, proton pump inhibitors and some chemotherapy agents. It causes neuromuscular irritability, seizures, arrhythmias including torsades de pointes, and refractory hypokalaemia and hypocalcaemia. Severe or symptomatic deficiency is treated with magnesium sulphate intravenously; a typical regimen is 2 g (8 mmol) over 10–15 minutes in an emergency such as torsades, or 2–4 g over several hours on the ward, adjusted to local protocols and reduced in renal impairment. Oral magnesium is poorly absorbed and causes diarrhoea, which limits its usefulness in patients with stomas. Hypermagnesaemia is rare outside renal failure and magnesium therapy in pre-eclampsia, where loss of tendon reflexes warns of toxicity.`,
        },
        {
          title: `Phosphate`,
          content: `Phosphate is needed for ATP, 2,3-diphosphoglycerate, cell membranes and muscle contraction. Hypophosphataemia occurs in refeeding syndrome, alcoholism, diabetic ketoacidosis treatment, respiratory alkalosis and after major hepatic resection as the liver regenerates. Severe deficiency (below about 0.3 mmol/L) causes muscle weakness, respiratory failure and failure to wean from ventilation, cardiac dysfunction, rhabdomyolysis, haemolysis, confusion and seizures. It is treated with intravenous phosphate, for example potassium or sodium glycerophosphate or phosphate polyfusor, according to the local regimen, with care in renal impairment because rapid infusion can precipitate calcium phosphate and cause hypocalcaemia. Hyperphosphataemia is mainly a feature of renal failure, tumour lysis and rhabdomyolysis.`,
        },
      ],
    },
    {
      title: `Acid–Base Disorders in Surgical Patients`,
      content: `Acid–base analysis helps diagnose and monitor shock, sepsis, bowel ischaemia, renal failure and gastrointestinal losses. Venous gases are adequate for pH, bicarbonate and lactate in most ward patients; arterial samples are needed for oxygenation and accurate carbon dioxide tension in respiratory failure.`,
      subsections: [
        {
          title: `A systematic approach`,
          content: `Reference values: pH 7.35–7.45, PaCO2 4.7–6.0 kPa (35–45 mmHg), bicarbonate 22–26 mmol/L, base excess from minus 2 to plus 2 mmol/L, lactate under 2 mmol/L.

1. Look at the pH: acidaemia or alkalaemia.
2. Identify the primary process: a low bicarbonate with acidaemia is metabolic acidosis; a high PaCO2 with acidaemia is respiratory acidosis; a high bicarbonate with alkalaemia is metabolic alkalosis; a low PaCO2 with alkalaemia is respiratory alkalosis.
3. Check whether compensation is appropriate. In metabolic acidosis the expected PaCO2 in mmHg is about 1.5 times the bicarbonate plus 8 (plus or minus 2), the Winter formula. In metabolic alkalosis PaCO2 rises by about 0.7 mmHg for each mmol/L rise in bicarbonate. A PaCO2 outside the expected range indicates a second, respiratory disorder.
4. In metabolic acidosis calculate the anion gap: sodium minus (chloride plus bicarbonate). The normal range is about 8–12 mmol/L with modern analysers but is laboratory specific, and it falls by about 2.5 mmol/L for each 10 g/L fall in albumin, so hypoalbuminaemic surgical patients can hide a raised gap.
5. Relate the findings to the clinical picture.`,
        },
        {
          title: `Metabolic acidosis`,
          content: `| Type | Mechanism | Surgical examples |
| --- | --- | --- |
| Raised anion gap | Addition of unmeasured acid | Lactic acidosis of shock, sepsis, mesenteric ischaemia, limb ischaemia; ketoacidosis in diabetes or starvation; uraemia; poisoning (methanol, ethylene glycol, salicylate) |
| Normal anion gap (hyperchloraemic) | Loss of bicarbonate or gain of chloride | Large-volume 0.9% saline; diarrhoea; pancreatic or small bowel fistula; ileal conduit or ureterosigmoidostomy; renal tubular acidosis; carbonic anhydrase inhibitors |

Treatment is of the cause: restore perfusion, control sepsis, resect dead bowel, give insulin and fluid in ketoacidosis, and switch to balanced fluids if hyperchloraemia is the cause. A rising lactate despite resuscitation in a patient with abdominal pain out of proportion to signs should prompt urgent consideration of mesenteric ischaemia. Sodium bicarbonate is reserved for severe acidaemia with bicarbonate loss or with life-threatening hyperkalaemia and acute kidney injury; it does not improve outcome in lactic acidosis and generates carbon dioxide that must be ventilated off.`,
        },
        {
          title: `Metabolic alkalosis and gastric outlet obstruction`,
          content: `Metabolic alkalosis in surgical practice is classically caused by loss of gastric acid: pyloric stenosis in infants, peptic or malignant gastric outlet obstruction in adults, and prolonged nasogastric drainage. The sequence is important:

1. Vomiting removes hydrogen and chloride ions, raising plasma bicarbonate.
2. Initially the kidney excretes the excess bicarbonate as sodium bicarbonate, producing an alkaline urine.
3. As volume depletion worsens, aldosterone drives sodium reabsorption; with too little chloride available to accompany it, sodium is reabsorbed in exchange for potassium and hydrogen ions.
4. The result is hypochloraemic, hypokalaemic metabolic alkalosis with a paradoxically acid urine.

The alkalosis is maintained by chloride and volume depletion and cannot be corrected until both are replaced. Treatment is 0.9% sodium chloride with potassium chloride, the volume guided by deficits and urine output. In infantile hypertrophic pyloric stenosis, pyloromyotomy is deferred until the electrolytes have been corrected, using locally agreed targets for chloride and bicarbonate (commonly a chloride above about 100 mmol/L and a bicarbonate below about 28 mmol/L, though units differ). Rehydration in infants usually uses 0.9% saline with 5% or 10% dextrose and added potassium once urine is passed. Other causes of metabolic alkalosis on surgical wards include diuretics, hypokalaemia, massive transfusion (citrate is metabolised to bicarbonate) and over-administration of bicarbonate.`,
        },
        {
          title: `Respiratory disorders`,
          content: `Respiratory acidosis results from hypoventilation: opioid and sedative excess, residual neuromuscular blockade, upper abdominal or thoracic wounds that limit breathing, chest trauma, pneumonia, abdominal distension and chronic lung disease. The treatment is to improve ventilation, with reversal of drugs, analgesia that allows coughing (epidural or regional blocks), physiotherapy, non-invasive ventilation or intubation. Respiratory alkalosis results from hyperventilation due to pain, anxiety, hypoxaemia, pulmonary embolism, early sepsis and liver failure; an unexplained respiratory alkalosis in a postoperative patient should prompt a search for sepsis or pulmonary embolism.`,
        },
      ],
    },
    {
      title: `Nutritional Screening, Assessment and Requirements`,
      content: `Every surgical patient should be screened for malnutrition on admission and before major elective surgery, and those at risk should have a fuller assessment and a plan. Malnutrition is easy to miss in obese patients and in those with oedema, ascites or tumour mass, whose weight is preserved while muscle is lost.`,
      subsections: [
        {
          title: `Screening tools`,
          content: `- **Malnutrition Universal Screening Tool (MUST)**, developed by BAPEN, scores body mass index, unintentional weight loss over the previous 3–6 months, and the effect of acute disease causing no intake for more than 5 days. A total of 2 or more indicates high risk.
- **Nutritional Risk Screening 2002 (NRS-2002)** combines impaired nutritional status with disease severity, adding a point for age 70 years or more; a score of 3 or more indicates nutritional risk and justifies a nutrition plan. It is recommended by ESPEN for hospital patients.
- **Subjective Global Assessment (SGA)** uses history (weight change, intake, gastrointestinal symptoms, functional capacity, disease stress) and examination (loss of subcutaneous fat, muscle wasting, oedema, ascites) to grade patients as well nourished, moderately or severely malnourished. It requires training but no equipment and is well suited to settings without laboratory support.
- **Mid-upper arm circumference (MUAC)** is a quick and useful measure where weighing is difficult and is central to the assessment of child malnutrition.`,
        },
        {
          title: `Diagnosing malnutrition`,
          content: `The Global Leadership Initiative on Malnutrition (GLIM) criteria require at least one phenotypic and at least one aetiological criterion.

| Phenotypic criteria | Aetiological criteria |
| --- | --- |
| Unintentional weight loss (over 5% within 6 months or over 10% beyond 6 months) | Reduced food intake or assimilation (for example 50% or less of requirement for over a week, or chronic malabsorption) |
| Low body mass index (under 20 kg/m2 if under 70 years; under 22 kg/m2 if 70 years or older; lower cut-offs have been proposed for Asian populations) | Disease burden or inflammation (acute illness, injury, or chronic disease such as cancer) |
| Reduced muscle mass by a validated method | – |

ESPEN regards patients as at severe nutritional risk before surgery if they have weight loss over 10–15% in 6 months, a BMI under 18.5 kg/m2, SGA grade C or an NRS-2002 score above 5, or a serum albumin under 30 g/L without hepatic or renal dysfunction.

Serum albumin and prealbumin are negative acute phase proteins: they fall with inflammation, dilution and liver disease, and are markers of disease severity and prognosis rather than of nutritional status. A low albumin in a septic patient does not mean that feeding will raise it, and albumin infusion does not treat malnutrition.`,
        },
        {
          title: `Estimating requirements`,
          content: `| Requirement | Usual adult figure | Comments |
| --- | --- | --- |
| Energy | 25–30 kcal/kg/day | Use ideal or adjusted weight in obesity; lower initial targets in the critically ill and those at refeeding risk |
| Protein | 1.2–1.5 g/kg/day in most surgical patients | Up to about 2 g/kg/day in burns, major trauma and critical illness; about 6.25 g of protein contains 1 g of nitrogen |
| Water | 25–30 mL/kg/day | Plus measured abnormal losses |
| Sodium, potassium | About 1 mmol/kg/day each | Adjusted to measured losses and levels |
| Micronutrients | Recommended daily amounts of vitamins and trace elements | Extra zinc with high intestinal losses; thiamine before feeding at-risk patients |

Energy yields used in calculations: carbohydrate about 4 kcal/g (intravenous hydrated dextrose about 3.4 kcal/g), protein about 4 kcal/g and fat about 9 kcal/g. Predictive equations such as Harris–Benedict are inaccurate in sick patients; indirect calorimetry is the reference method but is rarely available. Simple weight-based targets, adjusted by clinical response and weight trend, are adequate for most surgical patients.`,
        },
        {
          title: `Preoperative nutritional optimisation`,
          content: `Patients at severe nutritional risk benefit from nutritional support for 7–14 days before major surgery, even if this delays the operation, according to ESPEN guidance. The oral route with oral nutritional supplements is preferred, then enteral tube feeding; preoperative parenteral nutrition is reserved for severely malnourished patients who cannot be fed enterally. Patients with gastric outlet obstruction or oesophageal cancer may be fed through a nasojejunal tube placed beyond the obstruction or through a feeding jejunostomy. Immunonutrition formulas containing arginine, omega-3 fatty acids and nucleotides have been studied in major cancer surgery with mixed results, and guidelines differ on their routine use. Prehabilitation programmes that combine nutrition, exercise and psychological preparation are an active area of research.`,
        },
      ],
    },
    {
      title: `Enteral Nutrition`,
      content: `The principle "if the gut works, use it" rests on good evidence. Enteral nutrition maintains mucosal structure and gut-associated lymphoid tissue, preserves the barrier against bacterial translocation, stimulates bile and pancreatic secretion, causes fewer infections and less hyperglycaemia than parenteral nutrition, and is far cheaper. Early oral or enteral feeding after gastrointestinal surgery, including after anastomosis, is safe and is a core element of ERAS.`,
      subsections: [
        {
          title: `Indications and timing`,
          content: `Enteral tube feeding is indicated when a patient with a functioning gut cannot meet requirements by mouth. Typical surgical indications are dysphagia from head and neck or oesophageal cancer, impaired consciousness, prolonged ventilation, major trauma and burns, severe acute pancreatitis, high metabolic demand with poor appetite, and anticipated inability to eat for more than about 5–7 days, or an expected intake below about half of requirements for more than 7–10 days. In severe acute pancreatitis, enteral feeding (nasogastric or nasojejunal) is preferred to parenteral nutrition and reduces infectious complications. In critically ill patients ESPEN recommends starting enteral feeding within 48 hours once the patient is haemodynamically stable, starting at a low rate and increasing gradually.`,
        },
        {
          title: `Routes of access`,
          content: `| Route | Best for | Advantages | Problems |
| --- | --- | --- | --- |
| Nasogastric tube (fine-bore) | Short term, under about 4–6 weeks | Simple, bedside, cheap | Displacement, aspiration, nasal ulceration |
| Nasojejunal tube | Gastric outlet obstruction, gastroparesis, severe pancreatitis, high aspiration risk | Bypasses the stomach | Needs endoscopic or radiological placement, blocks easily |
| Percutaneous endoscopic gastrostomy (PEG) | Long term with a passable oesophagus | No nasal tube, comfortable, cosmetic | Procedure-related peritonitis, wound infection, buried bumper |
| Radiologically or surgically placed gastrostomy | Obstructing head and neck or oesophageal tumours | Avoids passing an endoscope | Procedure risk, leakage |
| Feeding jejunostomy | After major upper gastrointestinal surgery (oesophagectomy, gastrectomy, Whipple) | Feeding beyond the anastomosis | Tube blockage, displacement, small bowel volvulus or ischaemia rarely |

The position of every nasogastric feeding tube must be confirmed before first use and after any suspicion of displacement. The accepted methods are aspiration of fluid with a pH of 5.5 or below on pH paper, or a chest radiograph interpreted by a competent person showing the tube following the oesophagus, bisecting the carina, crossing the diaphragm in the midline and with its tip below the left hemidiaphragm. Auscultation of air insufflated through the tube ("whoosh test") and placing the end in water are unreliable and must not be used; feeding into the lung kills.`,
        },
        {
          title: `Feeds and regimens`,
          content: `Standard polymeric feeds (about 1 kcal/mL, with intact protein) suit most patients. High-energy feeds (1.5–2 kcal/mL) help fluid-restricted patients. Peptide-based (semi-elemental) feeds are used for malabsorption and some pancreatic patients. Disease-specific feeds exist for renal, hepatic and diabetic patients but offer limited proven benefit. Feeding may be continuous by pump, which is better tolerated in the critically ill and in jejunal feeding, or by bolus into the stomach, which is more physiological and suits patients at home. In many Nigerian hospitals, commercial feeds are unaffordable, and carefully prepared blenderised kitchen feeds made from locally available foods, devised with a dietitian, are widely used for gastrostomy and nasogastric feeding; their energy density and hygiene must be controlled, and they are prone to blocking fine-bore tubes.`,
        },
        {
          title: `Complications of enteral feeding`,
          content: `- **Mechanical**: tube misplacement into the airway, displacement, blockage (flush with water before and after feeds and drugs), nasal or oesophageal erosion.
- **Aspiration pneumonia**: reduced by nursing the patient at 30–45 degrees head up, by post-pyloric feeding in high-risk patients, and by prokinetic agents such as metoclopramide or erythromycin for gastric intolerance. Guidelines differ on gastric residual volume: American guidance discourages routine measurement, while ESPEN suggests delaying feeding when the residual exceeds about 500 mL over 6 hours.
- **Gastrointestinal**: nausea, distension, diarrhoea (more often due to antibiotics, Clostridioides difficile, sorbitol-containing drugs or hypoalbuminaemia than to the feed itself) and, rarely, non-occlusive bowel ischaemia in shocked patients fed into the jejunum.
- **Metabolic**: refeeding syndrome, hyperglycaemia, hypernatraemia and dehydration with concentrated feeds without enough free water, and electrolyte disturbances.`,
        },
      ],
    },
    {
      title: `Parenteral Nutrition and Refeeding Syndrome`,
      content: `Parenteral nutrition (PN) delivers glucose, amino acids, lipid, electrolytes, vitamins, trace elements and water directly into the circulation. It is life-saving in intestinal failure but costly and associated with serious complications, so it is reserved for patients in whom the gut cannot be used or cannot meet requirements.`,
      subsections: [
        {
          title: `Indications`,
          content: `- Intestinal failure: short bowel syndrome after massive resection (for example after mesenteric infarction, midgut volvulus or extensive trauma), high-output enterocutaneous fistulae (output over 500 mL/day), and intestinal dysmotility.
- Prolonged postoperative ileus or mechanical obstruction where surgery is not immediately possible and the patient is malnourished.
- Severe malnutrition before major surgery when enteral feeding is impossible.
- As a supplement when enteral feeding cannot meet requirements for a prolonged period.

PN is generally not indicated when the anticipated period without adequate enteral intake is short in a previously well-nourished patient. In critically ill adults, the EPaNIC trial found that withholding supplemental PN for the first week in patients receiving inadequate enteral nutrition led to fewer infections and faster recovery than early PN. ESPEN recommends starting PN within 3–7 days in critically ill patients who cannot be fed enterally, and earlier in those who are severely malnourished. Guidelines differ on the precise timing, but all agree that PN should not be started as a reflex on the first postoperative day.`,
        },
        {
          title: `Access, composition and monitoring`,
          content: `Because PN is hyperosmolar, it is usually given through a central venous catheter, a peripherally inserted central catheter (PICC) or a tunnelled line, with a lumen dedicated to PN and strict aseptic handling. Peripheral PN is possible for short periods with solutions of limited osmolarity (commonly under about 850–900 mOsm/L), but phlebitis is frequent. All-in-one three-chamber bags containing glucose, amino acids and lipid are widely used; vitamins and trace elements must be added. Lipid emulsions supply essential fatty acids and dense energy (a 20% emulsion gives about 2 kcal/mL).

Monitoring includes daily fluid balance and weight, capillary glucose every 4–6 hours at the start, daily urea, electrolytes, magnesium and phosphate until stable, then twice weekly, with liver function tests, triglycerides and full blood count weekly, and regular inspection of the line site.`,
        },
        {
          title: `Complications of parenteral nutrition`,
          content: `| Category | Complication | Prevention and management |
| --- | --- | --- |
| Catheter related | Pneumothorax, arterial puncture, malposition at insertion | Ultrasound-guided insertion, check tip position |
| Catheter related | Catheter-related bloodstream infection | Dedicated lumen, aseptic care bundles, remove the line or treat with antibiotics depending on organism |
| Catheter related | Venous thrombosis, line occlusion | Tip in the correct position, flushing protocols |
| Metabolic | Hyperglycaemia | Insulin, avoid excess glucose |
| Metabolic | Refeeding syndrome | Identify risk, start slowly, replace electrolytes, thiamine |
| Metabolic | Electrolyte and micronutrient deficiencies | Regular monitoring and supplementation |
| Hepatobiliary | Intestinal failure-associated liver disease, steatosis, cholestasis, gallstones | Avoid overfeeding, cycle PN, limit soybean lipid, encourage some enteral intake |
| Other | Metabolic bone disease in long-term PN | Calcium, vitamin D, monitoring |`,
        },
        {
          title: `High-output stomas and enterocutaneous fistulae`,
          content: `High-output stomas and fistulae combine the fluid, electrolyte and nutritional problems of this lecture in one patient, and they are common after laparotomy for typhoid perforation, trauma, obstruction and anastomotic leak. Fistula output is usually graded as low (under 200 mL/day), moderate (200–500 mL/day) or high (over 500 mL/day); a stoma is generally regarded as high output when it exceeds about 1.5–2 L/day. The more proximal the opening, the greater the losses of water, sodium and magnesium.

Management of an enterocutaneous fistula follows the **SNAP** sequence:
- **Sepsis**: drain collections, treat infection and protect the skin with stoma appliances or wound drainage systems; uncontrolled sepsis is the main cause of death.
- **Nutrition and fluids**: measure and replace losses, correct sodium, potassium and magnesium, and provide nutrition by the enteral route where possible (including fistuloclysis), or parenterally when the output or anatomy prevents it.
- **Anatomy**: define the fistula with contrast studies or CT once the patient is stable.
- **Procedure**: plan definitive surgery only after sepsis has resolved and nutrition has been restored, commonly after several months; many low-output fistulae close spontaneously.

Measures to reduce losses from a high-output stoma or proximal fistula include restricting hypotonic oral fluids (water, tea, soft drinks) to about 500–1,000 mL/day, giving a glucose–electrolyte solution with sodium of about 90 mmol/L, eating solid food with added salt, and using antimotility drugs (loperamide, often in higher doses than usual, taken before meals, with or without codeine) and antisecretory drugs (a proton pump inhibitor). Octreotide may reduce output in selected patients but has no proven effect on fistula closure. Urinary sodium below about 20 mmol/L is a useful sign of ongoing sodium depletion in these patients.`,
        },
        {
          title: `Refeeding syndrome`,
          content: `Refeeding syndrome is a potentially fatal shift of fluid and electrolytes that occurs when nutrition, by any route, is restarted in a starved or malnourished patient. During starvation, insulin is low, intracellular phosphate, potassium and magnesium are depleted while serum levels may remain normal, and thiamine stores are exhausted. Feeding with carbohydrate triggers insulin release, which drives glucose, phosphate, potassium and magnesium into cells and causes sodium and water retention. The results are hypophosphataemia (the hallmark), hypokalaemia, hypomagnesaemia, fluid overload, heart failure, arrhythmias, respiratory failure, rhabdomyolysis, confusion, seizures and Wernicke's encephalopathy.

NICE criteria identify patients at high risk:
- One or more of: BMI under 16 kg/m2; unintentional weight loss over 15% in the previous 3–6 months; little or no nutritional intake for more than 10 days; low potassium, phosphate or magnesium before feeding.
- Or two or more of: BMI under 18.5 kg/m2; unintentional weight loss over 10% in 3–6 months; little or no intake for more than 5 days; a history of alcohol misuse or drugs such as insulin, chemotherapy, antacids or diuretics.

Prevention for high-risk patients is to start feeding at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases such as BMI under 14 kg/m2 or negligible intake for more than 15 days), increasing slowly to full requirements over 4–7 days; to give oral thiamine 200–300 mg daily and a vitamin B compound before and during the first 10 days of feeding (intravenous thiamine where oral is not possible); to provide potassium, phosphate and magnesium unless levels are already high; and to monitor electrolytes daily, fluid balance and cardiac status closely. In surgical practice, patients with long-standing oesophageal or gastric cancer, gastric outlet obstruction, enterocutaneous fistulae and alcohol dependence are classic victims.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `General principles must be adapted to the physiology of particular patients and to the resources actually available.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have a larger proportion of body water, higher metabolic and turnover rates, larger surface area relative to weight and smaller glycogen reserves, so they become dehydrated and hypoglycaemic quickly. Fluid prescriptions must be weight-based and checked by a second person. Isotonic fluids with glucose are used for maintenance, and electrolytes and glucose are checked at least daily. For gastroenteritis without shock, oral rehydration solution (the WHO low-osmolarity formulation) and zinc are the treatment of choice and save lives even when given by a mother at home. Severe acute malnutrition in children, common in parts of West Africa, requires a different approach set out in WHO guidelines: cautious rehydration with a rehydration solution for malnutrition (ReSoMal) rather than standard intravenous regimens, slow feeding with F-75 then F-100 formulas, and careful management of hypoglycaemia, hypothermia and infection, because these children decompensate easily with fluid overload and refeeding. Intravenous fluid is given to a child with severe acute malnutrition only for shock, at about 15 mL/kg over 1 hour of a fluid such as Ringer's lactate or half-strength Darrow's with 5% dextrose, with close observation of pulse and respiratory rate, changing to oral or nasogastric rehydration as soon as possible and transfusing slowly if shock persists, as set out in the WHO guidance.

The WHO classification of dehydration in a child with diarrhoea guides the plan:

| Classification | Signs (two or more) | Treatment |
| --- | --- | --- |
| Severe dehydration | Lethargic or unconscious, sunken eyes, unable to drink or drinks poorly, skin pinch goes back very slowly | Plan C: intravenous Ringer's lactate or 0.9% saline 100 mL/kg, given faster in older children than in infants |
| Some dehydration | Restless or irritable, sunken eyes, drinks eagerly, skin pinch goes back slowly | Plan B: oral rehydration solution about 75 mL/kg over 4 hours under supervision |
| No dehydration | Not enough signs for the above | Plan A: extra fluids, zinc and continued feeding at home |

In Plan C, infants under 12 months receive 30 mL/kg over 1 hour then 70 mL/kg over 5 hours, and older children 30 mL/kg over 30 minutes then 70 mL/kg over 2.5 hours, with reassessment throughout.`,
        },
        {
          title: `The elderly`,
          content: `Elderly patients have less body water, reduced thirst, impaired renal concentrating ability and frequent cardiac disease. They are at risk of both dehydration and overload, so smaller boluses, lower maintenance volumes (about 20–25 mL/kg/day) and close review are appropriate. Drugs such as diuretics, ACE inhibitors and non-steroidal anti-inflammatory drugs increase the risk of electrolyte disturbance and acute kidney injury. Sarcopenia and malnutrition are common and may be concealed by normal weight; dentition, swallowing, cognition and social circumstances all affect intake and should be assessed.`,
        },
        {
          title: `Pregnancy`,
          content: `In pregnancy plasma volume rises by about 40–50%, red cell mass rises less (physiological anaemia), and plasma osmolality falls by about 10 mOsm/kg. Blood pressure falls in the second trimester, and the pregnant woman can lose a substantial proportion of her blood volume before showing tachycardia or hypotension, while the fetus is already compromised. Aortocaval compression in the supine position after about 20 weeks reduces venous return, so left lateral tilt or manual uterine displacement is needed during resuscitation. Women with pre-eclampsia have capillary leak and are prone to pulmonary oedema; fluids are restricted (commonly to about 80 mL/h in total in many protocols) and magnesium sulphate is given with monitoring for toxicity. Hyperemesis gravidarum causes hypokalaemic alkalosis, ketosis and thiamine deficiency; thiamine must be given before glucose-containing fluids to avoid precipitating Wernicke's encephalopathy. Nutritional requirements rise, particularly for folate, iron and protein.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many Nigerian and other West African hospitals lack round-the-clock laboratory support, blood gas analysers, infusion pumps, balanced crystalloids, phosphate preparations and parenteral nutrition. Safe practice is still possible:

- Use the clinical examination, a carefully kept fluid balance chart, hourly urine output and daily weights as the main monitoring tools; a urinary catheter and a measuring jug are among the most valuable resources on the ward.
- Use a drip-rate chart: with a standard giving set of 20 drops/mL, the number of drops per minute is about one third of the millilitres per hour (for example, 125 mL/h is about 42 drops per minute). Paediatric burettes or microdrip sets (60 drops/mL) prevent accidental overload in children.
- When Hartmann's solution or Ringer's lactate is unavailable, 0.9% saline is an acceptable resuscitation fluid; check chloride and bicarbonate when large volumes are given. Never resuscitate with 5% dextrose.
- Store concentrated potassium chloride securely, add it to bags in the pharmacy or with a second checker, and mix the bag thoroughly.
- Oral rehydration solution can replace intravenous fluid in many patients who can drink, including adults with diarrhoea and some patients with high-output stomas (in whom a glucose–saline solution with sodium about 90 mmol/L or more, such as St Mark's solution, is preferred over hypotonic drinks).
- Screen every patient for malnutrition with simple tools (weight history, BMI or MUAC, SGA) and involve a dietitian early. Oral supplements and well-prepared kitchen feeds through a fine-bore nasogastric tube or gastrostomy achieve most nutritional goals without PN.
- Where PN is unavailable, place a feeding jejunostomy at laparotomy in patients likely to need prolonged support, for example after oesophagectomy, major gastric surgery, or repair of a complex perforation in a malnourished patient, and use distal feeding through a fistula or stoma (fistuloclysis) where the anatomy allows.
- For refeeding risk without phosphate assays, start slowly, give thiamine and multivitamins, supplement potassium and magnesium, and watch for oedema, tachycardia and breathlessness.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Total body water is about 60% of body weight in adult men (42 L at 70 kg), two thirds intracellular and one third extracellular; plasma is only about 3 L.`,
    `Isotonic crystalloids expand the whole extracellular fluid, so only about a quarter of each litre stays in the circulation; 5% dextrose distributes through total body water and is never a resuscitation fluid.`,
    `The metabolic response to surgery raises ADH, aldosterone and cortisol, causing water and sodium retention, potassium loss, insulin resistance and protein catabolism.`,
    `Prescribe intravenous fluid by the 5 Rs: Resuscitation, Routine maintenance, Replacement, Redistribution and Reassessment.`,
    `Adult maintenance is about 25–30 mL/kg/day of water, 1 mmol/kg/day of sodium, potassium and chloride, and 50–100 g/day of glucose; replace abnormal losses separately with a fluid of similar composition.`,
    `Children need isotonic maintenance fluids; hypotonic fluids with non-osmotic ADH release cause fatal hyponatraemic encephalopathy.`,
    `Chronic hyponatraemia must not be corrected by more than 10 mmol/L in 24 hours (8 mmol/L in high-risk patients) to avoid osmotic demyelination; severe symptoms are treated with 150 mL boluses of 3% saline.`,
    `Hyperkalaemia with ECG changes needs intravenous calcium first, then insulin with glucose, then removal of potassium; intravenous potassium must never be given as a bolus.`,
    `Gastric outlet obstruction causes hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria, corrected with 0.9% saline and potassium before surgery.`,
    `Screen all surgical patients for malnutrition with a validated tool; albumin reflects inflammation and illness severity rather than nutritional status.`,
    `If the gut works, use it: enteral nutrition is safer, cheaper and preferred to parenteral nutrition, which is reserved for intestinal failure or an unusable gut.`,
    `Refeeding syndrome is prevented by identifying at-risk patients, starting at 10 kcal/kg/day or less, giving thiamine and replacing phosphate, potassium and magnesium.`,
  ],

  examTips: [
    `In vivas on fluid prescribing, always start with the patient: assess volume status, ask which of the 5 Rs you are prescribing for, then name the fluid, volume, rate and monitoring. Examiners penalise candidates who recite a regimen without assessing the patient.`,
    `Know the composition of 0.9% saline, Hartmann's solution, Ringer's lactate, 5% dextrose and dextrose–saline by heart, and be able to explain where each litre goes after infusion.`,
    `Be able to explain the paradoxical aciduria of pyloric stenosis step by step; it is a favourite question in both MBBS and Part I examinations.`,
    `For hyponatraemia, structure your answer by volume status and urine sodium, and always state the maximum safe rate of correction and the complication of exceeding it.`,
    `For the management of hyperkalaemia, give the three steps in order (stabilise, shift, remove) with drug names, doses and routes; mention that calcium does not lower potassium.`,
    `When asked about nutritional support, state the screening tool, the requirement estimates (25–30 kcal/kg, 1.2–1.5 g/kg protein), the choice of route with reasons, and the risk of refeeding syndrome with its prevention.`,
    `Part II candidates should be able to discuss the evidence behind modern practice: SMART and PLUS for balanced crystalloids, 6S and CHEST against starches, SAFE for albumin, RELIEF for perioperative restriction, FEAST for boluses in African children and EPaNIC for the timing of parenteral nutrition.`,
  ],

  clinicalPearls: [
    `A positive fluid balance of several litres over three or four postoperative days with peripheral oedema is overload, not dehydration, even if the urine output is modest; reduce the drip before you add diuretics.`,
    `Unexplained prolonged ileus after laparotomy is often due to hypokalaemia or hypomagnesaemia: check both before blaming the anastomosis.`,
    `A postoperative patient who becomes confused, vomits or has a seizure while on dextrose-containing fluids has hyponatraemia until proved otherwise.`,
    `Hypokalaemia that will not correct despite adequate potassium replacement usually means the magnesium is low.`,
    `Hartmann's solution contains only 5 mmol/L of potassium; in a hyperkalaemic patient who needs volume it is not contraindicated, and trials in renal transplantation suggest it raises potassium no more than saline, whose hyperchloraemic acidosis shifts potassium out of cells.`,
    `A falling haemoglobin after resuscitation may simply reflect dilution, but a rising pulse with falling urine output in the same patient means bleeding until proved otherwise.`,
    `The patient with oesophageal cancer who has not eaten properly for weeks is a refeeding syndrome case waiting to happen: give thiamine and start slowly, whether you feed by mouth, tube or vein.`,
    `When you cannot measure phosphate, a malnourished patient who becomes breathless, oedematous or weak in the first days of feeding should have feeding slowed and electrolytes replaced empirically.`,
  ],

  commonMistakes: [
    `Using 5% dextrose or dextrose–saline to replace vomiting, nasogastric or fistula losses, which are rich in sodium and chloride; this causes hyponatraemia and fails to restore volume.`,
    `Giving repeated fluid boluses for normal physiological oliguria in the first postoperative day in a well-perfused patient, leading to salt and water overload.`,
    `Correcting chronic hyponatraemia too quickly, especially when restoring volume in a hypovolaemic patient switches off ADH and produces a large water diuresis.`,
    `Adding concentrated potassium chloride to a bag without mixing it, or giving it too fast through a peripheral cannula, causing arrhythmia or cardiac arrest.`,
    `Treating hypoalbuminaemia with albumin infusions as if it were a nutritional problem, rather than treating the inflammation and starting feeding.`,
    `Checking nasogastric tube position by the "whoosh test" instead of pH aspirate testing or a properly interpreted chest radiograph.`,
    `Starting full-strength feeding immediately in a severely malnourished patient without thiamine or electrolyte replacement, precipitating refeeding syndrome.`,
    `Writing open-ended fluid prescriptions with no review, so that patients remain on intravenous fluids for days after they could drink.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey & Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapters on the metabolic response to injury, fluid and electrolyte management, and nutrition.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital. Clinical guideline CG174. London: NICE; 2013 (updated 2017).`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE guideline NG29. London: NICE; 2015 (updated 2020).`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. London: NICE; 2006 (updated 2017).`,
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: Clinical nutrition in surgery. Clinical Nutrition. 2017;36(3):623–650.`,
    `Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clinical Nutrition. 2019;38(1):48–79.`,
    `Cederholm T, Jensen GL, Correia MITD, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. Clinical Nutrition. 2019;38(1):1–9.`,
    `Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. European Journal of Endocrinology. 2014;170(3):G1–G47.`,
    `Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults (SMART). New England Journal of Medicine. 2018;378(9):829–839.`,
    `Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery (RELIEF). New England Journal of Medicine. 2018;378(24):2263–2274.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). New England Journal of Medicine. 2011;364(26):2483–2495.`,
    `Finfer S, Bellomo R, Boyce N, et al. A comparison of albumin and saline for fluid resuscitation in the intensive care unit (SAFE). New England Journal of Medicine. 2004;350(22):2247–2256.`,
    `Casaer MP, Mesotten D, Hermans G, et al. Early versus late parenteral nutrition in critically ill adults (EPaNIC). New England Journal of Medicine. 2011;365(6):506–517.`,
    `Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823–832.`,
    `UK Kidney Association (formerly the Renal Association). Clinical practice guideline: treatment of acute hyperkalaemia in adults. 2020.`,
    `Perner A, Haase N, Guttormsen AB, et al. Hydroxyethyl starch 130/0.42 versus Ringer's acetate in severe sepsis (6S). New England Journal of Medicine. 2012;367(2):124–134.`,
    `Myburgh JA, Finfer S, Bellomo R, et al. Hydroxyethyl starch or saline for fluid resuscitation in intensive care (CHEST). New England Journal of Medicine. 2012;367(20):1901–1911.`,
    `National Institute for Health and Care Excellence. Hypertension in pregnancy: diagnosis and management. NICE guideline NG133. London: NICE; 2019.`,
    `World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Geneva: WHO; 2013.`,
    `World Health Organization. Pocket book of hospital care for children: guidelines for the management of common childhood illnesses. 2nd edition. Geneva: WHO; 2013.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World Journal of Surgery. 2019;43(3):659–695.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 35-year-old man weighing 70 kg is fasted after an uncomplicated open appendicectomy and is expected to start drinking tomorrow. He has no abnormal losses and normal electrolytes. Which 24-hour intravenous prescription best meets his routine maintenance needs?`,
      options: [
        `About 2 L of fluid containing about 70 mmol sodium, 70 mmol potassium and 50–100 g glucose`,
        `3 L of 0.9% saline without potassium`,
        `3 L of 5% dextrose with 20 mmol potassium in each litre`,
        `1 L of 0.9% saline and 1 L of 5% dextrose without potassium`,
        `4 L of Hartmann's solution`
      ],
      correctAnswer: 0,
      explanation: `NICE recommends 25–30 mL/kg/day of water, about 1 mmol/kg/day of sodium, potassium and chloride and 50–100 g of glucose for maintenance, which for 70 kg is about 2 L with 70 mmol each of sodium and potassium. Three litres of saline gives 462 mmol of sodium and no potassium, promoting overload and hypokalaemia. Three litres of dextrose alone provides no sodium and risks hyponatraemia. The saline and dextrose regimen omits potassium, and 4 L of Hartmann's is excessive in both water and sodium.`
    },
    {
      id: 'q2',
      question: `A 60-year-old woman receives 1 L of 5% dextrose intravenously. Approximately how much of this volume will remain in her intravascular space once the glucose has been metabolised?`,
      options: [
        `About 1,000 mL`,
        `About 500 mL`,
        `About 70–80 mL`,
        `About 250 mL`,
        `None, because all of it enters cells`
      ],
      correctAnswer: 2,
      explanation: `Once the glucose is metabolised, 5% dextrose is free water that distributes through total body water in proportion to compartment size; plasma is roughly one fourteenth of total body water, so only about 70–80 mL stays intravascular. About 250 mL remains is the figure for isotonic crystalloid, which distributes through the extracellular fluid only. 1,000 mL and 500 mL overstate retention and are closer to colloid behaviour in health. Some water does stay in plasma, so "none" is wrong; about two thirds enters cells.`
    },
    {
      id: 'q3',
      question: `A 4-week-old boy presents with projectile non-bilious vomiting for 5 days. He is lethargic with sunken fontanelle. Which set of blood results is most likely?`,
      options: [
        `Sodium 140, potassium 5.8, chloride 112, bicarbonate 14 mmol/L`,
        `Sodium 150, potassium 4.0, chloride 120, bicarbonate 18 mmol/L`,
        `Sodium 132, potassium 3.8, chloride 104, bicarbonate 12 mmol/L`,
        `Sodium 145, potassium 6.2, chloride 98, bicarbonate 30 mmol/L`,
        `Sodium 133, potassium 2.8, chloride 82, bicarbonate 36 mmol/L`
      ],
      correctAnswer: 4,
      explanation: `Infantile hypertrophic pyloric stenosis causes loss of gastric hydrochloric acid, producing hypochloraemic, hypokalaemic metabolic alkalosis: low chloride, low potassium and high bicarbonate, often with mild hyponatraemia. The options with bicarbonate of 12–18 mmol/L describe metabolic acidosis, as in diarrhoea or sepsis, with normal or high chloride. The option with high potassium and high bicarbonate is internally inconsistent with gastric loss, where renal potassium wasting is driven by aldosterone and alkalosis. Only the last option fits the classic picture.`
    },
    {
      id: 'q4',
      question: `In the patient with gastric outlet obstruction and prolonged vomiting, the urine becomes acidic despite a metabolic alkalosis. What is the main mechanism?`,
      options: [
        `Increased production of ammonia by the proximal tubule in response to hypokalaemia`,
        `Aldosterone-driven distal sodium reabsorption in exchange for hydrogen and potassium ions when chloride is depleted`,
        `Loss of bicarbonate in the vomit`,
        `Carbonic anhydrase inhibition caused by alkalosis`,
        `Respiratory compensation with carbon dioxide retention`
      ],
      correctAnswer: 1,
      explanation: `Volume depletion stimulates aldosterone, which drives distal sodium reabsorption; with chloride depleted, sodium must be reabsorbed in exchange for potassium and hydrogen ions, so hydrogen is excreted and the urine becomes paradoxically acid while plasma stays alkalotic. Vomit contains acid, not bicarbonate. Hypokalaemia does increase ammoniagenesis, but that is not the principal explanation. Carbonic anhydrase inhibition would cause bicarbonaturia. Respiratory compensation raises PaCO2 but does not acidify the urine. Treatment with saline and potassium removes the stimulus.`
    },
    {
      id: 'q5',
      question: `A 28-year-old woman is drowsy and has a seizure 30 hours after laparoscopic cholecystectomy. She has received 3 L of 5% dextrose since surgery. Her serum sodium is 118 mmol/L (preoperatively 139). What is the most appropriate immediate treatment?`,
      options: [
        `Restrict fluids to 800 mL per day`,
        `0.9% saline at 125 mL/h`,
        `Oral sodium chloride tablets`,
        `150 mL of 3% saline intravenously over 20 minutes, then recheck sodium`,
        `Intravenous furosemide`
      ],
      correctAnswer: 3,
      explanation: `This is acute, severely symptomatic hyponatraemia caused by hypotonic fluid with postoperative ADH secretion; premenopausal women are at particular risk of cerebral oedema. The European guideline recommends 150 mL of 3% saline over 20 minutes, repeated until sodium rises by about 5 mmol/L or symptoms improve. Fluid restriction and oral salt are too slow for a seizing patient. 0.9% saline may even worsen hyponatraemia in an ADH state and is too slow. Furosemide alone does not treat cerebral oedema.`
    },
    {
      id: 'q6',
      question: `A 70-year-old malnourished man has chronic asymptomatic hyponatraemia with sodium 114 mmol/L from vomiting caused by gastric cancer. He is treated with 0.9% saline. What is the maximum safe increase in serum sodium in the first 24 hours?`,
      options: [
        `4 mmol/L`,
        `12 mmol/L`,
        `8 mmol/L`,
        `15 mmol/L`,
        `20 mmol/L`
      ],
      correctAnswer: 2,
      explanation: `In chronic hyponatraemia the limit is usually 10 mmol/L in 24 hours, but patients at high risk of osmotic demyelination, including the malnourished, alcoholics and those with hypokalaemia, should rise by no more than 8 mmol/L. Restoring volume will switch off ADH and can cause a brisk water diuresis, so sodium must be checked frequently. A rise of 12–20 mmol/L risks osmotic demyelination. A limit of 4 mmol/L is unnecessarily slow; the aim is a steady, controlled correction.`
    },
    {
      id: 'q7',
      question: `A 55-year-old man with acute kidney injury after laparotomy for a perforated duodenal ulcer has potassium 7.1 mmol/L. The ECG shows peaked T waves and a widened QRS. What should be given first?`,
      options: [
        `10% calcium gluconate 30 mL intravenously over 5–10 minutes`,
        `Soluble insulin 10 units with 25 g of glucose intravenously`,
        `Nebulised salbutamol 10 mg`,
        `Oral calcium resonium`,
        `Urgent haemodialysis without other treatment`
      ],
      correctAnswer: 0,
      explanation: `With ECG changes, the first step is to stabilise the myocardium with intravenous calcium, which acts within minutes but does not lower potassium. Insulin with glucose and salbutamol shift potassium into cells and should follow immediately, but they take 15–30 minutes to work. Potassium binders are slow and remove only modest amounts. Dialysis is definitive removal for refractory cases or anuric renal failure but takes time to arrange; the patient must be protected and potassium shifted first.`
    },
    {
      id: 'q8',
      question: `A 65-year-old woman has a prolonged ileus on the fifth day after right hemicolectomy. She has had nasogastric drainage of 1.5 L/day and has been receiving 0.9% saline and 5% dextrose without additives. Her potassium is 2.9 mmol/L and magnesium 0.5 mmol/L. Which is the best management of her electrolytes?`,
      options: [
        `Intravenous potassium chloride 40 mmol as a slow bolus over 10 minutes`,
        `Oral potassium and magnesium tablets while she remains on nasogastric drainage`,
        `Potassium chloride only, and recheck magnesium in a week`,
        `Intravenous magnesium sulphate and potassium chloride in premixed bags at no more than 10 mmol/h potassium peripherally`,
        `Neostigmine to stimulate the bowel, then replace electrolytes if ileus persists`
      ],
      correctAnswer: 3,
      explanation: `Hypokalaemia and hypomagnesaemia are common correctable causes of prolonged ileus, and hypokalaemia resists correction while magnesium is low. Both should be replaced intravenously, potassium in premixed bags at a safe peripheral rate. A potassium bolus can cause cardiac arrest and is never acceptable. Oral tablets are unreliable with an ileus and nasogastric drainage. Ignoring magnesium makes potassium replacement fail. Neostigmine in an uncorrected electrolyte state is inappropriate and does not treat the cause.`
    },
    {
      id: 'q9',
      question: `A 48-year-old man has an enterocutaneous fistula from the mid-jejunum draining 1.8 L/day after laparotomy for typhoid perforation. Which fluid is most appropriate to replace the fistula losses?`,
      options: [
        `5% dextrose`,
        `4% dextrose with 0.18% saline`,
        `0.45% saline with no potassium`,
        `20% albumin`,
        `A balanced crystalloid such as Hartmann's solution with added potassium as guided by levels`
      ],
      correctAnswer: 4,
      explanation: `Small bowel effluent has a sodium content of roughly 100–140 mmol/L with bicarbonate and some potassium, close to plasma, so it is replaced with an isotonic balanced crystalloid, adding potassium according to measured levels. Dextrose and dextrose–saline are hypotonic and would cause hyponatraemia while failing to restore volume. Half-normal saline supplies too little sodium and no potassium. Albumin does not replace electrolyte losses and is expensive. Measuring effluent electrolytes helps when losses are large and prolonged.`
    },
    {
      id: 'q10',
      question: `A 25 kg, 7-year-old girl is kept nil by mouth after laparotomy for intussusception with a bowel resection. Using the Holliday–Segar formula, what is her calculated maintenance fluid requirement?`,
      options: [
        `About 40 mL/h`,
        `About 65 mL/h`,
        `About 100 mL/h`,
        `About 125 mL/h`,
        `About 25 mL/h`
      ],
      correctAnswer: 1,
      explanation: `The 4-2-1 rule gives 4 mL/kg/h for the first 10 kg (40 mL/h), 2 mL/kg/h for the next 10 kg (20 mL/h) and 1 mL/kg/h for each further kilogram (5 mL/h), totalling 65 mL/h, or 1,600 mL/day. 40 mL/h counts only the first 10 kg. 100 mL/h and 125 mL/h are adult maintenance rates and would overload her. 25 mL/h is far too little. Postoperative children often secrete ADH, so an isotonic fluid is used and volume may be restricted.`
    },
    {
      id: 'q11',
      question: `A 3-year-old girl with suspected acute appendicitis is to be kept nil by mouth before surgery. Which maintenance fluid best follows current guidance?`,
      options: [
        `An isotonic crystalloid such as 0.9% saline with 5% dextrose, with daily electrolytes and glucose`,
        `4% dextrose with 0.18% saline`,
        `5% dextrose alone`,
        `Half-strength Darrow's solution with dextrose at full maintenance rate`,
        `0.45% saline without glucose`
      ],
      correctAnswer: 0,
      explanation: `Hypotonic maintenance fluids in sick or surgical children with non-osmotic ADH secretion have caused fatal hyponatraemic encephalopathy, so NICE recommends isotonic crystalloids with sodium 131–154 mmol/L, with glucose added, and daily monitoring. Dextrose–saline 0.18%, 5% dextrose alone and half-strength Darrow's are all hypotonic once glucose is metabolised. Half-normal saline without glucose is hypotonic and also risks hypoglycaemia in a fasting young child, whose glycogen reserve is small.`
    },
    {
      id: 'q12',
      question: `A 62-year-old man has received 6 L of 0.9% saline over 24 hours during resuscitation for a ruptured liver abscess. His observations are now stable. Blood gas: pH 7.29, bicarbonate 16 mmol/L, PaCO2 4.3 kPa, lactate 1.4 mmol/L; sodium 145, chloride 121 mmol/L. What is the most likely cause of his acidosis?`,
      options: [
        `Ongoing lactic acidosis from hypoperfusion`,
        `Diabetic ketoacidosis`,
        `Respiratory acidosis from atelectasis`,
        `Acute kidney injury with uraemic acidosis`,
        `Hyperchloraemic metabolic acidosis from large-volume saline`
      ],
      correctAnswer: 4,
      explanation: `The anion gap is 145 minus (121 plus 16), which is 8 mmol/L, normal; the chloride is high and the lactate normal after large-volume saline, so this is hyperchloraemic normal-gap acidosis. Switching to a balanced crystalloid is appropriate. Lactic acidosis, ketoacidosis and uraemia raise the anion gap, and the lactate here is normal. The PaCO2 is low, appropriate respiratory compensation, so a respiratory acidosis is excluded. Misreading this as hypoperfusion can lead to further harmful fluid loading.`
    },
    {
      id: 'q13',
      question: `A 68-year-old woman with atrial fibrillation has abdominal pain out of proportion to the examination findings. Gas: pH 7.25, bicarbonate 13 mmol/L, PaCO2 3.6 kPa (27 mmHg), lactate 6.8 mmol/L, sodium 138, chloride 100 mmol/L. What does this indicate?`,
      options: [
        `Normal anion gap acidosis with inadequate respiratory compensation`,
        `Metabolic alkalosis with respiratory compensation`,
        `Raised anion gap lactic acidosis with appropriate respiratory compensation, suggesting mesenteric ischaemia`,
        `Mixed metabolic and respiratory acidosis`,
        `Primary respiratory alkalosis from pain`
      ],
      correctAnswer: 2,
      explanation: `The anion gap is 138 minus (100 plus 13), which is 25 mmol/L, raised, with a high lactate. The Winter formula predicts a PaCO2 of about 1.5 times 13 plus 8, roughly 27.5 mmHg, matching the measured 27 mmHg, so compensation is appropriate. With atrial fibrillation and pain out of proportion to signs, acute mesenteric ischaemia is likely and needs urgent CT angiography and surgery. The pH is acidaemic, excluding alkalosis, and the low PaCO2 excludes respiratory acidosis.`
    },
    {
      id: 'q14',
      question: `A 45-year-old woman has tingling around the mouth and carpopedal spasm 18 hours after total thyroidectomy. Corrected calcium is 1.72 mmol/L. What is the most appropriate immediate treatment?`,
      options: [
        `Oral calcium carbonate 1 g three times daily`,
        `Intravenous magnesium sulphate only`,
        `Oral alfacalcidol only`,
        `10–20 mL of 10% calcium gluconate intravenously over about 10 minutes with ECG monitoring, followed by an infusion`,
        `Rebreathing into a paper bag`
      ],
      correctAnswer: 3,
      explanation: `Symptomatic hypocalcaemia after thyroidectomy, usually due to parathyroid injury or devascularisation, needs intravenous calcium gluconate given slowly with cardiac monitoring, then an infusion and later oral calcium with active vitamin D. Oral calcium and alfacalcidol alone are too slow for tetany, though they are part of ongoing management. Magnesium should be checked and corrected, but magnesium alone does not correct this calcium deficit. Paper-bag rebreathing addresses hyperventilation-induced alkalosis, not true hypocalcaemia.`
    },
    {
      id: 'q15',
      question: `A 58-year-old man with obstructing oesophageal cancer has eaten very little for 3 weeks and lost 18% of his body weight in 4 months; his BMI is 15.5 kg/m2, and a feeding jejunostomy is placed. How should feeding be started?`,
      options: [
        `Full calculated requirements of 30 kcal/kg/day from the first day to reverse catabolism quickly`,
        `No more than 10 kcal/kg/day initially, with thiamine and electrolyte replacement, increasing over 4–7 days`,
        `Delay any feeding for 2 weeks to allow the anastomosis to heal`,
        `Parenteral nutrition at full rate instead of jejunal feeding`,
        `Give 5% dextrose 3 L/day as the only source of energy for the first week`
      ],
      correctAnswer: 1,
      explanation: `He meets several NICE high-risk criteria for refeeding syndrome: BMI under 16, weight loss over 15% and little intake for over 10 days. Feeding should start at 10 kcal/kg/day or less, with thiamine, vitamin B compound and potassium, phosphate and magnesium replacement, increasing over 4–7 days. Full feeding at once risks fatal hypophosphataemia. Delaying feeding worsens malnutrition. Parenteral nutrition is unnecessary with a functioning jejunostomy and carries the same refeeding risk. Large volumes of dextrose provoke refeeding and give inadequate nutrition.`
    },
    {
      id: 'q16',
      question: `A 40-year-old man with severe malnutrition was started on full enteral feeding 3 days ago. He is now breathless, weak and oedematous, with a pulse of 118/min. Which electrolyte abnormality is the hallmark of his likely condition?`,
      options: [
        `Hyperkalaemia`,
        `Hypercalcaemia`,
        `Hypernatraemia`,
        `Hypermagnesaemia`,
        `Hypophosphataemia`
      ],
      correctAnswer: 4,
      explanation: `This is refeeding syndrome. Carbohydrate stimulates insulin, which drives phosphate, potassium and magnesium into cells; hypophosphataemia is the hallmark, causing respiratory muscle weakness, heart failure and arrhythmia, while sodium and water retention cause oedema. Potassium and magnesium fall rather than rise, so hyperkalaemia and hypermagnesaemia are wrong. Hypercalcaemia is not a feature. Hypernatraemia can occur with concentrated feeds but does not explain this picture of weakness, oedema and cardiac strain. Feeding should be slowed and electrolytes replaced.`
    },
    {
      id: 'q17',
      question: `A 52-year-old man with severe acute pancreatitis is haemodynamically stable on the second day in the high-dependency unit. He cannot eat because of pain and nausea. What is the most appropriate nutritional plan?`,
      options: [
        `Start enteral feeding by nasogastric or nasojejunal tube`,
        `Keep nil by mouth until the amylase normalises`,
        `Start parenteral nutrition through a central line today`,
        `Give 5% dextrose infusions only until pain resolves`,
        `Delay all nutrition for 2 weeks to rest the pancreas`
      ],
      correctAnswer: 0,
      explanation: `In severe acute pancreatitis, early enteral feeding through a nasogastric or nasojejunal tube is preferred to parenteral nutrition; it maintains gut barrier function and reduces infectious complications. Keeping the patient nil by mouth until amylase normalises has no evidence base, as amylase does not guide feeding. Parenteral nutrition is reserved for patients who cannot tolerate enteral feeding. Dextrose alone is not nutrition. Prolonged pancreatic rest worsens malnutrition and outcome.`
    },
    {
      id: 'q18',
      question: `A fine-bore nasogastric feeding tube has just been passed in a 70-year-old stroke patient awaiting a gastrostomy. Which method confirms that it is safe to start feeding?`,
      options: [
        `Hearing a bubbling sound over the epigastrium when 20 mL of air is injected`,
        `Absence of coughing during insertion`,
        `Aspirate with pH 5.5 or below on pH indicator paper`,
        `Placing the end of the tube in water and seeing no bubbles`,
        `Marking the tube at the nose and confirming the length inserted`
      ],
      correctAnswer: 2,
      explanation: `An aspirate with pH 5.5 or below, or a chest radiograph interpreted by a competent person, confirms gastric placement. The whoosh test is unreliable because sounds transmit from the airway or oesophagus. Absence of coughing does not exclude airway placement, especially in a patient with impaired cough after stroke. The water bubble test is unreliable and dangerous. Measuring external length checks for later migration but does not confirm initial position. Feeding into the lung causes fatal pneumonia.`
    },
    {
      id: 'q19',
      question: `A 44-year-old woman has lost 1.4 m of small bowel after mesenteric venous thrombosis and is left with 60 cm of jejunum ending in a jejunostomy. Her stoma output is 3 L/day. Which is the most appropriate nutritional support in the early postoperative period?`,
      options: [
        `Oral diet with hypotonic fluids such as water and tea to replace the stoma output`,
        `Parenteral nutrition through a dedicated central or tunnelled line, with stoma loss reduction measures`,
        `Nasogastric bolus feeding of standard polymeric feed alone`,
        `Intravenous 5% dextrose 4 L daily`,
        `Peripheral parenteral nutrition through a forearm cannula for several months`
      ],
      correctAnswer: 1,
      explanation: `With about 60 cm of jejunum and a high-output stoma, she has intestinal failure and will need parenteral nutrition and fluids, at least initially, through a dedicated central or tunnelled line. Loss reduction includes restricting hypotonic drinks, using a glucose–saline oral solution and antimotility and antisecretory drugs. Hypotonic drinks increase stoma output and cause sodium depletion. Enteral feeding alone will not meet needs. Dextrose is not nutrition and worsens hyponatraemia. Peripheral PN is suitable only for short periods.`
    },
    {
      id: 'q20',
      question: `On the first evening after an uncomplicated elective open inguinal hernia repair in a 70 kg man, the urine output has been 30 mL/h for 4 hours. He is warm, pulse 82/min, blood pressure 132/80 mmHg, and drinking. What is the best management?`,
      options: [
        `Give 1 L of 0.9% saline as a rapid bolus`,
        `Start intravenous furosemide`,
        `Insert a central venous catheter to measure pressure`,
        `Reassure, encourage oral intake and continue observation`,
        `Give 500 mL of 20% albumin`
      ],
      correctAnswer: 3,
      explanation: `In the first postoperative hours, raised ADH and aldosterone reduce urine output; 30 mL/h in a 70 kg man is about 0.43 mL/kg/h, close to the expected level, and he is well perfused and drinking. Observation and oral fluids are appropriate. A rapid bolus of saline for normal physiological oliguria contributes to salt and water overload. Furosemide in a possibly underfilled patient is inappropriate. A central line is unnecessary and invasive. Albumin has no role here.`
    },
    {
      id: 'q21',
      question: `A 33-year-old man with a 20% total body surface area burn becomes hyperkalaemic during anaesthesia for early wound excision. Which drug given at induction is the most likely cause?`,
      options: [
        `Propofol`,
        `Rocuronium`,
        `Fentanyl`,
        `Ketamine`,
        `Suxamethonium`
      ],
      correctAnswer: 4,
      explanation: `After burns, crush injury and denervation, extrajunctional acetylcholine receptors proliferate, and suxamethonium can cause a large efflux of potassium from muscle and hyperkalaemic cardiac arrest; it is avoided from about 24–48 hours after a major burn. Rocuronium is a non-depolarising agent that does not cause this potassium release. Propofol, fentanyl and ketamine do not raise potassium. Other causes in burns include tissue destruction, acidosis and renal failure, which should also be considered.`
    },
    {
      id: 'q22',
      question: `A 63-year-old man is to undergo elective gastrectomy for gastric cancer. He has lost 14% of body weight in 5 months, his BMI is 17.8 kg/m2 and his albumin is 28 g/L with normal liver and renal function. What is the best preoperative plan?`,
      options: [
        `Proceed with surgery at once, as delay allows tumour progression`,
        `Give 20% albumin infusions until albumin exceeds 35 g/L, then operate`,
        `Provide 7–14 days of nutritional support, preferably oral or enteral, before surgery`,
        `Start parenteral nutrition for 6 weeks before surgery`,
        `Cancel surgery because he is too malnourished to operate on`
      ],
      correctAnswer: 2,
      explanation: `He meets ESPEN criteria for severe nutritional risk: weight loss over 10–15% in 6 months, BMI under 18.5 and albumin under 30 g/L without organ dysfunction. ESPEN recommends 7–14 days of nutritional support before major surgery, by the oral or enteral route where possible, even if it delays the operation. Albumin infusion does not treat malnutrition. Six weeks of parenteral nutrition is unnecessary and risky when the gut can be used. Malnutrition is a reason to optimise, not to deny curative surgery.`
    },
    {
      id: 'q23',
      question: `A 2-year-old child presents to a district hospital with 2 days of watery diarrhoea. She is irritable, drinks eagerly, has sunken eyes and slow skin pinch, but has a normal pulse volume, capillary refill and conscious level. What is the most appropriate treatment?`,
      options: [
        `Oral rehydration solution given under supervision, with zinc and continued feeding`,
        `Intravenous 0.9% saline 20 mL/kg as a rapid bolus`,
        `Intravenous 5% dextrose at maintenance rate`,
        `Antibiotics and antidiarrhoeal drugs, with fluids withheld to reduce stool output`,
        `Nasogastric 10% dextrose`
      ],
      correctAnswer: 0,
      explanation: `This child has some dehydration without shock, and WHO guidance is low-osmolarity oral rehydration solution under supervision over about 4 hours, with zinc and continued breastfeeding or feeding. Intravenous boluses are for shock or severe dehydration with inability to drink. Dextrose infusion contains no sodium and risks hyponatraemia. Antidiarrhoeals are not recommended in young children, antibiotics are only for dysentery or specific infections, and withholding fluid is dangerous. Hypertonic dextrose is not a rehydration fluid.`
    },
    {
      id: 'q24',
      question: `A 30-year-old woman at 34 weeks' gestation with severe pre-eclampsia is on magnesium sulphate. Which fluid strategy is most appropriate?`,
      options: [
        `Liberal crystalloid at 200 mL/h to protect renal function`,
        `Restricted total intravenous fluid, commonly about 80 mL/h, with careful fluid balance`,
        `Repeated 1 L boluses of colloid whenever urine output falls below 30 mL/h`,
        `5% dextrose at 150 mL/h to maintain hydration`,
        `No fluid monitoring is needed while on magnesium`
      ],
      correctAnswer: 1,
      explanation: `Pre-eclampsia causes endothelial dysfunction and capillary leak, so these women are prone to pulmonary oedema; total fluids are restricted, commonly to about 80 mL/h including drug infusions, with strict balance. Liberal crystalloid and repeated colloid boluses for oliguria increase the risk of pulmonary oedema, and oliguria often resolves after delivery. Dextrose at high rates risks hyponatraemia, especially with oxytocin. Magnesium is renally excreted, so urine output, reflexes and respiration must be monitored closely.`
    },
    {
      id: 'q25',
      question: `A 50-year-old man has been on parenteral nutrition through a tunnelled central line for 3 weeks for a high-output fistula. He develops rigors and a fever of 39 °C an hour after the PN bag is connected. There is no other obvious source. What is the most likely diagnosis?`,
      options: [
        `Refeeding syndrome`,
        `Intestinal failure-associated liver disease`,
        `Allergy to the lipid emulsion`,
        `Catheter-related bloodstream infection`,
        `Anastomotic leak`
      ],
      correctAnswer: 3,
      explanation: `Rigors and fever related to use of a central line, with no other source, strongly suggest catheter-related bloodstream infection, the commonest serious complication of PN. Blood cultures should be taken from the line and peripherally, and antibiotics started; line removal depends on the organism and clinical state. Refeeding syndrome occurs in the first days of feeding and causes electrolyte derangement, not rigors. Liver disease develops insidiously. Lipid reactions are rare and usually occur at first exposure. A leak is possible but less likely without abdominal signs.`
    }
  ]
};

export default article;
