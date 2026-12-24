import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Mesenteric Ischaemia: Acute and Chronic Presentations`,

  overview: `Mesenteric ischaemia is the condition in which blood flow through the mesenteric circulation is insufficient to meet the metabolic needs of the intestine. It ranges from the slowly progressive, food-related pain of chronic mesenteric ischaemia to the catastrophic, sudden loss of the entire midgut when an embolus lodges in the superior mesenteric artery (SMA). Acute mesenteric ischaemia (AMI) is uncommon in any single surgeon's practice, yet it remains one of the most lethal abdominal emergencies: in most published series between half and three-quarters of patients die, and the main reason is not a lack of surgical technique but delay in diagnosis. The bowel has a narrow window, measured in hours, between reversible mucosal ischaemia and transmural infarction with peritonitis, sepsis and multiorgan failure.

For the final-year medical student the essential lessons are simple but must be learned well. An elderly patient, often with atrial fibrillation or known atherosclerotic disease, who has severe abdominal pain but a soft, only mildly tender abdomen has mesenteric ischaemia until proven otherwise. Blood tests, including lactate, may be normal early. A plain radiograph is usually unhelpful. Computed tomography angiography (CTA) is the diagnostic test of choice and should not be delayed by concern about the kidneys. Early recognition and early referral save lives and bowel.

For the senior resident preparing for the WACS or NPMCN Part II examinations the expectations are much broader. You must understand the anatomy and collateral pathways of the coeliac, superior mesenteric and inferior mesenteric arteries; explain the pathophysiology of ischaemia and reperfusion injury; classify AMI into its four aetiological types (arterial embolism, arterial thrombosis, non-occlusive mesenteric ischaemia and mesenteric venous thrombosis) and know how each differs in presentation, imaging and treatment; describe the steps of SMA embolectomy, the options for revascularising a thrombosed SMA, and the principles of bowel viability assessment, damage control surgery and planned second-look laparotomy; recognise and treat non-occlusive disease in the intensive care unit; manage mesenteric venous thrombosis with anticoagulation and know when to operate; and investigate and treat chronic mesenteric ischaemia with endovascular or open revascularisation. You should also be able to discuss outcomes, intestinal failure after massive resection, the ethics of futile surgery, and how all of this is adapted to a hospital where CTA may be unavailable at night, endovascular services are scarce and home parenteral nutrition is not realistic.

This lecture follows the clinical journey: definitions and epidemiology, anatomy and physiology, pathophysiology, classification, clinical features, investigation, general and specific management of each type of AMI, chronic disease, complications and prognosis, special groups, and practice in resource-limited settings such as ours. Colonic ischaemia (ischaemic colitis), neonatal necrotising enterocolitis and strangulated hernia or volvulus are related subjects covered elsewhere in the library; they appear here only where they matter for differential diagnosis.`,

  learningObjectives: [
    `Describe the arterial and venous anatomy of the gut, including the principal collateral pathways, and explain how the level of SMA occlusion determines the extent of bowel at risk.`,
    `Explain the pathophysiology of intestinal ischaemia and reperfusion injury and relate the time course of mucosal and transmural injury to the clinical picture.`,
    `Classify acute mesenteric ischaemia into embolic, thrombotic, non-occlusive and venous types, and list the risk factors, presentation and imaging findings typical of each.`,
    `Recognise the clinical features of acute mesenteric ischaemia early, including "pain out of proportion to the physical signs", and interpret lactate, D-dimer and plain radiographs correctly.`,
    `Request and interpret biphasic CT angiography and describe its findings in each type of mesenteric ischaemia.`,
    `Outline an evidence-based management algorithm for acute mesenteric ischaemia covering resuscitation, anticoagulation, revascularisation, bowel resection, damage control and second-look surgery.`,
    `Describe the operative steps of SMA embolectomy and the options for revascularisation of a thrombosed SMA, including endovascular and hybrid techniques.`,
    `Diagnose and manage non-occlusive mesenteric ischaemia and mesenteric venous thrombosis, including the role of intra-arterial vasodilators and anticoagulation.`,
    `Diagnose chronic mesenteric ischaemia with duplex ultrasound and CT angiography and compare endovascular and open revascularisation.`,
    `Adapt the diagnosis and management of mesenteric ischaemia to a resource-limited setting and discuss prognosis, intestinal failure and end-of-life decisions with patients and families.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Mesenteric ischaemia is a reduction in intestinal blood flow sufficient to cause symptoms or tissue injury. It is described by tempo (acute, chronic, or acute-on-chronic), by mechanism (occlusive or non-occlusive), by the vessel involved (arterial or venous), and by the segment of gut affected (small bowel or colon).`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Acute mesenteric ischaemia (AMI):** a sudden interruption of intestinal blood flow causing ischaemia that, if not reversed, progresses to infarction, perforation and death. It usually affects the territory of the SMA and therefore the small bowel and right colon.
- **Chronic mesenteric ischaemia (CMI):** recurrent, usually postprandial, abdominal pain with weight loss caused by gradual atherosclerotic narrowing of the mesenteric arteries, typically of two or more of the three main trunks.
- **Acute-on-chronic mesenteric ischaemia:** acute thrombosis on a pre-existing stenosis in a patient who often had unrecognised chronic symptoms. Most cases of thrombotic AMI fall into this group.
- **Non-occlusive mesenteric ischaemia (NOMI):** ischaemia caused by low flow and splanchnic vasoconstriction without a fixed occlusion of the main vessels.
- **Mesenteric venous thrombosis (MVT):** thrombosis of the superior mesenteric vein and its tributaries, with or without portal or splenic vein involvement, causing venous congestion and haemorrhagic infarction.
- **Colonic ischaemia (ischaemic colitis):** ischaemia confined to the colon, usually non-occlusive and usually self-limiting. It is the commonest form of intestinal ischaemia overall but is a different clinical entity with different management.`,
        },
        {
          title: `Why the distinction matters`,
          content: `Each mechanism demands a different treatment. An embolus needs removal; a thrombosed atherosclerotic origin needs a stent or bypass; non-occlusive ischaemia needs correction of the low-flow state and vasodilators rather than a vascular operation; and venous thrombosis is treated primarily with anticoagulation, with surgery reserved for infarcted bowel. A surgeon who simply resects dead bowel without asking why it died, and without restoring flow to the remaining gut, will see the ischaemia progress after the operation.

The guiding principle of modern management is therefore: **diagnose early, restore blood flow, remove only what is dead, and look again.**`,
        },
        {
          title: `Global epidemiology`,
          content: `AMI is uncommon but its incidence rises steeply with age, and it is probably under-diagnosed because many elderly patients die without a definitive diagnosis.

- AMI accounts for roughly one in a thousand acute hospital admissions in high-income countries, and a somewhat higher proportion of emergency laparotomies in the elderly.
- Population studies from Sweden that relied on high autopsy rates showed that AMI was more frequent than ruptured abdominal aortic aneurysm in the very elderly, underlining how often it is missed in life.
- The classical distribution of causes is arterial embolism in about 40–50% of cases, arterial thrombosis in 20–35%, NOMI in 5–20% and MVT in 5–15%. Series differ according to whether they are surgical, radiological or autopsy based, and recent series with good CT imaging report a higher proportion of thrombotic (acute-on-chronic) disease than older series.
- Mortality in most series is 50–80% for arterial AMI and NOMI, and lower (around 10–30%) for MVT. Mortality has improved modestly in centres that combine early CTA with endovascular and hybrid revascularisation.
- CMI is much less common than its underlying lesions: significant coeliac or SMA stenosis is a frequent incidental finding in the elderly, but few such patients have symptoms because of the rich collateral circulation. Symptomatic CMI affects women more often than men, and most patients are current or former smokers.`,
        },
        {
          title: `Nigerian and West African context`,
          content: `There are no reliable population-based data on mesenteric ischaemia in Nigeria or West Africa, and published local experience consists mainly of case reports and small hospital series. What follows is therefore clinical observation rather than measured incidence, and should be presented as such in examinations.

- The age structure of the population, and the lower (though rising) prevalence of atherosclerotic disease compared with high-income countries, mean that classical thrombotic AMI in the elderly is seen less often than in Europe, but it is increasingly recognised as hypertension, diabetes and smoking become commoner.
- Embolic AMI may occur in younger patients because of **rheumatic heart disease** with atrial fibrillation or mitral stenosis, **dilated or peripartum cardiomyopathy** with mural thrombus, and infective endocarditis.
- **Mesenteric venous thrombosis** is seen in young adults with risk factors such as pregnancy and the puerperium, oestrogen-containing contraceptives, intra-abdominal sepsis, dehydration and, occasionally, sickle cell disease or myeloproliferative disorders.
- Patients frequently present late, after self-medication or treatment elsewhere for presumed "ulcer", "typhoid" or "malaria", so many are first seen with established peritonitis. CT angiography is not available at all hours in many hospitals, and endovascular services are concentrated in a few centres.
- These realities shift practice towards earlier diagnostic laparotomy, open revascularisation where feasible, and frank discussion of prognosis when the whole midgut is non-viable.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Mesenteric Circulation`,
      content: `A sound knowledge of mesenteric anatomy explains the pattern of ischaemia seen at laparotomy and on CT, and is the basis of every revascularisation procedure.`,
      subsections: [
        {
          title: `The three arterial trunks`,
          content: `| Vessel | Origin | Territory (embryological gut) | Main branches |
|---|---|---|---|
| Coeliac trunk | Anterior aorta at the level of the twelfth thoracic vertebra | Foregut: distal oesophagus to second part of duodenum, liver, pancreas (part), spleen | Left gastric, common hepatic, splenic |
| Superior mesenteric artery (SMA) | Anterior aorta about 1 cm below the coeliac trunk, at the first lumbar vertebra | Midgut: second part of duodenum to the distal transverse colon | Inferior pancreaticoduodenal, middle colic, right colic, ileocolic, jejunal and ileal branches |
| Inferior mesenteric artery (IMA) | Anterior aorta at the level of the third lumbar vertebra | Hindgut: distal transverse colon to upper rectum | Left colic, sigmoid, superior rectal |

The SMA leaves the aorta at an acute angle and runs parallel to it, behind the neck of the pancreas and in front of the left renal vein and the third part of the duodenum. This oblique course, together with its large calibre, explains why emboli enter the SMA much more readily than the coeliac axis or IMA.`,
        },
        {
          title: `Collateral pathways`,
          content: `The gut is protected by extensive collaterals between the three trunks, which is why a single slowly developing occlusion is often silent and why chronic ischaemia usually requires disease in at least two vessels.

- **Coeliac to SMA:** the pancreaticoduodenal arcades (superior pancreaticoduodenal from the gastroduodenal artery to the inferior pancreaticoduodenal from the SMA). These may enlarge massively when one trunk is occluded, and may develop aneurysms when the coeliac axis is stenosed.
- **SMA to IMA:** the **marginal artery of Drummond**, running along the mesenteric border of the colon, and the **arc of Riolan** (meandering mesenteric artery), a more central connection between the middle colic and left colic arteries. A large meandering artery on angiography is a sign of significant occlusive disease in either the SMA or IMA.
- **IMA to internal iliac:** the superior rectal artery communicates with the middle and inferior rectal arteries.
- **Watershed areas:** the splenic flexure (Griffiths' point) and the rectosigmoid junction (Sudeck's point) have weaker collateral supply and are the classical sites of non-occlusive colonic ischaemia.`,
        },
        {
          title: `Venous drainage`,
          content: `The superior mesenteric vein (SMV) runs to the right of the SMA and joins the splenic vein behind the neck of the pancreas to form the portal vein. The inferior mesenteric vein usually drains into the splenic vein. Thrombosis of the SMV therefore impairs drainage of the small bowel and right colon, and may extend into the portal and splenic veins. Venous thrombosis that begins peripherally, in the small venous arcades, is more likely to cause bowel infarction than thrombosis confined to the trunk, because collateral venous drainage is lost.`,
        },
        {
          title: `Level of SMA occlusion and the bowel at risk`,
          content: `| Feature | Embolic occlusion | Thrombotic occlusion |
|---|---|---|
| Usual site | 3–10 cm beyond the SMA origin, often just distal to the middle colic artery or at a branch point | At the SMA origin (ostium), on an atherosclerotic plaque |
| Proximal jejunum | Usually spared (supplied by proximal jejunal branches) | Usually involved |
| Transverse colon | Often spared (middle colic arises proximal to the embolus) | Often involved |
| Extent of ischaemia | Distal jejunum, ileum, caecum and ascending colon | Whole midgut from the duodenojejunal flexure to the mid-transverse colon |
| Collaterals | Poor, because the occlusion is sudden | Often well developed, because the stenosis was gradual |

The sparing of the first 10–20 cm of jejunum in embolic disease is a classical operative finding and a useful clue to the mechanism.`,
        },
      ],
    },
    {
      title: `Physiology and Pathophysiology`,
      content: `The splanchnic circulation is one of the largest regional circulations in the body and is highly responsive to both metabolic demand and sympathetic tone. This responsiveness protects the brain and heart in shock but exposes the gut to ischaemia.`,
      subsections: [
        {
          title: `Normal mesenteric blood flow`,
          content: `- The splanchnic circulation as a whole (gut, liver, spleen and pancreas) receives about 20–25% of the cardiac output at rest, and gut flow rises substantially after a meal as mucosal metabolism and absorption increase (postprandial hyperaemia).
- About 70% of intestinal blood flow goes to the mucosa and submucosa, which have the highest metabolic rate and are therefore injured first.
- In the villi, arterioles and venules run in parallel and close together. Oxygen diffuses directly from the arteriole to the venule at the base of the villus (countercurrent exchange), so the villus tip is relatively hypoxic even in health and is the first part to die in ischaemia.
- Splanchnic vessels are richly supplied with alpha-adrenergic receptors and are very sensitive to angiotensin II and vasopressin. In shock, splanchnic vasoconstriction diverts blood to vital organs, and this constriction may persist after the systemic circulation has been restored, which is the basis of NOMI.
- The intestine can tolerate a considerable fall in flow because it increases oxygen extraction, but once flow falls below a critical threshold extraction cannot compensate and anaerobic metabolism begins.`,
        },
        {
          title: `The ischaemic cascade`,
          content: `1. Within minutes of severe ischaemia the mucosa becomes hypoxic, and the villus tips begin to slough.
2. Loss of the mucosal barrier allows bacteria, endotoxin and digestive enzymes to enter the bowel wall, portal blood and lymphatics.
3. Over the following hours ischaemia extends through the submucosa and muscularis. Intense smooth muscle spasm early on gives way to atony and dilatation.
4. Transmural infarction follows, usually within 6–12 hours of complete arterial occlusion, although the timing varies with collaterals. The bowel becomes oedematous, discoloured and then black, with loss of peristalsis.
5. Perforation leads to generalised peritonitis, septic shock and multiorgan failure.

The clinical correlate is crucial: in the early hours, while only the mucosa is dying, the parietal peritoneum is not irritated. The patient therefore has severe visceral pain without guarding or rebound tenderness, which is the origin of the phrase "pain out of proportion to the physical signs". By the time peritonitis is present, transmural necrosis has usually occurred.`,
        },
        {
          title: `Reperfusion injury`,
          content: `Restoring flow to ischaemic bowel is essential but not harmless. During ischaemia, ATP is broken down to hypoxanthine and xanthine dehydrogenase is converted to xanthine oxidase. On reperfusion, oxygen reacts with hypoxanthine through xanthine oxidase to generate superoxide and other reactive oxygen species. Activated neutrophils adhere to the endothelium and release proteases and further oxidants. The results are:

- increased capillary permeability, bowel wall oedema and third-space fluid loss;
- release of potassium, lactate, myoglobin-like products and inflammatory mediators into the systemic circulation, causing hypotension, acidosis, hyperkalaemia and arrhythmias at the moment of revascularisation;
- systemic inflammatory response, acute lung injury and multiorgan dysfunction;
- abdominal compartment syndrome from oedema of the bowel and mesentery.

The anaesthetist must be warned before the clamp is released or the embolus is removed so that fluid, bicarbonate, calcium and vasopressor support are ready.`,
        },
        {
          title: `Venous infarction is different`,
          content: `In mesenteric venous thrombosis arterial inflow continues while outflow is blocked. The bowel becomes congested, oedematous and haemorrhagic, fluid and blood leak into the wall, lumen and peritoneal cavity, and arterial inflow eventually falls as tissue pressure rises. The onset is usually slower, the transition between viable and non-viable bowel is less sharply defined, and haemorrhagic (bloody) peritoneal fluid is typical at laparotomy.`,
        },
      ],
    },
    {
      title: `Classification and Aetiology`,
      content: `The four types of AMI differ in patient profile, onset and treatment. The examiner will expect you to compare them in a table.`,
      subsections: [
        {
          title: `Comparison of the four types of AMI`,
          content: `| Feature | Arterial embolism | Arterial thrombosis | NOMI | Venous thrombosis |
|---|---|---|---|---|
| Approximate share | 40–50% | 20–35% | 5–20% | 5–15% |
| Source or mechanism | Cardiac thrombus (AF, recent MI, valve disease, cardiomyopathy, endocarditis), aortic plaque | Acute thrombosis on an atherosclerotic stenosis at the SMA origin | Splanchnic vasoconstriction in a low-flow state | Thrombosis of SMV and its tributaries |
| Typical patient | Elderly with AF; younger patient with rheumatic heart disease | Elderly vasculopath, smoker, often with previous postprandial pain and weight loss | Critically ill: shock, cardiac surgery, sepsis, dialysis, vasopressors | Younger; hypercoagulable state, pregnancy, contraceptive pill, portal hypertension, sepsis |
| Onset | Sudden, dramatic | Sudden on a background of chronic symptoms | Insidious, often masked by sedation | Gradual over days |
| Associated features | Other emboli (limb, brain, kidney, spleen) | Peripheral, coronary or carotid disease | Rising lactate, feed intolerance, distension in ICU | Previous DVT, family history |
| CT finding | Filling defect in SMA several centimetres from origin | Calcified stenosis and occlusion at the ostium, collaterals | Patent but narrowed, irregular SMA branches | Thrombus in SMV, thickened congested bowel |
| Main treatment | Embolectomy (open or endovascular) | Stent or bypass (endovascular, hybrid or open) | Treat cause, intra-arterial vasodilator | Anticoagulation; resection if infarcted |
| Approximate mortality | High | Highest among occlusive types | Very high | Lowest |`,
        },
        {
          title: `Risk factors for each type`,
          content: `- **Embolism:** atrial fibrillation (especially when not anticoagulated or after anticoagulation has been stopped), recent myocardial infarction with left ventricular thrombus, rheumatic mitral valve disease, dilated and peripartum cardiomyopathy, prosthetic valves, infective endocarditis, left atrial myxoma, aortic atheroma and paradoxical embolism. Iatrogenic embolism may follow cardiac catheterisation or aortic surgery. About one in five patients has had a previous embolic event.
- **Thrombosis:** advanced age, smoking, hypertension, diabetes, dyslipidaemia and chronic kidney disease; also aortic dissection extending into the SMA, vasculitis (Takayasu arteritis, polyarteritis nodosa, systemic lupus erythematosus), and trauma. Precipitants include dehydration, low cardiac output and hypercoagulability.
- **NOMI:** cardiogenic shock, cardiac surgery with cardiopulmonary bypass, septic shock, hypovolaemia, haemodialysis with large fluid shifts, high-dose alpha-agonist vasopressors, digoxin, cocaine and other vasoconstrictors, and abdominal compartment syndrome.
- **Venous thrombosis:** inherited thrombophilia (factor V Leiden, prothrombin gene mutation, protein C, protein S and antithrombin deficiency), myeloproliferative neoplasms (often with the JAK2 V617F mutation), paroxysmal nocturnal haemoglobinuria, antiphospholipid syndrome, malignancy, pregnancy and oestrogen therapy, intra-abdominal inflammation (pancreatitis, appendicitis, diverticulitis, inflammatory bowel disease), portal hypertension and recent abdominal surgery, including splenectomy and bariatric surgery. Sickle cell disease is a recognised, though uncommon, association. Up to a quarter of cases have no cause found at first presentation.`,
        },
        {
          title: `Other and rarer causes`,
          content: `- Aortic dissection with mesenteric malperfusion.
- Fibromuscular dysplasia and segmental arterial mediolysis.
- Mesenteric vasculitis, including Henoch–Schönlein purpura (IgA vasculitis) in children.
- Iatrogenic: after endovascular aneurysm repair, aortic surgery or embolisation procedures.
- Compression syndromes: median arcuate ligament compression of the coeliac axis, discussed with chronic ischaemia.
- Strangulating obstruction (volvulus, internal hernia, strangulated external hernia) causes mesenteric ischaemia by a mechanical mechanism. It is managed as intestinal obstruction and is not usually classified with primary vascular AMI, but it is an important differential diagnosis.`,
        },
      ],
    },
    {
      title: `Clinical Features of Acute Mesenteric Ischaemia`,
      content: `No single symptom, sign or blood test is diagnostic. The diagnosis rests on a high index of suspicion in the right patient followed by prompt imaging.`,
      subsections: [
        {
          title: `History`,
          content: `- **Abdominal pain** is present in most patients. In embolic AMI it is sudden, severe, poorly localised and often periumbilical. Patients may describe it as the worst pain they have ever had, and they are restless.
- **Gut emptying:** early forceful vomiting and diarrhoea are common because of intense intestinal spasm. Some patients have the classical triad of severe pain, gut emptying and a source of embolus.
- **Previous symptoms:** in thrombotic AMI, ask specifically about postprandial pain, food fear and weight loss over the preceding months. Many patients have had these symptoms investigated as peptic ulcer disease or cancer.
- **Embolic source:** palpitations, known AF, recent myocardial infarction, rheumatic heart disease, recent cardioversion or stopped anticoagulation.
- **Venous thrombosis:** vague pain over several days, anorexia, nausea, sometimes low-grade fever; history of DVT, pregnancy, contraceptive use, or family history of thrombosis.
- **NOMI:** the patient is often sedated and ventilated in the ICU, and the history is replaced by observations: unexplained distension, high gastric aspirates, feed intolerance, rising lactate or new sepsis after cardiac surgery or shock.
- **Bleeding:** passage of blood per rectum or melaena suggests mucosal sloughing and is a late sign in small bowel ischaemia, though it occurs earlier when the colon is involved.`,
        },
        {
          title: `Examination`,
          content: `- **Early:** the abdomen is soft or only mildly tender, with no guarding, despite severe pain. Bowel sounds may be hyperactive. Vital signs may be near normal.
- **Intermediate:** distension, reduced bowel sounds, rising heart rate, low-grade fever and increasing tenderness.
- **Late:** generalised peritonitis, absent bowel sounds, shock, oliguria, confusion and features of multiorgan failure. A palpable mass of oedematous bowel is occasionally felt.
- **General examination:** look for an irregularly irregular pulse, cardiac murmurs, signs of heart failure, absent peripheral pulses or other embolic events (cold leg, focal neurological signs), and features of peripheral arterial disease or cachexia.
- **Rectal examination** may reveal blood.

The elderly, the confused, those on steroids or immunosuppression, and sedated patients in the ICU may show very few signs. Confusion in an elderly patient with abdominal pain is a red flag rather than a reason to dismiss the complaint.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Features that help distinguish it from AMI |
|---|---|
| Perforated peptic ulcer | Sudden pain with early board-like rigidity; free gas under the diaphragm |
| Acute pancreatitis | Epigastric pain radiating to the back; markedly raised serum lipase or amylase; characteristic CT appearance. Note that amylase may also be moderately raised in AMI |
| Ruptured abdominal aortic aneurysm | Pain radiating to back or flank, pulsatile mass, hypotension |
| Strangulated intestinal obstruction or volvulus | Colicky pain, distension, vomiting, previous surgery or hernia; closed loop and whirl sign on CT |
| Aortic dissection | Tearing chest or back pain, pulse deficits, mediastinal widening; may coexist with mesenteric malperfusion |
| Acute cholecystitis or biliary colic | Right upper quadrant pain, Murphy's sign, ultrasound findings |
| Ischaemic colitis | Milder pain, left-sided tenderness, bloody diarrhoea within 24 hours; usually resolves with supportive care |
| Inferior myocardial infarction | Epigastric pain with ECG and troponin changes; may itself be the embolic source |
| Diabetic ketoacidosis | Abdominal pain with hyperglycaemia and ketosis; settles with treatment |
| Sickle cell abdominal crisis | Known sickle cell disease; may mimic or rarely coexist with mesenteric thrombosis |
| Gastroenteritis | A common misdiagnosis of early AMI because of vomiting and diarrhoea; pain is not usually severe or persistent |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations have two purposes: to confirm or exclude the diagnosis quickly, and to prepare the patient for surgery. Do not allow a long list of tests to delay imaging or the operating theatre.`,
      subsections: [
        {
          title: `Laboratory tests`,
          content: `| Test | Typical finding | Interpretation |
|---|---|---|
| Full blood count | Leucocytosis, often marked; haemoconcentration | Non-specific; a normal count does not exclude AMI |
| Serum lactate | Raised | Reflects systemic hypoperfusion; often normal early because the liver clears portal lactate. A normal lactate must not be used to exclude AMI. A rising lactate suggests established infarction |
| Arterial blood gas | Metabolic acidosis with raised anion gap | Usually a late finding |
| D-dimer | Raised | High sensitivity; ESVS guidance notes that a normal D-dimer makes AMI unlikely, but specificity is low |
| Serum amylase, lipase | Moderately raised in some | May mislead towards pancreatitis |
| Urea, creatinine, electrolytes | Prerenal impairment, hyperkalaemia late | Guides resuscitation and contrast use |
| Liver function tests | Raised transaminases | May indicate hepatic ischaemia or coeliac involvement |
| Coagulation profile, group and crossmatch | Baseline before anticoagulation and surgery | Essential |
| Troponin, ECG | AF, ischaemia or infarction | Identifies embolic source and cardiac risk |
| Thrombophilia screen | In suspected MVT | Take before starting heparin where possible, but never delay anticoagulation for it |

No biomarker yet in routine use (including intestinal fatty acid binding protein, which remains a research tool) is accurate enough to confirm or exclude AMI. The diagnosis is made on imaging and at operation.`,
        },
        {
          title: `Plain radiographs and ultrasound`,
          content: `- **Plain abdominal radiograph:** normal in about a quarter of patients and non-specific in most of the rest. Late signs include gasless abdomen or dilated loops, bowel wall thickening ("thumbprinting"), pneumatosis intestinalis and portal venous gas. An erect chest film may show free gas after perforation. Its main value is in excluding other diagnoses, not in confirming AMI.
- **Duplex ultrasound:** valuable in CMI but limited in the acute setting by distension, obesity and the patient's pain. It may show an occluded SMA origin, absent flow, thickened bowel or free fluid, and it can identify SMV thrombosis in skilled hands. A normal study does not exclude AMI.`,
        },
        {
          title: `CT angiography: the investigation of choice`,
          content: `Multidetector **CT angiography** with thin slices, performed in the arterial and portal venous phases (a non-contrast phase is also useful to detect intramural haemorrhage and vascular calcification), is the first-line investigation recommended by the European Society for Vascular Surgery (ESVS) and the World Society of Emergency Surgery (WSES). A meta-analysis of multidetector CT reported pooled sensitivity and specificity of about 93% and 96% respectively.

**Do not delay CTA because of renal impairment.** The risk of contrast-associated kidney injury is far smaller than the risk of missed or delayed diagnosis of AMI, and the patient will need contrast for any endovascular procedure anyway.

Findings to look for:

- **Vascular:** filling defect in the SMA (embolus, often several centimetres from the origin, sometimes with a meniscus), occlusion at the calcified SMA ostium with collaterals (thrombosis), narrowed and beaded mesenteric branches with a patent main trunk (NOMI), and thrombus in the SMV or portal vein (MVT). Look also for other emboli (spleen, kidneys) and for aortic dissection.
- **Bowel wall:** thickening (common in MVT and reperfusion), thinning ("paper-thin" wall in arterial occlusion), absent or reduced mucosal enhancement, hyperdense wall on the non-contrast phase (intramural haemorrhage), and dilatation.
- **Signs of infarction:** pneumatosis intestinalis, portal and mesenteric venous gas, free gas and free fluid. These indicate advanced disease, although pneumatosis alone can occasionally occur in benign conditions.
- **Mesentery:** stranding, oedema and fluid.

CTA also defines the anatomy needed to plan open or endovascular revascularisation and excludes many alternative diagnoses in the same examination.`,
        },
        {
          title: `Catheter angiography and other tests`,
          content: `- **Digital subtraction angiography (DSA)** is no longer the first diagnostic test, but it is used when an endovascular procedure is planned (for example aspiration embolectomy or stenting), and it remains the gold standard for NOMI, where it shows narrowing of the origins of SMA branches, alternating dilatation and narrowing ("string of sausages"), spasm of the mesenteric arcades and impaired filling of intramural vessels. The catheter can then be left in place for vasodilator infusion.
- **Diagnostic laparoscopy** has a limited role because ischaemia may be mucosal and invisible from the serosal surface, and pneumoperitoneum may further reduce splanchnic flow. It may be used in selected haemodynamically stable patients when imaging is unavailable.
- **Endoscopy** is valuable in ischaemic colitis but has little role in small bowel AMI.
- **Diagnostic laparotomy** is justified when the clinical suspicion is high and imaging is not available or the patient has peritonitis.`,
        },
      ],
    },
    {
      title: `Initial Management of Acute Mesenteric Ischaemia`,
      content: `Treatment begins the moment AMI is suspected, in parallel with investigation. The aims are to restore circulating volume, limit propagation of thrombus, treat sepsis and get the patient to definitive treatment as fast as possible.`,
      subsections: [
        {
          title: `Resuscitation and supportive care`,
          content: `1. Assess and support airway, breathing and circulation; give oxygen.
2. Insert two large-bore cannulae, a urinary catheter for hourly output and a nasogastric tube for decompression.
3. Restore volume with balanced crystalloid, guided by clinical response, urine output and lactate. Patients often need large volumes because of third-space losses.
4. Correct electrolytes and severe acidosis; treat hyperkalaemia.
5. Give **broad-spectrum intravenous antibiotics** early, covering Gram-negative and anaerobic organisms, because the mucosal barrier fails early and bacterial translocation follows. Choice depends on local policy, for example a third-generation cephalosporin with metronidazole, or piperacillin–tazobactam.
6. Provide adequate analgesia, usually intravenous opioid titrated to effect. Analgesia does not mask the diagnosis and should not be withheld.
7. **Avoid vasoconstrictors where possible.** If a vasopressor is needed after volume replacement, use the lowest effective dose; agents with strong splanchnic vasoconstrictor effects (for example vasopressin and high-dose pure alpha-agonists) are best avoided, and digoxin should be stopped.
8. Involve the anaesthetist, the critical care team and, where available, the vascular and interventional radiology services early. Plan the operation before the patient leaves CT.`,
        },
        {
          title: `Anticoagulation`,
          content: `Systemic anticoagulation with **unfractionated heparin (UFH)** should be started as soon as the diagnosis is suspected and there is no contraindication. It limits propagation of thrombus into collateral vessels, and in MVT it is the primary treatment.

- A commonly used regimen is an intravenous bolus of about 80 units/kg (often 5,000 units in an adult) followed by an infusion of about 18 units/kg per hour, adjusted to an activated partial thromboplastin time (APTT) of about 1.5–2.5 times control, according to the local nomogram. Some units use a fixed bolus and lower starting infusion; follow your hospital protocol.
- UFH is preferred to low molecular weight heparin in the acute phase because it can be stopped and reversed with protamine before and during surgery and its effect is not dependent on renal function.
- Heparin is usually continued through surgery and into the postoperative period, then converted to long-term anticoagulation where indicated (embolic AMI with AF, MVT).`,
        },
        {
          title: `Management algorithm for suspected AMI`,
          content: `1. Suspect AMI: severe abdominal pain with few signs, especially with AF, vascular disease, a hypercoagulable state or a low-flow state.
2. Resuscitate, give antibiotics and start heparin unless contraindicated.
3. Obtain urgent CTA (arterial and portal venous phases), regardless of creatinine.
4. If CTA shows arterial occlusion and **there is peritonitis or CT evidence of infarction**: go to laparotomy, ideally in a hybrid theatre. Revascularise first (open embolectomy, bypass or retrograde stenting), then assess the bowel and resect what is clearly dead. Plan a second look.
5. If CTA shows arterial occlusion **without peritonitis**: endovascular revascularisation is a reasonable first option where expertise exists (aspiration, thrombolysis, stenting). Keep a low threshold for laparotomy if the patient deteriorates, lactate rises or signs develop.
6. If CTA shows **NOMI**: treat the underlying cause, optimise cardiac output, stop vasoconstrictors where possible and consider intra-arterial vasodilator infusion. Operate only for peritonitis or infarction.
7. If CTA shows **MVT**: continue therapeutic anticoagulation and monitor closely. Operate for peritonitis or infarction; consider catheter-directed therapy for deterioration despite anticoagulation.
8. If CTA is **not available**: a patient with a strong clinical suspicion and a deteriorating course should have an exploratory laparotomy rather than waiting.
9. After any procedure: ICU care, continued anticoagulation, a planned second look within 24–48 hours when bowel viability is in doubt, and treatment of the embolic source or underlying condition.`,
        },
        {
          title: `Multidisciplinary pathways and intestinal stroke`,
          content: `Some European centres, notably in France, manage AMI through dedicated "intestinal stroke" units, by analogy with stroke and myocardial infarction pathways. Gastroenterologists, vascular and digestive surgeons, interventional radiologists and intensivists work to an agreed protocol: early CTA, immediate anticoagulation and antibiotics, oral or enteral gut decontamination in some protocols, and rapid revascularisation, with resection kept for bowel that is clearly non-viable. Published cohort data from such units report better survival and fewer resections than historical series, although these are observational studies of selected patients.

The lesson for any hospital, including ours, is organisational rather than technological: agree in advance who is called when AMI is suspected, who reports the CT out of hours, where the embolectomy catheters are kept and who can perform an open SMA exposure. A written local pathway shortens the delay that kills most patients.`,
        },
      ],
    },
    {
      title: `Operative Management of Arterial AMI`,
      content: `The order of operation matters: **restore blood flow before deciding what to resect**, because bowel that looks dusky may recover once perfused. The exception is the patient with gross faecal contamination from perforation, in whom the perforated segment may be controlled first.`,
      subsections: [
        {
          title: `Laparotomy and initial assessment`,
          content: `- Make a long midline incision. Assess the extent of ischaemia, the pattern (sparing of proximal jejunum and transverse colon suggests embolus; whole midgut involvement suggests thrombosis), the presence of perforation, and the state of the colon and stomach.
- Feel for pulsation in the root of the small bowel mesentery and in the jejunal and ileal arcades. A hand-held continuous-wave Doppler probe is a useful adjunct.
- Decide on viability of the whole midgut. When the entire small bowel and right colon are frankly necrotic in a frail patient, survival may be impossible, or would require lifelong parenteral nutrition. This situation should be discussed with the family, ideally before operation when CT predicts it, and in some cases the abdomen is closed and palliative care given.`,
        },
        {
          title: `Superior mesenteric artery embolectomy`,
          content: `1. Lift the transverse colon upwards and pull the small bowel mesentery downwards and to the right.
2. Incise the peritoneum transversely at the root of the mesentery, just below the inferior border of the pancreas. Palpate the SMA, which lies to the left of the SMV; the middle colic artery is a useful guide to the main trunk.
3. Dissect a 3–4 cm segment of the SMA and control it with vessel loops, including the proximal jejunal branches.
4. Ensure systemic heparinisation.
5. Make a transverse arteriotomy (if the artery is healthy) or a longitudinal arteriotomy (if it is diseased, as it may need a patch or bypass).
6. Pass a balloon embolectomy (Fogarty) catheter, usually 3 or 4 Fr, proximally to retrieve the embolus and restore pulsatile inflow, then gently distally into the branches. Distal passes should be done with care because the branches are small and fragile; gentle manual milking of the mesentery towards the arteriotomy also helps retrieve distal clot.
7. Flush proximally and distally with heparinised saline.
8. Close the transverse arteriotomy with interrupted fine monofilament (for example 6/0 or 7/0 polypropylene), or close a longitudinal arteriotomy with a vein patch.
9. Confirm restored pulsation in the mesenteric arcades and with Doppler; observe the bowel for 20–30 minutes, covered with warm packs, before deciding on resection.
10. Warn the anaesthetist before restoring flow because reperfusion may cause hypotension and hyperkalaemia.

If good inflow cannot be achieved, the problem is probably an underlying stenosis at the origin (that is, thrombosis rather than embolism), and a bypass or stent will be needed.`,
        },
        {
          title: `Revascularisation for acute thrombosis`,
          content: `Thrombotic AMI cannot be cured by embolectomy alone because the culprit plaque remains at the ostium.

| Option | Description | Comments |
|---|---|---|
| Endovascular stenting (percutaneous) | Femoral or brachial access, cross the occlusion, balloon-expandable stent at the ostium | First choice in many centres if no peritonitis; laparotomy still needed if bowel viability is in doubt |
| Retrograde open mesenteric stenting (ROMS) | At laparotomy, expose the SMA, puncture it and pass a wire retrogradely across the ostial lesion into the aorta, then deploy a stent | Hybrid technique; avoids a bypass graft in a contaminated field; requires imaging in theatre |
| Antegrade or retrograde bypass | Graft from the supracoeliac aorta (antegrade) or the infrarenal aorta or common iliac artery (retrograde) to the SMA beyond the occlusion | Autologous vein (great saphenous or femoral vein) is preferred when there is contamination or bowel resection; a prosthetic graft may be used in a clean field. Retrograde grafts must be configured to avoid kinking |
| Thromboendarterectomy | Open removal of the plaque at the SMA origin | Rarely used now |

The choice depends on the patient's condition, the bowel, the anatomy and the local expertise. Where endovascular services are not available, open bypass with autologous vein remains the standard.`,
        },
        {
          title: `Endovascular treatment of AMI`,
          content: `Endovascular techniques, including aspiration embolectomy, catheter-directed thrombolysis, angioplasty and stenting, have been increasingly used since the early 2000s. Observational data from registries suggest lower mortality and less bowel resection with endovascular-first strategies in selected patients, but there are no randomised trials, and the patients treated endovascularly in these series were generally less sick. Key points:

- Suitable mainly for patients without peritonitis or radiological signs of infarction.
- Thrombolysis carries a bleeding risk and is contraindicated after recent surgery, trauma or stroke.
- A laparotomy is still required if the patient fails to improve, if lactate rises, or if signs of peritonitis develop after the procedure.
- A hybrid theatre allows laparotomy, open exposure and angiography in one sitting and is ideal.`,
        },
        {
          title: `Assessment of bowel viability`,
          content: `Clinical assessment remains the standard but is imperfect, particularly in the first hours after revascularisation.

| Method | Signs of viability | Limitations |
|---|---|---|
| Colour | Pink, glistening serosa | Subjective; congested bowel may look dark but recover |
| Peristalsis | Visible contraction, response to gentle stimulation | May be absent in viable bowel early |
| Mesenteric pulsation | Palpable pulsation in arcades | Absent in NOMI despite viable bowel |
| Bleeding from cut edge | Bright red bleeding | Only assessable at the resection margin |
| Hand-held Doppler | Arterial signal on the antimesenteric border | Operator dependent |
| Fluorescein with Wood's lamp | Uniform fluorescence | Equipment rarely available; single use |
| Indocyanine green fluorescence angiography | Uniform perfusion on near-infrared camera | Promising; expensive equipment; evidence still growing |

**Principles:** resect only clearly non-viable bowel at the first operation; leave doubtful bowel for re-assessment at a second look; do not attempt an anastomosis in the presence of ongoing ischaemia, shock or doubtful margins.`,
        },
        {
          title: `Damage control and second-look surgery`,
          content: `- **Damage control laparotomy:** in the unstable patient, control contamination by resecting dead bowel and leaving the ends stapled or tied off (bowel in discontinuity), apply a temporary abdominal closure (for example a sterile Bogota bag or a negative pressure system), and return the patient to the ICU for resuscitation.
- **Planned second look within 24–48 hours:** recommended whenever viability is in doubt, after revascularisation, or when bowel has been left in discontinuity. Ischaemia may progress or demarcate; viable segments can then be anastomosed or a stoma fashioned. A planned second look should not be cancelled because the patient appears to be improving.
- **On-demand re-laparotomy** for deterioration is an alternative to planned re-look in some settings, but in AMI most guidelines favour a planned approach because clinical signs are unreliable in sedated patients.
- **Stoma or anastomosis:** an anastomosis is reasonable in a stable patient with clearly viable ends; a stoma (end jejunostomy or ileostomy, with mucous fistula) is safer in the unstable or septic patient, accepting high stoma output and nutritional challenges.
- Abdominal compartment syndrome should be anticipated; measure bladder pressure after closure of an oedematous abdomen.`,
        },
      ],
    },
    {
      title: `Non-Occlusive Mesenteric Ischaemia`,
      content: `NOMI is ischaemia in the absence of a fixed arterial or venous occlusion. It results from persistent splanchnic vasoconstriction in a patient with low cardiac output or shock, and it frequently develops in the ICU.`,
      subsections: [
        {
          title: `Pathogenesis and risk factors`,
          content: `In low-flow states the sympathetic nervous system and the renin–angiotensin system cause intense constriction of mesenteric arterioles. This protects cerebral and coronary perfusion but, if prolonged, the bowel becomes ischaemic. Vasoconstriction may continue even after the cardiac output has been restored. Reperfusion then adds further injury.

Risk factors include cardiogenic shock, cardiac surgery with cardiopulmonary bypass, sepsis, major burns, severe dehydration, haemodialysis with large ultrafiltration volumes, cardiac failure, high-dose vasopressors, digoxin, and cocaine or methamphetamine use. Patients are usually elderly, with atherosclerotic disease that further limits flow.`,
        },
        {
          title: `Diagnosis`,
          content: `- Clinical features are non-specific and frequently masked by sedation and ventilation. Clues include unexplained abdominal distension, high nasogastric aspirates, ileus, feed intolerance, gastrointestinal bleeding, unexplained fever, worsening sepsis and a rising lactate.
- **CTA** shows patent main mesenteric vessels with narrowing and irregularity of branches, poor enhancement of the bowel wall and, later, pneumatosis or portal venous gas.
- **Catheter angiography** is diagnostic and therapeutic: narrowing of the SMA branch origins, alternating dilatation and narrowing, spasm of the arcades and impaired intramural filling.
- NOMI is often a diagnosis made after occlusive disease has been excluded, which is why it is sometimes called a diagnosis of exclusion.`,
        },
        {
          title: `Treatment`,
          content: `1. Treat the underlying cause: optimise cardiac output, correct hypovolaemia, treat sepsis and arrhythmias.
2. Reduce or change vasoconstrictors where possible; stop digoxin. Inotropes that improve cardiac output (such as dobutamine) may be preferred to pure vasoconstrictors, but haemodynamic support must not be compromised.
3. **Intra-arterial vasodilator infusion** through a catheter placed in the SMA at angiography. **Papaverine** is the agent most widely described, typically infused at 30–60 mg per hour, with repeat angiography to assess response, usually continued for 24 hours or more. Prostaglandin E1 (alprostadil) has also been used. Protocols vary between centres and the evidence is observational.
4. Systemic heparin is commonly given, though evidence specific to NOMI is limited.
5. **Laparotomy** is needed for peritonitis or radiological signs of infarction. At operation the main vessels pulsate, and ischaemia may be patchy and segmental. Resect only dead bowel, and plan a second look; the vasodilator infusion can continue during and after surgery.

Mortality remains very high because of the severity of the underlying illness.`,
        },
      ],
    },
    {
      title: `Mesenteric Venous Thrombosis`,
      content: `MVT is the least common form of AMI but the one most often seen in younger patients, and the one in which non-operative treatment succeeds most often.`,
      subsections: [
        {
          title: `Clinical presentation and diagnosis`,
          content: `- Onset is usually subacute, with abdominal pain that develops over days, nausea, anorexia, diarrhoea and sometimes low-grade fever. Some cases are found incidentally on CT.
- Peritonitis indicates transmural infarction.
- **Contrast-enhanced CT in the portal venous phase** is the key investigation. It shows a filling defect in the SMV (often extending to the portal or splenic vein), an enlarged vein with an enhancing rim, thickened, oedematous small bowel with a target or halo appearance, mesenteric oedema and free fluid. Late signs are pneumatosis, absent wall enhancement and free gas.
- Look for an underlying cause: pancreatitis, appendicitis, diverticulitis, malignancy, cirrhosis or recent surgery. A thrombophilia screen and JAK2 V617F mutation analysis should be considered, ideally in consultation with a haematologist; some tests are unreliable during acute thrombosis or anticoagulation.`,
        },
        {
          title: `Management`,
          content: `1. **Immediate therapeutic anticoagulation** with UFH (or low molecular weight heparin in stable patients not expected to need surgery). This is the cornerstone of treatment and prevents thrombus propagation; many patients improve without surgery.
2. Bowel rest, nasogastric decompression, fluid resuscitation and antibiotics if there is evidence of bowel compromise.
3. Close clinical observation with serial examination and lactate; repeat CT if the patient does not improve.
4. **Laparotomy** for peritonitis, perforation or CT evidence of infarction. The bowel typically shows a congested, haemorrhagic segment with blood-stained peritoneal fluid; the boundary between viable and non-viable bowel may be indistinct. Resect only clearly infarcted bowel, continue heparin during and after operation, and perform a second look when viability is uncertain. Venous thrombectomy is rarely useful.
5. **Catheter-directed thrombolysis or thrombectomy** (transhepatic or transjugular, or via the SMA) is an option in specialised centres for patients who deteriorate despite anticoagulation and do not have peritonitis.
6. **Long-term anticoagulation:** at least 3–6 months for a provoked thrombosis with a transient cause, and indefinite anticoagulation for unprovoked thrombosis, permanent thrombophilia, myeloproliferative neoplasm or recurrence. Vitamin K antagonists or low molecular weight heparin are standard; the role of direct oral anticoagulants in splanchnic vein thrombosis is supported by growing but still limited evidence and depends on local guidance.

Outcome is better than in arterial AMI, but long-term complications include portal hypertension with varices, recurrent thrombosis and short bowel syndrome after resection.`,
        },
      ],
    },
    {
      title: `Chronic Mesenteric Ischaemia`,
      content: `CMI is a syndrome of recurrent intestinal ischaemia caused by mesenteric arterial stenosis or occlusion. It is uncommon, frequently misdiagnosed, and important because untreated patients may progress to acute thrombosis.`,
      subsections: [
        {
          title: `Pathology and clinical features`,
          content: `- **Cause:** atherosclerosis in more than 90% of cases, usually ostial and involving two or three of the main trunks; rarer causes include vasculitis (Takayasu arteritis in young women), fibromuscular dysplasia, radiation and median arcuate ligament compression.
- **Patients:** typically women in their sixties and seventies, most of them smokers, with other atherosclerotic disease.
- **Symptoms:** the classical features are **postprandial abdominal pain** ("intestinal angina"), usually beginning 15–30 minutes after eating and lasting one to several hours; **food fear** (sitophobia), with smaller meals; and **weight loss**, often marked. Nausea, vomiting, diarrhoea or early satiety may occur.
- **Signs:** cachexia and an epigastric bruit in some; evidence of peripheral, coronary or carotid disease.
- Many patients have been investigated extensively for peptic ulcer, gallstones or malignancy before the diagnosis is considered.`,
        },
        {
          title: `Investigation of CMI`,
          content: `- **Duplex ultrasound** is the screening test of choice. Peak systolic velocity in the SMA of 275 cm/s or more, or in the coeliac axis of 200 cm/s or more, indicates a stenosis of at least 70% according to widely used criteria (Moneta and colleagues). Different laboratories use slightly different thresholds, and some more recent series propose higher cut-offs; each vascular laboratory should use validated local criteria. Fasting is necessary to reduce bowel gas and avoid the normal postprandial rise in velocity.

| Duplex finding (fasting) | Usual interpretation |
|---|---|
| SMA peak systolic velocity of 275 cm/s or more | Stenosis of 70% or more (Moneta criteria) |
| Coeliac peak systolic velocity of 200 cm/s or more | Stenosis of 70% or more (Moneta criteria) |
| SMA end-diastolic velocity above about 45 cm/s | Stenosis of 50% or more (Bowersox criteria) |
| Reversed flow in the common hepatic artery | Severe coeliac stenosis or occlusion, with filling from the SMA through the pancreaticoduodenal arcades |
| No detectable flow in the proximal artery | Occlusion; confirm with CT angiography |
| Coeliac velocities that rise in expiration and fall in inspiration | Suggests median arcuate ligament compression |
- **CT angiography** confirms and characterises the lesions (site, length, calcification, collaterals) and is needed to plan treatment. Magnetic resonance angiography is an alternative but overestimates stenosis and does not show calcification.
- **Catheter angiography** is now used mainly at the time of endovascular treatment.
- **Functional tests** such as gastric or jejunal tonometry and visible light spectroscopy at endoscopy have been used in some European centres to support the diagnosis in single-vessel disease, but are not widely available.
- Exclude other causes of pain and weight loss, particularly gastric, pancreatic and colorectal cancer, with endoscopy and imaging.

The diagnosis requires both typical symptoms and a significant stenosis. An asymptomatic stenosis found incidentally does not usually need treatment, although multi-vessel disease warrants follow-up and risk factor control.`,
        },
        {
          title: `Treatment of CMI`,
          content: `- **Best medical therapy** for all: stop smoking, antiplatelet therapy, statin, control of blood pressure and diabetes. Nutritional support (enteral or parenteral) may be needed before revascularisation in severely malnourished patients, but revascularisation should not be delayed for prolonged nutritional build-up, because acute thrombosis may occur meanwhile.
- **Revascularisation** is indicated for symptomatic patients. Both the Society for Vascular Surgery (2021) and ESVS (2017) guidelines recommend endovascular treatment as first-line for most patients.
- **Endovascular:** angioplasty and stenting of the SMA (and the coeliac axis if needed), usually with balloon-expandable stents; covered stents may have better patency than bare-metal stents in some studies. Technical success is high and morbidity low, but restenosis occurs in a significant minority, so duplex surveillance is required and re-intervention is common.
- **Open surgery:** antegrade bypass from the supracoeliac aorta or retrograde bypass from the infrarenal aorta or iliac artery to the SMA (with or without coeliac reconstruction), or transaortic endarterectomy. Open repair has more early morbidity but more durable patency, and may be preferred in younger, fit patients, in long occlusions unsuitable for stenting, or after failed endovascular treatment.
- Whether one or two vessels should be revascularised is debated; most surgeons aim to revascularise at least the SMA.`,
        },
        {
          title: `Median arcuate ligament syndrome`,
          content: `Median arcuate ligament syndrome (MALS, Dunbar syndrome) is compression of the coeliac axis by the median arcuate ligament of the diaphragm, typically in young, thin women. Symptoms include postprandial epigastric pain, weight loss and an epigastric bruit that varies with respiration. Duplex shows elevated coeliac velocities that increase on expiration, and CT shows a characteristic hooked narrowing of the proximal coeliac artery. The condition is controversial because many people with radiological compression have no symptoms. Treatment, in carefully selected patients, is division of the ligament and coeliac ganglion tissue (open or laparoscopic), with coeliac reconstruction if a fixed stenosis persists. Stenting alone is ineffective because the external compression persists.`,
        },
      ],
    },
    {
      title: `Complications, Outcomes and Prognosis`,
      content: `The outcome of AMI depends mainly on the time to revascularisation, the type of AMI, the extent of infarction, and the patient's age and comorbidity.`,
      subsections: [
        {
          title: `Early complications`,
          content: `| Complication | Comment and management |
|---|---|
| Reperfusion syndrome | Hypotension, hyperkalaemia, acidosis and arrhythmia when flow is restored; anticipate and treat |
| Progression of ischaemia | Further necrosis after the first operation; detected at second look |
| Anastomotic leak | Higher risk in ischaemic, oedematous bowel; avoid anastomosis in unstable patients |
| Abdominal compartment syndrome | Monitor bladder pressure; decompress and use temporary abdominal closure |
| Sepsis and multiorgan failure | The main cause of death; source control, antibiotics, organ support |
| Bleeding | From anticoagulation or thrombolysis; balance against risk of rethrombosis |
| Recurrent embolism or graft or stent thrombosis | Long-term anticoagulation for AF; surveillance imaging |
| High-output stoma | Fluid and electrolyte loss; loperamide, proton pump inhibitor, oral rehydration solution and restriction of hypotonic fluids |
| Acute kidney injury | Hypovolaemia, sepsis, contrast; renal replacement therapy if required |`,
        },
        {
          title: `Short bowel syndrome and intestinal failure`,
          content: `AMI is one of the leading causes of short bowel syndrome in adults. Its severity depends on the length of remaining small bowel, the presence of the ileocaecal valve and colon, and the adaptive capacity of the remnant.

- As a general guide, adults with less than about 100 cm of small bowel ending in a jejunostomy, or less than about 50–60 cm in continuity with a functioning colon, are likely to need long-term parenteral nutrition, although individual variation is large.
- Measure and **record the length of remaining small bowel** at every operation; this is essential for nutritional planning.
- Management involves staged restoration of intestinal continuity where possible, fluid and electrolyte management, nutritional support, drugs that slow transit and reduce secretion, and in specialised centres intestinal growth factors (teduglutide), autologous reconstruction or intestinal transplantation.
- In settings where long-term home parenteral nutrition is not available, massive resection carries a very poor prognosis, which must be weighed in decision-making.`,
        },
        {
          title: `Prognosis`,
          content: `- Overall in-hospital mortality for AMI in most series is 50–80%, with the highest mortality in thrombotic AMI and NOMI and the lowest in MVT.
- Delay is the most important modifiable factor. Survival is markedly better when revascularisation occurs before transmural infarction and before peritonitis develops.
- Elevated lactate, shock, advanced age, renal failure and the need for extensive resection are associated with poor outcomes.
- Survivors face recurrent cardiovascular events, recurrent mesenteric ischaemia and the long-term consequences of short bowel syndrome; secondary prevention is essential.
- For CMI, revascularisation relieves symptoms in most patients and allows weight gain, but restenosis after stenting requires lifelong surveillance.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Mesenteric ischaemia is mainly a disease of the elderly, but it also occurs in children and in pregnancy, and each group raises specific issues.`,
      subsections: [
        {
          title: `The elderly`,
          content: `- The commonest group with AMI. Presentation is often atypical: confusion, vague pain, minimal tenderness, or simply "unwell". A low threshold for CTA is essential.
- Comorbidity (cardiac disease, chronic kidney disease, frailty) increases operative risk but should not by itself prevent investigation.
- When CT or laparotomy shows infarction of the entire midgut in a frail elderly patient, survival without long-term parenteral nutrition is not possible. A palliative approach, agreed with the patient (if able) and the family, may be the most humane option. These conversations should be honest, early and documented, and involve senior surgeons.`,
        },
        {
          title: `Children`,
          content: `- Primary arterial AMI is rare in children. Intestinal ischaemia in children is far more often due to midgut volvulus with malrotation, intussusception, strangulated hernia or, in neonates, necrotising enterocolitis, which are covered in other articles.
- Vascular causes include umbilical arterial catheter-related thrombosis, congenital heart disease with embolism or low cardiac output (for example after cardiac surgery), dehydration and sepsis with NOMI, IgA vasculitis, and hypercoagulable states including nephrotic syndrome.
- In sickle cell disease, mesenteric vaso-occlusion ("girdle syndrome") causes abdominal pain, ileus and distension; most episodes settle with supportive treatment, but true mesenteric infarction can occur.
- The principles of imaging, resuscitation and limited resection are the same, with extra emphasis on preserving bowel length because of the child's growth requirements.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `- Pregnancy and the puerperium are hypercoagulable states, and MVT is the commonest form of mesenteric ischaemia in this group. Arterial embolism may occur with rheumatic mitral stenosis or peripartum cardiomyopathy.
- Diagnosis is often delayed because pain, nausea and vomiting are attributed to the pregnancy. CT with contrast should not be withheld when AMI is suspected: the benefit to the mother, and therefore the fetus, outweighs the radiation risk. Ultrasound and MRI may assist in selected cases.
- Low molecular weight heparin is the anticoagulant of choice for long-term treatment in pregnancy; warfarin is avoided because it is teratogenic in the first trimester and causes fetal bleeding later. UFH is used peri-operatively and around delivery because it is easily reversed.
- Care should be shared between the surgeon, obstetrician, haematologist and anaesthetist.`,
        },
        {
          title: `Patients with HIV and other systemic disease`,
          content: `People living with HIV have a higher risk of venous and arterial thrombosis, and HIV-associated vasculopathy has been described. Systemic lupus erythematosus, antiphospholipid syndrome and Takayasu arteritis can also cause mesenteric ischaemia in young adults, especially young women. In any young patient with unexplained mesenteric ischaemia, look for vasculitis, thrombophilia and a cardiac source of embolism.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on AMI comes from centres with round-the-clock CT, hybrid theatres, interventional radiology and home parenteral nutrition. Surgeons in many Nigerian and other low- and middle-income hospitals must adapt these principles without abandoning them.`,
      subsections: [
        {
          title: `Diagnosis without round-the-clock CTA`,
          content: `- Clinical suspicion remains the foundation. A patient with AF or rheumatic heart disease and severe abdominal pain with few signs should be treated as AMI from the start.
- If CTA is available only during working hours, or the scanner is down, a strong clinical suspicion and a deteriorating patient justify early laparotomy rather than waiting for imaging. A negative laparotomy carries far less risk than a missed infarction.
- A portal venous phase contrast CT (standard abdominal CT) still shows many findings of AMI, including SMV thrombosis, bowel wall changes and often an SMA filling defect, and is better than no CT.
- Bedside duplex ultrasound, where a skilled operator is available, may show SMA occlusion or SMV thrombosis.
- Plain films and blood tests should not be used to exclude AMI.`,
        },
        {
          title: `Operative and perioperative adaptations`,
          content: `- **Open revascularisation** remains the mainstay where endovascular services are not available. Every general surgeon who operates on emergencies should know how to expose the SMA at the root of the mesentery and perform an embolectomy.
- Ensure that **Fogarty embolectomy catheters** (sizes 3 and 4 Fr), fine vascular sutures, vascular clamps and heparinised saline are available in the emergency theatre; their absence should be raised through clinical governance. Where a catheter is not available, careful milking of the embolus out through the arteriotomy may restore some flow, but early referral or call for vascular help is preferable.
- **Autologous vein** (great saphenous) should be used for bypass in a contaminated field, which also avoids the cost of prosthetic grafts.
- **Unfractionated heparin** is inexpensive and widely available; APTT monitoring may be limited, so use a standard weight-based regimen and monitor clinically for bleeding.
- **Temporary abdominal closure** can be achieved with a sterile Bogota bag made from an intravenous fluid bag, or an improvised negative-pressure dressing.
- **Second-look laparotomy** costs a theatre slot but is cheaper than a missed infarction; plan and book it.
- Intensive care beds are limited; prioritise early communication with the ICU team.`,
        },
        {
          title: `Intestinal failure and ethical decisions`,
          content: `- Long-term home parenteral nutrition is rarely available and is very expensive where it exists. Patients left with very short bowel therefore have a much poorer prognosis than in high-income settings.
- This makes **bowel preservation** even more important: revascularise first, resect conservatively, and use second-look surgery rather than generous primary resection.
- Where the whole midgut is non-viable, honest discussion of the prognosis with the family, and a palliative approach when appropriate, is part of good surgical care, not a failure of it. Decisions should involve senior surgeons and be documented.
- Cost of care is a reality for families who pay out of pocket; early involvement of social welfare services and clear explanation of likely costs and outcomes help families make informed decisions.`,
        },
        {
          title: `Prevention`,
          content: `Much mesenteric ischaemia is preventable:

- Anticoagulate patients with atrial fibrillation according to stroke risk, and do not stop anticoagulation without a clear reason and a plan.
- Treat rheumatic heart disease and its complications, and support secondary prophylaxis of rheumatic fever.
- Control vascular risk factors: smoking, hypertension, diabetes and dyslipidaemia.
- Recognise and refer patients with postprandial pain and weight loss for vascular assessment before they present with acute thrombosis.
- Avoid unnecessary vasoconstrictors and dehydration in critically ill patients and in those on dialysis.
- Provide thromboprophylaxis for high-risk surgical and obstetric patients, and counsel women with a personal or family history of thrombosis about oestrogen-containing contraception.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Acute mesenteric ischaemia is uncommon but lethal; in most series half to three-quarters of patients die, and delay in diagnosis is the main modifiable cause of death.`,
    `The four types of AMI are arterial embolism (commonest, about 40–50%), arterial thrombosis, non-occlusive mesenteric ischaemia and mesenteric venous thrombosis; each needs different treatment.`,
    `Early AMI causes severe pain with a soft, minimally tender abdomen ("pain out of proportion to the signs") because only the mucosa is ischaemic; peritonitis means transmural infarction.`,
    `Emboli lodge a few centimetres beyond the SMA origin and spare the proximal jejunum and transverse colon; thrombosis occurs at the ostium and involves the whole midgut.`,
    `A normal lactate, white cell count or plain radiograph does not exclude AMI; a normal D-dimer makes it less likely but is not specific when raised.`,
    `Biphasic CT angiography is the investigation of choice and should not be delayed because of renal impairment.`,
    `Start resuscitation, broad-spectrum antibiotics and unfractionated heparin as soon as AMI is suspected.`,
    `Revascularise before resecting, remove only clearly dead bowel, and plan a second-look laparotomy within 24–48 hours when viability is in doubt.`,
    `Thrombotic AMI needs a stent or bypass (endovascular, retrograde open mesenteric stenting or vein bypass), not embolectomy alone.`,
    `NOMI is treated by correcting the low-flow state, minimising vasoconstrictors and infusing intra-arterial vasodilators such as papaverine; operate only for infarction.`,
    `Mesenteric venous thrombosis is treated primarily with anticoagulation; laparotomy is for peritonitis or infarction, and a cause should be sought.`,
    `Chronic mesenteric ischaemia presents with postprandial pain, food fear and weight loss, usually with two-vessel disease; endovascular stenting is first-line for most patients.`,
    `Record the length of remaining small bowel at every operation; short bowel syndrome is a major long-term consequence, and its prognosis is poor where parenteral nutrition is unavailable.`,
  ],

  examTips: [
    `In a long case or viva on AMI, always state the type of AMI you suspect and why, because the treatment of embolism, thrombosis, NOMI and venous thrombosis differs.`,
    `Be ready to draw the mesenteric circulation with its collaterals (pancreaticoduodenal arcades, marginal artery, arc of Riolan) and the watershed areas at Griffiths' and Sudeck's points.`,
    `Know the operative sequence for SMA embolectomy step by step, including where to find the SMA at the root of the mesentery and the catheter sizes used.`,
    `When asked about investigations, say "CT angiography in the arterial and portal venous phases, not delayed for renal function", and explain the limitations of lactate and plain films.`,
    `For CMI, quote the triad of postprandial pain, food fear and weight loss, and the duplex criteria for significant SMA and coeliac stenosis.`,
    `Use a comparison table of the four types of AMI in written papers; examiners reward structure.`,
    `Always mention the second-look laparotomy, damage control principles and intestinal failure when discussing operative management of AMI.`,
  ],

  clinicalPearls: [
    `Any patient with atrial fibrillation and severe abdominal pain has an SMA embolus until proven otherwise, especially if the abdomen is soft.`,
    `Sudden pain with forceful vomiting or diarrhoea in an elderly patient is not "gastroenteritis" until AMI has been excluded.`,
    `At laparotomy, a healthy first loop of jejunum with ischaemic distal small bowel and right colon suggests an embolus; ischaemia starting at the duodenojejunal flexure suggests thrombosis at the SMA origin.`,
    `If embolectomy does not restore strong pulsatile inflow, there is an underlying ostial stenosis and the patient needs a stent or bypass.`,
    `Warn the anaesthetist before restoring flow: reperfusion can cause sudden hypotension, hyperkalaemia and arrhythmia.`,
    `Dusky bowel often recovers after revascularisation; wait 20–30 minutes under warm packs before resecting, and leave doubtful bowel for the second look.`,
    `Blood-stained peritoneal fluid with congested, oedematous bowel and pulsatile mesenteric arteries suggests venous thrombosis; continue heparin through the operation.`,
    `In the ventilated ICU patient after cardiac surgery, unexplained distension, feed intolerance and rising lactate should prompt consideration of NOMI.`,
  ],

  commonMistakes: [
    `Relying on a normal lactate or white cell count to exclude AMI and sending the patient home or delaying imaging.`,
    `Delaying CT angiography because of a raised creatinine, while the bowel infarcts.`,
    `Resecting ischaemic bowel without first restoring blood flow, or without identifying and treating the cause of ischaemia.`,
    `Performing an extensive primary resection of doubtful bowel instead of revascularising and planning a second look.`,
    `Treating thrombotic AMI with embolectomy alone, leaving the ostial stenosis untreated.`,
    `Forgetting to start anticoagulation in suspected AMI, or stopping heparin after resection for venous thrombosis.`,
    `Failing to record the length of remaining small bowel, making later nutritional planning impossible.`,
    `Attributing postprandial pain and weight loss to peptic ulcer disease or cancer without considering chronic mesenteric ischaemia in a smoker with vascular disease.`,
  ],

  references: [
    `Björck M, Koelemay M, Acosta S, et al. Editor's Choice – Management of the Diseases of Mesenteric Arteries and Veins: Clinical Practice Guidelines of the European Society of Vascular Surgery (ESVS). Eur J Vasc Endovasc Surg. 2017;53(4):460–510.`,
    `Bala M, Catena F, Kashuk J, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17:54.`,
    `Huber TS, Björck M, Chandra A, et al. Chronic mesenteric ischemia: clinical practice guidelines from the Society for Vascular Surgery. J Vasc Surg. 2021;73(1S):87S–115S.`,
    `Clair DG, Beach JM. Mesenteric Ischemia. N Engl J Med. 2016;374(10):959–968.`,
    `Menke J. Diagnostic accuracy of multidetector CT in acute mesenteric ischemia: systematic review and meta-analysis. Radiology. 2010;256(1):93–101.`,
    `Moneta GL, Lee RW, Yeager RA, Taylor LM, Porter JM. Mesenteric duplex scanning: a blinded prospective study. J Vasc Surg. 1993;17(1):79–86.`,
    `Bowersox JC, Zwolak RM, Walsh DB, et al. Duplex ultrasonography in the diagnosis of celiac and mesenteric artery occlusive disease. J Vasc Surg. 1991;14(6).`,
    `Acosta S. Epidemiology of mesenteric vascular disease: clinical implications. Semin Vasc Surg. 2010;23(1):4–8.`,
    `Sidawy AN, Perler BA, eds. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 72-year-old woman with known atrial fibrillation, who stopped her warfarin two weeks ago, presents three hours after the sudden onset of severe periumbilical pain with vomiting and one episode of diarrhoea. She is distressed and restless. Pulse 112/min irregularly irregular, blood pressure 150/90 mmHg. The abdomen is soft with mild diffuse tenderness and no guarding. Serum lactate is normal. What is the most appropriate next step?`,
      options: [
        `Discharge with oral analgesia and review in clinic`,
        `Admit for intravenous fluids and observation, and repeat lactate in six hours`,
        `Start heparin and arrange urgent CT angiography`,
        `Request an erect chest and supine abdominal radiograph`,
        `Arrange upper gastrointestinal endoscopy the next morning`,
      ],
      correctAnswer: 2,
      explanation: `This is a classic picture of SMA embolism: AF with interrupted anticoagulation, sudden severe pain, gut emptying and minimal signs. Lactate is often normal early and cannot exclude AMI. The correct action is resuscitation, heparin and urgent CTA. Observation with repeat lactate wastes the narrow window before transmural infarction. Plain radiographs are usually normal or non-specific early and only delay diagnosis. Endoscopy and discharge are inappropriate for a probable vascular emergency.`,
    },
    {
      id: 'q2',
      question: `At laparotomy for suspected acute mesenteric ischaemia in a 68-year-old man with atrial fibrillation, the first 15 cm of jejunum and the transverse colon are healthy, while the distal jejunum, ileum, caecum and ascending colon are dusky but not perforated. What is the most likely cause?`,
      options: [
        `Embolus lodged in the SMA beyond the origin of the middle colic artery`,
        `Thrombosis at the origin of the superior mesenteric artery`,
        `Non-occlusive mesenteric ischaemia`,
        `Superior mesenteric vein thrombosis`,
        `Occlusion of the inferior mesenteric artery`,
      ],
      correctAnswer: 0,
      explanation: `Emboli typically lodge 3–10 cm beyond the SMA origin, often just distal to the middle colic artery, so the proximal jejunum (supplied by the first jejunal branches) and transverse colon are spared. Thrombosis at the ostium usually affects the whole midgut from the duodenojejunal flexure. NOMI produces patchy, segmental ischaemia with pulsatile main vessels. Venous thrombosis causes congested, haemorrhagic bowel with bloody fluid. IMA occlusion affects the left colon, not the small bowel.`,
    },
    {
      id: 'q3',
      question: `A 65-year-old man with suspected acute mesenteric ischaemia has a serum creatinine of 220 µmol/L. The radiologist suggests postponing CT angiography until the creatinine improves with fluids. What is the most appropriate response?`,
      options: [
        `Agree and perform duplex ultrasound instead`,
        `Agree and arrange magnetic resonance angiography with gadolinium`,
        `Perform a non-contrast CT of the abdomen only`,
        `Give intravenous fluids for 24 hours and then perform CT angiography`,
        `Proceed with CT angiography now, with hydration, because delay is more dangerous than contrast`,
      ],
      correctAnswer: 4,
      explanation: `ESVS and WSES guidance is clear that CTA should not be delayed in suspected AMI because of renal function. The risk of contrast-associated kidney injury is far smaller than the mortality of delayed diagnosis, and endovascular treatment would require contrast anyway. Duplex is unreliable in the acute abdomen because of gas and pain. Non-contrast CT cannot show the vessels or mucosal enhancement. MRA takes longer, is less available and gadolinium carries its own risk in renal impairment. A 24-hour delay may cost the bowel.`,
    },
    {
      id: 'q4',
      question: `After a successful SMA embolectomy, the small bowel remains dusky in several segments after 30 minutes of observation under warm packs, although mesenteric pulsation is now strong. No segment is frankly necrotic or perforated. What is the best course of action?`,
      options: [
        `Resect all dusky bowel and perform a primary anastomosis`,
        `Close the abdomen temporarily and plan a second-look laparotomy within 24–48 hours`,
        `Close the abdomen definitively and reassess clinically`,
        `Resect the dusky bowel and fashion an end jejunostomy`,
        `Start intra-arterial papaverine and close the abdomen definitively`,
      ],
      correctAnswer: 1,
      explanation: `Bowel of doubtful viability after revascularisation should be left and re-assessed at a planned second look, because many segments recover once perfused. Resecting all dusky bowel risks unnecessary short bowel syndrome, whether with anastomosis or stoma. Definitive closure with clinical reassessment is unsafe because signs of progression are unreliable in a sedated, ventilated patient. Papaverine is used for NOMI and is not a substitute for re-inspection after embolic AMI.`,
    },
    {
      id: 'q5',
      question: `A 70-year-old smoker presents with 24 hours of severe abdominal pain. For six months he has had pain 20 minutes after meals, has been eating less and has lost 12 kg. CT angiography shows a calcified occlusion at the origin of the SMA with collateral vessels, and a stenosis of the coeliac axis. There is no peritonitis and no pneumatosis. What is the most appropriate definitive treatment, where expertise is available?`,
      options: [
        `SMA embolectomy with a Fogarty catheter alone`,
        `Systemic anticoagulation alone`,
        `Intra-arterial papaverine infusion`,
        `Endovascular recanalisation and stenting of the SMA, with laparotomy if bowel viability is in doubt`,
        `Laparoscopic division of the median arcuate ligament`,
      ],
      correctAnswer: 3,
      explanation: `This is acute-on-chronic thrombotic AMI: preceding intestinal angina and weight loss with an ostial calcified occlusion. Without peritonitis, endovascular stenting is a recommended first option, with laparotomy if the patient deteriorates or viability is uncertain. Embolectomy alone fails because the ostial plaque remains. Anticoagulation alone does not restore flow through an occluded artery. Papaverine is for NOMI. Median arcuate ligament release treats extrinsic coeliac compression, not atherosclerotic SMA occlusion.`,
    },
    {
      id: 'q6',
      question: `A 64-year-old man is ventilated in the ICU two days after coronary artery bypass grafting, requiring noradrenaline and dobutamine for low cardiac output. He develops abdominal distension, high nasogastric aspirates and a rising lactate. CT angiography shows patent coeliac and superior mesenteric arteries with diffuse narrowing and irregularity of the SMA branches, and no pneumatosis or free gas. What is the most appropriate management?`,
      options: [
        `Optimise cardiac output and start selective intra-arterial papaverine infusion into the SMA`,
        `Immediate laparotomy and SMA embolectomy`,
        `Systemic thrombolysis`,
        `Increase the noradrenaline dose to raise the mean arterial pressure`,
        `Laparotomy with resection of the entire small bowel`,
      ],
      correctAnswer: 0,
      explanation: `The setting and imaging indicate non-occlusive mesenteric ischaemia: low output after cardiac surgery, vasopressors and narrowed, irregular branches with patent trunks. Treatment is to correct the low-flow state, reduce vasoconstrictors where possible and infuse a vasodilator such as papaverine through an SMA catheter, operating only for infarction. There is no embolus to remove. Thrombolysis is not indicated and is dangerous after recent surgery. Increasing noradrenaline may worsen splanchnic vasoconstriction. Resection without evidence of infarction is unjustified.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old woman who has used a combined oral contraceptive for three years presents with five days of worsening central abdominal pain, nausea and anorexia. She is haemodynamically stable with mild tenderness and no peritonitis. Portal venous phase CT shows thrombus in the superior mesenteric vein extending to the portal confluence and a segment of thickened, oedematous jejunum with normal enhancement and no free gas. What is the most appropriate initial treatment?`,
      options: [
        `Urgent laparotomy and resection of the thickened jejunum`,
        `Aspirin and discharge with outpatient follow-up`,
        `Therapeutic anticoagulation with heparin, bowel rest and close observation`,
        `Systemic thrombolysis with alteplase`,
        `Surgical venous thrombectomy`,
      ],
      correctAnswer: 2,
      explanation: `This is mesenteric venous thrombosis without signs of infarction. Immediate therapeutic anticoagulation with bowel rest and close monitoring is the cornerstone, and most such patients avoid surgery. Laparotomy is reserved for peritonitis, perforation or CT evidence of infarction. Aspirin is inadequate for venous thrombosis and discharge is unsafe. Systemic thrombolysis carries a high bleeding risk; catheter-directed therapy is considered only for deterioration despite anticoagulation. Surgical venous thrombectomy is rarely useful. The contraceptive pill should be stopped.`,
    },
    {
      id: 'q8',
      question: `A 63-year-old woman, a heavy smoker, has lost 15 kg over eight months. She describes dull epigastric pain beginning about 20 minutes after meals and lasting two hours, and now eats very little because she fears the pain. Upper endoscopy and abdominal ultrasound were normal. Which investigation is the most appropriate screening test for the likely diagnosis?`,
      options: [
        `Barium meal and follow-through`,
        `Serum lactate after a test meal`,
        `Colonoscopy`,
        `Faecal elastase`,
        `Fasting mesenteric duplex ultrasound`,
      ],
      correctAnswer: 4,
      explanation: `Postprandial pain, food fear and weight loss in a smoker suggest chronic mesenteric ischaemia. Fasting mesenteric duplex ultrasound is the recommended screening test, measuring peak systolic velocities in the SMA and coeliac axis, followed by CT angiography to confirm and plan treatment. A barium study and colonoscopy do not assess the vessels, though malignancy must still be excluded. Postprandial lactate is not a validated test. Faecal elastase assesses pancreatic exocrine insufficiency, which can cause weight loss but not this pain pattern.`,
    },
    {
      id: 'q9',
      question: `During laparotomy for SMA embolism, a 4 Fr balloon catheter is passed proximally and an embolus is retrieved, but inflow through the arteriotomy remains weak and non-pulsatile despite several further passes. What is the most likely explanation and best next step?`,
      options: [
        `Residual distal embolus; perform further distal catheter passes`,
        `Underlying ostial atherosclerotic stenosis; perform retrograde stenting or a bypass to the SMA`,
        `Mesenteric vasospasm; close the arteriotomy and give systemic vasodilators`,
        `Superior mesenteric vein thrombosis; perform venous thrombectomy`,
        `Inadequate heparinisation; give protamine`,
      ],
      correctAnswer: 1,
      explanation: `Poor inflow after proximal catheter passes means the obstruction is at the SMA origin, typically an atherosclerotic stenosis with superimposed thrombus. The SMA needs proximal revascularisation by retrograde open mesenteric stenting or bypass from the aorta or iliac artery, using vein in a contaminated field. Distal passes address backbleeding, not inflow. Vasospasm would not produce persistently absent proximal inflow. Venous thrombectomy treats a different problem. Protamine reverses heparin and would encourage rethrombosis.`,
    },
    {
      id: 'q10',
      question: `Regarding serum lactate in suspected acute mesenteric ischaemia, which statement is most accurate?`,
      options: [
        `A normal lactate reliably excludes the diagnosis`,
        `Lactate is a specific marker of intestinal ischaemia`,
        `Lactate is usually raised within minutes of SMA occlusion`,
        `Lactate may be normal early because the liver clears portal lactate, and a rising level suggests advanced ischaemia`,
        `Lactate is useful mainly for distinguishing embolic from thrombotic occlusion`,
      ],
      correctAnswer: 3,
      explanation: `Lactate generated by ischaemic bowel enters the portal circulation and is cleared by the liver, so systemic lactate is often normal early in AMI. A raised or rising lactate usually indicates established infarction or systemic hypoperfusion. It is not specific: sepsis, shock, metformin and many other conditions raise it. It does not distinguish embolism from thrombosis, which requires imaging. Using a normal lactate to exclude AMI is a common and dangerous error.`,
    },
    {
      id: 'q11',
      question: `A 76-year-old woman undergoes laparotomy for acute mesenteric ischaemia. The entire small bowel from the duodenojejunal flexure to the ileocaecal valve and the right and proximal transverse colon are black and gangrenous. She has severe heart failure and chronic kidney disease, and home parenteral nutrition is not available locally. Her family, consulted before surgery, asked that she not suffer needlessly. What is the most appropriate course of action?`,
      options: [
        `Resect all non-viable bowel and form a duodenostomy`,
        `Close the abdomen and provide palliative care, with honest communication to the family`,
        `Perform SMA bypass and resect nothing, planning a second look`,
        `Resect all non-viable bowel and form a gastrojejunostomy`,
        `Commence intra-arterial papaverine and re-explore in 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `Infarction of the entire midgut in a frail elderly patient with major comorbidity, where long-term parenteral nutrition is unavailable, is not survivable in any meaningful sense. Closing the abdomen and providing palliative care, consistent with prior discussion with the family, is the humane and appropriate course. Massive resection would leave no small bowel and certain intestinal failure. Revascularising frankly gangrenous bowel cannot restore it. Papaverine has no role in established infarction.`,
    },
    {
      id: 'q12',
      question: `Which collateral pathway most directly connects the coeliac trunk and the superior mesenteric artery?`,
      options: [
        `The marginal artery of Drummond`,
        `The arc of Riolan`,
        `The superior and middle rectal arteries`,
        `The left gastric and left gastroepiploic arteries`,
        `The pancreaticoduodenal arcades`,
      ],
      correctAnswer: 4,
      explanation: `The superior pancreaticoduodenal arteries (from the gastroduodenal branch of the common hepatic artery) anastomose with the inferior pancreaticoduodenal artery from the SMA, forming the main coeliac–SMA collateral. These arcades enlarge when either trunk is stenosed. The marginal artery and arc of Riolan connect the SMA and IMA. The rectal arteries connect the IMA with the internal iliac system. The left gastric and gastroepiploic arteries are both coeliac branches.`,
    },
    {
      id: 'q13',
      question: `A 55-year-old man is about to have the clamp released after SMA bypass for thrombotic AMI with an extensive ischaemic midgut. Which complication should the surgeon warn the anaesthetist to anticipate immediately on restoring flow?`,
      options: [
        `Hypotension, hyperkalaemia and arrhythmia from reperfusion`,
        `Acute hypertension from release of catecholamines`,
        `Hypoglycaemia from hepatic dysfunction`,
        `Hypercalcaemia from bone mobilisation`,
        `Bradycardia from vagal stimulation`,
      ],
      correctAnswer: 0,
      explanation: `On reperfusion, potassium, lactate, oxygen free radicals and inflammatory mediators are washed from ischaemic bowel into the systemic circulation, causing hypotension, acidosis, hyperkalaemia and arrhythmias. The anaesthetist should prepare fluid, calcium, bicarbonate and vasopressors. Hypertension is not typical. Hypoglycaemia and hypercalcaemia are not features of reperfusion. Vagal bradycardia can occur with mesenteric traction but is not the predictable, dangerous consequence of restoring flow.`,
    },
    {
      id: 'q14',
      question: `Which of the following is the strongest indication for immediate laparotomy, rather than an endovascular-first approach, in a patient with CT-confirmed SMA embolism?`,
      options: [
        `Age over 75 years`,
        `Atrial fibrillation`,
        `A serum creatinine of 180 µmol/L`,
        `Generalised peritonitis with pneumatosis intestinalis on CT`,
        `A normal serum lactate`,
      ],
      correctAnswer: 3,
      explanation: `Peritonitis and radiological signs of infarction such as pneumatosis indicate transmural necrosis, which requires laparotomy for resection, revascularisation and assessment of viability. Endovascular-first treatment is reserved for patients without peritonitis or infarction. Age and atrial fibrillation do not determine the approach. Renal impairment does not preclude endovascular treatment and should not delay care. A normal lactate does not indicate either approach and does not exclude advanced disease.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old woman with suspected AMI is in a district hospital at 2 a.m. The CT scanner is out of order and transfer will take at least eight hours. She has AF, severe pain, a soft abdomen with diffuse tenderness and a lactate that has risen from 2.0 to 4.5 mmol/L over three hours. What is the best course of action?`,
      options: [
        `Continue observation until CT is available in the morning`,
        `Perform plain abdominal radiographs and decide on the findings`,
        `Resuscitate, give antibiotics and heparin, and proceed to exploratory laparotomy`,
        `Arrange diagnostic laparoscopy only`,
        `Start oral anticoagulation and transfer her the next day`,
      ],
      correctAnswer: 2,
      explanation: `With strong clinical suspicion, a rising lactate and no imaging available, the risk of waiting exceeds the risk of a negative laparotomy. Resuscitation, antibiotics and heparin followed by exploratory laparotomy allows revascularisation and assessment of the bowel. Observation or a long transfer risks transmural infarction. Plain films cannot exclude AMI. Laparoscopy may miss mucosal ischaemia and pneumoperitoneum may reduce splanchnic flow. Oral anticoagulation is inappropriate in a surgical emergency.`,
    },
    {
      id: 'q16',
      question: `In a patient with mesenteric venous thrombosis who requires laparotomy for a short infarcted segment of ileum, which statement about perioperative management is most correct?`,
      options: [
        `Heparin should be stopped for 48 hours after surgery to reduce bleeding`,
        `Wide resection of all oedematous bowel is required to prevent recurrence`,
        `Surgical thrombectomy of the SMV is the standard procedure`,
        `An anastomosis is always contraindicated`,
        `Heparin should be continued during and after surgery, with a second look if viability of adjacent bowel is uncertain`,
      ],
      correctAnswer: 4,
      explanation: `Anticoagulation is the cornerstone of MVT management and should continue perioperatively because thrombus propagation causes further infarction. The boundary between viable and non-viable bowel is often indistinct, so conservative resection and a planned second look are appropriate. Stopping heparin risks recurrence. Wide resection of merely oedematous but viable bowel wastes length. Venous thrombectomy is rarely helpful. An anastomosis is possible in a stable patient with clearly viable ends.`,
    },
    {
      id: 'q17',
      question: `A duplex ultrasound performed in a fasting patient with suspected chronic mesenteric ischaemia shows a peak systolic velocity of 320 cm/s in the proximal SMA. What does this finding most likely indicate?`,
      options: [
        `A stenosis of 70% or more of the superior mesenteric artery`,
        `Normal postprandial hyperaemia`,
        `Complete occlusion of the superior mesenteric artery`,
        `Median arcuate ligament compression of the SMA`,
        `Superior mesenteric vein thrombosis`,
      ],
      correctAnswer: 0,
      explanation: `In the Moneta criteria, an SMA peak systolic velocity of 275 cm/s or more in the fasting state indicates a stenosis of at least 70%. The test is done fasting precisely to avoid the postprandial rise in velocity, and normal fasting SMA velocities are far lower. Complete occlusion gives absent flow rather than high velocity. The median arcuate ligament compresses the coeliac axis, not usually the SMA, and changes with respiration. Venous thrombosis is assessed in the SMV, not by arterial velocities.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old woman develops sudden severe abdominal pain in the third week after delivery. She has known rheumatic mitral stenosis and is in new atrial fibrillation. The abdomen is soft. Which is the most likely cause of mesenteric ischaemia in her?`,
      options: [
        `Superior mesenteric artery thrombosis on atherosclerotic plaque`,
        `Non-occlusive mesenteric ischaemia`,
        `Embolism to the superior mesenteric artery from the left atrium`,
        `Median arcuate ligament syndrome`,
        `Takayasu arteritis of the coeliac trunk`,
      ],
      correctAnswer: 2,
      explanation: `Rheumatic mitral stenosis with new atrial fibrillation is a classic source of left atrial thrombus and embolism, and the sudden onset with a soft abdomen fits SMA embolism. Although the puerperium also predisposes to venous thrombosis, the cardiac findings make embolism most likely. Atherosclerotic thrombosis is unlikely at her age. NOMI needs a low-flow state. Median arcuate ligament syndrome and Takayasu arteritis cause chronic rather than sudden symptoms.`,
    },
    {
      id: 'q19',
      question: `Which CT finding is most specific for transmural intestinal infarction in a patient with acute mesenteric ischaemia?`,
      options: [
        `Bowel wall thickening`,
        `Pneumatosis intestinalis with portal venous gas`,
        `Mesenteric fat stranding`,
        `Small volume of free fluid`,
        `Dilated fluid-filled small bowel loops`,
      ],
      correctAnswer: 1,
      explanation: `Gas in the bowel wall with portal or mesenteric venous gas in the setting of AMI indicates advanced, usually transmural, infarction. Bowel wall thickening is non-specific and is common in venous thrombosis and reperfusion. Mesenteric stranding, free fluid and dilated loops occur in many inflammatory and obstructive conditions. Pneumatosis alone can rarely be benign, but with portal venous gas and clinical AMI it is an ominous sign.`,
    },
    {
      id: 'q20',
      question: `Which choice of graft is most appropriate for a bypass to the SMA performed at the same operation as a small bowel resection for infarction with enteric contamination?`,
      options: [
        `Expanded polytetrafluoroethylene (PTFE) graft`,
        `Dacron (polyester) graft`,
        `Cryopreserved arterial allograft as first choice in every case`,
        `Autologous great saphenous vein`,
        `No graft; resect and anastomose the SMA end to end`,
      ],
      correctAnswer: 3,
      explanation: `In a contaminated field, autologous vein is preferred because prosthetic grafts carry a risk of infection, which is catastrophic in a mesenteric bypass. The great saphenous vein, or femoral vein, is the usual choice. PTFE and Dacron are suitable in a clean field, as in elective CMI repair. Cryopreserved allografts are used in some centres but are expensive and rarely available. End-to-end SMA anastomosis does not address an ostial occlusion.`,
    },
    {
      id: 'q21',
      question: `A 40-year-old man presents with mesenteric venous thrombosis and no obvious precipitating cause. His haemoglobin is 18.5 g/dL and platelet count is 720 × 10⁹/L. Which investigation is most likely to reveal the underlying cause?`,
      options: [
        `Serum amylase`,
        `Colonoscopy`,
        `Hepatitis B surface antigen`,
        `JAK2 V617F mutation analysis`,
        `Echocardiography`,
      ],
      correctAnswer: 3,
      explanation: `Unexplained splanchnic vein thrombosis with high haemoglobin and platelet count strongly suggests a myeloproliferative neoplasm such as polycythaemia vera or essential thrombocythaemia, most often associated with the JAK2 V617F mutation. Its identification mandates indefinite anticoagulation and haematological treatment. Amylase identifies pancreatitis, a provoking cause, but does not explain the blood count. Colonoscopy and hepatitis B serology are not first-line here. Echocardiography looks for an arterial embolic source, not venous thrombosis.`,
    },
    {
      id: 'q22',
      question: `A 58-year-old man undergoes resection of 280 cm of infarcted small bowel after SMA thrombosis. He is left with an end jejunostomy and about 60 cm of jejunum. Which statement about his long-term outlook is most accurate?`,
      options: [
        `He will adapt fully within six weeks and need no nutritional support`,
        `He is likely to need long-term parenteral nutrition and fluid support`,
        `He requires only oral vitamin B12 supplements`,
        `Bowel adaptation will be best if he is kept nil by mouth`,
        `A high-output stoma can be treated with hypotonic oral fluids`,
      ],
      correctAnswer: 1,
      explanation: `With less than about 100 cm of small bowel ending in a jejunostomy and no colon in continuity, most adults have intestinal failure needing long-term parenteral nutrition and fluid support. Full adaptation within weeks is unrealistic. B12 replacement is needed after ileal loss but is only part of the problem. Enteral feeding promotes adaptation, so nil by mouth is counterproductive. Hypotonic fluids increase stoma output; patients need restriction of hypotonic fluids and use of oral rehydration solution.`,
    },
    {
      id: 'q23',
      question: `A 23-year-old thin woman has postprandial epigastric pain and 6 kg weight loss. An epigastric bruit is louder on expiration. CT angiography shows a hooked narrowing of the proximal coeliac axis with a normal SMA. Which treatment is most appropriate if her symptoms are judged to be due to this lesion?`,
      options: [
        `Endovascular stenting of the coeliac axis alone`,
        `Lifelong anticoagulation`,
        `Antegrade aortomesenteric bypass to the SMA`,
        `Intra-arterial papaverine infusion`,
        `Division of the median arcuate ligament with release of the coeliac axis`,
      ],
      correctAnswer: 4,
      explanation: `The findings are typical of median arcuate ligament syndrome: a young thin woman, respiratory variation of the bruit and hooked coeliac compression. Treatment in selected patients is surgical (open or laparoscopic) division of the ligament and periarterial neural tissue, with reconstruction if a fixed stenosis remains. Stenting alone fails because the external compression persists and crushes the stent. Anticoagulation and papaverine do not relieve compression. SMA bypass treats the wrong vessel.`,
    },
    {
      id: 'q24',
      question: `Why does the mucosa, and particularly the villus tip, become ischaemic before the outer layers of the bowel wall?`,
      options: [
        `The mucosa receives less than 10% of intestinal blood flow`,
        `The serosa has a higher metabolic rate than the mucosa`,
        `Countercurrent exchange in the villus leaves the tip relatively hypoxic, and the mucosa has the highest metabolic demand`,
        `The mucosa is supplied solely by venous blood`,
        `Peristalsis compresses the submucosal arteries`,
      ],
      correctAnswer: 2,
      explanation: `In the villus, the arteriole and venule run close together so oxygen diffuses across at the base, leaving the tip relatively hypoxic even in health. The mucosa receives most intestinal blood flow because of its high metabolic demand, so it is the first layer to suffer when flow falls. The mucosa receives about 70%, not less than 10%, of flow. The serosa has low metabolic needs. Mucosal supply is arterial. Peristaltic compression is not the explanation.`,
    },
    {
      id: 'q25',
      question: `A 69-year-old man survives SMA embolectomy and limited small bowel resection for embolic AMI secondary to atrial fibrillation. Which long-term measure is most important to prevent a recurrence?`,
      options: [
        `Long-term oral anticoagulation, unless contraindicated`,
        `Aspirin alone`,
        `Annual CT angiography of the mesenteric arteries`,
        `Elective prophylactic SMA stenting`,
        `A low-residue diet`,
      ],
      correctAnswer: 0,
      explanation: `The source of embolism is left atrial thrombus from AF, so long-term oral anticoagulation is the key measure to prevent further mesenteric, cerebral and limb emboli, unless contraindicated by bleeding risk. Aspirin alone is inferior to anticoagulation for preventing cardioembolism. Routine annual CTA does not prevent emboli. Prophylactic stenting does not treat the embolic source, and the SMA was not stenosed. Diet has no role in preventing embolism.`,
    },
  ],
};

export default article;
