import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Indications for Open Heart Surgery: Patient Selection, Timing and Principles',

  overview: `Open heart surgery is any operation in which the heart or the great vessels are opened, or the heart is arrested, while the circulation and gas exchange are maintained by cardiopulmonary bypass (CPB). In everyday speech the term is stretched to cover all major cardiac operations through a sternotomy, including coronary artery bypass grafting (CABG) done on the beating heart. The operations themselves belong to the cardiothoracic surgeon, but the decision that a patient needs one is usually first made, or first missed, by someone else: the house officer who hears a new murmur on the medical ward, the general surgeon who sees a febrile drug user with a changing murmur, the paediatric resident who notices a breathless, poorly growing infant, or the emergency physician who meets a hypertensive man with tearing chest pain.

This lecture is therefore about indications. It asks three practical questions for every major cardiac condition. First, when does the natural history of the disease become worse than the risk of the operation? Second, how do we measure that point at the bedside and with investigations, so that the patient is referred neither too early (exposed to operative risk with little to gain) nor too late (with a dilated, failing ventricle that will not recover)? Third, how urgent is the operation, and what can be done while the patient waits or is transferred?

Most indications in modern cardiac surgery come from large registries, randomised trials and the guidelines built on them, chiefly the European Society of Cardiology and European Association for Cardio-Thoracic Surgery (ESC/EACTS) and the American College of Cardiology and American Heart Association (ACC/AHA). The two families of guidelines agree on the principles and differ in some thresholds. Where they differ, this lecture says so, because examiners reward the candidate who knows that a number is a guideline value rather than a law of nature.

The lecture also speaks to our own setting. In Nigeria and much of West Africa the commonest surgical heart diseases are not the coronary disease of high-income countries but rheumatic valve disease in adolescents and young adults, congenital heart disease in children who were never screened, and endocarditis on damaged valves. Cardiac surgery capacity is small relative to need, so a large part of good practice is early recognition, prevention, safe medical optimisation and timely referral. The final sections cover the principles of the operation itself, the complications every junior doctor on a cardiac unit must recognise, special groups, and practice in resource-limited settings. Cardiac tamponade and chest trauma, cardiopulmonary resuscitation and organ transplantation have their own articles in this library and are mentioned here only where they bear on the indication for open heart surgery.`,

  learningObjectives: [
    'Define open heart surgery and cardiopulmonary bypass, and distinguish open, closed, off-pump and transcatheter cardiac procedures',
    'Describe the burden of surgical heart disease globally and in Nigeria, with emphasis on rheumatic and congenital heart disease',
    'Apply the NYHA and CCS functional classes, echocardiographic severity criteria and risk scores (EuroSCORE II, STS) to the decision to operate',
    'State the guideline indications for coronary artery bypass grafting and compare CABG with percutaneous coronary intervention',
    'State the indications and timing for surgery in aortic stenosis, aortic regurgitation, mitral stenosis, mitral regurgitation and tricuspid regurgitation, and choose between surgical and transcatheter options',
    'Choose between mechanical and biological valve prostheses and plan anticoagulation, including in young women of childbearing age',
    'List the indications and timing of surgery in infective endocarditis, including the patient with a neurological complication',
    'Outline the timing of repair for the common congenital heart lesions and recognise Eisenmenger physiology as a contraindication to closure',
    'Recognise cardiac surgical emergencies: acute type A aortic dissection, mechanical complications of myocardial infarction, prosthetic valve thrombosis and post-operative tamponade',
    'Explain the principles of cardiopulmonary bypass and myocardial protection, and recognise and manage the common complications after open heart surgery',
  ],

  sections: [
    {
      title: 'Definitions, History and Scope',
      content: `A precise vocabulary prevents confusion on ward rounds and in examinations. The table below separates the families of cardiac procedures that students often merge.

| Term | Meaning | Examples |
| --- | --- | --- |
| Open heart surgery | Heart or great vessels opened, or heart arrested, on cardiopulmonary bypass | Valve replacement, ASD or VSD closure, tetralogy repair, aortic root replacement |
| On-pump CABG | Coronary grafting with CPB, usually with cardioplegic arrest | Standard multivessel CABG |
| Off-pump CABG | Coronary grafting on the beating heart with tissue stabilisers, no CPB | OPCAB in a patient with a heavily calcified aorta |
| Closed heart surgery | Cardiac or great-vessel operation without CPB and without opening a chamber | PDA ligation, coarctation repair, Blalock–Taussig shunt, closed mitral commissurotomy, pericardiectomy |
| Transcatheter intervention | Procedure through a vessel or the apex under imaging, usually no CPB | PCI, TAVI, balloon mitral commissurotomy, device ASD closure |
| Hybrid procedure | Surgery and catheter work combined in one strategy | LIMA to LAD with PCI to other vessels |

**Cardiopulmonary bypass** is the extracorporeal circuit that drains venous blood, oxygenates it, removes carbon dioxide, controls its temperature and returns it to the arterial system under pressure, so that the heart and lungs can be excluded from the circulation.`,
      subsections: [
        {
          title: 'Milestones that shaped the indications',
          content: `- Closed operations came first: ligation of the patent ductus (Gross, 1938), the Blalock–Taussig shunt for tetralogy of Fallot (1944) and closed mitral valvotomy in the late 1940s.
- In 1953 John Gibbon closed an atrial septal defect using his heart–lung machine, the first successful open heart operation on CPB. Lillehei's cross-circulation operations in the mid 1950s showed that intracardiac repair of VSD and tetralogy was possible.
- Mechanical valve replacement became practical in 1960 (Starr–Edwards ball-and-cage valve), followed by tilting-disc and bileaflet valves and then tissue valves.
- Favaloro popularised saphenous vein CABG in the late 1960s, and the left internal mammary artery to left anterior descending artery graft later became the standard conduit.
- Cardioplegia, hypothermia and better oxygenators in the 1970s made the arrested, bloodless field safe for longer operations.
- Since 2002 transcatheter aortic valve implantation (TAVI) and other catheter therapies have moved many older, high-risk patients away from open surgery. The indication for treating a valve has not changed; the menu of ways to treat it has.
- In Nigeria, open heart surgery began in the 1970s, and the University of Nigeria Teaching Hospital, Enugu, is widely credited with the country's first open heart operations. Programmes have been sustained intermittently since then at a small number of centres.`,
        },
        {
          title: 'What counts as an indication',
          content: `An indication for open heart surgery exists when the expected outcome with surgery is better than the expected outcome without it, in survival, symptoms or both, after taking the patient's own risk into account. Guidelines grade recommendations by **class** (I: should be done; IIa: should be considered; IIb: may be considered; III: should not be done) and by **level of evidence** (A: several randomised trials or a meta-analysis; B: one trial or large non-randomised studies; C: expert consensus or small studies). In an examination answer, a sentence such as "surgery is a class I indication for symptomatic severe aortic stenosis" shows that you understand the strength behind the statement.

Indications fall into four practical groups:
- Prognostic: surgery prolongs life, as in left main coronary stenosis or symptomatic severe aortic stenosis.
- Symptomatic: surgery relieves symptoms that medical therapy cannot control, as in refractory angina.
- Preventive: surgery is offered before irreversible damage occurs, as in asymptomatic severe mitral regurgitation with early ventricular dilatation, or a large VSD before pulmonary vascular disease develops.
- Life-saving emergency: surgery is the only treatment, as in acute type A aortic dissection or papillary muscle rupture.`,
        },
      ],
    },
    {
      title: 'Epidemiology: Global, Nigerian and West African',
      content: `The pattern of surgical heart disease depends on where the patient lives. In high-income countries the commonest open heart operations are CABG and aortic valve replacement for degenerative calcific stenosis in older adults. In sub-Saharan Africa the burden falls on younger people, and much of it is preventable.

| Condition | Global picture | Nigerian and West African picture |
| --- | --- | --- |
| Rheumatic heart disease (RHD) | Estimated at about 33 million prevalent cases and roughly 300,000 deaths in 2015 (Global Burden of Disease), concentrated in low- and middle-income countries | A leading cause of acquired valve disease in children, adolescents and young adults; patients often present late with mixed mitral and aortic disease, atrial fibrillation and pulmonary hypertension |
| Congenital heart disease (CHD) | About 8–9 per 1,000 live births in pooled birth-prevalence studies; most lesions are now repairable in high-income countries | Similar birth prevalence is assumed, but many children are diagnosed late, after pulmonary vascular disease or severe failure to thrive; access to neonatal and infant surgery is limited |
| Coronary artery disease | The leading cause of death worldwide; CABG is among the most frequently performed major operations | Rising with urbanisation, hypertension, diabetes, smoking and obesity; still less often the reason for referral than valve disease, but increasingly seen |
| Infective endocarditis | Increasingly a disease of older patients, prosthetic valves, devices and health-care contact in high-income countries | Mostly on rheumatic or congenitally abnormal valves in young patients, often with oral streptococci or staphylococci, and frequently culture-negative because antibiotics were given before cultures |
| Endomyocardial fibrosis | Rare outside the tropics | A tropical restrictive cardiomyopathy described in West, Central and East Africa; surgery (endocardial resection with valve repair or replacement) is occasionally indicated |
| Aortic disease | Aneurysm and dissection increase with age and hypertension | Hypertension is very common, and acute aortic dissection is under-diagnosed because CT angiography is not everywhere available |

Two messages follow. First, the patient with a surgical heart lesion in our wards is usually young, and a successful operation returns decades of productive life. Second, the gap between need and capacity is large: many Nigerian patients wait, travel abroad at great cost, or depend on visiting surgical missions. That makes prevention (primary and secondary prophylaxis of rheumatic fever), early diagnosis (echocardiography and newborn assessment) and correct timing of referral the most important contributions most doctors will make.`,
    },
    {
      title: 'Applied Anatomy and Physiology',
      content: `The indications in later sections make sense only when the underlying physiology is clear. The heart fails in surgical disease through four mechanisms: pressure overload, volume overload, loss of muscle (ischaemia or infarction) and obstruction to filling.`,
      subsections: [
        {
          title: 'Coronary anatomy and myocardial oxygen balance',
          content: `- The left main coronary artery divides into the left anterior descending (LAD) and circumflex arteries. The LAD supplies the anterior wall, the apex and the anterior two thirds of the septum, so its proximal segment supplies a large share of the left ventricle.
- The right coronary artery supplies the right ventricle, the inferior wall and, in most people (right dominance), the posterior descending artery and the atrioventricular node.
- Myocardial oxygen demand is set by heart rate, wall tension (pressure and radius, by the law of Laplace) and contractility. Supply depends on coronary flow, which in the left ventricle occurs mainly in diastole, and on oxygen content.
- Tachycardia shortens diastole, so it simultaneously raises demand and cuts supply. This is why rate control is central in angina, aortic stenosis and mitral stenosis.
- Myocardium supplied by a stenosed artery may be **stunned** (contractile dysfunction after brief ischaemia that recovers over days) or **hibernating** (chronic down-regulation of contraction in response to reduced flow, which can recover after revascularisation). Viability imaging aims to find hibernating muscle, although the STICH trial showed that viability testing does not by itself decide who benefits from CABG.`,
        },
        {
          title: 'Ventricular responses to valve lesions',
          content: `| Lesion | Load on the ventricle | Compensation | Sign that compensation is failing |
| --- | --- | --- | --- |
| Aortic stenosis | Pressure overload of LV | Concentric hypertrophy | Angina, syncope, breathlessness; fall in ejection fraction |
| Aortic regurgitation | Volume and pressure overload of LV | Eccentric hypertrophy, large stroke volume | LV end-systolic dilatation, fall in ejection fraction, symptoms |
| Mitral stenosis | LV protected; left atrium and pulmonary circulation pressure-loaded | LA dilatation, raised pulmonary venous pressure | Pulmonary oedema, atrial fibrillation, pulmonary hypertension, RV failure |
| Mitral regurgitation | Volume overload of LV and LA | LV dilatation with apparently normal or high ejection fraction | Ejection fraction falling towards 60%, end-systolic diameter rising, atrial fibrillation, pulmonary hypertension |
| Tricuspid regurgitation | Volume overload of RV | RV and RA dilatation | Hepatomegaly, ascites, oedema, RV dysfunction |

The key idea in regurgitant lesions is that the ejection fraction overstates true contractility because part of the stroke volume goes backwards into a low-pressure chamber. In mitral regurgitation an ejection fraction of 60% already signals some myocardial damage. Surgeons therefore operate on regurgitant valves before symptoms when the ventricle begins to dilate, because waiting for a "low" ejection fraction means waiting until the damage is irreversible.`,
        },
        {
          title: 'Shunts and pulmonary vascular disease',
          content: `In a left-to-right shunt (ASD, VSD, PDA, atrioventricular septal defect) blood recirculates through the lungs. The ratio of pulmonary to systemic flow (Qp:Qs) measures the size of the shunt. Large post-tricuspid shunts (VSD, PDA) expose the pulmonary arteries to systemic pressure as well as high flow; over months to years the arterioles develop medial hypertrophy, intimal proliferation and finally plexiform lesions. When pulmonary vascular resistance exceeds systemic resistance the shunt reverses, producing cyanosis: **Eisenmenger syndrome**. Closing the defect at this stage removes the "pop-off" that the right ventricle depends on and is harmful. The whole logic of timing in congenital heart surgery is to close large shunts before pulmonary vascular disease becomes fixed, which for a large VSD means within the first year of life and preferably in the first few months.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment and Risk Stratification',
      content: `Every referral for open heart surgery answers two questions: is there a lesion that justifies operation, and is this patient fit to survive it and benefit? The assessment is clinical first, then investigative, and the final decision is made by a multidisciplinary **Heart Team** of cardiologist, cardiac surgeon, anaesthetist and, where relevant, imaging specialist, with the patient fully involved.`,
      subsections: [
        {
          title: 'Functional classification',
          content: `| Class | NYHA (breathlessness and heart failure) | CCS (angina) |
| --- | --- | --- |
| I | No limitation of ordinary activity | Angina only with strenuous or prolonged exertion |
| II | Slight limitation; ordinary activity causes symptoms | Slight limitation of ordinary activity, such as walking quickly or climbing stairs |
| III | Marked limitation; less than ordinary activity causes symptoms | Marked limitation; walking one or two blocks on the level brings on angina |
| IV | Symptoms at rest or with any activity | Inability to carry on any activity without discomfort; angina may occur at rest |

Symptoms are the commonest trigger for surgery in valve disease, but patients adapt by slowing down. Ask specifically what they could do a year ago, whether they can climb a flight of stairs, and whether they sleep propped up. In the asymptomatic patient, an exercise test can unmask symptoms or a fall in blood pressure.`,
        },
        {
          title: 'Investigations and what they answer',
          content: `| Investigation | Question it answers | Key findings that change management |
| --- | --- | --- |
| ECG | Rhythm, ischaemia, hypertrophy, conduction | Atrial fibrillation, Q waves, LV hypertrophy with strain, new heart block in endocarditis (suggests root abscess) |
| Chest radiograph | Heart size, pulmonary congestion, calcification, aorta | Cardiomegaly, pulmonary oedema, LA enlargement, widened mediastinum, porcelain aorta |
| Transthoracic echocardiography | Valve anatomy and severity, ventricular size and function, pulmonary pressure, shunts | Severity grade, LVEF, LV end-systolic diameter, estimated pulmonary artery systolic pressure |
| Transoesophageal echocardiography | Detailed valve anatomy, LA appendage thrombus, vegetations, abscess, prosthetic valves | Repairability of the mitral valve, abscess, thrombus before balloon commissurotomy |
| Coronary angiography | Coronary anatomy and stenosis severity | Left main or multivessel disease; required before valve surgery in men over about 40, postmenopausal women and anyone with risk factors or angina |
| Fractional flow reserve (FFR) | Haemodynamic significance of an intermediate stenosis | FFR of 0.80 or less indicates a stenosis worth revascularising |
| CT coronary or aortic angiography | Aortic dimensions, dissection, TAVI access, coronary anatomy in lower-risk patients | Type A dissection, aneurysm size, iliofemoral calibre |
| Cardiac catheterisation (right and left) | Pressures, shunt size, pulmonary vascular resistance and reversibility | Qp:Qs, PVR, response to vasodilator testing in shunt lesions |
| Cardiac MRI | Ventricular volumes, scar, viability, congenital anatomy | Volumes in regurgitation, late gadolinium enhancement |
| Blood tests | Organ function, infection, anaemia, readiness for bypass | Creatinine, liver tests, full blood count, clotting, blood group and cross-match, HbA1c, blood cultures in suspected endocarditis, ASO titre in suspected rheumatic activity |

Dental assessment before valve surgery is not a formality. Oral sepsis is a major source of prosthetic valve endocarditis, and carious teeth should be treated or extracted before an elective valve replacement.`,
        },
        {
          title: 'Operative risk scores and frailty',
          content: `Operative mortality is estimated with validated scores:
- **EuroSCORE II** (2012) uses patient factors (age, sex, renal function by creatinine clearance, extracardiac arteriopathy, poor mobility, previous cardiac surgery, chronic lung disease, active endocarditis, critical preoperative state, diabetes on insulin), cardiac factors (NYHA class, CCS class IV angina, LV function, recent myocardial infarction, pulmonary hypertension) and operative factors (urgency, weight of the procedure, surgery on the thoracic aorta).
- The **Society of Thoracic Surgeons (STS)** score predicts mortality and major morbidity for CABG and valve operations.

Neither score captures frailty, porcelain aorta, previous chest radiotherapy, chest wall deformity or liver cirrhosis well, and these are exactly the features that push a Heart Team towards TAVI or medical therapy. Frailty is assessed with simple tools such as gait speed, grip strength, independence in activities of daily living and the Clinical Frailty Scale.`,
        },
        {
          title: 'Urgency of operation',
          content: `| Category (EuroSCORE II definitions) | Meaning | Examples |
| --- | --- | --- |
| Elective | Routine admission for operation | Stable angina with three-vessel disease, chronic severe mitral regurgitation |
| Urgent | Not electively admitted; needs operation on the current admission for medical reasons | Unstable angina on intravenous therapy, endocarditis with an abscess, critical aortic stenosis in heart failure |
| Emergency | Operation before the beginning of the next working day | Acute type A aortic dissection, papillary muscle rupture, post-infarction VSD with shock |
| Salvage | Patient requiring cardiopulmonary resuscitation (external cardiac massage) on the way to theatre or before induction of anaesthesia; the STS definition also includes patients on ECMO before induction | Cardiac arrest from tamponade or massive dissection |

Operative mortality rises steeply from elective to salvage. One goal of good referral practice is to keep patients in the elective category by referring them before they decompensate.`,
        },
      ],
    },
    {
      title: 'Coronary Artery Disease: Indications for CABG',
      content: `Revascularisation in coronary artery disease has two aims: to improve survival (prognostic indication) and to relieve angina not controlled by optimal medical therapy (symptomatic indication). Optimal medical therapy (antiplatelet agent, high-intensity statin, beta-blocker, nitrates and other anti-anginal drugs, blood pressure and diabetes control, smoking cessation) is the foundation for every patient, revascularised or not. The ISCHEMIA trial showed that in stable patients with moderate or severe ischaemia but without left main disease or very poor LV function, an initial invasive strategy did not reduce major cardiovascular events compared with medical therapy, although it relieved angina better. The REVIVED-BCIS2 trial similarly found that PCI added to medical therapy in severe ischaemic LV dysfunction did not reduce death or heart failure admission, which contrasts with the surgical benefit seen in STICHES. Revascularisation for prognosis is therefore reserved for anatomy known to carry a high risk.

A stenosis is regarded as significant when it narrows the lumen by 70% or more in a major epicardial artery, or by 50% or more in the left main stem, or when an intermediate lesion has an FFR of 0.80 or less.`,
      subsections: [
        {
          title: 'Guideline indications for CABG',
          content: `Revascularisation, with CABG often preferred, is indicated in:
- Significant left main stem stenosis.
- Three-vessel disease, especially when LV function is impaired or the patient is diabetic.
- Two-vessel disease involving the proximal LAD.
- Ischaemic cardiomyopathy with LV ejection fraction of 35% or less and anatomy suitable for grafting. In the STICH trial and its 10-year extension (STICHES), CABG added to medical therapy reduced all-cause death over ten years.
- Angina that limits life despite optimal medical therapy, whatever the number of vessels.
- Coronary disease found in a patient who needs another cardiac operation (valve or aorta), when significant stenoses are grafted at the same time.
- Failed PCI with ongoing ischaemia, or coronary anatomy unsuitable for PCI.
- Mechanical complications of myocardial infarction (discussed below), usually with concomitant grafting.`,
        },
        {
          title: 'Choosing between CABG and PCI',
          content: `| Feature | Favours CABG | Favours PCI |
| --- | --- | --- |
| Anatomical complexity | High SYNTAX score (above 22 in multivessel disease), chronic total occlusions, diffuse disease | Low SYNTAX score, focal lesions |
| Diabetes | Multivessel disease in diabetes (FREEDOM trial showed lower death and myocardial infarction with CABG, at the cost of slightly more strokes) | Single-vessel disease |
| LV function | Reduced ejection fraction with multivessel disease | Preserved function, limited disease |
| Completeness of revascularisation | Complete revascularisation achievable surgically but not by PCI | Complete revascularisation achievable by PCI |
| Patient factors | Able to tolerate sternotomy and CPB | Frailty, porcelain aorta, severe lung disease, previous chest radiotherapy, patient preference after counselling |
| Clinical setting | Stable multivessel disease | Acute ST-elevation myocardial infarction (primary PCI of the culprit artery) |

The SYNTAX score grades the anatomical complexity of coronary disease. In the SYNTAX trial, patients with three-vessel disease and intermediate or high scores had fewer major adverse cardiac and cerebrovascular events with CABG than with PCI, largely because of less repeat revascularisation and fewer myocardial infarctions.`,
        },
        {
          title: 'Conduits and their durability',
          content: `| Conduit | Typical use | Patency and notes |
| --- | --- | --- |
| Left internal mammary (thoracic) artery | LAD | Over 90% patent at 10 years; the single most important determinant of long-term benefit |
| Right internal mammary artery | Second arterial graft to left system | Excellent patency; bilateral harvest raises the risk of sternal wound infection in obese and diabetic patients |
| Radial artery | Circumflex or right coronary system with a high-grade stenosis | Better long-term patency than vein when the target stenosis is severe; check the Allen test and ulnar collateral flow |
| Long saphenous vein | Any target | About 50–60% patent at 10 years because of intimal hyperplasia and atherosclerosis in the graft |
| Right gastroepiploic artery | Right coronary territory (selected centres) | Used occasionally |

Leg wound complications after vein harvest, especially in diabetic and obese patients, are common and often handled by general and plastic surgeons.`,
        },
        {
          title: 'Mechanical complications of infarction',
          content: `These complications usually appear within the first week after a transmural infarction, are less common in the era of early reperfusion, and are surgical emergencies.

| Complication | Clinical clue | Investigation | Management |
| --- | --- | --- | --- |
| Post-infarction ventricular septal rupture | New harsh pansystolic murmur at the left sternal edge, often with a thrill; rapid heart failure or shock | Echo showing the septal defect and left-to-right shunt; oxygen step-up in the right ventricle | Stabilise with diuretics, vasodilators if blood pressure allows, intra-aortic balloon pump; emergency surgical repair in shock, with timing in stable patients debated |
| Papillary muscle rupture | Usually the posteromedial muscle after an inferior or inferoposterior infarction, because it has a single blood supply from the posterior descending artery; sudden pulmonary oedema; a new apical murmur that may be soft or absent because pressures equalise rapidly | Echo showing flail mitral leaflet with severe MR | Emergency mitral valve replacement or repair with grafting |
| Free wall rupture | Sudden collapse with pulseless electrical activity; subacute rupture presents as tamponade | Echo with pericardial effusion | Immediate pericardial drainage and emergency surgical repair |
| LV aneurysm | Persistent ST elevation weeks after infarction, heart failure, ventricular arrhythmia, emboli | Echo or MRI | Aneurysmectomy or ventricular reconstruction for refractory failure, arrhythmia or embolism |`,
        },
      ],
    },
    {
      title: 'Aortic Valve Disease',
      content: `The aortic valve is the commonest valve operated on worldwide. Causes of aortic stenosis are degenerative calcification in the elderly, congenitally bicuspid valves in middle age, and rheumatic disease (almost always with mitral involvement) in our setting. Aortic regurgitation results from cusp disease (rheumatic, bicuspid, endocarditis) or from aortic root dilatation (Marfan syndrome, hypertension, aortitis including syphilis, dissection).`,
      subsections: [
        {
          title: 'Grading aortic stenosis',
          content: `| Measure | Mild | Moderate | Severe |
| --- | --- | --- | --- |
| Peak aortic jet velocity (m/s) | 2.6–2.9 | 3.0–3.9 | 4.0 or more |
| Mean gradient (mmHg) | under 20 | 20–39 | 40 or more |
| Aortic valve area (cm²) | over 1.5 | 1.0–1.5 | under 1.0 |
| Indexed valve area (cm²/m²) | over 0.85 | 0.60–0.85 | under 0.6 |

The classic triad of symptoms is **angina, syncope and heart failure**. Once any of them appears, untreated severe aortic stenosis carries a poor prognosis, with survival measured in a few years and sudden death a real risk. The classic natural-history figures (Ross and Braunwald) give an average survival of about five years after angina, three years after syncope and two years after heart failure; they are old data but explain why symptoms are the trigger for operation. Beware the **low-flow, low-gradient** patient: a small valve area with a mean gradient under 40 mmHg because the ventricle is too weak to generate a gradient. When the ejection fraction is reduced, low-dose dobutamine echocardiography separates true severe stenosis (which benefits from valve replacement) from pseudo-severe stenosis; CT calcium scoring helps when the ejection fraction is preserved or the dobutamine study is inconclusive.`,
        },
        {
          title: 'When to replace the aortic valve',
          content: `Aortic valve intervention is indicated (ESC/EACTS 2021 and ACC/AHA 2020 broadly agree) in:
- Symptomatic severe aortic stenosis, high gradient. This is the commonest and strongest indication.
- Symptomatic severe low-flow, low-gradient stenosis with reduced ejection fraction, when true severe stenosis has been confirmed.
- Asymptomatic severe stenosis with LV ejection fraction below 50% without another cause (class I in both guidelines; ESC 2021 also allows intervention to be considered when the ejection fraction is below 55%).
- Asymptomatic severe stenosis that becomes symptomatic or shows a fall in blood pressure on exercise testing.
- Asymptomatic severe stenosis in a low-risk patient with very severe stenosis (peak velocity above 5 m/s in ACC/AHA, above 5.5 m/s in ESC), rapid progression, heavy calcification or markedly raised natriuretic peptide (these are IIa recommendations).
- Moderate aortic stenosis in a patient undergoing CABG or other cardiac surgery, where replacing the valve at the same time should be considered.

Medical therapy does not change the natural history of aortic stenosis. Vasodilators must be used with great caution because the fixed outflow obstruction means a fall in afterload produces hypotension rather than more output. Balloon aortic valvuloplasty gives only temporary relief and is a bridge, not a treatment, in adults.`,
        },
        {
          title: 'Surgical replacement or TAVI',
          content: `| Factor | Surgical AVR favoured | TAVI favoured |
| --- | --- | --- |
| Age | ESC: under 75 years; ACC/AHA: under 65 years | ESC: 75 years or older; ACC/AHA: over 80 years (65–80 years shared decision) |
| Operative risk | Low (STS or EuroSCORE II under 4%) | High or prohibitive risk, frailty |
| Anatomy | Bicuspid valve, small annulus with need for root enlargement, unsuitable femoral access, coronary ostia low | Suitable transfemoral access, porcelain aorta, hostile chest, previous radiotherapy |
| Concomitant disease | Needs CABG for complex coronary disease, mitral or tricuspid surgery, or aortic root surgery | Isolated aortic stenosis |
| Endocarditis | Active endocarditis (TAVI contraindicated) | Not applicable |

In younger patients with aortic disease, the **Ross procedure** (replacement of the aortic valve with the patient's own pulmonary valve and replacement of the pulmonary valve with a homograft) is an option in experienced centres, because the autograft grows in children and needs no anticoagulation.`,
        },
        {
          title: 'Aortic regurgitation',
          content: `Severe aortic regurgitation is suggested by a wide pulse pressure, collapsing pulse, displaced apex and an early diastolic murmur, and confirmed by echo (vena contracta above 6 mm, holodiastolic flow reversal in the descending aorta, effective regurgitant orifice of 30 mm² or more, regurgitant volume of 60 mL or more).

Surgery is indicated in:
- Symptomatic severe aortic regurgitation, regardless of LV function.
- Asymptomatic severe regurgitation with LV ejection fraction of 50% or less (ESC), or 55% or less (ACC/AHA 2020).
- Asymptomatic severe regurgitation with LV end-systolic diameter above 50 mm, or above 25 mm/m² of body surface area.
- Severe regurgitation in a patient undergoing other cardiac surgery.
- Aortic root dilatation reaching the thresholds for aortic surgery (see the aortic disease section), whatever the degree of regurgitation.
- Acute severe regurgitation from endocarditis or type A dissection, which is poorly tolerated because the ventricle has had no time to dilate and needs urgent or emergency surgery.

Vasodilators may relieve symptoms in patients unfit for surgery but should not be used to postpone a needed operation.`,
        },
      ],
    },
    {
      title: 'Mitral and Tricuspid Valve Disease',
      content: `Mitral disease dominates surgical practice in Nigeria because it is the valve most affected by rheumatic fever. The decision depends on the type of lesion (stenosis, regurgitation or mixed), its cause (primary disease of the valve or secondary to a dilated ventricle), the repairability of the valve and the state of the left ventricle, the left atrium and the pulmonary circulation.`,
      subsections: [
        {
          title: 'Mitral stenosis',
          content: `Mitral stenosis is almost always rheumatic. The normal mitral valve area is 4–6 cm². Stenosis becomes clinically significant at a valve area of 1.5 cm² or less (the threshold both guidelines use for intervention), usually with a mean gradient above 5 mmHg, although the gradient depends heavily on heart rate and flow and should not be used alone; planimetry and pressure half-time give the valve area. Symptoms appear or worsen with tachycardia, atrial fibrillation, pregnancy, infection and anaemia.

Indications for intervention:
- Symptomatic patients with a valve area of 1.5 cm² or less.
- Asymptomatic patients with a valve area of 1.5 cm² or less who have high thromboembolic risk (previous embolism, dense spontaneous contrast in the left atrium, recent atrial fibrillation), pulmonary artery systolic pressure above 50 mmHg at rest, or who plan pregnancy, provided the anatomy is favourable for balloon commissurotomy.

Choice of procedure:
- **Percutaneous mitral commissurotomy (PMC)**, also called balloon mitral valvotomy, is the first choice when the anatomy is favourable: pliable leaflets, little calcification, little subvalvular fusion, no more than mild mitral regurgitation and no left atrial thrombus. The Wilkins score (each of mobility, leaflet thickening, calcification and subvalvular thickening graded 1–4, total 4–16) of 8 or less predicts a good result.
- **Surgery** (open commissurotomy under direct vision on CPB, or mitral valve replacement) is chosen when PMC is contraindicated or has failed: left atrial thrombus that persists despite anticoagulation, more than mild mitral regurgitation, severe or bicommissural calcification, severe subvalvular disease, or another valve lesion needing surgery.
- **Closed mitral commissurotomy** through a left thoracotomy, without CPB, remains useful in some low-resource settings where neither PMC nor CPB is available and the valve is pliable. It is not an open heart operation and should not be offered when the valve is calcified, regurgitant or contains thrombus.`,
        },
        {
          title: 'Primary mitral regurgitation',
          content: `Primary (degenerative or organic) mitral regurgitation results from disease of the leaflets or chords: rheumatic retraction, prolapse or flail from chordal rupture, endocarditis, or papillary muscle rupture. Severe regurgitation is shown on echo by a vena contracta of 7 mm or more, an effective regurgitant orifice of 40 mm² or more, a regurgitant volume of 60 mL or more, or systolic flow reversal in the pulmonary veins.

Surgery is indicated in:
- Symptomatic severe primary mitral regurgitation.
- Asymptomatic severe regurgitation with LV dysfunction: ejection fraction of 60% or less, or LV end-systolic diameter of 40 mm or more.
- Asymptomatic severe regurgitation with preserved LV function but new atrial fibrillation, pulmonary artery systolic pressure above 50 mmHg, or significant left atrial dilatation, when a durable repair is likely (IIa).

**Repair is preferred over replacement** whenever a durable repair is likely, because it preserves the subvalvular apparatus and LV function, avoids long-term anticoagulation in sinus rhythm and has lower operative mortality. Degenerative prolapse in older patients is highly repairable. Rheumatic valves are harder to repair durably, especially when the disease is still active, but repair in young rheumatic patients is attractive because it avoids lifelong warfarin; results depend heavily on the centre's experience.

Transcatheter edge-to-edge repair is an option for high-risk or inoperable patients with suitable anatomy, not a first choice for young patients with rheumatic disease.`,
        },
        {
          title: 'Secondary mitral regurgitation',
          content: `Secondary (functional) mitral regurgitation results from a dilated or dysfunctional left ventricle, with normal leaflets that fail to meet because of annular dilatation and papillary muscle displacement. It is a marker of ventricular disease rather than a disease of the valve. The first treatment is guideline-directed heart failure therapy, cardiac resynchronisation where indicated and revascularisation of ischaemic myocardium. Mitral surgery is mainly considered when severe secondary regurgitation is present in a patient undergoing CABG or another cardiac operation. Isolated surgery for secondary regurgitation has not been shown to improve survival, and transcatheter edge-to-edge repair is considered in carefully selected symptomatic patients.`,
        },
        {
          title: 'Tricuspid valve disease',
          content: `Most tricuspid regurgitation is secondary to left-sided valve disease, pulmonary hypertension or RV dilatation. Primary tricuspid disease occurs with rheumatic disease, endocarditis (classically in people who inject drugs), carcinoid and Ebstein anomaly.

Key indications:
- Severe tricuspid regurgitation in a patient undergoing left-sided valve surgery: concomitant tricuspid repair is a class I recommendation.
- Mild or moderate secondary tricuspid regurgitation with annular dilatation (diameter of 40 mm or more, or above 21 mm/m²) in a patient undergoing left-sided valve surgery: repair should be considered, because the regurgitation often progresses after the left-sided valve is fixed, and reoperation on an isolated tricuspid valve later carries high risk.
- Symptomatic severe isolated tricuspid regurgitation without severe RV dysfunction.
- Tricuspid endocarditis with persistent infection, very large vegetations or recurrent septic pulmonary emboli despite antibiotics.

The usual operation is ring annuloplasty. Replacement is reserved for valves that cannot be repaired.`,
        },
      ],
    },
    {
      title: 'Rheumatic Heart Disease and Choice of Prosthesis',
      content: `Rheumatic heart disease is the cardiac surgical disease of poverty: it follows repeated group A streptococcal pharyngitis in crowded households with limited access to antibiotics. For a Nigerian patient the choice of operation and prosthesis must account for age, the likelihood of future pregnancy, the reliability of INR monitoring, the cost of drugs and travel, and the very real possibility that a second operation will not be accessible.`,
      subsections: [
        {
          title: 'Features of surgical rheumatic disease',
          content: `- Presentation is often late, in NYHA class III or IV, with atrial fibrillation, pulmonary hypertension and secondary tricuspid regurgitation.
- Multivalve disease is common: mitral with aortic, often with tricuspid involvement.
- Patients are young, often adolescents, so durability of the repair or prosthesis matters greatly.
- Recurrent rheumatic fever can damage the valves further, including a repaired valve or the remaining native valves after replacement.
- Active rheumatic carditis is a relative contraindication to elective surgery; where possible the acute inflammation should settle first, although emergency surgery for severe regurgitation in acute carditis is sometimes life-saving.`,
        },
        {
          title: 'Mechanical versus biological valves',
          content: `| Feature | Mechanical prosthesis (bileaflet, tilting disc) | Biological prosthesis (porcine or bovine pericardial) |
| --- | --- | --- |
| Durability | Lifelong in most patients | Structural degeneration over about 10–20 years in the elderly; much faster in young patients, children and pregnancy |
| Anticoagulation | Lifelong vitamin K antagonist (warfarin); direct oral anticoagulants are contraindicated | Low-dose aspirin or warfarin for about 3 months after implantation; long-term anticoagulation only if another indication exists, such as atrial fibrillation (where a DOAC may be used after the first 3 months) |
| Main risks | Thrombosis, embolism, bleeding, warfarin embryopathy | Reoperation for degeneration |
| Age guidance | ESC 2021: favoured under 60 years (aortic) and under 65 years (mitral); ACC/AHA 2020: under 50 years | ESC 2021: favoured over 65 years (aortic) and over 70 years (mitral); ACC/AHA 2020: over 65 years |
| Best patient | Young patient who can take warfarin reliably with INR monitoring | Older patient, patient who cannot be anticoagulated safely, or woman who strongly wishes to avoid warfarin in pregnancy after informed counselling |

In many low-resource settings the young rheumatic patient presents a dilemma: a bioprosthesis may degenerate within a few years and a reoperation may not be available, while a mechanical valve demands lifelong warfarin with INR testing that may be hard to obtain. Durable valve repair, where expertise allows, is often the best answer. When replacement is required, the decision should be shared with the patient and family after honest discussion of these trade-offs.`,
        },
        {
          title: 'Anticoagulation after valve surgery',
          content: `- Warfarin is the only oral anticoagulant approved for mechanical valves. Dabigatran caused more thromboembolism and bleeding than warfarin in mechanical valves (RE-ALIGN trial), and apixaban was also inferior in a trial in patients with On-X mechanical aortic valves, so direct oral anticoagulants must not be used.
- Atrial fibrillation with rheumatic heart disease is also a warfarin indication: in the INVICTUS trial, which recruited largely in Africa and Asia, rivaroxaban led to more deaths and cardiovascular events than a vitamin K antagonist. DOACs are therefore not used in atrial fibrillation with moderate or severe mitral stenosis.
- Target INR depends on the thrombogenicity of the prosthesis and patient risk factors (mitral or tricuspid position, atrial fibrillation, previous embolism, LV dysfunction, mitral stenosis). Common targets: bileaflet mechanical aortic valve without risk factors, INR 2.5 (range 2.0–3.0); mechanical mitral valve or aortic valve with risk factors, INR 3.0 (range 2.5–3.5). ESC tables give targets from 2.5 to 4.0 according to these factors.
- Low-dose aspirin (75–100 mg daily) may be added after mechanical valve replacement in patients with concomitant atherosclerotic disease or after thromboembolism despite a therapeutic INR, at the cost of more bleeding.
- Bridging with unfractionated or low-molecular-weight heparin is used around non-cardiac surgery in patients with mechanical valves.`,
        },
        {
          title: 'Prevention and secondary prophylaxis',
          content: `Valve surgery does not end the need for rheumatic fever prophylaxis. Secondary prophylaxis with **benzathine benzylpenicillin (benzathine penicillin G) 1.2 million units intramuscularly every 4 weeks** (600,000 units for children under 30 kg; some guidelines use every 3 weeks for high-risk patients) prevents recurrent rheumatic fever. Duration depends on severity; patients with severe disease or after valve surgery generally continue until at least 40 years of age, and some guidelines advise lifelong prophylaxis. Oral penicillin V is an alternative where injections are refused, but adherence is poorer. Primary prevention (treating streptococcal pharyngitis promptly) and echocardiographic screening of school children are the population-level measures that will reduce the need for valve surgery in the long term.`,
        },
      ],
    },
    {
      title: 'Infective Endocarditis',
      content: `About half of patients with left-sided infective endocarditis eventually need surgery during the active phase. The decision is made by an **Endocarditis Team** (cardiologist, cardiac surgeon, infectious disease or microbiology specialist, and others as needed). Diagnosis rests on the modified Duke criteria, updated in the 2023 Duke–International Society for Cardiovascular Infectious Diseases criteria and the 2023 ESC guideline: positive blood cultures with typical organisms, imaging evidence of vegetation, abscess or new regurgitation, and minor features such as fever, predisposition, vascular and immunological phenomena.

Always take at least three sets of blood cultures from separate venepunctures before starting antibiotics in a patient with fever and a murmur. A single dose of antibiotic given "just in case" is the commonest reason that endocarditis in our hospitals is culture-negative.`,
      subsections: [
        {
          title: 'The three groups of surgical indications',
          content: `| Group | Indication | Usual timing (ESC 2023) |
| --- | --- | --- |
| Heart failure | Severe acute regurgitation, obstruction or fistula causing refractory pulmonary oedema or cardiogenic shock | Emergency (within 24 hours) |
| Heart failure | Severe regurgitation or obstruction causing symptoms of heart failure or echocardiographic signs of poor haemodynamic tolerance | Urgent (within 3–5 days) |
| Uncontrolled infection | Locally uncontrolled infection: abscess, false aneurysm, fistula, enlarging vegetation, new conduction block | Urgent |
| Uncontrolled infection | Infection with fungi or multiresistant organisms | Urgent or elective in the same admission |
| Uncontrolled infection | Persistently positive blood cultures despite appropriate antibiotics and control of metastatic foci | Urgent |
| Uncontrolled infection | Prosthetic valve endocarditis caused by Staphylococcus aureus or non-HACEK Gram-negative organisms | Urgent or elective |
| Prevention of embolism | Aortic or mitral vegetation of 10 mm or more with one or more embolic episodes despite appropriate antibiotics | Urgent |
| Prevention of embolism | Vegetation of 10 mm or more with severe valve stenosis or regurgitation and low operative risk | Urgent |
| Prevention of embolism | Native aortic or mitral vegetation of 10 mm or more without embolism or severe valve dysfunction, in a low-risk patient (IIb in ESC 2023, replacing the 30 mm "very large vegetation" criterion of ESC 2015) | Urgent, may be considered |

Embolic risk is highest in the first days to two weeks of treatment, which is why surgery to prevent embolism is done early when it is indicated.`,
        },
        {
          title: 'Neurological complications and timing',
          content: `Stroke is common in left-sided endocarditis and complicates the decision because heparinisation on CPB may cause haemorrhagic transformation.
- After a silent cerebral embolism or a transient ischaemic attack, surgery, if indicated, should not be delayed.
- After an ischaemic stroke without haemorrhage, surgery indicated for heart failure, uncontrolled infection or high embolic risk should not be delayed, provided the patient is not in coma and haemorrhage has been excluded by CT or MRI.
- After an intracranial haemorrhage, surgery should generally be postponed for at least four weeks, unless the cardiac condition is so severe that delay is likely to be fatal.
- Mycotic intracranial aneurysms should be looked for in patients with neurological symptoms and treated (endovascular or surgical) where needed.`,
        },
        {
          title: 'Right-sided and device endocarditis',
          content: `Right-sided endocarditis, typically of the tricuspid valve in people who inject drugs, usually responds to antibiotics. Surgery is considered for right heart failure from severe tricuspid regurgitation that responds poorly to diuretics, persistent infection or organisms that are hard to eradicate, and very large vegetations with recurrent pulmonary emboli. Repair is preferred to replacement, because prosthetic valves in a patient who continues to inject drugs carry a high risk of reinfection. Infected pacemakers and defibrillators need complete removal of the device and leads, usually percutaneously.`,
        },
      ],
    },
    {
      title: 'Congenital Heart Disease',
      content: `Congenital heart surgery is a specialty within a specialty, but every doctor who sees children must know the timing of repair, because the window for a good result can close silently. Lesions are grouped by physiology: left-to-right shunts (acyanotic, with increased pulmonary flow), obstructive lesions, and cyanotic lesions.

| Lesion | Indication for intervention | Usual timing | Procedure |
| --- | --- | --- | --- |
| Secundum ASD | RV volume overload or Qp:Qs of 1.5 or more, without severe pulmonary vascular disease | Childhood (often 2–5 years) or at diagnosis in adults | Device closure if rims are adequate; otherwise surgical patch closure on CPB |
| Primum ASD, sinus venosus ASD | As for secundum | Childhood | Surgical repair only |
| Large VSD | Heart failure, failure to thrive, pulmonary hypertension | Early infancy, usually 3–6 months and before 12 months | Surgical patch closure on CPB; pulmonary artery banding as palliation in selected cases |
| Restrictive VSD | Aortic cusp prolapse with regurgitation, endocarditis, or LV volume overload | When the complication appears | Surgical closure; small muscular VSDs often close spontaneously |
| Complete atrioventricular septal defect | Always (common in Down syndrome) | Usually 3–6 months | Surgical repair of the septal defects and atrioventricular valve |
| PDA | Haemodynamically significant duct | Infancy or at diagnosis | Device closure or surgical ligation (closed operation); medical closure in preterm infants |
| Coarctation of the aorta | Significant gradient or hypertension | Neonate or infant when severe; later when milder | Surgical repair through a thoracotomy (closed) or balloon and stent in older children and adults |
| Tetralogy of Fallot | Always | Elective complete repair usually at 3–6 months; earlier if severe cyanosis or spells | VSD closure and relief of RV outflow obstruction on CPB; systemic-to-pulmonary shunt or stenting as palliation where repair is not yet possible |
| Transposition of the great arteries | Always | Arterial switch in the first 2–3 weeks of life when the septum is intact | Arterial switch operation on CPB |
| Obstructed total anomalous pulmonary venous connection | Always | Emergency in the neonate | Surgical repair on CPB |
| Hypoplastic left heart and single-ventricle lesions | Always, if offered | Staged from the neonatal period | Norwood, Glenn and Fontan stages |`,
      subsections: [
        {
          title: 'Duct-dependent neonates',
          content: `Some neonates survive only while the ductus arteriosus stays open: those with duct-dependent pulmonary flow (pulmonary atresia, critical pulmonary stenosis, severe tetralogy) and those with duct-dependent systemic flow (critical coarctation, interrupted arch, hypoplastic left heart, critical aortic stenosis). Transposition with an intact septum also depends on mixing through the duct and foramen ovale. When the duct closes in the first days, the baby becomes deeply cyanosed or shocked.
- Prostaglandin E1 (alprostadil) by continuous intravenous infusion keeps the duct open. A low dose (commonly 5–10 nanograms/kg/min) usually keeps an open duct patent, while higher doses (up to 50–100 nanograms/kg/min) are used briefly to reopen a closing duct; follow the local neonatal protocol, because apnoea, fever and hypotension are common side effects and the baby may need ventilation for transfer.
- In transposition with poor mixing, balloon atrial septostomy enlarges the atrial communication.
- These babies need urgent transfer to a centre that can operate, which in practice means the decision to refer must be made the day the diagnosis is suspected.`,
        },
        {
          title: 'Eisenmenger syndrome and operability',
          content: `Operability in a shunt lesion depends on pulmonary vascular resistance. Features that suggest a patient is no longer operable include cyanosis at rest with a right-to-left or bidirectional shunt, a loud single second heart sound with loss of the shunt murmur, polycythaemia, and a pulmonary vascular resistance that is high and does not fall with vasodilator testing at catheterisation. In Eisenmenger syndrome, closure of the defect is contraindicated. Management is supportive: avoid dehydration, iron deficiency and unnecessary venesection; consider targeted pulmonary vasodilator therapy in specialist care; counsel strongly against pregnancy, which carries a very high maternal mortality; and consider referral for heart–lung transplantation where available. The whole aim of early referral of large shunts is to prevent this end-point.`,
        },
        {
          title: 'Adults with congenital heart disease',
          content: `A growing number of adults live with repaired or unrepaired congenital disease. Common adult indications include an ASD discovered late (closure is still beneficial if there is RV volume overload and pulmonary pressure is not prohibitive), pulmonary valve replacement for severe pulmonary regurgitation years after tetralogy repair (guided by symptoms, RV volumes on MRI and arrhythmia), bicuspid aortic valve disease and its aortopathy, and recoarctation. These patients should be followed in a specialist adult congenital service.`,
        },
      ],
    },
    {
      title: 'Aortic, Pericardial and Other Indications',
      content: `Several less common conditions are important because they are emergencies or because they are easily missed.`,
      subsections: [
        {
          title: 'Acute aortic dissection',
          content: `Aortic dissection is classified by whether the ascending aorta is involved.

| Classification | Type | Extent | Management |
| --- | --- | --- | --- |
| Stanford | A | Involves the ascending aorta, wherever the tear starts | Emergency surgery |
| Stanford | B | Does not involve the ascending aorta | Medical therapy; endovascular repair if complicated |
| DeBakey | I | Starts in the ascending aorta and extends at least to the arch | Emergency surgery |
| DeBakey | II | Confined to the ascending aorta | Emergency surgery |
| DeBakey | III | Starts in the descending aorta | Medical therapy; endovascular repair if complicated |

**Acute type A dissection** is a surgical emergency. Mortality without operation has been quoted historically at about 1% per hour in the first 48 hours, from rupture into the pericardium (tamponade), acute aortic regurgitation, coronary occlusion and malperfusion. Present it in an examination as: suspect from tearing chest or back pain with pulse or blood pressure differences, a new early diastolic murmur or neurological signs; confirm with CT angiography or transoesophageal echo; control pain and lower heart rate and systolic blood pressure (intravenous beta-blocker first, aiming at a heart rate around 60 per minute and a systolic pressure of 100–120 mmHg, adding a vasodilator if needed); and transfer for emergency replacement of the ascending aorta, with root or arch work as required. Thrombolysis given in error for a presumed myocardial infarction can be fatal, so look at the mediastinum on the chest film and think of dissection before giving it.`,
        },
        {
          title: 'Thoracic aortic aneurysm thresholds',
          content: `Elective replacement of the ascending aorta or root is recommended (ESC 2024 and ACC/AHA 2022 broadly agree):
- At a maximum diameter of 55 mm in most patients with a tricuspid aortic valve; both guidelines allow a lower threshold (about 50–52 mm) in low-risk patients operated on in experienced aortic centres.
- At 50 mm in Marfan syndrome and other heritable aortopathies, or earlier (45 mm or less) when there are additional risk factors such as family history of dissection, rapid growth or planned pregnancy; thresholds are lower again in conditions such as Loeys–Dietz syndrome.
- At 55 mm with a bicuspid valve, or 50 mm when risk factors are present.
- At 45 mm or more when the patient is having aortic valve surgery anyway.
- When growth is rapid: ACC/AHA 2022 defines this as 5 mm or more in one year, or 3 mm or more a year in two consecutive years, confirmed on the same imaging modality.

Below these thresholds, the management is imaging surveillance, strict blood pressure control and avoidance of fluoroquinolones and heavy isometric exertion.`,
        },
        {
          title: 'Cardiac tumours',
          content: `Most cardiac tumours are metastatic. Among primary tumours in adults, **atrial myxoma** is the commonest. It typically arises from the interatrial septum near the fossa ovalis and sits in the left atrium. It presents with a triad of obstruction (breathlessness, syncope that may vary with posture, a diastolic "tumour plop"), embolism (stroke or limb ischaemia) and constitutional features (fever, weight loss, raised ESR, anaemia). Because the risk of embolism and sudden obstruction is unpredictable, prompt surgical excision on CPB, including a cuff of the septum at its stalk, is indicated once the diagnosis is made. Recurrence is uncommon except in familial forms (Carney complex). In children, rhabdomyoma (associated with tuberous sclerosis) often regresses and needs surgery only for obstruction or arrhythmia.`,
        },
        {
          title: 'Pericardium, trauma and embolectomy',
          content: `- **Constrictive pericarditis**, which in our setting is often tuberculous, causes raised jugular venous pressure, ascites, hepatomegaly and a pericardial knock. Pericardiectomy is indicated for symptomatic chronic constriction; it is often performed without CPB, with bypass on standby. Tuberculous constriction should be covered with antituberculous treatment.
- **Penetrating cardiac injury** with tamponade or haemorrhage is treated by immediate sternotomy or thoracotomy and repair; most repairs do not need CPB. Pericardiocentesis is a temporising step only. This is covered in the chest trauma and tamponade articles.
- **Massive pulmonary embolism** with shock may need surgical embolectomy on CPB when thrombolysis is contraindicated or has failed.
- **End-stage heart failure** may be treated by ventricular assist devices or heart transplantation where available; these are beyond the scope of this lecture.
- **Prosthetic valve thrombosis** of a mechanical valve with obstruction and heart failure is an emergency; ESC 2021 prefers urgent surgery in most patients, with fibrinolysis when surgery is unavailable or very high risk, whereas ACC/AHA 2020 accepts either surgery or slow-infusion low-dose fibrinolysis. Where no cardiac surgeon is available, fibrinolysis may be the only option.`,
        },
      ],
    },
    {
      title: 'Contraindications, Timing and the Heart Team',
      content: `An indication is only half of the decision. The other half is whether the patient can benefit. Few contraindications are absolute; most raise risk so far that the expected benefit disappears.

| Type | Examples |
| --- | --- |
| Usually absolute | Eisenmenger syndrome for shunt closure; fixed severe pulmonary vascular disease for most corrective operations; advanced malignancy with very short life expectancy; patient's informed refusal |
| Relative (raise risk, may favour transcatheter or medical therapy) | Severe frailty; advanced age with multiple comorbidities; severe chronic lung disease; cirrhosis (especially Child–Pugh class B or C); severe renal impairment; recent large stroke; porcelain aorta; hostile chest after radiotherapy or previous sternotomy; severe irreversible LV dysfunction without viable myocardium |
| Temporary (correct before elective surgery) | Active infection elsewhere, oral sepsis, uncontrolled diabetes, severe anaemia, active rheumatic carditis, recent antiplatelet or anticoagulant therapy, malnutrition |`,
      subsections: [
        {
          title: 'Referral too early and too late',
          content: `Referring too early exposes a patient to operative mortality and the lifelong burden of a prosthesis without benefit, as when a patient with moderate asymptomatic mitral regurgitation and a normal ventricle is sent for valve replacement. Referring too late is the far commoner error in our setting. Signs that the window is closing include:
- A fall in LV ejection fraction or a rise in end-systolic diameter on serial echo in regurgitant lesions.
- New atrial fibrillation in mitral disease.
- Pulmonary artery systolic pressure rising above 50 mmHg.
- The appearance of any symptom in severe aortic stenosis.
- Failure to thrive or recurrent chest infections in an infant with a large shunt.
- Rising haemoglobin and falling oxygen saturation in a child with a VSD, which may signal developing pulmonary vascular disease.`,
        },
        {
          title: 'Optimising the patient while waiting',
          content: `1. Treat heart failure with diuretics and, where appropriate, guideline-directed therapy; avoid vasodilators in severe aortic stenosis unless monitored.
2. Control the ventricular rate in atrial fibrillation and anticoagulate (warfarin in moderate or severe mitral stenosis or a mechanical valve; direct oral anticoagulants are not used in these two situations).
3. Correct anaemia and iron deficiency, treat dental sepsis and screen for other infection.
4. Plan antiplatelet drugs before elective CABG: aspirin is usually continued, while the P2Y12 inhibitor is stopped beforehand (guidelines suggest at least 3 days for ticagrelor, 5 days for clopidogrel and 7 days for prasugrel). Warfarin is stopped and bridged where needed.
5. Give secondary rheumatic prophylaxis and endocarditis education.
6. Manage diabetes, hypertension and kidney function, and stop smoking.
7. In women of childbearing age, discuss contraception and the timing of pregnancy relative to surgery.
8. Prepare the family: counsel on cost, blood donation, duration of stay and long-term follow-up, and support fundraising or mission referral where that is the only route to surgery.`,
        },
        {
          title: 'Consent and shared decisions',
          content: `Consent for open heart surgery must include the expected benefit, the procedure-specific mortality (using a risk score), the major complications (stroke, bleeding and re-exploration, renal failure, infection, arrhythmia and pacemaker need), the alternatives including transcatheter treatment and medical therapy, the implications of the prosthesis chosen, and the realistic costs. In our setting, where families often share decisions, involve the people the patient wishes to involve, while respecting the patient's own decision.`,
        },
      ],
    },
    {
      title: 'Operative Principles and Postoperative Complications',
      content: `Students are not expected to perform cardiac surgery, but every house officer and junior resident on a cardiothoracic unit must understand how the operation stresses the body, because most postoperative problems follow from it.`,
      subsections: [
        {
          title: 'Cardiopulmonary bypass',
          content: `- Access is usually through a median sternotomy. Alternatives include partial sternotomy, right thoracotomy for minimally invasive mitral surgery, and left thoracotomy for some closed operations.
- Anticoagulation: unfractionated heparin about 300–400 units/kg intravenously before cannulation, with a target activated clotting time commonly above 400–480 seconds (units vary in their threshold).
- Cannulation: venous drainage from the right atrium or both venae cavae into a reservoir; oxygenated blood is returned to the ascending aorta (or the femoral or axillary artery in some situations).
- The circuit contains a venous reservoir, a pump (roller or centrifugal), a membrane oxygenator, a heat exchanger and an arterial line filter. Flow is commonly about 2.2–2.4 L/min/m² at normothermia, with mean arterial pressure kept around 50–80 mmHg.
- The prime (crystalloid with or without colloid or blood) dilutes the patient's blood, and the haematocrit commonly falls to around 20–30% on bypass.
- At the end, after rewarming and restoration of rhythm, heparin is reversed with protamine, about 1 mg per 100 units of heparin given, by slow intravenous injection. Protamine can cause hypotension, pulmonary hypertension and anaphylactoid reactions.`,
        },
        {
          title: 'Myocardial protection',
          content: `After the aorta is cross-clamped, the coronary circulation is interrupted. Cardioplegia solution, high in potassium, arrests the heart in diastole and reduces myocardial oxygen consumption by about 90%; hypothermia reduces it further. Cardioplegia may be crystalloid or blood-based, cold or warm, and delivered antegrade into the aortic root or coronary ostia or retrograde through the coronary sinus. Retrograde delivery is useful in aortic regurgitation (where antegrade solution leaks into the ventricle) and in severe coronary disease. Doses are repeated at intervals during long cross-clamp times, and the ventricle is vented to prevent distension. Longer cross-clamp and bypass times are associated with more myocardial stunning, low cardiac output and complications.`,
        },
        {
          title: 'Off-pump and minimally invasive approaches',
          content: `Off-pump CABG avoids CPB and aortic manipulation and may reduce stroke in patients with a heavily diseased ascending aorta, but large trials have not shown that it is better than on-pump CABG in general practice, and incomplete revascularisation and lower long-term graft patency have been reported in some studies. Minimally invasive valve surgery through smaller incisions uses CPB with peripheral cannulation and has similar safety in experienced hands, with smaller scars and sometimes faster recovery.`,
        },
        {
          title: 'Early complications and their management',
          content: `| Complication | Recognition | Immediate management |
| --- | --- | --- |
| Bleeding | Chest drain output persistently high (for example over 200 mL per hour in the first hours), falling haemoglobin, hypotension | Warm the patient, correct clotting (protamine for residual heparin, platelets, fresh frozen plasma, cryoprecipitate, tranexamic acid), control blood pressure; return to theatre if bleeding continues or is surgical |
| Cardiac tamponade | Drains suddenly stop, rising CVP, falling blood pressure and urine output, rising inotrope needs, pulsus paradoxus; echo may show clot | Urgent re-exploration; emergency resternotomy on the unit if the patient arrests |
| Low cardiac output syndrome | Hypotension, cool peripheries, oliguria, rising lactate | Optimise preload, rate and rhythm (pacing wires), inotropes, intra-aortic balloon pump; exclude tamponade and graft failure |
| Atrial fibrillation | Commonest arrhythmia, in roughly 20–40% of patients, peak on the second to fourth day | Correct potassium and magnesium; rate control with beta-blocker; amiodarone for rhythm control; electrical cardioversion if unstable; consider anticoagulation if it persists beyond 48 hours |
| Heart block | Bradycardia after aortic or septal surgery | Epicardial pacing; permanent pacemaker if it persists |
| Perioperative myocardial infarction | New ECG changes, rising troponin beyond the expected level, new wall motion abnormality | Echo, angiography if graft failure suspected; PCI or regrafting |
| Stroke and delirium | Focal deficit (stroke in about 1–3%), or confusion | CT, neurology input, manage risk factors; delirium prevention and treatment |
| Acute kidney injury | Rising creatinine, oliguria | Maintain perfusion, avoid nephrotoxins, renal replacement therapy if needed |
| Respiratory complications | Atelectasis, effusion, phrenic nerve palsy, pneumonia | Physiotherapy, analgesia, drainage of effusions |
| Deep sternal wound infection and mediastinitis | Fever, sternal instability or click, discharge, typically 1–3 weeks after surgery, in about 1–2% | Imaging, debridement and culture, intravenous antibiotics, negative pressure wound therapy, rewiring or muscle flap closure (pectoralis major, omentum) |
| Post-pericardiotomy syndrome | Fever, pleuritic pain and effusion days to weeks later | Anti-inflammatory treatment; drainage if tamponade develops |

Sternal wound complications are a common meeting point between cardiac and plastic surgery. Risk factors include obesity, diabetes, bilateral internal mammary harvest, chronic lung disease, prolonged ventilation and re-exploration for bleeding. Early radical debridement and well-vascularised flap cover have greatly improved outcomes.`,
        },
        {
          title: 'Late outcomes and follow-up',
          content: `Long-term results depend on the disease, the operation and follow-up. After CABG with an internal mammary graft, most patients are free of angina for many years, but secondary prevention (aspirin, statin, risk-factor control) is essential to protect native vessels and grafts. After valve replacement, lifelong follow-up covers prosthesis function, anticoagulation, endocarditis prophylaxis and the native valves. Patients with prosthetic valves or previous endocarditis should receive antibiotic prophylaxis before high-risk dental procedures (those involving manipulation of the gingiva or periapical region), in line with ESC and AHA guidance. Children after congenital repair need follow-up into adulthood for residual lesions, arrhythmia and reintervention.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `The same lesion may call for different decisions in a newborn, an 80-year-old, a pregnant woman and a patient whose nearest cardiac centre is a day's journey away.`,
      subsections: [
        {
          title: 'Children',
          content: `- The commonest indications are congenital lesions, followed in older children by rheumatic valve disease.
- Timing is driven by pulmonary vascular disease (shunts), cyanosis and spells (tetralogy), ventricular preparation (transposition) and duct dependence (critical neonatal lesions).
- Valve repair is strongly preferred because prostheses do not grow, bioprostheses degenerate quickly in children and warfarin control is difficult.
- Nutrition, anaemia, worm infestation and chest infections must be treated before elective surgery.
- Families need clear guidance on danger signs: fast breathing, poor feeding, sweating with feeds, failure to gain weight, and cyanotic spells.`,
        },
        {
          title: 'The elderly',
          content: `In older patients, frailty, cognition, kidney function and the patient's own goals matter as much as the lesion. Transcatheter options (TAVI, PCI, transcatheter mitral repair) have widened what can be offered. Age alone is not a contraindication, but surgery should be justified by an expected gain in quality or length of life. Bioprostheses are favoured, and postoperative delirium, falls and deconditioning must be anticipated.`,
        },
        {
          title: 'Pregnancy and heart surgery',
          content: `Pregnancy increases blood volume by about 40–50%, raises heart rate and cardiac output, and is hypercoagulable, so stenotic lesions become symptomatic and mechanical valves are prone to thrombosis.
- Rheumatic mitral stenosis is the commonest valve lesion to decompensate in pregnancy in our setting. Beta-blockers and diuretics are first-line; if symptoms persist despite medical therapy, percutaneous mitral commissurotomy (ideally after 20 weeks) is preferred to surgery.
- Cardiac surgery on CPB during pregnancy carries a substantial risk of fetal loss and should be reserved for life-threatening situations that cannot be managed otherwise. When surgery is needed after about 26 weeks, delivery by caesarean section before bypass may be considered.
- Women with severe valve disease who plan pregnancy should have their lesion treated first. Women with Eisenmenger syndrome or severe pulmonary hypertension should be advised that pregnancy carries a very high risk of death.
- Mechanical valves carry the highest risk in pregnancy (valve thrombosis, bleeding, fetal loss). Warfarin crosses the placenta and causes embryopathy in the first trimester, with risk related to dose (higher when the daily dose exceeds 5 mg). Options include continuing warfarin throughout when the dose is low, or switching to low-molecular-weight heparin with anti-Xa monitoring between weeks 6 and 12, as described in the ESC pregnancy guidelines. Such women must be cared for by a joint cardiac and obstetric team.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `- **Prevention is the most cost-effective cardiac intervention.** Treat sore throat in children, give secondary prophylaxis to every patient with rheumatic fever or RHD, and trace those who default.
- **Diagnose early with simple tools.** A careful clinical examination detects most significant valve lesions; handheld or focused echocardiography by trained non-specialists can screen and triage.
- **Refer at the right time and with the right information.** A referral letter should include the diagnosis, echo findings with measurements (valve area, gradients, LVEF, LV end-systolic diameter, pulmonary artery pressure), rhythm, INR control, dental status and the family's understanding of costs.
- **Plan anticoagulation realistically.** If INR testing is unavailable or unaffordable, the risks of a mechanical valve rise, and this must influence the choice between repair, a mechanical valve and a bioprosthesis. Point-of-care INR devices and nurse-led anticoagulation clinics can help.
- **Use available procedures wisely.** Closed mitral commissurotomy for pliable rheumatic stenosis, PDA ligation, coarctation repair and systemic-to-pulmonary shunts do not need CPB and remain valuable where open heart surgery is not available.
- **Support cardiac centres.** Sustained open heart programmes need perfusionists, intensive care nurses, a blood bank, reliable power and oxygen, consumables and a steady caseload. Mission programmes are most useful when they train local teams and leave capacity behind.
- **Follow up for life.** Patients need prosthetic valve and anticoagulation follow-up, rheumatic prophylaxis and advice on pregnancy and dental care long after the operation.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Open heart surgery means operating on an opened or arrested heart with cardiopulmonary bypass; PDA ligation, coarctation repair, shunts and closed mitral commissurotomy are closed operations, and TAVI, PCI and balloon commissurotomy are transcatheter procedures.',
    'An indication exists when the expected outcome with surgery is better than without it after accounting for the patient\'s risk; guidelines express strength as class I to III and evidence level A to C.',
    'In Nigeria the commonest surgical heart diseases are rheumatic valve disease in young people and congenital heart disease presenting late, so prevention, early echo diagnosis and timely referral are the main tasks for most doctors.',
    'CABG is favoured for left main disease, three-vessel disease (especially with diabetes, a high SYNTAX score or reduced LV function), proximal LAD disease with another vessel, and angina refractory to optimal medical therapy.',
    'The left internal mammary artery to LAD graft is over 90% patent at 10 years and is the most important determinant of long-term benefit; vein grafts are about 50–60% patent at 10 years.',
    'Symptomatic severe aortic stenosis (peak velocity of 4 m/s or more, mean gradient of 40 mmHg or more, valve area under 1.0 cm²) is a class I indication for valve replacement; TAVI or surgery is chosen by a Heart Team using age, risk, anatomy and concomitant disease.',
    'In regurgitant lesions do not wait for a low ejection fraction: operate on severe mitral regurgitation when LVEF is 60% or less or LV end-systolic diameter is 40 mm or more, and on severe aortic regurgitation when LVEF is 50% or less (55% in ACC/AHA) or end-systolic diameter exceeds 50 mm.',
    'Rheumatic mitral stenosis with a valve area of 1.5 cm² or less and symptoms is treated by balloon commissurotomy when the anatomy is favourable and by surgery when it is not (thrombus, more than mild MR, heavy calcification).',
    'Mitral valve repair is preferred to replacement whenever a durable repair is likely; severe tricuspid regurgitation, or moderate regurgitation with a dilated annulus, should be repaired at the time of left-sided valve surgery.',
    'Mechanical valves need lifelong warfarin (never a direct oral anticoagulant); bioprostheses degenerate fast in the young; in rheumatic patients in low-resource settings repair, when feasible, avoids both problems.',
    'Surgery in endocarditis is indicated for heart failure, uncontrolled infection (abscess, resistant or fungal organisms, persistent bacteraemia) and prevention of embolism; after intracranial haemorrhage it is usually deferred for about four weeks.',
    'Large left-to-right shunts must be closed before pulmonary vascular disease becomes fixed; Eisenmenger syndrome is a contraindication to closure.',
    'Acute type A aortic dissection, papillary muscle rupture, post-infarction VSD with shock, free wall rupture and post-operative tamponade are cardiac surgical emergencies.',
    'Secondary prophylaxis with benzathine benzylpenicillin 1.2 million units IM every 3–4 weeks continues after valve surgery for rheumatic disease, usually until at least age 40 or for life.',
  ],

  examTips: [
    'When asked for the indications for a valve operation, structure the answer as symptoms, ventricular function and dimensions, pulmonary pressure and rhythm, and need for other cardiac surgery, then name the operation (repair, replacement or transcatheter) and its timing.',
    'Quote echo thresholds with units and say which guideline they come from where ESC and ACC/AHA differ (for example AR ejection fraction 50% versus 55%, and TAVI age 75 versus 80 years). Examiners reward knowing that thresholds are guideline values.',
    'In a viva on a rheumatic patient, always mention secondary prophylaxis, dental assessment, anticoagulation planning and pregnancy counselling; these are the points that show you think beyond the operation.',
    'For congenital lesions, explain timing by physiology: pulmonary vascular disease for shunts, LV deconditioning for transposition, duct dependence for critical neonatal lesions and cyanosis for tetralogy.',
    'Be able to define and classify aortic dissection (Stanford and DeBakey) and to list the immediate management steps of type A dissection, including why thrombolysis is dangerous.',
    'Know the classic post-cardiac surgery emergencies: a sudden fall in drain output with rising CVP and falling blood pressure is tamponade until proved otherwise.',
    'Distinguish primary from secondary mitral regurgitation; examiners often ask why surgery for secondary regurgitation alone does not improve survival.',
  ],

  clinicalPearls: [
    'In mitral regurgitation an ejection fraction of 60% is not normal; it already reflects myocardial damage because part of each beat goes backwards into the left atrium.',
    'A patient with severe aortic stenosis who says he has no symptoms may simply have stopped walking; ask what he could do last year, or watch him on an exercise test.',
    'New PR prolongation or heart block in aortic valve endocarditis suggests a root abscess extending into the conduction tissue, and is an indication for urgent surgery.',
    'Take three sets of blood cultures before the first antibiotic dose in any patient with fever and a murmur; one empirical dose can make endocarditis culture-negative for good.',
    'The murmur of papillary muscle rupture may be soft or absent because the left atrial pressure rises so fast; sudden pulmonary oedema after infarction needs an echo, not just more diuretic.',
    'A child with a large VSD whose heart failure seems to be improving without treatment, with a louder P2 and a quieter murmur, may be developing pulmonary vascular disease rather than getting better.',
    'Before elective valve replacement, look in the mouth; treating dental sepsis is one of the simplest ways to prevent prosthetic valve endocarditis.',
    'On the cardiac ICU, chest drains that suddenly stop draining in a deteriorating patient are more worrying than drains that keep draining.',
  ],

  commonMistakes: [
    'Waiting for a regurgitant valve lesion to cause symptoms or a frankly low ejection fraction before referral, by which time the ventricle may not recover.',
    'Giving vasodilators freely to a patient with severe aortic stenosis, or treating presumed angina with thrombolysis without considering aortic dissection.',
    'Starting a direct oral anticoagulant in a patient with a mechanical valve or moderate to severe rheumatic mitral stenosis; warfarin is required in both.',
    'Stopping benzathine penicillin prophylaxis after valve surgery because the valve has been fixed; recurrent rheumatic fever still damages repaired and native valves.',
    'Referring a child with a large shunt late, after cyanosis and polycythaemia appear, when closure is no longer safe; or attempting closure in Eisenmenger syndrome.',
    'Starting antibiotics for fever and a murmur before taking blood cultures, which turns a treatable endocarditis into a culture-negative diagnostic problem.',
    'Choosing a bioprosthesis for a teenager without discussing its rapid degeneration and the realistic availability of a reoperation.',
    'Assuming that every mitral regurgitation needs mitral surgery, when secondary regurgitation from a dilated ventricle is treated first with heart failure therapy and revascularisation.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Kouchoukos NT, Blackstone EH, Hanley FL, Kirklin JK. Kirklin/Barratt-Boyes Cardiac Surgery. 4th ed. Philadelphia: Elsevier Saunders; 2013.',
    'Vahanian A, Beyersdorf F, Praz F, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2022;43(7):561–632.',
    'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation. 2021;143(5):e72–e227.',
    'Neumann FJ, Sousa-Uva M, Ahlsson A, et al. 2018 ESC/EACTS Guidelines on myocardial revascularization. Eur Heart J. 2019;40(2):87–165.',
    'Lawton JS, Tamis-Holland JE, Bangalore S, et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation. 2022;145(3):e18–e114.',
    'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948–4042.',
    'Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease. Eur Heart J. 2021;42(6):563–645.',
    'Regitz-Zagrosek V, Roos-Hesselink JW, Bauersachs J, et al. 2018 ESC Guidelines for the management of cardiovascular diseases during pregnancy. Eur Heart J. 2018;39(34):3165–3241.',
    'Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024.',
    'Serruys PW, Morice MC, Kappetein AP, et al. Percutaneous coronary intervention versus coronary-artery bypass grafting for severe coronary artery disease (SYNTAX). N Engl J Med. 2009;360(10):961–972.',
    'Farkouh ME, Domanski M, Sleeper LA, et al. Strategies for multivessel revascularization in patients with diabetes (FREEDOM). N Engl J Med. 2012;367(25):2375–2384.',
    'Velazquez EJ, Lee KL, Jones RH, et al. Coronary-artery bypass surgery in patients with ischemic cardiomyopathy (STICHES). N Engl J Med. 2016;374(16):1511–1520.',
    'Nashef SAM, Roques F, Sharples LD, et al. EuroSCORE II. Eur J Cardiothorac Surg. 2012;41(4):734–745.',
    'Watkins DA, Johnson CO, Colquhoun SM, et al. Global, regional, and national burden of rheumatic heart disease, 1990–2015. N Engl J Med. 2017;377(8):713–722.',
    'World Health Organization. Rheumatic fever and rheumatic heart disease: report of a WHO expert consultation. WHO Technical Report Series 923. Geneva: WHO; 2004.',
    'Isselbacher EM, Preventza O, Hamilton Black J, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334–e482.',
    'Connolly SJ, Karthikeyan G, Ntsekhe M, et al. Rivaroxaban in rheumatic heart disease-associated atrial fibrillation (INVICTUS). N Engl J Med. 2022;387(11):978–988.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 68-year-old retired teacher has had two episodes of exertional syncope in the past month. He has a slow-rising pulse and a harsh ejection systolic murmur radiating to the carotids. Echocardiography shows a calcified tricuspid aortic valve with a peak velocity of 4.6 m/s, mean gradient 52 mmHg, valve area 0.7 cm² and LV ejection fraction 60%. Coronary angiography is normal. What is the most appropriate management?',
      options: [
        'Clinical and echocardiographic review every 6 months',
        'Balloon aortic valvuloplasty as definitive treatment',
        'Aortic valve replacement, surgical or transcatheter, chosen by the Heart Team',
        'An ACE inhibitor with review in 3 months',
        'An exercise test to confirm that symptoms are due to the valve',
      ],
      correctAnswer: 2,
      explanation: 'Severe aortic stenosis by every measure plus syncope is a class I indication for valve replacement, and prognosis without intervention is poor. Whether surgical AVR or TAVI is used depends on age, risk and anatomy. Surveillance is for asymptomatic patients. Balloon valvuloplasty in adults gives only temporary relief and is a bridge. Vasodilators can cause dangerous hypotension with a fixed obstruction. Exercise testing is used to unmask symptoms in asymptomatic patients and is contraindicated once symptoms are present.',
    },
    {
      id: 'q2',
      question: 'A 55-year-old man with type 2 diabetes has angina on mild exertion despite optimal medical therapy. Angiography shows severe stenoses of the proximal LAD, circumflex and right coronary arteries with a SYNTAX score of 33, and the LV ejection fraction is 45%. He is otherwise fit. Which revascularisation strategy is best supported by the evidence?',
      options: [
        'CABG with a left internal mammary artery graft to the LAD',
        'Multivessel PCI with drug-eluting stents',
        'Continued optimal medical therapy alone',
        'PCI of the LAD only, leaving the other vessels',
        'Thrombolysis followed by staged PCI',
      ],
      correctAnswer: 0,
      explanation: 'Three-vessel disease in a diabetic patient with a high SYNTAX score and mildly impaired LV function is the classic indication for CABG. The FREEDOM trial showed lower death and myocardial infarction with CABG than with drug-eluting stent PCI in diabetic multivessel disease, and SYNTAX favoured CABG for intermediate and high scores. Multivessel PCI is reasonable for low-complexity anatomy. Medical therapy alone has failed. Partial revascularisation leaves ischaemic territory, and thrombolysis has no place in stable disease.',
    },
    {
      id: 'q3',
      question: 'A 24-year-old woman with rheumatic mitral stenosis has breathlessness on walking 100 metres. She is in sinus rhythm. Echocardiography shows a mitral valve area of 0.9 cm², pliable leaflets with minimal calcification, a Wilkins score of 7, trivial mitral regurgitation and no left atrial thrombus on transoesophageal echo. What is the most appropriate treatment?',
      options: [
        'Mitral valve replacement with a mechanical prosthesis',
        'Mitral valve replacement with a bioprosthesis',
        'Beta-blocker and diuretic therapy without intervention',
        'Open mitral commissurotomy on cardiopulmonary bypass',
        'Percutaneous mitral commissurotomy',
      ],
      correctAnswer: 4,
      explanation: 'Symptomatic mitral stenosis with a valve area of 1.5 cm² or less needs intervention, and favourable anatomy (pliable valve, Wilkins score of 8 or less, no more than mild MR and no thrombus) makes percutaneous commissurotomy the first choice. It avoids a sternotomy and prosthesis in a young woman. Open commissurotomy is chosen when PMC is unavailable or contraindicated. Replacement is reserved for valves that cannot be preserved. Medical therapy controls symptoms but does not relieve the obstruction.',
    },
    {
      id: 'q4',
      question: 'Three days after an inferoposterior myocardial infarction, a 62-year-old man develops sudden severe breathlessness. He is hypotensive and has widespread crepitations. A soft apical systolic murmur is heard. Echocardiography shows a flail posterior mitral leaflet with an attached mobile mass and severe mitral regurgitation. What is the most appropriate management?',
      options: [
        'Intravenous furosemide and repeat echocardiography in 48 hours',
        'Stabilisation, including intra-aortic balloon pump, then emergency mitral valve surgery',
        'Medical therapy for 6 weeks, then elective mitral valve replacement',
        'PCI to the culprit artery alone',
        'Thrombolysis to recanalise the occluded artery',
      ],
      correctAnswer: 1,
      explanation: 'Papillary muscle rupture causes acute severe mitral regurgitation with pulmonary oedema and shock, and medical treatment alone is usually fatal. The patient should be stabilised with diuretics, vasodilators if blood pressure allows and an intra-aortic balloon pump, and taken for emergency valve surgery, often with grafting. The murmur may be soft because pressures equalise. Delaying for 6 weeks or relying on diuretics risks death, and PCI or thrombolysis does not correct a ruptured papillary muscle.',
    },
    {
      id: 'q5',
      question: 'A 30-year-old man with a bicuspid aortic valve is on day 6 of appropriate intravenous antibiotics for Staphylococcus aureus endocarditis. He remains febrile. A new ECG shows first-degree heart block progressing to second-degree block. Transoesophageal echocardiography shows a para-aortic abscess. What is the most appropriate next step?',
      options: [
        'Continue the same antibiotics to complete 6 weeks',
        'Change to a broader-spectrum antibiotic regimen',
        'Add rifampicin and repeat echocardiography in one week',
        'Urgent cardiac surgery with debridement of the abscess and valve replacement',
        'Defer surgery unless he has an embolic event',
      ],
      correctAnswer: 3,
      explanation: 'An aortic root abscess is locally uncontrolled infection, and new conduction block shows extension into the conduction tissue. Antibiotics alone rarely sterilise an abscess, so urgent surgery (within days) is indicated to debride the cavity and replace or repair the valve and root. Continuing or changing antibiotics alone delays definitive treatment while the abscess progresses. Waiting for embolism ignores the separate indication of uncontrolled infection, which on its own is enough for urgent surgery.',
    },
    {
      id: 'q6',
      question: 'A 40-year-old woman with mitral valve endocarditis has a 14 mm vegetation and moderate mitral regurgitation. Her heart failure is controlled with diuretics and blood cultures are now sterile. On the tenth day she develops a headache and hemiparesis, and CT shows a large intracerebral haemorrhage. She is conscious. Regarding cardiac surgery, what is the most appropriate plan?',
      options: [
        'Defer cardiac surgery for about four weeks if she remains haemodynamically stable',
        'Operate today to prevent further embolism',
        'Operate within 3–5 days once the CT is repeated',
        'Cardiac surgery is permanently contraindicated after a cerebral haemorrhage',
        'Start therapeutic heparin and operate when the vegetation shrinks',
      ],
      correctAnswer: 0,
      explanation: 'Heparinisation on cardiopulmonary bypass risks extending an intracranial haemorrhage, so guidelines advise postponing cardiac surgery for at least four weeks after a haemorrhage, provided the cardiac condition allows. Immediate or early surgery would be appropriate after an ischaemic stroke without haemorrhage, which is the distinction the question tests. Surgery is not permanently contraindicated, and later operation is often needed. Anticoagulation in endocarditis with intracerebral haemorrhage is dangerous and does not shrink vegetations.',
    },
    {
      id: 'q7',
      question: 'A 22-year-old woman is found to have a fixed split second heart sound at a pre-employment check. She has no symptoms. Echocardiography shows an 18 mm secundum atrial septal defect with adequate rims, a dilated right ventricle and an estimated pulmonary artery systolic pressure of 35 mmHg. The shunt ratio Qp:Qs is 2.0. What is the most appropriate management?',
      options: [
        'Observation, because she is asymptomatic',
        'Closure only if she becomes pregnant',
        'Closure of the defect, by device if anatomy allows, otherwise surgically',
        'Pulmonary vasodilator therapy',
        'No closure, because she is too old for benefit',
      ],
      correctAnswer: 2,
      explanation: 'An ASD causing right ventricular volume overload or a Qp:Qs of 1.5 or more should be closed when pulmonary vascular resistance is not prohibitive, even without symptoms, to prevent later right heart failure, atrial arrhythmia and pulmonary hypertension. A secundum defect with adequate rims suits device closure. Observation allows progressive RV damage. Waiting for pregnancy exposes her to added risk. Pulmonary vasodilators are not treatment for a closable shunt, and adults still benefit from closure.',
    },
    {
      id: 'q8',
      question: 'A 28-year-old man with a large perimembranous VSD that was never treated has central cyanosis, finger clubbing and a haemoglobin of 20 g/dL. There is a loud single second heart sound and no shunt murmur. Catheterisation shows a bidirectional shunt with pulmonary vascular resistance above systemic resistance that does not fall with vasodilator testing. What is the most appropriate management?',
      options: [
        'Surgical patch closure of the VSD',
        'Transcatheter device closure of the VSD',
        'Pulmonary artery banding',
        'VSD closure after a month of home oxygen',
        'Supportive care in a specialist unit without closure of the defect',
      ],
      correctAnswer: 4,
      explanation: 'This is Eisenmenger syndrome: fixed pulmonary vascular disease with shunt reversal. Closing the defect removes the outlet the right ventricle relies on and is contraindicated. Management is supportive in a specialist centre, with avoidance of dehydration and iron deficiency, consideration of targeted pulmonary vasodilator therapy, strong advice against pregnancy in women, and transplant referral where available. Surgical or device closure would be harmful, banding is a palliation for infants with high flow, and oxygen does not make fixed disease reversible.',
    },
    {
      id: 'q9',
      question: 'A term baby becomes deeply cyanosed on the second day of life with oxygen saturation of 65% despite oxygen. There is no respiratory distress and no significant murmur. Echocardiography shows transposition of the great arteries with an intact ventricular septum and a small patent foramen ovale. What is the most appropriate plan?',
      options: [
        'Arterial switch operation at about 6 months of age',
        'Atrial switch (Senning) operation at 1 year',
        'Observation until the baby weighs 5 kg, then arterial switch',
        'Prostaglandin E1 infusion and balloon atrial septostomy, then arterial switch within the first 2–3 weeks',
        'Blalock–Taussig shunt followed by repair at 2 years',
      ],
      correctAnswer: 3,
      explanation: 'In transposition with intact septum, survival depends on mixing through the duct and foramen ovale. Prostaglandin keeps the duct open and balloon septostomy improves atrial mixing. The arterial switch must be done within the first weeks, before the left ventricle, which pumps to the low-resistance pulmonary circulation, loses the muscle mass needed to support the systemic circulation. Delaying for months loses this window. Atrial switch is an older operation with poorer long-term results, and a shunt does not address the mixing problem.',
    },
    {
      id: 'q10',
      question: 'A 5-month-old girl with tetralogy of Fallot has resting oxygen saturation of 82% and has had two brief hypercyanotic spells that resolved with knee-chest positioning. Echocardiography shows good-sized branch pulmonary arteries and normal coronary anatomy. She is gaining weight. What is the most appropriate management?',
      options: [
        'Propranolol and repair at school age',
        'Elective complete intracardiac repair now',
        'Blalock–Taussig shunt now and complete repair at 5 years',
        'Indefinite propranolol, with surgery only if spells become daily',
        'Balloon pulmonary valvotomy as definitive treatment',
      ],
      correctAnswer: 1,
      explanation: 'Elective complete repair of tetralogy (VSD closure and relief of right ventricular outflow obstruction on bypass) is usually done at about 3–6 months, and spells are an indication not to delay. Good branch pulmonary arteries make primary repair suitable. Waiting until school age exposes the child to spells, hypoxic damage and RV hypertrophy. A shunt is reserved for infants unsuitable for early repair. Propranolol is a temporary measure, and balloon valvotomy does not close the VSD.',
    },
    {
      id: 'q11',
      question: 'A 52-year-old hypertensive man presents with sudden tearing chest pain radiating to the back. Blood pressure is 180/100 mmHg in the right arm and 140/85 mmHg in the left. An early diastolic murmur is heard. CT angiography shows an intimal flap beginning in the ascending aorta and extending into the arch. What is the definitive treatment?',
      options: [
        'Intravenous beta-blocker and blood pressure control as definitive management',
        'Emergency surgical replacement of the ascending aorta',
        'Thoracic endovascular stent graft in the descending aorta',
        'Elective aortic surgery after six weeks of medical therapy',
        'Thrombolysis for presumed myocardial ischaemia',
      ],
      correctAnswer: 1,
      explanation: 'Dissection involving the ascending aorta is Stanford type A (DeBakey type I here) and needs emergency surgical replacement of the ascending aorta because of the high early risk of rupture into the pericardium, acute aortic regurgitation and coronary occlusion. Beta-blockade and blood pressure control are essential while preparing for surgery but are not definitive in type A disease. Endovascular grafting is used for complicated type B dissection. Delaying is dangerous, and thrombolysis can be fatal.',
    },
    {
      id: 'q12',
      question: 'A 60-year-old woman has an incidental finding on CT of a dilated ascending aorta measuring 46 mm. Her aortic valve is tricuspid and functions normally. She has no family history of dissection and no connective tissue disorder. A scan two years ago showed 45 mm. What is the most appropriate management?',
      options: [
        'Urgent ascending aortic replacement',
        'Elective replacement, because the diameter exceeds 45 mm',
        'Endovascular stent graft of the ascending aorta',
        'Beta-blocker and discharge without further imaging',
        'Blood pressure control and imaging surveillance, with surgery if the diameter reaches about 55 mm or grows rapidly',
      ],
      correctAnswer: 4,
      explanation: 'For a tricuspid valve without heritable aortopathy, elective ascending aortic replacement is recommended at about 55 mm, or earlier with rapid growth. Growth of 1 mm in two years is slow. The 45 mm threshold applies when the patient is already having aortic valve surgery, and 50 mm applies in Marfan syndrome or with risk factors. Endovascular grafting of the ascending aorta is not standard treatment. Stopping surveillance is wrong because she still needs follow-up and blood pressure control.',
    },
    {
      id: 'q13',
      question: 'A 26-year-old man has severe symptomatic rheumatic mitral regurgitation with thickened, retracted leaflets that the surgeon judges cannot be repaired durably. He lives in a town with a reliable INR clinic, understands anticoagulation and is committed to follow-up. Which prosthesis and anticoagulation plan is most appropriate?',
      options: [
        'Mechanical mitral prosthesis with lifelong warfarin',
        'Bioprosthetic mitral valve to avoid anticoagulation',
        'Mechanical mitral prosthesis with apixaban',
        'Mechanical mitral prosthesis with aspirin alone',
        'Postpone surgery until his ejection fraction falls below 50%',
      ],
      correctAnswer: 0,
      explanation: 'In a young patient who can be anticoagulated reliably, a mechanical valve offers lifelong durability, whereas a bioprosthesis would degenerate rapidly at his age and lead to a high-risk reoperation. Mechanical valves require warfarin; direct oral anticoagulants such as apixaban or dabigatran are contraindicated after trials showed harm, and aspirin alone does not prevent valve thrombosis. Symptomatic severe mitral regurgitation is already an indication for surgery, and waiting for LV dysfunction worsens the outcome.',
    },
    {
      id: 'q14',
      question: 'A 48-year-old man has severe primary mitral regurgitation due to a flail posterior leaflet from chordal rupture. He denies symptoms and is in sinus rhythm. Echocardiography shows LV ejection fraction 58% and LV end-systolic diameter 45 mm, with a repairable valve. What is the most appropriate management?',
      options: [
        'Yearly echocardiography and intervention when symptoms develop',
        'An ACE inhibitor to reduce the regurgitant volume, with review in a year',
        'Mitral valve repair',
        'Mitral valve replacement with a bioprosthesis',
        'Transcatheter edge-to-edge repair as first-line treatment',
      ],
      correctAnswer: 2,
      explanation: 'Asymptomatic severe primary mitral regurgitation with an ejection fraction of 60% or less or an end-systolic diameter of 40 mm or more indicates early LV dysfunction and is an indication for surgery. A flail posterior leaflet is highly repairable, and repair is preferred to replacement because it preserves LV function and avoids a prosthesis. Waiting for symptoms risks irreversible damage. Vasodilators do not alter the natural history of primary MR. Transcatheter repair is reserved for patients at high surgical risk.',
    },
    {
      id: 'q15',
      question: 'A 45-year-old man has known severe chronic aortic regurgitation from a bicuspid valve. He plays football weekly without symptoms. Serial echocardiography shows that his LV ejection fraction has fallen to 45% and the LV end-systolic diameter is 53 mm. The ascending aorta measures 42 mm. What is the most appropriate management?',
      options: [
        'Continue annual echocardiography because he has no symptoms',
        'Start a vasodilator to delay surgery',
        'Exercise testing before any decision',
        'Aortic valve replacement',
        'Transcatheter aortic valve implantation',
      ],
      correctAnswer: 3,
      explanation: 'In asymptomatic severe aortic regurgitation, an ejection fraction of 50% or less, or an end-systolic diameter above 50 mm, signals LV decompensation and is an indication for valve surgery under both ESC and ACC/AHA guidelines. Continued surveillance risks irreversible LV damage. Vasodilators may help patients unfit for surgery but should not delay operation. Exercise testing adds nothing when objective LV criteria are already met. TAVI is not standard for pure regurgitation because there is no calcium to anchor the valve.',
    },
    {
      id: 'q16',
      question: 'A 70-year-old woman is listed for CABG because of left main stem disease. Preoperative echocardiography shows a calcified aortic valve with peak velocity 3.5 m/s, mean gradient 30 mmHg and valve area 1.2 cm². She has no symptoms attributable to the valve. What is the most appropriate operative plan?',
      options: [
        'CABG alone, with echocardiographic follow-up of the valve',
        'Left main PCI now and TAVI when the stenosis becomes severe',
        'TAVI first, then CABG at a second operation',
        'Aortic valve replacement alone, with no coronary grafting',
        'CABG with concomitant aortic valve replacement',
      ],
      correctAnswer: 4,
      explanation: 'Moderate aortic stenosis tends to progress, and a second sternotomy for AVR after CABG carries higher risk, particularly with patent grafts. Guidelines therefore advise considering aortic valve replacement at the time of CABG or other cardiac surgery for moderate stenosis. CABG alone leaves a progressive lesion. Switching to PCI and later TAVI ignores that left main disease in a fit patient favours surgery. A staged approach adds risk, and AVR alone would leave the left main disease untreated.',
    },
    {
      id: 'q17',
      question: 'A 35-year-old woman is having mitral valve replacement for severe rheumatic mitral stenosis with pulmonary hypertension. Preoperative echocardiography shows moderate tricuspid regurgitation with a tricuspid annular diameter of 44 mm. How should the tricuspid valve be managed?',
      options: [
        'Leave the tricuspid valve alone, because the regurgitation will resolve after the mitral operation',
        'Tricuspid valve replacement at the same operation',
        'Planned percutaneous tricuspid repair a year after surgery',
        'Tricuspid ring annuloplasty at the same operation',
        'Diuretic therapy alone after surgery',
      ],
      correctAnswer: 3,
      explanation: 'Secondary tricuspid regurgitation with annular dilatation of 40 mm or more often progresses after left-sided valve surgery, and isolated tricuspid reoperation later carries high risk. Guidelines therefore recommend considering concomitant tricuspid repair, usually ring annuloplasty, when the annulus is dilated even if regurgitation is only moderate. Assuming regurgitation will resolve is a common error. Replacement is reserved for valves that cannot be repaired. Deferred transcatheter repair and diuretics alone leave the annulus to dilate further.',
    },
    {
      id: 'q18',
      question: 'An 84-year-old woman with severe symptomatic aortic stenosis (mean gradient 48 mmHg) is breathless on minimal exertion. She has chronic lung disease, needs help with dressing and walks slowly with a stick. Her STS predicted mortality for surgery is 9%. CT shows good femoral arteries. What is the most appropriate treatment?',
      options: [
        'Transfemoral TAVI after Heart Team assessment',
        'Surgical aortic valve replacement',
        'Medical therapy alone, because she is too old for any intervention',
        'Balloon aortic valvuloplasty as definitive treatment',
        'Ross procedure',
      ],
      correctAnswer: 0,
      explanation: 'An elderly, frail patient at high surgical risk with severe symptomatic aortic stenosis and suitable transfemoral access is best treated with TAVI, which avoids sternotomy and bypass and has outcomes at least comparable to surgery in high-risk patients. Surgical AVR carries considerable risk here. Age alone is not a contraindication and medical therapy does not change prognosis. Balloon valvuloplasty is only a temporary bridge, and the Ross procedure is for young patients in specialist centres.',
    },
    {
      id: 'q19',
      question: 'Five hours after uncomplicated CABG, a 63-year-old man on the cardiac ICU becomes hypotensive with rising inotrope needs. His chest drains, which had drained 150 mL per hour, have drained nothing for the past hour. His CVP has risen from 8 to 18 mmHg and urine output has fallen. What is the most appropriate action?',
      options: [
        'A fluid bolus and increased inotrope dose',
        'Urgent surgical re-exploration for suspected tamponade',
        'Protamine and fresh frozen plasma, then review in an hour',
        'A chest radiograph and review on the morning ward round',
        'Milking the drains and continuing observation',
      ],
      correctAnswer: 1,
      explanation: 'A sudden stop in drain output with rising CVP, hypotension, falling urine output and increasing inotrope requirements is the classic picture of tamponade from clotted blood around the heart. Management is urgent re-exploration, with emergency resternotomy on the unit if the patient arrests. Fluids and inotropes only buy minutes. Correcting coagulation is part of managing bleeding but will not decompress clot. Delaying for imaging or observation risks cardiac arrest, and milking drains rarely relieves established tamponade.',
    },
    {
      id: 'q20',
      question: 'On the third day after aortic valve replacement with a bioprosthesis, a 66-year-old woman develops palpitations. The ECG shows atrial fibrillation at 135 per minute. Blood pressure is 118/72 mmHg and she is not breathless. Serum potassium is 3.3 mmol/L. What is the most appropriate initial management?',
      options: [
        'Immediate synchronised DC cardioversion',
        'No treatment, because post-operative atrial fibrillation always resolves',
        'Correct potassium and magnesium and control the rate with a beta-blocker, adding amiodarone if needed',
        'Intravenous digoxin as the sole first-line agent',
        'Start warfarin today for every patient with post-operative atrial fibrillation',
      ],
      correctAnswer: 2,
      explanation: 'Post-operative atrial fibrillation is common and usually transient. In a haemodynamically stable patient, first correct electrolytes and control the rate, usually with a beta-blocker, with amiodarone for rhythm control. Anticoagulation is considered if it persists beyond about 48 hours, balancing bleeding risk. DC cardioversion is for haemodynamic instability. Ignoring it risks persistent AF and embolism. Digoxin is less effective in the high-adrenergic post-operative state, and immediate warfarin for every case adds bleeding risk without clear benefit.',
    },
    {
      id: 'q21',
      question: 'Twelve days after CABG with bilateral internal mammary artery grafts, an obese diabetic woman has fever, a clicking unstable sternum and purulent discharge from the lower sternotomy wound. CT shows a retrosternal fluid collection. What is the most appropriate management?',
      options: [
        'Surgical debridement, cultures, intravenous antibiotics, then delayed closure with rewiring or a muscle flap',
        'Oral antibiotics and outpatient wound review',
        'Daily dressings of the wound alone',
        'Immediate rewiring of the sternum without debridement',
        'Observation until the fever settles',
      ],
      correctAnswer: 0,
      explanation: 'This is deep sternal wound infection with mediastinitis. Treatment is prompt radical debridement of infected tissue and wire, culture-directed intravenous antibiotics, often negative pressure wound therapy, and reconstruction with rewiring or a vascularised flap such as pectoralis major or omentum. Obesity, diabetes and bilateral mammary harvest are classic risk factors. Oral antibiotics and dressings do not drain a retrosternal collection. Rewiring without debridement traps infection, and observation allows sepsis to progress.',
    },
    {
      id: 'q22',
      question: 'A 40-year-old woman has a six-month history of breathlessness, weight loss and episodes of light-headedness when she lies on her left side. ESR is raised. Echocardiography shows a 5 cm mobile, pedunculated mass in the left atrium attached to the interatrial septum near the fossa ovalis, prolapsing through the mitral valve in diastole. What is the most appropriate management?',
      options: [
        'Therapeutic anticoagulation and repeat echocardiography in 3 months',
        'Percutaneous catheter biopsy before deciding on treatment',
        'Prompt surgical excision on cardiopulmonary bypass',
        'Systemic chemotherapy',
        'Serial echocardiography and excision only if the mass enlarges',
      ],
      correctAnswer: 2,
      explanation: 'The picture is typical of left atrial myxoma: obstruction varying with posture, constitutional features and a septal stalk. Because embolism and sudden obstruction are unpredictable, prompt surgical excision on bypass, including the septal attachment, is indicated once the diagnosis is made. Anticoagulation does not treat a tumour, and the mass is not a thrombus. Catheter biopsy risks embolism and is unnecessary. Myxoma is benign, so chemotherapy has no role, and surveillance exposes her to stroke or sudden death.',
    },
    {
      id: 'q23',
      question: 'Five days after an anterior myocardial infarction treated late, a 65-year-old man develops worsening breathlessness and hypotension. A new harsh pansystolic murmur with a thrill is heard at the left sternal edge. Echocardiography shows an apical ventricular septal defect with a large left-to-right shunt. He needs escalating inotropes. What is the most appropriate management?',
      options: [
        'Medical therapy for 4–6 weeks to allow the infarct to mature before repair',
        'Thrombolysis to reopen the infarct-related artery',
        'PCI of the LAD as the only intervention',
        'Diuretics and early discharge with outpatient follow-up',
        'Intra-aortic balloon pump support and emergency surgical repair',
      ],
      correctAnswer: 4,
      explanation: 'Post-infarction ventricular septal rupture with cardiogenic shock has a very high mortality with medical treatment alone. The patient should be supported, for example with an intra-aortic balloon pump, and taken for emergency surgical closure, often with grafting. Delaying repair for the infarct to mature is debated only in stable patients and is not appropriate in shock. Thrombolysis and PCI do not close the defect, and discharge would be fatal.',
    },
    {
      id: 'q24',
      question: 'A 14-year-old boy has just had mitral valve repair for rheumatic mitral regurgitation. He weighs 45 kg. His mother asks whether he still needs the monthly penicillin injections he had before surgery. What is the most appropriate advice?',
      options: [
        'Stop prophylaxis, because the valve has been repaired',
        'Oral amoxicillin only before dental treatment, instead of regular prophylaxis',
        'Benzathine benzylpenicillin 600,000 units intramuscularly once a year',
        'Continue benzathine benzylpenicillin 1.2 million units intramuscularly every 3–4 weeks long term',
        'Continue injections for 5 years after surgery and then stop',
      ],
      correctAnswer: 3,
      explanation: 'Surgery does not prevent recurrent rheumatic fever, which can damage the repaired valve and the other valves. Secondary prophylaxis with benzathine benzylpenicillin 1.2 million units intramuscularly every 3–4 weeks (he weighs over 30 kg) should continue long term, usually until at least age 40 or for life after valve surgery. Dental antibiotic prophylaxis addresses endocarditis risk, not rheumatic fever. A yearly injection gives no protection, and five years is too short for severe disease.',
    },
    {
      id: 'q25',
      question: 'A 58-year-old man has angina on walking 200 metres despite aspirin, a statin, a beta-blocker and a long-acting nitrate. An exercise ECG shows 2 mm ST depression at a low workload with a fall in blood pressure. Echocardiography shows normal LV function and valves. Which investigation is most appropriate to decide whether he needs CABG?',
      options: [
        'A repeat resting 12-lead ECG',
        'Invasive coronary angiography, with pressure-wire assessment of intermediate lesions',
        'A chest radiograph',
        'Transoesophageal echocardiography',
        'A repeat exercise test in 6 months',
      ],
      correctAnswer: 1,
      explanation: 'Refractory angina and a high-risk exercise test (early ST depression with a fall in blood pressure, suggesting left main or three-vessel disease) call for coronary angiography to define the anatomy that determines revascularisation and the choice between CABG and PCI. Fractional flow reserve clarifies intermediate lesions. A resting ECG and chest radiograph cannot show coronary anatomy. Transoesophageal echo assesses valves, which are normal. Repeating the exercise test in six months delays treatment in a high-risk patient.',
    },
  ],
};

export default article;
