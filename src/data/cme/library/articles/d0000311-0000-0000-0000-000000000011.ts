import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Vascular Surgery: Arterial and Venous Disorders`,

  overview: `Vascular surgery deals with diseases of the arteries, veins and lymphatics outside the heart and the intracranial circulation. Its daily work is the leg that hurts on walking, the foot that will not heal, the limb that has suddenly gone white and cold, the pulsatile mass in the abdomen, the transient loss of vision in one eye, the swollen calf after an operation and the ulcer above the ankle that has been dressed for ten years. Each of these problems has a clear pathophysiology, a structured bedside assessment, a small number of decisive investigations and a management pathway that can be taught and examined.

Globally, atherosclerosis is the commonest cause of arterial disease. Peripheral arterial disease (PAD) affects a very large number of adults worldwide, and its prevalence rises steeply with age, diabetes and smoking. Venous thromboembolism (VTE) is one of the leading preventable causes of death in hospital, and chronic venous disease, from simple varicose veins to venous ulceration, is among the commonest conditions seen in any surgical clinic. In Nigeria and across West Africa the pattern is shifting. The ischaemic and neuroischaemic diabetic foot is now a major cause of major limb amputation in our hospitals, hypertension and smoking are common, and the population is ageing. At the same time, the general surgeon still sees arterial injury from road traffic crashes, gunshots and machete wounds, iatrogenic injury from intra-arterial injections and femoral punctures, limb gangrene after tight splints applied by traditional bone setters, and DVT in postoperative, obstetric and trauma patients who were never given prophylaxis. Dedicated vascular units, duplex ultrasound, angiography suites and endovascular stock remain concentrated in a few centres, so the surgeon must often make sound decisions with a handheld Doppler, clinical judgement and open technique.

This lecture is written for final-year medical students on Surgery 3 and for surgical residents preparing for the Part I and Part II examinations of the West African College of Surgeons (WACS) and the National Postgraduate Medical College of Nigeria (NPMCN). It begins with applied anatomy, vascular physiology and the clinical examination of the vascular patient. It then covers chronic PAD from claudication to chronic limb-threatening ischaemia, acute limb ischaemia and fasciotomy, aneurysmal disease, carotid disease and the non-atherosclerotic arteriopathies, and the principles of arterial injury. The venous half covers varicose veins and chronic venous disease, venous ulceration, deep vein thrombosis and pulmonary embolism, and their prevention. It closes with operative principles, special groups and a practical guide to vascular practice where resources are limited.`,

  learningObjectives: [
    `Describe the applied anatomy of the arterial and venous systems of the lower limb, aorta and carotid bifurcation, and the physiology of collateral flow, the venous muscle pump and venous hypertension.`,
    `Take a focused vascular history, examine the arterial and venous systems, and measure and interpret the ankle–brachial pressure index.`,
    `Classify chronic peripheral arterial disease (Fontaine, Rutherford, WIfI) and plan best medical therapy, exercise and revascularisation for claudication and chronic limb-threatening ischaemia.`,
    `Recognise acute limb ischaemia, grade it by the Rutherford acute classification, distinguish embolism from thrombosis, and plan embolectomy, revascularisation, fasciotomy or primary amputation.`,
    `Define abdominal aortic aneurysm, state the thresholds for surveillance and repair, and manage a suspected ruptured aneurysm from the emergency room to theatre.`,
    `Select patients with carotid stenosis for endarterectomy or stenting using the evidence from the major trials.`,
    `Classify chronic venous disease by CEAP, interpret venous duplex findings, and choose between compression, endovenous ablation, sclerotherapy and surgery for varicose veins and venous ulcers.`,
    `Diagnose DVT and pulmonary embolism using clinical probability, D-dimer and imaging, prescribe anticoagulation and thromboprophylaxis correctly, and recognise when thrombolysis or a caval filter is indicated.`,
    `Adapt the assessment and management of vascular disease to a resource-limited setting, including when to operate, when to amputate and when to refer.`,
  ],

  sections: [
    {
      title: `Scope, Definitions and Epidemiology`,
      content: `Vascular disease is largely a disease of the vessel wall, the blood within it, or both. Arterial disease produces symptoms by **narrowing** (stenosis and occlusion, causing ischaemia), **dilatation** (aneurysm, with rupture, thrombosis or embolism) or **embolisation** to a distal bed. Venous disease produces symptoms by **obstruction** (thrombosis), **valvular incompetence** (reflux) or both, and the final common pathway is sustained ambulatory venous hypertension.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `- **Peripheral arterial disease (PAD)** is atherosclerotic narrowing or occlusion of the arteries supplying the limbs, usually the legs; by convention an ankle–brachial index (ABI) of 0.90 or less is diagnostic.
- **Intermittent claudication** is reproducible muscle pain, cramp or fatigue brought on by walking a predictable distance and relieved within minutes by standing still.
- **Chronic limb-threatening ischaemia (CLTI)** is PAD with ischaemic rest pain, non-healing ulceration or gangrene of more than two weeks' duration, with objective evidence of severe hypoperfusion. It replaces the older terms critical limb ischaemia and severe limb ischaemia.
- **Acute limb ischaemia (ALI)** is a sudden decrease in limb perfusion that threatens limb viability, presenting within two weeks of onset.
- **Aneurysm** is a permanent localised dilatation of an artery to more than 1.5 times its expected normal diameter. A true aneurysm involves all three layers of the wall; a **false (pseudo) aneurysm** is a contained haematoma communicating with the lumen through a breach, walled by fibrous tissue.
- **Abdominal aortic aneurysm (AAA)** is an infrarenal aortic diameter of 3.0 cm or more.
- **Varicose veins** are dilated, tortuous subcutaneous veins 3 mm or more in diameter in the standing position.
- **Chronic venous insufficiency** describes the more advanced skin and subcutaneous changes of chronic venous disease (oedema, pigmentation, eczema, lipodermatosclerosis, ulceration).
- **Venous thromboembolism (VTE)** includes deep vein thrombosis (DVT) and pulmonary embolism (PE), which are two expressions of one disease.`,
        },
        {
          title: `Epidemiology: the global picture`,
          content: `- PAD affects a large and rising number of adults worldwide; its prevalence increases with each decade over 50 years, and only a minority of affected people have classical claudication. Many are asymptomatic and some present first with tissue loss.
- The main risk factors are **smoking** (the strongest modifiable factor), **diabetes mellitus**, hypertension, dyslipidaemia, chronic kidney disease and age. Diabetes shifts disease distally to the tibial vessels and is associated with medial calcification.
- PAD is a marker of systemic atherosclerosis. Patients with PAD carry a high risk of myocardial infarction and stroke, and most die of coronary or cerebrovascular disease rather than of their legs.
- AAA is predominantly a disease of older men who smoke; prevalence is lower in women, people with diabetes and some non-European populations.
- VTE affects roughly one to two adults per thousand per year in high-income populations, and the risk is far higher in hospital, after major surgery, trauma, cancer and pregnancy.
- Varicose veins are very common in adults, and chronic venous ulceration is the commonest cause of leg ulceration in high-income countries.`,
        },
        {
          title: `The Nigerian and West African pattern`,
          content: `Reliable population data on vascular disease in Nigeria are limited, so figures from elsewhere should be applied with care. What can be said with confidence from hospital practice and published regional series is that:
- The **diabetic foot**, with ischaemia frequently contributing alongside neuropathy and infection, is a leading cause of non-traumatic major limb amputation in Nigerian teaching hospitals, and patients often present late with established gangrene.
- **Arterial trauma** from road traffic crashes, gunshot injury, machete wounds and iatrogenic causes (intra-arterial injection of drugs by untrained providers, femoral punctures, tight casts and splints) is a substantial part of the emergency vascular workload.
- **Gangrene after traditional bone setting**, from tight circumferential splints, remains a preventable cause of limb loss in children and adults.
- **Non-atherosclerotic arteriopathies**, including Takayasu arteritis and HIV-associated aneurysms and occlusive disease, are seen in younger patients and should be remembered.
- **VTE** is under-recognised; prophylaxis is inconsistently prescribed, and post-caesarean, orthopaedic, trauma and cancer patients are at particular risk.
- **Leg ulcers** in our setting have a broad differential that includes sickle cell disease, tropical ulcer, Buruli ulcer and malignancy (Marjolin ulcer), not only venous disease.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Vascular Physiology`,
      content: `Decisions in vascular surgery depend on knowing where the vessels run, where they branch, where collaterals form and how flow behaves across a stenosis. These points are regularly tested in Part I examinations.`,
      subsections: [
        {
          title: `Arterial anatomy of the lower limb`,
          content: `- The **abdominal aorta** bifurcates at about the level of the fourth lumbar vertebra (the umbilicus is a rough surface marker) into the common iliac arteries, which divide in front of the sacroiliac joint into the external and internal iliac arteries.
- The **external iliac** becomes the **common femoral artery** as it passes under the inguinal ligament at the mid-inguinal point (midway between the anterior superior iliac spine and the pubic symphysis).
- The common femoral artery divides about 4 cm below the ligament into the **superficial femoral artery (SFA)** and the **profunda femoris**. The profunda is the main collateral to the leg when the SFA is occluded, which is why preserving it matters in bypass and amputation.
- The SFA runs in the adductor (subsartorial) canal and becomes the **popliteal artery** at the adductor hiatus. The SFA at the adductor hiatus is the commonest site of atherosclerotic occlusion in non-diabetic patients.
- The popliteal artery divides at the lower border of popliteus into the **anterior tibial artery** and the **tibioperoneal trunk**, which gives the **posterior tibial** and **peroneal** arteries.
- The anterior tibial continues as the **dorsalis pedis**, palpable lateral to extensor hallucis longus; the posterior tibial is palpable midway between the medial malleolus and the heel. The dorsalis pedis is congenitally absent or impalpable in a small proportion of normal people.`,
        },
        {
          title: `Venous anatomy of the lower limb`,
          content: `- The **great saphenous vein (GSV)** begins anterior to the medial malleolus (where the saphenous nerve accompanies it), ascends on the medial side of the leg and thigh and joins the common femoral vein at the **saphenofemoral junction (SFJ)**, about 3–4 cm below and lateral to the pubic tubercle, through the saphenous opening.
- Tributaries at the SFJ include the superficial epigastric, superficial circumflex iliac, superficial and deep external pudendal veins, and the anterior and posterior accessory saphenous veins. Missing these is a classical cause of recurrence after high ligation.
- The **small saphenous vein (SSV)** begins behind the lateral malleolus with the sural nerve and usually joins the popliteal vein at the **saphenopopliteal junction (SPJ)**, whose level is highly variable, so duplex marking is needed before surgery.
- **Perforating veins** connect superficial to deep systems, and their valves normally direct flow inwards.
- The **deep veins** (paired tibial and peroneal veins, the gastrocnemius and soleal sinuses, the popliteal, femoral and common femoral veins) carry about 90% of venous return. The vessel once called the superficial femoral vein is a deep vein and is now named simply the femoral vein; a clot in it is a DVT.`,
        },
        {
          title: `Haemodynamics of arterial stenosis`,
          content: `- Flow through a vessel is governed by the pressure gradient and resistance, and resistance rises with the fourth power of a falling radius (Poiseuille). A stenosis becomes **haemodynamically significant** (critical) when it reduces the cross-sectional area by about 75%, which corresponds to roughly a 50% reduction in diameter.
- **Collaterals** develop around chronic occlusions over weeks to months, using pre-existing small vessels. They maintain resting flow but cannot meet the demands of exercise, which is why chronic occlusion causes claudication, while sudden occlusion without collaterals causes acute ischaemia.
- The **distal pressure** falls in proportion to disease severity, which is the basis of the ankle–brachial index and segmental pressures.
- **Tissue tolerance to ischaemia** varies: peripheral nerve tolerates complete ischaemia for less than 4–6 hours, skeletal muscle about 6 hours before irreversible injury, skin and bone longer. Nerve signs therefore warn early that muscle is at risk.`,
        },
        {
          title: `Venous return and the calf muscle pump`,
          content: `- In the upright position the hydrostatic pressure in the ankle veins equals the height of the column of blood up to the right atrium, about 80–100 mmHg.
- On walking, contraction of the calf muscles (the "peripheral heart") compresses the deep veins and the soleal sinuses, and competent valves direct blood upward; the **ambulatory venous pressure** at the ankle normally falls to about 20–30 mmHg.
- **Ambulatory venous hypertension** develops when valves are incompetent (primary or post-thrombotic reflux), when the outflow is obstructed or when the calf pump fails (ankle stiffness, paralysis, obesity). Sustained venous hypertension drives capillary leak, leucocyte trapping and activation, fibrin and haemosiderin deposition, and ultimately lipodermatosclerosis and ulceration.`,
        },
        {
          title: `Virchow's triad and thrombosis`,
          content: `Venous thrombosis results from one or more of the three elements described by Virchow:
- **Stasis** – immobility, prolonged surgery or travel, paralysis, heart failure, pregnancy and pelvic compression, varicose veins.
- **Hypercoagulability** – malignancy, oestrogen-containing contraceptives and hormone therapy, pregnancy and the puerperium, dehydration, sepsis, nephrotic syndrome, antiphospholipid syndrome, sickle cell disease and inherited thrombophilias (factor V Leiden, prothrombin gene mutation, protein C, protein S and antithrombin deficiencies).
- **Endothelial injury** – trauma, surgery, central venous catheters and previous DVT.

Arterial thrombosis, in contrast, is driven mainly by plaque rupture and platelet activation under high shear, which is why **antiplatelet** drugs protect arteries while **anticoagulants** are the mainstay for veins.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Vascular Patient`,
      content: `A careful history and examination, with a handheld Doppler, answers most vascular questions before any imaging. The history should cover the presenting complaint, the risk factors (smoking in pack-years, diabetes, hypertension, lipids, renal disease, family history), cardiac and cerebrovascular symptoms, functional status, previous vascular procedures and drugs.`,
      subsections: [
        {
          title: `Distinguishing claudication from its mimics`,
          content: `| Feature | Arterial claudication | Neurogenic claudication (spinal stenosis) | Venous claudication |
|---|---|---|---|
| Site | Calf, thigh or buttock (muscle group below the lesion) | Buttock, thigh, leg; often bilateral; dermatomal | Whole leg, bursting |
| Onset | Reproducible walking distance | Variable; also on standing | After walking, with swelling |
| Relief | Standing still for 1–5 minutes | Sitting or bending forward; slow | Elevation; slow |
| Associated signs | Absent pulses, low ABI | Normal pulses; neurological signs | Oedema, varicosities, post-thrombotic changes |
| Walking uphill vs downhill | Worse uphill | Often better uphill (spine flexed) | No clear pattern |

Buttock claudication with erectile dysfunction and absent femoral pulses (aortoiliac occlusion) is **Leriche syndrome**.`,
        },
        {
          title: `Examination of the arterial system`,
          content: `- **Inspect** for pallor, loss of hair, shiny atrophic skin, thickened nails, ulcers (typically on toes, heel, pressure points, painful, punched out), gangrene and amputations. Look between the toes and at the heel.
- **Buerger's test**: elevate the leg; pallor at an angle below 20 degrees indicates severe ischaemia (Buerger's angle). Then hang the leg over the side of the bed; a slow, dusky red return (reactive hyperaemia, "sunset foot") confirms it.
- **Capillary refill** longer than 2 seconds on the pulp of the toe is abnormal but unreliable in a cold patient.
- **Palpate** temperature with the back of the hand, comparing sides, and palpate all pulses: radial, brachial, carotid, abdominal aorta, femoral, popliteal (with the knee flexed about 30 degrees and both thumbs anterior), posterior tibial and dorsalis pedis.
- **Auscultate** for bruits over the carotids, abdomen, femoral arteries and adductor canal.
- An easily palpable, widened popliteal pulse suggests a **popliteal aneurysm**, and a widened expansile aortic pulse suggests AAA; in either case examine the other sites, because aneurysms coexist.
- Always examine the heart rhythm (atrial fibrillation), blood pressure in both arms (subclavian stenosis) and the neurological system.`,
        },
        {
          title: `The ankle–brachial pressure index`,
          content: `The ABI is the single most useful bedside test in vascular surgery. With the patient supine for 5–10 minutes, a cuff is placed above the ankle and the systolic pressure is measured with a handheld Doppler probe in the dorsalis pedis and posterior tibial arteries; brachial pressures are measured in both arms. The ABI for each leg is the higher ankle pressure in that leg divided by the higher brachial pressure.

| ABI | Interpretation |
|---|---|
| Greater than 1.40 | Non-compressible, calcified arteries (diabetes, chronic kidney disease); unreliable, use toe pressures |
| 1.00–1.40 | Normal |
| 0.91–0.99 | Borderline |
| 0.90 or less | Diagnostic of PAD |
| Below about 0.50 | Severe disease, often with rest pain or tissue loss |

- An **exercise ABI** (treadmill or repeated heel raises) unmasks disease when the resting ABI is normal but the history is typical; a fall in ankle pressure after exercise confirms arterial claudication.
- **Toe pressures** and the toe–brachial index (abnormal below 0.70) are needed when ankle arteries are calcified.
- An absolute **ankle pressure below 50 mmHg** or **toe pressure below 30 mmHg** indicates severe hypoperfusion compatible with CLTI.
- Doppler waveforms add information: a normal distal signal is triphasic; it becomes biphasic and then monophasic (dampened) distal to significant disease.`,
        },
        {
          title: `Imaging in arterial disease`,
          content: `| Modality | Strengths | Limitations |
|---|---|---|
| Duplex ultrasound | No radiation or contrast; shows stenosis, flow velocities, aneurysm size, graft surveillance | Operator dependent; limited in the aortoiliac segment in obese patients and in heavily calcified tibial arteries |
| CT angiography (CTA) | Fast, widely available; whole aorta and run-off; essential for aneurysm planning | Iodinated contrast (kidney injury); calcium blooming in small vessels |
| MR angiography (MRA) | No ionising radiation; good for tibial vessels | Expensive, limited access; gadolinium risk in severe renal failure |
| Digital subtraction angiography (DSA) | Gold standard for small vessels; allows simultaneous endovascular treatment | Invasive; puncture-site complications; contrast load |

Imaging is a tool for planning treatment, not for diagnosing PAD. A claudicant who is not a candidate for intervention does not need angiography; the diagnosis is made clinically with the ABI.`,
        },
      ],
    },
    {
      title: `Chronic Peripheral Arterial Disease and Claudication`,
      content: `Most patients with PAD have stable symptoms. Among claudicants followed for five years, only a minority progress to CLTI and fewer still need major amputation, but cardiovascular events and death are common. The priorities in claudication are therefore to reduce cardiovascular risk, improve walking and reserve intervention for selected patients.`,
      subsections: [
        {
          title: `Clinical classification`,
          content: `| Fontaine stage | Description | Rutherford category |
|---|---|---|
| I | Asymptomatic | 0 – asymptomatic |
| IIa | Mild claudication (walking distance more than 200 m) | 1 – mild claudication |
| IIb | Moderate to severe claudication (less than 200 m) | 2 – moderate; 3 – severe claudication |
| III | Ischaemic rest pain | 4 – ischaemic rest pain |
| IV | Ulceration or gangrene | 5 – minor tissue loss; 6 – major tissue loss above the transmetatarsal level |

The level of disease predicts the site of symptoms: aortoiliac disease causes buttock and thigh claudication with weak femoral pulses; femoropopliteal disease causes calf claudication with a good femoral but absent popliteal pulse; tibial disease, common in diabetes, may cause foot claudication or present directly with tissue loss.`,
        },
        {
          title: `Best medical therapy for every patient`,
          content: `Every patient with PAD, symptomatic or not, should receive:
- **Smoking cessation** – the single most important intervention; offer counselling and pharmacotherapy (nicotine replacement, varenicline or bupropion where available). Continued smoking markedly increases the risk of graft failure, amputation and death.
- **Antiplatelet therapy** – clopidogrel 75 mg orally once daily or aspirin 75–100 mg orally once daily for symptomatic PAD. Guidelines differ on the preferred agent; clopidogrel performed slightly better than aspirin in the PAD subgroup of the CAPRIE trial.
- **Low-dose rivaroxaban** 2.5 mg orally twice daily in combination with aspirin reduced major cardiovascular and limb events in the COMPASS and VOYAGER PAD trials, at the cost of more bleeding, and is an option in selected patients with low bleeding risk where it is affordable.
- **High-intensity statin** – for example atorvastatin 40–80 mg orally daily, regardless of baseline cholesterol.
- **Blood pressure control** – ACE inhibitors or angiotensin receptor blockers are preferred; beta-blockers are not contraindicated in claudication.
- **Diabetes control**, weight reduction and foot care education.`,
        },
        {
          title: `Exercise and drugs for walking distance`,
          content: `- **Supervised exercise therapy** is first-line treatment for claudication: walking to near-maximal pain, resting and repeating, for about 30–60 minutes three times a week for at least 12 weeks. It improves walking distance at least as much as angioplasty in many trials. Where supervised programmes do not exist, a structured home walking programme with a diary is a reasonable substitute.
- **Cilostazol** 100 mg orally twice daily, a phosphodiesterase III inhibitor, modestly increases walking distance. It is **contraindicated in heart failure** and interacts with some drugs; review benefit after 3 months.
- **Naftidrofuryl** 100–200 mg orally three times daily is an alternative used in some countries.
- Vasodilators in general and chelation therapy are ineffective and should not be used.`,
        },
        {
          title: `When to intervene in claudication`,
          content: `Revascularisation for claudication is considered only when:
1. Symptoms remain lifestyle-limiting despite best medical therapy and at least 3 months of exercise.
2. The patient has stopped smoking or is committed to stopping.
3. The anatomy is favourable, typically focal aortoiliac or short femoropopliteal disease, with good durability.
4. The patient understands that the aim is quality of life, and that a failed procedure can make the limb worse.

Aortoiliac lesions respond well to angioplasty and stenting, with good long-term patency. Long femoropopliteal occlusions in claudicants are treated more cautiously, because patency is less durable and failure may convert claudication into CLTI.`,
        },
        {
          title: `Anatomical classification of lesions`,
          content: `The **TASC II** classification grades aortoiliac and femoropopliteal lesions from A (short, focal, best treated by endovascular means) to D (long, complex occlusions, traditionally best treated by open surgery). It is still widely used in examinations. For CLTI, the **Global Limb Anatomic Staging System (GLASS)** of the 2019 Global Vascular Guidelines grades the femoropopliteal and infrapopliteal segments along the **target arterial path** and helps predict the success of endovascular treatment. The principle behind both is simple: the longer, more calcified and more distal the disease, the less durable an endovascular result and the stronger the case for a vein bypass in a fit patient.`,
        },
      ],
    },
    {
      title: `Chronic Limb-Threatening Ischaemia`,
      content: `CLTI is a limb- and life-threatening condition. Without revascularisation, a large proportion of patients lose their limb within a year, and mortality is high because these patients have advanced systemic atherosclerosis. The goals are relief of pain, healing of wounds, preservation of a functional limb and survival.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `- **Rest pain** is a burning pain in the forefoot and toes, worse at night when the leg is elevated in bed, relieved by hanging the foot over the edge of the bed or sleeping in a chair. Dependent oedema from sleeping upright often follows.
- **Tissue loss** includes arterial ulcers at the toes, heel, malleoli and pressure points, and dry or wet gangrene.
- **Signs**: absent pulses, a positive Buerger's test, dependent rubor, cold atrophic skin and an ankle pressure usually below 50 mmHg.
- In the diabetic patient, neuropathy may abolish rest pain, so tissue loss may be the first sign. A neuropathic ulcer on a warm foot with palpable pulses is managed differently from a neuroischaemic ulcer on a cold, pulseless foot.`,
        },
        {
          title: `WIfI staging of the threatened limb`,
          content: `The Society for Vascular Surgery **WIfI** system grades three factors, each from 0 (none) to 3 (severe):

| Component | What is graded | Grade 3 example |
|---|---|---|
| Wound (W) | Depth and extent of ulcer or gangrene | Deep extensive ulcer involving forefoot or midfoot, or extensive gangrene |
| Ischaemia (I) | ABI, ankle pressure or toe pressure | ABI below 0.40, ankle pressure below 50 mmHg or toe pressure below 30 mmHg |
| foot Infection (fI) | Extent and systemic features | Systemic inflammatory response (sepsis) |

The combined grades place the limb into clinical stages 1–4, which predict the risk of amputation at one year and the likely benefit of revascularisation. The value of WIfI is that it forces the surgeon to assess the wound and infection separately from perfusion: a deep infected wound in a well-perfused foot needs debridement, while a small ulcer in a severely ischaemic foot needs revascularisation.`,
        },
        {
          title: `Management pathway for CLTI`,
          content: `1. Control sepsis first: wet gangrene, abscess or ascending infection needs urgent drainage, debridement or guillotine amputation and appropriate antibiotics before revascularisation.
2. Start best medical therapy and relieve pain with regular analgesia, including opioids where needed.
3. Assess fitness: cardiac, renal and nutritional status, and the patient's mobility and wishes.
4. Image the arterial tree (duplex, CTA or DSA) to define inflow, the target outflow vessel and the availability of a usable vein, ideally an ipsilateral GSV mapped by duplex.
5. Decide on revascularisation, primary amputation or palliation using the patient risk, limb stage (WIfI) and anatomy (GLASS), the PLAN approach of the Global Vascular Guidelines.
6. After revascularisation, perform staged minor amputations or debridement and offload the foot; enrol the patient in surveillance and foot protection.`,
        },
        {
          title: `Bypass or endovascular treatment`,
          content: `- **Endovascular therapy** (balloon angioplasty, with or without stents or drug-coated devices) has low early morbidity and is attractive in frail patients and those with short lesions or no usable vein.
- **Surgical bypass** with autologous vein (ideally the GSV) gives the most durable result for long occlusions. Prosthetic grafts (PTFE, Dacron) work well above the knee but much less well below it.
- **Evidence**: the BASIL trial found similar amputation-free survival with bypass-first and angioplasty-first strategies in the short term, with a benefit for bypass in patients who survived beyond two years. In BEST-CLI (2022), patients with an adequate single-segment GSV had fewer major adverse limb events or deaths with bypass than with endovascular treatment. In BASIL-2 (2023), for infrapopliteal disease, a vein bypass-first strategy was associated with worse amputation-free survival than a best endovascular-first strategy. The overall message: individualise, considering the anatomy, the vein, the patient's life expectancy and local expertise.
- Common bypass configurations: aortobifemoral for aortoiliac disease; femorofemoral crossover or axillobifemoral (extra-anatomic) for high-risk patients; femoropopliteal above or below knee; femorodistal to a tibial or pedal artery.`,
        },
        {
          title: `Primary amputation and level selection`,
          content: `Primary major amputation is appropriate when the foot cannot be salvaged (extensive necrosis of the weight-bearing heel or midfoot), when there is no reconstructable target, in a bedridden patient with a fixed flexion contracture, or when life-threatening sepsis demands it.

| Level | Key considerations |
|---|---|
| Toe or ray | Requires adequate perfusion; common in diabetic foot |
| Transmetatarsal | Preserves a functional foot if heel and plantar skin are viable |
| Below-knee (transtibial) | Best functional result with a prosthesis; needs a viable posterior flap (long posterior flap of Burgess) |
| Through-knee | Useful in non-ambulant patients; good sitting balance |
| Above-knee (transfemoral) | Most reliable healing but much higher energy cost of walking |

Preserving the knee greatly improves the chance of walking with a prosthesis. In septic feet, a **staged** approach (guillotine amputation at the ankle, then a formal below-knee amputation days later) reduces stump infection.`,
        },
      ],
    },
    {
      title: `Acute Limb Ischaemia`,
      content: `ALI is a surgical emergency. Irreversible muscle and nerve damage begins within about 6 hours of complete ischaemia, and delay leads to amputation, reperfusion injury and death. Mortality in published series remains substantial because the patients are elderly and often have cardiac disease.`,
      subsections: [
        {
          title: `Causes: embolism versus thrombosis`,
          content: `| Feature | Embolism | Thrombosis in situ |
|---|---|---|
| Source | Heart in most cases: atrial fibrillation, recent myocardial infarction, valve disease, endocarditis; also aneurysm or atheroma | Pre-existing atherosclerotic stenosis, bypass graft, popliteal aneurysm, hypercoagulable state |
| Onset | Sudden, severe, the patient knows the moment | Often less abrupt; symptoms may worsen over hours or days |
| Previous claudication | Usually absent | Often present |
| Contralateral pulses | Normal | Often absent or weak |
| Collaterals | Few, so ischaemia is profound | Well developed, so ischaemia is often less severe |
| Typical site | Bifurcations: common femoral (commonest), popliteal, aortic bifurcation | Sites of atheroma, SFA |
| Best treatment | Embolectomy | Imaging, then thrombolysis, angioplasty or bypass |

Other causes include arterial trauma, aortic dissection, iatrogenic injury, intra-arterial drug injection, external compression from tight casts or splints, and thrombosed popliteal aneurysm.`,
        },
        {
          title: `Clinical features and the six Ps`,
          content: `The classical features are **pain, pallor, pulselessness, perishing cold (poikilothermia), paraesthesia and paralysis**. Pain, pallor and pulselessness establish the diagnosis; **sensory loss and paralysis** indicate a threatened limb. Calf tenderness or a firm, woody muscle compartment indicates advanced ischaemia. Fixed mottling (staining that does not blanch on pressure), with a hard muscle compartment, indicates irreversible ischaemia.

Always check for a source: feel the pulse rhythm, examine the heart, the abdomen and the contralateral and popliteal pulses (bilateral popliteal aneurysms are common).`,
        },
        {
          title: `Rutherford acute ischaemia categories`,
          content: `| Category | Description | Sensory loss | Muscle weakness | Doppler signals (arterial / venous) |
|---|---|---|---|---|
| I Viable | Not immediately threatened | None | None | Audible / audible |
| IIa Marginally threatened | Salvageable if promptly treated | Minimal (toes) or none | None | Often inaudible / audible |
| IIb Immediately threatened | Salvageable with immediate revascularisation | More than toes, rest pain | Mild to moderate | Usually inaudible / audible |
| III Irreversible | Major tissue loss or permanent nerve damage inevitable | Profound, anaesthetic | Profound, paralysis (rigor) | Inaudible / inaudible |

Category I and IIa limbs allow time for imaging and planned treatment; IIb limbs need immediate revascularisation, usually surgical; category III limbs need primary amputation, because revascularisation risks fatal reperfusion injury without saving function.`,
        },
        {
          title: `Immediate management`,
          content: `1. Resuscitate, give oxygen and adequate intravenous opioid analgesia.
2. Give **unfractionated heparin** intravenously at once unless contraindicated, typically a 5,000 unit bolus (or 80 units/kg) followed by an infusion (about 18 units/kg per hour) adjusted to an aPTT of 1.5–2.5 times control. Heparin prevents propagation of thrombus into the collateral bed.
3. Send blood for full blood count, urea, electrolytes and creatinine, creatine kinase, coagulation, group and save; perform an ECG.
4. Grade the limb using the Rutherford categories and decide on the pathway.
5. Notify theatre and anaesthesia early for category IIb limbs.
6. Look for and treat the source (anticoagulation for atrial fibrillation, echocardiography, aortic imaging).`,
        },
        {
          title: `Revascularisation options`,
          content: `- **Embolectomy** using a Fogarty balloon catheter through a transverse arteriotomy in the common femoral artery (or the popliteal artery for distal emboli) can be done under local anaesthesia. Pass the catheter proximally and distally, withdraw with the balloon gently inflated, and continue until good back-bleeding and inflow are achieved. On-table angiography confirms clearance.
- **Catheter-directed thrombolysis** (for example with alteplase) suits category I and IIa limbs with thrombosis of a native artery or graft, allowing the underlying lesion to be found and treated. It is contraindicated after recent surgery, stroke or bleeding, and it is too slow for a IIb limb.
- **Bypass** is required when thrombosis occurs on advanced atherosclerosis that cannot be treated by embolectomy or endovascular means.
- **Primary amputation** is required for category III limbs.`,
        },
        {
          title: `Reperfusion injury and compartment syndrome`,
          content: `When blood returns to ischaemic muscle, the products of anaerobic metabolism and cell death enter the circulation and oxygen free radicals injure the tissues.
- **Systemic effects**: hyperkalaemia (can cause cardiac arrest), metabolic acidosis, myoglobinaemia with **myoglobinuric acute kidney injury**, and acute lung injury. Monitor potassium, CK, urine output and urine colour; maintain a high urine output with fluids and correct hyperkalaemia promptly.
- **Compartment syndrome** develops as reperfused muscle swells within its fascial envelope. Pain out of proportion and pain on passive stretch are early signs; loss of pulses is a late sign. Measured compartment pressure within about 30 mmHg of the diastolic pressure (delta pressure below 30 mmHg) supports the diagnosis.
- **Fasciotomy**: in the leg, all four compartments (anterior, lateral, superficial and deep posterior) are released through two long incisions, one anterolateral (about 2 cm anterior to the fibula, protecting the superficial peroneal nerve) and one posteromedial (about 2 cm behind the medial border of the tibia, taking care of the saphenous vein and nerve). Prophylactic fasciotomy is advisable after revascularisation of a limb ischaemic for more than about 6 hours.`,
        },
      ],
    },
    {
      title: `Aneurysmal Disease`,
      content: `Aneurysms are silent until they rupture, thrombose or embolise. The surgeon's job is to find them, measure them, decide when the risk of rupture exceeds the risk of repair, and manage rupture when it happens.`,
      subsections: [
        {
          title: `Pathogenesis and classification`,
          content: `- **Degenerative (atherosclerotic) aneurysms** account for most AAAs; the underlying process is inflammation and proteolytic degradation of elastin and collagen in the media by matrix metalloproteinases, with loss of smooth muscle cells.
- **Risk factors**: male sex, age over 65, smoking (strongest), family history (first-degree relatives), hypertension and other atherosclerotic disease. Diabetes is associated with a lower risk.
- **Other causes**: infection (mycotic aneurysm, including salmonella and HIV-associated aneurysms), trauma and iatrogenic injury (false aneurysm), connective tissue disease (Marfan, Ehlers–Danlos type IV), arteritis (Takayasu, Behçet) and post-stenotic dilatation.
- **Morphology**: fusiform (circumferential) or saccular (a localised outpouching; saccular and mycotic aneurysms carry a higher rupture risk at smaller sizes).`,
        },
        {
          title: `Abdominal aortic aneurysm: presentation`,
          content: `- Most AAAs are **asymptomatic** and found incidentally on ultrasound or CT, or by screening (the MASS trial showed that ultrasound screening of men aged 65 reduces aneurysm-related death).
- A **pulsatile, expansile** mass above the umbilicus is the classical sign, but examination misses many aneurysms, especially in obese patients.
- **Symptomatic (tender) aneurysm**: abdominal or back pain with a tender aneurysm, without rupture, demands urgent repair.
- **Rupture**: the classical triad is abdominal or back pain, hypotension and a pulsatile mass, but all three are present in only a minority. Rupture is often misdiagnosed as renal colic, perforated viscus, pancreatitis or myocardial infarction. A retroperitoneal rupture may be contained briefly; free intraperitoneal rupture is usually fatal before reaching hospital.
- **Other complications**: distal embolism (trash foot), thrombosis, aortocaval fistula (high-output heart failure, machinery murmur) and aortoenteric fistula (herald gastrointestinal bleed, especially after previous graft surgery).`,
        },
        {
          title: `Surveillance and thresholds for repair`,
          content: `Rupture risk rises steeply with diameter. Approximate annual rupture risks from pooled data are low (under about 1%) below 5.0 cm, several per cent between 5.0 and 5.9 cm, and higher above 6.0 cm. The UK Small Aneurysm Trial and ADAM showed no survival benefit from early open repair of aneurysms of 4.0–5.4 cm, and EVAR trials of small aneurysms confirmed this.

| Infrarenal aortic diameter | Recommended action (UK NHS screening programme) |
|---|---|
| Less than 3.0 cm | Normal; no further follow-up |
| 3.0–4.4 cm | Ultrasound surveillance every 12 months |
| 4.5–5.4 cm | Ultrasound surveillance every 3 months |
| 5.5 cm or more in men (5.0 cm or more in women, ESVS) | Refer for repair if fit |
| Growth of more than 1 cm per year (in an aneurysm of 4.0 cm or more) | Refer for repair |
| Symptomatic or tender aneurysm | Urgent repair regardless of size |

Surveillance intervals differ between programmes. The ESVS 2024 guideline suggests scanning men every 3 years for 3.0–3.9 cm, yearly for 4.0–4.9 cm and every 3–6 months from 5.0 cm; what matters is that the interval shortens as the aneurysm enlarges. The lower repair threshold for women (an ESVS suggestion; NICE uses 5.5 cm for both sexes) reflects their smaller aortas and higher rupture risk at a given diameter. While waiting, give best medical therapy (smoking cessation, statin, antiplatelet, blood pressure control); no drug has been shown to slow aneurysm growth reliably.`,
        },
        {
          title: `Open repair versus EVAR`,
          content: `- **Open repair**: transperitoneal or retroperitoneal approach, proximal and distal control, systemic heparin, aortic cross-clamp, opening of the sac, oversewing of the lumbar arteries and inlay of a tube or bifurcated Dacron graft, closing the sac over the graft to protect the bowel.
- **Endovascular aneurysm repair (EVAR)**: a covered stent graft is introduced through the femoral arteries to exclude the sac. Suitability depends on the **neck** (usually at least 10–15 mm long, without severe angulation, of suitable diameter) and adequate iliac access vessels.
- **Evidence**: EVAR 1, DREAM and OVER showed lower 30-day mortality after EVAR than open repair, but the survival advantage is lost after a few years and late reinterventions and late rupture are more frequent after EVAR. EVAR therefore requires **lifelong imaging surveillance**.
- **Endoleaks**: type I (attachment site leak; treat promptly), type II (retrograde flow from lumbar or inferior mesenteric arteries; commonest; usually observed unless the sac grows), type III (graft component separation or fabric tear; treat promptly), type IV (graft porosity; self-limiting) and type V (endotension; sac growth without visible leak).
- **Specific complications of open repair**: haemorrhage, myocardial infarction, renal failure, colonic ischaemia (especially the sigmoid, from loss of the inferior mesenteric artery), trash foot, graft infection, aortoenteric fistula, sexual dysfunction and incisional hernia.`,
        },
        {
          title: `Suspected ruptured AAA: what to do`,
          content: `1. Call the senior surgeon and anaesthetist immediately and alert theatre and blood bank; activate the massive transfusion protocol.
2. Insert two large-bore cannulae; send crossmatch for at least 6–10 units with plasma and platelets available.
3. Practise **permissive hypotension**: as long as the patient is conscious and mentating, accept a systolic pressure of about 70–90 mmHg and avoid aggressive crystalloid, which worsens bleeding and coagulopathy.
4. If the patient is stable, a CT angiogram defines anatomy for EVAR; the IMPROVE trial showed that an endovascular strategy was at least as good as open repair for survival and allowed earlier discharge. If unstable, go straight to theatre.
5. In theatre, prepare and drape before induction, because the loss of sympathetic tone at induction can cause cardiovascular collapse; gain proximal control quickly (supracoeliac compression or clamp, or an aortic occlusion balloon).
6. Postoperatively, watch for abdominal compartment syndrome, renal failure, colonic ischaemia and coagulopathy.

In a hospital without a vascular service, the decision to transfer a ruptured AAA requires judgement, honest discussion with the family and a stable patient; a long road journey in an unstable patient is rarely survivable.`,
        },
        {
          title: `Peripheral and false aneurysms`,
          content: `- **Popliteal aneurysm** is the commonest peripheral aneurysm; it is bilateral in about half of cases and associated with AAA in many. It seldom ruptures but thromboses or embolises, causing acute limb ischaemia with a high amputation rate. Repair is usually advised at about 2 cm diameter or when there is mural thrombus, by exclusion and bypass (medial approach) or endovascular stent graft.
- **Femoral false aneurysm** after arterial puncture presents as a pulsatile groin mass with a bruit. Small ones may thrombose spontaneously; options include ultrasound-guided compression, ultrasound-guided thrombin injection or open repair.
- **Mycotic (infected) aneurysms**, including those from intravenous drug injection, require excision, debridement, prolonged antibiotics and, where needed, extra-anatomic reconstruction; simple ligation may be life-saving where reconstruction is not possible.
- **Visceral aneurysms** (splenic artery in pregnancy, hepatic, renal) are uncommon but rupture of a splenic artery aneurysm in pregnancy is a catastrophe for mother and fetus.`,
        },
      ],
    },
    {
      title: `Carotid and Other Arterial Disease`,
      content: `Atherosclerosis at the carotid bifurcation causes a substantial proportion of ischaemic strokes by embolism of plaque debris or thrombus. Surgery is preventive: the aim is to remove a source of future emboli in patients at high risk.`,
      subsections: [
        {
          title: `Presentation and assessment`,
          content: `- **Transient ischaemic attack (TIA)**: a focal neurological deficit (hemiparesis, hemisensory loss, dysphasia) from a vascular cause that resolves within 24 hours, usually within minutes; the newer tissue-based definition also requires no acute infarct on imaging.
- **Amaurosis fugax**: transient monocular blindness, "a curtain coming down", from emboli in the ophthalmic circulation; it localises disease to the ipsilateral internal carotid.
- **Minor stroke** with good recovery, and asymptomatic stenosis found on imaging or from a bruit.
- Vertebrobasilar symptoms (vertigo, ataxia, diplopia, drop attacks) are not an indication for carotid surgery.
- **Duplex ultrasound** grades stenosis by peak systolic velocity and is the first-line test; CTA or MRA confirms the degree and shows the arch and intracranial vessels. Stenosis is reported by the NASCET method (comparing the narrowest lumen with the normal distal internal carotid).`,
        },
        {
          title: `Evidence and indications`,
          content: `| Group | Evidence | Recommendation |
|---|---|---|
| Symptomatic 70–99% stenosis | NASCET and ECST: large reduction in stroke risk with endarterectomy | Endarterectomy strongly indicated, ideally within 14 days of symptoms |
| Symptomatic 50–69% stenosis | Smaller but significant benefit | Consider endarterectomy, especially in men with recent hemispheric symptoms |
| Symptomatic less than 50% | No benefit; harm | Best medical therapy only |
| Asymptomatic 60–99% | ACST-1 and ACAS: modest benefit, dependent on low perioperative risk and life expectancy | Selective; best medical therapy for most; consider surgery in selected high-risk features |
| Occluded internal carotid | No benefit | Best medical therapy |

Benefit is greatest when surgery is done early after symptoms, because the risk of recurrent stroke is highest in the first days and weeks. The benefit depends on a low perioperative stroke and death rate in the operating unit.`,
        },
        {
          title: `Endarterectomy and stenting`,
          content: `- **Carotid endarterectomy (CEA)** is performed under general or local anaesthesia (the GALA trial showed no difference in outcome). Through an incision along the anterior border of sternocleidomastoid, the common, internal and external carotids are controlled, heparin is given, the vessels are clamped and the plaque is removed from the bifurcation; the arteriotomy is usually closed with a patch. A shunt may be used to maintain cerebral flow.
- **Nerves at risk**: hypoglossal (deviation of the tongue to the side of injury), vagus and recurrent laryngeal (hoarseness), marginal mandibular branch of the facial nerve (drooping of the corner of the mouth) and the greater auricular nerve.
- **Complications**: perioperative stroke, neck haematoma (can compress the airway; open the wound at the bedside if breathing is compromised), cerebral hyperperfusion syndrome, myocardial infarction and restenosis.
- **Carotid artery stenting (CAS)**: trials such as CREST and ICSS found more periprocedural minor strokes with stenting than with endarterectomy, particularly in older patients, but fewer myocardial infarctions and cranial nerve injuries. CAS is preferred in specific situations: a hostile neck (previous radiotherapy or surgery), a high lesion or restenosis.
- All patients need **best medical therapy**: antiplatelet therapy, a high-intensity statin, blood pressure control and smoking cessation.`,
        },
        {
          title: `Non-atherosclerotic arteriopathies`,
          content: `| Condition | Key features | Management principles |
|---|---|---|
| Thromboangiitis obliterans (Buerger's disease) | Young male smokers; distal small and medium arteries of hands and feet; migratory superficial thrombophlebitis; digital ulcers and gangrene | Complete abstinence from tobacco in all forms is essential; wound care; amputation of non-viable digits; bypass rarely possible |
| Takayasu arteritis | Young women; aorta and its main branches; pulseless upper limb, unequal arm pressures, bruits, hypertension from renal artery stenosis | Steroids and immunosuppression; revascularisation only when the disease is quiescent |
| Raynaud phenomenon | Episodic white, blue, then red digits on cold or emotion | Primary: reassurance, warmth, calcium channel blocker; secondary: screen for connective tissue disease |
| HIV-associated vasculopathy | Younger patients; multiple aneurysms or occlusive disease | Antiretroviral therapy; repair as for other aneurysms; infection risk |
| Fibromuscular dysplasia | Young women; renal and carotid arteries; "string of beads" | Angioplasty without stent when symptomatic |
| Thoracic outlet syndrome (arterial) | Cervical rib; subclavian aneurysm and distal emboli to the hand | Rib resection and arterial repair |`,
        },
        {
          title: `Aortic dissection and mesenteric ischaemia`,
          content: `These emergencies are less common than limb ischaemia but are regularly examined and easily missed.

- **Acute aortic dissection** is a tear in the intima that lets blood split the media, creating a true and a false lumen. Hypertension is the main risk factor; others are Marfan syndrome and other connective tissue disorders, bicuspid aortic valve, cocaine use, pregnancy and previous cardiac surgery.
- It presents with sudden, severe, tearing chest or interscapular pain, often migrating, with unequal arm pulses or pressures, an aortic regurgitation murmur, or malperfusion of the brain, gut, kidneys, spinal cord or limbs. Acute limb ischaemia or paraplegia may be the presenting feature, so a dissection must be excluded before giving thrombolysis to an ischaemic limb with chest or back pain.
- **CT angiography** of the whole aorta is the diagnostic test; transoesophageal echocardiography is used in the unstable patient.

| Classification | Ascending aorta involved | Ascending aorta not involved |
|---|---|---|
| Stanford | Type A | Type B (distal to the left subclavian artery) |
| DeBakey | Type I (ascending and descending) and type II (ascending only) | Type III (descending aorta only) |
| Management | Emergency open repair by the cardiothoracic team | Medical control of pulse and blood pressure; TEVAR for complicated cases (rupture, malperfusion, refractory pain or hypertension) |

- Initial treatment of any dissection is analgesia and control of heart rate (target about 60 beats per minute) and systolic pressure (about 100–120 mmHg), usually with an intravenous beta-blocker first and a vasodilator added if needed. Anticoagulants and thrombolytics must not be given.
- **Acute mesenteric ischaemia** results from embolism to the superior mesenteric artery (often in atrial fibrillation), thrombosis on a pre-existing ostial stenosis, non-occlusive ischaemia in low-flow states, or mesenteric venous thrombosis. The hallmark is **severe abdominal pain out of proportion to the physical signs**. A raised lactate is late and non-specific, and a normal lactate does not exclude the diagnosis.
- **CT angiography** with arterial and portal venous phases is the investigation of choice. Management is resuscitation, heparin and urgent laparotomy with revascularisation (embolectomy, bypass or retrograde stenting) and resection of non-viable bowel, with a planned second look after 24–48 hours. Mesenteric venous thrombosis is usually treated with anticoagulation alone unless there is peritonitis or infarcted bowel.
- **Chronic mesenteric ischaemia** presents with post-prandial abdominal pain ("intestinal angina"), fear of eating and weight loss, usually with disease in at least two of the three visceral arteries. It is treated by endovascular stenting or open bypass.`,
        },
      ],
    },
    {
      title: `Arterial Injury and Iatrogenic Ischaemia`,
      content: `Vascular trauma is covered in detail in the trauma lectures, but the vascular principles belong here because they are the commonest arterial emergencies seen by Nigerian general surgeons.`,
      subsections: [
        {
          title: `Hard and soft signs`,
          content: `- **Hard signs** (need immediate exploration or on-table imaging): pulsatile bleeding, expanding or pulsatile haematoma, absent distal pulses with ischaemia, palpable thrill or audible bruit.
- **Soft signs** (need further assessment, such as ABI or arterial pressure index and imaging): history of bleeding at the scene, a diminished pulse, a small stable haematoma, an injury in proximity to a major artery, or an associated nerve deficit.
- An **arterial pressure index** (injured limb systolic pressure divided by uninjured arm pressure) below 0.90 needs imaging or exploration.`,
        },
        {
          title: `Principles of repair`,
          content: `1. Control bleeding first with direct pressure or a tourniquet; never clamp blindly in a wound.
2. Gain proximal and distal control through extensile incisions outside the haematoma.
3. Give systemic or regional heparin if no contraindication, and pass Fogarty catheters to clear distal thrombus.
4. Debride the damaged vessel to healthy intima and repair by lateral suture, end-to-end anastomosis without tension, or an interposition graft of reversed GSV from the **uninjured** limb.
5. With an associated fracture, restore flow first with a temporary intraluminal shunt, then fix the bone, then perform the definitive repair.
6. Repair major veins (popliteal, femoral) when the patient is stable; ligate when not.
7. Perform fasciotomy liberally, especially after combined arterial and venous injury or ischaemia of more than a few hours.
8. In damage control, ligation of a non-essential artery or a temporary shunt may save the patient's life.`,
        },
        {
          title: `Iatrogenic and self-inflicted injury`,
          content: `- **Intra-arterial injection** of drugs (for example injections into the femoral or brachial artery by untrained providers, or of crushed tablets by drug users) causes intense spasm, endothelial injury and distal microthrombosis, leading to digital gangrene. Treatment is supportive: heparin, analgesia, elevation, and amputation of demarcated necrotic tissue. Gluteal injections can also injure the sciatic nerve.
- **Femoral and brachial catheterisation** causes false aneurysm, dissection, thrombosis and arteriovenous fistula.
- **Tight casts and traditional splints** cause compartment syndrome and limb gangrene; early presentation and immediate release of the dressing are crucial. Health education and engagement with traditional bone setters are part of prevention.
- **Supracondylar fracture of the humerus** in children can injure the brachial artery; a pink, pulseless hand after reduction needs close observation and a low threshold for exploration, while a white, pulseless hand needs urgent exploration.`,
        },
      ],
    },
    {
      title: `Varicose Veins and Chronic Venous Disease`,
      content: `Chronic venous disease ranges from telangiectasia to active ulceration. Most varicose veins are **primary**, from inherited weakness of the vein wall and valves; **secondary** varicose veins result from previous DVT (post-thrombotic syndrome), pelvic tumours, pregnancy or arteriovenous malformation and fistula.`,
      subsections: [
        {
          title: `CEAP classification`,
          content: `The CEAP system (revised 2020) describes Clinical class, Etiology, Anatomy and Pathophysiology.

| Clinical class | Description |
|---|---|
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasias or reticular veins |
| C2 | Varicose veins (C2r: recurrent) |
| C3 | Oedema |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica (fan of small veins at the ankle) |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r: recurrent active ulcer) |

Etiology is congenital (Ec), primary (Ep), secondary (Es) or not identified (En); Anatomy is superficial, deep or perforator; Pathophysiology is reflux, obstruction or both. Each clinical class may be followed by S (symptomatic) or A (asymptomatic).`,
        },
        {
          title: `Symptoms, signs and differential diagnosis`,
          content: `- **Symptoms**: aching, heaviness, itching, swelling and night cramps, worse at the end of the day and after prolonged standing, relieved by elevation. Symptoms do not always correlate with the size of the veins.
- **Examination**: examine the patient standing, look for distribution of varicosities (GSV on the medial leg and thigh; SSV on the back of the calf), a saphena varix (a groin swelling with a cough impulse and fluid thrill that disappears on lying down, to be distinguished from a femoral hernia), skin changes and ulceration. Examine the abdomen and pulses.
- **Tourniquet and Trendelenburg tests** and the tap test are taught historically but have been replaced by handheld Doppler and duplex ultrasound, which should be used in every patient considered for intervention.
- **Duplex criteria**: reflux is defined as retrograde flow lasting more than 0.5 seconds in superficial veins (and perforators), and more than 1 second in the femoral and popliteal veins, after calf compression or Valsalva manoeuvre. Duplex also identifies deep vein patency and post-thrombotic change.`,
        },
        {
          title: `Complications of varicose veins`,
          content: `- **Superficial thrombophlebitis**: a tender, red, firm cord. Duplex is advised because thrombus can extend into the deep veins at the SFJ; thrombus within 3 cm of the SFJ is managed as DVT. Superficial vein thrombosis of 5 cm or more in length is usually treated with prophylactic-dose anticoagulation (for example fondaparinux 2.5 mg subcutaneously daily for 45 days, per the CALISTO trial), but practice varies.
- **Bleeding** from a thin-walled varix at the ankle can be dramatic and occasionally fatal in elderly people living alone. Treatment is elevation of the leg and direct pressure; then definitive treatment of the vein.
- **Skin changes and ulceration** (chronic venous insufficiency, see next section).`,
        },
        {
          title: `Treatment options for varicose veins`,
          content: `| Option | Indication and notes |
|---|---|
| Conservative | Reassurance, weight loss, exercise, elevation; graduated compression stockings relieve symptoms but do not cure the disease |
| Endovenous thermal ablation (EVLA or RFA) | First-line for truncal GSV or SSV reflux (NICE CG168 and ESVS); performed under tumescent local anaesthesia with duplex guidance; quicker return to normal activity than surgery |
| Non-thermal, non-tumescent techniques | Cyanoacrylate glue, mechanochemical ablation; avoid nerve injury, useful below the knee |
| Ultrasound-guided foam sclerotherapy (UGFS) | Second-line for truncal veins (higher recurrence); excellent for tributaries, recurrent veins and residual varices; sodium tetradecyl sulfate or polidocanol |
| Open surgery: high ligation and stripping | Where endovenous techniques are unavailable or unsuitable; flush ligation of the SFJ with all tributaries, stripping of the thigh GSV to knee level to reduce saphenous nerve injury, avulsions of tributaries |
| SSV surgery | Ligation at the duplex-marked SPJ, protecting the sural and common peroneal nerves |

**Complications of treatment** include bruising, haematoma, saphenous or sural nerve injury, skin burns, thrombophlebitis, DVT and EHIT (endovenous heat-induced thrombosis extending into the deep vein), wound infection, lymphocele in the groin and recurrence. Recurrence after surgery is common in the long term, often from neovascularisation at the groin or a missed tributary.`,
        },
      ],
    },
    {
      title: `Venous Ulceration and Leg Ulcer Assessment`,
      content: `A chronic leg ulcer is an ulcer below the knee that has not healed within about 6 weeks. In high-income countries most are venous, but in Nigeria the differential is broad, and every ulcer must be assessed before compression is applied.`,
      subsections: [
        {
          title: `Differential diagnosis of leg ulcers`,
          content: `| Type | Typical site | Features |
|---|---|---|
| Venous | Gaiter area, above the medial malleolus | Shallow, sloping edges, granulating base, surrounding pigmentation, eczema and lipodermatosclerosis; moderate pain, eased by elevation |
| Arterial | Toes, heel, lateral malleolus, pressure points | Punched out, pale base, painful, worse on elevation; absent pulses |
| Neuropathic (diabetic) | Plantar surface over metatarsal heads, heel | Painless, callus rim, warm foot with pulses if not ischaemic |
| Sickle cell ulcer | Malleoli, especially lateral and medial | Young patient with sickle cell disease; painful, recurrent, slow to heal |
| Tropical ulcer | Lower third of leg | Rapidly developing painful ulcer in poorly nourished people; mixed infection |
| Buruli ulcer (Mycobacterium ulcerans) | Limbs | Painless nodule becoming large undermined ulcer; endemic in parts of West Africa |
| Marjolin ulcer | Old scar or chronic ulcer | Heaped up, everted edge, bleeding, malignant change in a long-standing ulcer; biopsy |
| Vasculitic and pyoderma gangrenosum | Variable | Purple undermined edges, systemic disease |

Biopsy any ulcer that is atypical, has an everted or rolled edge, fails to heal despite appropriate treatment, or has been present for many years.`,
        },
        {
          title: `Assessment of a venous ulcer`,
          content: `1. Take a history of DVT, fractures, pregnancy and previous vein surgery.
2. Measure the ABI in every patient before compression; mixed arterial and venous disease is common in older patients.
3. Perform duplex ultrasound of the superficial and deep veins.
4. Assess for diabetes, rheumatoid disease, sickle cell disease, nutrition and mobility.
5. Measure and photograph the ulcer for monitoring; swab only if there is clinical infection.`,
        },
        {
          title: `Treatment of venous ulceration`,
          content: `- **Compression** is the cornerstone. Multilayer compression bandaging (four-layer or short-stretch systems) delivering about 40 mmHg at the ankle heals most venous ulcers within months. Full compression is safe when the ABI is 0.80 or more; reduced compression may be used with specialist supervision when the ABI is between about 0.50 and 0.80; compression is contraindicated when the ABI is below 0.50, which needs arterial assessment.
- **Leg elevation**, walking and ankle exercises to restore the calf pump.
- **Simple non-adherent dressings** under compression; antiseptics and systemic antibiotics only for clinical infection (cellulitis), not for colonisation.
- **Pentoxifylline** (400 mg orally three times daily) is an adjunct to compression that improves healing rates in trials.
- **Early superficial venous ablation**: the EVRA trial (2018) showed that endovenous ablation of superficial reflux within two weeks of starting compression shortened healing time and increased ulcer-free time compared with deferred ablation. The ESCHAR trial showed that superficial vein surgery reduces ulcer recurrence.
- **Split-skin grafting** (including pinch or meshed grafts) speeds closure of large clean ulcers, but recurrence is likely unless the venous hypertension is treated.
- **After healing**, lifelong below-knee compression stockings (class 2 or 3) reduce recurrence.`,
        },
      ],
    },
    {
      title: `Venous Thromboembolism: DVT, PE and Prevention`,
      content: `Most DVTs begin in the calf veins, often in the soleal sinuses, and a proportion propagate into the popliteal and femoral veins. Proximal DVT carries the greatest risk of PE. Many PEs are clinically silent, and fatal PE may be the first manifestation of VTE.`,
      subsections: [
        {
          title: `Clinical features of DVT`,
          content: `- Calf or thigh pain, swelling, warmth, tenderness along the deep veins, pitting oedema and dilated superficial collateral veins. Homans' sign (calf pain on dorsiflexion) is unreliable and should not be used.
- **Phlegmasia alba dolens** (a pale, swollen, painful leg) and **phlegmasia cerulea dolens** (a massively swollen, blue, painful leg from extensive iliofemoral thrombosis with obstruction of almost all venous outflow) can progress to **venous gangrene**. Phlegmasia cerulea dolens is an emergency requiring anticoagulation, elevation and, where available, catheter-directed thrombolysis or surgical thrombectomy.
- The clinical diagnosis is unreliable: most patients investigated for suspected DVT turn out not to have it, and many with DVT have few signs.
- **Differential diagnosis**: ruptured Baker's cyst, cellulitis, muscle tear or haematoma, superficial thrombophlebitis, lymphoedema and podoconiosis, and congestive heart failure or hypoalbuminaemia (bilateral).`,
        },
        {
          title: `Diagnostic pathway for DVT`,
          content: `1. Assess the clinical probability using the two-level **Wells score for DVT** (points for active cancer, paralysis or recent plaster immobilisation, recent bed rest or major surgery, localised tenderness along the deep veins, swelling of the entire leg, calf swelling more than 3 cm compared with the other leg, pitting oedema in the symptomatic leg, collateral superficial veins and previous DVT; minus two points if an alternative diagnosis is at least as likely).
2. If DVT is **unlikely** (score 1 or less), measure the **D-dimer**; a negative result excludes DVT. A positive D-dimer leads to ultrasound.
3. If DVT is **likely** (score 2 or more), perform **proximal compression ultrasound** within 4 hours (or give interim anticoagulation if this is not possible). If the scan is negative but D-dimer positive, repeat the scan in about a week.
4. Non-compressibility of the vein under the probe is the diagnostic sign on ultrasound.

D-dimer is sensitive but not specific; it is raised after surgery, in pregnancy, cancer, infection and old age, so it is useful only to exclude VTE in low-probability patients.`,
        },
        {
          title: `Pulmonary embolism: recognition and risk`,
          content: `- **Features**: sudden dyspnoea, pleuritic chest pain, haemoptysis, tachycardia, tachypnoea, hypoxaemia, syncope and, in massive PE, shock, raised jugular venous pressure and cardiac arrest with pulseless electrical activity.
- **Investigations**: ECG (sinus tachycardia most often; S1Q3T3 and right heart strain are neither sensitive nor specific), chest radiograph (often normal; excludes other causes), arterial blood gases, D-dimer in low-probability patients, **CT pulmonary angiography** (the diagnostic test of choice), ventilation–perfusion scanning (in pregnancy or contrast allergy) and echocardiography (right ventricular dilatation; bedside test in the unstable patient).
- **Risk stratification** (ESC 2019): high-risk PE has haemodynamic instability (sustained hypotension); intermediate-risk PE has right ventricular dysfunction on imaging or raised troponin, or a high PESI score; low-risk PE has none of these.`,
        },
        {
          title: `Anticoagulant treatment`,
          content: `| Agent | Typical treatment regimen (adult, normal renal function) | Notes |
|---|---|---|
| Rivaroxaban | 15 mg orally twice daily for 21 days, then 20 mg once daily with food | No parenteral lead-in needed |
| Apixaban | 10 mg orally twice daily for 7 days, then 5 mg twice daily | No parenteral lead-in needed |
| Enoxaparin (LMWH) | 1 mg/kg subcutaneously twice daily or 1.5 mg/kg once daily | Preferred in pregnancy; adjust in renal impairment |
| Unfractionated heparin | Intravenous bolus and infusion adjusted to aPTT | Use when thrombolysis or surgery may be needed, or severe renal failure |
| Warfarin | Started with LMWH or heparin, overlap at least 5 days and until INR 2.0–3.0 for 24 hours | Cheapest; requires INR monitoring; many interactions; teratogenic |

- **Duration**: 3 months for VTE provoked by a major transient risk factor (surgery, trauma); at least 3 months and then consideration of **extended therapy** for unprovoked VTE or a persistent risk factor, balancing the risk of recurrence against bleeding.
- **Cancer-associated VTE**: LMWH or selected direct oral anticoagulants (edoxaban, rivaroxaban, apixaban), continued while the cancer is active.
- **Isolated distal (calf) DVT**: guidelines allow either 3 months of anticoagulation or serial ultrasound surveillance in selected low-risk patients; guidelines differ.
- **Contraindications to DOACs**: pregnancy and breastfeeding, severe renal impairment, mechanical heart valves and antiphospholipid syndrome.`,
        },
        {
          title: `Thrombolysis, thrombectomy and filters`,
          content: `- **High-risk (massive) PE**: give systemic thrombolysis, for example alteplase 100 mg intravenously over 2 hours (accelerated regimens are used in cardiac arrest), unless contraindicated; surgical embolectomy or catheter-directed treatment when thrombolysis is contraindicated or fails.
- **Intermediate-risk PE**: anticoagulate and monitor closely; routine thrombolysis is not recommended (PEITHO trial: fewer haemodynamic collapses but more major and intracranial bleeding), but rescue thrombolysis is given if the patient deteriorates.
- **Iliofemoral DVT**: catheter-directed thrombolysis may be considered in young patients with extensive iliofemoral thrombosis and low bleeding risk; the ATTRACT trial did not show a reduction in post-thrombotic syndrome overall but suggested benefit in symptom severity for iliofemoral DVT.
- **Inferior vena cava (IVC) filter**: indicated mainly for acute proximal DVT or PE when anticoagulation is absolutely contraindicated (for example active major bleeding or recent neurosurgery). Retrievable filters should be removed once anticoagulation is possible. Routine filter insertion in patients who can be anticoagulated is not supported (PREPIC 2).`,
        },
        {
          title: `Post-thrombotic syndrome`,
          content: `Post-thrombotic syndrome develops in a substantial proportion of patients after proximal DVT: chronic aching, swelling, heaviness, venous claudication, skin changes and ulceration from deep venous reflux and residual obstruction. Prevention depends on prompt adequate anticoagulation and avoiding recurrent ipsilateral DVT. Compression stockings relieve symptoms in established disease, although the SOX trial did not show that routine stockings prevent the syndrome. Iliac vein obstruction (including May–Thurner compression of the left common iliac vein by the right common iliac artery) can be treated by venous stenting in specialist centres.`,
        },
        {
          title: `Preventing VTE: risk assessment`,
          content: `Hospital-acquired VTE is largely preventable, and every surgical patient should be risk-assessed on admission, after surgery and when their condition changes. Thromboprophylaxis is one of the most effective safety measures in surgery, yet it is still often forgotten.
- Tools include the **Caprini score** for surgical patients and the UK Department of Health VTE risk assessment tool; both balance thrombotic risk factors against bleeding risk.
- **High-risk situations**: major abdominal or pelvic cancer surgery, hip and knee arthroplasty, hip fracture, major trauma, spinal cord injury, previous VTE, prolonged immobility, sepsis, pregnancy and the puerperium (particularly after caesarean section), obesity and oestrogen therapy.
- **Bleeding risk factors**: active bleeding, thrombocytopenia, uncontrolled hypertension, acquired or inherited bleeding disorders, and neuraxial anaesthesia timing.`,
        },
        {
          title: `Preventing VTE: mechanical and drug methods`,
          content: `- **Early mobilisation and hydration** for every patient.
- **Mechanical prophylaxis**: graduated compression stockings (avoid in PAD, neuropathy and skin damage), intermittent pneumatic compression devices and foot pumps. Mechanical methods are used alone when bleeding risk is high and combined with drugs in high-risk patients.
- **Pharmacological prophylaxis**: enoxaparin 40 mg subcutaneously once daily (started about 12 hours before or 6–12 hours after surgery), dalteparin 5,000 units daily, or unfractionated heparin 5,000 units subcutaneously two or three times daily (useful in severe renal failure). Fondaparinux and oral agents (rivaroxaban, apixaban, dabigatran) are licensed for hip and knee arthroplasty.
- **Extended prophylaxis**: about 28 days after major abdominal or pelvic cancer surgery and after hip arthroplasty or hip fracture; around 10–14 days after knee arthroplasty.
- **Neuraxial anaesthesia**: observe recommended intervals between LMWH doses and spinal or epidural puncture or catheter removal to avoid spinal haematoma.`,
        },
      ],
    },
    {
      title: `Principles of Vascular Operative Technique`,
      content: `Vascular surgery has a small number of fundamental technical principles which every general surgeon who manages trauma or emergencies should master.`,
      subsections: [
        {
          title: `Exposure, control and anticoagulation`,
          content: `- Plan incisions to allow extension; gain **proximal control before distal control** and before entering a haematoma.
- Use vascular slings and atraumatic clamps; avoid crushing calcified vessels; clamp in the plane of the plaque.
- Give systemic heparin (commonly 70–100 units/kg intravenously, or a fixed 5,000 units) before clamping in elective arterial surgery; protamine may be given to reverse it after flow is restored.
- Flush before completing an anastomosis (forward bleed and back bleed) to clear air, debris and thrombus.`,
        },
        {
          title: `Anastomosis and conduit`,
          content: `- Use monofilament non-absorbable sutures (polypropylene), passing the needle **from inside to outside on the downstream (distal) side** so that the intima is tacked down and a dissection flap is not raised.
- Ensure intima-to-intima apposition, without tension, twisting or kinking.
- **Autologous vein** (reversed or in situ GSV with valves cut by a valvulotome, arm vein or SSV) is the best conduit for below-knee and tibial bypass and for infected fields. Prosthetic grafts (Dacron for the aorta, PTFE for peripheral use) perform well in large, high-flow vessels.
- Check the result with a completion angiogram, duplex or at least a handheld Doppler signal and distal pulse.`,
        },
        {
          title: `Graft complications and surveillance`,
          content: `| Complication | Timing | Management |
|---|---|---|
| Haemorrhage | Early | Return to theatre |
| Thrombosis (technical error) | Early (first 30 days) | Thrombectomy and correction of the technical fault |
| Intimal hyperplasia stenosis | 3 months to 2 years | Duplex surveillance of vein grafts; angioplasty or patch before occlusion |
| Progression of atherosclerosis | Late | Re-intervention |
| Graft infection | Early or late | Removal of infected prosthesis and extra-anatomic bypass or in situ replacement with vein or homograft; prolonged antibiotics |
| Anastomotic false aneurysm | Late | Repair |
| Aortoenteric fistula | Late, after aortic surgery | Emergency surgery; suspect in any gastrointestinal bleed after aortic graft |`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Vascular disease looks different in children, older adults, pregnant women and people with diabetes, and the way it is managed in Enugu will often differ from the way it is managed in a well-equipped centre abroad. The principles are the same; the tools and thresholds may change.`,
      subsections: [
        {
          title: `Children and young adults`,
          content: `- Arterial disease in children is usually traumatic (supracondylar fractures, catheterisation in neonates and infants) or congenital (coarctation, vascular malformations), not atherosclerotic.
- Vascular malformations and haemangiomas are classified using the ISSVA system and are managed by multidisciplinary teams; they are covered in other lectures.
- In a young adult with limb ischaemia, think of Buerger's disease, Takayasu arteritis, popliteal entrapment syndrome, cystic adventitial disease, HIV-associated vasculopathy, thrombophilia, sickle cell disease and drug injection injury.
- VTE in children is uncommon and usually associated with central venous catheters, malignancy or severe illness; adolescent girls on hormonal contraception and teenagers with major trauma are at risk.`,
        },
        {
          title: `Elderly patients`,
          content: `- Frailty, cognitive impairment and multimorbidity modify every decision; endovascular or palliative approaches may be preferred.
- Functional outcome matters more than patency: a revascularised limb in a bedridden patient may be less useful than a well-healed amputation with good nursing care.
- Anticoagulation risk rises with age, falls and renal impairment; adjust doses and choose agents with care.
- Discuss goals of care early with patients and families, including the option of palliation when neither revascularisation nor amputation would improve the patient's life.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `- Pregnancy increases VTE risk several-fold, and the risk is highest in the puerperium, particularly after caesarean section. Left-sided DVT predominates because of compression of the left common iliac vein.
- **LMWH** is the drug of choice for treatment and prophylaxis in pregnancy, continued for the remainder of pregnancy and at least 6 weeks postpartum (total at least 3 months). Warfarin is teratogenic in the first trimester and is avoided in pregnancy but is safe during breastfeeding; DOACs are avoided in pregnancy and breastfeeding.
- For suspected PE in pregnancy, start with leg compression ultrasound if leg symptoms are present; CTPA or perfusion scanning are acceptable with appropriate counselling.
- Varicose veins commonly appear or worsen in pregnancy; manage with compression and defer intervention until after delivery, since many improve.
- Ruptured splenic artery aneurysm is a rare but recognised cause of maternal collapse.`,
        },
        {
          title: `Diabetes and the ischaemic foot`,
          content: `- Diabetic PAD is distal, multisegmental and calcified; the ABI is often falsely normal or high, so toe pressures, Doppler waveforms and clinical judgement are essential.
- Infection progresses rapidly in the ischaemic diabetic foot: urgent drainage and debridement of a foot abscess or wet gangrene comes before revascularisation.
- Multidisciplinary foot teams (surgeon, physician, nurse, podiatrist or orthotist) reduce major amputation rates. In our setting, early referral, patient education, avoidance of traditional remedies applied to open wounds and appropriate footwear are achievable goals.`,
        },
        {
          title: `Practice where resources are limited`,
          content: `- **The handheld Doppler and the ABI** are inexpensive, portable and should be available in every surgical clinic and emergency room. They diagnose PAD, grade acute ischaemia, select patients for compression and monitor vascular repairs.
- **Clinical grading** (Rutherford acute categories, Fontaine stages, WIfI) guides decisions even without imaging. On-table angiography through a needle in the femoral artery with a portable radiograph can define the run-off in theatre.
- **Open techniques** remain valuable: Fogarty embolectomy, femoral endarterectomy, vein bypass, primary arterial repair and fasciotomy are achievable in general surgical theatres.
- **Warfarin** remains an affordable anticoagulant where DOACs are unaffordable, but needs reliable INR monitoring; LMWH is often the practical bridge.
- **High ligation and stripping**, avulsions and foam sclerotherapy are effective and affordable treatments for varicose veins where endovenous equipment is unavailable.
- **Four-layer compression** can be achieved with inexpensive crepe and cohesive bandages, but staff must be trained to apply graduated pressure and to check the ABI first.
- **Prevention** offers the greatest return: smoking cessation, diabetes and hypertension control, VTE prophylaxis protocols, safe injection practices and community education about traditional bone setting.
- **Referral** to a centre with endovascular and vascular surgical expertise is appropriate for elective aortic repair, carotid surgery, complex distal bypass and catheter-directed thrombolysis. Referral should not delay emergency limb or life-saving procedures.
- **Audit** local outcomes, because good local data are scarce and figures from abroad may not apply to our patients.`,
        },
        {
          title: `Prognosis at a glance`,
          content: `| Condition | Outlook |
|---|---|
| Intermittent claudication | Limb outlook generally good; cardiovascular events are the main threat to life |
| Chronic limb-threatening ischaemia | High risk of amputation without revascularisation and high mortality within a few years |
| Acute limb ischaemia | Significant amputation and mortality rates, worse with delay and cardiac comorbidity |
| Ruptured AAA | Overall mortality very high, including deaths before hospital |
| Elective AAA repair | Low operative mortality in experienced units; lifelong surveillance after EVAR |
| Symptomatic carotid stenosis | Early endarterectomy substantially reduces the risk of stroke |
| Venous ulcer | Most heal with compression; recurrence is common unless superficial reflux is treated and compression continued |
| VTE | Recurrence risk persists after unprovoked events; post-thrombotic syndrome is common after proximal DVT |`,
        },
      ],
    },
  ],

  keyPoints: [
    `An ABI of 0.90 or less diagnoses PAD; an ABI above 1.40 means calcified, non-compressible arteries and the need for toe pressures.`,
    `PAD is a marker of systemic atherosclerosis: every patient needs smoking cessation, an antiplatelet drug, a high-intensity statin and blood pressure control.`,
    `Supervised exercise is first-line treatment for claudication, and intervention is reserved for lifestyle-limiting symptoms after best medical therapy.`,
    `Chronic limb-threatening ischaemia means rest pain or tissue loss with objective hypoperfusion; control sepsis first, then revascularise or amputate after staging with WIfI and imaging.`,
    `Acute limb ischaemia is graded by the Rutherford categories: sensory loss beyond the toes and muscle weakness define a IIb limb that needs immediate revascularisation; paralysis with inaudible venous signals defines an irreversible limb.`,
    `Give intravenous heparin at once for acute limb ischaemia and look for the embolic source, usually atrial fibrillation.`,
    `Perform four-compartment fasciotomy through two incisions when compartment syndrome is suspected or after prolonged ischaemia, and watch for hyperkalaemia and myoglobinuria.`,
    `An AAA is an infrarenal aorta of 3.0 cm or more; elective repair is offered at 5.5 cm in men (ESVS suggests 5.0 cm in women), or with rapid growth or symptoms.`,
    `In suspected rupture, use permissive hypotension, mobilise blood early and get to theatre or EVAR without delay.`,
    `Symptomatic carotid stenosis of 70–99% benefits from endarterectomy, ideally within two weeks of the event.`,
    `Varicose veins are assessed by duplex; endothermal ablation is first-line for truncal reflux, with foam sclerotherapy and surgery as alternatives.`,
    `Measure the ABI before applying compression to any leg ulcer; full compression needs an ABI of 0.80 or more.`,
    `DVT diagnosis combines the Wells score, D-dimer (only to exclude in low-probability patients) and compression ultrasound.`,
    `LMWH is the anticoagulant of choice in pregnancy; DOACs and warfarin are avoided.`,
    `Every surgical patient needs a VTE risk assessment and appropriate mechanical and pharmacological prophylaxis.`,
  ],

  examTips: [
    `When asked to examine the arterial system, start with the hands (nicotine staining, pulse rhythm), take both arm pressures, palpate the aorta, then all leg pulses; offer to measure the ABI and perform Buerger's test.`,
    `In the varicose vein short case, examine standing, look for the saphena varix and skin changes, and always say you would perform a handheld Doppler and duplex scan rather than relying on tourniquet tests.`,
    `For acute limb ischaemia, the examiner wants the Rutherford category stated with its basis (sensory loss, motor loss, Doppler signals) and the matching action.`,
    `Know the AAA surveillance intervals and repair thresholds, the endoleak types and the evidence from EVAR 1, DREAM and IMPROVE.`,
    `Quote the carotid trials precisely: NASCET and ECST for symptomatic disease, ACST and ACAS for asymptomatic disease, and the two-week timing for symptomatic surgery.`,
    `For DVT, describe the pathway from the Wells score to D-dimer to ultrasound, and give a full anticoagulant regimen with dose, route and duration.`,
    `In a leg ulcer long case, give a structured differential including sickle cell, tropical, Buruli and Marjolin ulcers, and state that you would biopsy an atypical or long-standing ulcer.`,
  ],

  clinicalPearls: [
    `A foot that is pink when hanging over the bed and white when elevated is ischaemic, not healthy; dependent rubor is a sign of severe ischaemia.`,
    `In a diabetic patient with an ulcer, a normal or high ABI does not exclude ischaemia; check toe pressures and listen to the pedal Doppler waveforms.`,
    `A widened, easily felt popliteal pulse is an aneurysm until proved otherwise; examine the other knee and the abdomen.`,
    `Patients with acute limb ischaemia often look for the cause in their legs; you must look for it in their heart.`,
    `Pain on passive stretch in a reperfused leg is compartment syndrome; do not wait for the pulse to disappear.`,
    `A known AAA patient with back pain and collapse has a rupture until proved otherwise, even if the pain resembles renal colic.`,
    `A neck haematoma after carotid endarterectomy can obstruct the airway within minutes; open the wound at the bedside before intubation attempts fail.`,
    `Superficial thrombophlebitis near the groin can extend into the femoral vein; scan it rather than prescribing anti-inflammatories alone.`,
    `A positive D-dimer in a postoperative patient tells you almost nothing; use imaging based on clinical probability.`,
  ],

  commonMistakes: [
    `Arranging angiography for a claudicant before best medical therapy and exercise have been tried; imaging is for planning intervention, not for diagnosing PAD.`,
    `Revascularising a foot with uncontrolled wet gangrene or abscess before draining and debriding the sepsis.`,
    `Delaying heparin and theatre for imaging in a category IIb acutely ischaemic limb, or attempting revascularisation of an irreversible category III limb.`,
    `Giving large volumes of crystalloid to a patient with a suspected ruptured AAA to normalise the blood pressure.`,
    `Applying four-layer compression to a leg ulcer without measuring the ABI, causing pressure necrosis in an ischaemic leg.`,
    `Assuming every leg ulcer in a young Nigerian patient is venous, and missing sickle cell disease, Buruli ulcer or malignant change.`,
    `Using D-dimer to diagnose VTE in a high-probability or postoperative patient, or omitting thromboprophylaxis after caesarean section and major surgery.`,
    `Prescribing warfarin or a DOAC to a pregnant woman with DVT instead of LMWH.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Sidawy AN, Perler BA (eds). Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2022.`,
    `Conte MS, Bradbury AW, Kolh P, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg. 2019;69(6S):3S–125S.`,
    `Aboyans V, Ricco JB, Bartelink MEL, et al. 2017 ESC Guidelines on the diagnosis and treatment of peripheral arterial diseases, in collaboration with the European Society for Vascular Surgery (ESVS). Eur Heart J. 2018;39(9):763–816.`,
    `Björck M, Earnshaw JJ, Acosta S, et al. European Society for Vascular Surgery (ESVS) 2020 Clinical Practice Guidelines on the Management of Acute Limb Ischaemia. Eur J Vasc Endovasc Surg. 2020;59(2):173–218.`,
    `Wanhainen A, Van Herzeele I, Bastos Goncalves F, et al. European Society for Vascular Surgery (ESVS) 2024 Clinical Practice Guidelines on the Management of Abdominal Aorto-Iliac Artery Aneurysms. Eur J Vasc Endovasc Surg. 2024;67(2):192–331.`,
    `Naylor R, Rantner B, Ancetti S, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7–111.`,
    `De Maeseneer MG, Kakkos SK, Aherne T, et al. European Society for Vascular Surgery (ESVS) 2022 Clinical Practice Guidelines on the Management of Chronic Venous Disease of the Lower Limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184–267.`,
    `Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543–603.`,
    `Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic therapy for VTE disease: second update of the CHEST guideline and expert panel report. Chest. 2021;160(6):e545–e608.`,
    `National Institute for Health and Care Excellence. Varicose veins: diagnosis and management. Clinical guideline CG168. London: NICE; 2013.`,
    `Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration. N Engl J Med. 2018;378(22):2105–2114.`,
    `Farber A, Menard MT, Conte MS, et al. Surgery or endovascular therapy for chronic limb-threatening ischemia. N Engl J Med. 2022;387(25):2305–2316.`,
    `North American Symptomatic Carotid Endarterectomy Trial Collaborators. Beneficial effect of carotid endarterectomy in symptomatic patients with high-grade carotid stenosis. N Engl J Med. 1991;325(7):445–453.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old man who smokes 30 cigarettes a day complains of cramping pain in the right calf after walking about 150 m, relieved within 2 minutes of standing still. The right femoral pulse is normal, but popliteal and pedal pulses are absent. His right ABI is 0.68. What is the most appropriate initial management?`,
      options: [
        `Urgent digital subtraction angiography with a view to angioplasty`,
        `Smoking cessation, antiplatelet therapy, a high-intensity statin and a supervised exercise programme`,
        `Femoropopliteal bypass with reversed great saphenous vein`,
        `Warfarin to a target INR of 2.0–3.0`,
        `Lumbar spine MRI to exclude spinal stenosis`,
      ],
      correctAnswer: 1,
      explanation: `This is typical calf claudication from femoropopliteal disease confirmed by an ABI below 0.90. Initial management is best medical therapy and supervised exercise, which improve walking distance and reduce cardiovascular risk. Angiography and bypass are reserved for lifestyle-limiting symptoms persisting after at least 3 months of conservative treatment in a patient who has stopped smoking. Warfarin has no role in stable claudication. Spinal stenosis is unlikely because relief on standing still and the low ABI point to an arterial cause.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old diabetic woman has a non-healing ulcer on the tip of her second toe. Pedal pulses are not palpable. Her ABI is recorded as 1.52 in both legs. What is the best next step in assessing perfusion?`,
      options: [
        `Accept the ABI as normal and treat the ulcer as purely neuropathic`,
        `Repeat the ABI after a treadmill exercise test`,
        `Apply four-layer compression bandaging and review in two weeks`,
        `Measure toe pressures and assess the pedal Doppler waveforms`,
        `Proceed directly to below-knee amputation`,
      ],
      correctAnswer: 3,
      explanation: `An ABI above 1.40 indicates non-compressible calcified tibial arteries, common in diabetes, and cannot be relied upon. Toe pressures (toe arteries are rarely calcified) and Doppler waveforms give a true assessment of perfusion; a toe pressure below 30 mmHg indicates severe ischaemia. Treating the ulcer as neuropathic risks missing CLTI. Exercise ABI adds nothing when the cuff cannot compress the artery. Compression could cause necrosis in an ischaemic foot, and amputation is premature without assessment.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old man with atrial fibrillation presents 4 hours after sudden severe pain in his left leg. The leg is cold and pale below the knee, there is numbness of the foot and dorsum beyond the toes, and he has weak dorsiflexion of the ankle. Arterial Doppler signals at the ankle are absent; venous signals are present. What is the Rutherford category and the most appropriate management?`,
      options: [
        `Category IIb; intravenous heparin and immediate surgical revascularisation`,
        `Category I; heparin and elective imaging the next day`,
        `Category IIa; catheter-directed thrombolysis over 24 hours`,
        `Category III; primary above-knee amputation`,
        `Category IIa; oral anticoagulation and outpatient review`,
      ],
      correctAnswer: 0,
      explanation: `Sensory loss beyond the toes with mild to moderate muscle weakness, inaudible arterial and audible venous signals define a category IIb, immediately threatened limb. It needs heparin and immediate revascularisation, here most likely femoral embolectomy given atrial fibrillation. Category I and IIa limbs have no motor deficit and minimal sensory loss, allowing imaging or thrombolysis; thrombolysis is too slow for IIb. Category III implies profound paralysis, anaesthesia and absent venous signals, which this patient does not have.`,
    },
    {
      id: 'q4',
      question: `After femoral embolectomy for a leg that had been ischaemic for 9 hours, a patient complains of increasing calf pain 6 hours later. The calf is tense, and passive plantar flexion of the toes is very painful. Pedal pulses are palpable. What is the most appropriate management?`,
      options: [
        `Increase opioid analgesia and reassess in the morning`,
        `Duplex scan to exclude DVT before any further action`,
        `Four-compartment fasciotomy through two incisions`,
        `Repeat embolectomy because the pulse may be lost soon`,
        `Elevate the leg above heart level and apply a compression bandage`,
      ],
      correctAnswer: 2,
      explanation: `Pain out of proportion and pain on passive stretch after reperfusion of a prolonged ischaemic limb indicate compartment syndrome. Palpable pulses do not exclude it, because loss of pulse is a late sign. Treatment is urgent four-compartment fasciotomy through anterolateral and posteromedial incisions. Waiting with analgesia risks muscle necrosis. Duplex for DVT delays treatment. Repeat embolectomy addresses the wrong problem. Elevation reduces arterial inflow and compression raises compartment pressure further, both harmful.`,
    },
    {
      id: 'q5',
      question: `A 68-year-old man is found on a surveillance ultrasound to have an asymptomatic infrarenal aortic aneurysm of 5.1 cm, up from 4.9 cm one year ago. He is fit and an ex-smoker. What is the most appropriate management?`,
      options: [
        `Elective open repair within 4 weeks`,
        `Elective EVAR within 4 weeks`,
        `Discharge from surveillance as growth is slow`,
        `Annual ultrasound surveillance only`,
        `Ultrasound surveillance every 3–6 months with best medical therapy`,
      ],
      correctAnswer: 4,
      explanation: `An asymptomatic 5.1 cm AAA in a man, growing slowly, is managed with ultrasound surveillance every 3–6 months and best medical therapy (statin, antiplatelet, blood pressure control). The UK Small Aneurysm Trial and ADAM showed no survival benefit from early repair below 5.5 cm. Open repair or EVAR is offered at 5.5 cm in men, growth exceeding 1 cm a year, or symptoms. Annual surveillance suits smaller aneurysms (below 4.5 cm in the UK, 4.0–4.9 cm by ESVS), and discharge is unsafe.`,
    },
    {
      id: 'q6',
      question: `A 74-year-old man known to have a 6 cm AAA collapses at home with sudden back pain. On arrival he is confused but responds to voice; pulse 120/min, systolic pressure 76 mmHg. What is the most appropriate immediate fluid strategy while theatre is prepared?`,
      options: [
        `Rapid infusion of 3 L of crystalloid to restore systolic pressure above 120 mmHg`,
        `No fluids at all until the aorta is clamped, regardless of conscious level`,
        `Permissive hypotension, giving small volumes of blood products to maintain consciousness`,
        `Colloid infusion to normalise blood pressure before CT angiography`,
        `Vasopressor infusion to a mean arterial pressure of 90 mmHg`,
      ],
      correctAnswer: 2,
      explanation: `In ruptured AAA, permissive (hypotensive) resuscitation is recommended: accept a systolic pressure of roughly 70–90 mmHg provided the patient remains conscious, giving blood products judiciously. Aggressive crystalloid or colloid raises pressure, dislodges clot, dilutes clotting factors and increases bleeding. Withholding all fluid even as consciousness falls risks cardiac arrest. Vasopressors to a high target have the same disadvantage as excess fluid. Imaging should not delay surgery in an unstable patient.`,
    },
    {
      id: 'q7',
      question: `Two years after EVAR, a surveillance CT shows that the aneurysm sac has grown by 6 mm and contrast is seen entering the sac at the proximal sealing zone below the renal arteries. What type of endoleak is this and how urgent is treatment?`,
      options: [
        `Type I; requires prompt intervention`,
        `Type II; observe with continued surveillance`,
        `Type III; observe because it usually seals`,
        `Type IV; self-limiting graft porosity`,
        `Type V; endotension requiring no action`,
      ],
      correctAnswer: 0,
      explanation: `Flow into the sac at the proximal or distal attachment zone is a type I endoleak. It transmits systemic pressure to the sac and carries a high risk of rupture, so it needs prompt correction with a proximal cuff, endoanchors or conversion. Type II endoleaks arise from lumbar or inferior mesenteric back-flow and are usually observed. Type III (component separation) also needs treatment but is not at the seal zone. Type IV is early porosity, and type V shows sac growth without visible leak.`,
    },
    {
      id: 'q8',
      question: `A 66-year-old man had an episode of right arm weakness and difficulty speaking that resolved within 30 minutes, 5 days ago. Duplex and CT angiography show a 78% stenosis of the left internal carotid artery. He is otherwise fit. What is the best management?`,
      options: [
        `Best medical therapy alone, with repeat duplex in 6 months`,
        `Left carotid endarterectomy after a 3-month period of stabilisation`,
        `Right carotid endarterectomy`,
        `Anticoagulation with warfarin and no surgery`,
        `Best medical therapy and left carotid endarterectomy within 14 days of the event`,
      ],
      correctAnswer: 4,
      explanation: `A left hemispheric TIA with 70–99% ipsilateral stenosis is a strong indication for carotid endarterectomy, as shown by NASCET and ECST. Benefit is greatest when surgery is performed within two weeks of symptoms, because the early recurrent stroke risk is highest. Waiting three months loses most of the benefit. Medical therapy alone is inferior for this degree of stenosis. The right carotid is the wrong side for right-sided symptoms. Warfarin is not indicated for carotid atheroma.`,
    },
    {
      id: 'q9',
      question: `On the first day after a left carotid endarterectomy, a patient's tongue deviates to the left on protrusion. Which nerve has been injured?`,
      options: [
        `Left vagus nerve`,
        `Left hypoglossal nerve`,
        `Left glossopharyngeal nerve`,
        `Marginal mandibular branch of the left facial nerve`,
        `Left accessory nerve`,
      ],
      correctAnswer: 1,
      explanation: `The hypoglossal nerve crosses the internal and external carotid arteries above the bifurcation and is at risk during high exposure. Injury causes weakness of genioglossus on that side, so the protruded tongue deviates towards the side of injury. Vagal or recurrent laryngeal injury causes hoarseness. The glossopharyngeal nerve, rarely injured, affects swallowing and the gag reflex. Marginal mandibular injury droops the angle of the mouth. Accessory nerve injury weakens trapezius and sternocleidomastoid.`,
    },
    {
      id: 'q10',
      question: `A 32-year-old man who smokes 20 cigarettes a day presents with painful ulcers at the tips of two toes and a history of tender red cords on his forearm that came and went. Femoral and popliteal pulses are normal, but pedal pulses are absent. What is the single most important treatment?`,
      options: [
        `Femorodistal bypass to the dorsalis pedis artery`,
        `High-dose intravenous corticosteroids`,
        `Lumbar sympathectomy`,
        `Complete and permanent cessation of all tobacco use`,
        `Long-term warfarin anticoagulation`,
      ],
      correctAnswer: 3,
      explanation: `A young male smoker with distal ischaemic ulcers, normal proximal pulses and migratory superficial thrombophlebitis has thromboangiitis obliterans (Buerger's disease). Complete abstinence from tobacco in all forms is the only intervention shown to halt progression and prevent amputation. Distal bypass is rarely possible because of small-vessel disease and has poor patency if smoking continues. Steroids are used for Takayasu arteritis, not Buerger's disease. Sympathectomy and anticoagulation have no proven role.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old market trader has had a venous ulcer above the left medial malleolus for 3 months. The left ABI is 0.95. Duplex shows great saphenous reflux with a patent, competent deep system. What combination is most likely to speed healing?`,
      options: [
        `Multilayer compression with early endovenous ablation of the great saphenous vein`,
        `Topical antibiotics and daily dressing without compression`,
        `Compression alone, deferring all venous intervention until the ulcer heals`,
        `Long-term oral antibiotics and leg elevation`,
        `Femoropopliteal bypass to improve arterial inflow`,
      ],
      correctAnswer: 0,
      explanation: `With a normal ABI, full multilayer compression is safe and is the cornerstone of treatment. The EVRA trial showed that early endovenous ablation of superficial reflux, within two weeks of starting compression, shortened healing time compared with deferring ablation until healing. Compression alone works but is slower. Antibiotics, topical or oral, are for clinical infection, not colonisation, and dressings without compression rarely heal venous ulcers. Arterial bypass is irrelevant with a normal ABI.`,
    },
    {
      id: 'q12',
      question: `An 80-year-old woman has a shallow ulcer above the medial malleolus with surrounding pigmentation. Her ABI is 0.45. Before any treatment of the ulcer, what is the most appropriate step?`,
      options: [
        `Apply full four-layer compression bandaging`,
        `Apply a class 3 compression stocking`,
        `Refer for arterial assessment and imaging; avoid compression`,
        `Perform split-skin grafting of the ulcer`,
        `Perform great saphenous vein stripping`,
      ],
      correctAnswer: 2,
      explanation: `An ABI below 0.50 indicates severe arterial disease, and compression is contraindicated because it may cause pressure necrosis and limb loss. The patient needs arterial imaging and consideration of revascularisation; the ulcer may be mixed arterial and venous. Full compression requires an ABI of 0.80 or more, and reduced compression may be used cautiously between about 0.50 and 0.80. Stockings apply the same risk. Grafting and venous surgery will fail without adequate arterial inflow.`,
    },
    {
      id: 'q13',
      question: `A 40-year-old woman has a tender, red, firm cord along the medial thigh 5 days after a long road journey. Duplex shows thrombus in the great saphenous vein extending to within 2 cm of the saphenofemoral junction. What is the most appropriate management?`,
      options: [
        `Topical non-steroidal gel and reassurance`,
        `Oral antibiotics for presumed cellulitis`,
        `Compression stockings alone`,
        `Urgent high saphenous ligation under local anaesthesia as the only treatment`,
        `Therapeutic anticoagulation, as for deep vein thrombosis`,
      ],
      correctAnswer: 4,
      explanation: `Superficial vein thrombosis within about 3 cm of the saphenofemoral junction carries a high risk of extension into the common femoral vein and pulmonary embolism, so it is treated as DVT with therapeutic anticoagulation. Topical anti-inflammatories and stockings are appropriate only for small, distal thrombophlebitis. This is a sterile inflammatory process, so antibiotics are not indicated. Surgical ligation alone is inferior to anticoagulation in preventing VTE and carries operative risk.`,
    },
    {
      id: 'q14',
      question: `A 35-year-old woman presents with a swollen right calf 2 weeks after starting a combined oral contraceptive. Her Wells DVT score is 1, so DVT is unlikely. What is the most appropriate next investigation?`,
      options: [
        `Venography`,
        `D-dimer measurement`,
        `CT pulmonary angiography`,
        `Thrombophilia screen`,
        `Plain radiograph of the knee`,
      ],
      correctAnswer: 1,
      explanation: `In a patient in whom DVT is unlikely (Wells score of 1 or less), a D-dimer is the next step; a negative result safely excludes DVT without imaging, and a positive result leads to compression ultrasound. Venography is invasive and no longer first-line. CT pulmonary angiography is for suspected PE, not an isolated swollen leg. Thrombophilia testing does not diagnose an acute DVT and is not done during acute presentation. A knee radiograph does not assess the veins.`,
    },
    {
      id: 'q15',
      question: `On the fourth day after an emergency laparotomy for bowel obstruction, a 60-year-old man develops a swollen, tender left calf. His Wells score is 3. What is the most appropriate diagnostic step?`,
      options: [
        `D-dimer; if negative, DVT is excluded`,
        `D-dimer; if positive, start anticoagulation without imaging`,
        `Clinical observation, because postoperative swelling is expected`,
        `Proximal compression ultrasound of the leg veins`,
        `Homans' sign to confirm the diagnosis`,
      ],
      correctAnswer: 3,
      explanation: `With a Wells score of 2 or more DVT is likely, so compression ultrasound is required, with interim anticoagulation if it is delayed. D-dimer is almost always raised after surgery, so a positive result is meaningless and anticoagulating on it alone is wrong. A negative D-dimer is too unreliable in high-probability patients to exclude DVT. Observation risks missing a DVT that could cause PE. Homans' sign is neither sensitive nor specific and should not be used.`,
    },
    {
      id: 'q16',
      question: `A 29-year-old woman at 24 weeks of gestation has an ultrasound-confirmed left femoral DVT. Renal function is normal. What is the most appropriate treatment?`,
      options: [
        `Warfarin with a target INR of 2.0–3.0 for the rest of the pregnancy`,
        `Rivaroxaban 15 mg twice daily for 21 days, then 20 mg once daily`,
        `Insertion of a permanent inferior vena cava filter`,
        `Aspirin 75 mg daily until delivery`,
        `Weight-adjusted low-molecular-weight heparin for the rest of pregnancy and at least 6 weeks postpartum`,
      ],
      correctAnswer: 4,
      explanation: `LMWH does not cross the placenta and is the anticoagulant of choice for VTE in pregnancy, continued for the remainder of pregnancy and at least 6 weeks postpartum, with a minimum total of 3 months. Warfarin crosses the placenta, is teratogenic in the first trimester and causes fetal bleeding later. DOACs such as rivaroxaban are contraindicated in pregnancy. An IVC filter is reserved for patients who cannot be anticoagulated. Aspirin is not adequate treatment for DVT.`,
    },
    {
      id: 'q17',
      question: `A 55-year-old woman develops sudden breathlessness 6 days after hip replacement. CT pulmonary angiography confirms bilateral PE. She has a systolic pressure of 75 mmHg despite fluids, cold peripheries and a dilated right ventricle on bedside echocardiography. The team judges that the benefit of reperfusion outweighs her surgical bleeding risk. What is the most appropriate treatment?`,
      options: [
        `Systemic thrombolysis, for example alteplase 100 mg intravenously over 2 hours, with heparin`,
        `Subcutaneous enoxaparin 1 mg/kg twice daily alone`,
        `Oral apixaban 10 mg twice daily`,
        `Insertion of an inferior vena cava filter alone`,
        `Increase intravenous crystalloid to 4 L over the next hour`,
      ],
      correctAnswer: 0,
      explanation: `Sustained hypotension makes this high-risk (massive) PE, which is an indication for systemic thrombolysis unless contraindicated. Recent major surgery is a relative contraindication, so the bleeding risk must be weighed; surgical or catheter embolectomy is the alternative where thrombolysis is unsafe. Subcutaneous LMWH and oral apixaban are appropriate for haemodynamically stable PE but act too slowly here. A filter does not remove the existing clot. Large fluid volumes can worsen a failing, dilated right ventricle.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old man has a gunshot wound to the medial thigh. There is a pulsatile, expanding haematoma, and the foot is cold with absent pulses. He is haemodynamically stable after resuscitation, and the femur is intact. What is the most appropriate management?`,
      options: [
        `CT angiography before deciding on exploration`,
        `Observation with hourly pulse checks`,
        `Immediate surgical exploration with proximal control and arterial repair`,
        `Ligation of the superficial femoral artery as definitive treatment`,
        `Heparin infusion and review in 6 hours`,
      ],
      correctAnswer: 2,
      explanation: `An expanding pulsatile haematoma and distal ischaemia are hard signs of arterial injury and require immediate exploration, with proximal and distal control outside the haematoma, thrombectomy and repair, usually with reversed vein from the uninjured leg. Imaging delays treatment and is for soft signs. Observation or heparin alone allows ischaemia to become irreversible. Ligation of the superficial femoral artery is a damage-control option for an unstable patient, not a definitive plan in a stable one.`,
    },
    {
      id: 'q19',
      question: `A 46-year-old teacher has symptomatic varicose veins of the left leg (CEAP C2s) with great saphenous reflux from the saphenofemoral junction on duplex. The deep veins are normal. Endovenous equipment is available. What is the recommended first-line treatment?`,
      options: [
        `Lifelong class 2 compression stockings only`,
        `Endovenous thermal ablation of the great saphenous vein`,
        `Ultrasound-guided foam sclerotherapy as first choice`,
        `High ligation and stripping under general anaesthesia`,
        `Subfascial endoscopic perforator surgery`,
      ],
      correctAnswer: 1,
      explanation: `For symptomatic truncal great saphenous reflux, NICE and ESVS guidelines recommend endovenous thermal ablation (laser or radiofrequency) as first-line, because it is as effective as surgery with less pain and faster return to work. Foam sclerotherapy is second-line for truncal veins because of higher recurrence, and is better for tributaries. Surgery remains effective where endovenous treatment is unavailable. Compression relieves symptoms but does not treat reflux. Perforator surgery is not indicated with normal deep veins.`,
    },
    {
      id: 'q20',
      question: `A 22-year-old man with sickle cell anaemia has a painful, recurrent ulcer over the lateral malleolus. Pedal pulses are palpable and the ABI is 1.05. Duplex shows no venous reflux. Which statement best guides management?`,
      options: [
        `This is a venous ulcer and needs great saphenous ablation`,
        `This is an arterial ulcer and needs angiography`,
        `This is a Marjolin ulcer and needs wide excision without biopsy`,
        `This is a sickle cell leg ulcer: optimise haemoglobin, give wound care and compression, and consider grafting`,
        `This is a neuropathic ulcer and needs offloading only`,
      ],
      correctAnswer: 3,
      explanation: `Painful ulcers around the malleoli in a young person with sickle cell disease and no arterial or venous abnormality are sickle cell leg ulcers. Management includes optimising the haematological state, local wound care, compression for oedema, treating infection and skin grafting when indicated; recurrence is common. Without reflux, venous ablation is irrelevant. The normal ABI excludes significant arterial disease. Marjolin ulcer arises in long-standing scars and needs biopsy first. Neuropathic ulcers are painless and plantar.`,
    },
    {
      id: 'q21',
      question: `A 69-year-old man has an easily palpable, widened pulsation behind the right knee. Duplex shows a 2.6 cm popliteal aneurysm containing mural thrombus. He is asymptomatic. Why is elective repair recommended?`,
      options: [
        `Because popliteal aneurysms commonly rupture into the knee joint`,
        `Because thrombosis or distal embolism can cause acute limb ischaemia with a high amputation rate`,
        `Because they compress the tibial nerve and cause foot drop in most patients`,
        `Because they always progress to an arteriovenous fistula`,
        `Because surgery prevents an associated AAA from forming`,
      ],
      correctAnswer: 1,
      explanation: `Popliteal aneurysms rarely rupture; their danger is thrombosis or distal embolisation, which destroy the run-off vessels and cause acute limb ischaemia with high amputation rates. Repair is advised at about 2 cm or when mural thrombus is present, by exclusion and bypass or stent graft. Nerve compression and arteriovenous fistula are uncommon. Popliteal aneurysms are frequently bilateral and associated with AAA, so the other knee and aorta should be imaged, but repair does not prevent an AAA.`,
    },
    {
      id: 'q22',
      question: `A 64-year-old man with diabetes presents with a swollen, foul-smelling, fluctuant forefoot with wet gangrene of two toes, fever and a white cell count of 22 × 10⁹/L. Pedal pulses are absent and his toe pressure is 20 mmHg. What is the most appropriate first step?`,
      options: [
        `Arrange elective CT angiography and plan a distal bypass within 2 weeks`,
        `Start oral antibiotics and review in clinic`,
        `Immediate femorodistal bypass before any debridement`,
        `Apply compression bandaging to reduce swelling`,
        `Intravenous antibiotics with urgent drainage and debridement, then revascularisation planning`,
      ],
      correctAnswer: 4,
      explanation: `This is an infected, ischaemic diabetic foot with sepsis. The priority is to control infection by urgent drainage, debridement or guillotine amputation of non-viable tissue, with intravenous antibiotics, before revascularisation. Bypass into an uncontrolled septic field risks graft infection and the patient may deteriorate while waiting. Elective imaging delays source control, and oral antibiotics in clinic are inadequate for systemic sepsis. Compression is contraindicated in severe ischaemia with a toe pressure of 20 mmHg.`,
    },
    {
      id: 'q23',
      question: `A 72-year-old man had open repair of a ruptured AAA. On the second postoperative day he passes bloody diarrhoea and develops a rising lactate and abdominal tenderness. What is the most likely cause?`,
      options: [
        `Ischaemic colitis of the sigmoid colon after loss of inferior mesenteric artery flow`,
        `Clostridioides difficile colitis from perioperative antibiotics`,
        `Aortoenteric fistula`,
        `Haemorrhoidal bleeding from straining`,
        `Diverticular bleeding unrelated to surgery`,
      ],
      correctAnswer: 0,
      explanation: `Colonic ischaemia, typically of the sigmoid, is a recognised complication of aortic surgery, especially after rupture, because the inferior mesenteric artery is ligated or occluded and collateral flow is impaired by hypotension. Bloody diarrhoea within days, with a rising lactate and tenderness, should prompt urgent sigmoidoscopy and, if transmural, colectomy. C. difficile colitis is possible but less likely so early. Aortoenteric fistula is a late complication. Haemorrhoidal and diverticular bleeding would not explain the lactate and peritonism.`,
    },
    {
      id: 'q24',
      question: `A 59-year-old woman with a 3-month-old provoked proximal DVT after knee surgery has completed rivaroxaban treatment. The surgery was her only risk factor, and she has no residual symptoms. What is the most appropriate decision about anticoagulation?`,
      options: [
        `Continue lifelong anticoagulation`,
        `Switch to warfarin for a further 6 months`,
        `Insert a retrievable inferior vena cava filter and stop anticoagulation`,
        `Stop anticoagulation after 3 months of treatment`,
        `Continue for 12 months and then repeat the thrombophilia screen`,
      ],
      correctAnswer: 3,
      explanation: `VTE provoked by a major transient risk factor such as surgery has a low recurrence risk once the factor resolves, and guidelines recommend 3 months of anticoagulation, then stopping. Extended or lifelong therapy is considered for unprovoked VTE, recurrent VTE or persistent risk factors such as active cancer, where the recurrence risk outweighs bleeding risk. Switching agents adds nothing. A filter is for patients who cannot be anticoagulated, not a way of stopping therapy. Thrombophilia testing would not change management here.`,
    },
    {
      id: 'q25',
      question: `A 14-year-old boy presents with a cold, mottled forearm and hand 3 days after a traditional bone setter applied tight bamboo splints to a fractured forearm. The hand is insensate, the fingers are fixed and cannot be moved passively, and there is no Doppler signal at the wrist. What is the most likely outcome and appropriate management?`,
      options: [
        `Reversible ischaemia; remove the splints and observe`,
        `Compartment syndrome only; fasciotomy will restore full function`,
        `Irreversible ischaemia; resuscitation, then amputation at the appropriate level`,
        `Brachial artery embolism; perform embolectomy`,
        `Raynaud phenomenon; give a calcium channel blocker`,
      ],
      correctAnswer: 2,
      explanation: `Days of external compression have produced irreversible ischaemia: an insensate limb with fixed rigor of the muscles, mottling and absent Doppler signals corresponds to Rutherford category III. Revascularisation or late fasciotomy cannot restore function and risk reperfusion injury and sepsis, so management is resuscitation, treatment of hyperkalaemia and renal injury, and amputation at a level with viable tissue. Simple splint removal and observation are inadequate. There is no embolic source, and Raynaud phenomenon does not cause fixed tissue death.`,
    },
  ],
};

export default article;
