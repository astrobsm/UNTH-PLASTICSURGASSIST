import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Cardiothoracic Surgery: Essential Concepts for the General Surgeon`,

  overview: `Cardiothoracic surgery deals with the heart, the great vessels, the lungs, the pleura, the mediastinum, the oesophagus and the chest wall. To a final-year student it can look like a remote super-specialty, practised in a few centres with heart–lung machines and intensive care units. That impression is dangerous. Every doctor who works in an emergency room in Nigeria will meet the patient with a stab wound to the chest, the motorcyclist with a flail segment, the child with a neglected empyema, the young woman with rheumatic mitral stenosis in pulmonary oedema during pregnancy, and the man with massive haemoptysis from an old tuberculous cavity. Most of these patients are first seen, and very often saved or lost, by a general surgeon or a surgical resident before any cardiothoracic surgeon is involved.

The aim of this lecture is therefore twofold. First, it gives the essential knowledge every graduating doctor needs: the surgical anatomy of the chest, the immediately life-threatening injuries and how to treat them, the correct insertion and management of a chest drain, the stages of empyema and how to treat each, and the recognition of cardiac tamponade. Second, it provides the depth that residents need for the WACS and NPMCN Part I and Part II examinations: the principles of cardiopulmonary bypass and myocardial protection, the indications for coronary artery bypass grafting and for valve surgery, the staging and operability assessment of lung cancer, the classification of mediastinal masses, and the management of major postoperative complications.

The burden of cardiothoracic disease in West Africa differs from that of high-income countries. Rheumatic heart disease remains the leading acquired heart disease of children and young adults in sub-Saharan Africa, tuberculosis and its sequelae dominate pleural and pulmonary surgery, chest trauma from road traffic crashes and violence is common, and congenital heart disease is often diagnosed late. At the same time, ischaemic heart disease and lung cancer are rising with urbanisation, smoking and longer life expectancy. Open-heart surgery capacity in Nigeria is limited to a small number of centres, and many patients travel abroad or wait for charity missions. UNTH Enugu holds a historic place in this story as the site of some of the earliest open-heart operations in the country, and the cardiothoracic unit continues to manage a large volume of chest trauma, empyema and thoracic oncology.

The lecture proceeds from anatomy and incisions to physiology and risk assessment, then to cardiac surgery (bypass, coronary, valve, congenital, pericardial and aortic disease), then to general thoracic surgery (trauma, pleura, lung cancer, mediastinum, oesophageal emergencies and haemoptysis), and ends with postoperative care, complications and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe the surgical anatomy of the thorax relevant to chest drain insertion, thoracic incisions and mediastinal compartments.`,
    `Recognise and immediately treat the life-threatening thoracic injuries of the primary survey, and state the indications for emergency thoracotomy.`,
    `Explain the components and physiological consequences of cardiopulmonary bypass and the principles of myocardial protection.`,
    `State the indications for coronary artery bypass grafting and for surgical or interventional treatment of mitral and aortic valve disease, with particular reference to rheumatic heart disease.`,
    `Stage empyema thoracis and select the appropriate treatment for each stage, including drainage, intrapleural fibrinolysis and decortication.`,
    `Stage non-small cell lung cancer using the TNM system and assess physiological fitness for lung resection.`,
    `Classify mediastinal masses by compartment and outline their investigation and treatment.`,
    `Manage massive haemoptysis and cardiac tamponade using a stepwise algorithm.`,
    `Recognise acute aortic dissection and oesophageal perforation, classify them, and outline their initial and definitive management.`,
    `Anticipate, recognise and manage the major complications after cardiac and thoracic operations.`,
    `Adapt cardiothoracic practice to resource-limited settings without compromising core safety principles.`,
  ],

  sections: [
    {
      title: `Scope, Definitions and Epidemiology`,
      content: `Cardiothoracic surgery is conventionally divided into **cardiac surgery** (coronary, valve, congenital, aortic and pericardial operations, most needing cardiopulmonary bypass) and **general thoracic surgery** (lung, pleura, airway, mediastinum, chest wall, diaphragm and oesophagus). In many African centres one team covers both, and the oesophagus may be shared with general or upper gastrointestinal surgeons.

The workload of a typical Nigerian teaching hospital cardiothoracic unit differs from that described in Western textbooks. Chest trauma, empyema thoracis, malignant pleural effusion, post-tuberculous lung destruction, oesophageal strictures and cancer, goitres with retrosternal extension and congenital heart disease presenting late make up much of the practice, while coronary surgery forms a smaller proportion than in Europe or North America.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Ischaemic heart disease is the leading cause of death worldwide, and lung cancer is the leading cause of cancer death. Coronary artery bypass grafting (CABG) remains one of the commonest major operations performed in high-income countries. Rheumatic heart disease affects tens of millions of people, almost all in low- and middle-income countries, and is a major cause of heart failure, stroke and maternal death in young adults. Congenital heart disease occurs in roughly 8 per 1,000 live births, a figure that is broadly similar across populations; what differs is access to diagnosis and surgery, so that in many African countries most affected children never receive an operation.`
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Published series from Nigerian centres consistently describe the following features, although exact national figures are not reliably known:

- **Chest trauma** from road traffic crashes, assaults, gunshot wounds and falls is a leading cause of thoracic admissions, and most cases can be managed with a chest drain alone.
- **Empyema thoracis** often presents late, in the organising stage, after weeks of oral antibiotics or traditional treatment, so that decortication is required more often than in high-income settings.
- **Tuberculosis** produces destroyed lungs, bronchiectasis, aspergillomas, tuberculous empyema and constrictive pericarditis.
- **Rheumatic heart disease** is the dominant valve pathology, presenting in adolescents and young adults, frequently with mixed mitral and aortic disease, atrial fibrillation and pulmonary hypertension.
- **Lung cancer** is less common than in smoking populations but is increasing, and most patients present with advanced, unresectable disease.
- **Open-heart surgery capacity** is limited, costs are largely borne by families, and anticoagulation monitoring after mechanical valve replacement is a recurring challenge.`
        },
      ],
    },
    {
      title: `Surgical Anatomy, Incisions and Access`,
      content: `A working knowledge of thoracic anatomy is required for safe chest drain insertion, interpretation of imaging and planning of incisions. This section covers the chest wall, pleura, lungs, mediastinum and heart, and then the incisions and anaesthetic techniques used to reach them.`,
      subsections: [
        {
          title: `Chest wall and intercostal spaces`,
          content: `Each intercostal space contains the external, internal and innermost intercostal muscles and the neurovascular bundle, which runs in the costal groove along the **lower border of the rib above**, in the order vein, artery, nerve from above downwards. Instruments and needles should therefore pass just **above the upper border of the rib below** to avoid the bundle. The internal thoracic (internal mammary) artery runs vertically about 1–2 cm lateral to the sternal edge, which is why parasternal stab wounds can bleed massively and why the left internal thoracic artery is available as a coronary graft.

The **safe triangle** for chest drain insertion is bounded by the anterior border of latissimus dorsi, the lateral border of pectoralis major, a line superior to the horizontal level of the nipple (the fifth intercostal space), with the apex below the axilla. Inserting a drain within this triangle avoids the long thoracic nerve, the internal thoracic vessels, breast tissue and, provided the drain is not placed too low, the diaphragm, liver and spleen.`
        },
        {
          title: `Pleura and lungs`,
          content: `The right lung has three lobes and ten bronchopulmonary segments; the left has two lobes and eight to ten segments, the lingula being part of the upper lobe. For calculation of predicted postoperative lung function, a total of 19 segments is conventionally used. The parietal pleura is innervated by intercostal and phrenic nerves and is pain sensitive; the visceral pleura is not. The costodiaphragmatic recess extends to about the tenth rib in the midaxillary line, while the dome of the diaphragm rises as high as the fourth or fifth intercostal space in full expiration (higher on the right, over the liver). This is why drains inserted below the nipple line can enter the abdomen and injure the liver or spleen.`
        },
        {
          title: `Mediastinal compartments`,
          content: `The traditional anatomical division places a horizontal plane from the sternal angle to the T4/T5 disc, separating superior and inferior mediastinum, with the inferior subdivided into anterior, middle and posterior. Radiologists and surgeons now prefer the **three-compartment ITMIG (International Thymic Malignancy Interest Group) model**, based on CT:

| Compartment | Boundaries | Principal contents |
|---|---|---|
| Prevascular (anterior) | Sternum to anterior pericardium | Thymus, fat, lymph nodes, left brachiocephalic vein |
| Visceral (middle) | Anterior pericardium to a line 1 cm behind the anterior vertebral margin | Heart, pericardium, great vessels, trachea, oesophagus, lymph nodes |
| Paravertebral (posterior) | Behind the visceral compartment | Sympathetic chain, spinal nerve roots, paravertebral soft tissue |

Knowing the compartment narrows the differential diagnosis of a mediastinal mass considerably, as discussed later.`
        },
        {
          title: `The heart and coronary circulation`,
          content: `The left main coronary artery divides into the left anterior descending (LAD) and circumflex arteries; the right coronary artery supplies the right ventricle and, in most people (right dominance), the posterior descending artery and the atrioventricular node. The LAD supplies the anterior wall and most of the interventricular septum, which is why proximal LAD disease carries a large territory at risk and why grafting it with the left internal thoracic artery confers a survival benefit. Coronary flow to the left ventricle occurs mainly in diastole, so tachycardia, hypotension and raised left ventricular end-diastolic pressure all reduce subendocardial perfusion.`
        },
        {
          title: `Choice of thoracic incision`,
          content: `The choice of incision balances exposure, speed, pain and pulmonary function. In trauma, speed and exposure dominate; in elective surgery, minimally invasive approaches are preferred when the surgeon is trained and the equipment available.

| Incision | Position | Exposure | Typical uses | Drawbacks |
|---|---|---|---|---|
| Median sternotomy | Supine | Heart, ascending aorta, anterior mediastinum, both pleural spaces anteriorly | Cardiac surgery, thymectomy, retrosternal goitre, anterior stab wounds | Sternal dehiscence and mediastinitis; poor access to posterior structures |
| Posterolateral thoracotomy | Lateral decubitus | Entire hemithorax, posterior mediastinum, oesophagus, descending aorta | Lobectomy, pneumonectomy, decortication, oesophagectomy, PDA, coarctation | Most painful; divides latissimus dorsi; impaired shoulder function |
| Anterolateral thoracotomy | Supine, side raised | Anterior hemithorax, heart (left side) | Resuscitative thoracotomy, trauma | Limited posterior access |
| Clamshell (bilateral anterior with transverse sternotomy) | Supine | Both hemithoraces, heart, mediastinum | Trauma, bilateral lung transplantation | Divides both internal thoracic arteries; painful |
| Muscle-sparing lateral thoracotomy | Lateral | Most of hemithorax | Elective lung resection | Slightly less exposure |
| VATS (video-assisted thoracoscopic surgery) | Lateral | Whole pleural space through ports | Biopsy, pleurodesis, early empyema, lobectomy, sympathectomy | Needs equipment, single-lung ventilation and training |
| Thoracoabdominal | Lateral oblique | Lower chest and upper abdomen | Oesophagogastric junction, thoracoabdominal aorta | Diaphragm division; high morbidity |`
        },
        {
          title: `Single-lung ventilation`,
          content: `Most lung, oesophageal and VATS operations require isolation of the operated lung with a **double-lumen endobronchial tube** or a bronchial blocker. Left-sided double-lumen tubes are used for most procedures because the right upper lobe bronchus arises close to the carina. Lung isolation is also lifesaving in massive haemoptysis and bronchopleural fistula, where it protects the healthy lung from blood or pus. The physiological price is a shunt through the collapsed lung, partly offset by hypoxic pulmonary vasoconstriction.`
        },
        {
          title: `Principles of closure and analgesia`,
          content: `A thoracotomy is closed with pericostal sutures that approximate the ribs without strangulating the intercostal nerve below, followed by layered muscle closure. Sternotomy is closed with stainless steel wires. Good analgesia is not a luxury: pain prevents coughing, leads to sputum retention, atelectasis and pneumonia. Options include thoracic epidural, paravertebral block, erector spinae plane block, intercostal blocks and multimodal systemic analgesia. In settings without epidural expertise, intercostal blocks given by the surgeon under direct vision before closure are simple and effective.`
        },
      ],
    },
    {
      title: `Physiology and Preoperative Risk Assessment`,
      content: `Cardiothoracic operations make large physiological demands. Thoracotomy reduces vital capacity, lung resection permanently removes functioning parenchyma, and cardiopulmonary bypass provokes a systemic inflammatory response. Careful selection reduces mortality more than any operative refinement.`,
      subsections: [
        {
          title: `Assessing fitness for lung resection`,
          content: `The current approach, reflected in British Thoracic Society, European and American College of Chest Physicians guidance, is stepwise:

1. Assess cardiac risk first (history, ECG, and functional capacity; further cardiac testing if risk is raised).
2. Measure FEV1 and the diffusing capacity for carbon monoxide (DLCO) in every candidate.
3. Calculate **predicted postoperative (ppo) values**: ppoFEV1 = preoperative FEV1 multiplied by (1 minus the number of functioning segments to be removed divided by the total functioning segments). Perfusion scanning refines this before pneumonectomy.
4. If both ppoFEV1 and ppoDLCO exceed 60% of predicted, risk is low and resection may proceed.
5. If either lies between 30% and 60%, perform a low-technology exercise test (stair climb or shuttle walk); good performance permits resection.
6. If either is below 30%, or exercise performance is poor, perform cardiopulmonary exercise testing; a peak oxygen consumption below 10 mL/kg/min indicates high risk and usually prohibits major anatomical resection.

Older thresholds (ppoFEV1 above 40% or above 0.8 L) still appear in examinations and remain a reasonable rule of thumb where formal testing is unavailable. Climbing three or more flights of stairs without stopping is a crude but useful bedside indicator of adequate reserve.`
        },
        {
          title: `Assessing risk in cardiac surgery`,
          content: `Cardiac surgical risk is estimated with validated scores, most commonly **EuroSCORE II** and the **STS (Society of Thoracic Surgeons) score**, which combine patient factors (age, renal function, left ventricular function, pulmonary hypertension, diabetes, previous cardiac surgery, critical preoperative state) and operative factors (urgency, complexity). These models were derived in Western populations and may not calibrate well in African patients, who are younger but often present with advanced heart failure and pulmonary hypertension. They remain useful for discussing risk and for comparing outcomes.

Coronary anatomy is described by angiography; the **SYNTAX score** quantifies its complexity and helps the Heart Team choose between percutaneous coronary intervention (PCI) and CABG. Left ventricular function, valve morphology and pulmonary pressures are assessed by transthoracic and, where needed, transoesophageal echocardiography.`
        },
        {
          title: `Optimising the patient`,
          content: `- Stop smoking, ideally for several weeks before surgery.
- Treat chest infection, start physiotherapy and incentive spirometry.
- Correct anaemia, malnutrition and hypoalbuminaemia, which are common in empyema and oesophageal disease.
- Control heart failure, atrial fibrillation rate and blood sugar.
- Screen for and treat dental sepsis before valve surgery to reduce prosthetic endocarditis.
- Plan perioperative management of anticoagulants and antiplatelet agents; aspirin is usually continued for CABG, whereas P2Y12 inhibitors are generally stopped before elective surgery (clopidogrel about 5 days, ticagrelor 3–5 days and prasugrel about 7 days, according to ESC and ACC/AHA guidance).
- In tuberculous disease, ensure adequate antituberculous treatment before elective resection whenever possible.`
        },
      ],
    },
    {
      title: `Cardiopulmonary Bypass and Myocardial Protection`,
      content: `Cardiopulmonary bypass (CPB) temporarily takes over the pumping function of the heart and the gas-exchange function of the lungs, allowing the surgeon to open or arrest the heart. It made modern cardiac surgery possible and remains the platform for most valve, congenital and many coronary operations.`,
      subsections: [
        {
          title: `The bypass circuit`,
          content: `Blood flows through the circuit in the following sequence:

1. **Venous drainage** by gravity or vacuum assistance through a cannula in the right atrium (two-stage cannula) or through separate superior and inferior vena caval cannulae (bicaval) when the right heart is opened.
2. A **venous reservoir**, which also receives blood returned by cardiotomy suckers.
3. A **membrane oxygenator**, in which oxygen is added and carbon dioxide removed across a microporous membrane; the sweep gas flow controls carbon dioxide and the oxygen fraction controls oxygenation.
4. A **heat exchanger** to cool and rewarm the patient.
5. A **pump**, either roller or centrifugal, delivering a flow of roughly 2.2–2.4 L/min/m² at normothermia.
6. An **arterial filter** and an **arterial cannula**, usually in the ascending aorta, or the femoral or axillary artery when the aorta is unsuitable.

Additional components include a cardioplegia delivery system, a left ventricular vent to prevent distension, and a cell saver.`
        },
        {
          title: `Anticoagulation`,
          content: `Blood contact with the foreign surfaces of the circuit triggers coagulation, so full systemic heparinisation is mandatory. A typical dose is heparin 300–400 IU/kg intravenously, with the activated clotting time (ACT) maintained above about 400–480 seconds depending on institutional protocol. At the end of bypass heparin is reversed with **protamine sulphate**, approximately 1 mg per 100 IU of heparin given, administered slowly because protamine can cause hypotension, anaphylactoid reactions and acute pulmonary hypertension. Heparin-induced thrombocytopenia requires an alternative anticoagulant such as bivalirudin.`
        },
        {
          title: `Hypothermia and organ protection`,
          content: `Cooling reduces metabolic rate by roughly half for every 7–10 °C fall in temperature. Mild (32–35 °C) or moderate (28–32 °C) hypothermia is common in adult surgery. Deep hypothermic circulatory arrest (around 18–20 °C) allows the circulation to be stopped entirely for aortic arch or complex congenital repairs, with cerebral perfusion techniques used to extend the safe period.`
        },
        {
          title: `Myocardial protection with cardioplegia`,
          content: `To operate on a still, bloodless heart the surgeon clamps the ascending aorta (cross-clamping), rendering the myocardium ischaemic. **Cardioplegia** protects it by:

- Arresting the heart in diastole, usually with a high potassium solution, which abolishes electromechanical work, the largest component of myocardial oxygen consumption.
- Cooling the myocardium to reduce basal metabolism further.
- Providing substrate and buffering, especially when blood cardioplegia is used.

Cardioplegia can be crystalloid or blood based, cold or warm, and given **antegrade** into the aortic root or coronary ostia, or **retrograde** through the coronary sinus, which is helpful when coronary obstruction prevents uniform antegrade distribution. Single-dose solutions such as del Nido cardioplegia are popular in paediatric and increasingly adult practice. Poor protection causes myocardial stunning and low cardiac output after bypass.`
        },
        {
          title: `Physiological consequences of bypass`,
          content: `| System | Effect | Clinical consequence |
|---|---|---|
| Inflammation | Complement and neutrophil activation, cytokine release | Vasoplegia, capillary leak, fever, organ dysfunction |
| Haematological | Haemodilution, platelet dysfunction, fibrinolysis, consumption of factors | Postoperative bleeding; antifibrinolytics such as tranexamic acid reduce it |
| Neurological | Macro- and microemboli, hypoperfusion | Stroke, delirium, postoperative cognitive dysfunction |
| Renal | Non-pulsatile flow, hypoperfusion, haemolysis | Acute kidney injury |
| Pulmonary | Atelectasis, capillary leak | Hypoxaemia, prolonged ventilation |
| Gastrointestinal | Splanchnic hypoperfusion | Rare but lethal mesenteric ischaemia |

**Off-pump CABG** avoids the circuit and the aortic cross-clamp, using stabilisers to graft the beating heart. Large randomised trials such as CORONARY and ROOBY showed no overall survival advantage, and ROOBY suggested poorer graft patency in less experienced hands, so it is best used selectively, for example in patients with a heavily calcified ascending aorta.`
        },
      ],
    },
    {
      title: `Coronary Artery Disease and Bypass Grafting`,
      content: `Atherosclerotic narrowing of the coronary arteries produces stable angina, acute coronary syndromes, ischaemic cardiomyopathy and sudden death. Revascularisation, by PCI or CABG, is indicated to relieve symptoms not controlled by medical therapy and, in certain anatomical patterns, to prolong life. Decisions are made by a **Heart Team** of cardiologist and cardiac surgeon, informed by symptoms, coronary anatomy, left ventricular function, diabetes and patient preference.`,
      subsections: [
        {
          title: `Indications for CABG`,
          content: `Guidelines from the European Society of Cardiology and from the American College of Cardiology and American Heart Association differ in detail, but the core indications in which CABG is favoured are:

- Significant **left main** coronary stenosis, especially with complex multivessel disease (high SYNTAX score).
- **Three-vessel disease**, particularly with diabetes mellitus or impaired left ventricular function, where trials such as SYNTAX and FREEDOM showed better outcomes with surgery than with PCI.
- Two-vessel disease involving the **proximal LAD**, especially with reduced ejection fraction.
- **Ischaemic cardiomyopathy** with multivessel disease and viable myocardium (supported by the long-term STICH results).
- Anatomy unsuitable for PCI, or failed PCI.
- Patients undergoing another cardiac operation, such as valve replacement, who also have significant coronary disease.

Single-vessel disease not involving the proximal LAD, with normal ventricular function, is usually managed medically or with PCI.`
        },
        {
          title: `Conduits`,
          content: `| Conduit | Usual target | Long-term patency | Comments |
|---|---|---|---|
| Left internal thoracic artery (LITA, LIMA) | LAD | Above 90% at 10 years | Gold standard; resists atherosclerosis; confers survival benefit |
| Right internal thoracic artery | Right coronary or circumflex system | Excellent | Bilateral use increases sternal wound risk in diabetics and obese patients |
| Radial artery | Circumflex or right coronary with tight stenosis | Better than vein in randomised data | Prone to spasm; check ulnar collateral circulation (Allen test) |
| Great saphenous vein | Any | Roughly half occluded or diseased by 10 years | Easy to harvest; intimal hyperplasia and atherosclerosis limit durability |

The operation involves median sternotomy, harvesting of conduits, CPB with cardioplegic arrest (or off-pump technique), distal anastomoses to the coronary arteries beyond the stenoses, and proximal anastomoses of free grafts to the ascending aorta. Operative mortality for elective isolated CABG in experienced centres is low, of the order of 1–2%, but rises with age, emergency status, poor ventricular function and renal failure.`
        },
        {
          title: `Mechanical complications of myocardial infarction`,
          content: `Three complications of acute myocardial infarction require emergency surgical referral:

- **Ventricular septal rupture**: new pansystolic murmur, cardiogenic shock and a step-up in oxygen saturation in the right ventricle.
- **Acute mitral regurgitation from papillary muscle rupture**: sudden pulmonary oedema, often with a soft or absent murmur.
- **Free wall rupture**: tamponade and electromechanical dissociation, usually fatal unless contained.

Echocardiography confirms the diagnosis. Intra-aortic balloon pumping or other mechanical support stabilises the patient on the way to surgery.`
        },
      ],
    },
    {
      title: `Valvular Heart Disease`,
      content: `Valve disease results from congenital malformation, degeneration, rheumatic fever or infective endocarditis. In high-income countries calcific aortic stenosis of the elderly dominates; in Nigeria **rheumatic heart disease** is the leading cause, affecting younger patients and frequently involving more than one valve. The guiding principle in both settings is to intervene once the valve lesion is severe and either causing symptoms or beginning to damage the ventricle, because after that point prognosis without intervention deteriorates rapidly.`,
      subsections: [
        {
          title: `Grading severity on echocardiography`,
          content: `| Lesion | Key severe criteria |
|---|---|
| Aortic stenosis | Peak velocity at least 4 m/s, mean gradient at least 40 mmHg, valve area below 1.0 cm² |
| Aortic regurgitation | Vena contracta above 6 mm, holodiastolic flow reversal in the descending aorta, dilated left ventricle |
| Mitral stenosis | Valve area 1.5 cm² or less (very severe at 1.0 cm² or less) |
| Mitral regurgitation | Effective regurgitant orifice area at least 40 mm², regurgitant volume at least 60 mL, vena contracta at least 7 mm |

These cut-offs follow the ESC/EACTS 2021 and ACC/AHA 2020 valve guidelines, which agree on the core values but differ in some thresholds and in the strength of individual recommendations.`
        },
        {
          title: `Aortic stenosis and regurgitation`,
          content: `The classic symptoms of aortic stenosis are **angina, exertional syncope and breathlessness**; once these appear, average survival without valve replacement is only a few years. Indications for intervention include:

- Severe symptomatic aortic stenosis.
- Severe asymptomatic stenosis with left ventricular ejection fraction below 50%, an abnormal exercise test, very severe stenosis (peak velocity of 5 m/s or more in the ACC/AHA guideline, above 5.5 m/s in the ESC/EACTS guideline) or another cardiac operation planned.
- Severe symptomatic aortic regurgitation, or asymptomatic severe regurgitation with reduced ejection fraction (50% or less in the ESC/EACTS guideline, 55% or less in the ACC/AHA guideline) or left ventricular dilatation (end-systolic diameter above 50 mm, or above 25 mm/m² indexed to body surface area).

Options are surgical aortic valve replacement (SAVR) and **transcatheter aortic valve implantation (TAVI)**. TAVI, initially reserved for inoperable or high-risk elderly patients, is now used across a wide risk range in older patients with tricuspid calcific stenosis; SAVR remains preferred in younger patients, bicuspid or rheumatic valves, and when other cardiac surgery is required. TAVI has limited availability in Nigeria and is not designed for rheumatic aortic regurgitation.`
        },
        {
          title: `Rheumatic mitral stenosis`,
          content: `Commissural fusion, leaflet thickening and chordal fusion narrow the mitral orifice. The raised left atrial pressure causes exertional breathlessness, pulmonary oedema, haemoptysis, atrial fibrillation and systemic embolism, and later pulmonary hypertension and right heart failure. Symptoms often first appear or worsen in **pregnancy**, when the increased heart rate and blood volume raise the transmitral gradient.

Management of clinically significant mitral stenosis (valve area 1.5 cm² or less) with symptoms:

1. Medical therapy: diuretics, heart rate control (beta-blockers), anticoagulation for atrial fibrillation or previous embolism, and secondary prophylaxis against rheumatic fever (for example benzathine penicillin G 1.2 million units intramuscularly every 3–4 weeks).
2. **Percutaneous mitral balloon commissurotomy** if valve morphology is favourable (pliable, non-calcified leaflets, minimal subvalvular disease, no left atrial thrombus and no more than mild mitral regurgitation); the Wilkins echocardiographic score (mobility, thickening, calcification and subvalvular disease, each graded 1–4) helps predict success, a total of 8 or less being favourable.
3. **Closed mitral commissurotomy**, performed through a left thoracotomy without bypass, remains a valuable, inexpensive option in resource-limited settings for suitable valves.
4. **Open commissurotomy or mitral valve replacement** on bypass when the valve is heavily calcified, regurgitant or contains left atrial thrombus.`
        },
        {
          title: `Mitral regurgitation`,
          content: `Primary (degenerative or rheumatic) mitral regurgitation warrants surgery when severe and symptomatic, or when asymptomatic with left ventricular ejection fraction of 60% or less or end-systolic diameter of 40 mm or more, or with new atrial fibrillation or pulmonary hypertension. **Repair** is preferred to replacement whenever durable repair is likely, because it preserves ventricular function and avoids prosthesis complications. Degenerative prolapse is very reparable; rheumatic valves are less so, and repair durability is lower because the rheumatic process continues.`
        },
        {
          title: `Choosing a prosthetic valve`,
          content: `| Feature | Mechanical valve | Bioprosthetic (tissue) valve |
|---|---|---|
| Durability | Lifelong in most patients | Structural degeneration, faster in the young |
| Anticoagulation | Lifelong warfarin (vitamin K antagonist); direct oral anticoagulants are contraindicated | Usually only for the first 3 months (warfarin after mitral, aspirin or warfarin after aortic, protocols differ), or long term for other indications such as atrial fibrillation |
| Typical INR target | About 2.5 aortic, 3.0 mitral, adjusted for thrombogenicity and risk factors | Not applicable long term |
| Pregnancy | High risk of valve thrombosis and warfarin embryopathy | Favoured in women planning pregnancy |
| Preferred in | Younger patients able to take and monitor warfarin reliably | Older patients, poor access to INR monitoring, planned pregnancy |

In young Africans with rheumatic disease this choice is genuinely difficult. Bioprostheses calcify quickly in children and young adults, but mechanical valves require reliable INR monitoring, which may be unaffordable or geographically inaccessible, and valve thrombosis is a recognised cause of death after successful surgery. Repair, where feasible, and careful patient education are therefore emphasised.`
        },
        {
          title: `Infective endocarditis`,
          content: `Surgery is indicated in infective endocarditis for heart failure due to valve destruction, uncontrolled infection (abscess, fistula, persistent bacteraemia despite appropriate antibiotics, fungal or highly resistant organisms), and prevention of embolism with large mobile vegetations, particularly after an embolic event. Diagnosis uses the modified Duke criteria, blood cultures before antibiotics, and echocardiography, transoesophageal where available.`
        },
      ],
    },
    {
      title: `Congenital, Pericardial and Aortic Disease`,
      content: `Congenital heart disease is grouped by whether it causes cyanosis and by the direction of shunting. Early diagnosis and timely repair prevent irreversible pulmonary vascular disease. In Nigeria many children present late, so the surgeon must decide whether pulmonary hypertension is still reversible. This section also covers the two pericardial emergencies every surgeon must recognise, tamponade and constriction, and acute aortic dissection, which presents to the emergency room and is easily mistaken for a heart attack.`,
      subsections: [
        {
          title: `Common congenital lesions`,
          content: `| Lesion | Type | Presentation | Surgical principle |
|---|---|---|---|
| Ventricular septal defect | Acyanotic, left to right | Pansystolic murmur, heart failure, failure to thrive | Many small defects close spontaneously; large defects closed with a patch on bypass before pulmonary vascular disease develops |
| Atrial septal defect (secundum) | Acyanotic, left to right | Often asymptomatic; fixed split second heart sound | Device or surgical closure in childhood |
| Patent ductus arteriosus | Acyanotic, left to right | Continuous machinery murmur, bounding pulses | Medical closure in preterm infants; device closure or ligation through left thoracotomy |
| Coarctation of the aorta | Obstructive | Hypertension in arms, weak or delayed femoral pulses, rib notching | Resection and anastomosis through left thoracotomy, or balloon or stent |
| Tetralogy of Fallot | Cyanotic | Cyanosis, hypercyanotic spells, squatting, boot-shaped heart | Complete repair in infancy; palliative systemic to pulmonary (modified Blalock–Taussig) shunt if repair not yet possible |
| Transposition of the great arteries | Cyanotic | Profound cyanosis in the newborn | Prostaglandin E1 and balloon atrial septostomy, then arterial switch in the first weeks |

**Eisenmenger syndrome** occurs when long-standing left to right shunting causes fixed pulmonary vascular disease and the shunt reverses. Closing the defect at this stage is contraindicated, and pregnancy carries a very high maternal mortality.`
        },
        {
          title: `Cardiac tamponade`,
          content: `Tamponade is a clinical diagnosis of haemodynamic compromise caused by pericardial fluid restricting cardiac filling. The rate of accumulation matters more than the volume: as little as 100–200 mL of blood after a stab wound can be fatal, whereas a slowly growing malignant or tuberculous effusion may exceed a litre before decompensation.

Features include **Beck's triad** (hypotension, raised jugular venous pressure and muffled heart sounds), tachycardia, **pulsus paradoxus** (an inspiratory fall in systolic pressure of more than 10 mmHg) and Kussmaul's sign. ECG may show low voltages and electrical alternans. Echocardiography or the pericardial view of the FAST scan shows the effusion and diastolic collapse of the right atrium and right ventricle.

Management depends on the cause:

- **Traumatic tamponade** requires surgical decompression and repair (sternotomy, or anterolateral thoracotomy in extremis). Needle pericardiocentesis is a temporising step only when surgery is not immediately available, because clotted blood often cannot be aspirated.
- **Medical effusions** with tamponade are drained by echocardiography-guided pericardiocentesis, with a subxiphoid **pericardial window** for recurrence, loculation, or when tissue is needed for diagnosis (for example tuberculosis or malignancy).
- Avoid positive pressure ventilation and diuretics before decompression where possible; give fluid to maintain preload.`
        },
        {
          title: `Constrictive pericarditis`,
          content: `In Africa **tuberculosis** is the most important cause of constrictive pericarditis. The thickened, often calcified pericardium restricts diastolic filling, producing raised jugular venous pressure with a prominent y descent, Kussmaul's sign, a pericardial knock, hepatomegaly, ascites and oedema, often mistaken for liver disease. Echocardiography, CT or MRI show pericardial thickening and characteristic interventricular dependence. Treatment of established constriction is **pericardiectomy**, ideally radical, after starting antituberculous therapy; adjunctive corticosteroids for tuberculous pericarditis have been studied (IMPI trial) with mixed results and are not universally recommended.`
        },
        {
          title: `Acute aortic dissection`,
          content: `Acute aortic syndromes comprise classical dissection, intramural haematoma and penetrating atherosclerotic ulcer. In dissection a tear in the intima allows blood to split the media, creating a true and a false lumen. In Nigeria and West Africa **poorly controlled systemic hypertension** is the dominant risk factor; others are Marfan and other connective tissue disorders, bicuspid aortic valve, coarctation, pregnancy, cocaine use, previous aortic surgery and blunt trauma.

| Classification | Type | Extent | Usual management |
|---|---|---|---|
| Stanford | A | Involves the ascending aorta, wherever the tear starts | Emergency surgery |
| Stanford | B | Does not involve the ascending aorta | Medical therapy; endovascular repair if complicated |
| DeBakey | I | Starts in the ascending aorta and extends to the arch and beyond | Emergency surgery |
| DeBakey | II | Confined to the ascending aorta | Emergency surgery |
| DeBakey | III | Starts beyond the left subclavian artery (IIIa thoracic, IIIb extending below the diaphragm) | Medical therapy; endovascular repair if complicated |

**Clinical features**: sudden, severe, tearing or ripping chest pain radiating to the back, often maximal at onset; pulse deficits or a difference in systolic pressure of more than about 20 mmHg between the arms; a new early diastolic murmur of aortic regurgitation; syncope; and malperfusion of branches (stroke, paraplegia, limb or mesenteric ischaemia, renal failure). Type A dissection may extend into the right coronary ostium and mimic an inferior myocardial infarction, and it may rupture into the pericardium, causing tamponade.

**Investigation**: the ECG and troponin are needed but may mislead; the chest X-ray may show a widened mediastinum but is normal in a proportion of patients. **CT angiography** of the whole aorta is the investigation of choice; transoesophageal echocardiography is an alternative in the unstable patient, and bedside transthoracic echocardiography can show a flap, aortic regurgitation or pericardial fluid.

**Management**:

1. Analgesia with intravenous opioids, and admission to a high-dependency or intensive care area.
2. Anti-impulse therapy with an intravenous beta-blocker (for example labetalol or esmolol), aiming for a heart rate of about 60 per minute and a systolic pressure of about 100–120 mmHg, adding a vasodilator only after beta-blockade.
3. **Type A**: emergency surgical replacement of the ascending aorta on cardiopulmonary bypass, with repair or replacement of the aortic valve and arch as needed. Untreated, mortality rises by roughly 1–2% per hour in the first 48 hours, so transfer to a cardiac surgical centre must not be delayed.
4. **Type B**: medical therapy for uncomplicated cases; **thoracic endovascular aortic repair (TEVAR)** for complications such as rupture, malperfusion, refractory pain, uncontrolled hypertension or rapid expansion.

Never give thrombolysis or full anticoagulation for presumed myocardial infarction when the history suggests dissection; it can be fatal.`
        },
      ],
    },
    {
      title: `Chest Trauma`,
      content: `Chest injuries contribute to a large proportion of trauma deaths, yet, according to ATLS, **fewer than 10% of blunt and only about 15–30% of penetrating chest injuries need thoracotomy**; the great majority are managed with airway control, oxygen, analgesia and a chest drain. Management follows Advanced Trauma Life Support (ATLS) principles: identify and treat immediately life-threatening injuries in the primary survey, then search for potentially life-threatening injuries in the secondary survey.`,
      subsections: [
        {
          title: `Immediately life-threatening injuries`,
          content: `| Injury | Key findings | Immediate treatment |
|---|---|---|
| Airway obstruction or tracheobronchial injury | Stridor, hoarseness, surgical emphysema, persistent massive air leak | Secure airway; bronchoscopy; surgical repair of major airway injury |
| Tension pneumothorax | Respiratory distress, hypotension, absent breath sounds, hyperresonance, distended neck veins; tracheal deviation is a late sign | Immediate decompression (needle or finger thoracostomy), then chest drain; do not wait for X-ray |
| Open pneumothorax | Sucking chest wound | Three-sided occlusive dressing, then chest drain away from the wound and formal closure |
| Massive haemothorax | Shock, dull percussion, absent breath sounds | Large-bore IV access, blood, chest drain; thoracotomy if criteria met |
| Flail chest with pulmonary contusion | Paradoxical movement of a segment, hypoxia | Oxygen, analgesia, judicious fluids, ventilation if respiratory failure; consider rib fixation |
| Cardiac tamponade | Beck's triad, positive FAST | Surgical decompression |

ATLS (10th edition) recommends needle decompression of tension pneumothorax in adults at the **fourth or fifth intercostal space just anterior to the midaxillary line**, because the chest wall is often too thick at the traditional second intercostal space in the midclavicular line; the second space remains the recommended site in children. Finger thoracostomy is an effective alternative, especially in ventilated patients.`
        },
        {
          title: `Chest drain insertion`,
          content: `A chest drain is the commonest thoracic procedure, and poor technique causes avoidable deaths.

1. Confirm the side clinically and, unless in extremis, on imaging.
2. Position the patient supine with the arm abducted behind the head, or sitting leaning forward.
3. Prepare the skin, infiltrate local anaesthetic down to the pleura in the safe triangle (fifth intercostal space, anterior to the midaxillary line).
4. Make a 2–3 cm incision along the upper border of the rib below and bluntly dissect over it.
5. Puncture the pleura with blunt forceps and sweep a finger inside to confirm the pleural space and absence of adhesions.
6. Insert the drain (large bore for trauma and haemothorax; smaller Seldinger drains are acceptable for pneumothorax and free-flowing effusions) aiming apically for air and basally and posteriorly for fluid, without using the trocar as a dagger.
7. Connect to an underwater seal, confirm swinging and bubbling, secure with a suture, and obtain a chest X-ray.

The underwater seal bottle must remain below the level of the chest. A drain that bubbles must never be clamped, because a tension pneumothorax may result. Fluid should be drained in a controlled way in large chronic effusions to reduce the risk of re-expansion pulmonary oedema.`
        },
        {
          title: `Indications for urgent thoracotomy`,
          content: `- Initial drainage of more than **1,500 mL** of blood from a chest drain.
- Continued drainage of more than about **200 mL per hour for 2–4 hours**.
- Persistent need for transfusion to maintain haemodynamic stability.
- Cardiac tamponade or penetrating cardiac injury.
- Massive air leak with failure of lung expansion despite adequate drainage (suspect bronchial injury).
- Penetrating injury traversing the mediastinum in an unstable patient.
- Oesophageal or diaphragmatic injury, and great vessel injury.

These figures are guides; the trend and the patient's physiology matter more than a single number. **Resuscitative (emergency department) thoracotomy** has the best results in penetrating thoracic injury with recent loss of signs of life, particularly stab wounds causing tamponade; outcomes after blunt trauma without signs of life are very poor.`
        },
        {
          title: `Other important injuries`,
          content: `- **Rib fractures**: the main threat is pain leading to sputum retention and pneumonia, particularly in the elderly; each additional fractured rib increases risk. Provide multimodal analgesia, regional blocks and physiotherapy.
- **Pulmonary contusion**: worsens over 24–72 hours; avoid fluid overload.
- **Blunt aortic injury**: suspect after rapid deceleration with a widened mediastinum, loss of the aortic knuckle, depressed left main bronchus, deviation of a nasogastric tube to the right or apical cap; confirm with CT angiography; control blood pressure and repair, now usually by endovascular stent graft.
- **Diaphragmatic rupture**: more often left sided; bowel or a nasogastric tube in the chest; repair through the abdomen in the acute phase.
- **Retained haemothorax**: early VATS evacuation (within the first week) reduces the risk of empyema and fibrothorax.`
        },
      ],
    },
    {
      title: `Pleural Disease: Pneumothorax, Effusion and Empyema`,
      content: `Pleural disease forms a large part of thoracic practice in Nigeria. The surgeon must distinguish transudates from exudates, recognise when an effusion has become infected, and choose the least invasive intervention that will fully expand the lung.`,
      subsections: [
        {
          title: `Spontaneous pneumothorax`,
          content: `**Primary spontaneous pneumothorax** occurs in tall, thin young adults, often smokers, from rupture of apical blebs. **Secondary pneumothorax** complicates underlying lung disease such as chronic obstructive pulmonary disease, tuberculosis, HIV-related Pneumocystis pneumonia or cystic lung disease, and is more dangerous because reserve is limited.

The British Thoracic Society 2023 guideline emphasises symptoms and patient priorities rather than size alone: minimally symptomatic primary pneumothorax may be managed conservatively, while symptomatic patients need aspiration, an ambulatory device or a chest drain. Secondary pneumothorax usually needs a drain and admission. Surgery (VATS bullectomy with pleurodesis or pleurectomy) is indicated for a second ipsilateral episode, a first contralateral episode, bilateral simultaneous pneumothorax, persistent air leak beyond about 5–7 days, haemopneumothorax, and occupations at risk such as pilots and divers.`
        },
        {
          title: `Transudate or exudate: Light's criteria`,
          content: `An effusion is an **exudate** if it meets at least one of the following:

- Pleural fluid protein to serum protein ratio greater than 0.5.
- Pleural fluid LDH to serum LDH ratio greater than 0.6.
- Pleural fluid LDH greater than two thirds of the upper limit of normal for serum LDH.

Transudates (heart failure, cirrhosis, nephrotic syndrome) are treated medically. Exudates require a cause: parapneumonic infection, tuberculosis, malignancy, pulmonary embolism or inflammatory disease. In Nigeria tuberculous effusion is a common exudate; it is lymphocyte rich, and a raised adenosine deaminase supports the diagnosis, although pleural biopsy gives the highest yield.`
        },
        {
          title: `Stages of parapneumonic effusion and empyema`,
          content: `| Stage | Timing (approximate) | Fluid characteristics | Treatment |
|---|---|---|---|
| Exudative (simple parapneumonic) | First few days | Clear, free flowing, pH above 7.2, normal glucose | Antibiotics; drain if large or symptomatic |
| Fibrinopurulent (complicated parapneumonic or empyema) | About 1–3 weeks | Turbid or frank pus, loculations, pH below 7.2, glucose below about 3.3 mmol/L (60 mg/dL), LDH above about 1,000 IU/L, organisms on Gram stain | Antibiotics, chest drain, intrapleural fibrinolytic therapy or early VATS debridement |
| Organising (chronic) | Beyond about 3–6 weeks | Thick fibrous peel encases the lung (trapped lung) | Decortication by thoracotomy or VATS; open drainage in unfit patients |

A pleural fluid **pH below 7.2** in a patient with pneumonia indicates the need for chest drainage, as does frank pus or organisms on Gram stain or culture. Pleural pH should be measured with a blood gas analyser on fluid collected anaerobically, not with litmus paper.`
        },
        {
          title: `Treatment principles in empyema`,
          content: `1. **Antibiotics** covering community pathogens and anaerobes (for example a beta-lactam with beta-lactamase inhibitor, or a cephalosporin plus metronidazole), adjusted to culture, for a total course of about 2–6 weeks guided by clinical and radiological response. Aminoglycosides penetrate the pleural space poorly.
2. **Drainage** of all infected fluid with an image-guided chest drain.
3. **Intrapleural fibrinolysis**: the MIST2 trial showed that combined tissue plasminogen activator 10 mg and DNase 5 mg, given intrapleurally twice daily for 3 days, improved radiological drainage (the primary outcome), with fewer surgical referrals and shorter hospital stay as secondary outcomes, whereas either agent alone did not. Streptokinase alone does not improve outcomes (MIST1).
4. **Surgery** when there is persistent sepsis and a residual collection despite drainage and fibrinolytics, typically within 5–7 days: VATS debridement in the fibrinopurulent stage, and **decortication** in the organising stage to free the trapped lung.
5. **Nutrition**, physiotherapy and treatment of the underlying cause (including tuberculosis and HIV screening).

In frail patients with chronic empyema who cannot tolerate decortication, **open drainage** by rib resection or an Eloesser flap allows the cavity to drain and slowly obliterate. **Tuberculous empyema** requires antituberculous chemotherapy, drainage and frequently decortication; it may also be associated with bronchopleural fistula.`
        },
        {
          title: `Malignant pleural effusion`,
          content: `Malignant effusion, commonly from breast or lung cancer, lymphoma or mesothelioma, indicates incurable (M1a) disease in lung cancer. The goal is palliation of breathlessness with the fewest procedures. Options are therapeutic aspiration, talc pleurodesis (by slurry through a drain or by poudrage at thoracoscopy) when the lung expands fully, or an **indwelling pleural catheter** for trapped lung or failed pleurodesis, which allows the patient to drain fluid at home.`
        },
      ],
    },
    {
      title: `Lung Cancer`,
      content: `Lung cancer is the commonest cause of cancer death globally. Tobacco smoking causes the majority of cases; other risk factors include occupational exposures (asbestos, radon, silica), indoor air pollution from biomass fuels, previous lung scarring and family history. In Nigeria the incidence is lower than in heavily smoking populations but rising, and late presentation with misdiagnosis as tuberculosis is a recurring theme: persistent cough, haemoptysis or a new mass in an adult smoker with negative sputum for tuberculosis must be investigated for cancer.`,
      subsections: [
        {
          title: `Pathology`,
          content: `| Type | Approximate proportion | Features |
|---|---|---|
| Adenocarcinoma | Most common | Peripheral; common in never smokers and women; targetable mutations (EGFR, ALK, ROS1 and others) |
| Squamous cell carcinoma | Common | Central; associated with smoking; cavitation; hypercalcaemia from PTH-related peptide |
| Large cell carcinoma | Uncommon | Diagnosis of exclusion |
| Small cell carcinoma | About 10–15% | Central, aggressive, early metastasis; SIADH, ectopic ACTH, Lambert–Eaton syndrome; usually treated with chemotherapy and radiotherapy, not surgery |
| Carcinoid tumours | Uncommon | Typical and atypical; often endobronchial; resection is treatment of choice |

Non-small cell lung cancer (NSCLC) accounts for about 85% of cases and is the group for which surgery offers cure in early stages.`
        },
        {
          title: `Clinical features`,
          content: `- **Local**: cough, haemoptysis, breathlessness, wheeze, recurrent pneumonia in the same lobe, chest pain.
- **Regional spread**: hoarseness (left recurrent laryngeal nerve), raised hemidiaphragm (phrenic nerve), superior vena cava obstruction, dysphagia, pleural effusion, **Pancoast tumour** with Horner's syndrome and C8–T1 pain and wasting.
- **Distant metastases**: bone pain, headache or seizures, jaundice or hepatomegaly, adrenal masses.
- **Paraneoplastic**: finger clubbing and hypertrophic pulmonary osteoarthropathy, hypercalcaemia, SIADH, Cushing's syndrome, myasthenic syndromes.
- **Systemic**: weight loss, fatigue, anorexia.`
        },
        {
          title: `TNM staging essentials`,
          content: `Staging follows the IASLC TNM classification. The 8th edition remains widely taught; the 9th edition (2024) keeps the T and M categories but subdivides N2 into single-station (N2a) and multiple-station (N2b) disease and M1c into single-organ (M1c1) and multiple-organ (M1c2) metastases.

| Category | Definition (8th edition, simplified) |
|---|---|
| T1 | Tumour 3 cm or less, surrounded by lung or visceral pleura, not involving main bronchus (T1a up to 1 cm, T1b over 1–2 cm, T1c over 2–3 cm) |
| T2 | Over 3–5 cm, or involving main bronchus without carina, or visceral pleural invasion, or atelectasis extending to the hilum (T2a over 3–4 cm, T2b over 4–5 cm) |
| T3 | Over 5–7 cm, or invading chest wall, phrenic nerve or parietal pericardium, or separate nodule in the same lobe |
| T4 | Over 7 cm, or invading diaphragm, mediastinum, heart, great vessels, trachea, carina, recurrent laryngeal nerve, oesophagus or vertebra, or separate nodule in a different ipsilateral lobe |
| N1 | Ipsilateral peribronchial or hilar nodes |
| N2 | Ipsilateral mediastinal or subcarinal nodes |
| N3 | Contralateral mediastinal or hilar nodes, or any scalene or supraclavicular nodes |
| M1a | Separate nodule in contralateral lung, pleural or pericardial nodules, or malignant pleural or pericardial effusion |
| M1b | Single extrathoracic metastasis |
| M1c | Multiple extrathoracic metastases |

In broad terms, stages I and II are node negative or N1 disease that is usually resectable; stage III includes N2 and N3 disease and locally advanced T4 tumours; and stage IV means metastatic disease.`
        },
        {
          title: `Investigation and staging pathway`,
          content: `1. **Chest X-ray** is often the first test but may be normal.
2. **Contrast-enhanced CT of the chest and upper abdomen** (including liver and adrenals) defines the tumour, nodes and common metastatic sites.
3. **PET-CT** is recommended for all patients being considered for radical treatment; it detects unsuspected nodal and distant disease, but false positives occur with infection and tuberculosis, which is a major limitation in West Africa.
4. **Tissue diagnosis** by bronchoscopy (central lesions), CT-guided percutaneous biopsy (peripheral lesions) or biopsy of the most accessible site that would confer the highest stage.
5. **Mediastinal nodal staging**: enlarged or PET-positive mediastinal nodes must be sampled before resection, preferably by endobronchial ultrasound-guided transbronchial needle aspiration (EBUS-TBNA), with mediastinoscopy if EBUS is negative but suspicion is high.
6. **Brain MRI or contrast CT** for stage II–III disease being considered for curative treatment, and for neurological symptoms.
7. **Molecular testing** (EGFR, ALK, PD-L1 and others) on adenocarcinoma and advanced disease to guide systemic therapy.
8. **Physiological assessment** for surgery, as described earlier.

Never deny a patient a potentially curative operation on the basis of imaging alone: an enlarged node or adrenal mass must be confirmed histologically if it would change management.`
        },
        {
          title: `Treatment by stage`,
          content: `| Stage | Usual treatment |
|---|---|
| I | Anatomical lobectomy with systematic nodal dissection; sublobar resection (segmentectomy) for small peripheral tumours of 2 cm or less is supported by JCOG0802 and CALGB 140503; stereotactic ablative radiotherapy for medically inoperable patients |
| II | Lobectomy (or pneumonectomy if required for complete resection) followed by adjuvant chemotherapy; targeted or immunotherapy adjuvants for selected patients |
| IIIA | Multidisciplinary decision: neoadjuvant chemoimmunotherapy followed by surgery for selected resectable disease, or concurrent chemoradiotherapy followed by consolidation immunotherapy |
| IIIB–IIIC | Concurrent chemoradiotherapy; surgery rarely |
| IV | Systemic therapy (chemotherapy, targeted agents, immunotherapy), palliative radiotherapy, management of effusions and symptoms |

The aim of surgery is an **R0 resection** (clear margins) with systematic lymph node dissection or sampling. Lobectomy has a lower operative mortality than pneumonectomy, and right pneumonectomy carries the highest risk, including bronchopleural fistula. VATS or robotic lobectomy reduces pain and length of stay compared with open surgery with equivalent oncological outcomes in experienced hands. Lung cancer screening with low-dose CT reduced lung cancer mortality in the NLST and NELSON trials in high-risk smokers, but organised screening is not established in Nigeria.`
        },
        {
          title: `The solitary pulmonary nodule`,
          content: `A solitary nodule is a rounded opacity of 3 cm or less surrounded by lung. Malignancy risk rises with size, age, smoking, upper lobe location, spiculated margins and growth. Benign causes common in Nigeria include tuberculoma, histoplasmoma and hamartoma (popcorn calcification). Management follows guidelines such as those of the Fleischner Society and the British Thoracic Society: small low-risk nodules are followed by serial CT, and larger or suspicious nodules are assessed with PET-CT, biopsy or excision. In a tuberculosis-endemic setting a positive PET scan is not proof of cancer.`
        },
      ],
    },
    {
      title: `Mediastinal Masses and the Oesophagus`,
      content: `Mediastinal masses range from benign cysts to aggressive lymphomas and germ cell tumours. Age, symptoms, compartment and tumour markers usually narrow the diagnosis before biopsy. In adults about half or more of mediastinal masses lie in the prevascular (anterior) compartment. The oesophagus runs through the visceral compartment, and its emergencies (perforation and corrosive injury) and its cancer are also managed by thoracic surgeons, so they are covered at the end of this section.`,
      subsections: [
        {
          title: `Differential diagnosis by compartment`,
          content: `| Compartment | Common lesions |
|---|---|
| Prevascular (anterior) | The "4 Ts": thymoma and other thymic lesions, teratoma and other germ cell tumours, "terrible" lymphoma, thyroid (retrosternal goitre); also parathyroid adenoma and lymphangioma |
| Visceral (middle) | Lymphadenopathy (tuberculosis, sarcoidosis, lymphoma, metastases), bronchogenic and pericardial cysts, aortic aneurysm, oesophageal lesions |
| Paravertebral (posterior) | Neurogenic tumours (schwannoma, neurofibroma, ganglioneuroma, neuroblastoma in children), paravertebral abscess (Pott's disease), extramedullary haematopoiesis (for example in sickle cell disease or thalassaemia) |

In children, neurogenic tumours and lymphoma predominate; in adults, thymoma and lymphoma are the commonest anterior masses.`
        },
        {
          title: `Clinical features and investigation`,
          content: `Many masses are found incidentally. Symptoms arise from compression or invasion (cough, stridor, dysphagia, superior vena cava obstruction, hoarseness, Horner's syndrome) or from systemic effects (myasthenia gravis with thymoma, B symptoms with lymphoma, gynaecomastia with germ cell tumours).

Investigations:

- **Contrast CT** defines compartment, fat, calcification, cystic change and invasion; MRI helps with neurogenic tumours and spinal canal extension.
- **Tumour markers** in every young man with an anterior mass: alpha-fetoprotein and beta-hCG. Markedly raised AFP indicates a non-seminomatous germ cell tumour; pure seminoma does not raise AFP.
- **Acetylcholine receptor antibodies** if myasthenia gravis is suspected.
- **Tissue** by CT-guided core biopsy, mediastinoscopy or anterior mediastinotomy (Chamberlain procedure), unless the lesion looks like a resectable thymoma, in which case biopsy may be avoided to prevent tumour seeding and the lesion removed whole.`
        },
        {
          title: `Anaesthetic danger of anterior masses`,
          content: `Large anterior mediastinal masses, particularly lymphomas in children and young adults, can cause **complete airway or cardiovascular collapse on induction of general anaesthesia**, because loss of muscle tone and positive pressure ventilation allow the mass to compress the trachea, bronchi or heart. Warning signs are orthopnoea, stridor, superior vena cava obstruction and tracheal compression on CT. Obtain tissue under local anaesthesia where possible (for example from a peripheral node or pleural fluid), keep the patient spontaneously breathing, have rigid bronchoscopy and, where available, extracorporeal support ready, and consider steroid or radiotherapy only after diagnostic tissue has been taken, because they can destroy the histology of lymphoma.`
        },
        {
          title: `Thymoma and myasthenia gravis`,
          content: `About a third to a half of patients with thymoma have myasthenia gravis, and a smaller proportion of patients with myasthenia have a thymoma. Thymomas are staged by the Masaoka–Koga system or the TNM classification, based on capsular invasion and spread. Complete **thymectomy** via sternotomy, VATS or robotic approach is the treatment of choice for resectable thymoma, with radiotherapy for incomplete resection or invasive tumours. Thymectomy also benefits patients with non-thymomatous generalised acetylcholine receptor antibody–positive myasthenia gravis, as shown by the MGTX randomised trial. Myasthenic patients must be optimised preoperatively and watched for postoperative myasthenic crisis.`
        },
        {
          title: `Oesophageal perforation`,
          content: `Oesophageal perforation is one of the most lethal injuries of the gastrointestinal tract because gastric contents and saliva contaminate the mediastinum, causing mediastinitis and sepsis. Mortality rises steeply when diagnosis is delayed beyond about 24 hours.

| Cause | Examples |
|---|---|
| Iatrogenic (commonest in most series) | Endoscopy, dilatation of strictures or achalasia, transoesophageal echocardiography, nasogastric tube insertion |
| Spontaneous (Boerhaave syndrome) | Full-thickness tear, usually of the left posterolateral lower oesophagus, after forceful vomiting |
| Foreign body | Fish or meat bones, dentures, coins and button batteries in children |
| Trauma | Penetrating neck or chest injury, rarely blunt trauma |
| Other | Corrosive ingestion, tumour, operative injury |

**Clinical features** are pain (neck, chest or epigastric) after vomiting or instrumentation, dysphagia, fever, tachycardia and subcutaneous emphysema; vomiting, lower chest pain and surgical emphysema form **Mackler's triad** of Boerhaave syndrome. The presentation is often mistaken for myocardial infarction, perforated peptic ulcer or pancreatitis.

**Investigation**: the chest X-ray may show pneumomediastinum, surgical emphysema, a left pleural effusion or hydropneumothorax. A contrast swallow with a water-soluble agent (followed by dilute barium if negative), or CT with oral contrast, confirms the leak. Pleural fluid with a low pH, high amylase or food particles is diagnostic.

**Management principles**:

1. Nil by mouth, intravenous fluids, broad-spectrum antibiotics with antifungal cover, and a proton pump inhibitor.
2. Drain all contaminated pleural and mediastinal collections.
3. Establish enteral nutrition early, usually by feeding jejunostomy or a nasojejunal tube.
4. Small, contained perforations (often after instrumentation) in a stable patient may be managed without operation under close observation.
5. Uncontained perforations seen early in a fit patient are best treated by **primary repair** in layers, buttressed with a pleural, intercostal muscle or diaphragmatic flap, through a left thoracotomy for lower third tears and a right thoracotomy for mid-oesophageal tears.
6. Endoscopic covered stents or clips are used in selected patients where expertise is available.
7. Late presentation with a devitalised oesophagus may require drainage with exclusion and diversion (cervical oesophagostomy and gastrostomy), or oesophagectomy, particularly when there is underlying malignancy or stricture.`
        },
        {
          title: `Corrosive injury and oesophageal cancer`,
          content: `**Corrosive (caustic) ingestion** is a recurring problem in Nigeria, from accidental ingestion of caustic soda (lye) by children, often stored in drink bottles, and deliberate ingestion by adults. Alkalis cause liquefactive necrosis that penetrates deeply, mainly in the oesophagus; acids cause coagulative necrosis and tend to injure the stomach more.

Initial management is resuscitation and airway assessment (stridor and drooling suggest laryngeal injury). Do not induce vomiting, attempt neutralisation or pass a nasogastric tube blindly. Early endoscopy, ideally within the first 12–48 hours, grades the injury using the **Zargar classification**; endoscopy is avoided in the second week, when the oesophageal wall is weakest.

| Zargar grade | Endoscopic finding | Risk of stricture |
|---|---|---|
| 0 | Normal mucosa | Negligible |
| 1 | Oedema and hyperaemia | Negligible |
| 2a | Friability, erosions, blisters, exudates, superficial ulcers | Low |
| 2b | As 2a plus deep discrete or circumferential ulceration | High |
| 3a | Small scattered areas of necrosis | High |
| 3b | Extensive necrosis | Very high, with risk of perforation |

Deep injuries are watched for perforation and mediastinitis, may need a feeding gastrostomy or jejunostomy, and frequently progress to strictures over the following weeks. Strictures are treated by repeated bougie or balloon dilatation; long, refractory strictures need **oesophageal replacement** with a colon interposition or gastric pull-up. There is a long-term increased risk of squamous carcinoma in the scarred oesophagus, and prevention by safe storage of caustic soda is far more effective than any treatment.

**Oesophageal cancer** in Nigeria is mainly squamous cell carcinoma, presenting late with progressive dysphagia, first to solids and then to liquids, and with weight loss; adenocarcinoma of the lower oesophagus is the predominant type in many high-income countries. Investigation is by endoscopy with biopsy, CT of the chest and abdomen, and, where available, endoscopic ultrasound and PET-CT. For resectable locally advanced disease, neoadjuvant chemoradiotherapy followed by surgery improved survival in the CROSS trial; operations include the Ivor Lewis (abdominal and right thoracic), McKeown (three-stage) and transhiatal oesophagectomy. Most patients in resource-limited settings need palliation of dysphagia with a self-expanding metal stent, radiotherapy or brachytherapy.`
        },
      ],
    },
    {
      title: `Massive Haemoptysis`,
      content: `Massive (life-threatening) haemoptysis has been defined variously as anything from 100 mL to 600 mL in 24 hours; more useful is a functional definition: any bleeding that threatens the airway, gas exchange or haemodynamic stability. Patients die of **asphyxiation**, not exsanguination, because the anatomical dead space of the airways is only about 150 mL. In Nigeria the commonest causes are active or previous **tuberculosis** (cavity erosion, bronchiectasis, aspergilloma, Rasmussen aneurysm), bronchiectasis from other causes, lung cancer and, less often, mitral stenosis, bleeding disorders and trauma. Most bleeding comes from the high-pressure **bronchial arterial** circulation.`,
      subsections: [
        {
          title: `Stepwise management`,
          content: `1. **Protect the airway and the good lung**: position the patient with the **bleeding side down**, give high-flow oxygen, and intubate early if gas exchange fails, using a large tube to permit bronchoscopy, selective intubation of the non-bleeding main bronchus, a double-lumen tube or a bronchial blocker.
2. **Resuscitate**: large-bore access, crossmatch, correct coagulopathy; tranexamic acid is commonly used though evidence for it is limited.
3. **Localise**: chest X-ray, CT angiography if the patient is stable enough, and bronchoscopy. Rigid bronchoscopy allows better suction and tamponade; flexible bronchoscopy allows cold saline, topical adrenaline and balloon tamponade.
4. **Control the source**: **bronchial artery embolisation** is the first-line definitive procedure where available, with high initial success but recurrence in a significant minority.
5. **Surgery** (lobectomy or, rarely, pneumonectomy) when embolisation fails or is unavailable, for aspergilloma, for trauma, and for localised disease in a fit patient. Emergency resection during active bleeding carries much higher mortality than delayed elective resection after control.

In many Nigerian hospitals interventional radiology is not available, so positioning, lung isolation and timely surgery by an experienced team remain the main tools.`
        },
        {
          title: `Aspergilloma`,
          content: `An aspergilloma (fungal ball) colonises an old tuberculous cavity and classically causes recurrent haemoptysis. CT shows a mobile intracavitary mass with an air crescent. Antifungal drugs have limited effect on the ball itself. Resection is curative for symptomatic, localised disease in patients with adequate lung function, but surgery is technically difficult because of dense pleural adhesions and carries risk of bleeding, prolonged air leak and empyema. Embolisation controls acute bleeding but recurrence is common.`
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `Most deaths after cardiothoracic surgery occur from complications that were recognised late. Postoperative care is protocol driven: frequent observation of haemodynamics, drain output, urine output, gas exchange, temperature, pain and mental state, with clear escalation thresholds.`,
      subsections: [
        {
          title: `After cardiac surgery`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Bleeding | Drain output persistently high (for example above about 200 mL/h in the first hours), falling haemoglobin | Correct temperature, heparin effect (protamine), platelets and factors; re-explore if surgical bleeding is suspected |
| Cardiac tamponade | Rising filling pressures, falling cardiac output, sudden reduction in drain output after high losses | Urgent re-exploration; may need reopening at the bedside |
| Low cardiac output syndrome | Hypotension, oliguria, cold peripheries, rising lactate | Optimise preload, rate and rhythm (pacing), inotropes, intra-aortic balloon pump |
| Atrial fibrillation | Commonest arrhythmia, often on the second or third day | Correct potassium and magnesium, rate or rhythm control, anticoagulation if persistent |
| Stroke and delirium | Focal deficit, confusion | Imaging, supportive care, prevention through careful aortic handling |
| Acute kidney injury | Rising creatinine, oliguria | Maintain perfusion, avoid nephrotoxins, renal replacement therapy if needed |
| Sternal wound infection and mediastinitis | Sternal click, discharge, fever, instability | Debridement, antibiotics, negative pressure therapy, flap reconstruction |
| Prosthetic valve thrombosis or endocarditis | New murmur, muffled prosthetic clicks, emboli, fever | Echocardiography, anticoagulation review, thrombolysis or reoperation |`
        },
        {
          title: `After lung resection`,
          content: `- **Prolonged air leak**, conventionally defined as one lasting beyond 5 days, is the commonest complication; most settle with time, a portable valve or chemical pleurodesis.
- **Sputum retention, atelectasis and pneumonia**: prevented by analgesia, early mobilisation, physiotherapy and, if necessary, bronchoscopic toilet or minitracheostomy.
- **Atrial fibrillation**: common after major resection, especially pneumonectomy.
- **Bronchopleural fistula**: most frequent after right pneumonectomy, typically in the first 2 weeks; suspect when a patient coughs up serosanguinous fluid, develops sepsis, or the fluid level in the pneumonectomy space falls on X-ray. Place the patient **operated side down** to protect the remaining lung, drain the space and refer for repair, usually with a muscle or omental flap.
- **Post-pneumonectomy pulmonary oedema**: a form of acute lung injury of the remaining lung; prevention by restrictive fluid strategy.
- **Haemorrhage**, chylothorax, recurrent laryngeal and phrenic nerve injury, and empyema.

After pneumonectomy the drain, if used, is often clamped and released intermittently or kept on a balanced system, and suction is not applied, to avoid mediastinal shift.`
        },
        {
          title: `Chest drain management on the ward`,
          content: `- Record drainage volume, swinging and bubbling at least every shift.
- **Swinging** with respiration means the drain is patent and in the pleural space; loss of swing suggests blockage, kinking or full lung expansion.
- **Bubbling** indicates a continuing air leak from the lung or a leak in the system; check the connections before attributing it to the lung.
- Never lift the bottle above chest level, and never clamp a bubbling drain.
- Remove the drain when air leak has stopped and drainage is low (many units accept up to about 200–300 mL per day of serous fluid after lung resection), with the lung expanded on X-ray, at the end of expiration or during a Valsalva manoeuvre.`
        },
      ],
    },
    {
      title: `Cardiothoracic Surgery in Resource-Limited Settings`,
      content: `The principles of thoracic surgery do not change with resources, but the route to them often does. A surgeon in a district or state hospital in Nigeria can safely manage most chest trauma, drain pleural collections, perform rib resection drainage for chronic empyema and stabilise patients for transfer, provided core principles are respected.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Chest drains**: improvised underwater seals using sterile bottles and tubing are acceptable if the seal depth (2–3 cm under water) and bottle position are correct. Teach nurses to monitor them.
- **Diagnosis without CT or PET**: use careful clinical assessment, chest X-ray in two views, ultrasound for effusions and tamponade (bedside ultrasound is cheap and transformative), and pleural fluid biochemistry.
- **Empyema**: early, adequate drainage is the most important intervention; when fibrinolytics are unaffordable, early surgical drainage or open drainage may be more realistic than prolonged ineffective tube drainage.
- **Closed mitral commissurotomy** remains an effective, affordable operation for suitable rheumatic mitral stenosis where bypass is unavailable.
- **Valve prosthesis choice** must consider access to INR testing, cost of warfarin, distance from the hospital and plans for pregnancy.
- **Rheumatic fever prevention**: treatment of streptococcal pharyngitis and secondary prophylaxis with benzathine penicillin prevent far more disease than surgery can treat.
- **Transfer**: stabilise airway, breathing and circulation, insert a chest drain before transfer if pneumothorax is suspected, and send clear documentation and images.`
        },
        {
          title: `Special groups`,
          content: `- **Children**: ribs are compliant, so major internal injury may occur without fractures; needle decompression is at the second intercostal space in the midclavicular line; empyema in children generally does well with drainage and fibrinolytics, and decortication is needed less often than in adults.
- **Pregnancy**: the physiological increase in cardiac output unmasks mitral stenosis; balloon commissurotomy can be performed during pregnancy for refractory symptoms; cardiac surgery on bypass carries significant fetal risk; anticoagulation in women with mechanical valves requires specialist planning, because warfarin crosses the placenta and causes embryopathy (particularly in weeks 6–12, with lower risk at daily doses of 5 mg or less) while heparins carry a higher risk of valve thrombosis.
- **The elderly**: rib fractures carry a markedly higher morbidity and mortality; aggressive analgesia and early physiotherapy are essential; frailty and cognitive function should inform decisions about major resection or open-heart surgery.
- **People living with HIV**: pneumothorax from Pneumocystis infection, tuberculous empyema and lymphoma presenting as mediastinal mass are more common.`
        },
      ],
    },
  ],

  keyPoints: [
    `Most chest injuries, blunt or penetrating, are managed with airway support, oxygen, analgesia and a correctly placed chest drain; thoracotomy is needed in a minority.`,
    `Tension pneumothorax is a clinical diagnosis and must be decompressed before imaging; in adults ATLS now recommends the fourth or fifth intercostal space just anterior to the midaxillary line.`,
    `Initial chest drain output above 1,500 mL or continued bleeding above about 200 mL per hour for 2–4 hours indicates thoracotomy for haemothorax.`,
    `Cardiopulmonary bypass needs full heparinisation reversed by protamine, and cardioplegia arrests the heart in diastole to protect the myocardium during aortic cross-clamping.`,
    `The left internal thoracic artery to LAD graft is the cornerstone of CABG, with patency above 90% at 10 years.`,
    `CABG is favoured over PCI for left main and complex three-vessel disease, especially with diabetes or impaired ventricular function.`,
    `Rheumatic heart disease is the dominant valve pathology in Nigeria; favourable mitral stenosis is treated by balloon or closed commissurotomy, and secondary penicillin prophylaxis is essential.`,
    `Empyema progresses through exudative, fibrinopurulent and organising stages; pleural pH below 7.2 in pneumonia indicates drainage, and an organised peel needs decortication.`,
    `Combined intrapleural tPA and DNase (MIST2) improves drainage of infected pleural collections; neither agent alone does.`,
    `Lung cancer staging requires CT, PET-CT where available and histological confirmation of suspicious mediastinal nodes before a patient is denied surgery.`,
    `Fitness for lung resection is judged from predicted postoperative FEV1 and DLCO, supplemented by exercise testing when values are borderline.`,
    `Anterior mediastinal masses include thymoma, teratoma, lymphoma and thyroid; large masses can cause airway collapse on induction of anaesthesia.`,
    `In massive haemoptysis patients die of asphyxia: place the bleeding side down, isolate the good lung, then localise and control by embolisation or resection.`,
    `Stanford type A aortic dissection (ascending aorta involved) needs emergency surgery; uncomplicated type B is treated medically, with endovascular repair for complications.`,
    `Oesophageal perforation is a time-critical emergency: confirm with water-soluble contrast or CT, drain, feed, cover with antibiotics, and repair early when the patient is fit.`,
  ],

  examTips: [
    `In trauma vignettes, treat the tension pneumothorax or tamponade before any investigation is ordered; examiners penalise "send for chest X-ray" in a shocked patient.`,
    `Know the safe triangle boundaries and the position of the neurovascular bundle on the lower border of each rib; these are favourite viva questions.`,
    `For valve questions, quote the severity cut-offs (aortic stenosis velocity 4 m/s, mean gradient 40 mmHg, area 1.0 cm²; mitral stenosis area 1.5 cm²) and link each indication for surgery to symptoms or ventricular dysfunction.`,
    `When staging lung cancer, remember that N2 means ipsilateral mediastinal or subcarinal nodes and N3 means contralateral or supraclavicular nodes; malignant pleural effusion is M1a, not T4.`,
    `For empyema, always state the stage, the treatment for that stage and the role of surgery; mention tuberculosis and HIV testing in the Nigerian context.`,
    `In Part II clinicals, a scar from a left lateral thoracotomy in a young adult with rheumatic heart disease suggests previous closed mitral commissurotomy, and in a child suggests PDA ligation, coarctation repair or a Blalock–Taussig shunt.`,
    `Quote landmark trials accurately but briefly: SYNTAX and FREEDOM for CABG versus PCI, STICH for ischaemic cardiomyopathy, MIST2 for empyema, MGTX for thymectomy, NLST and NELSON for screening.`,
    `For aortic dissection, state the Stanford type first because it decides surgery versus medical therapy, then give the anti-impulse targets (heart rate about 60 per minute, systolic pressure about 100–120 mmHg).`,
  ],

  clinicalPearls: [
    `A chest drain that is bubbling must never be clamped; a drain that has stopped swinging is either blocked or the lung has fully expanded, and the X-ray will tell you which.`,
    `After cardiac surgery, a sudden fall in drain output in a patient who was bleeding heavily is a warning of tamponade, not a reassuring sign.`,
    `A young adult in Nigeria with "asthma" or recurrent pulmonary oedema during pregnancy should be examined for the tapping apex and mid-diastolic murmur of mitral stenosis.`,
    `A patient with ascites, hepatomegaly and a very high jugular venous pressure but normal liver function may have tuberculous constrictive pericarditis, not liver disease.`,
    `A young man with an anterior mediastinal mass needs AFP and beta-hCG before any biopsy; markedly raised AFP points to a non-seminomatous germ cell tumour.`,
    `Orthopnoea in a patient with an anterior mediastinal mass is a red flag for airway collapse under general anaesthesia; obtain tissue under local anaesthesia whenever possible.`,
    `After pneumonectomy, a patient who coughs up thin pink fluid has a bronchopleural fistula until proven otherwise; sit them up with the operated side down.`,
    `A smoker with a "tuberculosis" mass that does not respond to treatment, with repeatedly negative sputum, needs bronchoscopy and biopsy for lung cancer.`,
  ],

  commonMistakes: [
    `Inserting chest drains too low or with a sharp trocar, injuring the liver, spleen, diaphragm or lung.`,
    `Delaying decompression of a suspected tension pneumothorax to obtain a chest X-ray.`,
    `Treating a fibrinopurulent empyema with weeks of antibiotics alone, or with a small drain that is never checked, so that it progresses to an organised peel.`,
    `Performing needle pericardiocentesis and then delaying surgery for traumatic tamponade, when clotted blood and an ongoing cardiac wound need operative repair.`,
    `Declaring a lung cancer inoperable because of an enlarged node or PET-positive lesion that has not been confirmed histologically, especially in a tuberculosis-endemic area.`,
    `Giving steroids or radiotherapy for a suspected mediastinal lymphoma before diagnostic tissue is obtained.`,
    `Placing a patient with massive haemoptysis bleeding side up, or flat on their back, allowing blood to flood the healthy lung.`,
    `Choosing a mechanical valve without considering whether the patient can obtain, afford and monitor warfarin, or whether she plans pregnancy.`,
    `Thrombolysing or anticoagulating a hypertensive patient with tearing chest pain radiating to the back for presumed myocardial infarction without first excluding aortic dissection.`,
    `Attributing severe chest pain and surgical emphysema after vomiting or endoscopy to a cardiac or peptic cause, and so missing an oesophageal perforation until mediastinitis is established.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Sellke FW, del Nido PJ, Swanson SJ, editors. Sabiston and Spencer Surgery of the Chest. 9th ed. Philadelphia: Elsevier; 2016.`,
    `Kouchoukos NT, Blackstone EH, Hanley FL, Kirklin JK. Kirklin/Barratt-Boyes Cardiac Surgery. 4th ed. Philadelphia: Elsevier Saunders; 2013.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Vahanian A, Beyersdorf F, Praz F, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2022;43(7):561–632.`,
    `Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72–e227.`,
    `Lawton JS, Tamis-Holland JE, Bangalore S, et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation. 2022;145(3):e18–e114.`,
    `Serruys PW, Morice MC, Kappetein AP, et al. Percutaneous coronary intervention versus coronary-artery bypass grafting for severe coronary artery disease (SYNTAX). N Engl J Med. 2009;360(10):961–972.`,
    `Goldstraw P, Chansky K, Crowley J, et al. The IASLC Lung Cancer Staging Project: proposals for revision of the TNM stage groupings in the forthcoming (eighth) edition of the TNM classification for lung cancer. J Thorac Oncol. 2016;11(1):39–51.`,
    `Rahman NM, Maskell NA, West A, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection (MIST2). N Engl J Med. 2011;365(6):518–526.`,
    `Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1–s42.`,
    `Light RW, MacGregor MI, Luchsinger PC, Ball WC. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med. 1972;77(4):507–513.`,
    `Wolfe GI, Kaminski HJ, Aban IB, et al. Randomized trial of thymectomy in myasthenia gravis (MGTX). N Engl J Med. 2016;375(6):511–522.`,
    `National Lung Screening Trial Research Team. Reduced lung-cancer mortality with low-dose computed tomographic screening. N Engl J Med. 2011;365(5):395–409.`,
    `van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer (CROSS). N Engl J Med. 2012;366(22):2074–2084.`,
    `Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37(2):165–169.`,
    `Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old man is brought in after a stab wound to the right chest. He is agitated, with respiratory rate 36/min, pulse 132/min, blood pressure 78/40 mmHg, distended neck veins, absent breath sounds and a hyperresonant percussion note on the right. Oxygen saturation is 82%. What is the most appropriate immediate action?`,
      options: [
        `Obtain an urgent portable chest X-ray`,
        `Perform a FAST scan to exclude tamponade`,
        `Decompress the right chest by needle or finger thoracostomy`,
        `Intubate and start positive pressure ventilation`,
        `Transfer to theatre for emergency thoracotomy`,
      ],
      correctAnswer: 2,
      explanation: `This is tension pneumothorax: shock, distended neck veins, absent breath sounds and hyperresonance after penetrating injury. It is a clinical diagnosis treated by immediate decompression, followed by a chest drain. Waiting for an X-ray or a FAST scan wastes minutes the patient does not have. Intubation and positive pressure ventilation before decompression will worsen the tension and may precipitate arrest. Thoracotomy is not the first step; decompression may fully restore circulation.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old motorcyclist has a left chest drain inserted for haemothorax. It drains 1,700 mL of blood immediately. After two units of blood his blood pressure is 90/60 mmHg and pulse 118/min. What is the most appropriate next step?`,
      options: [
        `Urgent thoracotomy`,
        `Insert a second chest drain`,
        `Clamp the drain to tamponade the bleeding`,
        `Observe drainage hourly for the next 4 hours`,
        `CT angiography of the chest before deciding`,
      ],
      correctAnswer: 0,
      explanation: `An initial drainage of more than 1,500 mL of blood, especially with ongoing haemodynamic instability despite transfusion, indicates thoracotomy to control the bleeding source. Clamping the drain only hides the bleeding and risks tension haemothorax. A second drain does nothing to stop haemorrhage. Hourly observation is appropriate when initial drainage is below the threshold and the patient is stable. CT angiography delays definitive treatment in an unstable patient and is reserved for stable patients.`,
    },
    {
      id: 'q3',
      question: `A house officer is about to insert a chest drain for a large pleural effusion. Which approach best reduces the risk of injury to the intercostal neurovascular bundle?`,
      options: [
        `Insert the drain along the lower border of the rib above the chosen space`,
        `Insert the drain through the second intercostal space in the midclavicular line`,
        `Use a sharp trocar to minimise tissue trauma`,
        `Dissect bluntly over the upper border of the rib below the chosen space`,
        `Insert the drain in the eighth intercostal space in the posterior axillary line`,
      ],
      correctAnswer: 3,
      explanation: `The intercostal vein, artery and nerve run in the costal groove along the lower border of each rib, so dissection should pass over the upper border of the rib below. The lower border of the rib above is exactly where the bundle lies. The second space in the midclavicular line is a site for air, not fluid, and is not in the safe triangle. A sharp trocar is associated with lung and organ injury. A low posterior position risks the diaphragm, liver and spleen.`,
    },
    {
      id: 'q4',
      question: `A 19-year-old man is stabbed in the left parasternal area. He has a pulse of 128/min, blood pressure 80/60 mmHg, raised jugular venous pressure and quiet heart sounds. Breath sounds are equal. A FAST scan shows pericardial fluid. The theatre is available. What is the best management?`,
      options: [
        `Needle pericardiocentesis and observation in the ward`,
        `Immediate surgical decompression and cardiac repair`,
        `Intravenous diuretics and inotropes`,
        `Bilateral chest drains`,
        `CT scan of the chest to assess the cardiac wound`,
      ],
      correctAnswer: 1,
      explanation: `This is traumatic cardiac tamponade with Beck's triad and pericardial fluid on FAST. When theatre is available the treatment is immediate operative decompression, usually via sternotomy or anterolateral thoracotomy, with repair of the cardiac wound. Pericardiocentesis is only a temporising measure when surgery is not immediately possible, and clotted blood often cannot be aspirated. Diuretics reduce preload and worsen tamponade. Chest drains do not relieve pericardial fluid. CT delays treatment in an unstable patient.`,
    },
    {
      id: 'q5',
      question: `During cardiopulmonary bypass for mitral valve replacement, which component is primarily responsible for removing carbon dioxide from the blood?`,
      options: [
        `The venous reservoir`,
        `The heat exchanger`,
        `The arterial line filter`,
        `The roller or centrifugal pump`,
        `The membrane oxygenator with its sweep gas flow`,
      ],
      correctAnswer: 4,
      explanation: `Gas exchange in the bypass circuit occurs in the membrane oxygenator. Carbon dioxide removal is controlled by the sweep gas flow, while oxygenation is controlled by the fraction of oxygen in the gas. The venous reservoir collects drained and suctioned blood. The heat exchanger controls temperature. The arterial filter removes emboli before blood returns to the patient. The pump provides flow but performs no gas exchange.`,
    },
    {
      id: 'q6',
      question: `At the end of cardiopulmonary bypass, protamine is given to a 60-year-old man. Shortly afterwards his systemic pressure falls sharply and pulmonary artery pressure rises. What is the most likely explanation?`,
      options: [
        `Residual heparin effect`,
        `Air embolism from the bypass circuit`,
        `An adverse reaction to protamine`,
        `Haemodilution from the pump prime`,
        `Hypothermia after rewarming`,
      ],
      correctAnswer: 2,
      explanation: `Protamine, used to reverse heparin, can cause systemic hypotension, anaphylactoid reactions and acute pulmonary hypertension with right ventricular failure, particularly when given rapidly. The timing after protamine and the rise in pulmonary pressure point to this reaction. Residual heparin causes bleeding, not acute pulmonary hypertension. Air embolism is possible but not linked to protamine timing. Haemodilution and temperature changes do not explain a sudden rise in pulmonary artery pressure.`,
    },
    {
      id: 'q7',
      question: `A 58-year-old diabetic man with angina despite optimal medical therapy has three-vessel coronary disease with a high SYNTAX score and an ejection fraction of 35%. What is the most appropriate revascularisation strategy?`,
      options: [
        `Coronary artery bypass grafting including a left internal thoracic artery graft to the LAD`,
        `Percutaneous coronary intervention to the LAD only`,
        `Continue medical therapy without revascularisation`,
        `Multivessel percutaneous coronary intervention with drug-eluting stents`,
        `Heart transplantation`,
      ],
      correctAnswer: 0,
      explanation: `Diabetes, complex three-vessel disease (high SYNTAX score) and impaired ventricular function all favour CABG, which improved outcomes over PCI in SYNTAX and FREEDOM. The left internal thoracic artery to LAD graft provides the best long-term patency and a survival benefit. PCI to the LAD alone leaves significant ischaemic territory. Multivessel PCI is inferior in this anatomical and diabetic subgroup. Medical therapy alone has failed. Transplantation is for end-stage disease not amenable to revascularisation.`,
    },
    {
      id: 'q8',
      question: `Ten years after CABG, which conduit is most likely to remain patent?`,
      options: [
        `Great saphenous vein graft to the right coronary artery`,
        `Great saphenous vein graft to the obtuse marginal artery`,
        `Short saphenous vein graft to the diagonal artery`,
        `Cephalic vein graft to the posterior descending artery`,
        `Left internal thoracic artery graft to the LAD`,
      ],
      correctAnswer: 4,
      explanation: `The left internal thoracic artery to LAD graft has patency above 90% at 10 years, because the internal thoracic artery resists atherosclerosis and adapts to coronary flow. Saphenous vein grafts develop intimal hyperplasia and atherosclerosis, and roughly half are occluded or diseased by 10 years whatever the target. The short saphenous and cephalic veins are backup conduits of lower quality. Arterial conduits are therefore preferred, especially the internal thoracic artery to the LAD.`,
    },
    {
      id: 'q9',
      question: `A 26-year-old woman, 28 weeks pregnant, presents with breathlessness and haemoptysis. She has a loud first heart sound, an opening snap and a mid-diastolic murmur at the apex. Echocardiography shows rheumatic mitral stenosis with a valve area of 0.9 cm², pliable non-calcified leaflets, no left atrial thrombus and trivial regurgitation. Symptoms persist despite beta-blockers and diuretics. What is the most appropriate intervention?`,
      options: [
        `Urgent mitral valve replacement on cardiopulmonary bypass`,
        `Percutaneous mitral balloon commissurotomy`,
        `Termination of pregnancy followed by valve replacement`,
        `Continue medical therapy until delivery at term`,
        `Elective caesarean section now`,
      ],
      correctAnswer: 1,
      explanation: `Severe mitral stenosis with refractory symptoms in pregnancy and favourable valve morphology is best treated by percutaneous balloon commissurotomy, which can be done during pregnancy with low fetal risk. Valve replacement on bypass carries significant fetal mortality and is reserved for unsuitable valves. Termination is not required when an effective less invasive option exists. Continuing failed medical therapy risks pulmonary oedema and death. Early caesarean section does not treat the valve and the haemodynamic stress of delivery may be poorly tolerated.`,
    },
    {
      id: 'q10',
      question: `A 22-year-old farmer from a rural village requires mitral valve replacement for rheumatic disease. The nearest laboratory that can measure INR is a day's journey away and he has no health insurance. Which consideration is most important in choosing the prosthesis?`,
      options: [
        `Mechanical valves never need anticoagulation in young patients`,
        `Bioprosthetic valves last longest in young patients`,
        `Direct oral anticoagulants can replace warfarin for mechanical valves`,
        `A mechanical valve needs reliable lifelong warfarin monitoring, which he may not achieve`,
        `Valve choice has no effect on long-term outcome`,
      ],
      correctAnswer: 3,
      explanation: `Mechanical valves are durable but require lifelong warfarin with INR monitoring; poor access to monitoring leads to valve thrombosis or bleeding, both potentially fatal. This must be weighed carefully, and repair should be considered if feasible. Bioprostheses degenerate fastest in the young, not slowest. Mechanical valves always need anticoagulation. Direct oral anticoagulants are contraindicated with mechanical valves. Valve choice clearly affects long-term outcome.`,
    },
    {
      id: 'q11',
      question: `A 72-year-old man has exertional syncope and angina. Echocardiography shows a calcified aortic valve, peak velocity 4.6 m/s, mean gradient 52 mmHg and ejection fraction 60%. What is the best management?`,
      options: [
        `Aortic valve replacement, surgical or transcatheter, after Heart Team assessment`,
        `Annual echocardiographic surveillance`,
        `Start an ACE inhibitor and review in 6 months`,
        `Percutaneous balloon aortic valvuloplasty as definitive treatment`,
        `Coronary angiography and stenting only`,
      ],
      correctAnswer: 0,
      explanation: `Severe aortic stenosis (velocity above 4 m/s, mean gradient above 40 mmHg) with symptoms is a clear indication for valve replacement, because survival falls sharply once angina, syncope or heart failure appear. The Heart Team chooses between SAVR and TAVI according to age, risk and anatomy. Surveillance is for asymptomatic disease with preserved function. Drugs do not relieve fixed obstruction. Balloon valvuloplasty in calcific disease gives only temporary relief. Stenting alone ignores the valve.`,
    },
    {
      id: 'q12',
      question: `A 45-year-old man has had fever and pleuritic chest pain for 12 days after pneumonia treated with oral amoxicillin. Ultrasound shows a septated left pleural collection. Aspirated fluid is turbid with pH 6.9 and low glucose. What stage is this and what is the most appropriate initial treatment?`,
      options: [
        `Exudative stage; continue oral antibiotics`,
        `Organising stage; immediate open decortication`,
        `Fibrinopurulent stage; intravenous antibiotics and image-guided chest drainage, with intrapleural fibrinolysis or VATS if drainage is incomplete`,
        `Transudate; diuretics and fluid restriction`,
        `Malignant effusion; talc pleurodesis`,
      ],
      correctAnswer: 2,
      explanation: `Turbid fluid, septations, pH below 7.2 and low glucose after almost two weeks indicate the fibrinopurulent stage of a complicated parapneumonic effusion or empyema. Treatment is intravenous antibiotics and drainage, adding tPA with DNase or early VATS debridement if collections persist. Oral antibiotics alone fail at this stage. Decortication is for an organised peel, usually later. The fluid is clearly an infected exudate, not a transudate. Pleurodesis has no place in infection.`,
    },
    {
      id: 'q13',
      question: `In a patient with a multiloculated pleural infection not draining through a chest tube, which intrapleural regimen has randomised trial evidence of improved drainage and reduced need for surgery?`,
      options: [
        `Streptokinase alone`,
        `DNase alone`,
        `Tissue plasminogen activator alone`,
        `Intrapleural gentamicin`,
        `Combined tissue plasminogen activator and DNase`,
      ],
      correctAnswer: 4,
      explanation: `The MIST2 trial showed that combined intrapleural tPA 10 mg and DNase 5 mg twice daily for 3 days improved radiological drainage and reduced surgical referral and hospital stay. In the same trial neither tPA nor DNase alone was better than placebo. MIST1 showed that streptokinase alone did not improve mortality or the need for surgery. Intrapleural aminoglycosides are not a recognised treatment for pleural infection and aminoglycosides penetrate pus poorly.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old woman who has been on antituberculous treatment for 3 months still has a fever and a left-sided pleural collection. CT shows a thick enhancing pleural peel encasing a collapsed lower lobe, with rib crowding. She is otherwise fit. What is the most appropriate management?`,
      options: [
        `Repeated thoracentesis weekly`,
        `Insertion of a small Seldinger chest drain only`,
        `Intrapleural fibrinolytic therapy as definitive treatment`,
        `Decortication while continuing antituberculous therapy`,
        `Talc pleurodesis`,
      ],
      correctAnswer: 3,
      explanation: `A thick pleural peel trapping the lung with volume loss indicates the organising (chronic) stage of empyema, here tuberculous. In a fit patient, decortication frees the lung, removes the infected cavity and restores function, while antituberculous treatment continues. Aspiration and small drains cannot remove an organised fibrous peel. Fibrinolytics act on fibrin in early loculations, not on mature fibrous tissue. Pleurodesis is contraindicated with infection and a trapped lung.`,
    },
    {
      id: 'q15',
      question: `A 64-year-old smoker has a 4.5 cm right upper lobe adenocarcinoma. CT shows an enlarged ipsilateral paratracheal node, which is PET-positive. There is no distant disease. What is the most appropriate next step?`,
      options: [
        `Right upper lobectomy with nodal dissection`,
        `Endobronchial ultrasound-guided needle aspiration of the paratracheal node`,
        `Palliative chemotherapy`,
        `Stereotactic radiotherapy to the primary tumour`,
        `Repeat CT in 3 months`,
      ],
      correctAnswer: 1,
      explanation: `An enlarged, PET-positive ipsilateral mediastinal node suggests N2 disease, which changes treatment from primary surgery to multimodality therapy. PET is not specific, especially where tuberculosis is common, so the node must be sampled, ideally by EBUS-TBNA with mediastinoscopy if negative but suspicion remains. Proceeding to lobectomy risks resecting stage III disease without induction therapy. Palliative chemotherapy denies potentially curable treatment. Stereotactic radiotherapy alone ignores nodal disease. Delay allows progression.`,
    },
    {
      id: 'q16',
      question: `A patient with lung cancer has a malignant pleural effusion confirmed on cytology. In the TNM classification, how is this categorised?`,
      options: [
        `M1a`,
        `T3`,
        `T4`,
        `N3`,
        `M1b`,
      ],
      correctAnswer: 0,
      explanation: `In the 8th and 9th editions of the TNM classification, malignant pleural or pericardial effusion, pleural or pericardial nodules and a separate nodule in the contralateral lung are classified as M1a, making the disease stage IV. Older editions classified malignant effusion as T4, a common source of confusion. T3 and T4 describe tumour size and local invasion. N3 refers to contralateral or supraclavicular nodes. M1b is a single extrathoracic metastasis.`,
    },
    {
      id: 'q17',
      question: `A 66-year-old man is being considered for right lower lobectomy (5 of 19 segments) for stage IB lung cancer. His preoperative FEV1 is 60% predicted and DLCO 58% predicted. His predicted postoperative values are therefore about 44% and 43%. What is the most appropriate next step?`,
      options: [
        `Proceed to lobectomy with no further testing`,
        `Decline surgery as he is inoperable`,
        `Offer pneumonectomy instead`,
        `Perform a low-technology exercise test such as a stair climb or shuttle walk`,
        `Refer for palliative care`,
      ],
      correctAnswer: 3,
      explanation: `Predicted postoperative FEV1 and DLCO between 30% and 60% place the patient at intermediate risk, so current guidance recommends a low-technology exercise test, with cardiopulmonary exercise testing if performance is poor. Proceeding without testing ignores the elevated risk. Values above 30% do not make him inoperable. Pneumonectomy removes more lung and would worsen predicted function. Palliative care alone denies a potentially curative operation for early-stage disease.`,
    },
    {
      id: 'q18',
      question: `A 23-year-old man presents with chest discomfort and a large anterior mediastinal mass on CT. Serum alpha-fetoprotein is markedly raised and beta-hCG is mildly raised. What is the most likely diagnosis?`,
      options: [
        `Thymoma`,
        `Retrosternal goitre`,
        `Non-seminomatous germ cell tumour`,
        `Pure seminoma`,
        `Hodgkin lymphoma`,
      ],
      correctAnswer: 2,
      explanation: `A markedly raised alpha-fetoprotein in a young man with an anterior mediastinal mass indicates a non-seminomatous germ cell tumour (for example yolk sac elements). Pure seminoma does not secrete AFP, although beta-hCG may be mildly raised. Thymoma, goitre and lymphoma do not raise these markers. Treatment of non-seminomatous germ cell tumours begins with cisplatin-based chemotherapy, followed by resection of residual masses, so biopsy may sometimes be unnecessary when markers are diagnostic.`,
    },
    {
      id: 'q19',
      question: `A 17-year-old girl with a large anterior mediastinal mass, suspected lymphoma, has orthopnoea and facial swelling. CT shows 60% narrowing of the distal trachea. A tissue diagnosis is needed. What is the safest approach?`,
      options: [
        `General anaesthesia with muscle relaxation for mediastinoscopy`,
        `Start high-dose corticosteroids, then biopsy once symptoms improve`,
        `Radiotherapy to the mass, then biopsy`,
        `Elective median sternotomy and resection`,
        `Biopsy of an accessible peripheral node or CT-guided core biopsy under local anaesthesia`,
      ],
      correctAnswer: 4,
      explanation: `Orthopnoea, superior vena cava obstruction and significant tracheal compression predict airway or cardiovascular collapse on induction of general anaesthesia. Tissue should be obtained under local anaesthesia with the patient breathing spontaneously, for example from a peripheral node, pleural fluid or a CT-guided core biopsy. Steroids and radiotherapy before biopsy may destroy the diagnostic histology of lymphoma. Muscle relaxation removes the tone that keeps the airway open. Lymphoma is treated with chemotherapy, not resection.`,
    },
    {
      id: 'q20',
      question: `A 40-year-old woman with generalised acetylcholine receptor antibody–positive myasthenia gravis has a 5 cm well-circumscribed anterior mediastinal mass. What is the most appropriate treatment of the mass?`,
      options: [
        `Observation with yearly CT`,
        `Complete thymectomy after optimisation of myasthenia`,
        `Radiotherapy alone`,
        `Chemotherapy alone`,
        `Pyridostigmine alone with no surgery`,
      ],
      correctAnswer: 1,
      explanation: `A circumscribed anterior mass in a patient with myasthenia gravis is most likely a thymoma, and complete thymectomy is the treatment of choice, once myasthenia is optimised to reduce the risk of postoperative crisis. Thymectomy also benefits generalised myasthenia, as shown by MGTX. Observation allows a potentially invasive tumour to grow. Radiotherapy is adjuvant for incomplete resection or invasive disease. Chemotherapy is for unresectable disease. Pyridostigmine treats symptoms but not the tumour.`,
    },
    {
      id: 'q21',
      question: `A 50-year-old man with previous pulmonary tuberculosis coughs up about 400 mL of bright red blood in 2 hours. Chest X-ray shows a right upper lobe cavity. His oxygen saturation is 88%. What is the most appropriate immediate positioning while preparations are made?`,
      options: [
        `Flat supine`,
        `Prone`,
        `Head down (Trendelenburg)`,
        `Lateral with the right (bleeding) side down`,
        `Lateral with the left side down`,
      ],
      correctAnswer: 3,
      explanation: `In massive haemoptysis death is from asphyxia, so the priority is protecting the healthy lung. Placing the patient with the bleeding side down allows gravity to keep blood in the affected lung. Left side down would flood the healthy left lung. Supine and prone positions allow blood to spread to both lungs. Head down increases spread and worsens gas exchange. Positioning is followed by lung isolation, resuscitation, bronchoscopy and bronchial artery embolisation or surgery.`,
    },
    {
      id: 'q22',
      question: `Six days after right pneumonectomy, a 62-year-old man develops fever and coughs up thin, pinkish fluid. Chest X-ray shows a fall in the fluid level in the right hemithorax. What is the most likely diagnosis?`,
      options: [
        `Bronchopleural fistula`,
        `Post-pneumonectomy pulmonary oedema`,
        `Left lower lobe pneumonia`,
        `Pulmonary embolism`,
        `Chylothorax`,
      ],
      correctAnswer: 0,
      explanation: `Coughing up serosanguinous fluid with a falling air-fluid level in the pneumonectomy space is classic for bronchopleural fistula, most common after right pneumonectomy. The patient should sit up with the operated side down, the space should be drained, and repair with flap coverage arranged. Post-pneumonectomy oedema affects the remaining lung without fluid-level change. Pneumonia and embolism do not change the pneumonectomy space fluid level. Chylothorax causes milky drainage, not expectorated fluid.`,
    },
    {
      id: 'q23',
      question: `Four hours after CABG, a patient's chest drains have produced 250 mL per hour for 3 hours, then suddenly stop draining. His blood pressure falls, heart rate rises and central venous pressure rises from 8 to 18 mmHg. What is the most likely diagnosis?`,
      options: [
        `Hypovolaemia from bleeding that has stopped`,
        `Vasoplegia after bypass`,
        `Cardiac tamponade`,
        `Left ventricular failure from graft occlusion`,
        `Tension pneumothorax`,
      ],
      correctAnswer: 2,
      explanation: `After heavy bleeding, a sudden reduction in drain output with hypotension, tachycardia and a rising central venous pressure indicates clotted drains and accumulating blood around the heart: cardiac tamponade. It requires urgent re-exploration. Hypovolaemia would lower, not raise, venous pressure. Vasoplegia causes low systemic resistance with normal or low filling pressures. Graft failure can cause low output but would not explain the abrupt cessation of drainage. Tension pneumothorax is less likely with drains in place.`,
    },
    {
      id: 'q24',
      question: `A 34-year-old man presents with increasing abdominal swelling, leg oedema and breathlessness. Jugular venous pressure is raised to the earlobe and rises on inspiration. Liver function tests are normal. Chest X-ray shows pericardial calcification. What is the most appropriate definitive treatment after confirming the diagnosis?`,
      options: [
        `Liver biopsy`,
        `Pericardiectomy, with antituberculous therapy if tuberculous`,
        `Repeated paracentesis`,
        `Pericardiocentesis`,
        `Heart transplantation`,
      ],
      correctAnswer: 1,
      explanation: `Raised jugular pressure that rises on inspiration (Kussmaul's sign), ascites, oedema, normal liver tests and pericardial calcification indicate constrictive pericarditis, most often tuberculous in Africa. Definitive treatment is radical pericardiectomy, with antituberculous treatment where indicated. Liver biopsy and paracentesis treat a misdiagnosis. Pericardiocentesis is for effusion with tamponade, not a thickened pericardium. Transplantation is unnecessary because ventricular function is usually preserved.`,
    },
    {
      id: 'q25',
      question: `A 4-year-old boy is reviewed in clinic with central cyanosis that worsens on crying, a habit of squatting after play, finger clubbing and an ejection systolic murmur at the left sternal edge. Chest X-ray shows a boot-shaped heart with oligaemic lung fields. What is the most likely diagnosis?`,
      options: [
        `Large ventricular septal defect`,
        `Secundum atrial septal defect`,
        `Patent ductus arteriosus`,
        `Coarctation of the aorta`,
        `Tetralogy of Fallot`,
      ],
      correctAnswer: 4,
      explanation: `Cyanosis worsening with exertion, squatting, clubbing, a pulmonary outflow ejection murmur and a boot-shaped heart with oligaemic lungs are classic for tetralogy of Fallot. Treatment is complete repair, with a modified Blalock–Taussig shunt as palliation if repair is not yet possible. Ventricular septal defect, atrial septal defect and patent ductus are acyanotic left to right shunts with plethoric lungs unless Eisenmenger physiology develops. Coarctation causes upper limb hypertension and weak femoral pulses, not cyanosis.`,
    },
  ],
};

export default article;
