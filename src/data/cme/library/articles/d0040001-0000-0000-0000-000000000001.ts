import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Peripheral Arterial Disease of the Lower Limb: Diagnosis and Management`,

  overview: `Peripheral arterial disease (PAD) is narrowing or occlusion of the arteries that supply the limbs, and in everyday surgical usage the term means chronic atherosclerotic occlusive disease of the aorto-iliac, femoropopliteal and infrapopliteal arteries. It is one of the commonest manifestations of atherosclerosis worldwide, and it matters for two separate reasons. The first is the limb: PAD causes intermittent claudication, ischaemic rest pain, non-healing ulcers and gangrene, and it is the leading cause of major amputation in people who do not have trauma. The second, and in terms of numbers the more important, is the patient: a person with PAD carries atherosclerosis in the coronary and cerebral circulations as well, and is far more likely to die of myocardial infarction or stroke than to lose a leg.

Two facts shape everything a surgeon does with this disease. Most patients with intermittent claudication never progress to limb-threatening ischaemia, so their treatment is cardiovascular risk reduction, exercise and reassurance rather than an operation. By contrast, chronic limb-threatening ischaemia (CLTI) carries a high risk of amputation and death within a year, and those patients need urgent assessment by a team that can revascularise, treat infection, control pain and, when it is the right decision, amputate well.

In Nigeria and across West Africa the picture is changing. Atherosclerotic PAD was once considered rare in Africans, but the rising prevalence of type 2 diabetes, hypertension, urbanisation and tobacco use has made it a regular presentation in teaching hospitals, very often hidden inside the diabetic foot. Patients frequently present late, with established gangrene, sepsis and renal impairment, after visits to patent medicine vendors or traditional healers, and the facilities for duplex scanning, CT angiography, endovascular therapy and distal bypass are concentrated in a few centres. Non-atherosclerotic causes of limb ischaemia, including thromboangiitis obliterans, embolism from rheumatic heart disease, arteritis, iatrogenic and traumatic arterial injury and ischaemia caused by tight traditional bone-setter splints, also feature more prominently than in Western series.

This lecture covers the definitions, epidemiology, anatomy and pathophysiology of lower limb PAD; its clinical features and the classification systems used in examinations and in practice; investigation with emphasis on the ankle–brachial index; best medical therapy; the assessment and management of CLTI; the principles of endovascular and open revascularisation and of amputation; acute-on-chronic ischaemia; complications and prognosis; special groups; and the practical management of PAD where resources are limited. Acute limb ischaemia and the diabetic foot are covered in more detail in other library articles, and are dealt with here only where they meet chronic PAD.`,

  learningObjectives: [
    `Define peripheral arterial disease, intermittent claudication and chronic limb-threatening ischaemia, and describe their natural history and cardiovascular prognosis`,
    `Explain the pathophysiology of atherosclerotic occlusive disease, critical stenosis, collateral circulation and the mechanism of claudication and rest pain`,
    `Take a focused vascular history and perform a complete lower limb vascular examination, including Buerger's test and assessment of every pulse`,
    `Perform and interpret the ankle–brachial index, toe pressures and toe–brachial index, and recognise the pitfalls of incompressible arteries in diabetes and renal failure`,
    `Apply the Fontaine, Rutherford, WIfI, TASC II and GLASS classifications to stage a patient and guide treatment`,
    `Prescribe best medical therapy for PAD, including smoking cessation, antithrombotic therapy, high-intensity statins, blood pressure and glycaemic control, and supervised exercise`,
    `Select patients for endovascular or open revascularisation, outline the operative principles of common bypass and endarterectomy procedures, and describe graft surveillance`,
    `Decide when primary amputation is appropriate, choose the amputation level and outline rehabilitation`,
    `Adapt the assessment and management of PAD to a resource-limited Nigerian setting`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Precise terms matter, because guidelines, trials and examiners use them in specific ways.

| Term | Definition |
|---|---|
| Peripheral arterial disease (PAD) | Atherosclerotic or other occlusive disease of arteries outside the coronary and intracranial circulations; in common use, lower limb arterial occlusive disease |
| Asymptomatic PAD | Abnormal ankle–brachial index (ABI 0.90 or less) without limb symptoms |
| Intermittent claudication (IC) | Reproducible exercise-induced pain, cramp or fatigue in a muscle group, relieved within about 10 minutes by rest, caused by inadequate blood flow |
| Chronic limb-threatening ischaemia (CLTI) | PAD with ischaemic rest pain, ischaemic ulceration or gangrene of more than 2 weeks' duration, with objective evidence of impaired perfusion (for example ankle pressure below 50 mmHg, toe pressure below 30 mmHg, TcPO2 below 30 mmHg or flat pedal waveforms for rest pain; less severe values may still threaten a limb with a wound) |
| Critical limb ischaemia (CLI) | Older term largely replaced by CLTI; it was defined mainly by haemodynamic thresholds and ignored wound and infection burden |
| Acute limb ischaemia (ALI) | Sudden decrease in limb perfusion threatening viability, presenting within 2 weeks of onset |
| Acute-on-chronic ischaemia | Sudden deterioration, usually thrombosis of a pre-existing stenosis or a failing graft, in a limb with established PAD |
| Major adverse limb event (MALE) | Composite trial outcome of major amputation or major reintervention on the index limb |

The move from "critical" to "chronic limb-threatening" ischaemia came with the Global Vascular Guidelines (GVG) of 2019. It recognised that limb threat depends on three things together: the wound, the degree of ischaemia and foot infection. A diabetic patient with a deep infected forefoot wound and moderate ischaemia may be at greater risk of amputation than a patient with a very low ankle pressure and no wound.

PAD is a marker of systemic atherosclerosis. Every patient with PAD, whatever the limb symptoms, should be regarded as having a coronary and cerebrovascular risk equivalent to established coronary disease, and treated accordingly.`,
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `PAD affects a very large number of people worldwide. Fowkes and colleagues, in a systematic review published in the Lancet in 2013, estimated that about 200 million people were living with PAD in 2010, and that the number had risen substantially in the previous decade, with the greatest increase in low- and middle-income countries. An updated analysis by Song and colleagues (Lancet Global Health, 2019) estimated about 236 million people with PAD in 2015, the majority living in low- and middle-income countries. Prevalence rises steeply with age; it is uncommon below 50 years and affects a substantial minority of people over 70 years. Most people with PAD are asymptomatic; for every patient with claudication there are several with an abnormal ABI and no symptoms, often because they are too inactive to provoke them.`,
      subsections: [
        {
          title: `Global patterns`,
          content: `In high-income countries PAD affects men and women at similar rates when measured by ABI, although men more often present with claudication and women more often present late, with atypical symptoms or CLTI. In low- and middle-income countries, including sub-Saharan Africa, the burden is rising because of population ageing, urbanisation, diabetes and tobacco. People of African descent in the United States have a higher prevalence of PAD than white Americans even after adjustment for traditional risk factors, and a higher rate of amputation.

The natural history of claudication, summarised in the TASC II consensus, is relatively benign for the limb over 5 years:
- about 70–80% have stable symptoms
- about 10–20% have worsening claudication
- about 5–10% progress to CLTI
- about 1–3% need a major amputation

The prognosis for the patient is much worse. Over the same period roughly 15–30% die, mostly from coronary and cerebrovascular events, and a further group suffer non-fatal myocardial infarction or stroke. Patients with CLTI fare worse again: TASC II estimated that within a year of presentation about a quarter have died and up to about a third have had a major amputation, with the worst outcomes in those with diabetes, renal failure and tissue loss.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Population-based data on PAD in Nigeria are limited, and most published figures come from hospital-based studies using the ABI in selected groups. These studies consistently show that PAD is common in Nigerians with type 2 diabetes, hypertension and chronic kidney disease, and that it is frequently undiagnosed because pulses are not checked and the ABI is not measured in routine clinics. Reported prevalence varies widely between studies because of differences in age, the population studied and the ABI threshold, so no single figure should be quoted as the national rate.

Several features of practice in Nigerian teaching hospitals are well recognised:
- PAD is most often encountered as part of the diabetic foot, where ischaemia combines with neuropathy and infection, and diabetic foot disease is a leading cause of non-traumatic major amputation
- presentation is often late, with gangrene and sepsis, after delay caused by cost, distance, belief in traditional remedies and self-medication
- the infrapopliteal (tibial) arteries are commonly diseased in diabetics, which makes revascularisation technically harder
- non-atherosclerotic causes, such as embolism from rheumatic mitral valve disease and atrial fibrillation, thromboangiitis obliterans in young smokers, arterial injury and ischaemia after tight splints, form a larger share of limb ischaemia than in Western series`,
        },
        {
          title: `Risk factors`,
          content: `The risk factors for PAD are those of atherosclerosis, but their relative weight differs from coronary disease. Smoking and diabetes are particularly strong for PAD.

| Risk factor | Strength and comment |
|---|---|
| Smoking | Strongest modifiable risk factor; risk is dose-dependent and roughly two- to fourfold in current smokers; smoking accelerates progression, worsens graft patency and increases amputation risk |
| Diabetes mellitus | Two- to fourfold risk; distal (tibial) disease, medial calcification, coexisting neuropathy and infection; much higher amputation risk |
| Age | Prevalence rises steeply after 60 years |
| Hypertension | Common and associated, though weaker than smoking and diabetes |
| Dyslipidaemia | Raised LDL cholesterol, low HDL cholesterol and raised lipoprotein(a) are associated |
| Chronic kidney disease | Associated with diffuse, calcified, distal disease and poor outcomes after revascularisation |
| Ethnicity | Higher prevalence in people of African descent in multi-ethnic cohorts |
| Others | Raised inflammatory markers, hyperhomocysteinaemia, HIV infection (with or without antiretroviral therapy), family history |

Smoking deserves special emphasis. Stopping smoking slows disease progression, reduces amputation and cardiovascular death and improves the patency of bypass grafts and stents, and no drug or operation produces a comparable benefit for so little cost.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Lower Limb Arteries`,
      content: `A sound knowledge of arterial anatomy allows the clinician to predict the level of disease from the symptoms and pulses, to plan imaging and to understand the collateral pathways that keep an occluded limb alive.`,
      subsections: [
        {
          title: `Aorto-iliac segment`,
          content: `The abdominal aorta bifurcates at the level of the fourth lumbar vertebra, at about the level of the umbilicus, into the common iliac arteries. Each common iliac artery divides in front of the sacroiliac joint into the internal iliac artery, which supplies the pelvic organs and gluteal muscles, and the external iliac artery, which passes beneath the inguinal ligament at the mid-inguinal point to become the common femoral artery. Disease at the aortic bifurcation and common iliac arteries is typical of younger smokers, particularly women with small vessels, and produces buttock, hip and thigh claudication. Bilateral internal iliac disease causes buttock claudication and, in men, erectile dysfunction.`,
        },
        {
          title: `Femoropopliteal segment`,
          content: `The common femoral artery lies at the mid-inguinal point and divides about 4 cm below the inguinal ligament into the profunda femoris and the superficial femoral artery (SFA). The profunda supplies the thigh muscles through its perforating branches and is the most important collateral source when the SFA is occluded. The SFA runs through the femoral triangle and the adductor (subsartorial, Hunter's) canal and leaves it through the adductor hiatus to become the popliteal artery. The distal SFA in the adductor canal is the commonest site of atherosclerotic occlusion in the lower limb, which explains why calf claudication is the commonest symptom. The popliteal artery lies deep in the popliteal fossa, closest to bone, and is therefore felt by firm pressure with the knee slightly flexed.`,
        },
        {
          title: `Infrapopliteal (crural) segment`,
          content: `Below the knee the popliteal artery gives off the anterior tibial artery, which passes through the interosseous membrane and continues on the dorsum of the foot as the dorsalis pedis artery, palpable lateral to the extensor hallucis longus tendon. The remaining tibioperoneal trunk divides into the posterior tibial artery, palpable behind the medial malleolus midway to the heel, and the peroneal artery, which runs deep and ends above the ankle in branches that communicate with both other arteries. The pedal arch connects the dorsalis pedis and lateral plantar arteries. The peroneal artery is often spared in diabetes and can be the target for a distal bypass. The dorsalis pedis pulse is congenitally absent in a small proportion of normal people, so an absent dorsalis pedis alone is not diagnostic of PAD.`,
        },
        {
          title: `Collateral circulation and angiosomes`,
          content: `Chronic occlusions develop slowly, allowing collateral vessels to enlarge. Key collateral networks are:
- aorto-iliac occlusion: internal mammary to inferior epigastric arteries, lumbar and intercostal arteries, and gluteal arteries to the circumflex femoral branches
- SFA occlusion: profunda femoris perforating branches to the genicular arteries around the knee
- popliteal occlusion: genicular arteries to the anterior and posterior tibial recurrent branches

This is why an SFA occlusion usually causes only claudication, whereas multilevel disease, which defeats successive collateral networks, causes rest pain and tissue loss.

The angiosome concept divides the foot and ankle into three-dimensional territories supplied by named source arteries: the anterior tibial supplies the dorsum, the posterior tibial the plantar surface and heel, and the peroneal the lateral ankle and lateral heel. Some surgeons try to revascularise the artery that supplies the angiosome containing the wound (direct revascularisation). The evidence for this is mainly observational, and restoring straight-line flow to the foot through any tibial vessel remains the main goal.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `Atherosclerosis accounts for the great majority of lower limb PAD in adults. Understanding why flow fails explains the symptoms and the logic of treatment.`,
      subsections: [
        {
          title: `Atherosclerosis and plaque behaviour`,
          content: `Atherosclerosis begins with endothelial dysfunction and the entry of LDL cholesterol into the intima, where it is oxidised and taken up by macrophages to form foam cells. Smooth muscle cells migrate from the media and produce a fibrous cap over a lipid-rich necrotic core. In the limbs, unlike the coronary arteries, plaques tend to be fibrous, calcified and slowly progressive, and limb events are more often caused by gradual narrowing and thrombosis of a severe stenosis than by sudden rupture of a thin-capped plaque. Diabetic and renal patients also develop calcification of the arterial media (Mönckeberg's medial sclerosis), which stiffens the artery without necessarily narrowing the lumen and makes the vessel incompressible by a blood pressure cuff.

Disease distribution follows patterns:
- smokers, especially women: aorto-iliac disease
- non-diabetic older patients: femoropopliteal disease, particularly the distal SFA
- diabetics and patients on dialysis: infrapopliteal disease with relative sparing of the foot vessels and peroneal artery`,
        },
        {
          title: `Haemodynamics of a stenosis`,
          content: `Flow through a tube varies with the fourth power of the radius (Poiseuille's law), so small reductions in diameter cause large increases in resistance. At rest, a stenosis does not reduce distal flow until it narrows the diameter by about 50%, equivalent to about 75% of the cross-sectional area; this is called a haemodynamically significant or critical stenosis. During exercise, flow demands rise many times and peripheral resistance falls, so a lesser stenosis that was silent at rest causes a pressure drop that becomes apparent only on walking. This is the basis of the exercise ABI test: a patient with typical symptoms and a normal resting ABI may show a fall in ankle pressure after exercise.

Lesions in series add their resistance. Two moderate stenoses in the iliac and femoral segments may together cause severe ischaemia, and treating the inflow (proximal) lesion first is a basic principle, because no distal reconstruction can work without adequate inflow.`,
        },
        {
          title: `Claudication and rest pain`,
          content: `In claudication the blood flow at rest is adequate, but exercising muscle cannot increase its flow enough. The muscle turns to anaerobic metabolism, lactate and other metabolites accumulate, and pain develops. Repeated ischaemia–reperfusion also injures muscle mitochondria and causes a myopathy, which is part of why exercise training helps even without new blood vessels.

In CLTI the perfusion at rest is insufficient to meet the basal needs of tissue. Ischaemic rest pain is felt first in the most distal part of the limb, the toes and forefoot, where perfusion pressure is lowest. It is worse at night because lying flat removes the help of gravity and cardiac output falls during sleep; patients obtain relief by hanging the leg over the side of the bed or sleeping in a chair, which in turn causes dependent oedema that further impairs microcirculatory flow. In the microcirculation, chronic ischaemia causes capillary collapse, white cell plugging, platelet activation and loss of vasomotor control, so even minor trauma produces a wound that cannot heal, because healing needs several times the perfusion required to keep intact skin alive.`,
        },
        {
          title: `The diabetic limb`,
          content: `Diabetes changes the presentation of PAD in several ways. Neuropathy removes the warning symptoms of claudication and rest pain, so the first sign of ischaemia may be a painless ulcer or gangrene. Distal tibial disease with medial calcification makes the ABI falsely normal or high. Infection spreads rapidly along the tendon sheaths and fascial compartments of the foot, and septic thrombosis of digital arteries causes "wet" gangrene even in a foot with palpable pulses. It is a common misconception that diabetics have an untreatable "small vessel disease"; the occlusions are in the tibial and pedal arteries and can often be treated by angioplasty or distal bypass.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `A careful history and examination will diagnose PAD, establish its level and severity and identify the patient whose limb is threatened. The ABI then confirms and quantifies the disease.`,
      subsections: [
        {
          title: `History`,
          content: `Ask about the following:
- **Claudication**: site (buttock, thigh, calf, foot), the walking distance before pain (claudication distance), whether it is reproducible at the same distance, how quickly it is relieved by standing still, and whether it is worse uphill
- **Rest pain**: burning pain in the toes and forefoot, worse at night, relieved by hanging the foot down; ask how the patient sleeps
- **Tissue loss**: ulcers that fail to heal, black toes, duration, and any trauma, such as ill-fitting shoes, nail cutting or hot water soaking
- **Impact**: how the symptoms affect work, farming, trading, walking to market or worship, and independence
- **Risk factors**: smoking (pack-years and current status), diabetes and its control, hypertension, dyslipidaemia, renal disease, family history
- **Cardiovascular disease elsewhere**: angina, myocardial infarction, heart failure, transient ischaemic attack, stroke, abdominal aortic aneurysm
- **Embolic sources**: palpitations, rheumatic heart disease, recent myocardial infarction
- **Erectile dysfunction**: suggests aorto-iliac disease
- **Previous treatment**: herbal or traditional remedies, previous angioplasty, bypass or amputation
- **Fitness for intervention**: exercise tolerance, breathlessness, cognitive state and social support

The level of claudication indicates the level of disease, usually one level above the affected muscle: calf claudication from femoropopliteal disease, thigh and buttock claudication from aorto-iliac disease, and foot claudication from tibial disease, which is characteristic of thromboangiitis obliterans.

Leriche syndrome is the triad of buttock and thigh claudication, erectile dysfunction and absent or weak femoral pulses, caused by aorto-iliac occlusion.`,
        },
        {
          title: `Examination`,
          content: `Examine the whole patient: pulse rate and rhythm (atrial fibrillation), blood pressure in both arms (a difference of more than 15 mmHg suggests subclavian stenosis and the higher reading should be used for the ABI), cardiac murmurs, carotid bruits and the abdomen for an aortic aneurysm.

Then examine both legs, comparing sides:
- **Inspection**: pallor, hair loss, shiny atrophic skin, thickened nails, muscle wasting, ulcers (typically punched-out, on the toes, heel, malleoli or pressure points), gangrene, fissures between the toes, and amputations
- **Palpation**: temperature with the back of the hand moving distally; capillary refill time (more than 2 seconds is abnormal but unreliable); pulses at the femoral, popliteal, dorsalis pedis and posterior tibial sites, recorded as present, reduced or absent; look for an aneurysmal (expansile, easily felt) femoral or popliteal pulse
- **Auscultation**: bruits over the aorta, iliac and femoral arteries
- **Buerger's test**: with the patient supine, elevate the leg and note the angle at which the foot becomes white (Buerger's angle; an angle below about 20 degrees indicates severe ischaemia); then sit the patient up with the legs hanging down and watch for slow return of colour followed by a dusky red flush (reactive hyperaemia, "sunset foot"), which indicates CLTI
- **Neurological examination**: monofilament sensation, vibration and reflexes, essential in diabetics
- **Foot infection**: cellulitis, swelling, fluctuance, crepitus and probing to bone

Absence of all foot pulses in a warm, well-perfused foot with a good capillary return should prompt measurement of the ABI rather than assumptions. Equally, a palpable foot pulse does not exclude significant ischaemia in a diabetic with a forefoot wound if the examiner is not experienced, so objective tests are needed.`,
        },
        {
          title: `Differential diagnosis of leg pain on walking`,
          content: `Not all leg pain on walking is claudication. The commonest mimic in older patients is neurogenic claudication from lumbar canal stenosis.

| Feature | Vascular claudication | Neurogenic claudication | Venous claudication | Hip or knee arthritis |
|---|---|---|---|---|
| Site | Calf, thigh or buttock muscles | Buttock, thigh, whole leg, often bilateral | Whole leg, "bursting" | Joint, may radiate |
| Onset | After a consistent distance | Variable, also on standing | After walking | At start of activity |
| Relief | Standing still for a few minutes | Sitting or bending forward | Elevation | Rest, slowly |
| Posture effect | None | Relief on flexing the spine; worse on walking downhill | Relief on elevation | Variable |
| Pulses and ABI | Reduced | Normal | Normal; signs of venous disease | Normal |
| Other features | Risk factors, bruits | Back pain, paraesthesia, neurological signs | Previous deep vein thrombosis, swelling | Joint stiffness, crepitus |

Other differential diagnoses include chronic compartment syndrome in young athletes, symptomatic Baker's cyst, peripheral neuropathy (burning pain at rest that is not relieved by dependency), and, for rest pain, gout and night cramps. Ischaemic ulcers must be distinguished from venous, neuropathic, vasculitic and malignant ulcers; any ulcer with an atypical appearance or that fails to heal after revascularisation should be biopsied, remembering Marjolin's ulcer in chronic wounds.`,
        },
      ],
    },
    {
      title: `Classification Systems`,
      content: `Classifications allow staging, communication and comparison of results. Examiners expect candidates to know Fontaine and Rutherford in detail, and senior residents should be able to apply WIfI, TASC II and GLASS.`,
      subsections: [
        {
          title: `Fontaine and Rutherford`,
          content: `The Fontaine classification is clinical; the Rutherford classification adds objective criteria and is used in trials and reporting standards.

| Fontaine stage | Clinical description | Rutherford grade and category |
|---|---|---|
| I | Asymptomatic | Grade 0, category 0: asymptomatic |
| IIa | Mild claudication (walks more than 200 m) | Grade I, category 1: mild claudication |
| IIb | Moderate to severe claudication (less than 200 m) | Grade I, categories 2 and 3: moderate and severe claudication |
| III | Ischaemic rest pain | Grade II, category 4: ischaemic rest pain |
| IV | Ulceration or gangrene | Grade III, category 5: minor tissue loss; category 6: major tissue loss above the transmetatarsal level |

Fontaine stages III and IV and Rutherford categories 4–6 correspond to CLTI.`,
        },
        {
          title: `WIfI: wound, ischaemia and foot infection`,
          content: `The Society for Vascular Surgery WIfI system grades each of three components from 0 to 3 and combines them into a clinical stage (1–4) that predicts the risk of amputation at 1 year and the likely benefit of revascularisation. It is the staging system recommended by the Global Vascular Guidelines.

| Grade | Wound | Ischaemia (ABI, ankle pressure, or toe pressure/TcPO2) | Foot infection |
|---|---|---|---|
| 0 | No ulcer; ischaemic rest pain only | ABI 0.80 or more; ankle pressure above 100 mmHg; toe pressure 60 mmHg or more | No infection |
| 1 | Small shallow ulcer on the distal leg or foot, no exposed bone (unless limited to the distal phalanx); no gangrene | ABI 0.60–0.79; ankle pressure 70–100 mmHg; toe pressure 40–59 mmHg | Mild: local skin and subcutaneous infection, erythema more than 0.5 cm and up to 2 cm around the wound |
| 2 | Deeper ulcer with exposed bone, joint or tendon, or a shallow heel ulcer without calcaneal involvement; or gangrene limited to the toes | ABI 0.40–0.59; ankle pressure 50–70 mmHg; toe pressure 30–39 mmHg | Moderate: erythema beyond 2 cm or deeper structures, no systemic response |
| 3 | Extensive deep ulcer of the forefoot or midfoot, or a deep full-thickness heel ulcer with or without calcaneal involvement; or extensive gangrene | ABI below 0.40; ankle pressure below 50 mmHg; toe pressure below 30 mmHg | Severe: local infection with systemic inflammatory response |

When the ABI is falsely raised by calcification, the toe pressure or transcutaneous oxygen pressure (TcPO2) is used. The value of WIfI in daily practice is that it forces the clinician to score infection and the wound as seriously as the ischaemia, and it reminds the team that a foot with severe infection may need urgent drainage before any revascularisation.`,
        },
        {
          title: `TASC II and GLASS anatomical systems`,
          content: `The TransAtlantic Inter-Society Consensus (TASC II, 2007) grouped lesions of the aorto-iliac and femoropopliteal segments into four types according to their length and complexity:

| TASC II type | Description (general principle) | Preferred treatment at the time |
|---|---|---|
| A | Short, single stenoses or occlusions | Endovascular |
| B | Moderate lesions, short occlusions or multiple short stenoses | Endovascular usually preferred |
| C | Long or multiple lesions, longer occlusions | Surgery usually preferred in fit patients |
| D | Extensive occlusions, such as infrarenal aorto-iliac occlusion, chronic total occlusion of the common femoral artery, a long (more than 20 cm) SFA occlusion involving the popliteal artery, or occlusion of the popliteal artery and trifurcation | Surgery |

Endovascular technology has advanced since TASC II, and many TASC C and some TASC D lesions are now treated endovascularly in experienced centres, but the principle that short focal lesions favour angioplasty and long complex lesions favour bypass still holds.

The Global Limb Anatomic Staging System (GLASS), introduced in the 2019 GVG, grades the femoropopliteal and infrapopliteal segments separately (grades 0–4) along a selected "target arterial path" to the foot, and combines them into stages I–III that predict the likelihood of technical success and patency of endovascular therapy. Inframalleolar and pedal disease is described separately. GLASS stage I suggests that endovascular treatment is likely to succeed; stage III suggests that bypass is more durable in a suitable patient with usable vein.`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `Investigations serve three purposes: to confirm and grade PAD, to assess cardiovascular risk and fitness, and, only when intervention is planned, to map the anatomy. Imaging is not needed to diagnose PAD and should not be done for a claudicant who is not being considered for intervention.`,
      subsections: [
        {
          title: `The ankle–brachial index`,
          content: `The ABI is the first-line objective test. It is cheap, quick and needs only a sphygmomanometer cuff and a handheld continuous-wave Doppler probe (5–10 MHz), which every surgical clinic should have.

The technique, following the American Heart Association method:
1. Rest the patient supine for 5–10 minutes.
2. Measure the brachial systolic pressure in both arms with the Doppler, and take the higher of the two.
3. Place a cuff of the correct size just above the malleoli and measure the systolic pressure in the dorsalis pedis and posterior tibial arteries of each leg by inflating until the Doppler signal disappears and noting the pressure at which it returns.
4. Divide the higher ankle pressure for each leg by the higher brachial pressure (using the lower ankle pressure increases sensitivity and is used by some guidelines and laboratories).

| ABI | Interpretation |
|---|---|
| Above 1.40 | Non-compressible (calcified) arteries; result unreliable, measure toe pressures |
| 1.00–1.40 | Normal |
| 0.91–0.99 | Borderline |
| 0.90 or less | Diagnostic of PAD |
| 0.70–0.90 | Mild disease |
| 0.40–0.69 | Moderate disease |
| Below 0.40 | Severe disease; often CLTI if symptoms fit |

An ABI of 0.90 or less has high sensitivity and specificity for an angiographic stenosis of 50% or more. The absolute ankle pressure also matters: an ankle pressure below 50 mmHg in a patient with rest pain or tissue loss indicates severe ischaemia. Listening to the Doppler signal adds information: a normal signal is triphasic, a signal distal to significant disease becomes biphasic and then monophasic and damped.

Pitfalls of the ABI:
- calcified incompressible arteries in diabetes, chronic kidney disease and old age give a falsely normal or raised ABI; always interpret the ABI alongside the waveform and toe pressures in these patients
- a wrongly sized cuff, a cuff over a wound, or a patient who has not rested gives unreliable results
- subclavian stenosis lowers the brachial pressure and falsely raises the ABI unless both arms are measured
- a normal resting ABI does not exclude PAD in a patient with typical symptoms; perform an exercise test`,
        },
        {
          title: `Other non-invasive tests`,
          content: `| Test | Method | Main use and threshold |
|---|---|---|
| Exercise ABI | Treadmill walk (for example 3.2 km/h at 10–12% gradient for up to 5 minutes) or repeated heel raises, with ankle pressures before and after | Typical symptoms with normal resting ABI; a fall in the ABI of more than 20% (ACC/AHA) or in ankle pressure of more than 30 mmHg (ESC) after exercise confirms PAD; also measures walking distance objectively |
| Toe pressure and toe–brachial index (TBI) | Small toe cuff with photoplethysmography | Calcified tibial arteries; TBI below 0.70 is abnormal; toe pressure below 30 mmHg indicates CLTI and poor wound-healing potential |
| Transcutaneous oxygen pressure (TcPO2) | Heated electrode on the skin of the foot | Wound-healing potential and amputation level; below about 30 mmHg predicts poor healing |
| Segmental pressures and pulse volume recordings | Cuffs at thigh, calf and ankle | Localising the level of disease; a pressure drop of 20 mmHg or more between adjacent cuffs indicates significant disease |
| Arterial duplex ultrasound | B-mode imaging with colour and spectral Doppler | First-line anatomical test before intervention; a peak systolic velocity ratio of 2.0 or more across a lesion suggests stenosis of 50% or more; also used for graft surveillance |

Duplex ultrasound is non-invasive, cheap, uses no contrast and is very useful in experienced hands, but it is operator-dependent, time-consuming for whole-limb mapping, and limited by calcification, obesity, bowel gas over the iliac arteries and oedema. It is also the best way to map the great saphenous vein (diameter, continuity, varicosities) before bypass, using a vein of at least about 3 mm diameter as the usual threshold for a usable conduit.`,
        },
        {
          title: `Anatomical imaging`,
          content: `Anatomical imaging is performed when revascularisation is being considered, never as a screening test.

| Modality | Advantages | Disadvantages |
|---|---|---|
| CT angiography (CTA) | Widely available, fast, shows the whole tree from aorta to foot, shows calcification and aneurysm; good for planning | Iodinated contrast (renal risk), radiation; heavy calcification causes "blooming" that overestimates stenosis in tibial arteries |
| Magnetic resonance angiography (MRA) | No ionising radiation, good for tibial and pedal arteries, no calcium artefact | Costly, limited availability, long scans, gadolinium risk in severe renal failure, stents cause artefact |
| Digital subtraction angiography (DSA) | Reference standard; best views of tibial and pedal arteries; allows treatment in the same sitting | Invasive: puncture-site haematoma, false aneurysm, dissection, contrast nephropathy, atheroembolism |

Before contrast studies check renal function, hydrate the patient (intravenous isotonic saline is the usual approach in patients with reduced eGFR), withhold metformin according to local protocol when renal function is impaired, and minimise contrast volume. In many Nigerian centres DSA is unavailable or expensive, and on-table angiography through the exposed femoral artery, using a standard C-arm and a syringe of contrast, can give adequate information for a bypass in the operating theatre.`,
        },
        {
          title: `Laboratory tests and cardiac assessment`,
          content: `Every patient with PAD needs:
- full blood count (anaemia worsens ischaemia; polycythaemia and thrombocytosis increase thrombosis)
- fasting glucose or HbA1c
- lipid profile
- urea, electrolytes and creatinine with eGFR; urinalysis for protein
- electrocardiogram
- in CLTI with a wound: C-reactive protein, wound swabs or, better, deep tissue samples, blood cultures if systemically unwell, and plain radiographs of the foot for osteomyelitis, gas and foreign bodies

Additional tests in selected patients:
- echocardiography in suspected embolism, heart failure or before major surgery
- thrombophilia screen, autoantibodies and inflammatory markers in young patients, those without risk factors, or those with unexplained graft thrombosis
- HIV serology, hepatitis serology and sickle cell screening according to local practice and clinical suspicion

Cardiac assessment before major open surgery follows the perioperative guidelines of the European Society of Cardiology and the American College of Cardiology and American Heart Association: assess functional capacity and clinical risk factors, and reserve stress testing for patients in whom the result would change management. Optimising medical therapy matters more than routine coronary revascularisation, which has not been shown to improve outcomes before vascular surgery in stable patients.`,
        },
      ],
    },
    {
      title: `Best Medical Therapy and Managing Claudication`,
      content: `Best medical therapy (BMT) is indicated for every patient with PAD, symptomatic or not, and continues for life after any intervention. Its purpose is to reduce myocardial infarction, stroke and cardiovascular death, to slow disease progression and to improve walking. It is the most cost-effective treatment the clinician can give, and in a resource-limited setting it is also the most achievable.`,
      subsections: [
        {
          title: `Smoking cessation`,
          content: `Stopping smoking is the single most important intervention. Advice should be clear, repeated at every visit and recorded. Brief advice, behavioural support and pharmacotherapy together give the best quit rates. Options include:
- nicotine replacement therapy (patches with a short-acting form such as gum or lozenges for cravings)
- varenicline, started at 0.5 mg orally once daily for 3 days, then 0.5 mg twice daily for 4 days, then 1 mg twice daily to complete a 12-week course (a further 12 weeks may be given to those who have stopped)
- bupropion as an alternative, avoided in patients with seizures

Smokeless tobacco, cannabis smoking and second-hand smoke exposure should also be addressed. In thromboangiitis obliterans complete abstinence from all tobacco is the only treatment that halts the disease.`,
        },
        {
          title: `Antithrombotic therapy`,
          content: `All patients with symptomatic PAD should receive a single antiplatelet agent:
- aspirin 75–100 mg orally once daily, or
- clopidogrel 75 mg orally once daily, which in the CAPRIE trial gave a modest reduction in vascular events compared with aspirin, with the benefit most marked in the PAD subgroup; some guidelines (for example NICE and the ESC) prefer clopidogrel in PAD

For asymptomatic PAD the benefit of antiplatelet therapy is uncertain, and guidelines differ; it is reasonable in patients with other atherosclerotic disease or high risk.

Low-dose anticoagulation added to aspirin has changed practice in selected patients:
- the COMPASS trial showed that rivaroxaban 2.5 mg orally twice daily plus aspirin 100 mg daily reduced major adverse cardiovascular and limb events in patients with stable PAD or coronary disease, at the cost of more major bleeding
- the VOYAGER PAD trial showed the same combination reduced the composite of acute limb ischaemia, major amputation, myocardial infarction, stroke and cardiovascular death after lower limb revascularisation

Dual antiplatelet therapy (aspirin plus clopidogrel) is commonly given for a limited period after endovascular stenting, typically 1–6 months, although the evidence base is weak and practice varies. Full-dose anticoagulation is not indicated for PAD alone, but is used for atrial fibrillation and some high-risk bypass grafts. Always weigh bleeding risk, especially in elderly patients, those with renal impairment and those with peptic ulcer disease.`,
        },
        {
          title: `Lipid, blood pressure and glucose control`,
          content: `**Statins.** All patients with PAD should receive a high-intensity statin, such as atorvastatin 40–80 mg orally once daily or rosuvastatin 20–40 mg orally once daily, whatever the baseline cholesterol. Statins reduce cardiovascular events and limb events and improve graft and stent outcomes. The ESC 2024 guideline sets an LDL cholesterol target below 1.4 mmol/L with at least a 50% reduction from baseline; ezetimibe and, where available, PCSK9 inhibitors are added if targets are not reached.

**Blood pressure.** Treat hypertension to targets set by current guidelines; targets differ, with most recommending below 140/90 mmHg as a minimum and the ESC 2024 guideline suggesting a systolic pressure of 120–129 mmHg if tolerated. ACE inhibitors and angiotensin receptor blockers are preferred in many patients because of their cardiovascular benefit. Beta-blockers do not worsen claudication and should not be withheld when indicated for coronary disease. In CLTI, avoid aggressive lowering of blood pressure, which reduces limb perfusion pressure.

**Diabetes.** Good glycaemic control reduces microvascular complications and infection. SGLT2 inhibitors and GLP-1 receptor agonists have cardiovascular benefits; a signal of increased amputation with canagliflozin in the CANVAS programme has not been confirmed for the class, but caution is reasonable in patients with active foot ulceration. Every diabetic with PAD needs foot-care education and regular foot inspection.`,
        },
        {
          title: `Exercise therapy`,
          content: `Supervised exercise therapy (SET) is the first-line treatment for intermittent claudication and improves maximal walking distance substantially, often more than angioplasty alone for femoropopliteal disease in the medium term. A typical programme is:
- walking on a treadmill or track at a pace that brings on moderate claudication pain
- rest until the pain settles, then resume
- sessions of 30–60 minutes, at least three times a week, for at least 12 weeks

The mechanism includes improved muscle metabolism and mitochondrial function, better walking efficiency, endothelial improvement and collateral development. Where formal supervised programmes are not available, as in most Nigerian hospitals, a structured home-based walking programme with written instructions, a step counter or diary and regular review is a reasonable substitute and should be offered to every claudicant. Exercise therapy is not appropriate for patients with CLTI and open wounds.`,
        },
        {
          title: `Drugs for walking distance`,
          content: `Pharmacotherapy for claudication offers modest benefit and should be reserved for patients whose symptoms remain troublesome after BMT and exercise.
- **Cilostazol** 100 mg orally twice daily, taken 30 minutes before or 2 hours after food, is a phosphodiesterase-3 inhibitor with vasodilator and antiplatelet effects. It improves walking distance in some patients. It is contraindicated in heart failure of any severity, because oral phosphodiesterase-3 inhibitors increased mortality in patients with advanced heart failure, and European regulators also restrict its use in unstable angina, myocardial infarction or coronary intervention within the past 6 months, a history of serious tachyarrhythmia, and in patients already taking two or more antiplatelet or anticoagulant drugs. NICE does not recommend it, but other guidelines accept it as an option. Review after 3 months and stop if there is no benefit. Headache, palpitations and diarrhoea are common.
- **Naftidrofuryl oxalate** 100–200 mg orally three times daily is the only vasoactive drug recommended by NICE for claudication, reviewed after 3–6 months; it is not available in every country.
- Pentoxifylline is less effective and is not recommended by NICE.

Vasodilators, chelation therapy and vitamin supplements have no proven role. Prostanoids such as iloprost have been used in CLTI patients unsuitable for revascularisation, but evidence of benefit in limb salvage is weak.`,
        },
        {
          title: `A stepwise plan for intermittent claudication`,
          content: `The management of claudication is guided by the benign natural history of the limb and the high cardiovascular risk of the patient. The patient should be told clearly that the leg is unlikely to be lost, that walking will often improve with exercise, and that stopping smoking and taking tablets will protect the heart and brain as well as the leg.

A stepwise approach:
1. Confirm the diagnosis by ABI (with exercise testing if the resting ABI is normal) and exclude mimics.
2. Start BMT for life: smoking cessation, antiplatelet therapy, high-intensity statin, blood pressure and glucose control.
3. Begin supervised or structured exercise for at least 3 months.
4. Reassess walking distance and quality of life at about 3–6 months.
5. Consider cilostazol or naftidrofuryl if symptoms remain troublesome and there is no contraindication.
6. Consider imaging and revascularisation only if the patient still has lifestyle-limiting claudication despite these measures, has a lesion likely to be treated with durable success, and understands the risks.

Revascularisation for claudication is a quality-of-life procedure, not a limb-saving one. It should be offered only when the expected benefit is durable and the risks are low. Aorto-iliac lesions respond very well to angioplasty and stenting, with good long-term patency. Femoropopliteal lesions have lower durability, and the benefit of angioplasty over SET in the long term is modest. Bypass below the knee and tibial interventions for claudication alone are rarely justified, because failure may convert a claudicant into a patient with a threatened limb. A patient who continues to smoke is a poor candidate for any elective intervention for claudication.`,
        },
      ],
    },
    {
      title: `Chronic Limb-Threatening Ischaemia`,
      content: `CLTI is a surgical emergency in slow motion. Patients need admission or urgent review by a vascular team, with management of pain, infection, wound and comorbidity proceeding alongside the decision about revascularisation. The GVG recommend a structured approach summarised as PLAN: assess the Patient, the Limb and the ANatomy.`,
      subsections: [
        {
          title: `Initial assessment and stabilisation`,
          content: `On admission:
1. Assess for sepsis and treat it promptly: blood cultures, intravenous antibiotics covering Gram-positive, Gram-negative and anaerobic organisms according to local antibiograms, fluid resuscitation and glycaemic control.
2. Drain pus and remove necrotic, infected tissue urgently. A wet gangrenous foot with spreading infection needs drainage or a guillotine (open) amputation before any revascularisation; ischaemia is addressed once the sepsis is controlled.
3. Control pain with regular paracetamol and opioids, titrated; rest pain is severe and disturbs sleep.
4. Protect the heels and the contralateral limb from pressure injury, with heel offloading and careful positioning.
5. Optimise heart failure, anaemia, renal function, nutrition and diabetes.
6. Start or continue BMT.
7. Stage the limb with WIfI and record the ABI, toe pressures and photographs of the wound.

Dry gangrene of a toe without infection can be left to demarcate while revascularisation is planned, and it may autoamputate. Wet gangrene, abscess or ascending infection cannot wait.`,
        },
        {
          title: `Patient risk and goals of care`,
          content: `The patient assessment asks whether revascularisation is appropriate at all. Factors that weigh against attempting limb salvage include:
- a non-ambulatory patient who is bedbound, particularly with fixed flexion contracture of the knee or hip
- very limited life expectancy from advanced malignancy or severe comorbidity
- extensive tissue loss with an unsalvageable foot, such as destruction of most of the heel and calcaneum or midfoot
- severe dementia or inability to cooperate with prolonged wound care

For these patients, primary amputation or palliative care may be the right choice. GVG suggest estimating perioperative and 2-year survival; patients unlikely to survive 2 years tend to be offered endovascular treatment rather than bypass if revascularisation is pursued, because bypass benefits emerge with time and its early risks are higher. These decisions should be shared with the patient and family, with honest discussion about the risk of failure, repeated procedures, prolonged hospital stay and cost.`,
        },
        {
          title: `Choosing endovascular or open revascularisation`,
          content: `For patients in whom limb salvage is appropriate, the choice between endovascular therapy and bypass depends on the patient's risk, the WIfI stage, the anatomy (GLASS stage) and the availability of a good autologous vein.

Two landmark randomised trials inform the decision:
- **BASIL** (Bypass versus Angioplasty in Severe Ischaemia of the Leg, published 2005) found similar amputation-free survival at 2 years for a bypass-first and a balloon angioplasty-first strategy in infrainguinal disease, but in a later analysis of patients who survived beyond 2 years, bypass first was associated with better subsequent overall survival; the outcome of prosthetic bypass was poor, and the outcome of bypass after failed angioplasty was worse than that of bypass first
- **BEST-CLI** (published 2022) found that in patients with an adequate single-segment great saphenous vein, surgical bypass was superior to endovascular therapy for the composite of major adverse limb events or death, chiefly by reducing reintervention and amputation; in those without adequate vein, outcomes were similar

The BASIL-2 trial, published in 2023, studied infrapopliteal disease and found that a best endovascular treatment-first strategy gave better amputation-free survival than a vein bypass-first strategy, mainly through fewer deaths in the endovascular group.

A practical synthesis for examinations:
- average-risk patient, GLASS stage III anatomy and good great saphenous vein: bypass is generally preferred
- high-risk patient, limited life expectancy or no usable vein: endovascular first
- GLASS stage I anatomy: endovascular first
- infrapopliteal disease alone: endovascular first is reasonable in many patients
- inflow disease is treated before outflow disease, often with angioplasty and stenting of the iliac artery and common femoral endarterectomy in a hybrid procedure`,
        },
        {
          title: `No-option patients`,
          content: `Some patients have no revascularisation option because there is no suitable target vessel, or because previous attempts have failed. Options include optimal wound care and offloading, infection control, pain relief, and, in selected centres, deep venous arterialisation, which redirects arterial blood into the pedal veins and has shown encouraging early results in the PROMISE studies but remains a specialist procedure. Spinal cord stimulation and intermittent pneumatic compression have weak evidence. Hyperbaric oxygen has not shown a convincing benefit for ischaemic wounds in randomised trials and is not a substitute for revascularisation. Negative pressure wound therapy can help prepare a wound bed after debridement once perfusion is adequate, but it should not be applied over an unperfused, necrotic wound. Cell therapy and gene therapy remain experimental. When the limb cannot be saved and is causing intractable pain or sepsis, a well-performed major amputation is the treatment that restores the patient's health.`,
        },
      ],
    },
    {
      title: `Revascularisation: Procedures and Principles`,
      content: `Whatever the technique, the aims are the same: restore inflow, provide unobstructed straight-line flow to at least one tibial artery reaching the foot, preferably to the angiosome of the wound, and maintain the result with BMT and surveillance.`,
      subsections: [
        {
          title: `Endovascular therapy`,
          content: `Endovascular procedures are performed under local anaesthesia through a percutaneous femoral (or, increasingly, radial, brachial or pedal) puncture.
- **Percutaneous transluminal angioplasty (PTA)**: a balloon is inflated across the lesion, fracturing the plaque and stretching the wall. Lesions may be crossed through the lumen or by a subintimal route.
- **Stents**: balloon-expandable stents are used in the common iliac arteries for precise placement; self-expanding nitinol stents are used in the external iliac and femoropopliteal segments; covered stents in selected lesions and for rupture.
- **Drug-coated balloons and drug-eluting stents**: paclitaxel or sirolimus reduce restenosis in the femoropopliteal segment. A 2018 meta-analysis raised concern about late mortality with paclitaxel devices; subsequent larger analyses and patient-level data did not confirm a mortality signal, and regulators have relaxed their warnings, but practitioners should remain aware of the controversy.
- **Atherectomy and intravascular lithotripsy** are adjuncts for heavily calcified lesions, with limited high-quality evidence.

Complications include puncture-site haematoma, false aneurysm, arteriovenous fistula, dissection, distal embolisation, vessel rupture, acute thrombosis and contrast nephropathy. Restenosis from neointimal hyperplasia is the main cause of late failure. The advantages are lower immediate risk, short hospital stay and the preservation of future surgical options, which is why endovascular therapy is chosen first for many elderly and high-risk patients.`,
        },
        {
          title: `Aorto-iliac reconstruction`,
          content: `Open operations for aorto-iliac disease are:
- **Aortobifemoral bypass** with a bifurcated Dacron graft, through a midline or retroperitoneal approach; the proximal anastomosis is placed just below the renal arteries, end-to-end or end-to-side, and the distal limbs are tunnelled behind the ureters to the femoral arteries. Patency is excellent, commonly quoted at about 85–90% at 5 years, but the operation carries the risks of major abdominal surgery, including myocardial infarction, renal failure, colonic ischaemia, ureteric injury and, in men, sexual dysfunction from damage to the autonomic plexus.
- **Iliofemoral bypass** for unilateral disease with a healthy proximal common iliac artery.
- **Extra-anatomic bypass** for high-risk patients or an infected abdomen: femorofemoral crossover graft for unilateral iliac occlusion with a good donor iliac artery, and axillo-(bi)femoral bypass when both iliac systems are occluded. These have lower patency than anatomical bypass but avoid laparotomy.

Today most aorto-iliac stenoses and many occlusions are treated by angioplasty and stenting (including covered endovascular reconstruction of the aortic bifurcation), and open surgery is reserved for extensive disease, failed endovascular treatment, or associated aneurysm.`,
        },
        {
          title: `Common femoral endarterectomy and profundaplasty`,
          content: `The common femoral artery is a flexion point and a poor site for stents, so disease here is usually treated by open endarterectomy. Through a vertical groin incision, the common, superficial and profunda femoris arteries are exposed and controlled. After systemic heparin, the artery is opened longitudinally, the plaque is removed in the correct plane between the diseased intima and the media, the distal end point is secured (with tacking sutures if needed) and the arteriotomy is closed with a patch of vein or synthetic material, extending onto the profunda (profundaplasty) when its origin is narrowed. A good profunda can keep a leg alive with an occluded SFA, and profundaplasty alone may relieve rest pain in selected patients. Femoral endarterectomy is commonly combined with iliac stenting as a hybrid procedure.`,
        },
        {
          title: `Infrainguinal bypass: operative principles`,
          content: `A femoropopliteal or femorodistal bypass carries blood from a healthy inflow artery, usually the common femoral artery, to a healthy outflow artery beyond the disease: the above-knee or below-knee popliteal artery, a tibial artery, or the dorsalis pedis.

The key steps of a femoral to below-knee popliteal bypass with reversed great saphenous vein:
1. Confirm adequate inflow (strong femoral pulse, normal iliac imaging) and a suitable target with run-off into the foot.
2. Mark the great saphenous vein by duplex preoperatively.
3. Expose the common femoral artery and its branches through a groin incision, and the below-knee popliteal artery through a medial incision behind the tibia, retracting the gastrocnemius posteriorly and dividing the soleus origin if needed.
4. Harvest the vein through continuous or skip incisions with minimal handling, ligating tributaries flush; distend it gently with heparinised blood or saline to check for leaks.
5. Reverse the vein, so that its valves do not obstruct flow, or leave it in situ and destroy the valves with a valvulotome.
6. Tunnel the graft anatomically, deep to sartorius and through the popliteal fossa between the heads of gastrocnemius, avoiding twisting or kinking.
7. Give systemic heparin (commonly about 5,000 units or 70–100 units/kg intravenously) before clamping.
8. Perform the anastomoses end-to-side with fine continuous monofilament non-absorbable sutures (for example polypropylene 5/0 or 6/0 proximally and 6/0 or 7/0 for tibial arteries), sewing from the inside out on the artery to tack down plaque.
9. Assess the result: palpable graft pulse, Doppler signals in the foot, and ideally completion angiography or duplex.
10. Close in layers over the graft, avoiding tension, with careful skin closure; wound complications are common.

Conduit choice is crucial. Autologous great saphenous vein gives the best patency, particularly below the knee; alternatives are the small saphenous vein, arm veins or spliced veins. Prosthetic grafts (PTFE or Dacron) perform acceptably above the knee but poorly to below-knee and tibial targets; vein cuffs or patches at the distal anastomosis are sometimes used to improve prosthetic patency.`,
        },
        {
          title: `Graft surveillance and follow-up`,
          content: `Vein grafts develop stenoses, usually at valve sites or anastomoses, in a significant minority of patients during the first 2 years; most occur within the first year. Detecting these by duplex surveillance and correcting them before the graft occludes improves secondary patency. Many units perform duplex at about 6 weeks, 3, 6 and 12 months and then annually, although a randomised trial (VGST) did not show a clear benefit of intensive surveillance over clinical review, and practice varies. Prosthetic grafts fail suddenly and gain less from surveillance.

Graft failure follows a time pattern:
- early (within 30 days): technical error, poor inflow or run-off, unsuitable conduit, hypercoagulability
- intermediate (30 days to 2 years): neointimal hyperplasia at anastomoses or valve sites
- late (after 2 years): progression of atherosclerosis in inflow or outflow vessels

All patients continue BMT and smoking cessation, and are reviewed for the opposite limb and for coronary and carotid disease.`,
        },
      ],
    },
    {
      title: `Amputation in Peripheral Arterial Disease`,
      content: `Major amputation is not a failure of care when it is the right treatment; a poorly timed or poorly performed amputation is. In Nigeria many patients with ischaemic limbs present too late for salvage, and the general surgeon must be able to perform a good below-knee or above-knee amputation and arrange rehabilitation.`,
      subsections: [
        {
          title: `Indications and level selection`,
          content: `Indications for major amputation in PAD:
- unreconstructable ischaemia with intractable rest pain or extensive gangrene
- life-threatening sepsis from a foot that cannot be saved
- failed revascularisation with a non-viable or useless limb
- a non-ambulatory patient with tissue loss in whom revascularisation offers no functional gain
- primary amputation in a patient whose foot is unsalvageable because of extensive necrosis

Minor amputations of toes, rays and transmetatarsal amputations are used to remove necrotic tissue in a foot that has adequate perfusion or has been revascularised.

The level is chosen to give the best chance of healing with the best function. A below-knee (transtibial) amputation preserves the knee and greatly improves the chance of walking with a prosthesis, because walking with an above-knee prosthesis needs much more energy. Healing is likely at the below-knee level when the popliteal pulse is present, when skin at the proposed level is warm and bleeds on incision, and, if measured, when TcPO2 at the level is above about 30–40 mmHg. A through-knee or above-knee (transfemoral) amputation is preferred in a bedbound patient, a patient with a fixed knee flexion contracture, or when the below-knee skin is ischaemic or infected.`,
        },
        {
          title: `Technique and staged amputation`,
          content: `In a septic limb, a staged approach is safer: first a guillotine amputation at the ankle or just above it to control sepsis, followed after a few days, once the infection has settled, by a definitive amputation with closure. Principles of a below-knee amputation with a long posterior myocutaneous flap (Burgess technique):
- the tibia is divided about 10–15 cm below the tibial tuberosity, with its anterior edge bevelled and the fibula divided 1–2 cm shorter
- a long posterior flap of gastrocnemius and skin is fashioned, with the soleus usually excised to reduce bulk
- nerves are pulled down gently and divided cleanly so that they retract away from the scar; major vessels are ligated individually
- the flap is brought forward without tension, with careful haemostasis, and closed in layers
- the stump is protected from trauma, and the knee is kept straight to prevent flexion contracture

The skew flap and sagittal flap techniques are alternatives. A tourniquet is usually avoided in ischaemic limbs.`,
        },
        {
          title: `After amputation`,
          content: `Mortality after major amputation in PAD is high, both in the early postoperative period and in the following year, reflecting the severity of underlying disease. Complications include stump haematoma, wound breakdown and infection, stump necrosis requiring revision to a higher level, phantom limb pain, flexion contracture, falls, contralateral limb loss and depression. Early mobilisation, physiotherapy, attention to the opposite foot, pain management and psychological support all matter. Prosthetic limbs are costly and are often unavailable or unaffordable outside major centres in Nigeria, so early referral to a rehabilitation and prosthetics service, and frank discussion with the family about cost, should begin before discharge.`,
        },
      ],
    },
    {
      title: `Acute-on-Chronic Ischaemia and Complications`,
      content: `Patients with chronic PAD may deteriorate suddenly, and every treatment for PAD has its own complications. Acute limb ischaemia is covered in detail in its own article, but the surgeon managing PAD must recognise it immediately.`,
      subsections: [
        {
          title: `Acute deterioration in a limb with PAD`,
          content: `Acute ischaemia presents with the "6 Ps": pain, pallor, pulselessness, perishing cold, paraesthesia and paralysis. The last two indicate a threatened limb. The Rutherford classification of acute limb ischaemia guides urgency.

| Category | Description | Sensory loss | Muscle weakness | Arterial Doppler | Venous Doppler |
|---|---|---|---|---|---|
| I Viable | Not immediately threatened | None | None | Audible | Audible |
| IIa Marginally threatened | Salvageable if treated promptly | Minimal (toes) or none | None | Often inaudible | Audible |
| IIb Immediately threatened | Salvageable with immediate revascularisation | More than toes, rest pain | Mild to moderate | Inaudible | Audible |
| III Irreversible | Major tissue loss or permanent nerve damage inevitable | Profound, anaesthetic | Profound, paralysis (rigor) | Inaudible | Inaudible |

Embolism and thrombosis must be distinguished:

| Feature | Embolism | Thrombosis in situ |
|---|---|---|
| Onset | Sudden, often severe | Less abrupt; may follow worsening claudication |
| Source | Atrial fibrillation, rheumatic mitral disease, recent myocardial infarction, aneurysm | None; pre-existing PAD or failing graft |
| Previous claudication | Usually absent | Usually present |
| Contralateral pulses | Normal | Often reduced or absent |
| Collaterals | Few, so severe ischaemia | Well developed, so less severe |
| Usual treatment | Embolectomy with a Fogarty catheter | Thrombolysis, angioplasty or bypass guided by imaging |

Immediate management: give unfractionated heparin intravenously (commonly a bolus of 5,000 units or 80 units/kg followed by an infusion adjusted to the APTT) unless contraindicated, give analgesia and oxygen, and arrange urgent revascularisation according to the category. Category III limbs need primary amputation, not revascularisation, because restoring flow to dead muscle releases potassium, myoglobin and acid that can cause cardiac arrest and renal failure. After revascularisation of a limb ischaemic for several hours, watch for compartment syndrome and perform four-compartment fasciotomy of the calf through two incisions when indicated.`,
        },
        {
          title: `Complications of revascularisation`,
          content: `| Complication | Main features and management |
|---|---|
| Haemorrhage | Anastomotic or puncture-site bleeding; return to theatre or compression |
| Early graft thrombosis | Loss of pulse or Doppler signal; urgent re-exploration and thrombectomy, correcting any technical cause |
| Wound infection and lymph leak | Common in groin incisions; antibiotics, drainage; lymphocele may need aspiration or exploration |
| Graft infection | Pain, sinus, false aneurysm or bleeding; prosthetic infection usually requires excision and extra-anatomic or autologous reconstruction |
| Compartment syndrome | After revascularisation of acutely ischaemic limbs; fasciotomy |
| Reperfusion injury | Hyperkalaemia, acidosis, myoglobinuria and acute kidney injury; fluids, monitoring and early dialysis if needed |
| False aneurysm | At anastomoses or puncture sites; ultrasound-guided thrombin injection or surgical repair |
| Contrast nephropathy | Rise in creatinine within 48–72 hours; prevention by hydration and minimal contrast |
| Systemic complications | Myocardial infarction, stroke, pneumonia, venous thromboembolism |`,
        },
        {
          title: `Prognosis`,
          content: `The prognosis of PAD is dominated by cardiovascular death. Patients with claudication have a markedly higher risk of death than age-matched controls, and patients with CLTI have one of the worst prognoses in surgical practice, comparable with many cancers. Prognosis worsens with lower ABI, continued smoking, diabetes, renal failure and tissue loss. An ABI above 1.40 from calcification also predicts increased cardiovascular mortality. The outcome for the limb depends on WIfI stage, the success and durability of revascularisation, control of infection and the quality of wound care. BMT, especially statins and smoking cessation, improves survival and limb outcomes and is the most important determinant of long-term prognosis that the clinician can influence.`,
        },
      ],
    },
    {
      title: `Special Groups and Non-atherosclerotic Causes`,
      content: `PAD is not one disease. Age, sex, diabetes, renal failure and pregnancy change the presentation and the management, and young patients often have a non-atherosclerotic cause that must not be missed.`,
      subsections: [
        {
          title: `Young adults with limb ischaemia`,
          content: `A patient under about 50 years with limb ischaemia needs a search for an unusual cause.

| Condition | Typical patient | Key features | Management principles |
|---|---|---|---|
| Thromboangiitis obliterans (Buerger's disease) | Young male smoker, sometimes cannabis or smokeless tobacco user | Distal limb ischaemia in legs and often hands, foot or instep claudication, migratory superficial thrombophlebitis, digital ulcers and gangrene; corkscrew collaterals on angiography | Complete cessation of all tobacco; wound care; prostanoids in some; revascularisation rarely possible; minor amputations; sympathectomy has been used |
| Popliteal artery entrapment syndrome | Young athletic adult | Calf claudication; pulses diminish on active plantar flexion; abnormal relation of the artery to the medial head of gastrocnemius | Surgical release, with bypass if the artery is damaged |
| Cystic adventitial disease | Young or middle-aged man | Mucoid cyst in the popliteal artery wall; "scimitar sign" on angiography | Cyst evacuation or resection with vein interposition |
| Takayasu arteritis | Young woman | Constitutional symptoms, absent pulses, bruits, upper limb more than lower limb; raised inflammatory markers | Corticosteroids and immunosuppression; surgery when inflammation is quiescent |
| Premature atherosclerosis | Smoker, diabetic, familial hypercholesterolaemia, HIV | Typical atherosclerotic pattern | BMT and standard management; test lipids |
| Embolism | Rheumatic heart disease, atrial fibrillation, endocarditis | Sudden ischaemia | Anticoagulation, embolectomy, treat the source |

Thromboangiitis obliterans should be distinguished from atherosclerosis: it begins distally, involves medium and small arteries and veins, affects the upper limbs too, and is driven directly by tobacco.`,
        },
        {
          title: `Diabetes, renal failure and the elderly`,
          content: `People with diabetes have more distal disease, more calcification, more infection and a higher amputation risk. Every diabetic foot ulcer needs assessment of perfusion with pulses, ABI and toe pressures, and every diabetic with PAD needs a multidisciplinary approach that combines vascular, diabetic, orthopaedic and wound-care expertise.

Patients on dialysis have heavily calcified, diffuse disease, poor wound healing and high mortality after any intervention. Revascularisation outcomes are worse, and careful selection is needed.

Elderly patients more often have multiple comorbidities, frailty, cognitive impairment and limited mobility. Frailty predicts poor outcomes after revascularisation and amputation. Endovascular first is often preferred, and goals of care should be discussed early. Elderly women often present with atypical symptoms and more advanced disease.`,
        },
        {
          title: `Women, pregnancy and children`,
          content: `Women with PAD are less likely to have typical claudication, more likely to be undertreated with statins and antiplatelet agents, and have smaller arteries that complicate endovascular and open procedures. Specific attention to their risk-factor management is needed.

Atherosclerotic PAD in pregnancy is rare. Limb ischaemia in a pregnant woman more often reflects embolism (from rheumatic heart disease, peripartum cardiomyopathy or endocarditis), arteritis or arterial dissection. Statins are contraindicated in pregnancy, low-dose aspirin is generally considered safe, and low-molecular-weight heparin is the anticoagulant of choice, because warfarin is teratogenic and direct oral anticoagulants are not recommended. Iodinated contrast and radiation should be minimised, with duplex ultrasound used first.

Chronic PAD is rare in children. Limb ischaemia in children usually follows arterial catheterisation (for example after cardiac catheterisation through the femoral artery), trauma (particularly supracondylar fractures in the arm), sepsis with purpura fulminans, embolism, congenital anomalies or vasculitis. In neonates and young children many catheter-related thromboses are treated with anticoagulation, and collateral development is often good, but limb-length discrepancy may follow. Management of these children belongs with paediatric surgical, vascular and haematological teams.`,
        },
        {
          title: `HIV and sickle cell disease`,
          content: `HIV infection is associated with an increased risk of atherosclerosis and has also been linked, especially in reports from South Africa, to a distinct large-vessel vasculopathy with occlusive and aneurysmal disease in relatively young patients. Antiretroviral therapy itself may contribute to dyslipidaemia. HIV testing should be offered to young patients with unexplained arterial disease.

Sickle cell disease more commonly causes leg ulcers from venous hypertension and microvascular occlusion than large-artery PAD, but cerebral vasculopathy and occasional peripheral arterial events occur. Leg ulcers in sickle cell disease should not be confused with ischaemic ulcers; the pulses and ABI are usually normal.`,
        },
      ],
    },
    {
      title: `PAD Practice in Resource-limited Settings`,
      content: `Most Nigerian hospitals cannot offer duplex scanning on demand, CT angiography without cost to the patient, endovascular therapy or prosthetic grafts. Good care is still possible if the essentials are done well and the patient is referred in time.`,
      subsections: [
        {
          title: `What every hospital can do`,
          content: `Every hospital with a surgical clinic can:
- check all lower limb pulses in every diabetic, smoker and hypertensive over 50 years and record them
- measure the ABI with a handheld Doppler and a standard cuff, which costs little and can be taught to nurses and house officers
- deliver BMT with inexpensive generic drugs: aspirin, a statin, an ACE inhibitor, and diabetes control
- give smoking-cessation advice at every visit
- prescribe a structured home walking programme for claudicants
- educate diabetics on daily foot inspection, proper footwear and avoidance of barefoot walking, hot-water soaks and self-treatment of corns
- recognise CLTI and sepsis early, drain infection, debride necrotic tissue and protect the heel
- perform a good below-knee or above-knee amputation when it is indicated`,
        },
        {
          title: `Referral and limb salvage networks`,
          content: `Patients with CLTI who are candidates for limb salvage should be referred early to a centre with vascular expertise, ideally before gangrene spreads. Referral letters should include the pulses, ABI, a description and photograph of the wound, renal function and glucose, and the current drugs. Where formal angiography is unavailable, duplex mapping or on-table angiography can guide bypass with autologous vein, which is cheaper than prosthetic material and gives better patency. Multidisciplinary diabetic foot clinics combining surgeons, physicians, nurses and orthotists reduce amputation rates and are achievable in Nigerian teaching hospitals.`,
        },
        {
          title: `Barriers and how to reduce them`,
          content: `Common barriers include late presentation, cost of investigations and surgery, absence of health insurance for most patients, belief in traditional healers, fear of amputation and stigma, and limited access to prosthetics and rehabilitation. Practical measures:
- start counselling about the possibility of amputation early, honestly and with the family present, rather than presenting it as a last-minute decision
- avoid unnecessary imaging; use the clinical examination and ABI to decide who needs referral
- use inexpensive generic medicines and simple dressings, avoiding costly topical agents with no proven benefit
- educate patent medicine vendors, primary health workers and community leaders about the danger signs of the ischaemic and diabetic foot
- record outcomes in a simple local register so that the unit can audit amputation rates and timeliness of care`,
        },
      ],
    },
  ],

  keyPoints: [
    `PAD is a marker of systemic atherosclerosis; most patients with PAD die of myocardial infarction or stroke, not of limb loss.`,
    `Smoking is the strongest modifiable risk factor, and diabetes produces distal, calcified, infection-prone disease with the highest amputation risk.`,
    `Claudication is usually stable: over 5 years only about 5–10% progress to CLTI and about 1–3% need a major amputation.`,
    `The level of claudication indicates the level of disease, usually one segment above the painful muscle; calf claudication from distal SFA disease is commonest.`,
    `An ABI of 0.90 or less confirms PAD; an ABI above 1.40 indicates incompressible arteries and needs toe pressures or TcPO2.`,
    `CLTI means rest pain, ulceration or gangrene for more than 2 weeks with objective ischaemia; stage it with WIfI and treat infection first.`,
    `Every patient with PAD needs lifelong best medical therapy: smoking cessation, antiplatelet therapy, high-intensity statin, blood pressure and glucose control.`,
    `Supervised or structured exercise is first-line treatment for claudication; cilostazol helps some patients but is contraindicated in heart failure.`,
    `Revascularisation for claudication is a quality-of-life decision; for CLTI it is a limb-saving decision taken with the patient's risk, the anatomy and the available vein.`,
    `Autologous great saphenous vein is the best conduit for infrainguinal bypass, especially below the knee.`,
    `Inflow must be restored before outflow; common femoral disease is treated by endarterectomy rather than stenting.`,
    `A below-knee amputation preserves function far better than an above-knee amputation and should be chosen whenever healing is likely and the patient may walk.`,
  ],

  examTips: [
    `Always measure blood pressure in both arms when calculating the ABI and use the higher brachial pressure; state this explicitly in a viva or OSCE station.`,
    `Know Fontaine and Rutherford side by side, and be able to say that Fontaine III–IV and Rutherford 4–6 are CLTI.`,
    `When asked for the management of claudication, start with risk-factor modification and exercise before any mention of angioplasty or surgery; examiners penalise candidates who jump to intervention.`,
    `In a diabetic with a normal or high ABI and a non-healing foot ulcer, say that the ABI is unreliable because of medial calcification and that you would measure toe pressures.`,
    `For a long case with a gangrenous foot, structure the answer as PLAN: patient fitness and goals, limb staging with WIfI, then anatomy, with sepsis control before revascularisation.`,
    `Be ready to compare BASIL and BEST-CLI briefly: bypass with good vein gives durable results in fit patients; endovascular first suits high-risk patients and those without vein.`,
    `Distinguish embolism from thrombosis in situ in a table, and remember that category III acute ischaemia needs amputation rather than revascularisation.`,
  ],

  clinicalPearls: [
    `Ask how the patient sleeps: a patient who sleeps sitting in a chair or with the leg hanging over the bed has rest pain until proved otherwise.`,
    `A swollen, red, dependent foot in an elderly patient may be "sunset foot" from ischaemia rather than cellulitis; elevate it and watch it blanch.`,
    `An easily felt, wide popliteal pulse is an aneurysm until proved otherwise; check the other side and the abdominal aorta.`,
    `Never put a dressing, bandage or splint tightly around an ischaemic foot or leg; pressure necrosis of the heel can cost the limb.`,
    `The profunda femoris is the lifeline of the leg with an occluded SFA; protect it at every groin operation.`,
    `A Doppler signal is not a pulse: an audible monophasic signal at the ankle can still mean severe ischaemia, so record the pressure, not just the presence of sound.`,
    `In a young smoker with ischaemic fingers as well as toes, think of thromboangiitis obliterans and insist on complete abstinence from all tobacco, including snuff and cannabis.`,
    `Before contrast angiography in a diabetic, check renal function and hydrate; contrast nephropathy can turn a limb-saving procedure into a life-threatening one.`,
  ],

  commonMistakes: [
    `Ordering CT angiography for every claudicant: imaging is for planning intervention, not for diagnosis, and exposes the patient to contrast and cost.`,
    `Accepting a normal ABI in a diabetic or dialysis patient with a foot ulcer, without toe pressures or waveform analysis.`,
    `Revascularising an infected gangrenous foot before draining the pus and removing necrotic tissue, allowing sepsis to progress.`,
    `Prescribing cilostazol to a patient with heart failure, or continuing it beyond 3 months without benefit.`,
    `Forgetting statins and antiplatelet therapy after a successful angioplasty or bypass, so that the patient dies of a myocardial infarction with a patent graft.`,
    `Performing an above-knee amputation by default when a below-knee amputation would heal and allow the patient to walk.`,
    `Attributing walking leg pain to PAD in a patient with normal pulses and ABI and classical features of lumbar canal stenosis.`,
    `Assuming that a diabetic has untreatable "small vessel disease" and failing to refer for revascularisation of tibial occlusions.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Sidawy AN, Perler BA, eds. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023.`,
    `Conte MS, Bradbury AW, Kolh P, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg. 2019;69(6S):3S–125S.`,
    `Norgren L, Hiatt WR, Dormandy JA, et al. Inter-Society Consensus for the Management of Peripheral Arterial Disease (TASC II). J Vasc Surg. 2007;45(Suppl S):S5–S67.`,
    `Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease. Circulation. 2024;149(24):e1313–e1410.`,
    `Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538–3700.`,
    `National Institute for Health and Care Excellence. Peripheral arterial disease: diagnosis and management (CG147). London: NICE; 2012, updated 2020.`,
    `Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.`,
    `Fowkes FGR, Rudan D, Rudan I, et al. Comparison of global estimates of prevalence and risk factors for peripheral artery disease in 2000 and 2010: a systematic review and analysis. Lancet. 2013;382(9901):1329–1340.`,
    `Song P, Rudan D, Zhu Y, et al. Global, regional, and national prevalence and risk factors for peripheral artery disease in 2015: an updated systematic review and analysis. Lancet Glob Health. 2019;7(8):e1020–e1030.`,
    `Adam DJ, Beard JD, Cleveland T, et al. Bypass versus angioplasty in severe ischaemia of the leg (BASIL): multicentre, randomised controlled trial. Lancet. 2005;366(9501):1925–1934.`,
    `Farber A, Menard MT, Conte MS, et al. Surgery or endovascular therapy for chronic limb-threatening ischemia. N Engl J Med. 2022;387(25):2305–2316.`,
    `Bradbury AW, Moakes CA, Popplewell M, et al. A vein bypass first versus a best endovascular treatment first revascularisation strategy for patients with chronic limb threatening ischaemia who required an infra-popliteal, with or without an additional more proximal infra-inguinal revascularisation procedure to restore limb perfusion (BASIL-2): an open-label, randomised, multicentre, phase 3 trial. Lancet. 2023;401(10390):1798–1809.`,
    `CAPRIE Steering Committee. A randomised, blinded, trial of clopidogrel versus aspirin in patients at risk of ischaemic events (CAPRIE). Lancet. 1996;348(9038):1329–1339.`,
    `Anand SS, Bosch J, Eikelboom JW, et al. Rivaroxaban with or without aspirin in patients with stable peripheral or carotid artery disease: an international, randomised, double-blind, placebo-controlled trial (COMPASS). Lancet. 2018;391(10117):219–229.`,
    `Bonaca MP, Bauersachs RM, Anand SS, et al. Rivaroxaban in peripheral artery disease after revascularization. N Engl J Med. 2020;382(21):1994–2004.`,
    `Aboyans V, Criqui MH, Abraham P, et al. Measurement and interpretation of the ankle-brachial index: a scientific statement from the American Heart Association. Circulation. 2012;126(24):2890–2909.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old retired civil servant who smokes 20 cigarettes a day complains of cramping pain in his right calf after walking about 150 m, relieved within 2 minutes of standing still. His right femoral pulse is normal, but the popliteal and foot pulses are absent. Which arterial segment is most likely diseased?`,
      options: [
        `Right common iliac artery`,
        `Right internal iliac artery`,
        `Right superficial femoral artery in the adductor canal`,
        `Right anterior tibial artery`,
        `Infrarenal abdominal aorta`,
      ],
      correctAnswer: 2,
      explanation: `Calf claudication with a normal femoral pulse and absent popliteal and pedal pulses localises disease to the femoropopliteal segment, and the distal superficial femoral artery in the adductor canal is the commonest site of lower limb atherosclerotic occlusion. Common iliac and aortic disease would reduce the femoral pulse and typically cause thigh or buttock pain. Internal iliac disease causes buttock claudication and erectile dysfunction with normal leg pulses. Isolated tibial disease would leave the popliteal pulse intact.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old man has the following Doppler systolic pressures: right brachial 150 mmHg, left brachial 120 mmHg, right dorsalis pedis 90 mmHg, right posterior tibial 105 mmHg. What is his right ABI, and how should it be interpreted?`,
      options: [
        `0.70: peripheral arterial disease`,
        `0.60: moderate disease`,
        `0.88: borderline, no disease`,
        `0.75: normal for his age`,
        `0.80: requires toe pressures before any conclusion`,
      ],
      correctAnswer: 0,
      explanation: `The ABI is the higher ankle pressure on that side (105 mmHg) divided by the higher of the two brachial pressures (150 mmHg), giving 0.70. An ABI of 0.90 or less confirms PAD, and 0.70 lies at the border of mild and moderate disease. Using the lower ankle pressure gives 0.60, and using the lower brachial pressure gives 0.88, both methodological errors. An ABI of 0.70 is never normal at any age, and toe pressures are needed only when arteries are incompressible.`,
    },
    {
      id: 'q3',
      question: `A 67-year-old woman with type 2 diabetes for 20 years and stage 4 chronic kidney disease has a non-healing ulcer on the tip of her right big toe. Foot pulses are not palpable. Her ABI is 1.55 on the right. What is the most appropriate next investigation of limb perfusion?`,
      options: [
        `Repeat the ABI after 10 minutes of supine rest`,
        `Exercise treadmill ABI`,
        `Catheter digital subtraction angiography`,
        `Contrast CT angiography of both legs`,
        `Toe pressure and toe–brachial index`,
      ],
      correctAnswer: 4,
      explanation: `An ABI above 1.40 indicates incompressible, calcified tibial arteries, common in long-standing diabetes and chronic kidney disease, so it cannot be used to exclude ischaemia. Digital arteries are usually spared from calcification, so toe pressure and toe–brachial index give a reliable measure of perfusion; a toe pressure below 30 mmHg indicates CLTI. Repeating the ABI or exercising will not overcome calcification. CTA and DSA are anatomical studies, carry contrast risk in stage 4 CKD, and are done only once intervention is planned.`,
    },
    {
      id: 'q4',
      question: `A 61-year-old trader has had calf claudication at 300 m for a year. He stopped smoking 6 months ago and takes aspirin and atorvastatin. His ABI is 0.78. He asks for "an operation to open the artery". What is the most appropriate next step?`,
      options: [
        `Arrange CT angiography to plan angioplasty`,
        `Start a supervised or structured walking programme for at least 3 months`,
        `Refer for femoropopliteal bypass with great saphenous vein`,
        `Add warfarin to his current treatment`,
        `Start cilostazol and arrange angioplasty if it fails within 2 weeks`,
      ],
      correctAnswer: 1,
      explanation: `For intermittent claudication, best medical therapy plus supervised or structured exercise for at least 3 months is first-line treatment and substantially improves walking distance. Imaging and revascularisation are considered only for lifestyle-limiting symptoms that persist despite these measures. Bypass for mild claudication exposes him to operative risk for a benign condition. Warfarin has no role in PAD alone and increases bleeding. Cilostazol may be tried later, but its benefit should be reviewed after 3 months, not 2 weeks.`,
    },
    {
      id: 'q5',
      question: `A 70-year-old man with claudication at 100 m despite 6 months of exercise therapy and best medical therapy asks about drug treatment. He has ischaemic cardiomyopathy with an ejection fraction of 30% and ankle oedema. Which drug should be avoided?`,
      options: [
        `Clopidogrel`,
        `Atorvastatin`,
        `Ramipril`,
        `Cilostazol`,
        `Naftidrofuryl oxalate`,
      ],
      correctAnswer: 3,
      explanation: `Cilostazol is a phosphodiesterase-3 inhibitor and is contraindicated in heart failure of any severity, because oral drugs of this class increased mortality in advanced heart failure. Clopidogrel and atorvastatin are part of best medical therapy and are indicated. Ramipril is beneficial in both heart failure and PAD. Naftidrofuryl oxalate is an alternative recommended by NICE for claudication and is not contraindicated by heart failure, so it could be considered in this patient.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old man presents with buttock and thigh claudication on both sides after 100 m and erectile dysfunction. Both femoral pulses are very weak. Which is the most likely diagnosis?`,
      options: [
        `Leriche syndrome from aorto-iliac occlusion`,
        `Bilateral superficial femoral artery occlusion`,
        `Lumbar canal stenosis`,
        `Thromboangiitis obliterans`,
        `Popliteal artery entrapment syndrome`,
      ],
      correctAnswer: 0,
      explanation: `Buttock and thigh claudication, erectile dysfunction and weak or absent femoral pulses form the triad of Leriche syndrome, caused by aortic bifurcation and iliac occlusion. Bilateral SFA disease would cause calf claudication with normal femoral pulses. Lumbar canal stenosis causes buttock and leg pain but with normal pulses and relief by sitting or flexing. Thromboangiitis obliterans affects distal small and medium arteries. Popliteal entrapment causes calf claudication in young athletes with normal femoral pulses.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old woman reports leg pain on walking about 200 m. It affects both buttocks and thighs, is accompanied by tingling, and is relieved only when she sits down or leans forward on a shopping trolley. Pain is worse walking downhill. Femoral and pedal pulses are normal and both ABIs are 1.10. What is the most likely diagnosis?`,
      options: [
        `Aorto-iliac occlusive disease`,
        `Venous claudication`,
        `Neurogenic claudication from lumbar canal stenosis`,
        `Chronic exertional compartment syndrome`,
        `Bilateral hip osteoarthritis`,
      ],
      correctAnswer: 2,
      explanation: `Bilateral buttock and thigh pain with paraesthesia, relief by sitting or spinal flexion (the shopping-trolley sign) and worsening on walking downhill, with normal pulses and ABI, is typical of neurogenic claudication from lumbar canal stenosis. Aorto-iliac disease would reduce femoral pulses and ABI, and is relieved simply by standing still. Venous claudication is a bursting pain relieved by elevation. Compartment syndrome affects young athletes. Hip arthritis causes pain at the start of activity, related to joint movement.`,
    },
    {
      id: 'q8',
      question: `A 66-year-old diabetic man has a 3-week history of a foul-smelling, swollen right forefoot with wet gangrene of the second and third toes, pus tracking along the dorsum and crepitus. Temperature is 38.9°C, pulse 118/min and glucose 22 mmol/L. Pedal pulses are absent; femoral and popliteal pulses are present. What is the most appropriate immediate surgical priority?`,
      options: [
        `Urgent angiography and femorodistal bypass`,
        `Primary above-knee amputation`,
        `Intravenous antibiotics alone for 2 weeks, then review`,
        `Duplex scanning to plan endovascular revascularisation`,
        `Urgent drainage and debridement after resuscitation and intravenous antibiotics`,
      ],
      correctAnswer: 4,
      explanation: `This is a septic diabetic foot with gas-forming infection and systemic response (WIfI foot infection grade 3). The immediate priority is resuscitation, broad-spectrum intravenous antibiotics, glycaemic control and urgent surgical drainage and debridement, including ray or guillotine amputation as needed. Revascularisation is planned once sepsis is controlled, often within days, because the popliteal pulse suggests a salvageable foot. Above-knee amputation is unnecessarily high. Antibiotics alone fail to control undrained pus. Imaging must not delay source control.`,
    },
    {
      id: 'q9',
      question: `A 68-year-old man has rest pain in the right foot and a 1.5 cm ulcer on the lateral aspect of the fifth toe with no exposed bone, no infection and an ankle pressure of 45 mmHg. Using the WIfI system, what is the ischaemia grade?`,
      options: [
        `Grade 0`,
        `Grade 3`,
        `Grade 1`,
        `Grade 2`,
        `Cannot be graded without a toe pressure`,
      ],
      correctAnswer: 1,
      explanation: `In WIfI, an ankle systolic pressure below 50 mmHg corresponds to ischaemia grade 3, the most severe level, as does an ABI below 0.40 or a toe pressure below 30 mmHg. Grade 2 corresponds to ankle pressure 50–70 mmHg, grade 1 to 70–100 mmHg and grade 0 to above 100 mmHg. The system allows ankle pressure, ABI, toe pressure or TcPO2 to be used, so a toe pressure is not essential, although it is preferred when arteries are calcified.`,
    },
    {
      id: 'q10',
      question: `A 59-year-old man has a gangrenous right fourth toe and rest pain. CT angiography shows a long occlusion of the superficial femoral and popliteal arteries reconstituting at the tibioperoneal trunk with good run-off into the foot. He is fit, ambulant, has a life expectancy of more than 2 years and duplex shows a 4 mm great saphenous vein. Which revascularisation is most appropriate?`,
      options: [
        `Femoropopliteal bypass with PTFE`,
        `Primary below-knee amputation`,
        `Plain balloon angioplasty of the superficial femoral artery`,
        `Femoral to below-knee popliteal or tibioperoneal bypass with great saphenous vein`,
        `Lumbar sympathectomy`,
      ],
      correctAnswer: 3,
      explanation: `In a fit patient with CLTI, long complex femoropopliteal occlusion and a good-quality single-segment great saphenous vein, bypass with autologous vein gives the most durable result; BEST-CLI showed surgery was superior to endovascular therapy in this group. PTFE has poor patency to below-knee targets. Primary amputation is inappropriate in a salvageable limb. Plain angioplasty of a long occlusion has poor durability. Lumbar sympathectomy does not improve perfusion enough to heal gangrene.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old woman has disabling right thigh and calf claudication despite exercise therapy and best medical therapy for 6 months, and she has stopped smoking. CTA shows a 3 cm stenosis of the right common iliac artery; the femoral and popliteal arteries are normal. What is the most appropriate treatment?`,
      options: [
        `Aortobifemoral bypass`,
        `Percutaneous angioplasty with stenting of the common iliac artery`,
        `Femorofemoral crossover bypass`,
        `Continue exercise therapy indefinitely without intervention`,
        `Axillofemoral bypass`,
      ],
      correctAnswer: 1,
      explanation: `A short, focal common iliac stenosis (a TASC A lesion) in a patient with persistent lifestyle-limiting claudication after exercise therapy and medical therapy is ideal for angioplasty and stenting, which has excellent long-term patency in the iliac segment and low risk. Aortobifemoral bypass is a major operation reserved for extensive disease. Extra-anatomic femorofemoral and axillofemoral grafts are for high-risk patients or failed endovascular treatment. Withholding intervention is reasonable only if symptoms are not lifestyle-limiting.`,
    },
    {
      id: 'q12',
      question: `A 63-year-old man with CLTI and tissue loss is found to have a heavily calcified occlusion of the common femoral artery extending into the origin of the profunda femoris. The SFA is occluded. Which procedure best addresses the common femoral lesion?`,
      options: [
        `Self-expanding nitinol stent across the common femoral bifurcation`,
        `Drug-coated balloon angioplasty of the common femoral artery`,
        `Lumbar sympathectomy`,
        `Above-knee femoropopliteal bypass with PTFE originating below the lesion`,
        `Common femoral endarterectomy with patch profundaplasty`,
      ],
      correctAnswer: 4,
      explanation: `The common femoral artery crosses a flexion point and its bifurcation must be preserved, so stenting there risks fracture, occlusion and loss of future access and bypass options. Open common femoral endarterectomy with patch angioplasty extended onto the profunda restores inflow and the profunda collateral network, and is the standard treatment, often combined with distal endovascular therapy. Balloon angioplasty of calcified femoral plaque has poor results. A bypass originating below the lesion would lack inflow. Sympathectomy does not treat occlusion.`,
    },
    {
      id: 'q13',
      question: `A 34-year-old man who smokes cigarettes and uses snuff has painful ulcers on the tips of two fingers and his left big toe. He gives a history of tender red cords along superficial veins of his legs. His foot pulses are absent, femoral and popliteal pulses are normal, and lipids and glucose are normal. Which intervention most influences the long-term outcome?`,
      options: [
        `Complete cessation of all forms of tobacco`,
        `Femorodistal bypass`,
        `High-dose prednisolone`,
        `Lifelong warfarin`,
        `Lumbar sympathectomy`,
      ],
      correctAnswer: 0,
      explanation: `Young age, tobacco use, distal ischaemia of both upper and lower limbs and migratory superficial thrombophlebitis are typical of thromboangiitis obliterans (Buerger's disease). Complete abstinence from all tobacco, including snuff and cannabis, is the only treatment that halts progression and prevents amputation. Distal bypass is rarely possible because the disease affects small distal vessels. Steroids have no proven role, unlike in arteritis. Warfarin is not indicated. Sympathectomy has been used for pain or ulcer healing but does not alter the disease course.`,
    },
    {
      id: 'q14',
      question: `A 76-year-old woman with dementia has been bedbound for 18 months and has fixed flexion contractures of both knees. She has dry gangrene of the right forefoot extending to the midfoot, with severe pain. Her popliteal pulse is absent. What is the most appropriate surgical management?`,
      options: [
        `Femorodistal bypass with arm vein`,
        `Below-knee amputation with a long posterior flap`,
        `Endovascular angioplasty to the tibial arteries`,
        `Primary above-knee or through-knee amputation`,
        `Transmetatarsal amputation`,
      ],
      correctAnswer: 3,
      explanation: `In a non-ambulatory patient with fixed knee flexion contracture and extensive gangrene, revascularisation offers no functional benefit and a below-knee stump would be exposed to pressure ulceration and breakdown against the bed. A primary above-knee or through-knee amputation gives reliable healing and pain relief. Bypass and angioplasty are inappropriate given her goals and function. A transmetatarsal amputation will not heal through midfoot gangrene with an absent popliteal pulse.`,
    },
    {
      id: 'q15',
      question: `A 69-year-old man underwent femoral to below-knee popliteal bypass with reversed great saphenous vein 10 months ago. Routine duplex surveillance shows a peak systolic velocity ratio of 4.0 at a valve site in the mid-graft. He has no symptoms and a palpable graft pulse. What is the most appropriate action?`,
      options: [
        `Continue routine annual duplex surveillance`,
        `Start warfarin and repeat duplex in 6 months`,
        `Arrange angiography with correction of the stenosis by angioplasty or vein patch`,
        `Leave alone, because asymptomatic stenoses do not threaten vein grafts`,
        `Plan replacement of the whole graft with PTFE`,
      ],
      correctAnswer: 2,
      explanation: `A high velocity ratio indicates a severe vein-graft stenosis, typically from neointimal hyperplasia at a valve site within the first 2 years. Such lesions threaten graft occlusion, and correcting them before thrombosis, by angioplasty or surgical patch or interposition, preserves secondary patency. Waiting for annual review or adding warfarin risks graft loss, after which rescue is far less successful. Replacing a functioning vein graft with PTFE would give worse patency and is unnecessary.`,
    },
    {
      id: 'q16',
      question: `A 72-year-old woman with atrial fibrillation who is not anticoagulated develops sudden severe pain and coldness in the left leg 4 hours ago. She has never had claudication. The left foot is white, with numbness of the toes and no motor weakness. Femoral pulse is absent on the left and all right-sided pulses are normal. Arterial Doppler signals at the ankle are absent, venous signals present. Which is the most appropriate management?`,
      options: [
        `Primary above-knee amputation`,
        `Aspirin and observation for 24 hours`,
        `Catheter-directed thrombolysis over 48 hours`,
        `Intravenous heparin and urgent femoral embolectomy`,
        `Elective CT angiography and outpatient review`,
      ],
      correctAnswer: 3,
      explanation: `Sudden onset, a cardiac embolic source, no previous claudication and normal contralateral pulses point to embolism, here at the left femoral bifurcation. Sensory loss confined to the toes without weakness is Rutherford category IIa, a marginally threatened limb. Immediate intravenous heparin followed by urgent Fogarty catheter embolectomy through a groin incision is appropriate. Amputation is for category III. Observation risks limb loss. Thrombolysis is slower and better suited to thrombosis in situ or graft occlusion; elective imaging is unacceptable.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old man has had a femoral embolectomy for a 9-hour history of acute limb ischaemia. Six hours later he has increasing calf pain, pain on passive dorsiflexion of the toes and a tense swollen calf, although foot pulses are palpable. What is the most appropriate management?`,
      options: [
        `Urgent four-compartment fasciotomy of the calf`,
        `Elevate the leg and give opioid analgesia`,
        `Repeat embolectomy`,
        `Duplex scan for deep vein thrombosis`,
        `Increase the heparin infusion`,
      ],
      correctAnswer: 0,
      explanation: `After revascularisation of a limb ischaemic for several hours, reperfusion oedema raises compartment pressure. Pain out of proportion, pain on passive stretch and a tense calf indicate compartment syndrome, and palpable pulses do not exclude it. Urgent four-compartment fasciotomy through medial and lateral incisions prevents muscle necrosis. Elevation lowers perfusion pressure and opioids mask progression. Repeat embolectomy is not needed with palpable pulses. Duplex for deep vein thrombosis and increased heparin delay the decisive treatment.`,
    },
    {
      id: 'q18',
      question: `A 66-year-old man with stable symptomatic PAD has a low bleeding risk, no atrial fibrillation and is already taking aspirin 75 mg daily. His physician wishes to reduce major adverse cardiovascular and limb events further, as demonstrated in the COMPASS trial. Which regimen should be added?`,
      options: [
        `Warfarin to an INR of 2–3`,
        `Clopidogrel 75 mg daily indefinitely`,
        `Rivaroxaban 2.5 mg orally twice daily`,
        `Apixaban 5 mg orally twice daily`,
        `Cilostazol 100 mg orally twice daily`,
      ],
      correctAnswer: 2,
      explanation: `The COMPASS trial showed that rivaroxaban 2.5 mg twice daily (vascular dose) plus aspirin reduced major adverse cardiovascular and limb events in stable PAD and coronary disease, at the cost of more major bleeding; it is suitable for patients with low bleeding risk. Full-dose warfarin with aspirin increased bleeding without clear benefit in earlier trials. Long-term dual antiplatelet therapy has not been shown to give the same benefit in stable PAD. Full-dose apixaban is for atrial fibrillation. Cilostazol improves walking, not cardiovascular events.`,
    },
    {
      id: 'q19',
      question: `A 63-year-old man with claudication has an LDL cholesterol of 2.4 mmol/L and asks whether he needs a statin because his "cholesterol is normal". What is the best advice?`,
      options: [
        `No statin is needed while LDL is below 3.0 mmol/L`,
        `Use a low-dose statin only if he also has diabetes`,
        `Start a statin only if his ABI falls below 0.50`,
        `Use a fibrate in preference to a statin in PAD`,
        `Start a high-intensity statin whatever his baseline cholesterol`,
      ],
      correctAnswer: 4,
      explanation: `All patients with PAD are at very high cardiovascular risk and should receive a high-intensity statin, such as atorvastatin 40–80 mg, regardless of baseline cholesterol. Statins reduce myocardial infarction, stroke and cardiovascular death and also improve limb outcomes and graft patency. European guidance targets LDL below 1.4 mmol/L with at least a 50% reduction. Treatment does not depend on diabetes or ABI severity. Fibrates do not have the outcome evidence that statins have and are not first-line.`,
    },
    {
      id: 'q20',
      question: `A 74-year-old woman with rest pain has a duplex scan showing no usable great or small saphenous vein. She has hypertension, previous myocardial infarction and moderate frailty. CTA shows short occlusions of the anterior tibial and tibioperoneal trunk with a patent peroneal artery to the foot. Which strategy is most appropriate?`,
      options: [
        `Prosthetic femorodistal bypass to the peroneal artery`,
        `Endovascular revascularisation of the tibial vessels`,
        `Primary below-knee amputation`,
        `Lumbar sympathectomy`,
        `Exercise therapy`,
      ],
      correctAnswer: 1,
      explanation: `A frail, high-risk patient without usable vein and with short tibial lesions is best treated with an endovascular-first strategy, consistent with the GVG and with BASIL-2, which favoured best endovascular treatment first in infrapopliteal disease. Prosthetic grafts to tibial arteries have poor patency and the operation carries greater risk. Primary amputation is premature when a revascularisation option exists. Sympathectomy does not relieve CLTI reliably, and exercise therapy is inappropriate for rest pain.`,
    },
    {
      id: 'q21',
      question: `A house officer measuring an ABI in a 62-year-old man records brachial pressures of 110 mmHg on the right and 145 mmHg on the left. The right ankle pressure is 120 mmHg. She calculates a right ABI of 1.09 and reports it as normal. What is the main error?`,
      options: [
        `She should have used a smaller ankle cuff`,
        `She should have measured the ABI after exercise`,
        `The posterior tibial pressure should never be used`,
        `The ABI must be calculated from the left ankle`,
        `She should have used the higher brachial pressure; the true ABI is 0.83`,
      ],
      correctAnswer: 4,
      explanation: `The ABI must be calculated using the higher of the two brachial pressures, because the lower arm may be affected by subclavian stenosis. Here the denominator should be 145 mmHg, giving 120/145, about 0.83, which indicates PAD. The 35 mmHg arm difference also suggests right subclavian stenosis. Each leg is calculated with its own ankle pressure, and both pedal arteries may be used. Cuff size matters, but the arithmetic error is the main mistake. An exercise test is needed only when the resting ABI is normal.`,
    },
    {
      id: 'q22',
      question: `During a femoral to below-knee popliteal bypass, which technical step is most important for reversed great saphenous vein to function as a conduit?`,
      options: [
        `Tunnelling the graft subcutaneously along the medial thigh`,
        `Reversing the vein so that its valves do not obstruct arterial flow`,
        `Ligating the profunda femoris artery to increase graft flow`,
        `Performing the distal anastomosis with interrupted absorbable sutures`,
        `Giving heparin only after both anastomoses are complete`,
      ],
      correctAnswer: 1,
      explanation: `Venous valves allow flow only towards the heart, so a vein used as an arterial conduit must be reversed or have its valves destroyed with a valvulotome when left in situ. Anatomical tunnelling deep to sartorius and through the popliteal fossa is usual. The profunda must be preserved because it is the main collateral if the graft fails. Arterial anastomoses use fine continuous non-absorbable monofilament sutures. Systemic heparin is given before clamping to prevent thrombosis.`,
    },
    {
      id: 'q23',
      question: `A 65-year-old diabetic man needs a major amputation for unreconstructable ischaemia with gangrene confined to the forefoot. He was walking independently until 2 months ago. The popliteal pulse is palpable and the skin of the calf is warm and healthy. Which amputation level is most appropriate?`,
      options: [
        `Above-knee amputation`,
        `Through-knee amputation`,
        `Hip disarticulation`,
        `Below-knee amputation with a long posterior flap`,
        `Syme's amputation at the ankle`,
      ],
      correctAnswer: 3,
      explanation: `A palpable popliteal pulse and healthy, warm calf skin predict healing at the below-knee level. Preserving the knee greatly improves the chance of walking with a prosthesis, because the energy cost of walking with an above-knee prosthesis is much higher. A long posterior myocutaneous flap gives well-perfused cover. Above-knee and through-knee amputations sacrifice the knee unnecessarily. Hip disarticulation is far too proximal. Syme's amputation through an ischaemic hindfoot below unreconstructable disease is unlikely to heal.`,
    },
    {
      id: 'q24',
      question: `In a consultant ward round, a resident is asked about the natural history of stable intermittent claudication over 5 years. Which statement is most accurate?`,
      options: [
        `About 5–10% progress to CLTI, but cardiovascular death is far more common than amputation`,
        `About half progress to CLTI and need revascularisation`,
        `Most patients need a major amputation within 5 years`,
        `Mortality is the same as in age-matched people without PAD`,
        `Symptoms inevitably worsen without surgery`,
      ],
      correctAnswer: 0,
      explanation: `TASC II summarises the 5-year course of claudication: about 70–80% are stable, 10–20% worsen, 5–10% progress to CLTI and only about 1–3% need major amputation. Mortality is markedly higher than in people without PAD, mainly from myocardial infarction and stroke. This is why treatment centres on cardiovascular risk reduction and exercise, not routine intervention. Progression in half, frequent amputation and inevitable worsening without surgery all overstate the threat to the limb.`,
    },
    {
      id: 'q25',
      question: `A 52-year-old diabetic farmer from a rural area attends a district hospital with a painful, non-healing heel ulcer. There is no duplex, CT or endovascular service. Femoral pulses are present; popliteal and foot pulses are absent. Which initial step is most appropriate before referral?`,
      options: [
        `Start cilostazol and review in 3 months`,
        `Perform a primary above-knee amputation to prevent sepsis`,
        `Measure ABI and toe signals with handheld Doppler, treat infection, offload the heel and refer urgently`,
        `Apply a compression bandage to reduce swelling`,
        `Advise daily hot-water soaks of the foot`,
      ],
      correctAnswer: 2,
      explanation: `In a resource-limited setting, a handheld Doppler and cuff allow objective assessment of ischaemia. A heel ulcer with absent distal pulses suggests CLTI, which needs infection control, heel offloading, best medical therapy and urgent referral to a centre able to revascularise. Cilostazol does not heal ischaemic ulcers. Primary amputation is premature without assessment. Compression can cause pressure necrosis in an ischaemic limb. Hot-water soaks cause burns in neuropathic, ischaemic feet.`,
    },
  ],
};

export default article;
