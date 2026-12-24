import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Abdominal Aortic Aneurysm: Screening, Surveillance and Repair`,

  overview: `A 71-year-old retired civil servant is brought to the Emergency Department at UNTH at night with sudden severe left loin pain radiating to the groin. He is sweating, his pulse is 118 per minute and his blood pressure is 88/50 mmHg. The admitting doctor, noting haematuria on dipstick, writes "left ureteric colic" and prescribes intramuscular diclofenac. Two hours later the patient collapses. A bedside ultrasound scan, done only after the collapse, shows a 7 cm abdominal aortic aneurysm with a large retroperitoneal haematoma.

In the same month the vascular clinic sees a 68-year-old man referred by a physician who felt a pulsatile mass while examining him for hypertension, and a 74-year-old woman in whom a 4.6 cm aneurysm was reported incidentally on an abdominal ultrasound scan requested for gallstones. These three patients illustrate the whole subject: an abdominal aortic aneurysm (AAA) is usually silent, sometimes found by chance, occasionally found by deliberate screening, and too often discovered only when it ruptures, when most patients die.

**Abdominal aortic aneurysm** is a permanent, localised dilatation of the abdominal aorta. It is predominantly a disease of older men who smoke, and in high-income countries it has been the subject of some of the best randomised evidence in surgery: trials of screening, of when to operate and of open versus endovascular repair. In Nigeria and much of sub-Saharan Africa degenerative AAA has historically been regarded as uncommon, but the population is ageing, smoking and hypertension are widespread, and imaging is more available than before, so more aneurysms are being found. Infective and inflammatory aneurysms, which are relatively more prominent in African practice, add further diagnostic challenges.

The management of AAA rests on a simple balance. The risk of rupture rises steeply with diameter, while the risk of repair depends on the patient's fitness, the anatomy of the aneurysm and the skill and resources of the team. Small aneurysms are watched; large ones are repaired if the patient is fit; ruptured ones are a surgical emergency in which minutes and the right decisions matter.

This lecture covers the definitions and classification of AAA, its epidemiology, the surgical anatomy of the abdominal aorta, pathogenesis and natural history, clinical features, imaging, screening and surveillance, medical therapy, the indications for and the techniques of open and endovascular repair, the recognition and management of rupture, complications and prognosis, special groups, and the realities of practice in a resource-limited setting such as ours. The core material is pitched at the final MBBS examination; the operative detail, trial evidence and decision-making are aimed at senior residents preparing for the WACS and NPMCN Part II examinations.`,

  learningObjectives: [
    `Define abdominal aortic aneurysm and classify aneurysms by morphology, location relative to the renal arteries and aetiology.`,
    `Describe the epidemiology, risk factors, pathogenesis and natural history of AAA, including the relationship between diameter, growth and rupture risk.`,
    `Explain the evidence for screening and the surveillance intervals used for small aneurysms, and outline medical therapy and risk factor modification.`,
    `State the indications for elective repair and compare open repair with endovascular aneurysm repair (EVAR), citing the landmark randomised trials.`,
    `Outline the operative principles of open infrarenal aneurysm repair and the anatomical requirements, technique and surveillance of EVAR, including endoleak classification.`,
    `Recognise ruptured AAA promptly, distinguish it from its common mimics and manage it using a structured algorithm with permissive hypotension and rapid aortic control.`,
    `Describe the early and late complications of aortic repair and their prevention and management.`,
    `Adapt the assessment and management of AAA to special groups and to a resource-limited setting in Nigeria.`,
  ],

  sections: [
    {
      title: `Definitions, Terminology and Classification`,
      content: `An **aneurysm** is a permanent, localised dilatation of an artery to at least 1.5 times its expected normal diameter. A **true aneurysm** involves all three layers of the arterial wall (intima, media and adventitia), although in a large aneurysm these layers are thinned and disorganised. A **false aneurysm** (pseudoaneurysm) is a contained haematoma in communication with the arterial lumen, bounded not by the arterial wall but by compressed surrounding tissue and fibrous reaction; it typically follows trauma, arterial puncture, infection or a leaking anastomosis.

For the infrarenal abdominal aorta, whose normal diameter in adults is roughly 1.5–2.4 cm (larger in men and in taller people), the working definition of **AAA is a maximum diameter of 3.0 cm or more**. This simple threshold is used by screening programmes and by the major guidelines because it lies well above the normal range in most adults. Some authors use the alternative definition of a diameter more than 50% greater than the adjacent normal aorta, which is useful in small people and in women.

**Ectasia** describes diffuse dilatation of less than 50% above normal, and **arteriomegaly** describes diffuse enlargement of several arterial segments; neither is an aneurysm in the strict sense, although patients with arteriomegaly often develop aneurysms.

Aneurysms are classified by shape, by their relationship to the renal and visceral arteries, and by cause. Each classification has a practical purpose: shape hints at aetiology, extent determines operative approach and endovascular options, and cause determines medical treatment and the choice of graft.`,
      subsections: [
        {
          title: `Key terms used in aortic practice`,
          content: `| Term | Meaning | Why it matters |
|---|---|---|
| Fusiform aneurysm | Symmetrical, circumferential dilatation | The usual shape of degenerative AAA |
| Saccular aneurysm | Eccentric outpouching of part of the wall | Suspect infection or penetrating ulcer; repair at smaller size |
| Aneurysm neck | Normal aorta between the renal arteries and the sac | Its length, diameter and angle decide whether EVAR is possible |
| Intraluminal thrombus | Laminated clot lining the sac | Narrows the flow lumen; may embolise; does not protect against rupture |
| Contained rupture | Bleeding limited by the retroperitoneum | Patient may be haemodynamically stable for hours |
| Free rupture | Bleeding into the peritoneal cavity | Usually rapidly fatal |
| Symptomatic AAA | Intact aneurysm causing pain or tenderness | Treated urgently, as a rupture may be imminent |
| Endoleak | Persistent flow in the sac outside an endograft | The defining complication of EVAR |`,
        },
        {
          title: `Normal aortic dimensions`,
          content: `The aorta tapers from about 3 cm at the root to about 2 cm at the bifurcation. Diameter increases with age, male sex and body surface area. Because the threshold of 3.0 cm is a fixed number, it slightly overdiagnoses aneurysm in large men and underdiagnoses it in small women, which is one reason why some guidelines suggest a lower repair threshold in women.

Diameter must be measured in a standard way. On ultrasound the **anteroposterior diameter** is measured perpendicular to the long axis of the aorta; the UK screening programme measures from inner wall to inner wall, while many other centres measure outer to outer, which gives values a few millimetres larger. On CT the maximum diameter should be measured perpendicular to the centreline of flow, because an axial slice through a tortuous aorta cuts it obliquely and exaggerates the diameter. Any surveillance programme must use the same method each time so that growth can be judged reliably.`,
        },
        {
          title: `Classification by extent`,
          content: `| Type | Definition | Implication for repair |
|---|---|---|
| Infrarenal | Neck of normal aorta (usually at least 10 mm) below the lowest renal artery | Infrarenal clamp at open repair; standard EVAR if neck suitable |
| Juxtarenal | Aneurysm reaches the renal arteries without involving them; no adequate neck | Suprarenal clamp; fenestrated EVAR |
| Pararenal | Renal arteries arise from the aneurysm | Renal artery reconstruction or fenestrated/branched graft |
| Suprarenal | Extends above the renal arteries to involve visceral segment | Visceral reconstruction; specialist centre |
| Thoracoabdominal | Extends from the thoracic into the abdominal aorta | Crawford classification types I–V; thoracoabdominal approach |

The **Crawford classification** of thoracoabdominal aneurysms (with the Safi modification adding type V) is examined at Part II level: type I from the left subclavian to above the renal arteries, type II from the left subclavian to below the renal arteries (the most extensive and the highest risk of paraplegia), type III from the mid-descending thoracic aorta into the abdomen, type IV confined mainly to the abdominal aorta from the diaphragm downwards, and type V from the mid-descending thoracic aorta to just above the renal arteries.`,
        },
        {
          title: `Classification by aetiology`,
          content: `| Category | Examples | Clues |
|---|---|---|
| Degenerative | Typical AAA of older male smokers | Fusiform, infrarenal, calcified wall, mural thrombus |
| Inflammatory | Thick inflammatory rind; some IgG4-related | Back pain, weight loss, raised ESR or CRP, ureteric obstruction |
| Infective (mycotic) | Salmonella, Staphylococcus aureus, streptococci, tuberculosis, syphilis | Fever, saccular shape, rapid growth, periaortic gas or fluid |
| Connective tissue disorders | Marfan, vascular Ehlers–Danlos, Loeys–Dietz | Young patient, family history, other aneurysms |
| Arteritis | Takayasu arteritis, giant cell arteritis, Behçet disease | Young woman with absent pulses (Takayasu); stenoses alongside dilatation |
| Post-dissection | Chronic aortic dissection with false lumen dilatation | History of dissection, intimal flap on CT |
| Traumatic pseudoaneurysm | Blunt or penetrating trauma, iatrogenic | History of injury or catheterisation |
| HIV-associated | Young adults in sub-Saharan Africa | Multiple saccular aneurysms in unusual sites |

The term "mycotic" was coined by Osler for aneurysms caused by septic emboli in endocarditis, whose shape resembled a fungal growth; it now refers to any infected aneurysm, and fungi are a rare cause.`,
        },
        {
          title: `Inflammatory aneurysms`,
          content: `Inflammatory AAA accounts for about 5–10% of abdominal aneurysms. The aneurysm is surrounded by a thick, white, shiny fibrotic rind that encases the duodenum, the left renal vein, the inferior vena cava and often the ureters, producing **hydronephrosis**. Patients are typically male smokers, often present with back or abdominal pain, weight loss and a raised ESR, and the rind gives a characteristic "mantle" of soft tissue enhancing on contrast CT. Characteristically the rind **spares the posterior wall** of the aorta, and the fibrosis draws the ureters **medially**, the opposite of the lateral displacement caused by a retroperitoneal mass. A proportion belong to the spectrum of **IgG4-related disease**.

Rupture risk is probably similar to, or slightly lower than, that of degenerative aneurysms of the same size, so the same diameter thresholds for repair are used. Open repair is more difficult because the duodenum and vena cava are welded to the sac; the safe principle is to avoid dissecting the rind, approaching the neck above it (or by a left retroperitoneal route) and leaving the duodenum attached to the sac. EVAR avoids that dissection and is attractive when anatomy is suitable. The fibrosis often regresses after repair, though ureteric obstruction may need stenting, and corticosteroids are sometimes used, especially for IgG4-related disease.`,
        },
        {
          title: `Infective (mycotic) aneurysms`,
          content: `Infective aneurysms arise from bacteraemic seeding of a damaged or atherosclerotic wall, from contiguous spread (for example from a psoas abscess or vertebral osteomyelitis), from septic emboli in endocarditis or from infection of a traumatic pseudoaneurysm. **Salmonella** species have a recognised affinity for atherosclerotic aortas, and in Nigeria, where non-typhoidal and typhoidal salmonellosis are common, they deserve particular attention; **Staphylococcus aureus** is the other leading organism. Tuberculous aortitis usually follows contiguous spread from adjacent nodes or spine, and tertiary syphilis classically affects the thoracic aorta.

Features include fever, pain, raised inflammatory markers, positive blood cultures (often negative after prior antibiotics), a saccular or lobulated aneurysm, periaortic soft tissue, fluid or gas on CT and rapid growth between scans. Rupture risk is high and does not follow diameter thresholds. Treatment combines prolonged antibiotics with surgical control, classically by excision, debridement and **extra-anatomic bypass** (axillobifemoral grafting) or by **in situ reconstruction** with a rifampicin-bonded or silver graft, cryopreserved allograft or autologous femoral vein. EVAR may be used as a bridge or in unfit patients, with lifelong antibiotics in some cases.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `AAA is predominantly a disease of men over 65 years. Older screening studies in Europe, North America and Australia found aneurysms of 3.0 cm or more in roughly 4–8% of men aged 65 and over. In recent years the prevalence in screened populations has fallen markedly, to around 1% of 65-year-old men in the UK national programme, a fall attributed largely to the decline in smoking. Women are affected about four to six times less often than men and develop aneurysms about a decade later, but when they do, their aneurysms rupture at smaller diameters.

Ruptured AAA remains an important cause of sudden death in older men. Many patients with rupture die before reaching hospital, and of those who reach hospital a substantial proportion die despite surgery; overall mortality from rupture is commonly quoted at around 80% or more. This is the central reason for detecting aneurysms before they rupture.`,
      subsections: [
        {
          title: `AAA in Nigeria and sub-Saharan Africa`,
          content: `Reliable population data on AAA prevalence in Nigeria do not exist. No national screening programme has been run, and the published Nigerian and West African experience consists largely of case reports and small hospital series. These describe patients who often present late, with large or ruptured aneurysms, and in whom infective (mycotic), syphilitic, tuberculous and arteritic causes feature more prominently than in Western series.

Studies in the United States have consistently found that degenerative AAA is less common in Black than in White individuals, even after adjusting for smoking, and this has sometimes been extrapolated to Africa. That extrapolation should be made cautiously. The low reported frequency in Nigeria probably reflects a mixture of true lower prevalence, a younger population, limited imaging, deaths from rupture certified without autopsy as "sudden death" or "stroke", and under-reporting. As life expectancy rises and smoking, hypertension and dyslipidaemia become more common in urban Nigeria, clinicians should expect to see more degenerative aneurysms.

In parts of sub-Saharan Africa, notably South Africa, **HIV-associated aneurysms** have been described in young adults. They are often multiple, saccular and in unusual sites, and the vessel wall shows a leucocytoclastic vasculitis of the vasa vasorum. **Takayasu arteritis**, more common in young women, can also produce aortic aneurysms alongside stenoses.`,
        },
        {
          title: `Risk factors`,
          content: `| Factor | Effect | Comment |
|---|---|---|
| Smoking | Strongest modifiable risk factor | Risk rises with pack-years; also speeds growth and increases rupture risk |
| Male sex | Several-fold higher prevalence | Women rupture at smaller diameters |
| Age | Prevalence rises steeply after 60 years | Most elective repairs are between 65 and 80 years |
| Family history | First-degree relative with AAA raises risk several-fold | Screen siblings and children of affected patients from about 50 years |
| Hypertension | Modest association | Control slows progression of associated cardiovascular disease |
| Atherosclerotic disease | Coronary, carotid and peripheral arterial disease are associated | Coexisting coronary disease drives perioperative risk |
| Other aneurysms | Popliteal, femoral and iliac aneurysms | Examine the popliteal fossae in every AAA patient |
| COPD | Associated, partly through smoking | Increases growth rate and operative risk |
| Connective tissue disease | Marfan, vascular Ehlers–Danlos, Loeys–Dietz | Younger patients; aneurysms at multiple sites |
| Diabetes mellitus | Negative association | Diabetics have fewer aneurysms and slower growth; the reason is unclear |
| Black ethnicity | Negative association in US data | Should not be used to dismiss a pulsatile mass |

The negative association with diabetes is a favourite examination point. It is consistent across many cohorts and is thought to relate to glycation and cross-linking of matrix proteins, which may make the wall more resistant to degradation.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Abdominal Aorta`,
      content: `The abdominal aorta begins at the aortic hiatus of the diaphragm, at the level of the twelfth thoracic vertebra, and descends on the bodies of the lumbar vertebrae, slightly to the left of the midline, to divide into the common iliac arteries at the level of the fourth lumbar vertebra. On the anterior abdominal wall the bifurcation corresponds roughly to the level of the umbilicus, which is why an aortic aneurysm is felt as a pulsatile mass in the epigastrium and above the umbilicus, and why a pulsation that extends well below the umbilicus suggests iliac involvement.

About 90% of degenerative abdominal aneurysms are **infrarenal**: they begin below the renal arteries and often extend to the aortic bifurcation and into the common iliac arteries. The segment of normal aorta between the lowest renal artery and the start of the sac is the **neck**, and it is the key anatomical feature for planning both open and endovascular repair.`,
      subsections: [
        {
          title: `Branches and their surgical importance`,
          content: `| Branch | Level | Relevance to aneurysm surgery |
|---|---|---|
| Inferior phrenic arteries | T12 | Rarely relevant |
| Coeliac trunk | T12 | Supracoeliac clamping in rupture lies just above it |
| Superior mesenteric artery | L1 | Must be preserved; its patency protects the colon via the marginal artery |
| Renal arteries | L1–L2 | Define infrarenal, juxtarenal and suprarenal aneurysms |
| Gonadal arteries | L2 | Usually ligated without consequence |
| Lumbar arteries (four pairs) | L1–L4 | Backbleed into the opened sac; cause type II endoleak after EVAR |
| Inferior mesenteric artery | L3 | Often occluded by sac thrombus; may need reimplantation |
| Median sacral artery | Bifurcation | Backbleeds into the sac |
| Common iliac arteries | L4 | Frequently aneurysmal; determine distal landing zone |`,
        },
        {
          title: `Relations of the infrarenal aorta`,
          content: `Anteriorly the infrarenal aorta is covered by the posterior parietal peritoneum, the third and fourth parts of the duodenum, the root of the small bowel mesentery and the **left renal vein**, which crosses in front of the aorta just below the superior mesenteric artery to reach the inferior vena cava. The left renal vein is the anatomical marker of the neck during open repair; it may need to be mobilised, retracted or occasionally divided close to the cava (preserving its gonadal and adrenal tributaries for collateral drainage) to obtain a juxtarenal clamp. A few per cent of people (estimates vary between series) have a **retroaortic** or **circumaortic** left renal vein, which can be torn during posterior dissection, so the preoperative CT must be checked for it.

To the right lies the inferior vena cava, with which the aneurysm may become densely adherent, especially if inflammatory; a large aneurysm may erode into it, forming an aortocaval fistula. To the left lie the left sympathetic chain, the inferior mesenteric vein and the left ureter. The preaortic sympathetic plexus over the left side of the aorta and the origin of the left common iliac artery carries fibres essential for ejaculation, so dissection there must be kept to a minimum, particularly in young men. The ureters cross the iliac bifurcations and can be injured during distal dissection or caught in inflammatory fibrosis.

The third part of the duodenum lies directly on the aneurysm and is the usual site of an **aortoenteric fistula** after repair; closing the sac and retroperitoneum over the graft is intended to keep the graft away from the bowel.`,
        },
        {
          title: `The colonic circulation`,
          content: `The left colon and sigmoid depend on the inferior mesenteric artery, supplemented by collaterals from the superior mesenteric artery through the marginal artery of Drummond and the arc of Riolan, and from the internal iliac arteries through the middle and inferior rectal arteries. When an open repair ligates a patent inferior mesenteric artery, the colon survives only if these collaterals are adequate. Previous colectomy, an occluded superior mesenteric artery, bilateral internal iliac occlusion or prolonged hypotension during rupture all increase the risk of **ischaemic colitis**, one of the most lethal complications of aortic surgery. Preserving at least one internal iliac artery, and reimplanting a large, poorly backbleeding inferior mesenteric artery, are the practical defences.`,
        },
      ],
    },
    {
      title: `Pathogenesis and Natural History`,
      content: `Degenerative AAA is no longer regarded simply as "atherosclerotic". Atherosclerosis is usually present, but the defining process is a **destructive remodelling of the aortic media and adventitia** in which elastin and collagen are degraded faster than they are replaced. The infrarenal aorta is predisposed for several reasons: it has fewer elastic lamellae than the thoracic aorta, its media has relatively few vasa vasorum and depends more on diffusion from the lumen, and it is exposed to reflected pressure waves from the bifurcation and to the low, oscillating shear stress that favours inflammation.`,
      subsections: [
        {
          title: `Cellular and molecular mechanisms`,
          content: `- **Inflammation**: the aneurysm wall is infiltrated by macrophages, T and B lymphocytes, neutrophils and mast cells, mainly in the adventitia and outer media. These cells release cytokines and proteases.
- **Proteolysis**: matrix metalloproteinases, especially MMP-2 and MMP-9, together with cathepsins and plasmin, degrade elastin and collagen. Their natural inhibitors (tissue inhibitors of metalloproteinases) are relatively deficient.
- **Loss of smooth muscle cells**: medial vascular smooth muscle cells, which synthesise matrix, die by apoptosis, so the wall loses its capacity to repair itself.
- **Elastin loss then collagen failure**: early dilatation follows elastin degradation; rupture ultimately depends on failure of adventitial collagen, which bears most of the load in an established aneurysm.
- **Intraluminal thrombus**: the laminated thrombus is biologically active. It is a reservoir of neutrophil proteases and causes hypoxia of the underlying wall, which is thinner and more inflamed beneath thick thrombus.
- **Genetic susceptibility**: familial clustering and genome-wide association studies point to multiple susceptibility genes; smoking appears to act on this background.`,
        },
        {
          title: `Wall mechanics and Laplace's law`,
          content: `The **law of Laplace** states that wall tension in a cylinder is proportional to the transmural pressure multiplied by the radius. As an aneurysm enlarges, the tension in its wall rises; tension promotes further dilatation, which raises tension further. This positive feedback explains why growth accelerates as aneurysms enlarge and why rupture risk rises steeply rather than in a straight line with diameter.

Hypertension adds to wall stress, which is one reason for controlling blood pressure. Laplace's law is a simplification: real aneurysms are irregular, and finite element analysis of peak wall stress predicts rupture somewhat better than diameter alone, but diameter remains the practical clinical measure.`,
        },
        {
          title: `Growth and rupture risk`,
          content: `Small aneurysms of 3.0–3.9 cm grow on average by roughly 1–2 mm per year, and larger aneurysms faster, about 3–5 mm per year at 5 cm. Growth is faster in smokers and slower in diabetics. Individual growth is unpredictable, which is why surveillance relies on repeated measurement rather than prediction.

The commonly quoted estimates of annual rupture risk, summarised in the 2003 Society for Vascular Surgery guidance and still widely taught, are shown below. They come from older observational data and are approximate.

| Maximum diameter | Estimated annual rupture risk |
|---|---|
| Under 4.0 cm | Close to 0% |
| 4.0–4.9 cm | 0.5–5% |
| 5.0–5.9 cm | 3–15% |
| 6.0–6.9 cm | 10–20% |
| 7.0–7.9 cm | 20–40% |
| 8.0 cm or more | 30–50% |

Factors that increase rupture risk at a given diameter include **female sex** (about fourfold higher in meta-analysis of surveillance cohorts), **current smoking**, **hypertension**, **rapid expansion**, a **saccular** shape and a family history of rupture. In the small aneurysm trials the observed rupture rate of aneurysms under surveillance between 4.0 and 5.5 cm was about 1% per year, lower than the risk of elective repair at that time.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `Most aneurysms are **asymptomatic** and are found incidentally on imaging done for something else (ultrasound for gallstones or prostate, CT for back pain, renal or colonic disease), by a clinician who palpates the abdomen carefully, or by screening. A minority present with symptoms while intact, and many present for the first time with rupture.`,
      subsections: [
        {
          title: `Symptomatic intact aneurysm`,
          content: `Pain in the abdomen, back or flank attributable to an intact aneurysm, or **tenderness of the aneurysm on palpation**, defines a symptomatic AAA. It may signify rapid expansion, inflammation, infection or impending rupture, and it is an indication for urgent repair, ideally within 24 hours once CT has excluded rupture and the patient has been optimised. A symptomatic aneurysm is managed as an urgent case, not added to the end of an elective list.

Less common presentations include:
- **Distal embolism**: thrombus from the sac embolises to the feet, producing "blue toe syndrome" with palpable pedal pulses, livedo and painful digital ischaemia.
- **Acute aortic occlusion**: thrombosis of the aneurysm causes sudden bilateral leg ischaemia.
- **Compression**: early satiety or vomiting from duodenal compression, ureteric obstruction, or leg swelling from iliac vein or caval compression.
- **Vertebral erosion**: chronic back pain from erosion of lumbar vertebral bodies by a large aneurysm.
- **Aortocaval fistula**: high-output cardiac failure, a continuous machinery murmur over the abdomen, leg oedema and haematuria.
- **Primary aortoenteric fistula**: herald gastrointestinal bleeding followed by catastrophic haemorrhage.`,
        },
        {
          title: `Ruptured AAA`,
          content: `The classic triad is **abdominal or back pain, a pulsatile abdominal mass and hypotension**. The full triad is present in only about half of patients, and each component may be misleading: the pain is often in the loin or groin, the mass may be impalpable in an obese or distended abdomen, and early in a contained rupture the blood pressure may be normal.

Most ruptures are **retroperitoneal**, usually on the left posterolateral side. The retroperitoneal tissues tamponade the bleeding temporarily, allowing the patient to reach hospital; the period before free rupture into the peritoneal cavity varies from minutes to many hours. Anterior rupture into the peritoneum is usually rapidly fatal. Signs include pallor, sweating, tachycardia, hypotension, a tender pulsatile mass, flank or periumbilical bruising (Grey Turner and Cullen signs, late), groin or scrotal haematoma, and femoral neuropathy from compression by the haematoma.

Any patient over about 50 years who presents with sudden abdominal, back or loin pain and collapse, hypotension or syncope has a ruptured AAA until proven otherwise.`,
        },
        {
          title: `Examination of a patient with suspected AAA`,
          content: `Examine with the patient lying flat and the abdominal muscles relaxed. An aneurysm is felt as a mass in the epigastrium or umbilical region that is **expansile** (the fingers placed on either side of it are pushed apart) rather than merely transmitted, which pushes the fingers upwards in the same direction. The upper border can often be felt, whereas inability to get above the mass suggests extension towards the renal arteries; the lower border at or below the umbilicus suggests iliac involvement. Auscultate for bruits.

Palpation detects most large aneurysms in thin patients but misses many smaller ones and many in obese patients, so a negative examination does not exclude AAA. Palpation does not cause rupture.

The examination must include all peripheral pulses: **femoral and popliteal aneurysms** (easily felt as a prominent, wide popliteal pulse) coexist in a meaningful proportion of patients, and conversely a significant proportion of patients with popliteal aneurysms have an AAA. Look for signs of distal embolism, examine the cardiovascular and respiratory systems with operative fitness in mind, and look for features of connective tissue disease in younger patients.`,
        },
        {
          title: `Differential diagnosis of ruptured AAA`,
          content: `| Condition | Features that suggest it | How to separate it from rupture |
|---|---|---|
| Ureteric colic | Loin to groin pain, haematuria, restlessness | Older patient, shock or a pulsatile mass point to AAA; ultrasound the aorta first |
| Perforated peptic ulcer | Sudden epigastric pain, peritonitis, free gas | Erect chest film or CT shows free gas |
| Acute pancreatitis | Epigastric pain to back, vomiting, raised amylase or lipase | Amylase may also rise in AAA rupture; CT distinguishes |
| Acute myocardial infarction | Chest or epigastric pain, ECG changes | ECG changes can occur in rupture with hypotension; always check the aorta |
| Acute mesenteric ischaemia | Pain out of proportion to signs, atrial fibrillation | CT angiography |
| Diverticulitis or other sepsis | Fever, localised tenderness | CT |
| Spinal or musculoskeletal back pain | Mechanical pain | Haemodynamic instability is never musculoskeletal |
| Aortic dissection | Tearing chest and back pain, pulse deficits | CT angiography |
| Prostatism or urinary retention | Suprapubic mass | Catheterise and re-examine |

**Misdiagnosis as ureteric colic** is the classic and most dangerous error. A first presentation of "renal colic" in a man over 50 should prompt a bedside ultrasound of the aorta before analgesia and discharge.`,
        },
      ],
    },
    {
      title: `Investigations and Imaging`,
      content: `Imaging answers three questions: is there an aneurysm, how big is it, and (if repair is being considered) what is its anatomy? In the emergency setting the question is simpler: is there an aneurysm in this shocked patient with abdominal or back pain?`,
      subsections: [
        {
          title: `Ultrasound`,
          content: `**Abdominal ultrasound** is cheap, safe, portable, free of radiation and contrast, and highly sensitive and specific for detecting AAA and measuring its diameter when the aorta is visible. It is the standard tool for screening and for surveillance of small aneurysms. Its limitations are obesity and bowel gas, which obscure the aorta in a minority of patients, poor visualisation of the suprarenal aorta and iliac arteries, and poor sensitivity for detecting rupture.

**Point-of-care ultrasound** in the Emergency Department, performed by a trained emergency physician or surgeon in a minute or two, reliably shows whether an aneurysm is present. In a shocked patient with typical symptoms the finding of an aneurysm is enough to call the vascular team and go to theatre; the scan cannot reliably exclude rupture, because a retroperitoneal haematoma is often poorly seen. In a stable patient a normal-calibre aorta on a good scan effectively excludes ruptured AAA.`,
        },
        {
          title: `CT angiography`,
          content: `**Contrast-enhanced CT angiography** (CTA) with thin slices from the chest to the groins is the standard investigation for planning repair and for confirming rupture in a haemodynamically stable patient. Multiplanar and centreline reconstructions allow accurate measurement.

What to report on a planning CTA:
- Maximum aneurysm diameter, measured perpendicular to the centreline.
- Neck: length below the lowest renal artery, diameter, angulation, conical or reverse-tapered shape, and the amount of thrombus and calcium in it.
- Relationship to the renal, visceral and accessory renal arteries.
- Iliac arteries: aneurysm, occlusive disease, calcification, tortuosity and diameter of the external iliac and common femoral arteries for device access.
- Patency of the inferior mesenteric, superior mesenteric and internal iliac arteries.
- Venous anomalies: retroaortic or circumaortic left renal vein, left-sided or duplicated inferior vena cava, horseshoe kidney.
- Features of inflammation or infection: periaortic rind, fluid, gas, saccular shape.
- Signs of rupture: retroperitoneal haematoma, contrast extravasation, the "draped aorta" sign, and the hyperattenuating crescent sign of impending rupture.

Iodinated contrast is a concern in renal impairment, but in a patient with a symptomatic or ruptured aneurysm the scan should not be delayed for this reason. In elective cases, hydration with intravenous isotonic fluid and stopping metformin and nephrotoxins reduce the risk of contrast-associated kidney injury.`,
        },
        {
          title: `Other imaging and baseline tests`,
          content: `**MR angiography** avoids iodinated contrast and radiation and is an alternative in renal impairment, but it is slower, less available, poor at showing calcification, and unsuitable for unstable patients. **Plain abdominal radiographs** may show a curvilinear rim of calcification in the aneurysm wall, but a normal film does not exclude AAA. **Catheter angiography** is no longer used for diagnosis because it shows only the lumen, which may be normal in calibre within a thrombus-lined sac.

Baseline investigations for a patient being considered for repair:
- Full blood count, urea, electrolytes and creatinine with eGFR, liver function, glucose and HbA1c, lipid profile and coagulation screen.
- Blood group and cross-match: in elective open repair, typically 4–6 units with cell salvage if available; for rupture, activate the massive transfusion protocol.
- Twelve-lead ECG and echocardiography for ventricular function and valve disease.
- Chest radiograph and spirometry in smokers with respiratory symptoms.
- Assessment of functional capacity: the ability to climb two flights of stairs without stopping is a useful bedside measure; cardiopulmonary exercise testing, where available, gives an objective anaerobic threshold.
- Inflammatory markers and blood cultures where infection or inflammatory AAA is suspected; serology for syphilis and HIV in selected patients.`,
        },
      ],
    },
    {
      title: `Screening, Surveillance and Medical Therapy`,
      content: `Because most aneurysms are silent until they rupture and rupture is usually fatal, AAA meets the classic criteria for screening: it is an important health problem with a long preclinical phase, there is a simple, safe and acceptable test (ultrasound), and there is an effective treatment for detected disease. The question is whether screening saves lives at reasonable cost.`,
      subsections: [
        {
          title: `Evidence for screening`,
          content: `Four population-based randomised trials of ultrasound screening in older men were conducted in the UK (Chichester and the Multicentre Aneurysm Screening Study, MASS), Denmark (Viborg) and Australia (Western Australia). The largest, **MASS**, randomised about 67,800 men aged 65–74 years to an invitation to screening or no invitation. Screening significantly reduced aneurysm-related mortality, by roughly 40–50%, and with long-term follow-up a benefit in all-cause mortality emerged; screening was judged cost-effective. Meta-analysis of the trials confirmed a reduction in AAA-related mortality in men. There is no comparable trial evidence of benefit in women, in whom prevalence is low.

The harms of screening include anxiety, overdiagnosis of small aneurysms that would never have ruptured, and the operative mortality of repair. These are judged acceptable in men at 65 years, the age chosen by most programmes.`,
        },
        {
          title: `Screening recommendations`,
          content: `| Body | Recommendation |
|---|---|
| UK National AAA Screening Programme | Single ultrasound for all men in the year they turn 65; older men may self-refer |
| US Preventive Services Task Force (2019) | One-time screening of men aged 65–75 who have ever smoked; selective screening of men 65–75 who never smoked; recommends against routine screening of women who never smoked; evidence insufficient for women who have smoked |
| European Society for Vascular Surgery | Single ultrasound screening of men at 65 years; consider screening first-degree relatives of patients with AAA |
| Society for Vascular Surgery (2018) | Screen men and women aged 65–75 with a history of smoking, and first-degree relatives from 65 years |

Guidelines differ mainly on women and on non-smokers. In Nigeria there is no organised screening; the practical equivalents are **opportunistic screening** (adding a quick look at the aorta when an older male smoker or hypertensive patient has an abdominal ultrasound for another reason) and **targeted screening of first-degree relatives** of patients treated for AAA.`,
        },
        {
          title: `Surveillance of small aneurysms`,
          content: `Aneurysms below the repair threshold are kept under surveillance with ultrasound (or CT where ultrasound is inadequate), at intervals that shorten as the aneurysm enlarges.

| Diameter | UK programme interval | SVS 2018 suggested interval |
|---|---|---|
| 3.0–3.9 cm | Annually | Every 3 years |
| 4.0–4.4 cm | Annually | Every 12 months |
| 4.5–4.9 cm | Every 3 months | Every 12 months |
| 5.0–5.4 cm | Every 3 months | Every 6 months |
| 5.5 cm or more (men) | Refer for repair within weeks | Refer for repair |

The European guidelines take a similar approach with longer intervals for the smallest aneurysms. Any patient under surveillance must be told to present immediately with new abdominal or back pain, and should be referred to a vascular surgeon once the diameter reaches about 5.0 cm in men (earlier in women) so that fitness assessment and CT planning are done before the threshold is crossed.`,
        },
        {
          title: `Medical therapy and risk factor modification`,
          content: `No drug has been proven to slow aneurysm growth or prevent rupture. Patients with AAA, however, have a high risk of myocardial infarction and stroke, which are their commonest causes of death, so **cardiovascular risk reduction** is the main aim of medical therapy.

- **Smoking cessation**: the single most important intervention. Smoking increases growth rate and rupture risk; offer counselling and pharmacotherapy (nicotine replacement, bupropion or varenicline).
- **Statin**: a moderate- to high-intensity statin, for example atorvastatin 20–80 mg orally once daily, is recommended for all patients with AAA. Observational data associate statins with lower perioperative and long-term mortality.
- **Antiplatelet therapy**: low-dose aspirin 75 mg orally daily is reasonable for patients with coexisting atherosclerotic disease; guidelines differ on its use in isolated AAA.
- **Blood pressure control**: treat hypertension to guideline targets; no antihypertensive class has a proven specific effect on growth. Beta-blockers did not slow growth in trials, and in the AARDVARK trial perindopril did not slow growth of small aneurysms.
- **Antibiotics**: doxycycline, an MMP inhibitor, did not reduce growth in a large randomised trial and is not recommended.
- **Lifestyle**: regular exercise is safe and improves fitness for surgery; there is no evidence that ordinary exertion or lifting provokes rupture of small aneurysms.

Fluoroquinolones have been associated with aneurysm progression and dissection in observational studies, and regulators advise avoiding them where alternatives exist in patients with known aneurysms.`,
        },
      ],
    },
    {
      title: `Indications for Repair and Choice of Technique`,
      content: `The purpose of elective repair is to prevent death from rupture. Repair is therefore justified only when the patient's risk of rupture exceeds the risk of the operation, and when the patient's life expectancy is long enough to benefit. The decision is individual, shared with the patient and family, and informed by size, growth, symptoms, sex, anatomy, fitness and the local results of the team.`,
      subsections: [
        {
          title: `Indications for elective and urgent repair`,
          content: `1. **Diameter of 5.5 cm or more in men**: the threshold established by the small aneurysm trials and accepted by all major guidelines.
2. **Diameter of 5.0 cm or more in women**: recommended by the European guidelines and supported by the higher rupture risk in women; the SVS suggests considering repair between 5.0 and 5.4 cm in women.
3. **Rapid growth**: expansion of 1 cm or more in a year (or about 0.5 cm in six months) suggests an unstable aneurysm and justifies repair below the threshold.
4. **Symptomatic intact aneurysm**: urgent repair regardless of diameter.
5. **Rupture**: emergency repair unless the decision has been made that intervention is futile.
6. **Saccular or infective aneurysm**: repair is usually advised at smaller diameters.
7. **Complications**: distal embolism, aortocaval or aortoenteric fistula, or associated aortoiliac occlusive disease needing treatment.`,
        },
        {
          title: `The small aneurysm trials`,
          content: `Two large randomised trials asked whether aneurysms of 4.0–5.5 cm should be repaired early or watched. The **UK Small Aneurysm Trial** (published in the Lancet in 1998) randomised 1,090 patients aged 60–76 to early open repair or ultrasound surveillance; the US Veterans Affairs **ADAM** trial (New England Journal of Medicine, 2002) randomised 1,136 men aged 50–79 with a similar design. Neither found a survival advantage from early open repair, and about 60% of the surveillance patients eventually had repair anyway. Later trials of early EVAR for small aneurysms (CAESAR and PIVOTAL) likewise found no survival benefit.

The lesson is that a small, asymptomatic aneurysm should be watched, not repaired, even if the patient is anxious to have it "fixed", and even if endovascular repair is available.`,
        },
        {
          title: `Assessing fitness for repair`,
          content: `Fitness assessment estimates the risk of death and major complications from repair and the patient's life expectancy without it. Important factors are:
- **Cardiac**: ischaemic heart disease, heart failure, valvular disease and arrhythmia. Patients with active cardiac conditions need cardiology input; routine coronary revascularisation before aneurysm repair does not improve outcomes in stable patients (the CARP trial).
- **Respiratory**: COPD and the ability to tolerate a laparotomy; severe COPD favours EVAR.
- **Renal**: baseline creatinine predicts postoperative mortality and contrast risk.
- **Functional capacity and frailty**: poor exercise tolerance, frailty and cognitive impairment predict poor outcome.
- **Age and life expectancy**: age alone is not a contraindication, but benefit requires several years of expected survival.

Multidisciplinary review by a vascular surgeon, interventional radiologist and anaesthetist is the standard. For patients in whom the risk of repair clearly exceeds the risk of rupture, the honest course is conservative management with best medical therapy, an explicit discussion of what will happen if the aneurysm ruptures, and an advance care plan.`,
        },
        {
          title: `Open repair versus EVAR`,
          content: `| Feature | Open repair | EVAR |
|---|---|---|
| Access | Laparotomy or retroperitoneal incision | Usually bilateral femoral access, often percutaneous |
| Aortic cross-clamp | Required | Not required |
| Anaesthesia | General with epidural or regional adjuncts | General, regional or local |
| Early (30-day) mortality, elective | Higher (about 3–5% in the trials) | Lower (about 1–2% in the trials) |
| Hospital and ICU stay | Longer | Shorter |
| Blood loss and transfusion | More | Less |
| Anatomical suitability | Almost any infrarenal anatomy | Needs a suitable neck and iliac access |
| Durability | Excellent; late graft problems uncommon | Endoleak, migration and late rupture possible |
| Reinterventions | Fewer aneurysm-related, more incisional hernias | More, mostly endovascular |
| Lifelong imaging surveillance | Not routinely required | Required |
| Cost of device | Graft is relatively cheap | Endograft is expensive |
| Best suited to | Younger, fitter patients with long life expectancy, or unsuitable anatomy | Older or less fit patients with suitable anatomy |`,
        },
        {
          title: `Evidence from the EVAR trials`,
          content: `Three major trials compared EVAR with open repair in patients fit for both: **EVAR 1** in the UK, **DREAM** in the Netherlands and Belgium, and **OVER** in the US Veterans Affairs system. All found a clear early survival advantage for EVAR, with 30-day or operative mortality about one-third of that after open repair (for example about 1.7% versus 4.7% in EVAR 1, and 1.2% versus 4.6% in DREAM). This early advantage was lost within a few years, as late deaths after EVAR, including aneurysm-related deaths from secondary rupture, accumulated.

Long-term follow-up of EVAR 1 (Patel and colleagues, Lancet 2016) showed that beyond about eight years, open repair had lower all-cause and aneurysm-related mortality, largely because of late sac rupture after EVAR with endoleak or device failure. EVAR was also associated with more reinterventions and higher long-term cost.

**EVAR 2** randomised patients unfit for open repair to EVAR or no intervention. EVAR reduced aneurysm-related mortality but did not improve all-cause survival, because these patients died of other causes; many patients randomised to no intervention also crossed over.

The practical synthesis taught today is that EVAR is preferred for older and less fit patients with suitable anatomy, while open repair remains a strong option for younger, fit patients with long life expectancy, particularly where the anatomy is unfavourable for EVAR or lifelong surveillance cannot be guaranteed.`,
        },
      ],
    },
    {
      title: `Open Surgical Repair: Operative Principles`,
      content: `Open repair, first performed with a homograft by Dubost in Paris in 1951 and refined with synthetic grafts and the **inlay (endoaneurysmorrhaphy) technique** popularised by Creech in the 1960s, replaces the aneurysmal segment with a prosthetic tube or bifurcated graft sewn inside the opened sac. It remains the reference standard against which other techniques are judged, and every surgeon training in general or vascular surgery should understand its steps.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- Multidisciplinary review of the CTA, fitness assessment and informed consent that covers mortality, cardiac, renal, colonic, sexual and wound complications.
- Optimise cardiac and respiratory status; continue beta-blockers and statins if already taken; stop smoking.
- Cross-match blood and arrange **cell salvage** where available.
- Book an ICU or high-dependency bed.
- Antibiotic prophylaxis at induction according to local policy, for example cefuroxime 1.5 g IV or cefazolin 2 g IV, repeated if the operation is prolonged or blood loss is large.
- Invasive arterial and central venous monitoring, urinary catheter, warming devices and thoracic epidural analgesia where there is no contraindication.
- Graft choice: woven or knitted polyester (Dacron) or expanded PTFE; a straight tube graft when the bifurcation and iliacs are not aneurysmal, a bifurcated graft when the iliac arteries are involved.`,
        },
        {
          title: `Transperitoneal infrarenal repair step by step`,
          content: `1. Position supine and make a long midline incision from xiphisternum to pubis (a transverse incision is an alternative).
2. Explore the abdomen for other disease, then retract the transverse colon upwards and the small bowel to the right; divide the ligament of Treitz and mobilise the duodenum to the right to expose the aneurysm.
3. Incise the posterior peritoneum over the aneurysm and dissect the neck just below the **left renal vein**, preserving the vein and avoiding injury to the inferior mesenteric vein.
4. Dissect the common iliac arteries, or the external and internal iliacs separately, with minimal dissection on the left side to protect the hypogastric plexus and avoiding the ureters and iliac veins. Circumferential dissection of the neck and iliacs is unnecessary and risks venous injury; the clamps can be placed anteroposteriorly.
5. Give systemic **heparin**, commonly 5,000 units IV or about 50–100 units/kg, a few minutes before clamping.
6. Clamp the iliac arteries first, to reduce the risk of distal embolism of thrombus, then the aortic neck. Warn the anaesthetist before clamping, because clamping raises afterload abruptly.
7. Open the sac longitudinally, remove the thrombus, and oversew the backbleeding **lumbar arteries** and the median sacral artery from within the sac. Assess the inferior mesenteric artery: oversew its orifice from within if it backbleeds well, or plan reimplantation if it is large and poorly backbleeding.
8. Sew the graft to the neck with a continuous polypropylene suture (typically 3/0), incorporating a full-thickness bite of healthy aortic wall and reinforcing a fragile neck with felt or a graft collar if necessary.
9. Test the proximal anastomosis by briefly releasing the aortic clamp onto a clamped graft, then fashion the distal anastomosis to the aortic bifurcation (tube graft) or to the iliac arteries (bifurcated graft).
10. Before completing the distal anastomosis, flush the graft forwards and backbleed the iliac vessels to expel air and debris.
11. **Declamp slowly**, one limb at a time, in close communication with the anaesthetist; sudden reperfusion causes hypotension from reduced afterload, vasodilatation and washout of acid metabolites (declamping shock).
12. Check the femoral and distal pulses and the colour of the sigmoid colon; check the feet before leaving theatre.
13. Close the aneurysm sac and the posterior peritoneum over the graft so that the duodenum does not lie on the graft or its suture lines, reducing the risk of aortoenteric fistula. Close the abdomen with a mass closure, using a small-bite technique to reduce incisional hernia.`,
        },
        {
          title: `Retroperitoneal and juxtarenal approaches`,
          content: `The **left retroperitoneal approach**, through an oblique flank incision with the patient in a modified right lateral position, sweeps the peritoneum and its contents forward. It avoids the bowel, reduces ileus and respiratory complications, and gives excellent access to the suprarenal aorta. It is useful for juxtarenal aneurysms, inflammatory aneurysms, a "hostile" abdomen from previous surgery or stomas, and horseshoe kidney. Its disadvantages are limited access to the right iliac artery and to the abdominal contents.

For **juxtarenal** aneurysms the clamp must be placed above one or both renal arteries, or above the superior mesenteric artery. This adds renal ischaemia time; cold renal perfusion and minimising clamp time protect the kidneys. Suprarenal and thoracoabdominal repairs carry higher risks of renal failure, visceral ischaemia and, for thoracoabdominal repairs, spinal cord ischaemia, and belong in specialist centres.`,
        },
        {
          title: `Physiology of aortic clamping and declamping`,
          content: `Part II examiners expect the candidate to explain what happens to the circulation when the aorta is clamped and released, because this is what the anaesthetist is managing while the surgeon sews.

| Phase | Haemodynamic effect | Metabolic effect | Anaesthetic response |
|---|---|---|---|
| Infrarenal clamp | Modest rise in afterload and blood pressure | Ischaemia of the legs and pelvis | Deepen anaesthesia, vasodilators if needed |
| Suprarenal or supracoeliac clamp | Large rise in afterload, preload shifts to the upper body, risk of myocardial ischaemia and left ventricular failure | Renal and visceral ischaemia, lactate accumulates | Vasodilators, careful fluid balance, limit clamp time |
| Declamping | Sudden fall in afterload, pooling in the reperfused legs, hypotension | Washout of lactate, potassium, carbon dioxide and inflammatory mediators | Volume loading before release, slow sequential release, vasopressors, ventilation adjusted |

The higher the clamp, the greater the cardiac strain and the greater the ischaemic burden on the kidneys and gut. A supracoeliac clamp is tolerated for only a short time, which is why it is moved below the renal arteries as soon as the neck is defined. Reperfusion injury after prolonged clamping contributes to acute kidney injury, gut barrier failure and multiple organ dysfunction, particularly after rupture.`,
        },
        {
          title: `Iliac artery aneurysms`,
          content: `A substantial minority of patients with AAA also have **common iliac artery aneurysms**, and isolated iliac aneurysms (without AAA) also occur, most often in the common iliac and less often in the internal iliac artery; external iliac aneurysms are rare. Isolated iliac aneurysms lie deep in the pelvis, are rarely palpable and are often large when found, sometimes presenting with ureteric, venous or rectal compression or with rupture.

Current guidelines suggest considering repair of an iliac aneurysm at a diameter of about 3.5 cm or more, and repair is usually combined with AAA repair when both are present. At open repair a bifurcated graft is used. At EVAR, the graft limb can be extended into the external iliac artery after coil embolisation of the internal iliac, or the internal iliac preserved with an **iliac branch device**. At least one internal iliac artery should be preserved wherever possible because of the risks of buttock claudication, erectile dysfunction and colonic ischaemia.`,
        },
        {
          title: `Postoperative care`,
          content: `Patients are managed in ICU or high dependency for the first day or two. Priorities are:
- **Haemodynamics and bleeding**: monitor drains (if used), haemoglobin, coagulation and temperature; correct hypothermia and coagulopathy.
- **Cardiac**: watch for myocardial ischaemia and arrhythmias; continue beta-blockers and statins.
- **Renal**: aim for adequate perfusion pressure and urine output; avoid nephrotoxins.
- **Gut**: expect ileus; watch for bloody diarrhoea, distension or rising lactate suggesting **colonic ischaemia**.
- **Limbs**: check pulses and feet regularly for embolism or graft limb occlusion.
- **Abdominal compartment syndrome**: measure bladder pressure if the abdomen is tense, especially after rupture.
- **Analgesia and respiratory care**: epidural analgesia, chest physiotherapy and early mobilisation.
- **Thromboprophylaxis** once bleeding risk is acceptable.

Most patients are discharged within 7–10 days after uncomplicated elective open repair. Late follow-up is clinical, with imaging of the anastomoses at intervals (for example around five years) to detect para-anastomotic aneurysm.`,
        },
      ],
    },
    {
      title: `Endovascular Aneurysm Repair (EVAR)`,
      content: `EVAR, first reported by Parodi in 1991, excludes the aneurysm from the circulation by deploying a covered stent-graft inside it under fluoroscopic guidance, through the femoral arteries. The graft seals against healthy aorta in the neck (proximal seal) and in the iliac arteries (distal seal); the sac remains in place, depressurised, and ideally shrinks over time. EVAR is now the commonest method of elective infrarenal repair in many high-income countries.`,
      subsections: [
        {
          title: `Anatomical requirements`,
          content: `Each device has its own **instructions for use** (IFU), but typical requirements are:

| Feature | Typical requirement | Why it matters |
|---|---|---|
| Neck length | At least 10–15 mm below the lowest renal artery | Shorter necks give poor seal and type IA endoleak |
| Neck diameter | About 18–32 mm | Must allow 10–20% oversizing of the graft |
| Neck angulation | Usually less than 60° (some devices allow up to 90°) | Severe angulation predicts poor seal and migration |
| Neck shape | Parallel; not conical or reverse-tapered | Conical necks lose seal over time |
| Neck thrombus and calcium | Less than half the circumference | Prevents good apposition |
| Iliac seal zone | At least 10–15 mm of non-aneurysmal common iliac | Distal seal; type IB endoleak if inadequate |
| Access vessels | External iliac and femoral arteries of about 6–8 mm, depending on device | Delivery sheaths must pass without rupture |

Patients outside the IFU can sometimes be treated with **fenestrated** or **branched** devices, which incorporate holes or side-branches for the renal and visceral arteries, or with chimney techniques, in specialist centres. Treating outside the IFU with a standard device increases the rate of late complications.`,
        },
        {
          title: `Technique in outline`,
          content: `1. Under general, regional or local anaesthesia, obtain bilateral common femoral access, percutaneously with closure devices or by open cut-down.
2. Give systemic heparin and pass stiff guidewires into the thoracic aorta.
3. Perform angiography to mark the renal arteries and the iliac bifurcations.
4. Deploy the main body of a modular bifurcated graft with its fabric just below the lowest renal artery; many devices have suprarenal bare stents with hooks or barbs for fixation.
5. Cannulate the contralateral gate and deploy the contralateral iliac limb; extend the ipsilateral limb to the common iliac artery above the internal iliac origin.
6. Balloon-mould the seal zones and junctions.
7. Perform completion angiography to confirm exclusion and check for endoleak.
8. Close the femoral arteries and check distal pulses.

If a common iliac aneurysm extends to the iliac bifurcation, the internal iliac artery may need coil embolisation with extension of the limb into the external iliac artery, or preservation with an **iliac branch device**. Bilateral internal iliac occlusion increases the risk of buttock claudication, colonic ischaemia and erectile dysfunction and is avoided where possible.`,
        },
        {
          title: `Endoleak classification`,
          content: `An **endoleak** is persistent blood flow within the aneurysm sac outside the graft. It is the defining complication of EVAR and the reason for surveillance.

| Type | Source | Management |
|---|---|---|
| I (IA proximal, IB distal) | Inadequate seal at the graft ends | Treat promptly: balloon, cuff or limb extension, endoanchors or open conversion; sac is pressurised |
| II | Retrograde flow from lumbar arteries or the inferior mesenteric artery | Commonest; many resolve; treat if the sac grows (by about 5–10 mm), by embolisation |
| III (IIIA junctional, IIIB fabric tear) | Separation of modular components or fabric defect | Treat promptly with relining or bridging stent-grafts |
| IV | Porosity of graft fabric | Seen at completion angiography with early devices; resolves once anticoagulation is reversed |
| V (endotension) | Sac enlargement without visible endoleak | Investigate for an occult leak; relining or open conversion if growth continues |

**Types I and III are high-pressure leaks** that leave the sac exposed to systemic pressure and carry a risk of rupture; they need early treatment. **Type II** is low-pressure and is managed by watching the sac diameter.`,
        },
        {
          title: `Surveillance after EVAR`,
          content: `Because endoleak, migration, limb kinking and sac growth can occur years after EVAR, patients need **lifelong imaging surveillance**. A typical scheme is CT angiography at about one month after the procedure, then repeated imaging at intervals; many centres now use **duplex or contrast-enhanced ultrasound** for routine follow-up to reduce radiation and contrast exposure, reserving CT for abnormal findings. Recent European guidance stratifies surveillance by the result of the first scan: patients with good seal and no endoleak may be followed less intensively.

**Sac regression** after EVAR predicts a good long-term result; **sac growth** is a warning sign whatever its cause. Patients must understand that failure to attend surveillance can be fatal. Where lifelong surveillance cannot be assured, for example because the patient lives far from any centre with imaging or cannot afford repeated scans, this weighs in favour of open repair in a fit patient.`,
        },
      ],
    },
    {
      title: `Ruptured AAA: Recognition and Management`,
      content: `Ruptured AAA is a time-critical surgical emergency. Survival depends on early recognition, avoiding harmful resuscitation, rapid imaging only when the patient's condition allows, and prompt aortic control by a team that does this regularly. Even in the best centres about a third or more of patients who reach theatre die, and many more die before reaching hospital.`,
      subsections: [
        {
          title: `Immediate assessment and resuscitation`,
          content: `1. **Suspect it**: sudden abdominal, back or loin pain with collapse, hypotension or a pulsatile mass in an older patient.
2. Call the most senior surgeon, the anaesthetist and theatre immediately; alert the blood bank and activate the **massive transfusion protocol**.
3. Insert two large-bore peripheral cannulae; send blood for cross-match (at least 6–10 units of red cells initially, with plasma and platelets), full blood count, coagulation, urea and electrolytes, lactate and arterial blood gas.
4. Confirm the aneurysm with **bedside ultrasound** if this does not delay transfer.
5. Apply **permissive hypotension**: give fluid and blood only to maintain consciousness and a systolic pressure of about 70–90 mmHg. Aggressive crystalloid resuscitation raises pressure, dislodges clot, dilutes clotting factors and causes hypothermia, all of which worsen bleeding.
6. Give analgesia carefully in small IV doses; avoid sedation that removes sympathetic tone.
7. Do not insert a central line or urinary catheter if this delays transfer; these can be done in theatre.
8. Decide the pathway: unstable patients go directly to theatre; stable patients have an immediate CT angiogram to confirm rupture and assess suitability for EVAR.`,
        },
        {
          title: `Decision to operate`,
          content: `Not every patient with a ruptured AAA benefits from surgery. Scoring systems such as the **Glasgow Aneurysm Score** (age in years, plus 17 points for shock, 7 for myocardial disease, 10 for cerebrovascular disease and 14 for renal disease) and the **Hardman index** (age over 76, creatinine over 190 µmol/L, haemoglobin under 9 g/dL, ECG ischaemia and loss of consciousness after arrival) predict mortality, but none is accurate enough to deny surgery to an individual on its own.

Patients with severe pre-existing illness, very advanced age with poor functional status, prolonged cardiac arrest, or who have previously and clearly declined surgery may reasonably be offered palliative care. Such decisions should be made by a senior surgeon with the patient (if possible) and family, quickly and humanely, and documented clearly. A patient who is talking and has a palpable pulse should not be refused surgery on the basis of a score alone.`,
        },
        {
          title: `Open repair of rupture`,
          content: `- **Prepare and drape before induction**: the patient is prepped from chest to knees and the surgeon is scrubbed and ready before the anaesthetist induces. Induction abolishes sympathetic tone and muscle relaxation releases the tamponade of the abdominal wall, often causing profound hypotension.
- Make a rapid long midline incision.
- **Proximal control first**: in a large retroperitoneal haematoma, the fastest safe control is often at the **supracoeliac aorta**, through the lesser omentum, compressing the aorta against the spine by hand or with an aortic compressor and then applying a clamp. Once the haematoma is opened and the neck is identified, the clamp is moved to the infrarenal position as soon as possible to limit visceral and renal ischaemia.
- An **intra-aortic occlusion balloon** (REBOA) placed from the femoral or brachial artery under local anaesthetic before induction is an alternative for proximal control in an unstable patient, particularly in centres that do this regularly.
- Control the iliac arteries, often with balloon catheters from within the opened sac to avoid injuring the iliac veins in the haematoma.
- Avoid systemic heparin or use only a small dose; flush the iliacs with heparinised saline.
- Insert a tube graft whenever possible because it is quicker.
- Consider **leaving the abdomen open** with temporary closure (for example a vacuum dressing or a plastic bag) if closure would be tight, to prevent abdominal compartment syndrome; return for closure in 24–72 hours.`,
        },
        {
          title: `Endovascular repair of rupture`,
          content: `Where anatomy is suitable and a team and stock of devices are available around the clock, **endovascular repair of ruptured AAA** (rEVAR) is increasingly used. The **IMPROVE** randomised trial (UK, published in the BMJ in 2014) compared an endovascular-first strategy with open repair in suspected rupture. Thirty-day mortality was similar (about 35% versus 37%), but the endovascular strategy gave more discharges directly home, shorter hospital stay, better quality of life in the early months and appeared particularly beneficial in women. At three years, mortality was lower and the strategy was cost-effective. Local anaesthesia for rEVAR was associated with lower mortality in that trial, presumably by preserving sympathetic tone.

A strategy of rEVAR depends on immediate CT, an on-call interventional team and suitable devices. Where these are not available, as in most Nigerian centres, **open repair remains the standard** and should not be delayed for transfer that the patient may not survive.`,
        },
        {
          title: `After the operation`,
          content: `Survivors of rupture repair face a stormy postoperative course. **Multiple organ dysfunction** is common: acute kidney injury, respiratory failure, coagulopathy, myocardial infarction and colonic ischaemia. **Abdominal compartment syndrome** arises from the retroperitoneal haematoma, visceral oedema and massive transfusion; it is diagnosed by sustained intra-abdominal (bladder) pressure above 20 mmHg with new organ dysfunction, and treated by decompressive laparotomy and temporary closure. **Colonic ischaemia** is considerably more common after rupture than after elective repair; flexible sigmoidoscopy should be done early if there is bloody diarrhoea, distension or unexplained acidosis, and full-thickness necrosis requires colectomy with an end stoma.`,
        },
      ],
    },
    {
      title: `Complications of Aneurysm Repair`,
      content: `Complications are grouped into those that occur early (in hospital or within 30 days) and those that occur late, sometimes many years after repair. Some are common to both open repair and EVAR, while others are specific to one technique.`,
      subsections: [
        {
          title: `Early complications`,
          content: `| Complication | Mechanism | Prevention and management |
|---|---|---|
| Myocardial infarction | Clamp stress, blood loss, catecholamines | Preoperative optimisation, careful clamping and declamping, statin and beta-blocker continuation |
| Haemorrhage | Anastomotic or venous bleeding, coagulopathy | Meticulous technique, cell salvage, correct coagulopathy, return to theatre early |
| Acute kidney injury | Suprarenal clamping, hypotension, embolism, contrast | Minimise clamp time, maintain perfusion, avoid nephrotoxins |
| Colonic ischaemia | IMA ligation, internal iliac loss, hypotension | Reimplant IMA when indicated, preserve internal iliac flow, early sigmoidoscopy |
| Distal embolism (trash foot) | Thrombus dislodged during mobilisation or clamping | Clamp iliacs before aorta, gentle handling, flush before completion; embolectomy |
| Limb ischaemia from graft limb occlusion | Kinked or compressed limb, especially after EVAR | Check pulses; thrombectomy, stenting or crossover bypass |
| Spinal cord ischaemia | Loss of lumbar, internal iliac or intercostal supply | Rare in infrarenal repair; more common in thoracoabdominal repair |
| Abdominal compartment syndrome | After rupture and massive transfusion | Bladder pressure monitoring, open abdomen |
| Respiratory complications | Laparotomy, smoking, COPD | Epidural analgesia, physiotherapy, EVAR in severe COPD |
| Access complications (EVAR) | Femoral haematoma, dissection, iliac rupture | Careful vessel selection, conduit or open repair of injury |
| Post-implantation syndrome (EVAR) | Inflammatory reaction to graft and sac thrombosis | Fever and raised CRP without infection; supportive care |`,
        },
        {
          title: `Late complications`,
          content: `- **Graft infection**: occurs in a small percentage of patients but is devastating, presenting with fever, a groin sinus, a perigraft collection on CT or gastrointestinal bleeding. Treatment usually requires graft excision and in situ or extra-anatomic reconstruction with prolonged antibiotics; mortality is high.
- **Aortoenteric fistula**: erosion of the proximal anastomosis into the third or fourth part of the duodenum. A **herald bleed** (haematemesis or melaena, often self-limiting) in any patient with an aortic graft must be presumed to be a fistula until proven otherwise, and investigated urgently with CT angiography and endoscopy. Treatment is graft removal, repair of the bowel and revascularisation.
- **Para-anastomotic (false) aneurysm**: from degeneration of the native aorta or suture failure; detected by late imaging.
- **Sexual dysfunction**: retrograde ejaculation from injury to the hypogastric plexus, and erectile dysfunction from reduced internal iliac flow. Young men must be counselled.
- **Incisional hernia**: common after midline laparotomy for AAA, perhaps because of an underlying connective tissue abnormality; small-bite closure and prophylactic mesh reduce the risk.
- **Adhesive small bowel obstruction** after transperitoneal repair.
- **EVAR-specific late problems**: endoleak, device migration, limb thrombosis, sac growth and late rupture; reintervention is required in a significant minority of patients over the long term.`,
        },
        {
          title: `Prognosis`,
          content: `With modern care, **elective open repair** carries a 30-day mortality of roughly 2–5% and **elective EVAR** about 1–2% in large series and trials, with results varying by centre volume, case selection and patient fitness. After successful elective repair, long-term survival approaches but does not quite match that of age-matched controls, largely because of coexisting coronary and cerebrovascular disease and continued smoking; long-term medical therapy therefore matters as much as the operation.

**Ruptured AAA** has an overall mortality, including deaths before hospital, of about 80% or more, and operative mortality for those who reach theatre of about 30–50%. Outcomes are better in high-volume centres and with structured pathways. These figures are the core argument for detection and elective repair before rupture.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The typical AAA patient is an older man who smokes, but several groups behave differently and need specific thought.`,
      subsections: [
        {
          title: `Women`,
          content: `Women develop AAA less often and later than men, but their aneurysms rupture at smaller diameters (growth may be slightly faster, although data are inconsistent), and their outcomes after both open repair and EVAR are generally worse. Women more often have short, angulated necks and small iliac and femoral arteries, which make them less often suitable for standard EVAR. These are the reasons for the lower repair threshold of 5.0 cm recommended in European guidance, and for considering aortic size relative to body size. Women with ruptured AAA appeared to benefit particularly from an endovascular-first strategy in the IMPROVE trial.`,
        },
        {
          title: `The elderly and frail`,
          content: `Age itself is not a contraindication to repair, but life expectancy, frailty, cognition and comorbidity determine whether repair will benefit the patient. In the very elderly with a large aneurysm, EVAR may offer a low early risk, but EVAR 2 showed that in patients unfit for open repair, EVAR does not prolong overall life. The conversation with the patient and family should cover the risk of rupture, the likely outcome of rupture (which is usually rapid death), and the risks and burdens of repair and surveillance. Some well-informed elderly patients choose not to have repair, and that is a valid decision.`,
        },
        {
          title: `Young patients, children and pregnancy`,
          content: `AAA in a young adult should prompt a search for an unusual cause: **connective tissue disease** (Marfan, vascular Ehlers–Danlos, Loeys–Dietz syndromes), **arteritis** (Takayasu arteritis, Behçet disease), **infection** (including HIV-associated vasculopathy, tuberculosis and syphilis) and trauma. Vascular Ehlers–Danlos syndrome deserves special mention because the arteries are extremely fragile; elective surgery and even angiography carry a high risk, and management is often conservative.

In **children**, abdominal aortic aneurysm is very rare. Reported causes include infection after umbilical artery catheterisation in neonates, connective tissue disorders, arteritis, tuberous sclerosis and congenital aneurysms. Such children need care in a specialist paediatric vascular centre.

In **pregnancy**, AAA is extremely rare. When it occurs it is usually associated with connective tissue disease or arteritis, and the haemodynamic and hormonal changes of pregnancy increase the risk of dissection and rupture, particularly in the third trimester and around delivery. Management needs joint care by obstetricians, vascular surgeons and anaesthetists, with timing of delivery and repair planned together. More often, the question in pregnancy is the presence of visceral artery aneurysms (notably splenic artery aneurysm), which are a separate subject.`,
        },
        {
          title: `Patients with HIV infection`,
          content: `In sub-Saharan Africa, HIV-associated aneurysms have been described mainly in young adults, often with low CD4 counts. They tend to be multiple, saccular and located in the carotid, femoral and popliteal arteries as well as the aorta, and some represent infected aneurysms. Management follows the general principles for saccular or infective aneurysms: early repair, consideration of infection, and attention to antiretroviral therapy and nutrition. HIV status should be known before planning repair in any young patient with an aneurysm.`,
        },
      ],
    },
    {
      title: `AAA Practice in a Resource-Limited Setting`,
      content: `Most of the evidence on AAA comes from health systems with organised screening, round-the-clock CT, interventional radiology, large blood banks and intensive care beds. Practice in Nigeria must apply the same principles within real constraints: late presentation, limited imaging out of hours, the cost of endografts and their surveillance, shortages of blood and ICU beds, and patients who pay for care out of pocket. Good outcomes depend less on technology than on clear thinking and preparation.`,
      subsections: [
        {
          title: `Detection and referral`,
          content: `- **Teach and practise abdominal palpation** for an expansile mass in every older patient, especially smokers and hypertensives, and examine the popliteal pulses.
- **Opportunistic screening**: when an older man has an abdominal ultrasound for any reason, ask the sonographer to measure the aorta. This costs almost nothing and is the most realistic route to early detection in our setting.
- **Point-of-care ultrasound** in the Emergency Department should be part of the assessment of every older patient with abdominal, back or loin pain and hypotension; training emergency and surgical residents in this skill is a high-yield investment.
- **Do not label shocked older patients as renal colic, gastritis or stroke** without looking at the aorta.
- Patients with aneurysms of 5.0 cm or more, symptomatic aneurysms or suspected infection should be referred early to a centre with vascular surgical expertise, rather than waiting until the aneurysm ruptures.`,
        },
        {
          title: `Planning elective repair with limited resources`,
          content: `- **CT angiography** is the standard for planning; where it is unavailable or unaffordable, a good-quality ultrasound with careful assessment of the neck and iliacs may allow open repair, accepting greater uncertainty, but CT is strongly preferred.
- **Open repair** remains the main operation in most Nigerian centres because it needs no expensive device, no catheter laboratory and no lifelong imaging. For a fit patient who may not manage long-term surveillance, it is often the better operation in any case.
- **EVAR** is available in a few Nigerian centres and in some private facilities. Where offered, patients must understand the need for, and cost of, lifelong surveillance before choosing it.
- Prepare the team: a vascular or experienced general surgeon, anaesthetist familiar with aortic clamping, blood bank support (encourage family members to donate in advance for elective cases), cell salvage if available, and an ICU bed booked before the operation starts.
- Use a **checklist** for vascular instruments, clamps of suitable sizes, grafts of several diameters, polypropylene sutures, heparin and protamine.
- Explain costs openly and early. Many families can mobilise funds for a planned operation but not at short notice for a rupture.`,
        },
        {
          title: `Managing rupture with limited resources`,
          content: `When a patient with ruptured AAA arrives at a hospital without vascular surgery, the decision is difficult. If the patient is unstable and no surgeon capable of aortic control is available within reach, transfer may be the only option, but it carries a high risk of death on the road. Where a general surgeon experienced in major abdominal surgery is present, **proximal control by supracoeliac compression or clamping** and insertion of a tube graft is achievable and lifesaving. The principles of permissive hypotension, early blood product mobilisation, prepping and draping before induction, and rapid control of the aorta apply in every setting and cost nothing.

Every surgical department should have a written pathway for suspected ruptured AAA: who to call, which theatre, where blood comes from, and which hospital to call for help if the necessary skills are not present on site. Audit of such cases, including deaths, improves future care.`,
        },
        {
          title: `Training and audit`,
          content: `Residents preparing for fellowship examinations should be able to describe open infrarenal aneurysm repair in detail, interpret a CT angiogram for EVAR suitability, classify endoleaks, and outline the management of a ruptured AAA. Wherever possible they should assist at open aortic surgery and learn aortic exposure and control during other operations, for example during trauma laparotomy or retroperitoneal surgery.

Departments should keep a simple registry of AAA patients seen, including size at presentation, treatment, complications and outcome. Without such data we cannot know the true burden of the disease in Nigeria or judge our own results, and claims about the rarity of AAA in our population will remain untested.`,
        },
      ],
    },
  ],

  keyPoints: [
    `AAA is a permanent localised dilatation of the abdominal aorta, defined in practice as a maximum diameter of 3.0 cm or more; about 90% of degenerative aneurysms are infrarenal.`,
    `Smoking is the strongest modifiable risk factor; male sex, age, family history and atherosclerosis add risk, while diabetes is negatively associated.`,
    `Pathogenesis involves inflammation, MMP-mediated degradation of elastin and collagen, and loss of medial smooth muscle; Laplace's law explains accelerating growth.`,
    `Rupture risk rises steeply with diameter and is higher in women, smokers, hypertensives and rapidly growing or saccular aneurysms.`,
    `Ultrasound screening of men at 65 years reduces aneurysm-related mortality (MASS trial); Nigeria has no organised screening, so opportunistic aortic measurement matters.`,
    `Small aneurysms are kept under ultrasound surveillance at intervals that shorten as diameter increases; early repair of 4.0–5.5 cm aneurysms does not improve survival.`,
    `Elective repair is indicated at 5.5 cm in men and should be considered from 5.0 cm in women; growth of 1 cm or more per year and symptoms are indications at any size, and infective and saccular aneurysms are repaired earlier.`,
    `EVAR has lower early mortality than open repair, but the advantage is lost within a few years, reinterventions are more frequent and lifelong surveillance is required.`,
    `Endoleak types I and III are high-pressure leaks needing prompt treatment; type II leaks are watched and treated if the sac grows.`,
    `Ruptured AAA presents with pain, a pulsatile mass and hypotension in only about half of cases; misdiagnosis as ureteric colic is the classic error.`,
    `Manage rupture with permissive hypotension, massive transfusion activation, prepping and draping before induction and rapid proximal aortic control.`,
    `Colonic ischaemia, abdominal compartment syndrome, graft infection and aortoenteric fistula are the complications that most often kill after aortic repair.`,
  ],

  examTips: [
    `When asked to define AAA, give both definitions: a diameter of 3.0 cm or more, or more than 1.5 times the expected normal diameter, and mention that true aneurysms involve all three layers.`,
    `Know the landmark trials by name and their single message: MASS (screening works in men), UK Small Aneurysm Trial and ADAM (watch 4.0–5.5 cm), EVAR 1, DREAM and OVER (early advantage for EVAR lost later), EVAR 2 (no survival benefit in unfit patients) and IMPROVE (endovascular-first strategy for rupture).`,
    `Draw and label the endoleak classification; examiners commonly ask which types need urgent treatment (I and III) and which are usually watched (II).`,
    `In the clinical examination, demonstrate an expansile rather than transmitted pulsation, try to get above the mass, auscultate for bruits and always examine the popliteal fossae.`,
    `For the management of ruptured AAA, structure your answer: recognition, calling the team, permissive hypotension, imaging only if stable, prepping before induction, proximal control, graft, and postoperative ICU care including bladder pressure monitoring.`,
    `In a viva on open repair, mention clamping the iliacs before the aorta, oversewing lumbar arteries, assessing the IMA, flushing before completion, controlled declamping and covering the graft to prevent aortoenteric fistula.`,
    `Remember the negative association with diabetes and the higher rupture risk in women; both are popular single best answer items.`,
  ],

  clinicalPearls: [
    `An older man with "first episode of renal colic" and hypotension has a ruptured AAA until a bedside ultrasound shows a normal aorta.`,
    `A shocked patient with a known or obvious aneurysm and typical pain does not need a CT scan; take him to theatre.`,
    `Prep and drape the patient, with the surgeon scrubbed, before the anaesthetist induces a patient with rupture; induction can be the moment of cardiac arrest.`,
    `Haematemesis or melaena in a patient with an aortic graft is an aortoenteric fistula until proven otherwise, even if the bleed has stopped.`,
    `A tender aneurysm is a symptomatic aneurysm and needs urgent repair, whatever its diameter.`,
    `Fever, a saccular aneurysm and rapid growth suggest infection; in our setting, think of Salmonella and send blood cultures before antibiotics.`,
    `Blue toes with palpable foot pulses point to an embolising proximal source; image the aorta.`,
    `After EVAR, the sac diameter on surveillance tells you more than the presence of a small type II endoleak; a shrinking sac is reassuring, a growing sac is not.`,
  ],

  commonMistakes: [
    `Treating an older hypotensive patient with loin pain as ureteric colic and giving analgesia without examining or scanning the aorta.`,
    `Aggressive crystalloid resuscitation in ruptured AAA to a normal blood pressure, which increases bleeding, dilutes clotting factors and causes hypothermia.`,
    `Sending an unstable patient with a ruptured AAA for CT scanning, where he arrests outside theatre.`,
    `Recommending early repair of a small asymptomatic aneurysm because the patient is anxious or EVAR is available, contrary to the trial evidence.`,
    `Failing to examine the popliteal arteries and the rest of the arterial tree in a patient with AAA.`,
    `Offering EVAR without ensuring the patient can attend and afford lifelong imaging surveillance.`,
    `Measuring diameter inconsistently between scans (different methods, or oblique axial CT slices), creating false growth or false stability.`,
    `Overlooking colonic ischaemia after aortic surgery, attributing bloody diarrhoea or acidosis to other causes instead of performing early sigmoidoscopy.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter: Arterial disorders.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022. Chapter: Aorta.`,
    `Sidawy AN, Perler BA, editors. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023. Chapters on abdominal aortic aneurysms.`,
    `Chaikof EL, Dalman RL, Eskandari MK, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg. 2018;67(1):2–77.e2.`,
    `Wanhainen A, Van Herzeele I, Bastos Goncalves F, et al. European Society for Vascular Surgery (ESVS) 2024 Clinical Practice Guidelines on the Management of Abdominal Aorto-Iliac Artery Aneurysms. Eur J Vasc Endovasc Surg. 2024;67(2):192–331.`,
    `US Preventive Services Task Force. Screening for abdominal aortic aneurysm: US Preventive Services Task Force recommendation statement. JAMA. 2019;322(22):2211–2218.`,
    `Ashton HA, Buxton MJ, Day NE, et al. The Multicentre Aneurysm Screening Study (MASS) into the effect of abdominal aortic aneurysm screening on mortality in men: a randomised controlled trial. Lancet. 2002;360(9345):1531–1539.`,
    `The UK Small Aneurysm Trial Participants. Mortality results for randomised controlled trial of early elective surgery or ultrasonographic surveillance for small abdominal aortic aneurysms. Lancet. 1998;352(9141):1649–1655.`,
    `Lederle FA, Wilson SE, Johnson GR, et al. Immediate repair compared with surveillance of small abdominal aortic aneurysms. N Engl J Med. 2002;346(19):1437–1444.`,
    `Greenhalgh RM, Brown LC, Kwong GP, Powell JT, Thompson SG; EVAR trial participants. Comparison of endovascular aneurysm repair with open repair in patients with abdominal aortic aneurysm (EVAR trial 1), 30-day operative mortality results: randomised controlled trial. Lancet. 2004;364(9437):843–848.`,
    `Prinssen M, Verhoeven EL, Buth J, et al. A randomized trial comparing conventional and endovascular repair of abdominal aortic aneurysms. N Engl J Med. 2004;351(16):1607–1618.`,
    `Patel R, Sweeting MJ, Powell JT, Greenhalgh RM; EVAR trial investigators. Endovascular versus open repair of abdominal aortic aneurysm in 15-years' follow-up of the UK endovascular aneurysm repair trial 1 (EVAR trial 1): a randomised controlled trial. Lancet. 2016;388(10058):2366–2374.`,
    `IMPROVE Trial Investigators. Endovascular or open repair strategy for ruptured abdominal aortic aneurysm: 30 day outcomes from IMPROVE randomised trial. BMJ. 2014;348:f7661.`,
    `Brewster DC, Cronenwett JL, Hallett JW Jr, et al. Guidelines for the treatment of abdominal aortic aneurysms: report of a subcommittee of the Joint Council of the American Association for Vascular Surgery and Society for Vascular Surgery. J Vasc Surg. 2003;37(5):1106–1117.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 66-year-old man who has smoked 40 pack-years has an abdominal ultrasound for right upper quadrant pain. The sonographer reports gallstones and an infrarenal aorta measuring 3.4 cm in anteroposterior diameter, with a normal suprarenal aorta of 2.1 cm. He has no abdominal or back pain. What is the most appropriate next step regarding the aorta?`,
      options: [
        `Reassure him that the aorta is within normal limits for his age`,
        `Arrange CT angiography to plan endovascular repair`,
        `Enrol him in ultrasound surveillance with smoking cessation and statin therapy`,
        `Refer for open repair because he is young and fit`,
        `Repeat the ultrasound only if he develops symptoms`,
      ],
      correctAnswer: 2,
      explanation: `An infrarenal diameter of 3.0 cm or more is an aneurysm, so this is a small AAA. The correct management is ultrasound surveillance, at an interval based on size, together with best medical therapy: smoking cessation and a statin. Reassurance that it is normal is wrong. Repair, open or endovascular, is not indicated below 5.5 cm in an asymptomatic man, as shown by the UK Small Aneurysm and ADAM trials. Waiting for symptoms abandons surveillance; the first symptom may be rupture.`,
    },
    {
      id: 'q2',
      question: `A 72-year-old man presents to the Emergency Department with sudden left loin pain radiating to the groin and a single episode of fainting. Pulse 116 per minute, blood pressure 86/54 mmHg. Urine dipstick shows a trace of blood. The abdomen is obese and no mass is felt. What is the most appropriate immediate action?`,
      options: [
        `Bedside ultrasound of the aorta while calling the senior surgeon and anaesthetist`,
        `Intravenous diclofenac and a CT urogram for suspected ureteric calculus`,
        `Two litres of crystalloid to restore a systolic pressure of 120 mmHg`,
        `Upper gastrointestinal endoscopy for suspected bleeding peptic ulcer`,
        `Admit to the medical ward with serial troponin measurements`,
      ],
      correctAnswer: 0,
      explanation: `An older man with loin pain and shock has a ruptured AAA until proven otherwise; obesity explains why no mass is felt, and microscopic haematuria occurs in rupture. A bedside ultrasound confirms an aneurysm in a minute, while the team is mobilised. Treating as ureteric colic is the classic fatal misdiagnosis. Restoring normal blood pressure with large crystalloid volumes worsens bleeding; permissive hypotension is used. Endoscopy and troponins delay definitive care for an unlikely alternative.`,
    },
    {
      id: 'q3',
      question: `A 69-year-old man with a 5.1 cm infrarenal aneurysm under six-monthly surveillance attends early because of three days of central abdominal and back pain. On examination the aneurysm is tender. Blood pressure is 148/88 mmHg and haemoglobin is normal. CT angiography shows a 5.2 cm intact aneurysm without periaortic haematoma. What is the best management?`,
      options: [
        `Continue six-monthly surveillance because the diameter is below 5.5 cm`,
        `Discharge with analgesia and repeat ultrasound in three months`,
        `Start doxycycline to stabilise the aneurysm wall`,
        `Repeat CT in one week and operate if the diameter has increased`,
        `Admit and arrange urgent repair within about 24 hours`,
      ],
      correctAnswer: 4,
      explanation: `Pain or tenderness attributable to an intact aneurysm defines a symptomatic AAA, which is an indication for urgent repair regardless of diameter because rupture may be imminent. CT has excluded rupture, allowing a short period of optimisation, but repair should be done promptly. Continuing surveillance or delaying for repeat imaging ignores the warning. Doxycycline failed to slow aneurysm growth in a randomised trial and has no role. Discharge with analgesia risks rupture at home.`,
    },
    {
      id: 'q4',
      question: `A fit 58-year-old man has a 6.0 cm infrarenal aneurysm. CT shows a 25 mm neck diameter but a neck length of only 6 mm below the lowest renal artery, with 70° angulation. He lives 400 km from the hospital and cannot afford repeated scans. Which is the most appropriate treatment?`,
      options: [
        `Standard infrarenal EVAR with a bifurcated stent-graft`,
        `Open repair with a juxtarenal or suprarenal clamp`,
        `Ultrasound surveillance until the aneurysm reaches 7 cm`,
        `EVAR 2 style conservative management with best medical therapy`,
        `Endovascular coil embolisation of the aneurysm sac`,
      ],
      correctAnswer: 1,
      explanation: `This young, fit patient has a large aneurysm needing repair. The short, angulated neck is outside the instructions for use of standard devices, predicting type IA endoleak and failure, and he cannot reliably attend lifelong surveillance. Open repair, with a clamp placed above the renal arteries as needed, is durable and needs no routine imaging. Surveillance to 7 cm exposes him to high rupture risk. Conservative care is for unfit patients. Sac coil embolisation does not treat an aneurysm.`,
    },
    {
      id: 'q5',
      question: `Six months after EVAR for a 5.8 cm aneurysm, surveillance CT shows contrast in the aneurysm sac arising from a lumbar artery, with no leak at the proximal or distal seal zones and no separation of components. The sac diameter has fallen from 5.8 cm to 5.5 cm. What is the most appropriate management?`,
      options: [
        `Urgent proximal aortic cuff extension`,
        `Open conversion with explantation of the endograft`,
        `Relining of the endograft with a new device`,
        `Continue surveillance, watching the sac diameter`,
        `Immediate translumbar embolisation of the sac`,
      ],
      correctAnswer: 3,
      explanation: `This is a type II endoleak, the commonest type, from retrograde lumbar flow. It is a low-pressure leak, many resolve spontaneously, and a shrinking sac indicates successful exclusion. Management is continued surveillance, with embolisation reserved for significant sac growth. Proximal cuff extension treats type IA endoleak, relining treats type III endoleak, and open conversion is reserved for failed endovascular treatment or infection. Immediate embolisation is unnecessary while the sac is shrinking.`,
    },
    {
      id: 'q6',
      question: `During an elective open repair of an infrarenal aneurysm, the surgeon is about to apply vascular clamps after heparin has been given. Which clamping sequence best reduces the risk of postoperative "trash foot"?`,
      options: [
        `Clamp the iliac arteries before the aortic neck`,
        `Clamp the aortic neck before the iliac arteries`,
        `Clamp the aorta above the coeliac axis first`,
        `Clamp only the aortic neck and allow iliac backbleeding`,
        `Clamp the inferior mesenteric artery first`,
      ],
      correctAnswer: 0,
      explanation: `Trash foot results from distal embolisation of thrombus and atheromatous debris from the sac during mobilisation and clamping. Clamping the iliac arteries first, before the aortic neck, prevents debris loosened when the aorta is clamped from being carried distally. Clamping the neck first allows embolisation into the legs. Supracoeliac clamping is used in rupture for rapid control, not to prevent embolism. Leaving iliacs unclamped causes bleeding, and the IMA is managed after the sac is opened.`,
    },
    {
      id: 'q7',
      question: `A 63-year-old male smoker has a 6.8 cm aneurysm. CT angiography reports a periaortic soft tissue cuff 1.5 cm thick sparing the posterior wall, bilateral hydronephrosis and an ESR of 92 mm/h. Blood cultures are negative and he is afebrile. What is the most likely diagnosis?`,
      options: [
        `Contained rupture with retroperitoneal haematoma`,
        `Salmonella mycotic aneurysm`,
        `Inflammatory abdominal aortic aneurysm`,
        `Lymphoma encasing the aorta`,
        `Chronic aortic dissection`,
      ],
      correctAnswer: 2,
      explanation: `A thick periaortic rind sparing the posterior wall, ureteric involvement with hydronephrosis, a raised ESR and negative cultures in an afebrile male smoker are classic features of inflammatory AAA, which accounts for about 5–10% of aneurysms. A contained rupture shows haematoma, usually posterolateral, with a falling haemoglobin. A mycotic aneurysm typically causes fever, positive cultures and a saccular shape. Lymphoma can mimic the rind but typically lifts the aorta off the spine. Dissection shows an intimal flap.`,
    },
    {
      id: 'q8',
      question: `A 56-year-old woman with recent Salmonella typhi bacteraemia treated with oral ciprofloxacin presents with fever and abdominal pain. CT shows a 4.2 cm saccular, lobulated infrarenal aneurysm with periaortic fluid; a scan eight weeks earlier showed a normal aorta. What is the most appropriate management?`,
      options: [
        `Surveillance ultrasound every three months until it reaches 5.0 cm`,
        `Six weeks of oral antibiotics and repeat CT`,
        `Standard EVAR followed by stopping antibiotics after one week`,
        `Percutaneous drainage of the periaortic fluid`,
        `Intravenous antibiotics with early surgical excision and reconstruction`,
      ],
      correctAnswer: 4,
      explanation: `A new, rapidly growing saccular aneurysm with periaortic fluid after salmonella bacteraemia is an infected (mycotic) aneurysm. Rupture risk is high and does not follow diameter thresholds, so repair is indicated now. Treatment is intravenous antibiotics with early excision, debridement and reconstruction, either in situ with a resistant conduit or extra-anatomic. Surveillance and antibiotics alone carry a high rupture risk. EVAR in infection needs prolonged, often lifelong, antibiotics. Drainage does not treat the aneurysm.`,
    },
    {
      id: 'q9',
      question: `A 75-year-old man with a ruptured infrarenal aneurysm is in theatre. His systolic pressure is 75 mmHg and he is conscious and talking. The surgeon is planning a midline laparotomy under general anaesthesia. At what point should anaesthesia be induced?`,
      options: [
        `Before positioning, to allow central line and urinary catheter insertion first`,
        `After the patient has been prepped and draped with the surgeon scrubbed and ready`,
        `Only after the blood pressure has been restored to 120 mmHg with crystalloid`,
        `After a CT angiogram has confirmed the extent of the aneurysm`,
        `After the femoral arteries have been exposed under local anaesthesia`,
      ],
      correctAnswer: 1,
      explanation: `Induction in ruptured AAA abolishes sympathetic tone and relaxation of the abdominal wall removes the tamponade of the haematoma, often causing profound hypotension or arrest. The patient is therefore prepped and draped and the surgeon ready to open the abdomen before induction. Lines and catheters must not delay control. Restoring a normal pressure with crystalloid increases bleeding. CT is not appropriate in an unstable patient. Femoral exposure is part of balloon control strategies, not a prerequisite for induction.`,
    },
    {
      id: 'q10',
      question: `On the second day after open repair of a ruptured AAA, a 70-year-old man has a distended abdomen, falling urine output, rising airway pressures and a bladder pressure of 26 mmHg. Haemoglobin is stable. What is the most appropriate management?`,
      options: [
        `Fluid challenge of 2 litres of crystalloid to improve urine output`,
        `Intravenous furosemide infusion`,
        `CT angiography to look for graft leak`,
        `Decompressive laparotomy with temporary abdominal closure`,
        `Nasogastric decompression and observation for 24 hours`,
      ],
      correctAnswer: 3,
      explanation: `Sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria, high airway pressures) is abdominal compartment syndrome, common after rupture repair because of haematoma, visceral oedema and massive transfusion. Treatment is decompressive laparotomy with temporary closure. Fluid loading worsens oedema and pressure, and furosemide does not address the cause. With a stable haemoglobin, graft leak is unlikely and CT delays treatment. Nasogastric decompression alone is inadequate at this pressure with organ failure.`,
    },
    {
      id: 'q11',
      question: `A 68-year-old man had open repair of an infrarenal AAA with a tube graft five years ago. He presents with a single episode of haematemesis that has stopped; he is now stable with a haemoglobin of 11 g/dL. Upper endoscopy shows no bleeding source in the stomach or first part of the duodenum. What is the most appropriate next step?`,
      options: [
        `Discharge with a proton pump inhibitor and outpatient review`,
        `Repeat endoscopy in six weeks`,
        `Colonoscopy to exclude a lower gastrointestinal source`,
        `Treat empirically for Helicobacter pylori`,
        `Urgent CT angiography and endoscopy of the third and fourth parts of the duodenum`,
      ],
      correctAnswer: 4,
      explanation: `Gastrointestinal bleeding in a patient with an aortic graft is an aortoenteric fistula until proven otherwise. The initial "herald bleed" often stops before a catastrophic haemorrhage. The fistula usually involves the third or fourth part of the duodenum, which a standard endoscopy may not reach, so urgent CT angiography and a full-length duodenal examination are required. Discharging with a proton pump inhibitor, delayed repeat endoscopy, colonoscopy or empirical H. pylori treatment all risk death from exsanguination.`,
    },
    {
      id: 'q12',
      question: `A 64-year-old woman with a 5.2 cm infrarenal aneurysm is fit for surgery and has anatomy suitable for either EVAR or open repair. Which statement best describes the evidence-based recommendation regarding the threshold for her repair?`,
      options: [
        `Repair should wait until 5.5 cm, as for men`,
        `Repair should wait until 6.0 cm because women have smaller aortas`,
        `Repair is reasonable at 5.0 cm or more because rupture risk is higher in women`,
        `Repair is not indicated in women because they rarely rupture`,
        `Repair depends only on the growth rate, not diameter`,
      ],
      correctAnswer: 2,
      explanation: `Women have a higher rupture risk at a given diameter (about fourfold in surveillance cohorts), and rupture at smaller sizes. European guidelines therefore recommend considering repair at 5.0 cm in women, and the SVS suggests repair between 5.0 and 5.4 cm. Waiting until 5.5 or 6.0 cm exposes her to excess rupture risk. Women do rupture, often with worse outcomes. Growth rate is an additional indication, not a replacement for diameter.`,
    },
    {
      id: 'q13',
      question: `Which finding from the long-term follow-up of the EVAR 1 trial best explains why open repair is often preferred for young, fit patients with long life expectancy?`,
      options: [
        `Late aneurysm-related deaths, largely from secondary sac rupture, were more frequent after EVAR`,
        `Thirty-day mortality was higher after EVAR than after open repair`,
        `EVAR patients had more incisional hernias than open repair patients`,
        `Open repair patients needed more reinterventions than EVAR patients`,
        `EVAR could not be performed under local anaesthesia`,
      ],
      correctAnswer: 0,
      explanation: `In EVAR 1, early mortality favoured EVAR, but after about eight years open repair had lower aneurysm-related and all-cause mortality, largely because of late sac rupture after EVAR related to endoleak and device failure. This matters most for young patients who will live long enough to face those late risks. Thirty-day mortality was lower, not higher, after EVAR. Incisional hernia is a complication of open repair. Reinterventions were more frequent after EVAR. EVAR can be performed under local anaesthesia.`,
    },
    {
      id: 'q14',
      question: `On the second day after elective open repair with ligation of a patent inferior mesenteric artery, a 73-year-old man passes two bloody, loose stools. He has a mild metabolic acidosis and left iliac fossa tenderness without peritonism. What is the most appropriate next investigation?`,
      options: [
        `Stool microscopy and culture`,
        `Barium enema`,
        `Plain abdominal radiograph only`,
        `Flexible sigmoidoscopy at the bedside`,
        `Upper gastrointestinal endoscopy`,
      ],
      correctAnswer: 3,
      explanation: `Bloody diarrhoea after aortic surgery, particularly after inferior mesenteric artery ligation, suggests ischaemic colitis. Early flexible sigmoidoscopy shows the extent and depth of mucosal ischaemia and guides management: mucosal ischaemia is treated supportively, while transmural necrosis needs colectomy and an end stoma. Stool culture delays diagnosis of a lethal complication. Barium enema is contraindicated in suspected ischaemia. A plain film is insensitive. The bleeding is lower gastrointestinal, so upper endoscopy is not indicated.`,
    },
    {
      id: 'q15',
      question: `In a national screening programme, a 65-year-old man's aorta measures 4.7 cm. He is asymptomatic. According to the UK National AAA Screening Programme, what is the appropriate follow-up?`,
      options: [
        `Rescreening in five years`,
        `Ultrasound surveillance every three months`,
        `Annual ultrasound surveillance`,
        `Immediate referral for repair`,
        `Discharge from the programme`,
      ],
      correctAnswer: 1,
      explanation: `In the UK programme, aneurysms of 3.0–4.4 cm are scanned annually and those of 4.5–5.4 cm every three months, with referral for repair at 5.5 cm or more. A 4.7 cm aneurysm therefore needs three-monthly surveillance. Annual scanning applies to smaller aneurysms. Rescreening in five years or discharge are appropriate only for normal aortas, and immediate repair is not indicated below 5.5 cm in an asymptomatic man.`,
    },
    {
      id: 'q16',
      question: `A 70-year-old man has a 5.8 cm aneurysm. Assessment shows severe COPD with breathlessness at rest, heart failure with an ejection fraction of 20% and moderate dementia. A multidisciplinary meeting concludes that he is unfit for open repair. What did the EVAR 2 trial show for patients like him?`,
      options: [
        `EVAR improved overall survival compared with no intervention`,
        `EVAR reduced aneurysm-related deaths but did not improve overall survival`,
        `EVAR increased aneurysm-related mortality compared with no intervention`,
        `Open repair was safer than EVAR in unfit patients`,
        `Rupture risk was negligible without repair`,
      ],
      correctAnswer: 1,
      explanation: `EVAR 2 randomised patients unfit for open repair to EVAR or no intervention. EVAR reduced aneurysm-related mortality but did not improve all-cause survival, because most patients died of their comorbidities. This supports careful shared decision-making, and conservative management is a valid choice. EVAR did not increase aneurysm-related mortality. Open repair was not studied in this group. Rupture did occur in the no-intervention arm, so the risk was not negligible.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old woman has a 4.5 cm abdominal aortic aneurysm found on a CT scan after she presented with a spontaneous sigmoid colon perforation. She has thin translucent skin, easy bruising and a brother who died suddenly at 30. What is the most likely underlying diagnosis?`,
      options: [
        `Marfan syndrome`,
        `Takayasu arteritis`,
        `HIV-associated vasculopathy`,
        `Degenerative atherosclerotic aneurysm`,
        `Vascular Ehlers–Danlos syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Spontaneous bowel perforation, thin translucent skin, easy bruising, a young arterial aneurysm and sudden death of a sibling indicate vascular Ehlers–Danlos syndrome, due to COL3A1 mutations affecting type III collagen. The arteries are extremely fragile, so surgery and even angiography carry high risk. Marfan syndrome mainly affects the aortic root, with tall stature and lens dislocation. Takayasu arteritis causes stenoses and absent pulses. HIV vasculopathy and degenerative disease do not explain the bowel and skin features.`,
    },
    {
      id: 'q18',
      question: `A 77-year-old man with a ruptured AAA reaches a specialist centre that offers 24-hour endovascular repair. He is conscious, with a systolic pressure of 85 mmHg, and CT shows a suitable neck. Based on the IMPROVE trial, which statement is correct?`,
      options: [
        `An endovascular-first strategy gave similar 30-day mortality to open repair, with more patients discharged directly home`,
        `An endovascular-first strategy halved 30-day mortality compared with open repair`,
        `Endovascular repair should only be performed under general anaesthesia`,
        `Women had worse outcomes with an endovascular strategy`,
        `Open repair was cost-effective compared with the endovascular strategy`,
      ],
      correctAnswer: 0,
      explanation: `IMPROVE compared an endovascular-first strategy with open repair for suspected rupture. Thirty-day mortality was similar (about 35% versus 37%), but the endovascular strategy gave shorter hospital stay and more discharges directly home, with better early quality of life and cost-effectiveness at three years. It did not halve mortality. Local anaesthesia was associated with lower mortality. Women appeared to benefit particularly from the endovascular strategy, not to do worse.`,
    },
    {
      id: 'q19',
      question: `A 60-year-old man with an asymptomatic 4.6 cm aneurysm asks what medication will slow its growth. He smokes 20 cigarettes a day, his blood pressure is 152/94 mmHg and his LDL cholesterol is raised. Which advice is most accurate?`,
      options: [
        `Doxycycline 100 mg daily will slow growth and prevent rupture`,
        `A beta-blocker is required because it reduces aneurysm expansion`,
        `Stopping smoking is the most effective measure, with a statin and blood pressure control for cardiovascular risk`,
        `An ACE inhibitor is mandatory because it has been shown to slow growth`,
        `No treatment is needed until the aneurysm reaches 5.5 cm`,
      ],
      correctAnswer: 2,
      explanation: `No drug has been proven to slow aneurysm growth. Smoking cessation is the most important intervention because smoking accelerates growth and increases rupture risk, and statins and blood pressure control reduce the high risk of myocardial infarction and stroke in these patients. Doxycycline failed in a randomised trial, beta-blockers did not slow growth, and perindopril did not slow growth in AARDVARK. Doing nothing ignores modifiable risk and cardiovascular mortality.`,
    },
    {
      id: 'q20',
      question: `A 65-year-old man is examined in the surgical outpatient clinic. A pulsatile mass is felt in the epigastrium. Which finding on examination best distinguishes an aortic aneurysm from a pancreatic mass overlying a normal aorta?`,
      options: [
        `The mass moves with respiration`,
        `A bruit is heard over the mass`,
        `The mass is dull to percussion`,
        `The pulsation pushes the examining fingers apart as well as upwards`,
        `The mass is tender on deep palpation`,
      ],
      correctAnswer: 3,
      explanation: `An aneurysm produces an expansile pulsation, pushing fingers placed on either side of it apart as well as upwards. A mass lying over a normal aorta transmits the pulsation, moving the fingers upwards only. A bruit can arise from stenosis in either case. Both masses may be dull, and tenderness is non-specific. Movement with respiration is more typical of upper abdominal organs than of a retroperitoneal aneurysm, but is not a reliable discriminator.`,
    },
    {
      id: 'q21',
      question: `A CT angiogram is reviewed before EVAR for a 6.1 cm infrarenal aneurysm. Which feature most strongly predicts failure of proximal seal with a standard endograft?`,
      options: [
        `Infrarenal neck length of 25 mm`,
        `Common iliac diameter of 14 mm`,
        `External iliac artery diameter of 8 mm`,
        `A conical neck with circumferential thrombus`,
        `A patent inferior mesenteric artery`,
      ],
      correctAnswer: 3,
      explanation: `Proximal seal depends on a parallel, healthy neck. A conical neck that widens distally and circumferential thrombus both prevent secure apposition and predict type IA endoleak and migration. A 25 mm neck length is favourable. A 14 mm common iliac artery gives an adequate distal seal, and an 8 mm external iliac artery allows sheath access. A patent inferior mesenteric artery may cause a type II endoleak but does not affect proximal seal.`,
    },
    {
      id: 'q22',
      question: `A 62-year-old man is found to have a 4.2 cm abdominal aortic aneurysm. On examination of his legs, which additional finding should be specifically sought because of its known association with AAA?`,
      options: [
        `A widened, prominent popliteal pulse`,
        `Varicose veins in the long saphenous distribution`,
        `Pitting oedema of both ankles`,
        `Absent ankle reflexes`,
        `Hyperpigmentation of the gaiter area`,
      ],
      correctAnswer: 0,
      explanation: `Popliteal aneurysms coexist with AAA in a meaningful proportion of patients, and a substantial proportion of patients with popliteal aneurysms have an AAA. A widened, easily felt popliteal pulse suggests popliteal aneurysm, which may cause limb-threatening thrombosis or embolism, so the popliteal fossae must be examined and imaged if abnormal. Varicose veins, ankle oedema and gaiter pigmentation reflect venous disease, and absent ankle reflexes reflect neuropathy; none has a specific association with AAA.`,
    },
    {
      id: 'q23',
      question: `A 71-year-old man presents with sudden severe back pain. Blood pressure is 128/80 mmHg and pulse 92 per minute. Bedside ultrasound shows a 6.5 cm aortic aneurysm. He is alert and his haemoglobin is 12.5 g/dL. What is the most appropriate next step?`,
      options: [
        `Immediate laparotomy without further imaging`,
        `Admission for analgesia and elective repair on the next list`,
        `Immediate CT angiography with the theatre team alerted`,
        `MR angiography to avoid contrast nephropathy`,
        `Discharge with outpatient vascular review`,
      ],
      correctAnswer: 2,
      explanation: `A haemodynamically stable patient with a known aneurysm and acute pain should have immediate CT angiography to confirm or exclude rupture and to assess suitability for EVAR, with the theatre team alerted. Immediate laparotomy without imaging is appropriate for unstable patients. Waiting for a routine list ignores a possible contained rupture or symptomatic aneurysm needing urgent repair. MR angiography is slow and unsuitable in an emergency, and contrast concerns should not delay CT. Discharge is dangerous.`,
    },
    {
      id: 'q24',
      question: `Which factor is consistently associated with a lower prevalence and slower growth of abdominal aortic aneurysm in large population studies?`,
      options: [
        `Current cigarette smoking`,
        `Male sex`,
        `Family history of aneurysm`,
        `Chronic obstructive pulmonary disease`,
        `Diabetes mellitus`,
      ],
      correctAnswer: 4,
      explanation: `Diabetes mellitus is consistently and paradoxically associated with fewer aneurysms and slower growth, possibly because glycation increases cross-linking of matrix proteins and resistance to proteolysis. Smoking is the strongest risk factor and accelerates growth. Male sex and a family history raise prevalence several-fold. COPD is associated with AAA, partly through smoking, and with faster growth. The diabetes association is a common examination point but does not justify omitting AAA from the differential diagnosis in diabetics.`,
    },
    {
      id: 'q25',
      question: `In a district hospital without vascular surgery or CT, a 66-year-old man arrives with a ruptured AAA confirmed on bedside ultrasound. He is semi-conscious with a systolic pressure of 60 mmHg. The nearest vascular centre is four hours away. An experienced general surgeon is on site. What is the most appropriate course?`,
      options: [
        `Transfer immediately by road with crystalloid running to a systolic of 120 mmHg`,
        `Laparotomy with supracoeliac aortic control and tube graft repair if materials allow`,
        `Wait for CT to be arranged at a nearby private facility`,
        `Admit to ICU and resuscitate to normal blood pressure before deciding`,
        `Insert a urinary catheter and central line before any decision`,
      ],
      correctAnswer: 1,
      explanation: `An unstable patient with ruptured AAA is unlikely to survive four hours of transport. Where an experienced surgeon is present, laparotomy with rapid supracoeliac compression or clamping and tube graft repair is lifesaving, and the principles of permissive hypotension apply. Transfer with aggressive crystalloid worsens bleeding and carries high risk of death en route. Delaying for CT or for resuscitation to normal pressure in ICU wastes the short window. Lines and catheters must never delay control.`,
    },
  ],
};

export default article;
