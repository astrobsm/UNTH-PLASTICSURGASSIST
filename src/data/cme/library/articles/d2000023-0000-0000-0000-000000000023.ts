import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Management of Varicose Veins and Chronic Venous Insufficiency`,

  overview: `A 52-year-old market trader from Ogbete comes to the surgical outpatient clinic with "swollen worms" on her right leg that she has had since her third pregnancy. For years they only ached at the end of a long day standing at her stall. Now the skin above her ankle has become dark, hard and itchy, and two months ago a small knock left a wound that will not heal. She has used herbal poultices and a relative's antibiotic tablets. Her story contains almost the whole natural history of chronic venous disease: a common, often dismissed cosmetic complaint that, in a proportion of patients, progresses over decades to skin damage and ulceration that costs livelihoods and years of disability.

**Varicose veins** are subcutaneous veins of the lower limb that are dilated to 3 mm or more in diameter, measured in the standing position, and are usually tortuous. They are the most visible sign of **chronic venous disease (CVD)**, a spectrum that runs from telangiectasia (thread veins) and reticular veins, through varicose veins, to oedema, skin changes and venous ulceration. The term **chronic venous insufficiency (CVI)** is reserved for the advanced end of that spectrum, where venous hypertension has produced oedema, skin changes or ulceration (CEAP clinical classes C3 to C6).

This lecture covers the anatomy and physiology of the lower limb veins, the pathophysiology of venous hypertension, the CEAP classification, history and examination, duplex ultrasound and its interpretation, conservative treatment, the modern hierarchy of interventions (endothermal ablation, non-thermal ablation, foam sclerotherapy and open surgery), the operation of saphenofemoral ligation and stripping step by step, complications of the disease and of its treatment, venous ulcer care, special groups and practice in a resource-limited setting such as ours. The aim is that you can assess a patient with varicose veins, decide who needs what, explain the options honestly and avoid the classic errors that produce recurrence, nerve injury or a missed arterial problem.`,

  learningObjectives: [
    `Define varicose veins, telangiectasia, reticular veins, chronic venous disease and chronic venous insufficiency, and outline their global and local epidemiology and risk factors.`,
    `Describe the surgical anatomy of the great and small saphenous veins, the saphenofemoral and saphenopopliteal junctions, the perforating veins and the nerves at risk during treatment.`,
    `Explain the calf muscle pump, ambulatory venous hypertension and the inflammatory cascade that leads from valve failure to lipodermatosclerosis and ulceration.`,
    `Classify a patient using the CEAP 2020 system and distinguish primary, secondary and congenital varicose veins.`,
    `Take a focused venous history, examine the limb (including the arterial supply), and interpret duplex ultrasound findings, including reflux thresholds and ankle brachial pressure index.`,
    `Plan conservative treatment, including compression therapy and its contraindications, and select appropriate interventional treatment (endothermal ablation, foam sclerotherapy, non-thermal ablation or open surgery).`,
    `Describe the steps, complications and causes of failure of saphenofemoral ligation and stripping, and of endovenous procedures.`,
    `Manage the complications of varicose veins, including superficial venous thrombosis, haemorrhage and venous leg ulceration, and adapt care to pregnancy, children, older adults and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and the Spectrum of Venous Disease`,
      content: `Precise language matters because treatment, insurance cover and research outcomes all depend on it. The international consensus terms used in the CEAP classification are summarised below.

- **Telangiectasia** (spider or thread veins): a confluence of dilated intradermal venules less than 1 mm in diameter.
- **Reticular veins**: dilated, bluish subdermal veins 1–3 mm in diameter, usually tortuous.
- **Varicose veins**: subcutaneous veins 3 mm or more in diameter in the upright position. They may involve the saphenous trunks, their tributaries or non-saphenous superficial veins.
- **Corona phlebectatica**: a fan-shaped pattern of numerous small intradermal veins on the medial or lateral ankle and foot, now recognised as an early sign of advanced venous disease.
- **Chronic venous disease**: any morphological and functional abnormality of the venous system of long duration, manifested by symptoms or signs that need investigation or care.
- **Chronic venous insufficiency**: functional abnormalities of the venous system producing oedema, skin changes or venous ulcers.
- **Post-thrombotic syndrome**: chronic venous symptoms and signs that follow deep vein thrombosis, caused by residual obstruction and valve damage in the deep veins.

Varicose veins are therefore a sign, not a diagnosis. The diagnosis is the underlying disorder: superficial venous reflux (most common), deep venous reflux, deep venous obstruction, or a combination. Thinking in these terms prevents the commonest error in this field, which is to treat what is visible without finding out where the blood is flowing the wrong way.`,
      subsections: [
        {
          title: `Primary, secondary and congenital varicosities`,
          content: `- **Primary varicose veins** arise from intrinsic weakness of the vein wall and valves without an identifiable cause. They account for the great majority of patients seen in clinic.
- **Secondary varicose veins** result from an identifiable cause, most often previous deep vein thrombosis (post-thrombotic), but also pelvic tumours, pregnancy, iliac vein compression (May–Thurner syndrome), arteriovenous fistula (traumatic or iatrogenic) and right heart failure. Secondary varices behave as collateral pathways in some patients, and removing them can worsen symptoms.
- **Congenital varicosities** are part of vascular malformations, the best known being Klippel–Trenaunay syndrome (capillary malformation, venous malformation or varicosities, and limb overgrowth). A lateral marginal vein present from childhood is a typical clue.

The distinction matters because the same operation that cures primary varicose veins may be useless or harmful in secondary or congenital disease.`,
        },
        {
          title: `Symptoms that are and are not venous`,
          content: `Patients attribute many leg symptoms to visible veins. Symptoms that are typically venous include aching, heaviness, a feeling of swelling, itching, cramps at night, restless legs and throbbing, especially worse at the end of the day or after prolonged standing and relieved by elevation or compression. Symptoms that should make you look for another cause include pain on walking that stops at rest (claudication), pain at rest in the forefoot at night, numbness in a dermatomal pattern, and joint pain. The size of the varicosities correlates poorly with symptoms: some patients with large varices have none, and some with only reticular veins have marked aching.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Chronic venous disease is among the commonest conditions in adult medicine. In the Edinburgh Vein Study, a population survey of adults aged 18–64 years in Scotland, trunk varicose veins were found in about 40% of men and 32% of women, and almost all adults had some telangiectasia or reticular veins. The Bonn Vein Study in Germany reported a similar picture, with signs of chronic venous insufficiency (C3 to C6) in a sizeable minority and active or healed ulcers in fewer than 1% of the adult population. Prevalence rises steeply with age. Unlike symptoms, which are reported more by women, signs of trunk varices are at least as common in men in several population studies.

Venous leg ulcers are the most common type of chronic leg ulcer in high-income countries, accounting for most chronic leg ulcers in population surveys, and they recur frequently. The cost to health services is large because healing takes months and compression must be lifelong.`,
      subsections: [
        {
          title: `The Nigerian and West African picture`,
          content: `There are no reliable population-based prevalence studies of varicose veins in Nigeria. Older hospital-based reports from West Africa and East Africa suggested that varicose veins were less common in Africans than in Europeans, and this was variously attributed to diet, footwear and squatting posture. These conclusions came from hospital series rather than community surveys and should be treated with caution; with urbanisation, longer life expectancy and occupations involving prolonged standing, chronic venous disease is a familiar problem in Nigerian surgical outpatient clinics.

What is clear from clinical practice in our setting is that:
- Patients often present late, with skin changes, ulcers or bleeding rather than uncomplicated varices, because early disease is seen as cosmetic and treatment costs are paid out of pocket.
- Chronic leg ulcers in Nigeria have a wider differential than in Europe: tropical (phagedenic) ulcer, Buruli ulcer, sickle cell ulcer, diabetic and neuropathic ulcers, and malignant change in long-standing ulcers all occur, so a venous label must be earned by evidence.
- Many patients have already used herbal applications, caustic substances or unsupervised antibiotics before they are seen.`,
        },
        {
          title: `Risk factors`,
          content: `| Risk factor | Comment |
| --- | --- |
| Increasing age | The strongest and most consistent risk factor |
| Family history | Strong association; a first-degree relative with varicose veins raises the risk considerably |
| Female sex and pregnancy | Hormonal effects on vein wall plus mechanical compression; risk rises with the number of pregnancies |
| Prolonged standing | Occupations such as trading, nursing, hairdressing, teaching and surgery |
| Obesity | Raises intra-abdominal pressure; associated with more advanced CEAP class |
| Previous deep vein thrombosis | Leads to secondary varicosities and post-thrombotic syndrome |
| Tall stature | Higher hydrostatic column |
| Pelvic masses and iliac vein compression | Obstruction to venous outflow |

Constipation, low-fibre diet, tight clothing and the oral contraceptive pill have been proposed but the evidence is weaker or inconsistent.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Lower Limb Veins`,
      content: `The lower limb venous system has three components: the **superficial veins** in the subcutaneous fat above the deep fascia, the **deep veins** that accompany the arteries beneath the deep fascia, and the **perforating veins** that pierce the deep fascia to connect the two. Normally blood flows from superficial to deep through the perforators, and from distal to proximal in all three, directed by bicuspid valves that are most numerous below the knee.

The saphenous trunks lie in a **saphenous compartment** bounded superficially by the saphenous fascia and deeply by the muscular fascia. On transverse ultrasound this gives the characteristic "Egyptian eye" appearance, which allows the true saphenous trunk to be told apart from a superficial accessory vein running parallel to it.`,
      subsections: [
        {
          title: `The great saphenous vein`,
          content: `The great saphenous vein (GSV) begins at the medial end of the dorsal venous arch of the foot and passes **anterior to the medial malleolus**, a constant site that is used for venous cutdown. It ascends along the medial calf, accompanied below the knee by the **saphenous nerve**, passes a hand's breadth behind the medial border of the patella, and runs up the medial thigh to pass through the saphenous opening (fossa ovalis) in the fascia lata.

The **saphenofemoral junction** (SFJ) lies about 2.5–4 cm below and lateral to the pubic tubercle, just medial to the femoral artery pulse. Near the junction the GSV receives tributaries whose number and arrangement vary:
- Superficial epigastric vein
- Superficial circumflex iliac vein
- Superficial external pudendal vein
- Deep external pudendal vein
- Anterior accessory saphenous vein and posteromedial (posterior accessory) thigh vein

The **deep external pudendal artery** usually passes between the GSV and the femoral vein just below the junction, and it is a useful landmark that the junction is near. The terminal and preterminal valves of the GSV lie near the junction. Missed tributaries at the SFJ, especially an anterior accessory saphenous vein, are a common cause of recurrence after surgery.`,
        },
        {
          title: `The small saphenous vein`,
          content: `The small saphenous vein (SSV) begins at the lateral end of the dorsal venous arch, passes **behind the lateral malleolus**, and ascends in the midline of the posterior calf, accompanied by the **sural nerve** in its lower half. It pierces the deep fascia in the mid-calf and joins the popliteal vein at the **saphenopopliteal junction** (SPJ), usually within a few centimetres above the popliteal skin crease, though its level is highly variable and it may join the GSV or deep thigh veins instead. The **tibial and common peroneal nerves** are close to the SPJ.

A cranial extension of the SSV, the **Giacomini vein** (intersaphenous vein), may run up the posterior thigh to join the GSV and can carry reflux between the two systems. Because of this variability, the SPJ must be marked with duplex ultrasound before any SSV procedure.`,
        },
        {
          title: `Deep and perforating veins`,
          content: `The deep veins of the calf are paired venae comitantes of the anterior tibial, posterior tibial and fibular (peroneal) arteries, together with the gastrocnemius and soleal venous sinuses, which are the main reservoirs pumped by the calf. They form the popliteal vein, which continues as the femoral vein (formerly the "superficial femoral vein", a dangerous misnomer because it is a deep vein) and joins the deep femoral (profunda) vein to form the common femoral vein.

There are more than 100 perforating veins in each limb. The clinically important groups are:

| Perforator group (older eponym) | Location | Clinical importance |
| --- | --- | --- |
| Posterior tibial perforators (Cockett) | Medial lower calf, joining the posterior arch vein to the posterior tibial veins | Most often implicated near venous ulcers in the gaiter area |
| Paratibial perforators (Boyd, Sherman) | Medial upper and mid calf | Connect GSV to posterior tibial veins |
| Femoral canal perforators (Dodd, Hunter) | Medial thigh | Can feed thigh varices and recurrence |
| Lateral and posterior calf perforators | Lateral and posterior calf | Feed non-saphenous varices |

Modern terminology prefers anatomical names to eponyms, but examiners still use both.`,
        },
      ],
    },
    {
      title: `Physiology and Pathophysiology`,
      content: `In a standing person at rest, the pressure in a foot vein equals the weight of the column of blood from the right atrium, roughly 80–100 mmHg. Walking activates the **calf muscle pump**: contraction of the calf compresses the deep veins and venous sinuses within the tight fascial compartment, ejecting blood proximally, while valves prevent backflow. In a normal limb, a few steps lower the ankle venous pressure to about 20–30 mmHg (the **ambulatory venous pressure**), and it takes more than 20 seconds to refill after exercise stops.

When valves fail (reflux), when the outflow is blocked (obstruction), or when the pump itself fails (ankle stiffness, muscle wasting, paralysis), walking does not lower the venous pressure normally. The result is **ambulatory venous hypertension**, the common final pathway of all chronic venous disease. The higher the ambulatory venous pressure, the greater the risk of ulceration.`,
      subsections: [
        {
          title: `Why primary varicose veins develop`,
          content: `Two theories have been debated for a century:
- The **descending (valvular) theory** proposes that failure of the terminal valve at the SFJ or SPJ allows a column of refluxing blood to dilate the trunk downwards, with each valve failing in turn.
- The **ascending (wall) theory** proposes that the primary problem is weakness and remodelling of the vein wall, beginning in tributaries and spreading upwards, with valve failure being secondary to dilatation.

Duplex studies support the ascending view in many patients: reflux is frequently found in segments of the GSV or in tributaries with a competent junction. Histology shows disordered smooth muscle, altered collagen to elastin ratio and increased matrix metalloproteinase activity in the varicose wall. This explains why junction-only surgery does not always cure, and why some modern approaches preserve the trunk.`,
        },
        {
          title: `From venous hypertension to skin damage`,
          content: `Sustained high pressure in the venules of the skin leads to a chain of microcirculatory changes:
1. Distension of capillaries and increased permeability, with leakage of fluid, protein and red cells into the tissues (oedema and haemosiderin staining).
2. Trapping and activation of leucocytes in the microcirculation, releasing proteolytic enzymes, free radicals and cytokines (the leucocyte trapping hypothesis).
3. Deposition of fibrin around capillaries (the fibrin cuff hypothesis, once thought to block oxygen diffusion, now regarded as a marker of inflammation rather than the main barrier).
4. Chronic inflammation, fibrosis of the subcutaneous fat and skin (lipodermatosclerosis), loss of skin appendages and pallor (atrophie blanche).
5. Breakdown of skin after minor trauma, producing a venous ulcer that heals slowly because the inflammatory environment persists.

Haemosiderin from extravasated red cells causes the brown pigmentation of the gaiter area. Eczema results from inflammation and is often worsened by sensitisation to topical applications.`,
        },
        {
          title: `Superficial, deep and combined disease`,
          content: `Most patients with primary varicose veins have isolated **superficial reflux**, which is correctable. Some have **deep reflux** as well; in many of these the deep reflux is caused by volume overload from superficial reflux and improves after superficial treatment. Patients with **post-thrombotic deep disease** have both reflux and obstruction, a worse prognosis, a higher rate of ulcer recurrence and a smaller benefit from superficial surgery. **Iliac vein obstruction**, whether post-thrombotic or due to non-thrombotic compression of the left common iliac vein by the right common iliac artery, is increasingly recognised as a cause of severe disease and can be treated by venous stenting in specialist centres.`,
        },
      ],
    },
    {
      title: `Classification: CEAP and Severity Scores`,
      content: `The **CEAP classification** (Clinical, Etiological, Anatomical, Pathophysiological) was introduced in 1994, revised in 2004 and updated in 2020. It is the international standard for describing chronic venous disease. In daily practice the clinical class is used most; the full classification is used in research and for planning.`,
      subsections: [
        {
          title: `CEAP clinical classes (2020)`,
          content: `| Class | Description |
| --- | --- |
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins (3 mm or more) |
| C2r | Recurrent varicose veins |
| C3 | Oedema of venous origin |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer |
| C6r | Recurrent active venous ulcer |

Each clinical class is followed by **S** (symptomatic) or **A** (asymptomatic). A patient is assigned the highest class present, but all signs may be listed, for example C2,4a,6s. Classes C3 to C6 define chronic venous insufficiency.`,
        },
        {
          title: `The E, A and P components`,
          content: `| Component | Categories |
| --- | --- |
| Etiological (E) | Ep primary; Es secondary (Esi intravenous, such as post-thrombotic; Ese extravenous, such as compression or heart failure); Ec congenital; En no cause identified |
| Anatomical (A) | As superficial; Ad deep; Ap perforator; An no venous anatomical location identified (2020 version uses named segments such as GSVa, GSVb, SSV, AASV) |
| Pathophysiological (P) | Pr reflux; Po obstruction; Pr,o both; Pn no pathophysiology identified |

A typical patient with primary GSV reflux and varicose tributaries might be recorded as C2s, Ep, As (GSV), Pr.`,
        },
        {
          title: `Severity and quality of life scores`,
          content: `CEAP is descriptive and changes little after treatment (a healed ulcer remains C5), so other tools measure severity and response:
- **Venous Clinical Severity Score (VCSS)**: ten items (pain, varicose veins, oedema, pigmentation, inflammation, induration, number of active ulcers, ulcer duration, ulcer size and use of compression), each scored 0–3. It changes with treatment and is used to audit outcomes.
- **Villalta score**: used specifically to diagnose and grade post-thrombotic syndrome.
- **Patient-reported outcome measures** such as the Aberdeen Varicose Vein Questionnaire (AVVQ) and the CIVIQ quality of life questionnaire, used in trials such as CLASS and EVRA.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `The clinical assessment has three aims: to confirm that the problem is venous, to judge its severity (CEAP class and complications), and to decide whether further investigation and treatment are needed. Always examine the arterial supply, because compression and surgery in an ischaemic limb can cause gangrene.`,
      subsections: [
        {
          title: `History`,
          content: `- **Symptoms**: aching, heaviness, itching, swelling, cramps, and their relation to standing and elevation; cosmetic concern; and what the patient hopes to gain from treatment.
- **Complications**: bleeding, episodes of painful red cord (superficial thrombophlebitis), skin changes, ulceration and its duration.
- **Previous deep vein thrombosis**: long-bone fracture, lower limb immobilisation, major surgery, pregnancy-related swelling of a whole leg ("milk leg"). Any history of DVT changes the investigation and treatment plan.
- **Previous treatment**: sclerotherapy, surgery, use of compression and its tolerance.
- **Obstetric and gynaecological history**: varices that appeared in pregnancy, vulval varices, pelvic pain (pelvic venous disorder).
- **Arterial symptoms**: claudication, rest pain, smoking, diabetes.
- **General**: obesity, heart failure, mobility, ankle movement, occupation, and fitness for anaesthesia.
- **Medications**: oral contraceptives and hormone replacement therapy (thrombosis risk around intervention), anticoagulants.`,
        },
        {
          title: `Examination`,
          content: `Examine the patient **standing**, in a warm room, with both legs fully exposed from the groin to the toes, looking from the front, side and back.
- **Inspection**: distribution of varices (medial thigh and calf suggests GSV; posterior calf suggests SSV; lateral thigh, vulval or posterior thigh suggests non-saphenous or pelvic origin), corona phlebectatica, oedema, pigmentation, eczema, lipodermatosclerosis (an "inverted champagne bottle" leg), atrophie blanche, healed or active ulcers and scars of previous surgery.
- **Palpation**: tenderness or hard cords (thrombophlebitis), a **saphena varix** (a soft swelling at the SFJ that disappears on lying, has a cough impulse and a fluid thrill), fascial defects at perforator sites, pitting oedema, and the temperature of the limb.
- **Pulses**: femoral, popliteal, dorsalis pedis and posterior tibial. If pedal pulses are not easily felt, measure the **ankle brachial pressure index** before applying compression.
- **Abdomen and pelvis**: in recurrent, unilateral recent onset, or atypical varices, examine for abdominal or pelvic masses, and consider the inguinal lymph nodes.
- **Joints and calf pump**: ankle range of movement and gait, because a fixed ankle disables the calf pump.

A saphena varix is commonly confused with a femoral hernia. Both have a cough impulse; the varix is soft, has a thrill on tapping the dilated veins below, empties on lying and is often accompanied by obvious varicose veins.`,
        },
        {
          title: `Bedside tests: tourniquet tests and handheld Doppler`,
          content: `The classical tests are now of historical and examination interest, because duplex ultrasound has replaced them for treatment planning:
- **Trendelenburg test**: with the patient lying and the leg elevated to empty the veins, the examiner occludes the SFJ with a thumb (or a tourniquet high in the thigh). The patient stands. If the varices stay empty until the pressure is released and then fill rapidly from above, the SFJ is incompetent.
- **Tourniquet (multiple tourniquet) test**: tourniquets placed at different levels localise the level of reflux.
- **Perthes test**: a tourniquet is applied below the knee with the patient standing and the patient walks or rises on tiptoe. If superficial veins empty, the deep veins and perforators are patent and competent; if pain and distension increase, deep obstruction is suggested.
- **Tap (Schwartz) test**: a percussion impulse transmitted down a vein indicates a continuous column of blood with incompetent valves.

A **handheld continuous wave Doppler** at the SFJ and SPJ with the patient standing, combined with calf squeeze and release, can detect reflux (a prolonged signal after release) and is useful in clinics without duplex. It cannot reliably tell the SSV from deep or gastrocnemius veins at the knee, and it gives no anatomical map.`,
        },
        {
          title: `Differential diagnosis of the swollen or ulcerated leg`,
          content: `| Condition | Distinguishing features |
| --- | --- |
| Venous ulcer | Gaiter area, especially above the medial malleolus; shallow, irregular, sloping edges; surrounded by pigmentation and lipodermatosclerosis; palpable pulses |
| Arterial ulcer | Toes, heel, shin or pressure points; punched out, painful, pale base; absent pulses; ABPI below 0.8 |
| Diabetic neuropathic ulcer | Plantar pressure areas, painless, callus rim, sensory loss |
| Sickle cell ulcer | Malleolar area in a young patient with sickle cell disease; very slow healing; recurrent |
| Tropical (phagedenic) ulcer | Rapid onset, often in the lower third of the leg in a malnourished patient; foul slough |
| Buruli ulcer | Painless nodule progressing to undermined ulcer with extensive necrosis; Mycobacterium ulcerans; endemic in parts of West Africa |
| Marjolin ulcer (squamous cell carcinoma) | Everted, rolled or heaped edge, exuberant granulation, bleeding, change in a long-standing ulcer; biopsy |
| Lymphoedema | Non-pitting late, involves the foot and toes (squared toes, Stemmer sign), skin thickening; no varicose veins needed |
| Lipoedema | Symmetrical fat deposition sparing the feet, in women; tender; not pitting |
| DVT or post-thrombotic limb | Whole-leg swelling, history of thrombosis; duplex shows obstruction or deep reflux |

Mixed arterial and venous disease is common in older patients. Always measure the ABPI in patients with ulcers.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Every patient being considered for intervention, and every patient with skin changes or an ulcer, should have a **venous duplex ultrasound** scan. National and international guidelines, including NICE in the United Kingdom and the European Society for Vascular Surgery, recommend duplex for all patients referred for treatment of varicose veins, including recurrent varicose veins. Treating varicose veins on clinical examination alone leads to wrong operations and high recurrence rates.`,
      subsections: [
        {
          title: `Duplex ultrasound`,
          content: `Duplex combines B-mode imaging with pulsed-wave Doppler and colour flow. The examination is performed with the patient **standing** (or in steep reverse Trendelenburg position), the leg being examined relaxed and slightly externally rotated. Reflux is provoked by a calf squeeze and release, a Valsalva manoeuvre at the groin, or by automatic cuff inflation and deflation.

The report should answer the following:
- Is there reflux at the SFJ and SPJ, and how far does it extend along the GSV, the SSV and the accessory saphenous veins?
- Which tributaries and perforators are refluxing, and where are the points of reflux entry and re-entry?
- Are the deep veins patent and compressible, and is there deep reflux or evidence of previous thrombosis (wall thickening, synechiae, partial recanalisation)?
- What are the diameters of the treatable trunks, their depth from the skin, and their course (tortuosity, aneurysmal segments)?
- Where exactly is the SPJ, and is there a Giacomini extension?

**Accepted reflux thresholds (standing duplex)**

| Vein segment | Pathological reflux duration |
| --- | --- |
| Superficial veins (GSV, SSV, tributaries) | More than 0.5 seconds |
| Deep femoral (profunda) and calf deep veins | More than 0.5 seconds |
| Common femoral, femoral and popliteal veins | More than 1 second |
| Perforating veins | Outward flow of more than 0.35 seconds (Labropoulos); a "pathological perforator" for treatment is defined as outward flow of 0.5 seconds or more, diameter 3.5 mm or more, beneath a healed or open ulcer (SVS/AVF) |

The superficial and deep thresholds come from the work of Labropoulos and colleagues (2003) and are used in most current guidelines. For perforators, Labropoulos proposed 0.35 seconds, while the SVS/American Venous Forum guideline uses the stricter 0.5 second, 3.5 mm and ulcer-site criteria when deciding whether a perforator needs treatment.`,
        },
        {
          title: `Ankle brachial pressure index`,
          content: `The ABPI is the ratio of the highest ankle systolic pressure (dorsalis pedis or posterior tibial) to the highest brachial systolic pressure, measured with a handheld Doppler and a sphygmomanometer cuff.

| ABPI | Interpretation | Implication for compression |
| --- | --- | --- |
| Above 1.3 | Incompressible, calcified arteries (diabetes, renal failure) | Unreliable; use toe pressures or arterial duplex |
| 0.9–1.3 | Normal | Full compression safe |
| 0.8–0.9 | Mild arterial disease | Full compression usually safe; monitor |
| 0.5–0.8 | Moderate arterial disease | Reduced (modified) compression under specialist supervision; refer for arterial assessment |
| Below 0.5 | Severe arterial disease | Compression contraindicated; urgent vascular referral |

The exact cut-offs used for reduced compression vary between guidelines; many units use 0.8 and 0.5 as above.`,
        },
        {
          title: `Other investigations`,
          content: `- **Full blood count, blood glucose and renal function**: before surgery, and in ulcer patients to identify anaemia, diabetes and malnutrition.
- **Haemoglobin genotype**: in any young patient with a leg ulcer in our setting, because sickle cell ulcers mimic venous ulcers.
- **Wound swab**: only when there are clinical signs of infection; colonisation of chronic ulcers is universal and does not need treatment.
- **Biopsy**: of any ulcer with atypical features, rolled edges or failure to heal after about 12 weeks of good compression, to exclude malignancy.
- **CT or MR venography and intravascular ultrasound**: when iliac or caval obstruction is suspected (unilateral whole-leg swelling, venous claudication, suprapubic or abdominal wall collaterals, previous iliofemoral DVT).
- **Ascending or descending venography**: now largely replaced by duplex, but still used to plan deep venous reconstruction.
- **Plethysmography** (air plethysmography or photoplethysmography): measures venous filling time and calf pump function, mainly in research and in deep venous practice.
- **Thrombophilia screening**: selectively, for example in recurrent DVT or a strong family history, not routinely.`,
        },
      ],
    },
    {
      title: `Conservative Management`,
      content: `Not every patient with varicose veins needs an operation. Many uncomplicated varices are best managed by reassurance and advice. Conservative treatment is also used while awaiting intervention, in patients unfit or unwilling to have intervention, in pregnancy, and as the foundation of treatment for venous ulcers.`,
      subsections: [
        {
          title: `Reassurance, advice and lifestyle`,
          content: `- Explain that varicose veins are common, that most do not progress to ulceration, and that the risk of serious complications from uncomplicated varices is low.
- Encourage weight reduction, regular walking and calf exercises (rising on tiptoe), which improve calf pump function.
- Advise leg elevation above the level of the heart when resting, and avoiding prolonged standing or sitting still.
- Teach skin care: emollients for dry skin, avoidance of scratching, and avoidance of sensitising topical preparations (lanolin, neomycin, herbal mixtures).
- Warn about bleeding from a varix and teach first aid (lie down, elevate the leg, firm pressure).
- In ulcer patients, treat contributing factors: anaemia, malnutrition, diabetes, heart failure and immobility.`,
        },
        {
          title: `Compression therapy`,
          content: `Graduated compression (highest pressure at the ankle, falling proximally) counteracts venous hypertension, reduces oedema, improves calf pump efficiency and reduces inflammation in the skin. It relieves symptoms in many patients but does not cure reflux.

Compression is delivered as **elastic stockings** or **bandage systems**. Stockings are classified by the pressure they exert at the ankle, and **standards differ between countries**:

| Class | British standard (approximate ankle pressure) | European (RAL) standard (approximate ankle pressure) |
| --- | --- | --- |
| Class 1 | 14–17 mmHg | 18–21 mmHg |
| Class 2 | 18–24 mmHg | 23–32 mmHg |
| Class 3 | 25–35 mmHg | 34–46 mmHg |
| Class 4 | Not defined | 49 mmHg or more |

Below-knee stockings are adequate for most patients and are better tolerated. For healing a venous ulcer, sustained high compression of about 40 mmHg at the ankle is the aim, achieved with **multilayer bandaging** (such as the four-layer system), short-stretch (inelastic) bandages, or two-layer systems, applied by a trained person and changed weekly or more often if exudate is heavy. After healing, a below-knee stocking of the highest class the patient can tolerate is used for life to reduce recurrence.

**Contraindications and cautions**:
- Significant peripheral arterial disease (ABPI below 0.5 is an absolute contraindication; 0.5–0.8 requires reduced compression and specialist supervision).
- Severe peripheral neuropathy (patients cannot feel pressure damage).
- Decompensated heart failure.
- Fragile skin, acute dermatitis or allergy to stocking material.
- Gross limb deformity that prevents a proper fit.

Poor compliance is the major limitation: stockings are hot, difficult to put on (especially for elderly or arthritic patients) and expensive. Offer donning aids and check the fit.`,
        },
        {
          title: `Drugs`,
          content: `- **Venoactive drugs**, especially **micronised purified flavonoid fraction** (MPFF, diosmin with hesperidin), usually 1000 mg orally once daily (or 500 mg twice daily), reduce symptoms such as pain, heaviness and oedema. The European Society for Vascular Surgery guideline supports their use for symptoms of chronic venous disease and as an adjunct to compression in venous ulcers. NICE CG168 does not include them and they are little used in the United Kingdom, an example of guidelines differing. They do not remove varicose veins.
- **Pentoxifylline**, 400 mg orally three times daily, used with compression, improves venous ulcer healing rates in randomised trials and Cochrane review; gastrointestinal upset is the usual side effect.
- **Analgesia** for ulcer pain, and **antibiotics** only for clinical infection (cellulitis, spreading erythema, increasing pain, fever).
- **Topical corticosteroids** of moderate potency for short periods treat venous eczema; avoid applying them to the ulcer bed.
- Diuretics do not correct venous hypertension and should not be prescribed for venous oedema alone; oedema from heart failure or renal disease is a different matter.`,
        },
      ],
    },
    {
      title: `Who Needs Intervention, and Which One`,
      content: `The indications for interventional treatment are symptoms that affect quality of life, complications (skin changes, thrombophlebitis, bleeding, ulceration), and, in some health systems, cosmetic concern. NICE guidance (CG168) recommends referral to a vascular service for people with symptomatic primary or recurrent varicose veins, lower limb skin changes thought to be caused by chronic venous insufficiency, superficial vein thrombosis with suspected venous incompetence, and active or healed venous leg ulcers. It advises against offering compression hosiery as the treatment for symptomatic varicose veins unless interventional treatment is unsuitable.`,
      subsections: [
        {
          title: `The hierarchy of interventional treatment`,
          content: `For confirmed truncal reflux, NICE recommends the following order:
1. **Endothermal ablation**: endovenous radiofrequency ablation (RFA) or endovenous laser ablation (EVLA).
2. **Ultrasound-guided foam sclerotherapy** (UGFS), if endothermal ablation is unsuitable.
3. **Open surgery** (ligation and stripping), if neither of the above is suitable.

The European Society for Vascular Surgery 2022 guideline gives similar priority to endovenous thermal ablation over high ligation and stripping for GSV incompetence, and recognises non-thermal, non-tumescent techniques (cyanoacrylate glue and mechanochemical ablation) as alternatives. The reasons for preferring endovenous methods are less pain, faster return to normal activity, avoidance of groin wounds and lower rates of neovascularisation, with comparable or better long-term occlusion. Tributary varicosities are treated at the same time by phlebectomy or foam, or later if they persist.`,
        },
        {
          title: `Evidence from the landmark trials`,
          content: `- **CLASS trial** (Brittenden and colleagues, 2014): in 798 patients with primary varicose veins in the United Kingdom, foam sclerotherapy, laser ablation and surgery gave similar improvements in disease-specific quality of life at six months, though foam was slightly less effective on some measures; laser ablation had fewer procedural complications than foam or surgery, and complete ablation of the main trunk was less frequent after foam. At five years, disease-specific quality of life was better after laser and surgery than after foam, and laser ablation was the most cost-effective option.
- **ESCHAR trial** (Barwell and colleagues, 2004): in patients with chronic venous ulcers, adding superficial venous surgery to compression did not speed healing but reduced 12-month ulcer recurrence (12% with surgery versus 28% with compression alone).
- **EVRA trial** (Gohel and colleagues, 2018): in patients with venous leg ulcers and superficial reflux, **early** endovenous ablation within two weeks of randomisation, with compression, led to faster ulcer healing and more ulcer-free time than compression with ablation deferred until after healing.

The practical message from ESCHAR and EVRA is that every patient with a venous ulcer and superficial reflux should be offered treatment of the reflux, and preferably soon rather than after healing.`,
        },
        {
          title: `A management algorithm`,
          content: `1. Confirm the diagnosis clinically and assign a CEAP clinical class. Examine pulses; measure ABPI if pulses are not easily felt or if there is an ulcer.
2. For C1 disease (thread and reticular veins) without symptoms: reassure; offer liquid or foam sclerotherapy or surface laser only for cosmetic concern where available.
3. For C2 to C6 disease, or symptomatic varices: request a standing duplex scan.
4. If there is superficial truncal reflux with patent deep veins: offer endothermal ablation where available; otherwise foam sclerotherapy or open surgery. Treat tributaries at the same time.
5. If there is deep obstruction or post-thrombotic disease: maximise compression; treat superficial reflux selectively; refer for iliac imaging and possible stenting if there is proximal obstruction.
6. If there is an ulcer: compression plus early correction of superficial reflux; treat incompetent perforators beneath the ulcer when superficial treatment has failed or in selected cases.
7. If the patient is unfit or declines intervention: compression, skin care, and venoactive drugs for symptoms.
8. Follow up to confirm occlusion (duplex), healing and compliance with compression.`,
        },
      ],
    },
    {
      title: `Endovenous Ablation and Sclerotherapy`,
      content: `Endovenous techniques treat the refluxing trunk from inside the vein under ultrasound guidance, usually under local anaesthesia as a day case. The vein is left in place to fibrose rather than being removed.`,
      subsections: [
        {
          title: `Endothermal ablation: RFA and EVLA`,
          content: `**Steps of the procedure**
1. Mark the vein and junction by duplex with the patient standing.
2. With the patient supine (slightly head down to empty the vein after access, head up to distend it for cannulation), cannulate the GSV percutaneously under ultrasound, usually just below the knee or at the lowest point of reflux.
3. Pass a guidewire and sheath, then the radiofrequency catheter or laser fibre, and position its tip about 1.5–2.5 cm below the SFJ (or distal to the junction of the superficial epigastric vein), confirmed by ultrasound.
4. Infiltrate **tumescent anaesthesia** (dilute lidocaine with adrenaline in saline) into the saphenous compartment along the whole length to be treated. Tumescence anaesthetises, compresses the vein onto the device, and acts as a heat sink protecting the skin and nerves.
5. Deliver energy while withdrawing the device (laser) or in segments (radiofrequency), heating the vein wall to cause collagen contraction, endothelial destruction and fibrotic occlusion.
6. Perform phlebectomy or foam sclerotherapy of tributaries as required.
7. Apply compression and encourage immediate walking. Many units give a single prophylactic dose of low molecular weight heparin in higher-risk patients.

**Results and complications**: occlusion rates above 90% at several years are typical. Complications include bruising and pain (more with older lower-wavelength lasers), skin burns (rare with adequate tumescence), paraesthesia from saphenous or sural nerve injury (more common when treating below the mid-calf), thrombophlebitis, **endovenous heat-induced thrombosis** (EHIT, extension of thrombus into the common femoral vein), DVT and pulmonary embolism (rare). A duplex scan within the first days to weeks confirms occlusion and excludes EHIT in many units.

**Classifying EHIT**: the commonly used Kabnick scheme grades EHIT by how far thrombus protrudes into the deep vein, from thrombus reaching the junction without entering the deep vein, through protrusion occupying less or more than half of the deep vein lumen, to occlusive deep vein thrombus. Minor grades are usually observed with repeat duplex; protrusion into a large part of the lumen, or occlusion, is generally treated with anticoagulation as for DVT. Protocols vary between units and newer reporting standards (the American Venous Forum and SVS consensus) are replacing older schemes.`,
        },
        {
          title: `Non-thermal, non-tumescent ablation`,
          content: `- **Cyanoacrylate adhesive closure**: medical glue is injected in aliquots along the vein while it is compressed; no tumescence is needed. Phlebitis-like reactions and hypersensitivity occur in a minority.
- **Mechanochemical ablation** (MOCA): a rotating wire damages the endothelium while a liquid sclerosant is infused. Occlusion rates are slightly lower than thermal ablation in some studies.

These are useful below the knee (less nerve injury) and in patients who cannot tolerate tumescent infiltration, but devices are expensive and rarely available in Nigeria.`,
        },
        {
          title: `Sclerotherapy and foam sclerotherapy`,
          content: `Sclerotherapy injects a detergent sclerosant that damages the endothelium, causing the vein to thrombose and fibrose. The commonly used agents are **sodium tetradecyl sulfate** (STS) and **polidocanol** (lauromacrogol). Concentrations range from about 0.2–0.5% for thread veins to 1–3% for larger veins and saphenous trunks.

**Foam sclerotherapy** mixes liquid sclerosant with air or a physiological gas, typically in a ratio of one part liquid to four parts gas, by passing it rapidly between two syringes through a connector (the Tessari method). Foam displaces blood rather than mixing with it, remains in contact with the wall longer and is visible on ultrasound, which allows trunks to be treated under ultrasound guidance. The European guideline on sclerotherapy suggests limiting the foam volume to about 10 mL per session in routine practice.

**Advantages**: cheap, quick, no anaesthesia, repeatable, suitable for recurrent varices and tortuous veins. **Disadvantages**: lower long-term trunk occlusion than thermal ablation or surgery, need for repeat sessions, skin pigmentation and matting (new fine telangiectasia), thrombophlebitis, inadvertent intra-arterial injection with tissue necrosis (rare but devastating), and transient visual disturbance, migraine or, very rarely, stroke, thought to be related to foam passing through a patent foramen ovale.

**Contraindications** include known allergy to the sclerosant, acute DVT or pulmonary embolism, local infection, prolonged immobility, and known symptomatic patent foramen ovale for foam. Relative contraindications include pregnancy and severe thrombophilia.`,
        },
      ],
    },
    {
      title: `Open Surgery: Ligation, Stripping and Phlebectomy`,
      content: `Open surgery remains the standard treatment in many Nigerian hospitals, including ours, because endovenous equipment and consumables are often unavailable or unaffordable. Done well, with duplex planning, it gives good results. Done badly, it is the main source of recurrent varicose veins, nerve injury and occasional catastrophe.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- Confirm the anatomy by duplex; never operate on the SSV without duplex marking of the SPJ.
- **Mark the varicosities with an indelible marker with the patient standing** on the day of surgery, because they disappear when the patient lies down.
- Assess thrombotic risk; stop combined oral contraceptives about four weeks before surgery where appropriate and arrange alternative contraception; plan thromboprophylaxis according to risk.
- Obtain informed consent that covers bruising, wound infection, lymphatic leak, saphenous or sural nerve paraesthesia, DVT, recurrence and the possibility that not every vein will disappear.
- Operate under general, spinal or, for limited procedures, local anaesthesia.`,
        },
        {
          title: `Saphenofemoral ligation and GSV stripping: steps`,
          content: `1. Position the patient supine, slightly head down (Trendelenburg) to reduce venous bleeding, with the leg abducted and externally rotated.
2. Make a groin incision **in or just above the groin crease**, centred 2–3 cm lateral to and below the pubic tubercle, medial to the femoral pulse.
3. Deepen through the superficial fascia and identify the GSV. Trace it to the SFJ, exposing the femoral vein for about 1 cm above and below the junction so that the junction is unequivocally seen.
4. **Identify, ligate and divide every tributary** at the junction, including any accessory saphenous veins, beyond their secondary branches.
5. Never divide anything until the junction with the femoral vein has been clearly seen. **The cardinal rule is that the GSV is identified as the vein that enters the femoral vein, not as the biggest vein in the groin**.
6. Ligate the GSV flush with the femoral vein (flush ligation) with a transfixion suture, avoiding narrowing of the femoral vein, and divide it.
7. Pass a stripper (a flexible wire or an inverting PIN stripper) down the GSV to just below the knee, retrieve it through a small incision, and strip the vein **from the groin to just below the knee**. Stripping to the ankle is avoided because of the high risk of saphenous nerve injury.
8. Apply pressure along the stripping track, then perform multiple stab avulsions of the marked tributaries through 2–3 mm incisions with phlebectomy hooks.
9. Close the groin in layers, close stab incisions with adhesive strips, and apply a firm compression bandage from the toes to the groin.

Stripping of the thigh GSV, rather than high ligation alone, substantially reduces recurrence and reoperation in randomised trials and is the recommended standard.`,
        },
        {
          title: `Postoperative care and follow-up`,
          content: `- Encourage walking on the day of surgery; most patients go home the same day or the next morning.
- Keep the compression bandage on for the first 24–48 hours, then use a thigh-length or below-knee stocking during the day for one to two weeks; evidence for longer compression after surgery is weak and practice varies.
- Give simple oral analgesia; bruising along the stripping track is expected and settles over two to three weeks.
- Give thromboprophylaxis according to the individual risk assessment (previous DVT, thrombophilia, obesity, immobility, oestrogen therapy); low molecular weight heparin is the usual agent when it is indicated.
- Inspect the groin wound for infection, haematoma and lymphatic leak at the first review, usually at about one to two weeks.
- Advise return to desk work within one to two weeks and to heavy manual work a little later, guided by comfort.
- Review at about six weeks to assess residual varices, which can be treated with foam sclerotherapy, and teach the patient to report new swelling, chest pain or breathlessness urgently.`,
        },
        {
          title: `Small saphenous vein surgery`,
          content: `The patient is placed prone. A transverse popliteal incision is made at the duplex-marked SPJ. The deep fascia is opened and the SSV is traced to its junction while the sural nerve, tibial nerve and common peroneal nerve are protected. The SSV is ligated at the junction (flush ligation is less important than avoiding nerve and popliteal vein injury), and the proximal SSV may be stripped down to mid-calf or a short segment excised. Full-length SSV stripping to the ankle is avoided because of the risk to the sural nerve. Endovenous treatment of the SSV is now preferred where available because it avoids dissection in the popliteal fossa.`,
        },
        {
          title: `Disasters to avoid`,
          content: `- **Ligation or stripping of the femoral vein or artery**, mistaking it for the GSV. This is a recognised catastrophe, usually in a fat groin or redo surgery, and results in limb loss or severe post-thrombotic disease. If you are unsure of the anatomy, stop and get help.
- **Tearing the femoral vein** while clamping the junction: control by direct pressure, extend the exposure, and repair with fine monofilament suture; call a vascular surgeon.
- **Saphenous nerve injury** with numbness of the medial calf and foot from stripping below the knee.
- **Sural nerve and common peroneal nerve injury** in the popliteal fossa, producing foot drop in the worst case.
- **Lymphatic leak and lymphocele** in the groin, and wound infection, especially in obese patients with an incision in the skin crease.`,
        },
        {
          title: `Other open and haemodynamic procedures`,
          content: `- **Ambulatory phlebectomy** (stab avulsion) alone, under local anaesthesia, for tributary varices with a competent or previously treated trunk.
- **ASVAL** (ablation sélective des varices sous anesthésie locale): removing tributaries alone while preserving the refluxing trunk, based on the ascending theory; reflux in the trunk resolves in some patients.
- **CHIVA** (cure conservatrice et hémodynamique de l'insuffisance veineuse en ambulatoire): selective ligation guided by detailed duplex haemodynamic mapping, preserving the saphenous vein.
- **Perforator surgery**: open Linton procedure (now abandoned because of wound complications), **subfascial endoscopic perforator surgery** (SEPS), or percutaneous ablation of perforators by laser, radiofrequency or foam. Perforator treatment is reserved mainly for incompetent perforators beneath a healed or active ulcer.
- **Deep venous procedures** such as valvuloplasty, valve transposition and iliac vein stenting are performed in specialist centres.`,
        },
      ],
    },
    {
      title: `Complications of Varicose Veins and Their Management`,
      content: `Most varicose veins never cause a serious complication, but the complications that do occur are important and several are emergencies.`,
      subsections: [
        {
          title: `Superficial venous thrombosis`,
          content: `Superficial venous thrombosis (SVT, formerly superficial thrombophlebitis) presents as a painful, tender, red cord along a varicose vein. It is not a trivial inflammatory condition: a proportion of patients have concurrent DVT or pulmonary embolism, especially when the thrombus is near the SFJ or SPJ.

**Management**
- Request a **duplex scan** to define the extent and distance from the junction and to exclude DVT.
- For SVT 5 cm or more in length and more than 3 cm from the SFJ, the CALISTO trial showed that **fondaparinux 2.5 mg subcutaneously once daily for 45 days** reduced the risk of symptomatic venous thromboembolism. Guidelines (ACCP/CHEST and ESVS) recommend this or a prophylactic dose of low molecular weight heparin for 45 days; recommendations on alternatives differ.
- Thrombus within 3 cm of the SFJ is generally treated as DVT, with therapeutic anticoagulation.
- Short, distal, isolated SVT of a tributary can be managed with analgesia (non-steroidal anti-inflammatory drugs), warm compresses, compression and mobilisation, with repeat assessment if it extends.
- SVT in a non-varicose vein, or recurrent migratory SVT, should prompt a search for malignancy (Trousseau sign), thrombophilia, Behçet disease or Buerger disease.
- Antibiotics are not indicated unless there is genuine infection.
- Treat the underlying varicose veins once the acute episode has settled.`,
        },
        {
          title: `Haemorrhage from a varix`,
          content: `A varicose vein that has thinned the overlying skin, especially near the ankle in an elderly patient, can rupture spontaneously or after minor trauma and bleed torrentially. Deaths have occurred in elderly people living alone. Management is simple and must be taught to patients and relatives:
1. Lie the patient flat and **elevate the leg** above the level of the heart; this alone usually stops the bleeding because venous pressure falls.
2. Apply **firm direct pressure** with a pad and a bandage.
3. In hospital, resuscitate if necessary, then control the bleeding point with a figure-of-eight suture or sclerotherapy, apply compression, and arrange definitive treatment of the underlying reflux.

Never apply a proximal tourniquet: it raises venous pressure and increases bleeding.`,
        },
        {
          title: `Venous leg ulcer`,
          content: `A venous ulcer is an open skin lesion of the leg or foot in an area affected by venous hypertension, usually in the gaiter area. Management rests on four pillars:
1. **Compression**: sustained high compression bandaging (after confirming an adequate ABPI) is the single most effective treatment. Many venous ulcers heal within 12–24 weeks with good compression, but large and long-standing ulcers take longer.
2. **Correction of superficial reflux**: early endovenous ablation (EVRA) or surgery (ESCHAR) to speed healing and reduce recurrence.
3. **Wound bed care**: gentle cleansing with water or saline, sharp or mechanical debridement of slough, simple non-adherent dressings chosen for exudate control, protection of the surrounding skin with emollient or barrier film, and treatment of eczema. No specific dressing has been shown to be superior to simple dressings under compression.
4. **The whole patient**: nutrition, anaemia, diabetes, weight, mobility and ankle exercises, analgesia, and pentoxifylline as an adjunct.

**Other measures**: split-skin grafting (including pinch or meshed grafts) for large clean ulcers after the venous hypertension has been controlled; treatment of cellulitis with systemic antibiotics; and **biopsy** of any ulcer that is atypical or not healing, to exclude squamous cell carcinoma (Marjolin ulcer) or basal cell carcinoma.

**Prevention of recurrence**: lifelong compression stockings, treatment of reflux, skin care, weight reduction and early review of any new breakdown. Without correction of reflux and continued compression, recurrence is common.`,
        },
        {
          title: `Other complications`,
          content: `- **Venous eczema** (stasis dermatitis): emollients and short courses of topical corticosteroid; patch testing if contact sensitivity is suspected.
- **Lipodermatosclerosis**: in its acute phase it is painful and red and is often mistaken for cellulitis; the absence of fever, the chronicity and the bilateral or symmetrical distribution are clues. Treatment is compression and correction of reflux.
- **Atrophie blanche**: white, atrophic stellate scars with dilated capillaries, painful and prone to ulceration that heals slowly.
- **Equinus deformity and ankle stiffness** in long-standing ulcer patients, who hold the ankle still to avoid pain; this destroys the calf pump and needs physiotherapy.
- **Periostitis** of the tibia beneath chronic ulcers.
- **Calcification** of the subcutaneous tissue and of the vein walls.`,
        },
      ],
    },
    {
      title: `Recurrent Varicose Veins`,
      content: `Recurrent varicose veins (CEAP C2r) are common: after open surgery, clinical recurrence is reported in up to a fifth to a half of patients at five to ten years, depending on definition and the length of follow-up. The term **REVAS** (recurrent varices after surgery) is often used, and the more inclusive **PREVAIT** (presence of varices after intervention) covers both true recurrence and residual veins.`,
      subsections: [
        {
          title: `Causes of recurrence`,
          content: `| Category | Causes |
| --- | --- |
| Tactical error | Wrong diagnosis or wrong operation, for example SSV reflux not recognised, operation without duplex |
| Technical error | Ligation of a tributary instead of the GSV, ligation away from the junction leaving a stump with tributaries, failure to strip the thigh GSV, missed accessory saphenous vein |
| Neovascularisation | Growth of new small tortuous veins in the groin scar connecting the femoral vein to residual thigh veins; a major cause after high ligation |
| Disease progression | New reflux in previously normal veins over time |
| Unrecognised sources | Pelvic venous reflux (ovarian or internal iliac), perforators, deep venous disease |`,
        },
        {
          title: `Management of recurrence`,
          content: `- Always perform duplex before treating recurrent varices.
- Prefer **endovenous ablation or foam sclerotherapy** of the recurrent trunks; redo groin surgery through scar tissue carries a higher risk of femoral vein injury, lymphatic leak and wound infection.
- If redo groin surgery is necessary, a lateral approach to the femoral vein above or below the scar can help identify the anatomy safely.
- Investigate pelvic sources (transvaginal duplex, CT or MR venography) in women with vulval, perineal or posterior thigh varices, and treat by ovarian or internal iliac vein embolisation in specialist centres.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Age, pregnancy and congenital anomalies change both the cause of the veins and the risk-benefit balance of treatment.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `Varicose veins often appear or worsen in pregnancy, from progesterone-mediated venous dilatation, increased blood volume and compression of the iliac veins and inferior vena cava by the gravid uterus. Vulval varices are common. Many improve after delivery, at least partly.
- Management in pregnancy is **conservative**: compression stockings, elevation, avoidance of prolonged standing, and lying in the left lateral position.
- Interventional treatment is **deferred until after delivery**, usually at least three months postpartum and after breastfeeding when sclerosants are planned, allowing time to see what regresses.
- Pregnancy and the puerperium are prothrombotic: any painful swollen leg needs duplex to exclude DVT, and SVT in pregnancy is managed with low molecular weight heparin rather than fondaparinux, for which data are limited.
- Vulval varices rarely cause problems at vaginal delivery and are not by themselves an indication for caesarean section.`,
        },
        {
          title: `Children and congenital venous anomalies`,
          content: `Varicose veins are uncommon in children and should always be investigated.
- **Klippel–Trenaunay syndrome**: capillary malformation (port-wine stain), venous malformation or varicosities (often a persistent lateral marginal vein), and soft tissue or bone overgrowth of the limb. The deep veins may be hypoplastic or absent. **Never remove superficial veins in these patients until duplex or MR venography has confirmed a functioning deep system**, because the superficial veins may be the main outflow from the limb.
- **Parkes Weber syndrome**: similar appearance but with high-flow arteriovenous fistulae; pulsatile or warm veins, a bruit and limb overgrowth are clues.
- **Congenital or traumatic arteriovenous fistula**: varices with a thrill, bruit or warmth; investigate with duplex and angiography.
- Treatment is by a multidisciplinary vascular anomalies team, often with compression, sclerotherapy and selective surgery once the child is older.`,
        },
        {
          title: `Older adults`,
          content: `Older patients have more advanced CEAP classes, more mixed arterial and venous disease, more comorbidity and more difficulty applying stockings.
- Always measure the ABPI before compression, and consider toe pressures in diabetics with calcified vessels.
- Endovenous treatment under local anaesthesia is well suited to frail patients and can be offered to patients with ulcers regardless of age.
- Teach relatives the first aid for bleeding varices.
- Stocking donning aids, two-layer systems or adjustable compression wraps may improve adherence.`,
        },
        {
          title: `Patients with deep venous disease`,
          content: `In post-thrombotic disease, the superficial veins may act as collaterals. Treatment of superficial reflux can still help when the deep veins are patent but refluxing, but it should be avoided or approached with great caution when the deep veins are occluded. Compression is the mainstay. Iliac vein obstruction with severe symptoms or non-healing ulcers is treated by venous stenting in specialised centres. Patients with recurrent DVT need assessment for long-term anticoagulation.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings and Prognosis`,
      content: `Much of the published evidence on varicose veins comes from high-income health systems with duplex scanners in every clinic, endovenous devices and community leg ulcer nurses. In Nigeria and much of West Africa, care must be adapted without abandoning its principles.`,
      subsections: [
        {
          title: `Adapting care at UNTH and similar centres`,
          content: `- **Duplex is essential, not optional**. Where formal venous duplex is not available, seek a radiologist experienced in venous studies, and use a handheld Doppler at the junctions as the minimum. Do not operate on the popliteal fossa without imaging.
- **Open surgery is a good operation when done properly**: duplex-guided flush SFJ ligation, ligation of all tributaries, stripping of the thigh GSV and phlebectomy of marked tributaries gives good results and is affordable.
- **Foam sclerotherapy** with STS or polidocanol and the Tessari method is cheap and needs only syringes, a three-way tap and ultrasound guidance for trunks; it is an excellent option for recurrent varices, frail patients and those unable to afford surgery.
- **Compression** is the most cost-effective treatment of venous ulcers. Locally available crepe bandages lose elasticity quickly and give poor sustained pressure; short-stretch or multilayer bandages applied by trained nurses perform far better. Train ward and clinic nurses in bandage application and ABPI measurement.
- **Screen ulcers properly**: haemoglobin genotype, blood glucose, ABPI, biopsy of atypical ulcers, and consider Buruli ulcer and tropical ulcer in the right context.
- **Counsel against harmful practices**: caustic herbal applications, hot water soaks, and repeated unnecessary antibiotics.
- **Follow-up and adherence**: costs of travel and stockings are real barriers; provide clear written advice and plan follow-up around them.`,
        },
        {
          title: `Prognosis`,
          content: `Uncomplicated varicose veins progress slowly. Population follow-up studies such as the Bonn and Edinburgh cohorts show that a proportion of people with varicose veins progress to chronic venous insufficiency over years, with obesity and the presence of corona phlebectatica or skin changes predicting progression. Venous ulceration, once established, has a high risk of recurrence unless reflux is corrected and compression is continued. After modern treatment, most patients report improved symptoms and quality of life; recurrence of some varices over a decade is common whatever technique is used, and patients should be told this before treatment. The prognosis is worse with post-thrombotic deep disease, obesity, immobility and poor adherence to compression.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Varicose veins are subcutaneous veins 3 mm or more in diameter when standing; they are a sign of chronic venous disease, and CEAP classes C3 to C6 define chronic venous insufficiency.`,
    `Ambulatory venous hypertension, from reflux, obstruction or calf pump failure, is the common final pathway that leads to oedema, skin changes and ulceration.`,
    `The GSV passes anterior to the medial malleolus with the saphenous nerve below the knee; the SSV passes behind the lateral malleolus with the sural nerve and joins the popliteal vein at a variable level.`,
    `The CEAP classification (2020) describes clinical class, etiology, anatomy and pathophysiology; VCSS measures severity and response to treatment.`,
    `Every patient being considered for treatment, and every patient with skin changes or ulcers, needs a standing duplex scan; superficial reflux longer than 0.5 seconds and femoropopliteal reflux longer than 1 second are pathological.`,
    `Always examine pulses and measure the ABPI before compression; an ABPI below 0.5 contraindicates compression and 0.5–0.8 needs reduced compression and specialist input.`,
    `For truncal reflux, NICE recommends endothermal ablation first, then ultrasound-guided foam sclerotherapy, then open surgery.`,
    `In open surgery, identify the SFJ with certainty before dividing anything, ligate all junctional tributaries, ligate flush with the femoral vein and strip the thigh GSV only to just below the knee.`,
    `Compression is the cornerstone of venous ulcer healing; correcting superficial reflux reduces recurrence (ESCHAR) and early ablation speeds healing (EVRA).`,
    `Superficial venous thrombosis needs duplex; thrombus 5 cm or longer and more than 3 cm from the SFJ is treated with fondaparinux 2.5 mg subcutaneously daily for 45 days or prophylactic LMWH, and thrombus within 3 cm of the junction as DVT.`,
    `Bleeding from a varix is stopped by lying the patient down, elevating the leg and applying direct pressure, never a tourniquet.`,
    `In children with varicosities, and in Klippel–Trenaunay syndrome, confirm a functioning deep system before removing any superficial vein.`,
  ],

  examTips: [
    `When asked to examine varicose veins, examine the patient standing, both legs exposed, front and back, and finish by saying you would feel the pulses, examine the abdomen and pelvis, and request a duplex scan.`,
    `Know the tributaries at the SFJ and the position of the junction relative to the pubic tubercle, and be able to describe the steps and dangers of high tie and stripping.`,
    `Be able to write out the CEAP clinical classes from C0 to C6, including C4a, C4b and C4c, and explain the difference between chronic venous disease and chronic venous insufficiency.`,
    `For a leg ulcer case, describe the ulcer (site, size, edge, base, surrounding skin), give a differential diagnosis that includes Marjolin ulcer and sickle cell ulcer, and always mention ABPI and biopsy of atypical ulcers.`,
    `Quote the evidence briefly and accurately: CLASS for comparison of foam, laser and surgery; ESCHAR for reduced ulcer recurrence with surgery; EVRA for faster healing with early ablation; CALISTO for fondaparinux in SVT.`,
    `Distinguish a saphena varix from a femoral hernia: both have a cough impulse, but the varix is soft, has a thrill, empties when the patient lies down and is usually accompanied by varicose veins.`,
  ],

  clinicalPearls: [
    `The varicose veins you see are rarely the source of the problem; the duplex tells you where blood is refluxing, and treating that point is what prevents recurrence.`,
    `Mark varicosities with the patient standing on the day of surgery; once the patient is lying on the table they disappear.`,
    `Acute lipodermatosclerosis is often treated for weeks as cellulitis; a non-febrile patient with a hard, tender, symmetrical gaiter area and varicose veins needs compression, not antibiotics.`,
    `A venous ulcer that has not healed after about 12 weeks of good compression, or that has a rolled edge or exuberant granulation, should be biopsied.`,
    `In the obese or previously operated groin, the vein that joins the femoral vein is the GSV; the biggest vein you can see may be the femoral vein itself.`,
    `Young patients with leg ulcers in our setting need a haemoglobin genotype before anyone labels the ulcer venous.`,
    `Superficial thrombophlebitis in a non-varicose vein, or recurrent migratory thrombophlebitis, may be the first sign of an occult malignancy.`,
    `Whatever the technique, warn patients that some new varices are likely over the years; honest counselling prevents disappointment.`,
  ],

  commonMistakes: [
    `Operating on varicose veins without a duplex scan, especially in the popliteal fossa, leading to wrong operations, recurrence and nerve injury.`,
    `Applying compression bandages without checking pulses or ABPI, causing pressure necrosis or gangrene in a limb with arterial disease.`,
    `Ligating the GSV away from the junction or missing an accessory saphenous vein, leaving a stump with tributaries that drives recurrence.`,
    `Stripping the GSV to the ankle or the SSV to the heel, causing saphenous or sural nerve injury.`,
    `Treating superficial venous thrombosis near the SFJ with antibiotics and analgesia alone, without duplex or anticoagulation.`,
    `Prescribing diuretics for venous oedema, or swabbing and treating colonised ulcers with repeated antibiotics in the absence of infection.`,
    `Removing superficial veins in a patient with Klippel–Trenaunay syndrome or occluded deep veins, where they are the main venous outflow.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on venous disorders.`,
    `Sidawy AN, Perler BA, editors. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023.`,
    `National Institute for Health and Care Excellence. Varicose veins: diagnosis and management. Clinical guideline CG168. London: NICE; 2013.`,
    `De Maeseneer MG, Kakkos SK, Aherne T, et al. European Society for Vascular Surgery (ESVS) 2022 clinical practice guidelines on the management of chronic venous disease of the lower limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184–267.`,
    `Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.`,
    `Gloviczki P, Comerota AJ, Dalsing MC, et al. The care of patients with varicose veins and associated chronic venous diseases: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2011;53(5 Suppl):2S–48S.`,
    `Brittenden J, Cotton SC, Elders A, et al. A randomized trial comparing treatments for varicose veins. N Engl J Med. 2014;371(13):1218–1227.`,
    `Barwell JR, Davies CE, Deacon J, et al. Comparison of surgery and compression with compression alone in chronic venous ulceration (ESCHAR study): randomised controlled trial. Lancet. 2004;363(9424):1854–1859.`,
    `Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration. N Engl J Med. 2018;378(22):2105–2114.`,
    `Decousus H, Prandoni P, Mismetti P, et al. Fondaparinux for the treatment of superficial-vein thrombosis in the legs. N Engl J Med. 2010;363(13):1222–1232.`,
    `Evans CJ, Fowkes FG, Ruckley CV, Lee AJ. Prevalence of varicose veins and chronic venous insufficiency in men and women in the general population: Edinburgh Vein Study. J Epidemiol Community Health. 1999;53(3):149–153.`,
    `Labropoulos N, Tiongson J, Pryor L, et al. Definition of venous reflux in lower-extremity veins. J Vasc Surg. 2003;38(4):793–798.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old teacher has aching varicose veins over the medial thigh and calf of the left leg. Pedal pulses are easily palpable. She wants treatment. Which investigation should be performed before any intervention is planned?`,
      options: [
        `Ascending contrast venography`,
        `Handheld Doppler at the saphenofemoral junction only`,
        `Standing venous duplex ultrasound of the leg`,
        `Air plethysmography`,
        `CT venography of the abdomen and pelvis`,
      ],
      correctAnswer: 2,
      explanation: `Standing duplex ultrasound is recommended for every patient referred for treatment of varicose veins. It maps the sites and extent of superficial reflux, assesses the deep veins and guides the choice of treatment. A handheld Doppler detects junctional reflux but gives no anatomical map and cannot assess the deep veins reliably. Venography is invasive and largely replaced by duplex. Plethysmography measures calf pump function but does not localise reflux, and CT venography is reserved for suspected iliac obstruction.`,
    },
    {
      id: 'q2',
      question: `A 60-year-old woman has a shallow ulcer above the left medial malleolus with surrounding brown pigmentation. Her ankle brachial pressure index is 0.45 on that side. What is the most appropriate next step?`,
      options: [
        `Urgent referral for arterial assessment and no compression bandaging`,
        `Four-layer compression bandaging changed weekly`,
        `Class 3 compression stockings`,
        `Endovenous ablation of the great saphenous vein`,
        `Split-skin grafting of the ulcer`,
      ],
      correctAnswer: 0,
      explanation: `An ABPI below 0.5 indicates severe arterial disease, and compression is contraindicated because it may cause skin necrosis or gangrene. The patient needs urgent arterial assessment; the ulcer may be arterial or mixed. Four-layer bandaging and high-class stockings are appropriate only when the ABPI is adequate. Superficial venous ablation does not address the arterial problem and grafting will fail in an ischaemic limb with uncontrolled venous hypertension.`,
    },
    {
      id: 'q3',
      question: `During duplex scanning of a patient with varicose veins, reflux is measured in several segments. Which finding is pathological?`,
      options: [
        `Reflux of 0.3 seconds in the great saphenous vein`,
        `Reflux of 0.6 seconds in the femoral vein`,
        `Reflux of 0.8 seconds in the popliteal vein`,
        `Reflux of 0.2 seconds in a calf perforator of 2 mm diameter`,
        `Reflux of 0.9 seconds in the small saphenous vein`,
      ],
      correctAnswer: 4,
      explanation: `Superficial venous reflux longer than 0.5 seconds is pathological, so 0.9 seconds in the small saphenous vein is abnormal. In the femoral and popliteal veins, the threshold is 1 second, so 0.6 and 0.8 seconds are within normal limits. Great saphenous reflux of 0.3 seconds is normal. Perforator reflux of 0.2 seconds is below even the 0.35 second threshold, and a 2 mm perforator is not pathological.`,
    },
    {
      id: 'q4',
      question: `A 38-year-old man has varicose veins, ankle oedema and brown pigmentation with eczema over the medial gaiter area, but no lipodermatosclerosis and no ulcer. What is his CEAP clinical class?`,
      options: [
        `C3`,
        `C4a`,
        `C4b`,
        `C5`,
        `C2`,
      ],
      correctAnswer: 1,
      explanation: `The patient is assigned the highest clinical class present. Pigmentation and eczema are C4a. Lipodermatosclerosis and atrophie blanche would be C4b, and corona phlebectatica C4c. Oedema is C3 and varicose veins C2, but both are lower than C4a. C5 requires a healed venous ulcer, which he does not have. With symptoms he would be recorded as C4a with the suffix S, and all signs can be listed.`,
    },
    {
      id: 'q5',
      question: `A 70-year-old widow living alone is brought in after her ankle varicose vein bled heavily in the bathroom. In the emergency room it is still oozing. What is the most appropriate immediate action?`,
      options: [
        `Apply a tourniquet around the thigh`,
        `Give intravenous tranexamic acid and observe`,
        `Arrange emergency saphenofemoral ligation`,
        `Lie her flat, elevate the leg and apply firm direct pressure`,
        `Seat her with the leg dependent and apply a dry dressing`,
      ],
      correctAnswer: 3,
      explanation: `Bleeding from a varix stops in most cases with elevation, which lowers venous pressure, plus firm direct pressure. The bleeding point can then be sutured or treated with sclerotherapy, and the reflux treated electively. A proximal tourniquet obstructs venous return and increases venous bleeding. Keeping the leg dependent raises venous pressure. Tranexamic acid does not address the cause, and emergency junctional surgery is unnecessary.`,
    },
    {
      id: 'q6',
      question: `During saphenofemoral ligation in an obese patient, the surgeon is uncertain whether the large vein exposed is the great saphenous vein. What principle should guide the next step?`,
      options: [
        `The GSV is the vein seen entering the femoral vein after the junction is fully exposed`,
        `The largest vein in the groin is the GSV and can be divided`,
        `The vein lying lateral to the femoral artery is the GSV`,
        `Any vein with tributaries can safely be ligated`,
        `The vein should be divided and the stripper passed to confirm its identity`,
      ],
      correctAnswer: 0,
      explanation: `The cardinal rule is that nothing is divided until the junction with the femoral vein has been clearly seen; the GSV is defined by where it enters the femoral vein. In fat or scarred groins the femoral vein itself may be the largest vein visible, and dividing it is a recognised catastrophe. The femoral vein lies medial to the femoral artery, and the GSV joins it medially. Dividing first and confirming later is exactly how the disaster happens.`,
    },
    {
      id: 'q7',
      question: `Two days after stripping of the great saphenous vein to the ankle, a patient complains of numbness along the medial side of the lower leg and foot. Which nerve has most likely been injured?`,
      options: [
        `Sural nerve`,
        `Superficial fibular (peroneal) nerve`,
        `Saphenous nerve`,
        `Tibial nerve`,
        `Femoral branch of the genitofemoral nerve`,
      ],
      correctAnswer: 2,
      explanation: `Below the knee the saphenous nerve runs alongside the great saphenous vein and supplies the skin of the medial leg and foot. Stripping to the ankle carries a high risk of injury, which is why stripping is limited to just below the knee. The sural nerve accompanies the small saphenous vein on the posterolateral calf and lateral foot. The superficial fibular nerve supplies the dorsum of the foot, the tibial nerve the sole, and the genitofemoral branch the upper thigh.`,
    },
    {
      id: 'q8',
      question: `A 50-year-old man has a 7 cm painful red cord along a varicose great saphenous vein in the mid-thigh. Duplex shows thrombus that ends 10 cm below the saphenofemoral junction and no deep vein thrombosis. What is the most appropriate treatment?`,
      options: [
        `Oral flucloxacillin for seven days`,
        `Urgent saphenofemoral ligation`,
        `Therapeutic warfarin for three months`,
        `Non-steroidal anti-inflammatory drugs alone with no follow-up`,
        `Fondaparinux 2.5 mg subcutaneously daily for 45 days`,
      ],
      correctAnswer: 4,
      explanation: `For superficial venous thrombosis 5 cm or longer and more than 3 cm from the junction, the CALISTO trial showed that fondaparinux 2.5 mg subcutaneously daily for 45 days reduces symptomatic venous thromboembolism; prophylactic LMWH for 45 days is an alternative in some guidelines. Antibiotics are not indicated because this is thrombosis, not infection. Therapeutic anticoagulation is reserved for thrombus within 3 cm of the junction or DVT. NSAIDs alone are acceptable only for short distal tributary thrombosis, and emergency ligation is not first line.`,
    },
    {
      id: 'q9',
      question: `A patient with a chronic venous ulcer and great saphenous reflux asks whether treating the vein will help. According to the ESCHAR trial, what is the main benefit of adding superficial venous surgery to compression?`,
      options: [
        `Faster healing of the existing ulcer`,
        `Reduced rate of ulcer recurrence at 12 months`,
        `Elimination of the need for compression bandaging`,
        `Reduced risk of deep vein thrombosis`,
        `Reversal of deep venous reflux in every patient`,
      ],
      correctAnswer: 1,
      explanation: `In ESCHAR, adding superficial surgery to compression did not improve healing rates but reduced 12-month ulcer recurrence (about 12% versus 28%). The later EVRA trial showed that early endovenous ablation does speed healing, so faster healing is not the ESCHAR result. Compression is still required for healing and after healing. Surgery does not reduce DVT risk, and although deep reflux improves in some patients after superficial treatment, it is not reversed in all.`,
    },
    {
      id: 'q10',
      question: `A 42-year-old woman with symptomatic varicose veins has great saphenous reflux from the groin to below the knee and normal deep veins. The hospital has radiofrequency, foam and surgical facilities. Following NICE guidance, which treatment should be offered first?`,
      options: [
        `Ultrasound-guided foam sclerotherapy`,
        `High ligation and stripping`,
        `Class 2 compression stockings alone`,
        `Endothermal ablation (radiofrequency or laser)`,
        `Ambulatory phlebectomy of tributaries alone`,
      ],
      correctAnswer: 3,
      explanation: `NICE recommends endothermal ablation first for confirmed truncal reflux, then ultrasound-guided foam sclerotherapy if that is unsuitable, then open surgery. Endothermal ablation gives less pain, quicker recovery and high occlusion rates. Compression is advised only when interventional treatment is unsuitable. Phlebectomy alone leaves the refluxing trunk, which may be acceptable in selected strategies such as ASVAL but is not the guideline first choice.`,
    },
    {
      id: 'q11',
      question: `A 12-year-old boy has a port-wine stain on the left leg, a large lateral superficial vein present since infancy and the left leg is 2 cm longer than the right. His parents request removal of the vein. What is the most important step before any treatment?`,
      options: [
        `Thrombophilia screening`,
        `Imaging to confirm a patent and functioning deep venous system`,
        `Ankle brachial pressure index`,
        `Biopsy of the port-wine stain`,
        `Immediate stripping before the vein enlarges further`,
      ],
      correctAnswer: 1,
      explanation: `This is Klippel–Trenaunay syndrome: capillary malformation, a persistent lateral marginal vein and limb overgrowth. The deep veins may be hypoplastic or absent, so the superficial vein may be the main outflow from the limb. Removing it without confirming a functioning deep system can cause severe venous hypertension. Thrombophilia screening and ABPI are not the priority, the stain does not need biopsy, and early stripping without imaging is dangerous.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man has a soft groin swelling below and lateral to the pubic tubercle with a cough impulse. It disappears when he lies down, a thrill is felt when the veins below are tapped, and he has extensive medial thigh varicosities. What is the most likely diagnosis?`,
      options: [
        `Femoral hernia`,
        `Inguinal hernia`,
        `Femoral artery aneurysm`,
        `Enlarged inguinal lymph node`,
        `Saphena varix`,
      ],
      correctAnswer: 4,
      explanation: `A saphena varix is a dilatation of the great saphenous vein at the saphenofemoral junction. It is soft, empties on lying, has a cough impulse and a fluid thrill on tapping the varicose veins below, and is accompanied by varicosities. A femoral hernia also lies below and lateral to the pubic tubercle with a cough impulse, but is firmer, often irreducible and has no thrill. An inguinal hernia lies above and medial, an aneurysm is pulsatile, and a lymph node does not empty on lying.`,
    },
    {
      id: 'q13',
      question: `A 65-year-old man has had an ulcer above the medial malleolus for 15 years. Over three months it has enlarged, bleeds easily and has a raised, rolled edge with exuberant granulation. What is the most appropriate next step?`,
      options: [
        `Incisional biopsy from the edge of the ulcer`,
        `Four-layer compression bandaging for another 12 weeks`,
        `Wound swab and oral antibiotics`,
        `Split-skin grafting`,
        `Endovenous ablation of the great saphenous vein`,
      ],
      correctAnswer: 0,
      explanation: `Change in character of a long-standing ulcer, with rolled or everted edges, exuberant granulation and bleeding, suggests malignant change (Marjolin ulcer, usually squamous cell carcinoma). Biopsy from the edge, including several sites, is essential before further treatment. Continuing compression or grafting would delay diagnosis; grafting over a tumour is inappropriate. A swab only shows colonisation. Venous ablation may be relevant later but does not address possible cancer.`,
    },
    {
      id: 'q14',
      question: `Which statement best describes the pathophysiology that links superficial venous reflux to skin changes in the gaiter area?`,
      options: [
        `Arterial insufficiency caused by compression of arterioles by dilated veins`,
        `Lymphatic obstruction from fibrosis of inguinal lymph nodes`,
        `Raised resting venous pressure when the patient lies supine`,
        `Ambulatory venous hypertension causing microcirculatory leucocyte activation and inflammation`,
        `Direct pressure necrosis of the skin by varicose veins`,
      ],
      correctAnswer: 3,
      explanation: `In chronic venous disease, walking fails to lower venous pressure, producing ambulatory venous hypertension. This distends capillaries, increases permeability and traps and activates leucocytes, releasing inflammatory mediators that cause pigmentation, lipodermatosclerosis and ulceration. Supine venous pressure is normal in most patients, so it is not the problem. Arterial compression and lymphatic node fibrosis are not the mechanism, and the veins do not cause direct pressure necrosis.`,
    },
    {
      id: 'q15',
      question: `A 30-year-old woman who is 28 weeks pregnant has aching varicose veins in both legs and vulval varices. There is no history of thrombosis and the legs are not swollen. What is the most appropriate management?`,
      options: [
        `Ultrasound-guided foam sclerotherapy now`,
        `Endovenous laser ablation in the second trimester`,
        `Compression stockings and elevation, with reassessment after delivery`,
        `Elective caesarean section because of vulval varices`,
        `Saphenofemoral ligation under spinal anaesthesia`,
      ],
      correctAnswer: 2,
      explanation: `Varicose veins in pregnancy are managed conservatively with compression, elevation and avoiding prolonged standing, because many regress after delivery and interventions carry fetal and thrombotic risks. Treatment is deferred until some months postpartum. Sclerotherapy, laser ablation and surgery are not appropriate in pregnancy for uncomplicated varices. Vulval varices rarely cause difficulties at vaginal delivery and are not an indication for caesarean section on their own.`,
    },
    {
      id: 'q16',
      question: `A patient develops recurrent varicose veins four years after saphenofemoral ligation without stripping. Duplex shows a network of small tortuous veins in the groin scar connecting the femoral vein to a refluxing residual thigh great saphenous vein. What is the most likely mechanism of recurrence?`,
      options: [
        `Progression of disease in the small saphenous vein`,
        `Pelvic venous reflux through the ovarian vein`,
        `Deep vein thrombosis causing collateral formation`,
        `Incompetent calf perforators`,
        `Neovascularisation at the saphenofemoral junction`,
      ],
      correctAnswer: 4,
      explanation: `Neovascularisation, the growth of new small tortuous veins in the groin scar after junction ligation, is a major cause of recurrence and connects the femoral vein to residual thigh veins. Stripping the thigh GSV reduces this source of recurrence, which is one reason stripping is recommended. Small saphenous disease, pelvic reflux and perforators can cause recurrence but would not produce this groin appearance. DVT collaterals would be accompanied by deep vein changes.`,
    },
    {
      id: 'q17',
      question: `A 57-year-old woman is being treated for "cellulitis" of both lower legs that has not responded to three courses of antibiotics. She is afebrile. Both gaiter areas are hard, tender, brown and red, with an inverted champagne bottle shape, and she has varicose veins. What is the most likely diagnosis?`,
      options: [
        `Acute lipodermatosclerosis`,
        `Necrotising fasciitis`,
        `Bilateral deep vein thrombosis`,
        `Erythema nodosum`,
        `Lymphoedema with recurrent erysipelas`,
      ],
      correctAnswer: 0,
      explanation: `Acute lipodermatosclerosis produces painful, red, indurated skin in the gaiter area and is commonly mistaken for cellulitis. Clues are bilateral distribution, absence of fever, chronicity, failure of antibiotics and associated venous disease. Treatment is compression and correction of reflux. Necrotising fasciitis causes systemic toxicity, bilateral DVT gives whole-leg swelling, erythema nodosum causes discrete tender nodules on the shins, and lymphoedema involves the foot without the inverted champagne bottle shape.`,
    },
    {
      id: 'q18',
      question: `A patient with a venous ulcer and great saphenous reflux is seen in a centre where endovenous ablation is available. Based on the EVRA trial, when should the reflux be treated?`,
      options: [
        `Only after the ulcer has healed with compression`,
        `Only if the ulcer fails to heal after 12 months`,
        `Early, within about two weeks, in addition to compression`,
        `Never, as compression alone is sufficient`,
        `Only after skin grafting of the ulcer`,
      ],
      correctAnswer: 2,
      explanation: `EVRA showed that early endovenous ablation, within about two weeks of randomisation, combined with compression, healed venous ulcers faster and gave more ulcer-free time than compression with ablation deferred until healing. Waiting until healing, or until failure after a long period, delays benefit. Compression alone leaves the reflux untreated and recurrence higher, as ESCHAR showed. Grafting is not a prerequisite for treating reflux.`,
    },
    {
      id: 'q19',
      question: `A 35-year-old woman with small saphenous vein reflux on duplex is scheduled for open surgery in a hospital without endovenous facilities. Which preoperative step is most important to avoid a technical failure?`,
      options: [
        `Marking the course of the great saphenous vein in the thigh`,
        `Duplex marking of the saphenopopliteal junction`,
        `Measurement of the ankle brachial pressure index`,
        `Thrombophilia screening`,
        `Venography of the iliac veins`,
      ],
      correctAnswer: 1,
      explanation: `The level of the saphenopopliteal junction is highly variable, and the popliteal fossa contains the tibial and common peroneal nerves and the popliteal vein. Duplex marking of the junction before surgery is essential to find it through a small incision and avoid nerve or deep vein injury. Thigh GSV marking is irrelevant to SSV surgery. ABPI is important if pulses are reduced but not specifically for this, and thrombophilia screening and iliac venography are not routinely needed.`,
    },
    {
      id: 'q20',
      question: `A 24-year-old trader has a painful ulcer above the lateral malleolus that has recurred several times since adolescence. Pulses are normal and there are no varicose veins. Which investigation is most useful next in this setting?`,
      options: [
        `Venous duplex ultrasound`,
        `Ankle brachial pressure index`,
        `Wound swab for culture`,
        `Haemoglobin electrophoresis or genotype`,
        `CT venography`,
      ],
      correctAnswer: 3,
      explanation: `A recurrent malleolar ulcer in a young Nigerian without varicose veins and with normal pulses strongly suggests a sickle cell leg ulcer, so haemoglobin genotype is the most useful test. Duplex would be reasonable later if venous disease is still suspected, but the clinical picture points elsewhere. ABPI is useful when pulses are doubtful. Swabs show colonisation and rarely change management, and CT venography is for suspected iliac obstruction.`,
    },
    {
      id: 'q21',
      question: `A surgeon performing ultrasound-guided foam sclerotherapy of a great saphenous vein asks about the agent and technique. Which combination is standard?`,
      options: [
        `Sodium tetradecyl sulfate mixed with air in about a 1:4 ratio by the Tessari method`,
        `Absolute alcohol mixed with saline in a 1:1 ratio`,
        `Hypertonic dextrose injected undiluted as a liquid`,
        `Polidocanol mixed with lidocaine and adrenaline as tumescent fluid`,
        `Cyanoacrylate mixed with air in a 1:4 ratio`,
      ],
      correctAnswer: 0,
      explanation: `Foam sclerotherapy uses a detergent sclerosant, such as sodium tetradecyl sulfate or polidocanol, mixed with air or gas in about one part liquid to four parts gas by passing it between two syringes (Tessari method). Absolute alcohol is used for vascular malformations, not routine varicose veins. Hypertonic dextrose is not a standard foam agent. Tumescent fluid is used for thermal ablation, not mixed with sclerosant, and cyanoacrylate is a glue that is not foamed.`,
    },
    {
      id: 'q22',
      question: `After radiofrequency ablation of the great saphenous vein, a routine duplex scan shows thrombus extending from the treated vein into the common femoral vein. What is this complication called?`,
      options: [
        `Neovascularisation`,
        `Recanalisation`,
        `Superficial venous thrombosis of a tributary`,
        `Endovenous heat-induced thrombosis`,
        `Post-thrombotic syndrome`,
      ],
      correctAnswer: 3,
      explanation: `Endovenous heat-induced thrombosis (EHIT) is extension of thrombus from the ablated saphenous vein into the deep vein at the junction. It is classified by the degree of protrusion and may need anticoagulation. Neovascularisation follows open ligation, recanalisation is reopening of the ablated vein, and tributary SVT does not involve the common femoral vein. Post-thrombotic syndrome is a late chronic consequence of DVT, not an early scan finding.`,
    },
    {
      id: 'q23',
      question: `A 48-year-old man with varicose veins develops superficial venous thrombosis of a non-varicose vein in his arm, followed weeks later by thrombosis in a vein of the opposite leg. He has lost weight. What should be done next?`,
      options: [
        `Reassure and treat with warm compresses`,
        `Schedule varicose vein surgery`,
        `Give a course of oral antibiotics`,
        `Prescribe compression stockings only`,
        `Investigate for an occult malignancy`,
      ],
      correctAnswer: 4,
      explanation: `Recurrent migratory superficial thrombophlebitis in non-varicose veins (Trousseau sign), especially with weight loss, suggests an occult malignancy such as pancreatic, lung or gastric cancer and should prompt investigation. Other causes include thrombophilia, Behçet disease and Buerger disease. Reassurance, compression or antibiotics alone would miss a serious diagnosis. Varicose vein surgery does not address thrombosis in non-varicose veins.`,
    },
    {
      id: 'q24',
      question: `A 40-year-old woman has a history of left iliofemoral deep vein thrombosis five years ago. She now has whole-leg swelling, bursting thigh pain on walking and suprapubic collateral veins. What is the most appropriate investigation?`,
      options: [
        `Ankle brachial pressure index`,
        `CT or MR venography of the iliac veins`,
        `Trendelenburg tourniquet test`,
        `Plain radiograph of the pelvis`,
        `Lymphoscintigraphy`,
      ],
      correctAnswer: 1,
      explanation: `Venous claudication, whole-leg swelling and suprapubic collaterals after iliofemoral DVT indicate post-thrombotic iliac vein obstruction. CT or MR venography (often with intravascular ultrasound) defines the obstruction and guides venous stenting in specialist centres. ABPI assesses arteries. The Trendelenburg test examines superficial reflux and does not image the iliac veins. A plain radiograph and lymphoscintigraphy do not show venous obstruction.`,
    },
    {
      id: 'q25',
      question: `A 63-year-old woman with a healed venous ulcer has had her superficial reflux treated by ablation. She asks what will best prevent the ulcer returning. Which advice is most appropriate?`,
      options: [
        `Stop all compression once the skin is healed`,
        `Take a regular diuretic to keep the leg dry`,
        `Wear below-knee compression stockings long term, with skin care and exercise`,
        `Take long-term prophylactic antibiotics`,
        `Apply a topical corticosteroid daily to the healed scar`,
      ],
      correctAnswer: 2,
      explanation: `After healing and correction of reflux, long-term below-knee compression stockings of the highest class tolerated, together with skin care, weight control, walking and ankle exercises, reduce recurrence. Stopping compression increases recurrence. Diuretics do not treat venous oedema and cause electrolyte problems. Prophylactic antibiotics have no role. Topical corticosteroids are for short courses in venous eczema, and long-term use thins the skin.`,
    },
  ],
};

export default article;
