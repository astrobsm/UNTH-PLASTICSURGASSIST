import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgery in the Diabetic Patient: Perioperative Care',

  overview: `Diabetes mellitus is the commonest metabolic disease a surgeon meets, and it touches every part of surgical practice. The patient on the elective hernia list, the woman with a breast lump, the man with perforated peptic ulcer, the trauma victim and, above all, the patient with a septic foot may all have diabetes, and many of them will not know it until the house officer checks a capillary glucose in the emergency room. Diabetes changes how we assess patients before surgery, how we fast them, which drugs we stop and restart, how the anaesthetist induces and monitors them, how their wounds heal, how infection presents and how quickly a small problem becomes a lethal one.

The perioperative period is uniquely dangerous for a person with diabetes for three reasons. First, surgery itself is a metabolic stress that raises blood glucose through counter-regulatory hormones and cytokines, so even good control at home can collapse in the ward. Second, the usual routine that keeps a diabetic patient stable (regular meals matched to regular medication) is broken by fasting, vomiting, ileus, pain and immobility. Third, the long-term complications of diabetes, coronary disease, kidney disease, autonomic and peripheral neuropathy and impaired immunity, are often silent until they declare themselves under anaesthesia or in the first postoperative days.

Most of the harm is preventable. Patients with diabetes have longer hospital stays, more surgical site infections, more myocardial infarctions, more acute kidney injury and higher mortality than patients without diabetes, and a large part of that excess comes from errors of process: insulin omitted in a person with type 1 diabetes, a sulfonylurea given to a fasting patient, an SGLT2 inhibitor not stopped, an intravenous insulin infusion run without glucose, potassium forgotten, or a hypoglycaemic episode missed because nobody was checking. National audits in the United Kingdom and elsewhere have repeatedly shown that these errors are common and that structured guidelines reduce them.

This lecture takes you through the whole perioperative journey. It begins with definitions, epidemiology and the physiology of the surgical stress response, then explains why diabetes increases surgical risk. It then covers preoperative assessment and optimisation, the management of oral agents and insulin on the day of surgery, the variable rate intravenous insulin infusion, intraoperative anaesthetic concerns, postoperative care and the return to the usual regimen. The diabetic emergencies that surgeons cause or meet (diabetic ketoacidosis, hyperosmolar hyperglycaemic state, euglycaemic ketoacidosis and hypoglycaemia) are covered in detail, followed by emergency surgery in the uncontrolled diabetic, the diabetic foot, special groups and practice in a resource-limited setting such as ours. The principles follow the Centre for Perioperative Care (CPOC) and Joint British Diabetes Societies (JBDS) guidance and the American Diabetes Association Standards of Care; where guidelines differ, the difference is stated.`,

  learningObjectives: [
    `Explain the metabolic and immunological effects of the surgical stress response in a person with diabetes, and why fasting and surgery destabilise glucose control.`,
    `Perform a focused preoperative assessment of a diabetic patient, including glycaemic control, end-organ complications, airway and cardiovascular risk, and interpret HbA1c and other investigations.`,
    `Decide when elective surgery should be deferred for optimisation and when emergency surgery must proceed despite poor control.`,
    `Prescribe correct day-of-surgery instructions for each class of oral glucose-lowering drug and for each common insulin regimen.`,
    `Set up, monitor and safely discontinue a variable rate intravenous insulin infusion with an appropriate substrate fluid and potassium.`,
    `Recognise, diagnose and initiate management of diabetic ketoacidosis, euglycaemic ketoacidosis, hyperosmolar hyperglycaemic state and hypoglycaemia in surgical patients.`,
    `Plan the surgical management of the infected diabetic foot, including classification, urgent source control and the indications for amputation.`,
    `Adapt perioperative diabetes care to children, pregnant women, the elderly and patients with renal impairment, and to a resource-limited hospital.`,
  ],

  sections: [
    {
      title: 'Definitions, Types and Epidemiology',
      content: `Diabetes mellitus is a group of metabolic disorders characterised by chronic hyperglycaemia resulting from defects in insulin secretion, insulin action, or both. The surgeon does not need to be a diabetologist, but must know the diagnostic thresholds, the main types and the scale of the problem, because a large proportion of surgical patients with diabetes are undiagnosed on admission.`,
      subsections: [
        {
          title: 'Diagnostic criteria',
          content: `The World Health Organization (WHO) and the American Diabetes Association (ADA) use broadly similar criteria. Any one of the following, confirmed on repeat testing unless the patient has classic symptoms or a hyperglycaemic crisis, establishes the diagnosis.

| Test | Diabetes | Intermediate hyperglycaemia (prediabetes) |
|---|---|---|
| Fasting plasma glucose | 7.0 mmol/L (126 mg/dL) or more | 6.1–6.9 mmol/L (WHO) or 5.6–6.9 mmol/L (ADA) |
| 2-hour glucose after 75 g oral load | 11.1 mmol/L (200 mg/dL) or more | 7.8–11.0 mmol/L |
| HbA1c | 48 mmol/mol (6.5%) or more | 42–47 mmol/mol (UK/NICE) or 39–47 mmol/mol (ADA); WHO has not set an HbA1c range |
| Random glucose with symptoms | 11.1 mmol/L (200 mg/dL) or more | Not applicable |

To convert glucose from mmol/L to mg/dL multiply by 18; to convert HbA1c from per cent to mmol/mol, subtract 2.15 and multiply by 10.929 (in practice, 6.5% is 48, 7% is 53, 8% is 64, 8.5% is 69 and 10% is 86 mmol/mol).

**Stress hyperglycaemia** is a raised glucose in an acutely ill patient that resolves with recovery. A random glucose above 7.8 mmol/L in a hospital inpatient without known diabetes defines hospital hyperglycaemia in the ADA standards. An HbA1c taken at the same time distinguishes the two: a raised HbA1c means the patient had diabetes before the illness. Stress hyperglycaemia is not benign; it carries a worse prognosis than the same glucose in a known diabetic, probably because it reflects the severity of the underlying illness.`,
        },
        {
          title: 'Types of diabetes relevant to surgery',
          content: `| Type | Mechanism | Surgical significance |
|---|---|---|
| Type 1 | Autoimmune destruction of beta cells; absolute insulin deficiency | Must never be left without insulin; develops ketoacidosis within hours if insulin stops |
| Type 2 | Insulin resistance with progressive relative insulin deficiency | Most surgical diabetics; often obese, hypertensive, with coronary and renal disease; prone to hyperosmolar state |
| Pancreatogenic (type 3c) | Loss of pancreatic tissue: chronic pancreatitis, pancreatectomy, fibrocalculous pancreatic disease | Brittle control with loss of glucagon too; hypoglycaemia is common and severe |
| Drug-induced | Corticosteroids, thiazides, antiretrovirals, antipsychotics | Steroid-induced hyperglycaemia peaks in the afternoon and evening |
| Gestational and pre-existing diabetes in pregnancy | Placental hormones increase insulin resistance | Insulin needs fall abruptly after delivery of the placenta |
| Malnutrition-related and atypical forms | Described in tropical populations, including ketosis-prone type 2 diabetes in people of African descent | Patients may present in ketoacidosis yet later need no insulin |

Ketosis-prone type 2 diabetes deserves emphasis in West Africa. Adults of African origin may present with frank ketoacidosis, often precipitated by infection, and after recovery have substantial beta-cell function and can be managed on oral agents or diet. Do not label such a patient as type 1 on the strength of one episode, but do not withhold insulin during the acute illness either.`,
        },
        {
          title: 'Epidemiology: global and Nigerian',
          content: `The International Diabetes Federation (IDF) Diabetes Atlas, 10th edition (2021), estimated that about 537 million adults aged 20–79 years were living with diabetes worldwide, with the largest proportional increases projected for Africa. The Africa region also has the highest proportion of undiagnosed diabetes: roughly half of affected adults do not know they have the disease. For the surgeon this means that the first diagnosis is frequently made on a surgical ward, often in a patient presenting with a complication such as a septic foot, an abscess or necrotising soft tissue infection.

In Nigeria, a systematic review and meta-analysis by Uloko and colleagues (2018) estimated a pooled national prevalence of about 5.8% among adults, with wide variation between geopolitical zones and higher figures in urban populations. Hospital-based studies across Nigeria consistently identify diabetic foot disease as a leading cause of non-traumatic lower limb amputation and of prolonged surgical admission, with late presentation, use of traditional remedies and the cost of care contributing to poor outcomes.

Across high-income health systems, people with diabetes make up roughly 10–20% of surgical inpatients, and they are over-represented in vascular, orthopaedic, cardiac and general surgical beds. They undergo more operations than people without diabetes, partly because of complications of diabetes itself (foot sepsis, amputation, vascular reconstruction, cataract, renal access) and partly because the diseases that accompany type 2 diabetes, such as obesity and gallstones, also bring patients to surgery.`,
        },
      ],
    },
    {
      title: 'Physiology of the Surgical Stress Response',
      content: `To manage glucose around an operation you must understand what an operation does to metabolism. Surgery, trauma, burns and sepsis provoke a coordinated neuroendocrine, inflammatory and metabolic response whose purpose, in evolutionary terms, is to mobilise fuel and preserve circulating volume. In a person with normal insulin reserve the pancreas compensates; in a person with diabetes it cannot, and hyperglycaemia, ketosis or both follow.`,
      subsections: [
        {
          title: 'The neuroendocrine response',
          content: `Afferent nerve impulses from the operative site and circulating cytokines activate the hypothalamus and the sympathetic nervous system. The main hormonal changes are:

- **Catecholamines** (adrenaline and noradrenaline) rise within minutes. They stimulate hepatic glycogenolysis and gluconeogenesis, inhibit insulin secretion through alpha-2 receptors on beta cells, and promote lipolysis.
- **Cortisol** rises within hours and may stay high for days after major surgery. It increases gluconeogenesis, promotes protein breakdown, and causes peripheral insulin resistance.
- **Glucagon** rises and drives hepatic glucose output and ketogenesis.
- **Growth hormone** rises and antagonises insulin action.
- **Antidiuretic hormone and aldosterone** rise, causing water and sodium retention, which is why postoperative patients are prone to hyponatraemia when given large volumes of hypotonic fluid.

Cytokines, particularly interleukin-6, interleukin-1 and tumour necrosis factor, rise in proportion to the extent of tissue injury and amplify insulin resistance in muscle and liver.`,
        },
        {
          title: 'Metabolic consequences',
          content: `The net effect is a catabolic state: the liver produces more glucose, muscle and fat take up less, protein is broken down to provide amino acids for gluconeogenesis and acute phase proteins, and fat is mobilised as free fatty acids. Insulin is the only major anabolic hormone opposing all these changes.

In a person without diabetes, glucose may rise modestly, typically to 7–10 mmol/L after major surgery. In type 2 diabetes the limited insulin reserve is overwhelmed, and glucose climbs higher. In type 1 diabetes, where there is no endogenous insulin at all, the unopposed counter-regulatory hormones drive both hyperglycaemia and unrestrained lipolysis, so free fatty acids are converted to ketone bodies (acetoacetate and beta-hydroxybutyrate) in the liver, and ketoacidosis can develop within 6–12 hours of stopping insulin.

The magnitude of the response is proportional to the magnitude of the injury. Minor body-surface surgery under local or regional anaesthesia causes little change; laparotomy, major orthopaedic surgery, cardiac surgery and sepsis cause a large and prolonged response. Regional anaesthesia, minimally invasive surgery, good analgesia and avoidance of hypothermia all blunt the response, which is one reason enhanced recovery pathways benefit diabetic patients.`,
        },
        {
          title: 'Fasting and the diabetic patient',
          content: `Fasting adds a second insult. After an overnight fast hepatic glycogen falls, the liver increasingly depends on gluconeogenesis, and in the absence of insulin ketogenesis accelerates. A patient who takes a sulfonylurea or a full dose of insulin and then does not eat will become hypoglycaemic, because these drugs lower glucose whether or not food arrives. Conversely, a person with type 1 diabetes whose insulin is withheld "because he is nil by mouth" will develop ketoacidosis, because basal insulin is needed to suppress hepatic glucose output and lipolysis even without food.

This is the single most important concept in perioperative diabetes: **basal insulin is a physiological need, not a meal-time drug**. Meal-time (bolus) insulin and drugs that stimulate insulin secretion should be reduced or omitted when the patient is not eating; basal insulin should be continued, usually at a modestly reduced dose.`,
        },
      ],
    },
    {
      title: 'Why Diabetes Increases Surgical Risk',
      content: `The excess risk of surgery in diabetes comes from two sources: the effects of acute hyperglycaemia and metabolic instability during the admission, and the chronic end-organ damage that the patient brings to theatre. Both must be addressed.`,
      subsections: [
        {
          title: 'Effects of acute hyperglycaemia',
          content: `Hyperglycaemia is not a harmless number. Sustained glucose above about 11–12 mmol/L impairs neutrophil chemotaxis, phagocytosis and intracellular killing, impairs complement function, and glycates immunoglobulins. It causes an osmotic diuresis that leads to dehydration, electrolyte loss and prerenal acute kidney injury. It impairs fibroblast function and collagen synthesis, slowing wound healing. It is associated with increased rates of surgical site infection, anastomotic leak, pneumonia, myocardial infarction and death in observational studies across general, orthopaedic, vascular and cardiac surgery.

Whether tight control reverses these risks is a more subtle question. An early trial in surgical intensive care (Van den Berghe and colleagues, 2001) suggested benefit from normalising glucose to 4.4–6.1 mmol/L, but the much larger multicentre NICE-SUGAR trial (2009) found that intensive control increased mortality compared with a conventional target of 10 mmol/L or less, largely through hypoglycaemia. The modern consensus is therefore to avoid both extremes: keep glucose roughly between 6 and 10 mmol/L, accept up to 12 mmol/L, and treat hypoglycaemia as a serious adverse event.`,
        },
        {
          title: 'Chronic complications that matter in theatre',
          content: `| Complication | Perioperative consequence | What to do |
|---|---|---|
| Coronary artery disease | Perioperative myocardial infarction, often silent; heart failure | Cardiac history, functional capacity, ECG; continue cardioprotective drugs |
| Cerebrovascular disease | Perioperative stroke, especially with hypotension | Note prior strokes or TIA; avoid prolonged hypotension |
| Peripheral arterial disease | Poor wound healing in the limb; pressure injury of heels | Pulse examination; ankle brachial index; heel protection |
| Nephropathy | Acute kidney injury; drug accumulation; hyperkalaemia; fluid overload | Creatinine, eGFR, potassium; avoid nephrotoxins and NSAIDs |
| Autonomic neuropathy | Labile blood pressure at induction, gastroparesis with aspiration, silent ischaemia, urinary retention, impaired thermoregulation | Postural BP and heart rate; aspiration precautions |
| Peripheral neuropathy | Pressure ulcers on numb heels; unnoticed positioning injury | Document sensory loss; pad and protect pressure points |
| Retinopathy | Proliferative disease can bleed with marked BP surges | Know the status; avoid hypertensive surges |
| Limited joint mobility (stiff joint syndrome) | Difficult laryngoscopy from reduced neck and jaw mobility | Prayer sign; airway assessment |
| Obesity and obstructive sleep apnoea | Difficult airway, hypoxaemia, VTE | STOP-BANG screening; plan analgesia and monitoring |

**The prayer sign**: ask the patient to press the palms together. Inability to approximate the palms and fingers indicates glycation of collagen in joints (limited joint mobility syndrome) and warns the anaesthetist that the cervical spine and temporomandibular joints may be stiff too.`,
        },
        {
          title: 'Immunopathy and infection',
          content: `Diabetic patients develop infections more often, and the infections are more severe, more often polymicrobial and more often atypical. Classic examples that surgeons meet include necrotising fasciitis (including Fournier gangrene of the perineum), emphysematous cholecystitis, emphysematous pyelonephritis, malignant otitis externa from Pseudomonas, mucormycosis in ketoacidosis, carbuncles and pyomyositis. Fever and leucocytosis may be muted, neuropathy may abolish pain, and the first sign of a deep infection may be unexplained hyperglycaemia or a rising insulin requirement.

A useful clinical rule follows from this: **in a diabetic patient whose glucose control deteriorates without explanation, look for infection**, especially in the feet, the perineum, the urinary tract and the surgical wound.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment',
      content: `The preoperative assessment of a diabetic patient has three aims: to establish the type, treatment and quality of glycaemic control; to identify and grade end-organ complications that alter surgical or anaesthetic risk; and to make a written plan for medication, fasting and monitoring that every member of the team can follow. For elective surgery this should begin in the surgical outpatient clinic at the time the decision to operate is made, not on the night before surgery.`,
      subsections: [
        {
          title: 'History',
          content: `- Type of diabetes and its duration; age at diagnosis and whether insulin was needed from the start.
- Current treatment: every drug, its dose and timing, including insulin type and device. Ask the patient to bring the insulin pen or vial to the clinic.
- Home monitoring: glucometer readings, frequency, typical fasting and post-meal values.
- History of hypoglycaemia: frequency, severity, and whether the patient still has warning symptoms (hypoglycaemia unawareness raises perioperative risk).
- Previous admissions with ketoacidosis or hyperosmolar state.
- Cardiovascular symptoms: chest pain, breathlessness, orthopnoea, ankle swelling, palpitations, and functional capacity (can the patient climb two flights of stairs without stopping, equivalent to about four metabolic equivalents).
- Renal disease, foot ulcers, previous amputations, visual impairment.
- Autonomic symptoms: postural dizziness, early satiety and vomiting (gastroparesis), nocturnal diarrhoea, erectile dysfunction, gustatory sweating.
- Other drugs: antihypertensives (especially ACE inhibitors and angiotensin receptor blockers), statins, aspirin, anticoagulants, corticosteroids.
- Social factors: who will help the patient at home, cost of insulin and test strips, distance from hospital. These determine whether day-case surgery is safe.`,
        },
        {
          title: 'Examination',
          content: `- Body mass index and waist circumference.
- Blood pressure lying and standing; resting heart rate (a fixed resting tachycardia with postural fall suggests cardiac autonomic neuropathy).
- Cardiovascular and respiratory examination for heart failure and valve disease.
- Airway: mouth opening, neck extension, thyromental distance, prayer sign.
- Peripheral pulses and capillary refill; carotid bruits.
- Feet: skin integrity, ulcers, deformity, callus, sensation with a 10 g monofilament and a 128 Hz tuning fork. Every diabetic admitted for surgery should have the feet examined and the heels protected, because a pressure ulcer acquired during a prolonged operation on a neuropathic ischaemic foot can end in amputation.
- Injection sites for lipohypertrophy, which causes erratic insulin absorption.`,
        },
        {
          title: 'Investigations and their interpretation',
          content: `| Investigation | Why | Interpretation |
|---|---|---|
| HbA1c (within the last 3 months) | Quality of control over the preceding 2–3 months | Above 69 mmol/mol (8.5%) predicts higher complication rates; optimise before elective surgery |
| Fasting and random glucose | Current control | Persistent readings above 12 mmol/L need treatment change before surgery |
| Urea, creatinine, eGFR, electrolytes | Nephropathy, drug dosing, potassium | eGFR below 30 changes metformin, sulfonylurea and contrast decisions |
| Urinalysis and albumin/creatinine ratio | Nephropathy, infection, ketones | Ketonuria in a type 1 patient needs action before surgery |
| Full blood count | Anaemia (common in CKD), infection | Anaemia worsens tissue oxygen delivery and healing |
| Resting 12-lead ECG | Silent ischaemia, previous infarction, arrhythmia, QT | Reasonable for most adults with diabetes before intermediate- or high-risk surgery |
| Echocardiography | Suspected heart failure or valve disease | Only when history, examination or ECG suggest it |
| Chest radiograph | Only if clinically indicated | Not routine |
| Ankle brachial index or duplex | Limb surgery with weak pulses | Calcified vessels may give falsely high ABI; toe pressures are more reliable |

HbA1c has limitations that are important in our population. It reflects the lifespan of red cells, so it is falsely low after blood loss, haemolysis, transfusion, in pregnancy and in sickle cell disease and other haemoglobinopathies, and falsely high in iron deficiency. In haemoglobin variants such as HbS and HbC some laboratory methods are inaccurate. When HbA1c does not match the glucometer readings, trust the glucose profile, and consider fructosamine.

Cardiac risk can be estimated with the Revised Cardiac Risk Index (Lee and colleagues, 1999), which lists insulin-treated diabetes as one of six risk factors alongside high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease and creatinine above 177 micromol/L. Patients with good functional capacity rarely need further cardiac testing; those with poor capacity facing high-risk surgery should be discussed with cardiology or anaesthesia, but extensive non-invasive testing should only be done if the result would change management.`,
        },
      ],
    },
    {
      title: 'Preoperative Optimisation and Planning',
      content: `Elective surgery is a planned event, and the diabetic patient should arrive in theatre in the best metabolic state that can reasonably be achieved in the time available. The CPOC guideline (2021) recommends that the surgical team identify diabetes at referral, check a recent HbA1c, and refer patients with poor control to primary care or the diabetes team for optimisation before listing.`,
      subsections: [
        {
          title: 'When to defer elective surgery',
          content: `| Situation | Action |
|---|---|
| HbA1c 69 mmol/mol (8.5%) or less, no hypoglycaemia problems | Proceed with a standard perioperative plan |
| HbA1c above 69 mmol/mol (8.5%) in elective surgery that can safely wait | Refer for optimisation; defer surgery if the delay does not harm the patient |
| Cancer surgery or other time-critical elective surgery | Do not delay for HbA1c; optimise in parallel and plan a VRII |
| Ketonuria, glucose persistently above 15 mmol/L, or recent ketoacidosis | Defer and stabilise; admit if needed |
| Recurrent or severe hypoglycaemia, hypoglycaemia unawareness | Review regimen before surgery |
| Emergency surgery | Never delay for glucose control alone; resuscitate and correct metabolic derangement in parallel |

The HbA1c threshold is a guide, not a rule. Some guidelines use 64 mmol/mol (8%) for high-risk procedures such as joint replacement, and the evidence linking a precise threshold to outcome is observational. Remember also that lowering HbA1c meaningfully takes 6–12 weeks; it is pointless to cancel an operation and then rebook it for the following week. The real value of the threshold is that it forces a conversation about control at a time when something can still be done.`,
        },
        {
          title: 'Practical planning steps',
          content: `1. Write a clear individualised plan in the notes and give the patient a written copy, covering each drug on the day before and the day of surgery.
2. Place the diabetic patient first on the morning list whenever possible. This shortens fasting, keeps the patient within one missed meal, and allows the usual regimen to restart by the evening meal.
3. Decide in advance whether the patient will need a variable rate intravenous insulin infusion: the CPOC criterion is an expected starvation period of more than one missed meal, poor control, or type 1 diabetes in a patient having major surgery.
4. Apply modern fasting rules: food until 6 hours before anaesthesia, clear fluids until 2 hours before. Prolonged "nil by mouth from midnight" causes dehydration and hypoglycaemia without improving safety.
5. Teach the patient to recognise and treat hypoglycaemia while fasting with a glucose drink, and that a clear sugary drink does not cancel the operation if taken more than 2 hours before anaesthesia (check local anaesthetic policy).
6. Arrange for capillary glucose checks on arrival, before induction and at least hourly during the procedure and in recovery; patients waiting for an afternoon list need regular (one- to two-hourly) checks while fasting.
7. Consider whether the operation can be done as a day case. Well-controlled patients having minor or intermediate surgery can safely go home the same day if they are eating, glucose is stable and someone is at home.
8. Carbohydrate loading drinks used in enhanced recovery pathways are generally avoided in insulin-treated diabetes, or used with extra monitoring, because they cause hyperglycaemia; practice varies between centres.`,
        },
      ],
    },
    {
      title: 'Perioperative Medication Management',
      content: `The guiding rule is simple: if the patient will miss only one meal, most drugs can be continued or modestly adjusted; if the patient will miss more than one meal, or control is poor, a variable rate intravenous insulin infusion is used and oral agents are generally stopped until eating resumes. The detailed instructions below follow the CPOC and JBDS guidance; always check your hospital's own protocol.`,
      subsections: [
        {
          title: 'Drug classes and their hazards',
          content: `Before you can write day-of-surgery instructions you must know what each drug does and what can go wrong when the patient stops eating. The table below summarises the classes in common use in Nigeria and the main perioperative hazard of each.

| Class and examples | Mechanism | Hypoglycaemia risk when fasting | Main perioperative hazard |
|---|---|---|---|
| Biguanide: metformin | Reduces hepatic glucose output | Low | Lactic acidosis with dehydration, AKI, contrast, hypoperfusion |
| Sulfonylureas: glibenclamide, gliclazide, glimepiride | Stimulate insulin secretion | High; glibenclamide is long acting | Prolonged hypoglycaemia, worse in renal impairment and the elderly |
| Meglitinides: repaglinide | Short-acting insulin secretagogue | Moderate | Hypoglycaemia if given without a meal |
| Thiazolidinedione: pioglitazone | Insulin sensitiser | Low | Fluid retention and heart failure |
| DPP-4 inhibitors: sitagliptin, vildagliptin, linagliptin | Increase incretin activity | Low | Few |
| GLP-1 receptor agonists: liraglutide, semaglutide, dulaglutide | Increase insulin, slow gastric emptying | Low | Retained gastric contents and aspiration risk; nausea |
| SGLT2 inhibitors: empagliflozin, dapagliflozin, canagliflozin | Glycosuria | Low | Euglycaemic ketoacidosis, volume depletion |
| Alpha-glucosidase inhibitor: acarbose | Delays carbohydrate absorption | Low alone | Ineffective when fasting; omit |
| Insulins | Replace insulin | High if dose not adjusted | Hypoglycaemia if overdosed; ketoacidosis if omitted in type 1 |

Glibenclamide (glyburide) is still widely prescribed in Nigeria because it is cheap. It has a long duration of action and active metabolites cleared by the kidney, so a fasting elderly patient with reduced eGFR who took glibenclamide in the morning may have recurrent hypoglycaemia for 24–36 hours. Such patients need a glucose infusion and frequent monitoring, not a single bolus.`,
        },
        {
          title: 'Insulin preparations',
          content: `| Category | Examples | Onset | Duration | Perioperative role |
|---|---|---|---|---|
| Rapid-acting analogue | Insulin aspart, lispro, glulisine | 10–20 minutes | 3–5 hours | Meal-time bolus and correction doses |
| Short-acting (soluble) | Actrapid, Humulin R | 30–60 minutes | 6–8 hours | Intravenous infusions; meal-time |
| Intermediate (isophane, NPH) | Insulatard, Humulin N | 1–2 hours | 12–18 hours | Basal, usually twice daily |
| Long-acting analogue | Glargine, detemir, degludec | 1–2 hours | 18–42 hours (degludec longest) | Basal once daily |
| Premixed | Mixtard 30/70, NovoMix 30, Humalog Mix | Variable | 12–18 hours | Twice daily, both basal and bolus in one injection |

In Nigerian practice premixed human insulin (30% soluble, 70% isophane) given twice daily is very common, as is soluble insulin for intravenous use. Premixed insulin is the most difficult to manage around fasting because each injection contains both a meal-time and a basal component: when the patient is fasting, giving the full dose risks hypoglycaemia and giving none risks ketosis in type 1 diabetes. The usual solution is to halve the morning dose on the day of surgery or to convert to an intravenous infusion.`,
        },
        {
          title: 'Oral and non-insulin injectable agents',
          content: `| Drug | Day before surgery | Day of surgery (morning or afternoon list) |
|---|---|---|
| Metformin | Take as normal | Take as normal if only one meal missed; if taken three times daily, omit the lunchtime dose; omit if a VRII is used or if eGFR is low, contrast is planned or the patient is dehydrated |
| Sulfonylureas | Take as normal | Omit the morning dose; on a twice-daily regimen with an afternoon list, omit both doses; restart only when eating normally |
| Meglitinides | Take as normal | Omit while not eating |
| Pioglitazone | Take as normal | Take as normal |
| DPP-4 inhibitors | Take as normal | Take as normal |
| GLP-1 receptor agonists | Take as normal (see note on gastric emptying) | Take as normal; inform the anaesthetist |
| SGLT2 inhibitors | Omit on the day before surgery (CPOC); FDA advice is to stop 3–4 days before | Omit; restart only when eating and drinking normally and clinically well |
| Acarbose | Take as normal | Omit while not eating |

**SGLT2 inhibitors and guideline differences.** The UK CPOC (2021) guideline recommends omitting SGLT2 inhibitors on the day before and the day of surgery. The United States Food and Drug Administration (2020) advises stopping canagliflozin, dapagliflozin and empagliflozin at least 3 days, and ertugliflozin at least 4 days, before scheduled surgery, and the ADA Standards follow this. For major surgery, bowel preparation or an expected prolonged fast, the longer interval is the safer choice. Measure blood ketones in any unwell postoperative patient who has recently taken one of these drugs, whatever the glucose.

**GLP-1 receptor agonists and gastric emptying.** Weekly agents such as semaglutide slow gastric emptying, and case reports of regurgitation and aspiration led the American Society of Anesthesiologists in 2023 to suggest holding weekly agents for a week before elective surgery. A later multisociety statement (2024) moved towards continuing the drug in most patients, with a liquid diet for 24 hours before the procedure and point-of-care gastric ultrasound or rapid sequence induction for those with gastrointestinal symptoms. Guidance is still evolving; follow your anaesthetic department's policy.`,
        },
        {
          title: 'Insulin regimens',
          content: `| Insulin regimen | Day before surgery | Day of surgery: morning list | Day of surgery: afternoon list |
|---|---|---|---|
| Once-daily long-acting (glargine, detemir, degludec) | Reduce dose by 20% if taken in the evening | Reduce morning dose by 20%; check glucose on admission | Reduce morning dose by 20% |
| Twice-daily premixed (e.g. Mixtard 30/70) | No change | Halve the usual morning dose; resume usual evening dose if eating | Halve the usual morning dose; resume usual evening dose if eating |
| Twice-daily intermediate (isophane) | No change | Halve the morning dose | Halve the morning dose |
| Basal-bolus (long-acting plus meal-time rapid-acting) | Basal reduced by 20% if evening | Basal reduced by 20%; omit meal-time doses while fasting | Basal reduced by 20%; usual breakfast bolus if breakfast eaten, omit lunchtime dose |
| Insulin pump (CSII) | Usual basal rate | Continue basal rate for short procedures if team experienced; otherwise convert to VRII | As for morning |

If a VRII is started, the patient's usual long-acting basal insulin is continued (at about 80% of the usual dose) alongside the infusion. This prevents rebound hyperglycaemia and ketosis when the infusion is stopped and is one of the most important safety rules in the guideline.`,
        },
        {
          title: 'Corticosteroids and other drugs',
          content: `Dexamethasone given for prevention of postoperative nausea raises glucose in the 12–24 hours after surgery; a single 4 mg dose is generally acceptable, but higher doses and repeated doses need closer monitoring. Patients on long-term corticosteroids may need perioperative steroid cover and will have higher insulin requirements, typically in the afternoon and evening because of the timing of prednisolone's peak effect.

Antihypertensives are usually continued, except that many anaesthetists withhold ACE inhibitors and angiotensin receptor blockers on the morning of major surgery to reduce hypotension after induction. Statins and aspirin for secondary prevention are continued unless the surgeon specifically needs aspirin stopped. Beta-blockers already taken long term must not be stopped abruptly.`,
        },
      ],
    },
    {
      title: 'Variable Rate Intravenous Insulin Infusion',
      content: `The variable rate intravenous insulin infusion (VRII), formerly called the "sliding scale", is the standard method of controlling glucose in diabetic patients who will miss more than one meal or whose control is unstable. Intravenous soluble insulin has a half-life of only a few minutes, so the dose can be adjusted hour by hour, which no subcutaneous regimen can match. Used badly, however, it is a common cause of hypoglycaemia, hypokalaemia and hyponatraemia.`,
      subsections: [
        {
          title: 'Indications',
          content: `- Expected starvation of more than one missed meal (major surgery, bowel surgery, long operations).
- Type 1 diabetes undergoing surgery that is not minor, unless an experienced team is managing the patient's own subcutaneous basal insulin or pump.
- Poorly controlled diabetes (persistent glucose above 12 mmol/L) on the day of surgery.
- Emergency surgery in an unwell diabetic patient.
- Patients who are vomiting, have an ileus, or cannot take oral medication.
- Hyperglycaemia during labour and caesarean section in insulin-treated pregnancy (with obstetric protocols).

A VRII is **not** the treatment for diabetic ketoacidosis; DKA is treated with a fixed rate intravenous insulin infusion (FRIII) based on body weight, as described later.`,
        },
        {
          title: 'Setting up the infusion',
          content: `The standard preparation is 50 units of soluble human insulin (Actrapid or Humulin S) made up to 50 mL with 0.9% sodium chloride in a syringe pump, giving 1 unit per mL. It must be run through a dedicated line or a one-way valve with the substrate fluid so that insulin and glucose always enter together.

**The substrate fluid is part of the prescription.** Insulin without glucose causes hypoglycaemia, and glucose without sodium causes hyponatraemia. The JBDS recommends 0.45% sodium chloride with 5% glucose and potassium chloride (0.15% or 0.3%, i.e. 20 or 40 mmol per litre) as the default substrate, run at a rate determined by the patient's fluid needs, commonly in the region of 80–125 mL per hour for an adult. Where this premixed bag is unavailable, as is often the case in Nigerian hospitals, 5% dextrose with added potassium at a set rate, with separate 0.9% saline for resuscitation and losses, is an acceptable alternative provided sodium is monitored. Separate fluids for resuscitation and replacement of losses are prescribed in addition.

An example rate scale, modelled on the JBDS scale, is shown below. Hospitals use different scales: follow your local protocol. A "reduced" scale is used for insulin-sensitive patients (such as those on less than 24 units of insulin a day) and an "increased" scale for insulin-resistant patients (such as those on more than 100 units a day).

| Capillary glucose (mmol/L) | Standard rate (units/hour) | Reduced rate (units/hour) | Increased rate (units/hour) |
|---|---|---|---|
| Below 4.0 | 0.5 (and treat hypoglycaemia) | 0 (and treat hypoglycaemia) | 0.5 (and treat hypoglycaemia) |
| 4.1–7.0 | 1 | 0.5 | 2 |
| 7.1–9.0 | 2 | 1 | 3 |
| 9.1–11.0 | 3 | 1.5 | 4 |
| 11.1–14.0 | 4 | 2 | 5 |
| 14.1–17.0 | 5 | 2.5 | 6 |
| 17.1–20.0 | 6 | 3 | 7 |
| Above 20.0 | Seek senior advice | Seek senior advice | Seek senior advice |

Note that most scales continue a low rate of insulin even when the glucose is in the lower range in patients with type 1 diabetes, so that some insulin always runs; if glucose falls below 4 mmol/L, hypoglycaemia is treated first and the scale is reviewed.`,
        },
        {
          title: 'Monitoring and safety rules',
          content: `- Check capillary glucose hourly while on the VRII, and every 30 minutes if outside the target range or after treating hypoglycaemia.
- Check urea and electrolytes at least daily; potassium and sodium can change quickly.
- If glucose stays above 12 mmol/L on consecutive readings and is not falling, move to the next scale up (local protocols specify how many readings); if it falls repeatedly towards 4 mmol/L, move down.
- Never stop the substrate fluid while the insulin is running.
- Continue the patient's usual long-acting basal insulin.
- In type 1 diabetes, check blood ketones if glucose is above 12 mmol/L; ketones above 3 mmol/L with acidosis mean the patient is in DKA and needs the DKA protocol.
- A VRII should be reviewed daily and stopped as soon as the patient is eating; it is not a long-term treatment. Prolonged use beyond 24–48 hours often means the plan has not been revisited.`,
        },
      ],
    },
    {
      title: 'Intraoperative Management',
      content: `The anaesthetist manages glucose in theatre, but the surgical team must understand the issues because they affect operative decisions, the duration of surgery, the choice of anaesthetic technique and the handover to recovery.`,
      subsections: [
        {
          title: 'Glucose targets in theatre',
          content: `| Guideline | Target range | Comment |
|---|---|---|
| CPOC/JBDS (UK) | 6–10 mmol/L, acceptable 4–12 mmol/L | Check at least hourly during surgery in insulin-treated patients |
| ADA Standards of Care | 5.6–10.0 mmol/L (100–180 mg/dL) | Perioperative target for most patients |
| Critical care consensus after NICE-SUGAR | 7.8–10.0 mmol/L (140–180 mg/dL) | Avoid intensive control in the ICU |

Under general anaesthesia the patient cannot report the symptoms of hypoglycaemia, and beta-blockers and autonomic neuropathy mask the tachycardia and sweating that might otherwise alert the anaesthetist. Unexplained hypotension, tachycardia, or delayed emergence should prompt a glucose check. Glucose should be measured with a laboratory-calibrated meter on capillary or arterial blood; in shock, poor peripheral perfusion makes capillary readings unreliable, and an arterial or venous sample is preferred.`,
        },
        {
          title: 'Anaesthetic considerations',
          content: `- **Aspiration risk**: gastroparesis from autonomic neuropathy, and GLP-1 agonists, delay gastric emptying. Patients with symptoms may need a rapid sequence induction even when fasted.
- **Cardiovascular instability**: autonomic neuropathy causes exaggerated hypotension on induction and with neuraxial block, and blunted response to blood loss.
- **Difficult airway**: obesity, limited joint mobility and sleep apnoea.
- **Regional anaesthesia**: spinal, epidural and peripheral nerve blocks blunt the stress response, allow earlier eating and avoid many risks of general anaesthesia. Document pre-existing neuropathy before a block, so that it is not later blamed on the procedure.
- **Positioning and pressure care**: numb, ischaemic heels and bony prominences must be padded; long lithotomy or prone operations need particular care.
- **Temperature**: autonomic neuropathy impairs thermoregulation; hypothermia increases infection, bleeding and insulin resistance, so warm the patient.
- **Fluids**: balanced crystalloids (Hartmann's solution) or 0.9% saline are both acceptable for resuscitation and replacement of losses; the contribution of the lactate in Hartmann's solution to blood glucose is small. The glucose the patient needs comes from the VRII substrate fluid, which must keep running throughout.`,
        },
        {
          title: 'Surgical technique and infection prevention',
          content: `Good surgical technique matters more in diabetic patients because their tissues tolerate insult less well. Handle tissues gently, achieve haemostasis, avoid dead space, and do not close a contaminated wound under tension. Standard surgical antibiotic prophylaxis is given within 60 minutes before incision (for example cefazolin 2 g intravenously in most adults, with weight-based adjustment above 120 kg), with a repeat dose for long operations or major blood loss. Diabetes alone is not an indication to extend prophylaxis after the end of the operation: the WHO global guidelines for the prevention of surgical site infection (2016) recommend against prolonging prophylaxis postoperatively. What reduces infection is perioperative glucose control, normothermia, adequate oxygenation, appropriate skin preparation and sound technique.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Return to the Usual Regimen',
      content: `Most perioperative glucose problems occur on the ward, not in theatre. Recovery staff hand over to busy wards, the patient feels too unwell to eat, an infusion runs out or is disconnected, a sulfonylurea is restarted before the patient is eating, or nobody checks the glucose overnight. A clear written plan and regular review prevent most of these events.`,
      subsections: [
        {
          title: 'Monitoring on the ward',
          content: `- Capillary glucose hourly while on a VRII; before meals and at bedtime once eating; at least 4–6 hourly in a patient not on a VRII who is not yet eating.
- Blood ketones in type 1 diabetes, and in any patient recently on an SGLT2 inhibitor, if glucose is above 12 mmol/L or the patient is vomiting or breathless.
- Daily urea, electrolytes and creatinine while on intravenous fluids.
- Fluid balance, urine output and early warning scores.
- Daily inspection of the wound, the heels and the feet.`,
        },
        {
          title: 'Stopping the VRII safely',
          content: `The VRII is stopped when the patient is eating and drinking and the glucose is stable. The transition is a common source of error, and the sequence matters:

1. Confirm that the patient is eating a meal and that nausea and vomiting have settled.
2. Make sure the usual long-acting basal insulin has been given (it should have been continued throughout).
3. For a patient on meal-time or premixed insulin, give the subcutaneous dose with the meal, and stop the VRII 30–60 minutes later; with intermediate-acting insulin alone, overlap for about an hour.
4. For a patient on oral agents only, restart them with the first meal and stop the VRII; check glucose before the next meal.
5. Remember that insulin requirements may be different from before surgery: higher during infection, steroid therapy or immobility, and lower when appetite is poor. Review the dose daily.

The best time to make the switch is before breakfast or lunch, when staff are available to watch the glucose, not at midnight.`,
        },
        {
          title: 'Restarting oral agents',
          content: `- Metformin: restart when eating normally and when renal function is at baseline; after iodinated contrast, follow local guidance (commonly withhold for 48 hours and recheck creatinine if eGFR is below 30 or there was acute kidney injury).
- Sulfonylureas: restart only when the patient is eating reliably; reduce the dose if intake is poor.
- SGLT2 inhibitors: restart only when eating and drinking normally, well hydrated and ketones are not raised; often 24–48 hours after major surgery.
- GLP-1 agonists: restart when nausea has settled.

If glucose remains persistently above 12 mmol/L despite usual medication, a structured basal-bolus or basal-plus subcutaneous regimen is preferred to repeated reactive "sliding scale" injections of soluble insulin, which the ADA Standards discourage because they treat hyperglycaemia after it occurs rather than preventing it.`,
        },
        {
          title: 'Other postoperative concerns',
          content: `**Nutrition.** Diabetic patients need adequate calories and protein for healing; restricting diet in the name of glycaemic control is counterproductive in a catabolic postoperative patient. Enteral or parenteral feeding raises insulin requirements, and the insulin regimen must be matched to the feeding schedule. When feeding stops, insulin must be adjusted at once.

**Acute kidney injury.** Diabetic nephropathy, hypovolaemia, contrast, NSAIDs, ACE inhibitors and sepsis combine to make AKI common. Avoid NSAIDs in patients with reduced eGFR, hold ACE inhibitors and diuretics while hypovolaemic, and dose antibiotics such as gentamicin with care.

**Venous thromboembolism.** Diabetes, obesity and immobility increase risk; standard risk assessment and mechanical plus pharmacological prophylaxis apply, with early mobilisation.

**Cardiac events.** Postoperative myocardial infarction in diabetic patients is frequently painless and may present as breathlessness, hypotension, arrhythmia, confusion or unexplained hyperglycaemia. Have a low threshold for an ECG and troponin.

**Wound infection.** Inspect early and often; open and drain an infected wound promptly rather than escalating antibiotics alone.

**Discharge.** Ensure the patient understands any changed regimen, has enough supplies, knows the sick-day rules (never stop basal insulin, check glucose and ketones more often, keep drinking, seek help early) and has follow-up arranged.`,
        },
      ],
    },
    {
      title: 'Diabetic Emergencies in Surgical Patients',
      content: `The three hyperglycaemic emergencies (diabetic ketoacidosis, euglycaemic ketoacidosis and hyperosmolar hyperglycaemic state) and hypoglycaemia all occur on surgical wards, either as complications of surgery and fasting or as the presenting illness of a patient with a surgical condition. The surgeon must recognise them, start treatment and know when to involve the medical and critical care teams.`,
      subsections: [
        {
          title: 'Diabetic ketoacidosis: diagnosis',
          content: `Diabetic ketoacidosis (DKA) results from absolute or severe relative insulin deficiency with excess counter-regulatory hormones. It is commonest in type 1 diabetes but occurs in type 2 diabetes under severe stress, in ketosis-prone diabetes and with SGLT2 inhibitors. In surgical patients the common precipitants are infection, omission of insulin during fasting, the stress of surgery and corticosteroids.

| Criterion | JBDS (UK) | ADA 2024 consensus |
|---|---|---|
| Glucose | Above 11 mmol/L or known diabetes | 11.1 mmol/L (200 mg/dL) or more, or known diabetes |
| Ketones | Blood ketones 3.0 mmol/L or more, or urine ketones 2+ or more | Beta-hydroxybutyrate 3.0 mmol/L or more, or urine ketones 2+ or more |
| Acidosis | Bicarbonate below 15 mmol/L and/or venous pH below 7.3 | pH below 7.3 and/or bicarbonate below 18 mmol/L |

Clinical features are polyuria, thirst, vomiting, abdominal pain, dehydration, deep sighing (Kussmaul) respiration, the smell of ketones on the breath, drowsiness and eventually coma. Severity markers that should prompt critical care review include ketones above 6 mmol/L, bicarbonate below 5 mmol/L, pH below 7.0, potassium below 3.5 mmol/L on admission, Glasgow Coma Scale below 12, systolic BP below 90 mmHg, and an anion gap above 16.`,
        },
        {
          title: 'Diabetic ketoacidosis: treatment',
          content: `The JBDS protocol for adults is summarised below; read your local protocol and involve the diabetes team early.

1. Resuscitate: airway, breathing, circulation. If systolic BP is below 90 mmHg, give 500 mL of 0.9% sodium chloride over 10–15 minutes and repeat if needed.
2. Fluids: in the haemodynamically stable adult, 0.9% sodium chloride 1 litre over the first hour, then 1 litre over 2 hours, 1 litre over 2 hours, 1 litre over 4 hours, 1 litre over 4 hours and 1 litre over 6 hours, adjusted for age, cardiac and renal function. Be more cautious in the elderly, in heart failure and in young adults (cerebral oedema risk).
3. Insulin: fixed rate intravenous insulin infusion of 0.1 units/kg/hour of soluble insulin, based on estimated weight. Continue the patient's usual long-acting basal insulin subcutaneously.
4. Potassium: total body potassium is depleted even when the serum level is normal or high, and insulin drives potassium into cells. Add potassium chloride 40 mmol per litre of fluid if serum potassium is 3.5–5.5 mmol/L; give none if above 5.5 mmol/L; if below 3.5 mmol/L, seek senior advice because more is needed and insulin may need to wait.
5. Glucose: when glucose falls below 14 mmol/L, add 10% glucose at 125 mL/hour alongside the saline so the fixed-rate insulin can continue to clear the ketones without causing hypoglycaemia.
6. Monitor: capillary glucose and ketones hourly, venous blood gas for pH, bicarbonate and potassium at 1 hour, at 2 hours and then every 2 hours. The targets are a fall in blood ketones of at least 0.5 mmol/L per hour, a rise in bicarbonate of about 3 mmol/L per hour, and a fall in glucose of about 3 mmol/L per hour.
7. Find and treat the precipitant: examine the abdomen, feet, perineum and wounds; blood and urine cultures; chest radiograph.
8. Resolution is defined by ketones below 0.6 mmol/L and venous pH above 7.3. Convert to subcutaneous insulin when the patient is eating, overlapping with the infusion.

**Do not give bicarbonate routinely**, and do not stop the insulin because glucose has normalised: it is the ketones and acidosis, not the glucose, that define recovery.`,
        },
        {
          title: 'Euglycaemic ketoacidosis',
          content: `Euglycaemic DKA is ketoacidosis with a glucose below about 11–14 mmol/L. It is strongly associated with SGLT2 inhibitors, which lower glucose by glycosuria while the underlying insulin deficit, fasting and stress drive ketogenesis. It also occurs in pregnancy, starvation, alcohol excess and when insulin has been partly given. The danger is that a normal glucose reassures the team, the diagnosis is delayed and the patient deteriorates with vomiting, abdominal pain, breathlessness and malaise.

Measure blood ketones and a venous gas in any patient who is unwell after surgery and has taken an SGLT2 inhibitor in the preceding days, whatever the glucose. Treatment follows the DKA principles but glucose must be given from the start (10% glucose) to allow enough insulin to be given to clear the ketones.`,
        },
        {
          title: 'Hyperosmolar hyperglycaemic state',
          content: `The hyperosmolar hyperglycaemic state (HHS) occurs mainly in older people with type 2 diabetes, sometimes as the first presentation. Enough insulin is present to suppress ketogenesis, but not enough to control glucose, and a prolonged osmotic diuresis leads to profound dehydration (often 100–220 mL/kg), hyperosmolality and altered consciousness. Precipitants include infection, stroke, myocardial infarction, surgery, steroids and thiazides.

| Feature | DKA | HHS |
|---|---|---|
| Typical patient | Younger, type 1 | Older, type 2 |
| Onset | Hours to a day | Days to weeks |
| Glucose | Usually above 11 mmol/L, can be near normal | 30 mmol/L or more (JBDS); 33.3 mmol/L (600 mg/dL) or more (ADA 2024) |
| Ketones | 3.0 mmol/L or more | Below 3.0 mmol/L |
| pH and bicarbonate | pH below 7.3, bicarbonate below 15–18 | pH above 7.3, bicarbonate above 15 |
| Osmolality | Variable | 320 mOsm/kg or more (JBDS); ADA 2024 accepts effective osmolality above 300 |
| Dehydration | Moderate | Severe |
| Thrombotic risk | Raised | Very high |
| Mortality | Low with good care | Considerably higher, especially in the elderly |

Calculated osmolality is 2 x sodium + glucose + urea (all in mmol/L). The JBDS approach to HHS is to restore volume slowly and steadily with 0.9% sodium chloride, aiming for a fall in osmolality of about 3–8 mOsm/kg per hour, and to start insulin (0.05 units/kg/hour) only when the glucose stops falling with fluids alone, unless significant ketonaemia (blood ketones above 1 mmol/L) is present. Reasonable targets are a fall in glucose of about 4–6 mmol/L per hour and a fall in sodium of no more than 10 mmol/L in 24 hours; a rising sodium in the first hours is acceptable if osmolality is falling, because glucose is leaving the circulation. Rapid falls in osmolality risk cerebral oedema and osmotic demyelination. Patients need prophylactic low molecular weight heparin unless contraindicated, careful foot protection (they are often elderly, dehydrated and immobile) and close attention to potassium.`,
        },
        {
          title: 'Hypoglycaemia',
          content: `Hypoglycaemia is a capillary glucose below 4.0 mmol/L in a treated diabetic patient. In surgical patients the causes are fasting after insulin or a sulfonylurea, an insulin infusion without glucose, reduced appetite after surgery, renal impairment, sepsis, liver failure and errors in insulin prescribing (such as confusing "u" for units with a zero).

Symptoms are adrenergic (sweating, tremor, palpitations, hunger, anxiety) and neuroglycopenic (confusion, odd behaviour, slurred speech, seizures, focal signs mimicking stroke, coma). Elderly patients, those with long-standing diabetes, those on beta-blockers and those under anaesthesia may have none of the warning symptoms.

| Patient state | Treatment (adult) |
|---|---|
| Conscious, able to swallow | 15–20 g fast-acting carbohydrate (e.g. about 150–200 mL of a sugary drink, or 4–5 glucose tablets); recheck in 10–15 minutes; repeat up to three times |
| Conscious but nil by mouth, or confused and uncooperative | Intravenous 10% glucose 150–200 mL over 15 minutes (or 20% glucose 75–100 mL) |
| Unconscious, seizing or very aggressive | Airway care; intravenous 10% glucose 150–200 mL over 15 minutes, or 20% glucose 75–100 mL; if no IV access, glucagon 1 mg intramuscularly |

Once glucose is above 4 mmol/L, give a longer-acting carbohydrate if the patient can eat, or continue a glucose infusion if not. Do not omit the next insulin dose in type 1 diabetes; review and reduce it instead. Glucagon is less effective in sulfonylurea-induced hypoglycaemia and in starvation or liver disease, because it depends on hepatic glycogen. Hypoglycaemia caused by a long-acting sulfonylurea needs an infusion of 10% glucose and observation for at least 24 hours. Avoid 50% glucose where possible: it is highly irritant and causes thrombophlebitis and tissue necrosis if it extravasates.`,
        },
      ],
    },
    {
      title: 'Emergency Surgery in the Uncontrolled Diabetic',
      content: `Emergency surgery offers no time for optimisation, and the diabetic patient often arrives dehydrated, hyperglycaemic and septic. The principles are to resuscitate and correct the metabolic state in parallel with preparing for surgery, to avoid delaying source control in sepsis, and to recognise when the "surgical" presentation is in fact a manifestation of ketoacidosis.`,
      subsections: [
        {
          title: 'Abdominal pain: DKA or surgical abdomen?',
          content: `Abdominal pain, vomiting, tenderness and a raised white cell count and amylase are common in DKA, especially in young patients with severe acidosis. This "pseudoperitonitis" usually settles within hours of fluids and insulin. On the other hand, DKA is often precipitated by a genuine surgical condition such as appendicitis, cholecystitis or perforation.

Practical approach:

1. Start DKA treatment at once; do not take the patient to theatre in severe acidosis unless there is a clear surgical catastrophe.
2. Re-examine the abdomen after 4–6 hours of treatment. Pain and tenderness that resolve as the acidosis improves are metabolic; persisting or localising signs point to a surgical cause.
3. Use imaging liberally: ultrasound, erect chest radiograph for free gas, and CT if available.
4. A raised amylase is common in DKA and does not by itself establish pancreatitis; lipase and imaging help.
5. Look especially for features that do not fit DKA: abdominal pain in an older patient, pain that preceded the vomiting, pain out of proportion to the acidosis, and mild acidosis with severe pain.`,
        },
        {
          title: 'Resuscitation before emergency surgery',
          content: `- Large-bore intravenous access; send glucose, ketones, venous gas, electrolytes, creatinine, lactate, full blood count, cultures and group and save.
- Fluid resuscitation guided by clinical response and urine output.
- Start a VRII (or a fixed rate infusion if the patient is in DKA) and a glucose-containing substrate once glucose is falling.
- Correct potassium before induction: severe hypokalaemia increases the risk of arrhythmia under anaesthesia.
- Give empirical intravenous antibiotics early in sepsis, within an hour of recognition.
- Aim to get the patient to theatre in a better state, but recognise that in some conditions the source of sepsis is driving the metabolic crisis, and only surgery will reverse it.

There is no fixed glucose or pH below which emergency surgery is forbidden. The decision is a balance between the risk of operating on an unresuscitated acidotic patient and the risk of delaying source control; it should be made jointly by senior surgeon and anaesthetist.`,
        },
        {
          title: 'Conditions where source control cannot wait',
          content: `| Condition | Clues | Surgical priority |
|---|---|---|
| Necrotising fasciitis, including Fournier gangrene | Pain out of proportion, rapidly spreading erythema, skin necrosis, crepitus, systemic toxicity | Radical debridement within hours; return to theatre in 24–48 hours |
| Wet gangrene or deep abscess of the diabetic foot | Swollen, fluctuant, foul-smelling foot; gas on radiograph | Urgent incision, drainage and debridement, or guillotine amputation |
| Perforated viscus | Peritonitis, free gas | Laparotomy after brief resuscitation |
| Emphysematous cholecystitis | Severe sepsis, gas in gallbladder wall on imaging | Early cholecystectomy or percutaneous drainage |
| Emphysematous pyelonephritis | Septic shock, gas in kidney on imaging | Drainage or nephrectomy depending on extent |
| Large carbuncle or neck abscess | Multiple sinuses, systemic upset | Incision, drainage and debridement |

In these conditions the hyperglycaemia and acidosis will not resolve until the septic focus is removed. Resuscitate for a matter of hours, not days.`,
        },
      ],
    },
    {
      title: 'The Diabetic Foot in Surgical Practice',
      content: `The diabetic foot is the commonest reason for a diabetic patient to be admitted under a general surgeon in Nigeria, and the commonest cause of non-traumatic major amputation. It is covered in depth in its own CME article; here we focus on the principles that link it to perioperative diabetes care. The pathophysiology rests on three interacting processes: neuropathy (sensory loss so trauma is unnoticed, motor loss causing deformity and high-pressure areas, autonomic loss causing dry cracked skin), peripheral arterial disease (which limits healing and antibiotic delivery) and immunopathy (which allows infection to spread rapidly along tendon sheaths and fascial planes).`,
      subsections: [
        {
          title: 'Classification systems',
          content: `| Grade | Wagner classification |
|---|---|
| 0 | Intact skin, high-risk foot (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or joint sepsis |
| 4 | Localised gangrene (forefoot or heel) |
| 5 | Gangrene of the whole foot |

The Wagner system is simple and widely used in Nigeria, but it does not separately record ischaemia or infection. The University of Texas system grades depth (0–3) and stages the presence of infection and ischaemia (A–D). The SINBAD score (site, ischaemia, neuropathy, bacterial infection, area, depth) is recommended by the International Working Group on the Diabetic Foot (IWGDF) for communication between clinicians. Infection severity is graded by the IWGDF/IDSA classification:

| IWGDF/IDSA grade | Clinical description |
|---|---|
| 1 (uninfected) | No signs of infection |
| 2 (mild) | Local infection of skin and subcutaneous tissue only; erythema more than 0.5 cm and up to 2 cm around the wound |
| 3 (moderate) | Erythema more than 2 cm, or deeper tissues (abscess, osteomyelitis, septic arthritis, fasciitis), no systemic signs |
| 4 (severe) | Any foot infection with systemic inflammatory response (two or more of: temperature above 38 or below 36 degrees Celsius, heart rate above 90, respiratory rate above 20 or PaCO2 below 4.3 kPa, white cell count above 12 or below 4 x 10 to the 9 per litre) |

Add "O" to grade 3 or 4 when osteomyelitis is present.`,
        },
        {
          title: 'Assessment of the infected foot',
          content: `- Systemic state: sepsis, glucose, ketones, renal function.
- Local examination after removing dressings: extent of erythema, fluctuance, crepitus, necrosis, exposed bone. A positive probe-to-bone test in an infected ulcer strongly suggests osteomyelitis.
- Perfusion: pulses, capillary refill, Doppler signals, ankle brachial index (often falsely high from medial calcification), toe pressures where available. Absence of palpable pulses in a foot that needs surgery should prompt vascular assessment.
- Plain radiograph of the foot: gas in soft tissues, foreign bodies, bone destruction (osteomyelitis may take 2–3 weeks to appear) and Charcot changes.
- Deep tissue or bone specimens for culture taken at debridement, not superficial swabs, which grow colonisers.`,
        },
        {
          title: 'Surgical management principles',
          content: `1. Treat sepsis and the metabolic state together; do not wait for normoglycaemia before draining pus.
2. Deep space infection, abscess, wet gangrene and necrotising infection need urgent surgical drainage and debridement. Incisions follow the compartments of the foot and should be long enough to drain the whole collection.
3. Remove all necrotic tissue and infected bone; send deep specimens.
4. In a septic patient with a non-salvageable foot, a guillotine (open) amputation at the ankle or below the knee controls sepsis rapidly, and the definitive amputation is performed days later when the patient is stable.
5. Assess perfusion: an ischaemic foot needs revascularisation where possible, or the level of amputation must be chosen where tissue will heal.
6. Choose antibiotics according to severity and local resistance patterns, starting broad spectrum intravenously for severe infection and narrowing on culture results. Antibiotics do not replace drainage.
7. After source control, offload the wound, optimise nutrition and glucose, and plan wound closure: secondary healing, delayed primary closure, skin grafting, local flaps or negative pressure wound therapy.
8. Dry, stable gangrene of a toe in a non-septic patient may be allowed to demarcate rather than operated on urgently, provided ischaemia has been assessed.

The goal is to save life first, limb second and function third. A multidisciplinary team of surgeon, physician, nurse, orthotist and physiotherapist reduces amputation rates and should exist in every teaching hospital.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `General principles apply to all patients with diabetes, but some groups have specific needs. In each, the cost of error is high and specialist teams should be involved early.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `Most children with diabetes have type 1 diabetes, although type 2 is increasing in obese adolescents. Paediatric guidance (International Society for Pediatric and Adolescent Diabetes, ISPAD 2022, and national paediatric guidelines) emphasises:

- Surgery in a centre with paediatric diabetes support, first on the morning list.
- Never omitting basal insulin; children have small glycogen reserves and develop both hypoglycaemia and ketosis faster than adults.
- Intravenous insulin with a glucose-containing fluid for all but the shortest procedures; dextrose-saline solutions with potassium according to weight-based maintenance requirements.
- Hourly glucose and regular ketone checks.
- Particular caution with fluids in DKA in children, because cerebral oedema is the main cause of death; paediatric DKA uses slower, carefully calculated fluid replacement and lower insulin rates (0.05–0.1 units/kg/hour), and follows a paediatric protocol, not the adult one.`,
        },
        {
          title: 'Pregnancy and caesarean section',
          content: `Pregnant women with pre-existing or gestational diabetes who need surgery, most often caesarean section, require obstetric, anaesthetic and diabetes input. The NICE guideline on diabetes in pregnancy (NG3) recommends keeping capillary glucose between 4 and 7 mmol/L during labour and birth, with intravenous dextrose and insulin if this is not achieved. Key points:

- Antenatal corticosteroids for fetal lung maturity cause marked hyperglycaemia for several days; insulin doses must be increased in advance.
- DKA in pregnancy can occur at lower glucose levels and carries high fetal mortality.
- After delivery of the placenta, insulin resistance falls abruptly; women with gestational diabetes usually stop insulin at once, and women with pre-existing diabetes return to pre-pregnancy doses or less, with a high risk of hypoglycaemia if the pregnancy doses are continued.
- The neonate is at risk of hypoglycaemia and should be fed early and have glucose monitored.
- Women with gestational diabetes need a follow-up test for persisting diabetes, since many later develop type 2 diabetes.`,
        },
        {
          title: 'The elderly and frail',
          content: `Older diabetic patients have more comorbidity, more renal impairment, more cognitive impairment and less ability to recognise and report hypoglycaemia. Hypoglycaemia in this group causes falls, arrhythmia, stroke-like episodes and delirium. Glucose targets can be relaxed (for example 6–12 mmol/L), long-acting sulfonylureas avoided, and the patient's ability to manage the regimen at home assessed before discharge. HHS is commonest in this group, and the elderly diabetic presenting with confusion and dehydration should have osmolality calculated.`,
        },
        {
          title: 'Renal impairment and dialysis',
          content: `Insulin and sulfonylureas are cleared partly by the kidney, so requirements fall and hypoglycaemia is more likely as eGFR falls. Metformin is reduced when eGFR is 30–45 and stopped below 30 mL/min/1.73 m2. Hyperkalaemia is common, so potassium in the VRII substrate must be prescribed according to measured potassium rather than by default. HbA1c is unreliable in advanced chronic kidney disease, particularly with anaemia and erythropoietin therapy. Plan surgery around dialysis sessions, and avoid fluid overload.`,
        },
      ],
    },
    {
      title: 'Practice in a Resource-Limited Setting',
      content: `Guidelines written for well-resourced hospitals assume syringe drivers, premixed potassium bags, blood ketone meters and round-the-clock laboratory services. In many Nigerian hospitals, including at times our own, some of these are absent, and patients bear the cost of insulin, test strips and consumables. Safe perioperative diabetes care is still achievable if the principles are understood.`,
      subsections: [
        {
          title: 'Adapting the principles',
          content: `- **No syringe driver**: insulin can be added to a bag of 5% or 10% dextrose with potassium (the "glucose-insulin-potassium" or GIK method, as described in the Alberti regimen), for example 10 units of soluble insulin with 10 mmol of potassium chloride in 500 mL of 10% dextrose run at a set rate (classically 100 mL per hour), with the insulin in the next bag increased or reduced by about 5 units according to two-hourly glucose. These figures are an illustration; use your unit's written protocol. This has the safety advantage that insulin and glucose cannot be separated. Write the regimen clearly and use a single fixed protocol in your unit.
- **No blood ketone meter**: urine ketone strips are an acceptable substitute, recognising that they lag behind blood levels and measure acetoacetate rather than beta-hydroxybutyrate. Venous bicarbonate and anion gap also help.
- **Limited laboratory access**: prioritise potassium, which is the most dangerous electrolyte to get wrong; a single blood gas analyser on the ward or in the emergency unit is valuable.
- **Glucometer reliability**: calibrate meters, check strip expiry, and confirm unexpected readings with a laboratory sample.
- **Subcutaneous regimens**: for minor and intermediate surgery in type 2 diabetes, a carefully adjusted subcutaneous plan (half the morning premixed insulin, dextrose infusion while fasting, hourly to two-hourly glucose) is safe and avoids the hazards of an unsupervised infusion.
- **Cost**: plan the regimen with the patient's ability to buy insulin and strips in mind, and avoid discharging a patient on a regimen he cannot afford.`,
        },
        {
          title: 'Late presentation and systems of care',
          content: `Many diabetic patients in our setting present late with advanced foot sepsis, after self-medication, traditional treatment or failed outpatient care elsewhere. Their first contact with a surgeon may be with established wet gangrene and septic shock. Early aggressive source control, often by guillotine amputation, saves lives that would otherwise be lost while waiting for control of glucose.

Systems matter as much as individual skill. A written unit protocol for perioperative diabetes, a laminated VRII or GIK chart, a policy that diabetic patients are first on the list, routine HbA1c at clinic booking, foot examination of every admitted diabetic, and a named diabetes nurse or physician for surgical wards are inexpensive measures that address the commonest errors. Audit of hypoglycaemia and ketoacidosis episodes on surgical wards is an excellent quality improvement project for residents.`,
        },
        {
          title: 'Prognosis',
          content: `Outcomes after surgery in diabetic patients depend far more on the end-organ complications and on the quality of perioperative care than on the diagnosis of diabetes itself. Well-controlled patients without significant cardiovascular or renal disease having elective surgery do almost as well as non-diabetic patients. Poor preoperative control, insulin-treated diabetes, chronic kidney disease, coronary disease and emergency surgery all add risk. Patients who have a major amputation for diabetic foot disease have a high mortality in the following years, reflecting their generalised vascular disease, and they need secondary cardiovascular prevention as well as rehabilitation and care of the remaining foot.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Surgery and fasting destabilise diabetes through the stress response (catecholamines, cortisol, glucagon, growth hormone, cytokines) and through interruption of the usual meal and medication routine.`,
    `Basal insulin is a physiological need: never omit it in type 1 diabetes, even when the patient is nil by mouth; reduce it by about 20% instead.`,
    `Assess glycaemic control (HbA1c), end-organ complications (heart, kidney, nerves, eyes, feet), airway and functional capacity before elective surgery.`,
    `An HbA1c above 69 mmol/mol (8.5%) is a common threshold for referral for optimisation before elective surgery, but emergency and cancer surgery must not be delayed for it.`,
    `Put the diabetic patient first on the morning list, use modern fasting times, and decide in advance whether a variable rate insulin infusion is needed (more than one missed meal, poor control, type 1 diabetes with major surgery).`,
    `Omit sulfonylureas and meglitinides while fasting; omit SGLT2 inhibitors before surgery (UK: the day before and the day of surgery; FDA: 3–4 days) because of euglycaemic ketoacidosis.`,
    `A VRII must always run with a glucose-containing substrate fluid and appropriate potassium, with hourly glucose and daily electrolytes, and the usual long-acting basal insulin continued.`,
    `Target perioperative glucose roughly 6–10 mmol/L (acceptable 4–12); NICE-SUGAR showed intensive control increases mortality through hypoglycaemia.`,
    `DKA is treated with fluids, a fixed rate insulin infusion of 0.1 units/kg/hour, potassium, glucose once below 14 mmol/L, and treatment of the precipitant; resolution is defined by ketones and pH, not glucose.`,
    `HHS needs slow rehydration with 0.9% saline, insulin at 0.05 units/kg/hour only when glucose stops falling with fluids, thromboprophylaxis and foot protection.`,
    `Treat hypoglycaemia (glucose below 4 mmol/L) with oral fast-acting carbohydrate if able to swallow, IV 10% or 20% glucose if not, and glucagon 1 mg IM if no IV access.`,
    `In septic diabetic emergencies (necrotising fasciitis, foot sepsis, perforation) resuscitate for hours, not days; source control reverses the metabolic crisis.`,
  ],

  examTips: [
    `When asked how to prepare a diabetic for surgery, structure your answer as assessment (type, control, complications), optimisation, a drug-by-drug day-of-surgery plan, intraoperative glucose management, and postoperative transition; examiners reward a structure.`,
    `Always state the substrate fluid and potassium when you describe an insulin infusion; "start a sliding scale" without glucose is a classic failing answer.`,
    `Know the diagnostic criteria for DKA and HHS in numbers, and the difference between a fixed rate insulin infusion (DKA) and a variable rate infusion (perioperative care).`,
    `In a vignette with abdominal pain and DKA, the expected answer is to treat the DKA and re-examine; but do not miss the older patient whose pain preceded the vomiting.`,
    `Mention euglycaemic DKA whenever an SGLT2 inhibitor appears in a question; a normal glucose is the trap.`,
    `In viva questions on the diabetic foot, classify (Wagner, Texas or IWGDF/IDSA), state the triad of neuropathy, ischaemia and infection, and give the priorities "life, limb, function".`,
    `Be ready to explain why tight glucose control is not the goal: quote NICE-SUGAR and its finding of increased mortality with intensive control.`,
  ],

  clinicalPearls: [
    `Unexplained deterioration of glucose control in a diabetic patient is infection until proven otherwise: look at the feet, perineum, urine and wound.`,
    `Ask the patient to bring the actual insulin pen or vial to the clinic; patients often cannot name the preparation, and premixed and basal insulins need very different instructions.`,
    `The prayer sign (inability to oppose the palms) warns of limited joint mobility and possible difficult laryngoscopy.`,
    `A person with type 1 diabetes who "refuses to eat" after surgery still needs basal insulin and a glucose source; stopping all insulin is how postoperative DKA starts.`,
    `Glibenclamide hypoglycaemia in an elderly patient with renal impairment can recur for more than a day; admit, infuse 10% glucose and keep checking.`,
    `A postoperative patient on an SGLT2 inhibitor who is breathless, vomiting and acidotic with a glucose of 9 mmol/L has euglycaemic DKA until ketones prove otherwise.`,
    `Pressure ulcers on numb heels can be acquired in a single long operation; pad the heels of every diabetic patient on the table.`,
    `In emergency foot sepsis, a quick guillotine amputation in a shocked patient often achieves what days of insulin and antibiotics cannot.`,
  ],

  commonMistakes: [
    `Omitting all insulin in a fasting type 1 diabetic patient, leading to ketoacidosis within hours.`,
    `Running an insulin infusion without a glucose-containing substrate fluid, or letting the dextrose run out while the insulin continues, causing hypoglycaemia.`,
    `Giving a sulfonylurea or full-dose premixed insulin to a patient who is nil by mouth.`,
    `Forgetting to stop SGLT2 inhibitors before surgery, and then dismissing ketoacidosis because the glucose is normal.`,
    `Stopping the VRII without having given basal or meal-time subcutaneous insulin first, causing rebound hyperglycaemia and ketosis.`,
    `Cancelling or delaying emergency surgery for foot sepsis or necrotising fasciitis "until the sugar is controlled".`,
    `Neglecting potassium during insulin therapy, especially in DKA, leading to life-threatening hypokalaemia.`,
    `Using reactive sliding-scale subcutaneous soluble insulin as the only treatment for days, instead of a structured basal-bolus regimen.`,
    `Taking a superficial wound swab instead of deep tissue or bone for culture in an infected diabetic foot.`,
  ],

  references: [
    `Centre for Perioperative Care (CPOC). Guideline for Perioperative Care for People with Diabetes Mellitus Undergoing Elective and Emergency Surgery. London: CPOC; 2021.`,
    `Joint British Diabetes Societies for Inpatient Care. Management of adults with diabetes undergoing surgery and elective procedures: improving standards. JBDS-IP; 2011, revised 2016.`,
    `Joint British Diabetes Societies for Inpatient Care. The use of variable rate intravenous insulin infusion (VRII) in medical inpatients. JBDS-IP; 2014.`,
    `Joint British Diabetes Societies for Inpatient Care. The Management of Diabetic Ketoacidosis in Adults. JBDS-IP; revised 2023.`,
    `Joint British Diabetes Societies for Inpatient Care. The Management of the Hyperosmolar Hyperglycaemic State in Adults with Diabetes. JBDS-IP; 2012, updated 2022.`,
    `American Diabetes Association Professional Practice Committee. Diabetes Care in the Hospital: Standards of Care in Diabetes 2024. Diabetes Care. 2024;47(Suppl 1).`,
    `Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257–1275.`,
    `NICE-SUGAR Study Investigators. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283–1297.`,
    `Van den Berghe G, Wouters P, Weekers F, et al. Intensive insulin therapy in critically ill patients. N Engl J Med. 2001;345(19):1359–1367.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100(10):1043–1049.`,
    `International Working Group on the Diabetic Foot. IWGDF Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. Geneva: WHO; 2016 (2nd ed. 2018).`,
    `International Diabetes Federation. IDF Diabetes Atlas. 10th ed. Brussels: IDF; 2021.`,
    `Uloko AE, Musa BM, Ramalan MA, et al. Prevalence and risk factors for diabetes mellitus in Nigeria: a systematic review and meta-analysis. Diabetes Ther. 2018;9(3):1307–1316.`,
    `National Institute for Health and Care Excellence. Diabetes in pregnancy: management from preconception to the postnatal period (NG3). London: NICE; 2015, updated 2020.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American Society of Anesthesiologists Task Force. Consensus-based guidance on preoperative management of patients (adults and children) on glucagon-like peptide-1 receptor agonists. ASA; 2023.`,
    `International Society for Pediatric and Adolescent Diabetes. ISPAD Clinical Practice Consensus Guidelines 2022: management of children and adolescents with diabetes requiring surgery. Pediatr Diabetes. 2022.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old man with type 1 diabetes on insulin glargine 20 units at night and insulin aspart with meals is listed first on tomorrow morning's list for an elective inguinal hernia repair. He is expected to eat lunch. What is the most appropriate instruction for his insulin?`,
      options: [
        `Omit the glargine tonight and all insulin tomorrow morning`,
        `Take the usual glargine dose and the usual breakfast aspart`,
        `Reduce tonight's glargine by about 20%, omit breakfast aspart, and check glucose on arrival`,
        `Omit glargine and start a variable rate insulin infusion at midnight`,
        `Double the glargine dose to cover the stress of surgery`,
      ],
      correctAnswer: 2,
      explanation: `Basal insulin must never be omitted in type 1 diabetes, but it is reduced by about 20% when taken the evening before surgery to reduce the risk of hypoglycaemia during the fast. Meal-time aspart is omitted because he is not eating breakfast. Omitting all insulin would cause ketoacidosis. Taking the breakfast bolus while fasting causes hypoglycaemia. A VRII is unnecessary when only one meal is missed in a well-controlled patient, and increasing basal insulin before a fast is dangerous.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old woman with type 2 diabetes on dapagliflozin and metformin underwent laparoscopic cholecystectomy yesterday. Today she is vomiting, breathless and tachypnoeic. Capillary glucose is 9.2 mmol/L, venous pH 7.18, bicarbonate 10 mmol/L and blood ketones 5.4 mmol/L. What is the diagnosis?`,
      options: [
        `Euglycaemic diabetic ketoacidosis`,
        `Metformin-associated lactic acidosis`,
        `Hyperosmolar hyperglycaemic state`,
        `Starvation ketosis after fasting`,
        `Bile leak with septic shock`,
      ],
      correctAnswer: 0,
      explanation: `Severe ketonaemia with metabolic acidosis and a glucose below 11 mmol/L in a patient taking an SGLT2 inhibitor is euglycaemic DKA. Metformin lactic acidosis would show a raised lactate rather than ketones of this level. HHS requires very high glucose and osmolality without significant ketosis. Starvation ketosis after a short fast does not cause acidosis this severe; bicarbonate usually stays above 18 mmol/L. A bile leak may coexist and should be excluded, but it does not explain the ketonaemia.`,
    },
    {
      id: 'q3',
      question: `A 65-year-old man with type 2 diabetes is to have an elective total knee replacement in three weeks. His HbA1c is 82 mmol/mol (9.7%). Home glucose readings are 10–16 mmol/L. He is otherwise well. What is the most appropriate next step?`,
      options: [
        `Proceed as planned with a VRII during surgery`,
        `Admit him the day before surgery for a sliding scale`,
        `Proceed but extend antibiotic prophylaxis for five days`,
        `Cancel the operation permanently because of the infection risk`,
        `Defer surgery and refer for optimisation of glycaemic control`,
      ],
      correctAnswer: 4,
      explanation: `His HbA1c is well above the 69 mmol/mol (8.5%) threshold, and joint replacement is elective surgery where a delay of a few months is harmless, so he should be referred for optimisation and relisted when control improves. Proceeding with a VRII treats the day of surgery but not the chronically raised infection risk. Admitting for a sliding scale the day before achieves nothing meaningful. Extended prophylaxis is not recommended. Permanent cancellation is unjustified because control can be improved.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old woman with type 2 diabetes on glibenclamide 10 mg each morning took her usual dose and then remained nil by mouth for an afternoon hysterectomy that was postponed. At 4 pm she is drowsy and sweaty with a capillary glucose of 2.1 mmol/L. Her eGFR is 35. After intravenous glucose she wakes. What is the most important further management?`,
      options: [
        `Discharge home with advice to eat a meal`,
        `Continuous 10% glucose infusion with frequent glucose monitoring for at least 24 hours`,
        `Glucagon 1 mg intramuscularly every 4 hours`,
        `Restart glibenclamide at half the dose tomorrow morning`,
        `Single further bolus of 50% glucose and recheck in the morning`,
      ],
      correctAnswer: 1,
      explanation: `Glibenclamide is long acting with renally cleared active metabolites, so with reduced eGFR hypoglycaemia is likely to recur for 24–36 hours. She needs a continuous glucose infusion and close monitoring. Discharge is unsafe. Glucagon depends on hepatic glycogen and is less effective in sulfonylurea hypoglycaemia; repeated doses are not standard. Restarting glibenclamide is inappropriate given her renal function. A single 50% bolus is irritant and gives only transient correction.`,
    },
    {
      id: 'q5',
      question: `A house officer sets up a variable rate intravenous insulin infusion for a type 1 diabetic patient after a laparotomy. Two hours later the glucose is 2.8 mmol/L. Which error most likely explains this?`,
      options: [
        `The insulin was made up as 50 units in 50 mL of saline`,
        `The patient's usual glargine was continued at 80% of the usual dose`,
        `Glucose was checked hourly with a capillary meter`,
        `The insulin infusion ran without a glucose-containing substrate fluid`,
        `Potassium chloride was added to the substrate fluid`,
      ],
      correctAnswer: 3,
      explanation: `An insulin infusion must always run with a glucose-containing substrate fluid; insulin alone in a fasting patient causes hypoglycaemia, and this is a recognised common error. Fifty units in 50 mL is the standard concentration. Continuing basal insulin at about 80% is recommended and prevents rebound ketosis. Hourly capillary monitoring is the correct practice. Potassium in the substrate is appropriate and does not lower glucose.`,
    },
    {
      id: 'q6',
      question: `A 19-year-old woman presents with 24 hours of vomiting, diffuse abdominal pain and tenderness. She has type 1 diabetes. Glucose is 28 mmol/L, ketones 6.2 mmol/L, pH 7.08, white cell count 18 x 10 to the 9 per litre and amylase mildly raised. There is no guarding or free gas. What is the most appropriate management?`,
      options: [
        `Treat the DKA with fluids and fixed rate insulin and re-examine the abdomen after several hours`,
        `Immediate diagnostic laparotomy`,
        `Laparoscopic appendicectomy once glucose is below 14 mmol/L`,
        `Treat as acute pancreatitis with nil by mouth and analgesia only`,
        `Intravenous sodium bicarbonate followed by CT scan`,
      ],
      correctAnswer: 0,
      explanation: `Abdominal pain, tenderness, leucocytosis and a raised amylase are common in severe DKA and often resolve with treatment. The correct approach is to treat the DKA and re-examine; persistent or localising signs then prompt imaging and surgery. Immediate laparotomy in severe acidosis without clear surgical signs is dangerous. Glucose alone is not the marker of readiness. Mild hyperamylasaemia does not establish pancreatitis, and omitting insulin would worsen DKA. Bicarbonate is not routine.`,
    },
    {
      id: 'q7',
      question: `In the adult DKA protocol of the Joint British Diabetes Societies, which statement about insulin is correct?`,
      options: [
        `A variable rate infusion is adjusted to keep glucose between 6 and 10 mmol/L`,
        `Insulin is stopped once glucose falls below 14 mmol/L`,
        `A fixed rate infusion of 0.1 units/kg/hour is used, with 10% glucose added when glucose falls below 14 mmol/L`,
        `Subcutaneous soluble insulin 10 units hourly is preferred`,
        `Long-acting basal insulin should be stopped until DKA resolves`,
      ],
      correctAnswer: 2,
      explanation: `DKA is treated with a fixed rate intravenous insulin infusion of 0.1 units/kg/hour so that ketones are cleared; when glucose falls below 14 mmol/L, 10% glucose is added so insulin can continue safely. A variable rate infusion titrated to glucose undertreats ketosis. Stopping insulin when glucose falls allows ketoacidosis to persist. Hourly subcutaneous soluble insulin is not the standard in adults. Basal insulin is continued to prevent rebound ketosis when the infusion stops.`,
    },
    {
      id: 'q8',
      question: `A 46-year-old man in DKA weighs 70 kg. Initial serum potassium is 3.1 mmol/L. He is about to start fluids and insulin. What is the most appropriate action regarding potassium?`,
      options: [
        `No potassium until the potassium is below 3.0 mmol/L`,
        `Add 40 mmol potassium per litre as for any DKA patient and start insulin at once`,
        `Give oral potassium only`,
        `Give potassium only if ECG changes develop`,
        `Seek senior advice: he needs more intensive potassium replacement, and insulin may need to be delayed until potassium is safer`,
      ],
      correctAnswer: 4,
      explanation: `In DKA total body potassium is depleted and insulin drives potassium into cells, so a low starting potassium predicts dangerous hypokalaemia and arrhythmia. JBDS guidance gives 40 mmol per litre when potassium is 3.5–5.5 mmol/L and advises senior review below 3.5, as more potassium, often via a central line in critical care, is needed and insulin may be held briefly. The standard 40 mmol may be insufficient. Oral potassium is too slow, and waiting for ECG changes is unsafe.`,
    },
    {
      id: 'q9',
      question: `An 80-year-old woman with type 2 diabetes is brought in confused after a week of poor intake with an infected foot ulcer. Glucose 45 mmol/L, sodium 150 mmol/L, urea 22 mmol/L, ketones 0.8 mmol/L, pH 7.36. What is the most appropriate initial treatment?`,
      options: [
        `Fixed rate insulin infusion at 0.1 units/kg/hour immediately`,
        `Rapid infusion of 0.45% saline to lower sodium quickly`,
        `Intravenous sodium bicarbonate`,
        `Intravenous 0.9% saline, starting insulin only if glucose stops falling with fluids`,
        `Immediate below-knee amputation before any fluids`,
      ],
      correctAnswer: 3,
      explanation: `This is HHS: calculated osmolality is about 367 mOsm/kg with minimal ketosis and normal pH. JBDS advises steady rehydration with 0.9% saline, starting insulin at 0.05 units/kg/hour only if glucose stops falling with fluids alone. Early high-dose insulin lowers glucose too fast and can precipitate circulatory collapse and cerebral oedema. Rapid hypotonic saline risks cerebral oedema. Bicarbonate has no role. The foot needs source control, but after resuscitation, not before fluids.`,
    },
    {
      id: 'q10',
      question: `A 62-year-old man with type 2 diabetes is on a VRII after a right hemicolectomy. On day three he is eating breakfast. He normally takes premixed insulin (30/70) twice daily. How should the VRII be discontinued?`,
      options: [
        `Stop the VRII now and give the premixed insulin at bedtime`,
        `Give his usual morning premixed insulin with breakfast and stop the VRII 30–60 minutes later`,
        `Stop the VRII and use a sliding scale of soluble insulin six hourly`,
        `Continue the VRII until the glucose has been normal for 48 hours`,
        `Stop the VRII and restart insulin only when glucose exceeds 15 mmol/L`,
      ],
      correctAnswer: 1,
      explanation: `The VRII is stopped when the patient eats, with the subcutaneous dose given with the meal and the infusion continued for 30–60 minutes to cover absorption; this prevents rebound hyperglycaemia. Stopping without subcutaneous insulin leaves a gap with no insulin. Reactive sliding-scale soluble insulin is discouraged. Continuing a VRII in an eating patient is unnecessary and risks hypoglycaemia. Waiting for glucose to rise above 15 mmol/L allows avoidable hyperglycaemia and, in insulin-deficient patients, ketosis.`,
    },
    {
      id: 'q11',
      question: `A 54-year-old man with type 2 diabetes on metformin 1 g twice daily, sitagliptin and empagliflozin is to have a laparotomy for colon cancer, with an expected fast of 2–3 days. Which preoperative drug plan is most appropriate?`,
      options: [
        `Continue all three drugs until the morning of surgery`,
        `Stop empagliflozin at least 3 days before surgery, take other drugs as usual until the day of surgery, then use a VRII`,
        `Stop all three drugs one week before surgery`,
        `Stop sitagliptin 3 days before, continue empagliflozin`,
        `Replace all three drugs with glibenclamide before surgery`,
      ],
      correctAnswer: 1,
      explanation: `Major surgery with a prolonged fast justifies the longer FDA interval for SGLT2 inhibitors (at least 3 days for empagliflozin) to reduce euglycaemic DKA risk. Metformin and sitagliptin can be taken up to surgery, after which a VRII manages glucose until eating. Continuing empagliflozin to the day of surgery is unsafe for this operation. Stopping everything a week early causes needless hyperglycaemia. Sitagliptin is safe. Switching to glibenclamide adds hypoglycaemia risk.`,
    },
    {
      id: 'q12',
      question: `A 50-year-old diabetic woman is listed for a modified radical mastectomy. She is on glimepiride each morning. She is first on the morning list and expected to eat lunch. What is the correct instruction for glimepiride on the day of surgery?`,
      options: [
        `Take it as normal with a sip of water`,
        `Take double the dose the evening before`,
        `Take it, and start a dextrose infusion at midnight`,
        `Stop it for two weeks before surgery`,
        `Omit the morning dose and restart when she is eating`,
      ],
      correctAnswer: 4,
      explanation: `Sulfonylureas stimulate insulin release regardless of food intake and cause hypoglycaemia in fasting patients, so the morning dose is omitted and the drug restarted with normal eating. Taking it as normal while fasting risks hypoglycaemia. Doubling the evening dose is dangerous. Giving the drug and covering it with dextrose is illogical when omitting it is simple. Stopping for two weeks causes needless hyperglycaemia and is not recommended.`,
    },
    {
      id: 'q13',
      question: `A 48-year-old diabetic man has a two-day history of severe perineal pain, a swollen dusky scrotum, crepitus and fever. Heart rate 124, BP 90/60 mmHg, glucose 26 mmol/L, ketones 1.5 mmol/L. What is the best management plan?`,
      options: [
        `Rapid resuscitation, broad-spectrum antibiotics, VRII, and radical surgical debridement within hours`,
        `Intravenous antibiotics and insulin for 48 hours, then debridement when glucose is controlled`,
        `Hyperbaric oxygen therapy as primary treatment`,
        `Incision and drainage under local anaesthetic in the ward`,
        `Wait for CT before any surgical intervention, however long this takes`,
      ],
      correctAnswer: 0,
      explanation: `Fournier gangrene is necrotising fasciitis, and survival depends on early radical debridement; hyperglycaemia will not resolve until the septic focus is removed. Resuscitation and antibiotics run in parallel with preparation for theatre. Delaying surgery for 48 hours of glucose control increases mortality. Hyperbaric oxygen is at most an adjunct. Ward drainage under local anaesthetic is inadequate. CT may help but must not delay surgery in an obvious clinical diagnosis with shock.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old man with type 2 diabetes for 15 years has a resting heart rate of 104 that does not change with deep breathing, and his BP falls from 140/80 lying to 110/65 standing. What is the most important perioperative implication?`,
      options: [
        `He should receive prolonged antibiotic prophylaxis`,
        `He requires a lower glucose target during surgery`,
        `He is at risk of exaggerated hypotension at induction, silent ischaemia and delayed gastric emptying`,
        `He should have the operation under general rather than regional anaesthesia`,
        `His HbA1c will be falsely low`,
      ],
      correctAnswer: 2,
      explanation: `A fixed resting tachycardia with postural hypotension indicates cardiac autonomic neuropathy. Under anaesthesia this causes exaggerated hypotension at induction and with neuraxial block, painless myocardial ischaemia, and gastroparesis with aspiration risk. Prolonged antibiotics are not indicated. A lower glucose target increases hypoglycaemia risk, which autonomic neuropathy makes harder to detect. Regional anaesthesia is not contraindicated, though hypotension must be anticipated. Autonomic neuropathy does not affect HbA1c.`,
    },
    {
      id: 'q15',
      question: `A 33-year-old woman with sickle cell disease and type 2 diabetes has an HbA1c of 45 mmol/mol (6.3%), but her home glucose readings are consistently 12–18 mmol/L. What is the best interpretation?`,
      options: [
        `Her glucose meter is faulty and her control is good`,
        `She has prediabetes only`,
        `She needs no change in treatment before surgery`,
        `HbA1c is unreliable in haemoglobinopathies and high red cell turnover; rely on the glucose profile or fructosamine`,
        `The high readings indicate stress hyperglycaemia only`,
      ],
      correctAnswer: 3,
      explanation: `HbA1c depends on red cell lifespan, and in sickle cell disease shortened survival and haemoglobin variants make it falsely low or inaccurate with some methods. When HbA1c and glucose readings disagree, the glucose profile is trusted and fructosamine may help. Assuming a faulty meter ignores the known limitation. Prediabetes does not fit glucose readings of 12–18 mmol/L. Her control is poor and needs addressing. Stress hyperglycaemia does not explain persistently high home readings.`,
    },
    {
      id: 'q16',
      question: `A 67-year-old diabetic man has a hot, swollen, foul-smelling forefoot with fluctuance over the plantar arch, erythema extending 5 cm, temperature 38.8 degrees Celsius, heart rate 112 and white cell count 19 x 10 to the 9 per litre. Radiograph shows gas in the soft tissues. What is the IWGDF/IDSA infection grade and the priority?`,
      options: [
        `Grade 2 (mild); oral antibiotics and dressings`,
        `Grade 3 (moderate); intravenous antibiotics and review in a week`,
        `Grade 1 (uninfected); offloading only`,
        `Grade 4 (severe); resuscitation and urgent surgical drainage and debridement`,
        `Grade 3 (moderate); elective amputation after glucose control`,
      ],
      correctAnswer: 3,
      explanation: `Foot infection with two or more systemic inflammatory response criteria (fever above 38 degrees, heart rate above 90, white cell count above 12) is severe, IWGDF/IDSA grade 4. A deep plantar abscess with gas needs urgent drainage and debridement alongside resuscitation and intravenous antibiotics. Mild and moderate grades do not apply because systemic signs are present. Waiting a week or until glucose is controlled allows spread along the plantar compartments and threatens the limb and life.`,
    },
    {
      id: 'q17',
      question: `A conscious, cooperative postoperative patient with type 2 diabetes who is eating has a capillary glucose of 3.2 mmol/L and feels shaky. What is the most appropriate first treatment?`,
      options: [
        `15–20 g of fast-acting oral carbohydrate, then recheck glucose in 10–15 minutes`,
        `Glucagon 1 mg intramuscularly`,
        `Intravenous 50% glucose 50 mL`,
        `Omit all further insulin for 24 hours`,
        `A slice of bread and recheck in the morning`,
      ],
      correctAnswer: 0,
      explanation: `In a conscious patient able to swallow, 15–20 g of fast-acting carbohydrate such as a sugary drink or glucose tablets is first-line, with a recheck after 10–15 minutes and repetition if still low, followed by a longer-acting carbohydrate. Glucagon and intravenous glucose are for patients who cannot swallow safely. Fifty per cent glucose is irritant and unnecessary here. Omitting all insulin risks rebound hyperglycaemia. Bread alone acts too slowly, and waiting until morning is unsafe.`,
    },
    {
      id: 'q18',
      question: `A 29-year-old woman with pre-existing type 1 diabetes has an elective caesarean section. During pregnancy she needed 90 units of insulin daily; before pregnancy she needed 40 units. What is the most important change to her insulin after delivery?`,
      options: [
        `Continue the pregnancy dose for six weeks`,
        `Reduce immediately to about her pre-pregnancy dose or less, because insulin resistance falls after delivery of the placenta`,
        `Stop all insulin because pregnancy-related insulin resistance is gone`,
        `Increase the dose to cover the stress of surgery`,
        `Switch to metformin while breastfeeding`,
      ],
      correctAnswer: 1,
      explanation: `Placental hormones cause the insulin resistance of pregnancy, which falls abruptly after delivery, so continuing pregnancy doses causes severe hypoglycaemia. Women with pre-existing type 1 diabetes return to about their pre-pregnancy dose, often less while breastfeeding. Stopping insulin entirely applies to gestational diabetes, not type 1, where it would cause ketoacidosis. Increasing the dose risks hypoglycaemia. Metformin cannot replace insulin in type 1 diabetes.`,
    },
    {
      id: 'q19',
      question: `Which finding from the NICE-SUGAR trial most influences modern perioperative and critical care glucose targets?`,
      options: [
        `Intensive control to 4.5–6.0 mmol/L reduced surgical site infection`,
        `Glucose targets made no difference to any outcome`,
        `Oral agents were superior to insulin in critical illness`,
        `Hyperglycaemia above 20 mmol/L was well tolerated`,
        `Intensive control to 4.5–6.0 mmol/L increased mortality compared with a target of 10 mmol/L or less`,
      ],
      correctAnswer: 4,
      explanation: `NICE-SUGAR (2009) randomised over 6,000 critically ill adults and found higher 90-day mortality with intensive control to 4.5–6.0 mmol/L than with a conventional target of 10 mmol/L or less, with much more severe hypoglycaemia. This shaped the moderate targets of about 6–10 mmol/L now recommended. It did not show reduced infection with intensive control, did not compare oral agents, and did not suggest that marked hyperglycaemia is safe; both extremes are harmful.`,
    },
    {
      id: 'q20',
      question: `A 45-year-old man with type 2 diabetes requires an emergency laparotomy for perforated duodenal ulcer. Glucose is 19 mmol/L, ketones 1.2 mmol/L, potassium 3.8 mmol/L and he is hypotensive. What is the most appropriate approach?`,
      options: [
        `Delay surgery until glucose is below 10 mmol/L`,
        `Give subcutaneous soluble insulin 20 units and proceed to theatre`,
        `Resuscitate with fluids, start a VRII with substrate and potassium, give antibiotics, and operate after brief resuscitation`,
        `Proceed immediately to theatre without fluids to save time`,
        `Start a fixed rate DKA infusion at 0.1 units/kg/hour and operate after DKA resolves`,
      ],
      correctAnswer: 2,
      explanation: `Peritonitis from a perforation needs surgery after a short period of resuscitation; hyperglycaemia is managed with a VRII alongside fluids, potassium and antibiotics. Delaying surgery for glucose control lets sepsis progress. A large subcutaneous dose is unpredictable in a shocked patient with poor skin perfusion. Operating without resuscitation risks cardiovascular collapse at induction. He is not in DKA (ketones 1.2 mmol/L), so a fixed rate DKA infusion and waiting for resolution are inappropriate.`,
    },
    {
      id: 'q21',
      question: `A 52-year-old woman with type 2 diabetes is having an elective open cholecystectomy, a clean-contaminated operation. Which antibiotic prophylaxis plan is most appropriate?`,
      options: [
        `No prophylaxis because diabetes is not a recognised risk`,
        `Oral antibiotics for seven days after surgery`,
        `Intravenous antibiotics continued until the drain is removed`,
        `Intravenous antibiotics for five days because she is diabetic`,
        `Standard prophylaxis according to procedure guidelines, with no routine postoperative extension for diabetes`,
      ],
      correctAnswer: 4,
      explanation: `Diabetes increases infection risk, but the WHO SSI guidelines recommend against extending prophylaxis beyond the operation. Prophylaxis follows the procedure guideline, here a single intravenous dose within 60 minutes before incision, and infection risk is reduced by glucose control, normothermia and good technique. Prolonged courses for diabetes alone, or until drain removal, add resistance and adverse effects without benefit. Claiming diabetes is not a risk factor is incorrect.`,
    },
    {
      id: 'q22',
      question: `A 72-year-old man with type 2 diabetes is listed for a femoral hernia repair. During examination he cannot bring his palms flat together. What is the main significance of this sign?`,
      options: [
        `Carpal tunnel syndrome requiring decompression first`,
        `Peripheral neuropathy predicting pressure ulcers`,
        `Limited joint mobility warning of possible difficult laryngoscopy`,
        `Dupuytren contracture unrelated to anaesthesia`,
        `Early rheumatoid arthritis needing steroid cover`,
      ],
      correctAnswer: 2,
      explanation: `The prayer sign reflects limited joint mobility from collagen glycation in long-standing diabetes. The same process can stiffen the cervical spine and temporomandibular joints, so it warns the anaesthetist of possible difficult laryngoscopy. Carpal tunnel syndrome and Dupuytren contracture occur in diabetes but are not what the sign tests for perioperatively. Neuropathy is assessed with monofilament and tuning fork. Rheumatoid arthritis is not suggested by this finding alone.`,
    },
    {
      id: 'q23',
      question: `In a district hospital with no syringe pump, a type 1 diabetic boy aged 14 needs an appendicectomy and will fast for about 24 hours. Which method of insulin delivery is most appropriate?`,
      options: [
        `A glucose-insulin-potassium regimen with insulin added to the dextrose bag, adjusted to regular glucose checks`,
        `Withhold all insulin until he can eat`,
        `Intravenous bolus soluble insulin every 6 hours without glucose`,
        `Subcutaneous premixed insulin at his usual full dose while fasting`,
        `Oral glibenclamide crushed via nasogastric tube`,
      ],
      correctAnswer: 0,
      explanation: `Without a syringe pump, the glucose-insulin-potassium method adds insulin and potassium to a dextrose bag so insulin and glucose cannot be separated, with doses in each bag adjusted to glucose checks. This provides continuous insulin and substrate. Withholding insulin in type 1 diabetes causes ketoacidosis. Intravenous boluses have a half-life of minutes and without glucose cause swings and hypoglycaemia. Full-dose premixed insulin while fasting causes hypoglycaemia. Sulfonylureas are ineffective in type 1 diabetes.`,
    },
    {
      id: 'q24',
      question: `A 63-year-old man with type 2 diabetes, two days after an open aortic repair, is on a VRII. His sodium has fallen from 139 to 127 mmol/L. The only fluid prescribed with the insulin is 5% dextrose at 125 mL/hour. What is the most likely cause?`,
      options: [
        `Hyperglycaemia causing pseudohyponatraemia`,
        `Syndrome of inappropriate ADH alone, unrelated to fluids`,
        `Excess potassium supplementation`,
        `Large volumes of sodium-free substrate fluid together with postoperative ADH secretion`,
        `Insulin-induced renal sodium loss`,
      ],
      correctAnswer: 3,
      explanation: `Postoperative ADH release reduces free water excretion, and running 5% dextrose alone, which is effectively free water once glucose is metabolised, causes hyponatraemia. This is why JBDS recommends 0.45% saline with 5% glucose and potassium as the substrate, with daily sodium checks. Hyperglycaemia lowers measured sodium, but a patient on a VRII should not be markedly hyperglycaemic. ADH contributes but not in isolation from the fluid. Potassium does not lower sodium, and insulin promotes sodium retention.`,
    },
    {
      id: 'q25',
      question: `A 40-year-old Nigerian man presents with DKA precipitated by a buttock abscess, his first presentation of diabetes. After drainage and recovery he maintains good control on metformin alone for a year with no insulin. What is the most likely type of diabetes?`,
      options: [
        `Type 1 diabetes in a honeymoon phase that will never need insulin`,
        `Ketosis-prone type 2 diabetes`,
        `Maturity-onset diabetes of the young`,
        `Stress hyperglycaemia that has fully resolved`,
        `Pancreatogenic (type 3c) diabetes`,
      ],
      correctAnswer: 1,
      explanation: `Ketosis-prone type 2 diabetes is well described in people of African descent: patients present with ketoacidosis, often triggered by infection, then recover enough beta-cell function to manage without insulin. A type 1 honeymoon phase is usually brief, and type 1 eventually needs insulin. MODY rarely presents with DKA. Stress hyperglycaemia does not cause DKA or require ongoing metformin. There is no history of pancreatic disease to suggest type 3c diabetes.`,
    },
  ],
};

export default article;
