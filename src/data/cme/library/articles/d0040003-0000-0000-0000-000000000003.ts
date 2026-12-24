import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Varicose Veins and Chronic Venous Insufficiency`,

  overview: `Chronic venous disease is one of the commonest conditions seen in surgical practice, and one of the most frequently mismanaged. At one end of the spectrum are thread veins that trouble a patient only cosmetically; at the other are lipodermatosclerosis and a venous leg ulcer that may refuse to heal for years, cost a family its savings in dressings and confine an elderly patient to the house. Between these extremes lie the familiar tortuous varicose veins of the leg, with aching, heaviness, itching, night cramps, ankle swelling, superficial thrombophlebitis and occasionally dramatic bleeding.

The modern understanding of venous disease rests on three ideas. First, the problem is **venous hypertension**: when the muscle pump of the calf works against incompetent valves or an obstructed outflow, the pressure in the veins of the lower leg does not fall as it should during walking. Second, sustained venous hypertension sets off an **inflammatory process** in the vein wall, the valves and the skin microcirculation, which explains why the skin of the gaiter area changes and eventually breaks down. Third, the precise anatomy of reflux and obstruction can now be mapped non-invasively with **duplex ultrasound**, which has replaced the bedside tourniquet tests as the basis for planning treatment.

Treatment has changed as much as diagnosis. For most of the twentieth century the answer to symptomatic varicose veins was high ligation and stripping under general anaesthesia. Today, in centres that can offer them, endothermal ablation (radiofrequency or laser) and ultrasound-guided foam sclerotherapy under local anaesthesia are the first choices, with open surgery retained for selected patients. For the patient with a venous ulcer, **compression** remains the cornerstone, and the EVRA trial has shown that early ablation of superficial reflux shortens the time to healing.

This lecture is written for final-year students on Surgery 4 and for senior residents preparing for the WACS and NPMCN fellowship examinations. It covers definitions, epidemiology, anatomy and physiology of the lower limb veins, the pathophysiology of reflux and of skin damage, the CEAP classification and severity scores, clinical assessment and duplex interpretation, the differential diagnosis of leg swelling and leg ulceration, conservative, endovenous and open treatment, venous ulcer care, complications, special groups and practice in resource-limited settings such as ours at UNTH Enugu. Where a statement depends on a guideline, the guideline is named, because European, American and British recommendations differ in detail.`,

  learningObjectives: [
    `Define varicose veins, reticular veins, telangiectasia and chronic venous insufficiency using CEAP terminology`,
    `Describe the surgical anatomy of the superficial, deep and perforating veins of the lower limb and the physiology of the calf muscle pump`,
    `Explain the pathophysiology of primary and post-thrombotic venous disease and of venous skin damage and ulceration`,
    `Classify a patient with the 2020 CEAP classification and grade severity with the Venous Clinical Severity Score`,
    `Take a focused venous history, perform a structured examination including the ankle–brachial pressure index, and interpret a venous duplex report`,
    `Distinguish venous ulcers from arterial, neuropathic, sickle cell, infective and malignant leg ulcers`,
    `Select and justify conservative, endovenous, sclerotherapy and open surgical treatment for an individual patient`,
    `Plan the management of a venous leg ulcer, including safe compression, wound care, correction of reflux and prevention of recurrence`,
    `Recognise and manage the complications of varicose veins and of their treatment, including bleeding, superficial vein thrombosis and endothermal heat-induced thrombosis`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Precise language matters in venous disease because the terms map onto the CEAP classification, onto guideline recommendations and onto audit. The definitions below follow the international consensus that accompanied the CEAP revisions of 2004 and 2020.

| Term | Definition |
|---|---|
| Telangiectasia | Confluence of dilated intradermal venules less than 1 mm in diameter (thread or spider veins) |
| Reticular veins | Dilated, bluish subdermal veins 1 mm to less than 3 mm in diameter, usually tortuous |
| Varicose veins | Subcutaneous veins 3 mm or more in diameter, measured in the upright position, usually tortuous; may involve saphenous trunks, tributaries or non-saphenous veins |
| Corona phlebectatica | Fan-shaped pattern of numerous small intradermal veins on the medial or lateral ankle and foot (ankle flare) |
| Chronic venous disease | Any morphological or functional abnormality of the venous system of long duration, manifest by symptoms or signs |
| Chronic venous insufficiency | Chronic venous disease with the more advanced changes: oedema, skin changes or ulceration (CEAP C3–C6) |
| Venous reflux | Retrograde flow in a vein lasting longer than a defined cut-off, demonstrated on duplex ultrasound |
| Post-thrombotic syndrome | Chronic venous symptoms and signs that follow deep vein thrombosis |

Two distinctions are worth stating clearly. **Varicose veins are not the same as chronic venous insufficiency.** Many patients have large varicosities (C2) with no oedema or skin change, and most of them will never ulcerate. Conversely, a patient with a post-thrombotic deep system may have florid skin changes and an ulcer with few visible varicose veins. Second, **symptoms are not specific**. Aching, heaviness, itching, cramps and restless legs are common in the general population and correlate poorly with the size of the veins; a surgeon who promises to cure every ache by removing a vein will often be disappointed.

The term **primary** varicose veins refers to disease arising from an intrinsic weakness of the vein wall and valves with no identifiable cause. **Secondary** disease follows a recognisable insult, most often deep vein thrombosis, but also trauma, arteriovenous fistula, pelvic tumours, iliac vein compression and pregnancy-related pelvic venous reflux. **Congenital** disease includes venous malformations and the Klippel–Trénaunay syndrome.`,
      subsections: [
        {
          title: `Symptoms attributed to venous disease`,
          content: `The symptoms usually attributed to chronic venous disease are aching, heaviness, a sensation of swelling, throbbing, itching, cramps at night, restless legs and tiredness of the legs. They are characteristically worse at the end of the day and after prolonged standing, worse in hot weather and in the premenstrual phase, and relieved by elevation, walking or compression stockings. Pain that is worse on walking and relieved by rest suggests arterial claudication, and pain that is bursting in character and appears after walking in a patient with previous iliofemoral thrombosis suggests **venous claudication** from outflow obstruction. Symptoms that do not follow the venous pattern should prompt a search for another cause, such as osteoarthritis of the knee, lumbar radiculopathy or peripheral neuropathy.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Large population studies from Europe and North America show that chronic venous disease is extremely common. The Edinburgh Vein Study, which examined a random sample of adults aged 18–64 years, found trunk varicose veins in roughly a third of the population, with men affected at least as often as women once the legs were examined rather than the patients asked. The Bonn Vein Study found that most adults had some sign of venous disease, while advanced disease was much less frequent: oedema in about one adult in eight, skin changes (pigmentation, eczema, lipodermatosclerosis) in roughly one in seven, and healed or active ulceration in under one per cent. Venous ulceration therefore affects a small proportion of the population at any one time, but because ulcers recur, the lifetime risk is higher and the burden on health services is large.

Venous ulcers are the commonest cause of chronic leg ulceration in Western series, accounting for most leg ulcers, with arterial and mixed arterio-venous ulcers making up much of the remainder.

**West Africa.** Hospital-based series from Nigeria and neighbouring countries have long suggested that varicose veins are seen less often than in Europe. Burkitt attributed the difference to a high-fibre diet and the absence of straining at stool, but this explanation has never been proved, and hospital series are biased by who presents and when. What is clear from clinical experience is that patients often present late, with large varicosities, skin changes and ulceration, and that the differential diagnosis of a leg ulcer in our setting is broader than in temperate countries: sickle cell ulcers, tropical phagedenic ulcers, Buruli ulcer, diabetic foot disease and Marjolin's ulcers in old scars are all common. No reliable population-based prevalence figures for chronic venous disease in Nigeria exist, and figures quoted without a source should be treated with suspicion.`,
      subsections: [
        {
          title: `Risk factors`,
          content: `| Risk factor | Comment |
|---|---|
| Increasing age | The strongest and most consistent risk factor for both varicose veins and ulceration |
| Family history | A strong familial tendency; the risk is higher when both parents are affected |
| Female sex and pregnancy | Hormonal relaxation of the vein wall, increased blood volume and compression of the iliac veins by the gravid uterus; risk rises with parity |
| Obesity | Raises intra-abdominal pressure; strongly associated with advanced disease and ulceration |
| Prolonged standing | Occupations such as nursing, hairdressing, trading and factory work are associated with symptoms and with disease |
| Tall stature | Increases the hydrostatic column of blood |
| Previous deep vein thrombosis | The main cause of secondary disease and of severe CVI |
| Reduced ankle mobility | Impairs the calf muscle pump; important in elderly and arthritic patients and after ankle fractures |
| Sedentary lifestyle, constipation | Associations reported, causation unproven |

Risk factors for **progression** to skin change and ulceration include obesity, previous deep vein thrombosis, combined superficial and deep reflux, reduced ankle movement and the presence of corona phlebectatica. These are the patients in whom early assessment and treatment matter most.`,
        },
      ],
    },
    {
      title: `Anatomy and Physiology of the Lower Limb Veins`,
      content: `The veins of the lower limb are arranged in three systems: a **superficial system** above the deep fascia, a **deep system** beneath it, and **perforating veins** that pierce the fascia to connect them. Valves in all three systems direct blood from superficial to deep and from distal to proximal. Duplex ultrasound has also taught us that the main saphenous trunks lie within their own fascial envelope, the **saphenous compartment**, bounded by the superficial (saphenous) fascia and the deep muscular fascia. On transverse ultrasound this gives the characteristic "saphenous eye" appearance, which distinguishes the true saphenous trunk from a parallel tributary lying superficial to it.`,
      subsections: [
        {
          title: `Great saphenous vein`,
          content: `The great saphenous vein (GSV) begins at the medial end of the dorsal venous arch of the foot and passes **anterior to the medial malleolus**, where it is constant and can be used for a cutdown. It ascends on the medial side of the leg accompanied below the knee by the **saphenous nerve**, passes a hand's breadth behind the medial border of the patella at the knee, and runs up the medial thigh to pierce the cribriform fascia at the **saphenous opening**, about 3–4 cm below and lateral to the pubic tubercle. It joins the common femoral vein at the saphenofemoral junction (SFJ).

Near the junction the GSV receives a variable group of tributaries that must be identified and divided at open surgery: the superficial inferior epigastric, superficial circumflex iliac, superficial and deep external pudendal veins, and the anterior and posterior accessory saphenous veins. The **anterior accessory saphenous vein**, running parallel and lateral to the GSV in the thigh, is a frequent source of both primary and recurrent varicose veins. The GSV has a terminal valve at the junction and a preterminal valve a few centimetres distally; incompetence of these valves is the commonest single cause of primary varicose veins.`,
        },
        {
          title: `Small saphenous vein`,
          content: `The small saphenous vein (SSV) begins at the lateral end of the dorsal venous arch, passes **behind the lateral malleolus** with the **sural nerve**, and ascends in the midline of the calf. It lies within its own fascial compartment in the upper calf and usually joins the popliteal vein in the popliteal fossa at the saphenopopliteal junction (SPJ). The level of the SPJ is notoriously variable: it may lie well above the knee crease, and in some patients the SSV continues upwards as the **Giacomini vein** (the thigh extension) to join the GSV or a deep thigh vein, with or without a connection to the popliteal vein. For this reason the SPJ must be marked with duplex before any procedure. The common peroneal (fibular) nerve and the tibial nerve lie close to the junction, and injury to them is a recognised complication of SSV surgery.`,
        },
        {
          title: `Deep veins and perforators`,
          content: `Below the knee the deep veins are paired venae comitantes accompanying the anterior tibial, posterior tibial and fibular arteries, together with the large valveless **soleal sinuses** and the gastrocnemius veins within the muscles. These unite to form the popliteal vein, which becomes the femoral vein in the adductor canal. (The older name "superficial femoral vein" is misleading, because it is a deep vein, and should be abandoned.) The femoral vein joins the deep femoral (profunda) vein to form the common femoral vein, which continues as the external iliac vein above the inguinal ligament.

More than 150 perforating veins have been described. The clinically important groups are the **posterior tibial (paratibial) perforators** of the medial lower leg, formerly called Cockett perforators, which connect the posterior arch vein to the posterior tibial veins and lie in the gaiter area where venous ulcers occur; the paratibial perforators near the knee (formerly Boyd); and the femoral canal perforators of the thigh (formerly Dodd and Hunter). Current consensus prefers anatomical names to eponyms. Normal perforators carry blood inward; an incompetent perforator carries blood outward during calf contraction.`,
        },
        {
          title: `Physiology of venous return`,
          content: `In the supine position, the pressure in the veins at the ankle is low and blood returns to the heart with little help. On standing, the pressure at the ankle rises to equal the weight of the column of blood between the ankle and the right atrium, roughly 80–100 mmHg in an adult. If nothing reduced this pressure, the capillaries of the lower leg would be exposed to it throughout the waking day.

The **calf muscle pump** is the main mechanism that prevents this. The deep veins and soleal sinuses of the calf lie within a tight fascial compartment. When the calf muscles contract, they squeeze blood upwards out of the deep veins; distal valves prevent backflow, and the valves of the perforators prevent blood being forced outward into the superficial system. When the muscles relax, the deep veins empty further and blood flows inward from the superficial veins through the perforators to refill them. The foot pump (the plantar venous plexus emptied by weight bearing) and the thigh muscles assist. Normal respiration and the negative pressure of the chest also help venous return.

The result is the **ambulatory venous pressure**. In a healthy limb, a few steps reduce the pressure at the ankle from its standing value to around 20–30 mmHg, and when walking stops it takes more than about 20 seconds to return to baseline, because the veins can refill only slowly from the arterial inflow. In chronic venous insufficiency the pump fails for one of three reasons: **reflux** through incompetent valves, **obstruction** of outflow, or **failure of the muscle pump** itself (immobility, ankle stiffness, paralysis). The ambulatory pressure then falls less and recovers quickly, so the lower leg is exposed to venous hypertension even during activity. Studies of ambulatory venous pressure show that the incidence of ulceration rises steeply as the post-exercise pressure rises.`,
        },
        {
          title: `Measuring venous function`,
          content: `Direct ambulatory venous pressure measurement through a cannula in a dorsal foot vein is the reference method but is invasive and now used mainly in research. Indirect methods include:

- **Photoplethysmography (PPG)**: an infrared sensor on the skin above the medial malleolus measures changes in skin blood content during and after a set of tiptoe movements. A venous refill time shorter than about 20 seconds suggests reflux; if a superficial tourniquet corrects it, the reflux is superficial.
- **Air plethysmography (APG)**: measures volume changes of the whole calf; gives a venous filling index, an ejection fraction of the calf pump and a residual volume fraction, which correlates with ambulatory venous pressure.
- **Duplex ultrasound**: shows the anatomy and timing of reflux but does not quantify the haemodynamic effect on the whole limb.

In everyday practice, duplex ultrasound is sufficient; plethysmography is useful when it is unclear whether a patient's deep venous disease or calf pump failure is the main problem.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `The traditional view was that varicose veins begin with failure of the saphenofemoral valve and spread downwards as each successive valve is overloaded (the **descending theory**). Duplex studies have shown that this is too simple. Reflux is often found first in tributaries or below-knee segments, with the junction competent, and spreads upwards or in several places at once (the **ascending or multifocal theory**). The underlying abnormality is now thought to be in the **vein wall**: altered collagen and elastin content, disorganised smooth muscle, raised matrix metalloproteinase activity and inflammation make the wall weak and dilatable. As the vein dilates, the valve cusps no longer meet, and the valve becomes incompetent secondarily.

In **post-thrombotic disease** the mechanism is different. A thrombus in a deep vein is either recanalised or left as an obstruction. Recanalisation destroys or scars the valves, causing deep reflux; incomplete recanalisation leaves outflow obstruction, with collaterals. The combination of obstruction and reflux produces the most severe venous hypertension and is responsible for a disproportionate share of venous ulcers. Post-thrombotic syndrome develops in a substantial minority of patients after proximal deep vein thrombosis, usually within two years.`,
      subsections: [
        {
          title: `From venous hypertension to skin damage`,
          content: `Several theories have been proposed to explain how a raised venous pressure damages the skin. They are complementary rather than competing.

- **Fibrin cuff theory** (Browse and Burnand, 1982): raised capillary pressure leaks fibrinogen, which polymerises into a pericapillary fibrin cuff thought to impair oxygen diffusion. The cuffs exist, but they do not seem to be a significant barrier to oxygen.
- **White cell trapping theory** (Coleridge Smith and colleagues, 1988): leucocytes are trapped and activated in the capillaries of the dependent leg, releasing proteolytic enzymes, cytokines and free radicals that damage the endothelium and the surrounding tissue.
- **Growth factor trap theory** (Falanga and Eaglstein): macromolecules leaking into the dermis bind growth factors, making them unavailable for repair.

The modern synthesis is that venous hypertension produces endothelial activation, leucocyte adhesion and migration, chronic inflammation in the dermis and subcutaneous tissue, increased matrix metalloproteinase activity and fibrosis. Red cells leak into the tissue and are broken down, leaving **haemosiderin** that causes pigmentation. Inflammation of subcutaneous fat produces **lipodermatosclerosis**: initially a painful, red, indurated area (sometimes mistaken for cellulitis), later a hard, contracted, pigmented cuff that narrows the lower leg in the "inverted champagne bottle" shape. **Atrophie blanche** describes smooth, white, scarred patches with dilated capillaries that represent localised obliteration of the dermal microcirculation; ulcers arising within it are small and very painful. Eventually minor trauma or spontaneous breakdown produces an ulcer, which heals slowly because the same inflammatory environment persists in the wound bed.`,
        },
        {
          title: `Why the gaiter area`,
          content: `Venous ulcers characteristically occur in the **gaiter area**, the lower third of the leg between the malleoli and the mid-calf, most often just above and behind the medial malleolus. This is where the hydrostatic pressure is highest, where the posterior arch vein and its incompetent perforators transmit the full force of calf contraction directly to the skin, and where the subcutaneous tissue over bone is thin. An ulcer on the dorsum of the foot, the toes, the heel or the upper calf is unlikely to be purely venous and should raise suspicion of an arterial, neuropathic, vasculitic, infective or malignant cause.`,
        },
      ],
    },
    {
      title: `Classification and Severity Scoring`,
      content: `The **CEAP classification** was introduced in 1994 by an international consensus panel and revised in 2004 and 2020. It describes the **C**linical class, the **E**tiology, the **A**natomy and the **P**athophysiology. In clinical practice the C class is reported most, but the full classification is required for research and for fellowship examinations.

| C class | Description |
|---|---|
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins (C2r: recurrent varicose veins) |
| C3 | Oedema |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica (added in 2020) |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r: recurrent active ulcer) |

Each clinical class is followed by a subscript **S** (symptomatic) or **A** (asymptomatic). A patient is classified by the most advanced sign present, but in the full (advanced) CEAP all classes present are listed, for example C2,3,4a,S.

| Component | Categories |
|---|---|
| Etiology | Ep primary; Es secondary (Esi intravenous, for example post-thrombotic; Ese extravenous, for example extrinsic compression); Ec congenital; En no cause identified |
| Anatomy | As superficial; Ad deep; Ap perforator; An no venous location identified (2020 revision lists named segments such as GSVa, SSV, AASV, CFV, FV, PopV, IVC) |
| Pathophysiology | Pr reflux; Po obstruction; Pr,o reflux and obstruction; Pn none identified |

A typical report for a woman with symptomatic GSV reflux, ankle oedema and pigmentation would read **C2,3,4a,S Ep As Pr** (in the 2020 version the incompetent segments are named, for example As,Pr GSVa).

CEAP is descriptive and changes slowly; it is not designed to measure change after treatment. For that purpose severity scores and quality-of-life instruments are used.`,
      subsections: [
        {
          title: `Severity and quality-of-life scores`,
          content: `| Instrument | Content | Use |
|---|---|---|
| Venous Clinical Severity Score (VCSS) | Ten attributes (pain, varicose veins, oedema, pigmentation, inflammation, induration, number of ulcers, ulcer duration, ulcer size, compression use), each scored 0–3; maximum 30 | Measures change after treatment; complements CEAP |
| Villalta scale | Five symptoms and six signs scored 0–3; a score of 5 or more indicates post-thrombotic syndrome, 15 or more or any ulcer indicates severe disease | Diagnosis and grading of post-thrombotic syndrome |
| Aberdeen Varicose Vein Questionnaire (AVVQ) | Disease-specific quality of life | Trials of varicose vein treatment |
| CIVIQ and VEINES-QOL | Disease-specific quality of life | Trials and audit |

For the fellowship candidate, remember that **CEAP classifies, VCSS grades severity and responds to change, and Villalta is specific to post-thrombotic syndrome**.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `A good venous assessment answers five questions. Is the problem venous? Is it superficial, deep or both? Is there arterial disease that limits compression or surgery? Are there complications (thrombophlebitis, bleeding, ulceration)? What does the patient want from treatment?`,
      subsections: [
        {
          title: `History`,
          content: `Ask about the duration and evolution of the veins and symptoms, the pattern of symptoms through the day, swelling, itching, skin changes, previous ulceration and how long ulcers took to heal, episodes of superficial thrombophlebitis and bleeding. Take a careful **thrombotic history**: previous deep vein thrombosis or pulmonary embolism, leg fractures or prolonged immobilisation, pregnancies and the puerperium, oral contraceptive or hormone therapy, malignancy and known thrombophilia. Previous varicose vein treatment, and what was done, is essential in recurrent disease.

Ask about **arterial symptoms** (claudication, rest pain), diabetes, smoking, renal disease, heart failure and medications that cause oedema, such as calcium channel blockers (amlodipine and nifedipine are frequent culprits). Record occupation, mobility, weight and ankle stiffness. In women ask about vulval or perineal varices and pelvic pain, which suggest pelvic venous reflux. Finally, establish the patient's expectations: cosmetic concern, symptom relief or the prevention of ulceration lead to different recommendations.`,
        },
        {
          title: `Examination`,
          content: `Examine both legs from the groin to the toes with the patient **standing**, in a warm room with good light, and then lying. Look for:

- The distribution of varicosities: medial thigh and leg suggests GSV disease; posterior calf suggests SSV disease; varicosities on the lateral thigh in a young patient raise the possibility of a congenital lateral venous anomaly.
- A **saphena varix**: a soft swelling in the groin, below and lateral to the pubic tubercle, which empties on lying, has a cough impulse and a palpable thrill when the patient coughs. It is easily confused with a femoral hernia.
- Ankle oedema, corona phlebectatica, pigmentation, eczema, lipodermatosclerosis, atrophie blanche, healed ulcer scars and active ulcers. Measure and photograph ulcers.
- Signs of post-thrombotic disease: suprapubic or abdominal wall collateral veins suggest iliac or caval obstruction.
- Ankle range of movement and gait.
- Peripheral pulses, and the **ankle–brachial pressure index (ABPI)** with a hand-held Doppler, which is mandatory before compression in any patient with skin changes or ulceration.

On palpation, tender, firm cords indicate thrombophlebitis. A hand-held Doppler at the SFJ and SPJ, listening for a prolonged reflux signal after calf squeeze or Valsalva, gives a quick bedside indication of junctional reflux but does not replace duplex.`,
        },
        {
          title: `Classical bedside tests`,
          content: `The tourniquet tests remain popular in examinations, although duplex has replaced them in practice. They are inaccurate and should never be used alone to plan surgery.

| Test | Method | Interpretation |
|---|---|---|
| Tap (Chevrier) test | Tap a distal varicosity while feeling at the SFJ, or vice versa | A transmitted impulse downwards suggests incompetent valves in the intervening column |
| Trendelenburg test | Elevate the leg to empty the veins, press on the SFJ, then ask the patient to stand | Rapid filling on release of pressure indicates SFJ incompetence; filling while pressure is maintained indicates reflux below the SFJ |
| Tourniquet test | As above with a tourniquet, repeated at different levels | Locates the level of the incompetent point by finding where the tourniquet controls filling |
| Perthes test | Tourniquet applied with veins filled; patient walks or tiptoes | Veins that empty suggest a patent deep system and competent perforators; veins that become more prominent with pain suggest deep obstruction |

In an examination, describe the tests correctly, then state that you would confirm the findings with duplex ultrasound, which is the investigation of choice.`,
        },
      ],
    },
    {
      title: `Investigations`,
      content: `**Colour duplex ultrasound** is the investigation of choice for every patient being considered for intervention, for all patients with C3–C6 disease, and for all with recurrent varicose veins or suspected deep venous disease. Major guidelines (NICE CG168, ESVS 2022 and SVS/AVF) agree on this. It combines B-mode imaging, which shows the anatomy, wall thickening and thrombus, with Doppler flow analysis, which shows the direction and timing of flow.

The examination is performed with the patient **standing** (or in steep reverse Trendelenburg position), with the leg under examination relaxed and the weight on the opposite leg. Reflux is provoked by manual compression of the calf and sudden release, by a Valsalva manoeuvre at the groin, or by automatic cuff deflation.

| Vein segment | Reflux duration considered pathological |
|---|---|
| Superficial veins (GSV, SSV, tributaries) | More than 0.5 seconds |
| Deep femoral (profunda), tibial and muscular calf veins | More than 0.5 seconds |
| Common femoral, femoral and popliteal veins | More than 1 second |
| Perforating veins | More than 0.35 seconds (0.5 seconds in some guidelines) |

These cut-offs come largely from the work of Labropoulos and colleagues and are adopted, with minor variations, by the SVS/AVF and ESVS guidelines. A **pathological perforator** is usually defined as one with outward flow of 0.5 seconds or more and a diameter of 3.5 mm or more, lying beneath a healed or open venous ulcer (C5–C6).

A good report will describe for each leg: the competence and diameter of the SFJ and SPJ; the extent of reflux in the GSV, SSV and accessory veins, with diameters; the main refluxing tributaries; incompetent perforators; deep vein patency and reflux, with any signs of old thrombosis (wall thickening, synechiae, reduced compressibility); and the anatomical suitability of each trunk for endovenous treatment (tortuosity, depth below the skin, aneurysmal segments, previous thrombophlebitis).`,
      subsections: [
        {
          title: `Imaging of the iliac veins and IVC`,
          content: `Duplex of the iliac veins is limited by bowel gas and body habitus. When proximal obstruction is suspected (unilateral limb swelling with suprapubic collaterals, previous iliofemoral thrombosis, venous claudication, a continuous non-phasic common femoral signal on duplex), cross-sectional venography is needed.

- **CT venography**: widely available, shows the iliac veins and IVC, compression by the right common iliac artery (May–Thurner or iliac vein compression syndrome), pelvic masses and collaterals.
- **MR venography**: avoids radiation and iodinated contrast; useful in young patients and for pelvic venous disorders.
- **Ascending and descending contrast venography**: now used mainly at the time of intervention.
- **Intravascular ultrasound (IVUS)**: the most accurate method for measuring the degree of iliac vein stenosis and for sizing stents, but available only in specialist centres.`,
        },
        {
          title: `Other investigations`,
          content: `Investigations are guided by the clinical picture rather than ordered routinely.

- **ABPI**: essential before compression; an ABPI below about 0.8 indicates significant arterial disease, and a value above about 1.3 suggests calcified incompressible arteries (common in diabetes and chronic kidney disease), which makes the ABPI unreliable. Toe pressures or arterial duplex are then needed.
- **Full blood count, blood glucose or HbA1c, renal function, albumin**: for ulcer patients, to identify anaemia, diabetes and malnutrition that delay healing.
- **Haemoglobin electrophoresis**: for any young Nigerian patient with a leg ulcer, because sickle cell ulcers can mimic venous ulcers.
- **Thrombophilia screen**: only when it would change management, for example unprovoked or recurrent thrombosis in a young patient; not routinely.
- **Wound swab**: only when there are clinical signs of infection; all chronic ulcers are colonised.
- **Biopsy of the ulcer edge**: for any ulcer with an atypical appearance, rolled or everted edges, exuberant granulation, or failure to heal after 12 weeks of good treatment, to exclude squamous cell carcinoma (Marjolin's ulcer), basal cell carcinoma or vasculitis.`,
        },
      ],
    },
    {
      title: `Differential Diagnosis`,
      content: `Two clinical problems generate the important differential diagnoses: the swollen leg and the leg ulcer.

| Cause of leg swelling | Distinguishing features |
|---|---|
| Chronic venous insufficiency | Pitting ankle oedema worse at the end of the day, varicose veins, skin changes, relieved by elevation |
| Deep vein thrombosis | Acute onset, calf pain and tenderness, often unilateral; duplex confirms |
| Lymphoedema | Involves the foot and toes (squared toes, positive Stemmer sign), firm non-pitting in later stages; in our setting, consider podoconiosis and filariasis |
| Lipoedema | Bilateral, symmetrical fat deposition in women, sparing the feet; tender, bruises easily |
| Cardiac, renal and hepatic oedema | Bilateral, with systemic features and abnormal investigations |
| Drug-induced oedema | Calcium channel blockers, steroids, NSAIDs |
| Hypoproteinaemia | Malnutrition, nephrotic syndrome, protein-losing enteropathy |
| Baker's cyst rupture, muscle injury | Acute calf pain after activity; ultrasound distinguishes from DVT |

| Type of leg ulcer | Typical site | Typical appearance and associated features |
|---|---|---|
| Venous | Gaiter area, medial malleolus | Shallow, sloping edges, granulating base, heavy exudate, surrounding pigmentation and lipodermatosclerosis; pulses present |
| Arterial | Toes, heel, lateral malleolus, pressure points | Punched out, deep, pale base, painful especially at night; absent pulses, low ABPI |
| Neuropathic (diabetic) | Plantar surface, metatarsal heads | Callus around a painless ulcer; reduced sensation |
| Sickle cell | Malleoli, often bilateral, young patient | Painful, slow to heal, recurrent; positive haemoglobin electrophoresis |
| Tropical (phagedenic) | Lower third of leg | Rapidly progressive in malnourished young people, foul smelling |
| Buruli ulcer | Any limb site | Painless nodule progressing to ulcer with deeply undermined edges; endemic areas |
| Malignant (Marjolin's, SCC, BCC) | Old scar or long-standing ulcer | Raised, rolled or everted edge, exuberant tissue, bleeding; biopsy |
| Vasculitic and pyoderma gangrenosum | Any site | Purple undermined edge, multiple ulcers, systemic disease |

Many leg ulcers are of **mixed aetiology**. The commonest error is to treat an ulcer as venous because the patient has varicose veins, without measuring the ABPI.`,
    },
    {
      title: `Conservative Management`,
      content: `Every patient needs explanation and advice, whether or not intervention is planned. Varicose veins are not dangerous in themselves, and a patient who is told this is often relieved. Conservative management aims to relieve symptoms, slow progression and prevent complications.

- **Weight reduction** in obese patients; obesity worsens symptoms, oedema and ulcer healing and increases the risk of treatment complications.
- **Regular walking and calf exercises**, and active ankle movement; physiotherapy for ankle stiffness.
- **Leg elevation** above heart level for periods during the day and at night when oedema is present.
- **Avoidance of prolonged standing** where possible, or frequent movement of the calves when standing is unavoidable.
- **Skin care**: emollients for dry skin, topical steroids for venous eczema (with avoidance of sensitising agents such as lanolin and topical antibiotics, to which contact sensitivity is common in ulcer patients).
- **Advice on bleeding**: lie down, elevate the leg and press firmly on the bleeding point.`,
      subsections: [
        {
          title: `Compression therapy`,
          content: `Graduated compression stockings exert the highest pressure at the ankle and less proximally. They reduce vein diameter, improve valve coaptation, improve the calf muscle pump, reduce oedema and reduce inflammatory mediators in the tissues. Classes are defined differently in different countries, which causes confusion.

| Standard | Class 1 | Class 2 | Class 3 |
|---|---|---|---|
| British Standard (BS 6612) | 14–17 mmHg | 18–24 mmHg | 25–35 mmHg |
| European (RAL-GZ 387) | 18–21 mmHg | 23–32 mmHg | 34–46 mmHg |

Practical points:

- Below-knee stockings are adequate for most patients and are better tolerated than thigh-length stockings.
- Stockings should be measured and fitted in the morning, put on before getting out of bed, and replaced every 3–6 months as they lose elasticity.
- Adherence is the main problem, especially in a hot climate and in elderly or arthritic patients who cannot pull them on. Applicators, zip stockings, lighter compression and adjustable velcro wraps help.
- Compression stockings **relieve symptoms but do not cure** reflux. NICE CG168 recommends that stockings should not be offered as treatment for symptomatic varicose veins unless interventional treatment is unsuitable, but compression remains essential for patients with skin changes and ulcers, and after healing to prevent recurrence.
- **Contraindications** include significant peripheral arterial disease, severe peripheral neuropathy, massive leg oedema from uncontrolled heart failure, fragile skin and allergy to the material.`,
        },
        {
          title: `Venoactive drugs`,
          content: `Several oral drugs are marketed for chronic venous disease. Their use is widespread in Europe and in Nigeria, but regulatory acceptance differs between countries.

- **Micronised purified flavonoid fraction (MPFF; diosmin with hesperidin)**, 1000 mg daily orally (usually 500 mg twice daily or 1000 mg once daily), reduces symptoms and oedema and, in meta-analyses, modestly improves ulcer healing when added to compression. The ESVS 2022 guideline suggests considering venoactive drugs for symptoms and oedema of chronic venous disease; NICE CG168 does not include them, and they are not licensed for this use in the United Kingdom.
- **Pentoxifylline**, 400 mg three times daily orally, improves venous ulcer healing as an adjunct to compression in a Cochrane review; gastrointestinal side effects are common.
- **Aspirin** has been tested for ulcer healing in trials with conflicting results and is not routinely recommended for this purpose.
- **Diuretics** reduce oedema only temporarily and do not treat venous hypertension; they have no role in uncomplicated CVI.

None of these drugs replaces compression or correction of reflux.`,
        },
      ],
    },
    {
      title: `Interventional Treatment`,
      content: `The indications for intervention are symptomatic varicose veins with demonstrated superficial reflux, skin changes (C4) or ulceration (C5–C6), superficial vein thrombosis in a refluxing trunk, and bleeding from a varicosity. Purely cosmetic C1 disease is treated, if at all, with sclerotherapy. NICE CG168 (2013) recommends that patients with these indications are referred to a vascular service and offered, in order: **endothermal ablation**, then **ultrasound-guided foam sclerotherapy** if endothermal ablation is unsuitable, then **open surgery** if neither is suitable. The ESVS 2022 guideline gives similar priority to endovenous thermal ablation for GSV and SSV incompetence, with non-thermal methods as alternatives.

Before any procedure, the patient should have a recent duplex scan, the junction and refluxing trunks should be marked, and contraindications should be considered: acute deep vein thrombosis, significant arterial disease, pregnancy, immobility and, for foam, a known symptomatic right-to-left cardiac shunt.

A practical sequence for choosing treatment:

1. Confirm that the symptoms and signs are venous and record the CEAP class and ABPI.
2. Obtain duplex: identify every refluxing junction, trunk, accessory vein and perforator, and check the deep veins for reflux, obstruction or old thrombus.
3. If the deep system is obstructed (post-thrombotic or iliac compression), treat or refer for deep venous assessment before or alongside superficial treatment.
4. For a straight saphenous trunk with reflux, offer endothermal ablation where available; use non-thermal methods or foam where heat is undesirable or the trunk is tortuous; use open surgery where these are unavailable or unsuitable.
5. Deal with refluxing tributaries by phlebectomy or foam, at the same sitting or later.
6. Reserve perforator treatment for pathological perforators in C5–C6 disease after superficial reflux has been corrected.
7. Continue compression where skin changes or ulceration are present, and arrange follow-up.`,
      subsections: [
        {
          title: `Endothermal ablation`,
          content: `**Radiofrequency ablation (RFA)** and **endovenous laser ablation (EVLA)** both destroy the vein wall by heat, producing fibrosis and permanent occlusion. The procedure is performed under local anaesthesia as a day case:

1. The vein is punctured under ultrasound guidance, usually at or just below the knee for the GSV, or in the mid-calf for the SSV.
2. A sheath is inserted and the catheter or laser fibre is advanced to a point about 2 cm below the SFJ, or just below the point where the SSV dives into the popliteal fossa.
3. **Tumescent anaesthesia** (a large volume of dilute lidocaine solution) is injected along the vein within the saphenous compartment under ultrasound guidance. It provides anaesthesia, compresses the vein onto the device, and creates a heat sink that protects the skin and nearby nerves.
4. The vein is treated segment by segment (RFA) or by continuous pullback (EVLA) at a defined energy.
5. Tributaries are treated at the same time by phlebectomy or foam, or later if needed.
6. A compression stocking or bandage is applied and the patient walks immediately.

Occlusion rates at one year are above 90% in most series. In the CLASS trial (Brittenden and colleagues, 2014) quality of life after laser ablation, foam and surgery was broadly similar at 6 months, with fewer complications after laser ablation, and long-term follow-up has favoured the endothermal and surgical arms over foam for durability. Compared with surgery, endothermal ablation gives less pain, quicker return to work and avoids a groin wound, which reduces neovascularisation at the junction.`,
        },
        {
          title: `Non-thermal non-tumescent techniques`,
          content: `These avoid tumescent anaesthesia and the risk of thermal nerve injury, which is attractive below the knee and for the SSV.

- **Cyanoacrylate glue closure**: medical adhesive is delivered along the vein, which is compressed by the ultrasound probe. Compression stockings may not be required. Phlebitis-like reactions and hypersensitivity can occur.
- **Mechanochemical ablation (MOCA)**: a rotating wire damages the endothelium while a liquid sclerosant is infused. Occlusion rates are slightly lower than with thermal ablation in some trials.

Cost is the main barrier to these methods in Nigeria.`,
        },
        {
          title: `Sclerotherapy`,
          content: `Sclerotherapy injects a detergent sclerosant (**sodium tetradecyl sulphate** or **polidocanol**) into the vein. The sclerosant destroys the endothelium, the vein goes into spasm, thromboses and is eventually replaced by a fibrous cord.

- **Liquid sclerotherapy** is used for telangiectasia and reticular veins, with low concentrations.
- **Foam sclerotherapy** mixes the sclerosant with air or a physiological gas, classically by the **Tessari method** (two syringes and a three-way tap, typically one part liquid to four parts gas). Foam displaces blood, stays in contact with the wall for longer and is visible on ultrasound, which allows treatment of saphenous trunks and tributaries under ultrasound guidance (**ultrasound-guided foam sclerotherapy, UGFS**).
- European consensus recommends limiting foam to about 10 mL per session.
- Side effects: pigmentation along the treated vein, matting (new fine telangiectasia), thrombophlebitis, skin necrosis from extravasation or intra-arterial injection, transient visual disturbance and migraine-like headache; rarely deep vein thrombosis and stroke in patients with a patent foramen ovale.
- Contraindications: known allergy, acute deep vein thrombosis or pulmonary embolism, known symptomatic right-to-left shunt, immobility and pregnancy.

UGFS is cheap, quick and needs little equipment beyond an ultrasound machine, which makes it particularly useful in resource-limited settings, for recurrent veins, tortuous tributaries and elderly patients with ulcers. Its disadvantage is a higher rate of recanalisation, which may need repeat treatment.`,
        },
        {
          title: `Open surgery`,
          content: `Open surgery remains appropriate where endovenous techniques are unavailable, for very large or superficial trunks unsuitable for ablation, and in some cases of recurrence. The classical operation for GSV reflux has four elements:

1. **Groin incision** in the skin crease, directly over the SFJ marked on ultrasound.
2. **Flush ligation of the GSV at the junction** with the common femoral vein, after positively identifying the junction and the common femoral vein above and below it, so that the femoral vein is not mistaken for the saphenous vein.
3. **Ligation and division of all junctional tributaries** beyond their secondary branches.
4. **Stripping of the GSV to just below the knee** with an inverting or pin stripper, which reduces recurrence compared with ligation alone; stripping to the ankle is avoided because of the risk of saphenous nerve injury.

This is combined with **multiple stab avulsions (ambulatory phlebectomy)** of marked tributaries through small incisions. For the SSV, the SPJ is approached through a transverse popliteal incision after duplex marking, and the SSV is ligated at or near the junction, taking care to protect the common peroneal and tibial nerves; stripping of the SSV is usually avoided or limited because of the risk of sural nerve injury.

Alternative strategies based on preserving the saphenous trunk, such as **CHIVA** (haemodynamic correction by selective ligations) and **ASVAL** (ablation of tributaries alone, relying on the trunk to recover), have their advocates and a growing evidence base, but require detailed duplex mapping and experience.`,
        },
        {
          title: `Perforator and deep venous interventions`,
          content: `**Perforating veins.** Most incompetent perforators in primary disease become competent again once the superficial reflux is corrected, so isolated perforator treatment is rarely needed in C2 disease. Treatment of pathological perforators (outward flow, diameter at least 3.5 mm, beneath a healed or open ulcer) is suggested by the SVS/AVF guideline for patients with C5–C6 disease. Options are ultrasound-guided foam, endovenous thermal ablation of the perforator, or **subfascial endoscopic perforator surgery (SEPS)**. The old open Linton procedure, with a long medial incision through diseased skin, has been abandoned because of poor wound healing.

**Deep venous obstruction.** Iliac vein obstruction, whether post-thrombotic or due to non-thrombotic compression (May–Thurner), is increasingly treated in specialist centres by **venoplasty and stenting** with dedicated venous stents, guided by venography and IVUS. Selected patients with severe symptoms, venous claudication or recalcitrant ulcers benefit. Post-thrombotic stents need anticoagulation and surveillance.

**Deep venous reflux.** Valve repair (internal or external valvuloplasty), valve transposition and valve transplantation are performed in a few specialist centres for primary or post-thrombotic deep reflux that persists after superficial treatment. Evidence is limited to case series.

**Prevention of post-thrombotic syndrome.** Prompt, adequate anticoagulation of deep vein thrombosis is the main preventive measure. The SOX trial (Kahn and colleagues, 2014) found that routine elastic stockings after proximal DVT did not prevent post-thrombotic syndrome, so stockings are now used for symptom relief rather than prevention. Catheter-directed thrombolysis for acute iliofemoral DVT may reduce the severity of post-thrombotic syndrome in selected young patients with low bleeding risk, but trial results have been mixed: CaVenT showed a modest reduction in post-thrombotic syndrome, while ATTRACT showed no reduction in its overall incidence, fewer moderate-to-severe cases, and more major bleeding. It is not routine.`,
        },
      ],
    },
    {
      title: `Management of the Venous Leg Ulcer`,
      content: `A venous ulcer is a chronic wound on the leg, in a patient with venous disease, that has not healed within about two weeks (definitions vary; some use four to six weeks). The principles of management are: confirm the diagnosis and exclude arterial disease, treat the venous hypertension with compression, prepare the wound bed, correct superficial reflux, treat associated problems and prevent recurrence.

| Step | Action |
|---|---|
| Assess | History, examination, ABPI, duplex, bloods, biopsy if atypical |
| Compress | Multilayer bandaging or two-layer ulcer stocking systems aiming for about 40 mmHg at the ankle, if ABPI permits |
| Wound care | Cleanse with water or saline, debride slough, simple non-adherent dressings, manage exudate and the surrounding skin |
| Correct reflux | Early endovenous ablation of superficial reflux (EVRA) |
| Treat contributors | Weight, nutrition, diabetes, anaemia, ankle mobility, oedema-inducing drugs |
| Prevent recurrence | Lifelong compression stockings, treatment of reflux, skin care, surveillance |`,
      subsections: [
        {
          title: `Compression for ulcers`,
          content: `Sustained high compression is the single most effective treatment for venous ulcers. Systematic reviews show that compression heals more ulcers than no compression, and that multi-component systems with an elastic layer are more effective than single-component systems.

- **Four-layer bandage**: orthopaedic wool, crepe, an elastic bandage and a cohesive outer layer; applied from the toes to just below the knee with a 50% overlap, the wool padding the bony prominences and reshaping the limb so that pressure is graduated. Changed weekly, or more often when exudate is heavy.
- **Short-stretch (inelastic) bandages**: give low resting and high working pressure, which suits patients who are mobile; less comfortable at rest for some.
- **Two-layer ulcer stockings**: an understocking worn day and night with an overstocking added during the day; easier for patients to manage at home.
- **Adjustable compression wraps**: velcro systems that the patient can adjust.

**Arterial safety rules** (adapted from SIGN 120 and wound-care guidelines): with an ABPI of 0.8 or above, full compression is safe; between about 0.5 and 0.8, reduced compression may be used under specialist supervision; below 0.5, compression is contraindicated and a vascular opinion is needed. Patients with diabetes may have falsely high readings. Compression must be applied by a trained person: badly applied bandages cause pressure necrosis over the tibia and the malleoli.`,
        },
        {
          title: `Correcting superficial reflux`,
          content: `Two landmark trials changed practice.

- **ESCHAR** (Barwell and colleagues, Lancet 2004): patients with chronic venous ulcers and superficial reflux, with or without segmental deep reflux, were randomised to compression alone or compression plus superficial venous surgery. Surgery did not speed healing but reduced 12-month ulcer recurrence substantially, and the benefit persisted at 3 years.
- **EVRA** (Gohel and colleagues, NEJM 2018): patients with venous ulcers and superficial reflux were randomised to compression with **early endovenous ablation** within two weeks of randomisation, or compression with ablation deferred until healing. Early ablation **shortened the time to ulcer healing** and increased ulcer-free time, and was cost-effective.

The practical message is that every patient with a venous ulcer should have duplex ultrasound early, and superficial reflux should be treated early rather than after months of bandaging. Deep reflux alone is not a contraindication to superficial treatment.`,
        },
        {
          title: `Wound bed and skin care`,
          content: `- **Cleansing**: tap water or saline is adequate. Antiseptics are reserved for heavily colonised wounds.
- **Debridement**: sharp debridement of slough at the bedside, or autolytic debridement with hydrogels; avoid aggressive debridement where arterial supply is doubtful.
- **Dressings**: no dressing type has been shown to be superior under compression. Simple, non-adherent, low-cost dressings are appropriate, with absorbent dressings for heavy exudate. Silver and honey dressings have a limited place for short periods in clinically colonised wounds.
- **Infection**: treat only clinical infection (spreading cellulitis, increasing pain, fever) with systemic antibiotics guided by culture; topical antibiotics should be avoided because of sensitisation and resistance.
- **Surrounding skin**: emollients, a barrier for macerated skin, short courses of topical steroid for venous eczema.
- **Skin grafting**: split-thickness skin grafts or pinch grafts may speed healing of large clean ulcers, but recurrence is high unless the venous hypertension is corrected and compression continued.
- **Pain**: venous ulcers can be painful, especially in atrophie blanche; adequate analgesia improves adherence to compression.`,
        },
        {
          title: `Preventing recurrence`,
          content: `Recurrence is the rule rather than the exception after healing if nothing changes. Recurrence is reduced by correcting superficial reflux (ESCHAR), by lifelong compression stockings of the highest class the patient will wear, by weight loss and exercise, and by follow-up that allows early treatment of a new breakdown. Teach patients to report skin itching, redness or a small breach immediately rather than waiting for a large ulcer. Biopsy any ulcer that changes character after years of chronicity.`,
        },
      ],
    },
    {
      title: `Complications of Varicose Veins and Their Treatment`,
      content: `Complications arise from the disease itself and from its treatment. Both are favourite examination topics.`,
      subsections: [
        {
          title: `Complications of the disease`,
          content: `- **Bleeding**: a thin-walled varicosity or a "blue bleb" over the ankle may rupture after minor trauma or spontaneously, often at night or in the bath. Bleeding can be torrential and has caused deaths, particularly in elderly people living alone. Management is to lie the patient down, elevate the leg well above the heart and apply direct pressure; a suture or a compression dressing usually controls it, and the underlying reflux should then be treated (foam sclerotherapy of the bleeding vein is quick and effective).
- **Superficial vein thrombosis (thrombophlebitis)**: a tender, red, firm cord along a varicosity. Duplex is needed to measure its extent and its distance from the junction and to exclude co-existing DVT, which is found in a significant minority. Isolated short segments of tributary thrombosis can be treated with NSAIDs and compression. For thrombosis of at least 5 cm length in a trunk, the CALISTO trial (Decousus and colleagues, NEJM 2010) supports **fondaparinux 2.5 mg subcutaneously once daily for 45 days**. Thrombosis within 3 cm of the SFJ is usually treated as DVT with therapeutic anticoagulation. Antibiotics have no role unless there is true infection.
- **Deep vein thrombosis and pulmonary embolism**.
- **Chronic venous insufficiency**: oedema, eczema, pigmentation, lipodermatosclerosis and ulceration.
- **Marjolin's ulcer**: squamous cell carcinoma arising in a long-standing ulcer.
- **Equinus deformity and ankle stiffness** from pain and fibrosis, which further weakens the calf pump.`,
        },
        {
          title: `Complications of treatment`,
          content: `| Complication | Most associated with | Prevention and management |
|---|---|---|
| Saphenous nerve injury (numbness of medial leg and foot) | GSV stripping or ablation below the knee | Strip or ablate GSV only to just below the knee; tumescent anaesthesia |
| Sural nerve injury | SSV stripping or ablation | Avoid stripping SSV; ablate only the upper calf segment |
| Common peroneal nerve injury (foot drop) | SPJ surgery | Duplex marking, careful dissection, avoid blind ligation |
| Femoral vein or artery injury | Groin surgery | Positive identification of SFJ and femoral vein before ligation; repair by a vascular surgeon |
| Endothermal heat-induced thrombosis (EHIT) | RFA, EVLA | Catheter tip 2 cm from junction; duplex at 1–2 weeks in many centres; anticoagulate if thrombus extends well into the deep vein |
| Deep vein thrombosis and pulmonary embolism | All procedures | Risk assessment; early mobilisation; pharmacological prophylaxis for higher-risk patients |
| Skin burns, pigmentation, thrombophlebitis | Ablation, foam | Adequate tumescence; drain trapped thrombus from tender lumps |
| Visual disturbance, headache, rarely stroke | Foam sclerotherapy | Limit volume; avoid in known symptomatic right-to-left shunt |
| Haematoma, infection, lymphocele, lymphatic leak | Open groin surgery | Haemostasis, careful dissection |
| Recurrence | All methods | Accurate duplex mapping, treatment of accessory veins, surveillance |`,
        },
        {
          title: `Recurrent varicose veins`,
          content: `Recurrence after treatment is common, with a substantial proportion of patients having new or recurrent varicose veins at 5 years after any method. The REVAS (recurrent varices after surgery) consensus describes the causes: **tactical errors** (wrong diagnosis or incomplete operation, such as missing an anterior accessory vein or a duplicated GSV), **technical failures** (ligating a tributary instead of the junction, leaving a stump with tributaries), **neovascularisation** (new tortuous vessels growing across the ligated groin), and **disease progression** in previously normal veins. Recurrent veins should always be assessed with duplex. Re-operation in a scarred groin carries higher risks of nerve, lymphatic and femoral vein injury, so endovenous ablation of residual trunks and foam sclerotherapy of neovascular tangles are usually preferred.`,
        },
        {
          title: `Natural history and prognosis`,
          content: `Chronic venous disease is usually slowly progressive. Long-term follow-up of population cohorts, notably the Bonn Vein Study, has shown that a meaningful minority of people with simple varicose veins progress to oedema or skin changes over several years, while many never progress at all. Progression is more likely with obesity, previous deep vein thrombosis, combined superficial and deep reflux, and established skin changes. Varicose veins alone do not shorten life, and the main threats are ulceration, bleeding and thrombosis.

Once skin changes appear, the skin does not return to normal, although pigmentation fades and induration softens when venous hypertension is corrected and compression is maintained. With good multilayer compression and correction of superficial reflux, most venous ulcers heal within six months; large, long-standing ulcers, post-thrombotic deep disease, obesity, poor mobility and arterial insufficiency predict slow healing. Without continued compression and treatment of reflux, recurrence after healing is frequent. Post-thrombotic ulcers with deep obstruction have the worst outlook and are the group most likely to benefit from specialist deep venous assessment.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Venous disease presents distinctive problems in pregnancy, in children and in the elderly.`,
      subsections: [
        {
          title: `Pregnancy and pelvic venous disorders`,
          content: `Pregnancy is a major risk factor for new and worsening varicose veins because of progesterone-mediated venous dilatation, increased blood volume and compression of the iliac veins and IVC by the uterus. Vulval and perineal varices appear and usually regress after delivery. Management during pregnancy is conservative: compression stockings, elevation, avoidance of prolonged standing and lying on the left side. Interventions are deferred until several months after delivery, when many veins will have regressed and the true residual disease can be assessed. Sclerotherapy and endovenous treatment are avoided during pregnancy and generally during breastfeeding.

Pregnancy and the puerperium also carry an increased risk of venous thromboembolism, and varicose veins are among the risk factors listed in the RCOG green-top guideline on thromboprophylaxis. A pregnant woman with thrombophlebitis needs duplex to exclude DVT.

**Pelvic venous disorders** (formerly pelvic congestion syndrome) result from reflux in the ovarian or internal iliac veins and may cause chronic pelvic pain and vulval, perineal or posterior thigh varicosities that recur after leg treatment. They are investigated with transvaginal duplex and cross-sectional venography and treated, when needed, by embolisation of the refluxing pelvic veins.`,
        },
        {
          title: `Children and congenital venous disease`,
          content: `Varicose veins in a child or adolescent should always raise suspicion of a congenital cause. The **Klippel–Trénaunay syndrome** consists of a capillary malformation (port-wine stain), venous malformations or varicosities (often a persistent lateral marginal or embryonic vein on the lateral thigh and leg) and overgrowth of the limb. The deep veins may be hypoplastic or even absent, so removing the superficial veins can cause severe venous hypertension. Children with abnormal veins need full imaging of the deep system (duplex and MR venography) and management in a multidisciplinary vascular anomalies setting. Compression is the mainstay; selected superficial veins may be treated once the deep system is proved adequate. **Parkes Weber syndrome**, which includes arteriovenous fistulae, must be distinguished because its treatment is different.`,
        },
        {
          title: `The elderly patient`,
          content: `Elderly patients have the highest prevalence of skin changes and ulcers. They often have co-existing arterial disease, diabetes, heart failure, arthritis and limited mobility, so ABPI measurement, attention to ankle mobility and realistic goals are essential. Local anaesthetic endovenous techniques and foam sclerotherapy allow correction of reflux in patients unfit for general anaesthesia. Application of stockings is a major practical problem; adjustable wraps or a family carer trained to apply bandages are often the solution. Bleeding from varicose veins is most dangerous in the frail elderly person living alone, and such patients and their families should be taught first aid.`,
        },
      ],
    },
    {
      title: `Practice in Resource-limited Settings`,
      content: `In Nigeria and much of West Africa the main problems in venous disease are late presentation, a broad differential diagnosis for leg ulcers, limited access to duplex ultrasound and endovenous equipment, cost of treatment and compression materials paid out of pocket, a hot climate that discourages stockings, and the use of traditional remedies, caustic herbal applications and repeated courses of antibiotics on chronic ulcers before patients reach a surgeon.

A practical approach for a district or teaching hospital:

1. **Make the diagnosis clinically, then confirm.** A careful history, examination and hand-held Doppler can identify most cases of junctional reflux; obtain duplex before any intervention, and certainly before surgery for recurrent disease or when post-thrombotic disease is suspected. A general radiologist can be trained to answer the key questions: is the SFJ or SPJ incompetent, how far does reflux extend, and are the deep veins patent?
2. **Never compress without an ABPI.** A hand-held Doppler and a blood pressure cuff cost little and prevent amputations caused by bandaging ischaemic legs.
3. **Exclude the mimics.** Check haemoglobin genotype, blood glucose and HIV status where indicated; biopsy chronic or atypical ulcers to exclude malignancy; consider Buruli ulcer in endemic areas.
4. **Use simple, effective compression.** Locally available crepe bandages are short-stretch and lose tension quickly; a multilayer system using cotton wool padding, crepe and a cohesive or elastic layer, applied by trained nurses and changed weekly, can achieve good healing rates. Teach the family to reapply bandages.
5. **Correct reflux with the available method.** Open high ligation, stripping to the knee and phlebectomy under spinal or local anaesthesia remain effective and affordable. Ultrasound-guided foam sclerotherapy needs only an ultrasound machine, syringes, a three-way tap and sclerosant, and is an excellent option for elderly patients and recurrent veins.
6. **Graft clean ulcers.** Split-thickness skin grafting of large clean venous ulcers shortens hospital stay, but must be followed by compression.
7. **Prevent recurrence and educate.** Weight control, calf exercise, skin care, early return when skin breaks down, and avoidance of caustic traditional applications.

Audit of outcomes, such as healing at 12 and 24 weeks and recurrence at one year, is achievable in any unit and is the best way to show that a local service is working.`,
    },
  ],

  keyPoints: [
    `Varicose veins are dilated subcutaneous veins 3 mm or more in diameter in the upright position; chronic venous insufficiency refers to C3–C6 disease (oedema, skin changes, ulcers).`,
    `The core mechanism of chronic venous disease is ambulatory venous hypertension from reflux, obstruction or calf muscle pump failure.`,
    `Primary disease starts in a weakened vein wall and spreads in several directions; post-thrombotic disease combines deep reflux and obstruction and causes the most severe CVI.`,
    `Venous hypertension leads to endothelial activation, leucocyte trapping and chronic inflammation, causing pigmentation, lipodermatosclerosis, atrophie blanche and ulceration in the gaiter area.`,
    `The 2020 CEAP revision added C4c (corona phlebectatica) and the "r" modifier for recurrent varicose veins (C2r) and recurrent active ulcers (C6r).`,
    `Duplex ultrasound performed standing is the investigation of choice; reflux over 0.5 s in superficial veins and over 1 s in the femoral and popliteal veins is pathological.`,
    `Measure the ABPI before any compression: full compression is safe at 0.8 or above, reduced compression only under supervision between 0.5 and 0.8, and none below 0.5.`,
    `Endothermal ablation is first-line for truncal reflux where available, followed by ultrasound-guided foam sclerotherapy and then open surgery (NICE CG168).`,
    `Open GSV surgery means flush ligation at the SFJ, division of all junctional tributaries and stripping to just below the knee.`,
    `Compression is the cornerstone of venous ulcer healing; early endovenous ablation shortens healing time (EVRA), and superficial surgery reduces recurrence (ESCHAR).`,
    `Superficial vein thrombosis of a trunk at least 5 cm long is treated with fondaparinux 2.5 mg subcutaneously daily for 45 days; within 3 cm of the SFJ it is treated as DVT.`,
    `In Nigeria, sickle cell, tropical, Buruli, diabetic and malignant ulcers must be excluded before labelling a leg ulcer venous.`,
  ],

  examTips: [
    `When describing a venous ulcer in a clinical examination, state its site (gaiter area), edge (sloping), base, surrounding skin changes, pulses and ABPI, and say you would exclude arterial disease before compression.`,
    `Describe the Trendelenburg and tourniquet tests accurately, but always add that duplex ultrasound is the investigation of choice and that the bedside tests are not used to plan treatment.`,
    `Know the full CEAP classification, including the 2020 additions (C4c, C2r, C6r), and be able to write a complete CEAP description for a patient.`,
    `Quote landmark trials correctly: ESCHAR (surgery reduces ulcer recurrence, not healing time), EVRA (early ablation speeds healing), CALISTO (fondaparinux for superficial vein thrombosis), SOX (stockings do not prevent post-thrombotic syndrome).`,
    `In the operative viva, emphasise positive identification of the SFJ and the femoral vein, division of all tributaries, stripping only to the knee, and the nerves at risk (saphenous, sural, common peroneal).`,
    `For a groin swelling that empties on lying with a cough impulse and a thrill on coughing, remember saphena varix in the differential diagnosis of femoral hernia.`,
    `In an essay on leg ulcers in Nigeria, show breadth: include sickle cell, tropical, Buruli and Marjolin's ulcers, and stress biopsy of chronic ulcers.`,
  ],

  clinicalPearls: [
    `In a young Nigerian patient with a leg ulcer around the malleoli and no varicose veins, check the haemoglobin genotype before calling it venous; sickle cell ulcers are common and look similar.`,
    `Acute lipodermatosclerosis is red, hot and tender and is frequently misdiagnosed as cellulitis; the clue is its chronic gaiter-area distribution and lack of fever.`,
    `An ABPI above 1.3 in a diabetic patient is not reassuring: calcified arteries make it falsely high, so check toe pressures or arterial duplex.`,
    `Unilateral left leg swelling with varicose veins in a young woman, especially with suprapubic collaterals, should prompt a search for iliac vein compression.`,
    `A bleeding varicose vein stops with elevation and firm pressure; teach every elderly patient and their family this first aid.`,
    `Varicosities on the lateral thigh and leg in a child, with a port-wine stain and a longer limb, suggest Klippel–Trénaunay syndrome; image the deep veins before removing any superficial vein.`,
    `Ankle stiffness is a silent cause of ulcer non-healing because it disables the calf pump; examine the range of ankle movement and refer for physiotherapy.`,
    `Amlodipine is a common, overlooked cause of bilateral ankle oedema labelled as venous disease.`,
  ],

  commonMistakes: [
    `Applying compression bandages without measuring the ABPI, causing pressure necrosis or limb loss in a patient with arterial disease.`,
    `Planning surgery from bedside tourniquet tests alone, which misses SSV, accessory vein and deep reflux and leads to early recurrence.`,
    `Mistaking the common femoral vein for the GSV at groin surgery, or ligating a tributary instead of the junction.`,
    `Stripping the GSV to the ankle or the SSV along the calf, causing saphenous or sural nerve injury.`,
    `Giving repeated courses of antibiotics to colonised venous ulcers without clinical infection, while neglecting compression.`,
    `Labelling every leg ulcer as venous because varicose veins are present, without excluding arterial, sickle cell, neuropathic and malignant causes.`,
    `Treating thrombophlebitis with antibiotics alone without duplex, missing an extension into the deep veins.`,
    `Removing superficial veins in a child with a congenital venous malformation without first confirming that the deep veins are present and patent.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Sidawy AN, Perler BA, eds. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023.`,
    `Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.`,
    `De Maeseneer MG, Kakkos SK, Aherne T, et al. European Society for Vascular Surgery (ESVS) 2022 clinical practice guidelines on the management of chronic venous disease of the lower limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184–267.`,
    `Gloviczki P, Comerota AJ, Dalsing MC, et al. The care of patients with varicose veins and associated chronic venous diseases: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2011;53(5 Suppl):2S–48S.`,
    `National Institute for Health and Care Excellence. Varicose veins: diagnosis and management. Clinical guideline CG168. London: NICE; 2013.`,
    `Barwell JR, Davies CE, Deacon J, et al. Comparison of surgery and compression with compression alone in chronic venous ulceration (ESCHAR study): randomised controlled trial. Lancet. 2004;363(9424):1854–1859.`,
    `Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration. N Engl J Med. 2018;378(22):2105–2114.`,
    `Brittenden J, Cotton SC, Elders A, et al. A randomized trial comparing treatments for varicose veins. N Engl J Med. 2014;371(13):1218–1227.`,
    `Decousus H, Prandoni P, Mismetti P, et al. Fondaparinux for the treatment of superficial-vein thrombosis in the legs. N Engl J Med. 2010;363(13):1222–1232.`,
    `Kahn SR, Shapiro S, Wells PS, et al. Compression stockings to prevent post-thrombotic syndrome: a randomised placebo-controlled trial. Lancet. 2014;383(9920):880–888.`,
    `Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers. SIGN publication no. 120. Edinburgh: SIGN; 2010.`,
    `Labropoulos N, Tiongson J, Pryor L, et al. Definition of venous reflux in lower-extremity veins. J Vasc Surg. 2003;38(4):793–798.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old trader presents with aching legs and prominent tortuous veins on the medial thigh and leg. There is ankle oedema and brown pigmentation above the medial malleolus but no induration or ulcer. Duplex shows great saphenous reflux with a normal deep system and no other cause. Which 2020 CEAP clinical description is most accurate?`,
      options: [`C2,S`, `C2,3,4a,S`, `C2,3,4b,S`, `C3,4c,A`, `C4a,5,S`],
      correctAnswer: 1,
      explanation: `In the full CEAP description every clinical class present is listed, with S for a symptomatic patient. She has varicose veins (C2), oedema (C3) and pigmentation (C4a), and she has symptoms. C2,S alone understates her disease. C4b requires lipodermatosclerosis or atrophie blanche, which she does not have. C4c is corona phlebectatica, and she is symptomatic, so the A suffix is wrong. C5 means a healed ulcer, and there is no history of ulceration.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old diabetic man has a shallow ulcer above the medial malleolus with surrounding pigmentation and varicose veins. Foot pulses are difficult to feel. His ABPI is 0.62. What is the most appropriate compression plan?`,
      options: [`Four-layer bandaging at full pressure`, `Class 3 compression stockings`, `No compression at any stage`, `Reduced compression under specialist supervision after vascular assessment`, `Intermittent pneumatic compression at high pressure only`],
      correctAnswer: 3,
      explanation: `An ABPI between about 0.5 and 0.8 indicates significant arterial disease, so full compression risks pressure necrosis and limb loss. Reduced compression can still be used under supervision once a vascular opinion has been obtained, because venous hypertension still needs treatment. Four-layer bandaging and class 3 stockings deliver full pressure and are unsafe here. Withholding compression entirely is the rule below 0.5, not at this level. High-pressure pneumatic compression is not a standard substitute.`,
    },
    {
      id: 'q3',
      question: `During duplex assessment of a symptomatic patient standing upright, which finding is pathological?`,
      options: [`Retrograde flow of 0.8 seconds in the great saphenous vein after calf release`, `Retrograde flow of 0.6 seconds in the popliteal vein after calf release`, `Retrograde flow of 0.2 seconds in a calf perforator`, `Retrograde flow of 0.3 seconds in the small saphenous vein`, `Retrograde flow of 0.7 seconds in the common femoral vein during Valsalva`],
      correctAnswer: 0,
      explanation: `The accepted cut-off for superficial veins, including the GSV and SSV, is more than 0.5 seconds, so 0.8 seconds in the GSV is pathological. The femoral and popliteal veins use a higher cut-off of more than 1 second, so 0.6 seconds in the popliteal vein and 0.7 seconds in the common femoral vein are within normal limits. Perforator reflux becomes significant beyond about 0.35 seconds, so 0.2 seconds is normal. An SSV reflux time of 0.3 seconds is also below the superficial threshold.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old woman has a venous ulcer for 8 months. ABPI is 1.0. Duplex shows isolated great saphenous reflux with a competent, patent deep system. Her ulcer is being treated with multilayer compression. Based on the EVRA trial, what is the best additional step?`,
      options: [`Continue compression and ablate the vein only after the ulcer heals`, `Add oral pentoxifylline and review in 6 months`, `Split-skin graft the ulcer without venous treatment`, `Subfascial endoscopic perforator surgery`, `Endovenous ablation of the great saphenous vein now, with continued compression`],
      correctAnswer: 4,
      explanation: `EVRA showed that endovenous ablation within two weeks, combined with compression, shortened healing time and increased ulcer-free time compared with deferring ablation until healing. Deferring treatment is the strategy EVRA showed to be inferior. Pentoxifylline is a useful adjunct but does not correct reflux. Grafting without treating the reflux is followed by high recurrence. Perforator surgery is not first-line when isolated truncal reflux explains the disease, because many perforators recover after superficial treatment.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old woman develops a tender red cord along her great saphenous vein in the mid-thigh. Duplex shows thrombus 8 cm long whose upper end is 10 cm below the saphenofemoral junction, with no deep vein thrombosis. Which treatment is best supported by evidence?`,
      options: [`Oral flucloxacillin for 7 days`, `Therapeutic-dose enoxaparin for 3 months`, `Fondaparinux 2.5 mg subcutaneously once daily for 45 days`, `Urgent high saphenous ligation`, `Topical heparin gel alone`],
      correctAnswer: 2,
      explanation: `The CALISTO trial showed that fondaparinux 2.5 mg daily for 45 days reduced extension, recurrence and venous thromboembolism in superficial vein thrombosis at least 5 cm long, so this is the evidence-based choice. Antibiotics are inappropriate because this is thrombosis, not infection. Therapeutic anticoagulation for 3 months is reserved for thrombus within about 3 cm of the junction or co-existing DVT. Urgent ligation has no advantage over anticoagulation. Topical heparin alone is inadequate for a trunk thrombus of this length.`,
    },
    {
      id: 'q6',
      question: `A 19-year-old man has varicosities on the lateral aspect of his left thigh and leg, a port-wine stain on the thigh and a left leg 2 cm longer than the right. He requests removal of the veins. What is the most important next step?`,
      options: [`Imaging of the deep venous system with duplex and MR venography`, `Foam sclerotherapy of the lateral vein`, `Stripping of the lateral vein under general anaesthesia`, `Endovenous laser ablation of the great saphenous vein`, `Reassurance and discharge`],
      correctAnswer: 0,
      explanation: `The triad of capillary malformation, lateral venous anomaly and limb overgrowth is Klippel–Trénaunay syndrome. The deep veins may be hypoplastic or absent, so removing superficial veins could leave the limb without adequate venous drainage. Full deep venous imaging must come first. Sclerotherapy, stripping or ablation before imaging risks severe venous hypertension. The GSV is not the abnormal vein here. Discharging him ignores a condition that needs multidisciplinary follow-up and compression.`,
    },
    {
      id: 'q7',
      question: `At open surgery for great saphenous reflux, which step most reduces the risk of recurrence compared with high ligation alone?`,
      options: [`Ligation of the vein 5 cm below the junction`, `Stripping of the vein to the ankle`, `Preservation of the junctional tributaries`, `Stripping of the vein from the groin to just below the knee`, `Ligation of the small saphenous vein routinely`],
      correctAnswer: 3,
      explanation: `Trials show that adding stripping of the thigh GSV to flush junctional ligation reduces recurrence compared with ligation alone. Stripping only to just below the knee avoids saphenous nerve injury, which is common with stripping to the ankle. Ligation below the junction leaves a stump with tributaries that drives recurrence, as does preserving junctional tributaries. Routine SSV ligation without SSV reflux is unnecessary and risks nerve injury in the popliteal fossa.`,
    },
    {
      id: 'q8',
      question: `A 24-year-old woman with SS haemoglobin has a painful ulcer above the lateral malleolus for 6 months. There are no varicose veins, the ABPI is 1.1 and duplex is normal. What is the most likely diagnosis?`,
      options: [`Venous ulcer`, `Sickle cell leg ulcer`, `Arterial ulcer`, `Neuropathic ulcer`, `Pyoderma gangrenosum`],
      correctAnswer: 1,
      explanation: `Leg ulcers around the malleoli are a well-recognised complication of sickle cell disease, particularly in young adults with SS haemoglobin, and are painful, slow to heal and recurrent. Normal duplex and the absence of varicosities make a venous ulcer unlikely. A normal ABPI argues against an arterial ulcer. Neuropathic ulcers are typically painless and plantar. Pyoderma gangrenosum is possible but has a violaceous undermined edge and associated systemic disease, and is far less common in this setting.`,
    },
    {
      id: 'q9',
      question: `Which mechanism best explains why patients with venous hypertension develop skin damage in the gaiter area?`,
      options: [`Arterial steal from dilated veins`, `Lymphatic aplasia secondary to reflux`, `Primary bacterial infection of the dermis`, `Autoimmune destruction of venous valves`, `Leucocyte activation and chronic inflammation in the microcirculation`],
      correctAnswer: 4,
      explanation: `Current understanding centres on venous hypertension causing endothelial activation, leucocyte trapping and migration, release of proteolytic enzymes and cytokines, and chronic inflammation that leads to pigmentation, lipodermatosclerosis and ulceration. Arterial steal is not a feature of venous disease. Lymphatic damage can follow but is secondary. Infection colonises ulcers but does not cause the skin changes. Valve failure is due to vein wall weakness or thrombosis, not autoimmune destruction.`,
    },
    {
      id: 'q10',
      question: `A 50-year-old man has radiofrequency ablation of the great saphenous vein. Duplex at 1 week shows thrombus extending from the saphenofemoral junction well into the common femoral vein. What is this complication called?`,
      options: [`Neovascularisation`, `Recanalisation`, `Endothermal heat-induced thrombosis`, `Superficial thrombophlebitis`, `Post-thrombotic syndrome`],
      correctAnswer: 2,
      explanation: `Thrombus propagating from an ablated saphenous vein into the deep system after thermal ablation is endothermal heat-induced thrombosis (EHIT). When it extends significantly into the common femoral vein it is generally treated with anticoagulation. Neovascularisation follows open groin surgery and causes recurrence. Recanalisation is reopening of the treated vein, the opposite problem. Superficial thrombophlebitis is confined to superficial veins. Post-thrombotic syndrome is a late chronic consequence of DVT.`,
    },
    {
      id: 'q11',
      question: `A 38-year-old nurse has symptomatic varicose veins from great saphenous reflux. Duplex shows a straight trunk of 7 mm diameter suitable for any technique. All options are available in your hospital. According to NICE CG168, what should be offered first?`,
      options: [`Ultrasound-guided foam sclerotherapy`, `Endothermal ablation`, `High ligation and stripping`, `Class 2 compression stockings long-term`, `Liquid sclerotherapy`],
      correctAnswer: 1,
      explanation: `NICE recommends endothermal ablation (radiofrequency or laser) as first-line treatment for truncal reflux, with foam sclerotherapy if endothermal treatment is unsuitable and surgery if neither is suitable. Foam is effective but has higher recanalisation rates. Surgery is third choice when endovenous methods are available. NICE advises against compression stockings as treatment unless intervention is unsuitable. Liquid sclerotherapy is for telangiectasia and reticular veins, not for a 7 mm trunk.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old woman with a healed venous ulcer has a duplex showing a medial calf perforator under the ulcer scar with outward flow of 0.8 seconds and a diameter of 4 mm. Her superficial reflux was ablated a year ago. Her deep veins are competent. What is the most reasonable description of this perforator?`,
      options: [`A pathological perforator, for which treatment can be considered`, `A normal perforator requiring no action`, `An inward-flowing perforator that is protective`, `A perforator that will always recover after superficial treatment`, `A deep vein segment mislabelled on duplex`],
      correctAnswer: 0,
      explanation: `The SVS/AVF guideline defines a pathological perforator as one with outward flow of about 0.5 seconds or more, diameter of 3.5 mm or more, located beneath a healed or open ulcer. This perforator meets all criteria, and treatment by foam, ablation or SEPS can be considered. It is not normal, because its flow is outward and prolonged. Inward flow is the normal direction. Many perforators recover after superficial treatment, but this one has persisted a year after ablation.`,
    },
    {
      id: 'q13',
      question: `A 48-year-old woman with a long history of venous ulceration notices that the edge of her ulcer has become raised and everted, with friable exuberant tissue that bleeds easily. What is the next step?`,
      options: [`Increase the compression class`, `Apply a silver dressing for 2 weeks`, `Start oral antibiotics`, `Endovenous ablation of the saphenous vein`, `Biopsy of the ulcer edge`],
      correctAnswer: 4,
      explanation: `A change in a long-standing ulcer with raised, everted edges and friable exuberant tissue suggests malignant change, most often squamous cell carcinoma (Marjolin's ulcer). Biopsies from the edge are mandatory before anything else. Increasing compression or applying antimicrobial dressings delays diagnosis. Antibiotics are indicated only for clinical infection. Ablation of reflux is part of venous ulcer care but does not address possible malignancy, which changes the whole management plan.`,
    },
    {
      id: 'q14',
      question: `An 80-year-old woman living alone is brought in after a varicose vein at her ankle bled profusely while she was bathing. Her neighbour wrapped a cloth around it. On arrival bleeding has stopped. Which advice and plan is most appropriate?`,
      options: [`Reassure her that such bleeding is never dangerous`, `Apply a tourniquet if it recurs and come to hospital`, `Admit for emergency high ligation and stripping`, `Teach elevation and direct pressure, and plan foam sclerotherapy of the bleeding vein`, `Prescribe oral tranexamic acid long-term`],
      correctAnswer: 3,
      explanation: `Bleeding from a varicose vein is controlled by lying down, elevating the leg and applying firm direct pressure, and it can be fatal in elderly people living alone, so first-aid teaching is essential. The bleeding vein and the underlying reflux should then be treated; foam sclerotherapy is quick and suitable for an elderly patient. Reassurance that it is harmless is wrong. A tourniquet is unnecessary and can make venous bleeding worse. Emergency open surgery is not needed once bleeding is controlled. Tranexamic acid does not address the cause.`,
    },
    {
      id: 'q15',
      question: `A 34-year-old woman has swelling of the whole left leg and varicose veins over the left suprapubic area and lower abdomen. She had a left iliofemoral DVT after a caesarean section 4 years ago. What is the most useful next investigation?`,
      options: [`Ankle–brachial pressure index`, `Lymphoscintigraphy`, `CT or MR venography of the iliac veins and IVC`, `Photoplethysmography`, `Thrombophilia screen`],
      correctAnswer: 2,
      explanation: `Suprapubic collateral veins with whole-limb swelling after iliofemoral DVT point to iliac vein outflow obstruction, a post-thrombotic problem. Duplex is limited in the pelvis, so CT or MR venography is needed to define the obstruction and plan possible stenting. The ABPI assesses arteries. Lymphoscintigraphy is for suspected lymphoedema, which does not explain the collaterals. Photoplethysmography quantifies venous function without showing the anatomy. A thrombophilia screen would not change the immediate management.`,
    },
    {
      id: 'q16',
      question: `A 42-year-old woman has a 4 cm soft swelling below and lateral to the pubic tubercle that disappears on lying down. It has a cough impulse, and a thrill is felt when she coughs. She has varicose veins on the medial thigh. What is the most likely diagnosis?`,
      options: [`Saphena varix`, `Femoral hernia`, `Inguinal lymphadenopathy`, `Femoral artery aneurysm`, `Psoas abscess`],
      correctAnswer: 0,
      explanation: `A saphena varix is a dilatation of the GSV at its termination. It lies below and lateral to the pubic tubercle, empties on lying down, has a cough impulse and characteristically gives a fluid thrill on coughing, especially in a patient with varicose veins. A femoral hernia lies in the same place and has a cough impulse but does not produce a thrill and is often irreducible. Lymph nodes do not empty on lying. An aneurysm is expansile. A psoas abscess is usually lateral and accompanied by systemic features.`,
    },
    {
      id: 'q17',
      question: `A 46-year-old woman is planned for ultrasound-guided foam sclerotherapy of recurrent varicose veins. Which history would most strongly contraindicate this procedure?`,
      options: [`A previous high ligation and stripping`, `Body mass index of 32 kg/m²`, `Previous superficial thrombophlebitis two years ago`, `Treated hypertension`, `A known symptomatic patent foramen ovale with previous transient ischaemic attack`],
      correctAnswer: 4,
      explanation: `Foam bubbles can pass through a right-to-left shunt into the arterial circulation, and stroke after foam sclerotherapy has been reported in patients with a patent foramen ovale. A known symptomatic right-to-left shunt is therefore a contraindication. Previous surgery is not a contraindication; foam is often the best choice for recurrence. Obesity, past thrombophlebitis and controlled hypertension are not contraindications, although they may influence technique or prophylaxis.`,
    },
    {
      id: 'q18',
      question: `After small saphenous vein surgery through a popliteal incision, a patient cannot dorsiflex his foot and has numbness over the dorsum of the foot. Which nerve has most likely been injured?`,
      options: [`Saphenous nerve`, `Common peroneal (fibular) nerve`, `Sural nerve`, `Tibial nerve`, `Obturator nerve`],
      correctAnswer: 1,
      explanation: `Foot drop with numbness over the dorsum of the foot indicates injury to the common peroneal nerve, which lies close to the saphenopopliteal junction in the lateral popliteal fossa. The sural nerve accompanies the SSV and causes numbness of the lateral foot without weakness. Saphenous nerve injury gives medial leg numbness after GSV surgery. Tibial nerve injury causes loss of plantar flexion and sole sensation. The obturator nerve is not at risk in the popliteal fossa.`,
    },
    {
      id: 'q19',
      question: `A 58-year-old woman with a venous ulcer and GSV reflux asks whether superficial venous surgery will help, given that she already wears her compression. According to the ESCHAR trial, what is the main benefit of adding surgery to compression?`,
      options: [`Faster healing of the current ulcer`, `Reduced need for compression after healing`, `Reduced risk of deep vein thrombosis`, `Reduced recurrence of ulceration after healing`, `Improved arterial perfusion`],
      correctAnswer: 3,
      explanation: `ESCHAR found that superficial venous surgery added to compression did not change the rate of ulcer healing but substantially reduced ulcer recurrence at 12 months and at 3 years. Faster healing was later shown with early endovenous ablation in EVRA, not with surgery in ESCHAR. Compression is still recommended after surgery. Surgery does not reduce DVT risk, and venous surgery has no effect on arterial perfusion.`,
    },
    {
      id: 'q20',
      question: `A 52-year-old man had an extensive proximal deep vein thrombosis 3 years ago. He now has leg heaviness, oedema, pigmentation and venous eczema. Which instrument is specifically designed to diagnose and grade his condition?`,
      options: [`CEAP classification`, `Venous Clinical Severity Score`, `Villalta scale`, `Aberdeen Varicose Vein Questionnaire`, `Wells score`],
      correctAnswer: 2,
      explanation: `The Villalta scale scores five symptoms and six signs to diagnose and grade post-thrombotic syndrome, with a score of 5 or more diagnostic and 15 or more or an ulcer indicating severe disease. CEAP classifies chronic venous disease of any cause but does not grade post-thrombotic syndrome. The VCSS measures severity and change after treatment in general venous disease. The Aberdeen questionnaire measures quality of life in varicose veins. The Wells score estimates the probability of acute DVT.`,
    },
    {
      id: 'q21',
      question: `A 65-year-old man presents with bilateral ankle oedema that began 3 months ago. He has minor reticular veins only. His medications include amlodipine 10 mg daily started 4 months ago. Duplex shows no reflux and patent deep veins. What is the most likely cause of his oedema?`,
      options: [`Chronic venous insufficiency`, `Bilateral deep vein thrombosis`, `Primary lymphoedema`, `Lipoedema`, `Calcium channel blocker therapy`],
      correctAnswer: 4,
      explanation: `Dihydropyridine calcium channel blockers such as amlodipine cause dose-dependent ankle oedema through precapillary vasodilatation, and the timing here is typical. A normal duplex excludes significant venous reflux and DVT. Primary lymphoedema usually presents earlier in life and involves the foot and toes. Lipoedema is a disorder of fat distribution in women that spares the feet. Recognising drug-induced oedema avoids unnecessary venous treatment.`,
    },
    {
      id: 'q22',
      question: `You are setting up a venous ulcer service in a district hospital in south-eastern Nigeria with a hand-held Doppler, crepe bandages, cotton wool and an ultrasound machine, but no endovenous equipment. Which approach is most appropriate for a patient with a venous ulcer and GSV reflux?`,
      options: [`ABPI measurement, multilayer compression by trained nurses, and foam sclerotherapy or open surgery for reflux`, `Long-term oral antibiotics and daily saline dressings`, `Topical herbal applications and bed rest until healing`, `Immediate split-skin grafting without compression`, `Referral abroad for radiofrequency ablation as the only option`],
      correctAnswer: 0,
      explanation: `Safe, effective care is possible with simple resources: measure the ABPI, apply multilayer compression by trained staff, and correct reflux with ultrasound-guided foam sclerotherapy or open surgery. Antibiotics without infection do not heal venous ulcers and promote resistance. Caustic herbal applications harm the wound, and bed rest alone does not treat venous hypertension. Grafting without compression is followed by early recurrence. Endovenous ablation is preferred where available but is not the only effective option.`,
    },
    {
      id: 'q23',
      question: `A 29-year-old woman in her second pregnancy, at 28 weeks, has painful new varicose veins of the left leg and vulval varices. Duplex excludes DVT. What is the most appropriate management?`,
      options: [`Endovenous laser ablation now`, `Foam sclerotherapy of the vulval varices now`, `Compression stockings and elevation, with reassessment several months after delivery`, `High ligation and stripping under spinal anaesthesia`, `Therapeutic anticoagulation until delivery`],
      correctAnswer: 2,
      explanation: `Varicose veins in pregnancy are managed conservatively with compression, elevation and lying on the left side. Many veins regress after delivery, so intervention is deferred until several months postpartum when the residual disease can be assessed. Endovenous ablation, foam sclerotherapy and surgery are avoided during pregnancy. Therapeutic anticoagulation is not indicated for uncomplicated varicose veins; thromboprophylaxis is decided by formal risk assessment.`,
    },
    {
      id: 'q24',
      question: `A 60-year-old man has persistent varicose veins 2 years after high ligation and stripping. Duplex shows a network of small tortuous vessels in the groin connecting the common femoral vein to thigh varicosities. What is the most likely mechanism of recurrence?`,
      options: [`A missed small saphenous reflux`, `Deep venous obstruction`, `An untreated incompetent calf perforator`, `Neovascularisation at the saphenofemoral junction`, `Klippel–Trénaunay syndrome`],
      correctAnswer: 3,
      explanation: `New small tortuous vessels in the scarred groin linking the femoral vein to thigh varices describe neovascularisation, a recognised cause of recurrence after open groin surgery and one reason endovenous techniques are preferred. Missed SSV reflux causes posterior calf varicosities, not groin vessels. Deep obstruction would produce collaterals and swelling, not this pattern. Calf perforators do not explain groin findings. Klippel–Trénaunay syndrome is congenital and presents in childhood.`,
    },
    {
      id: 'q25',
      question: `A 57-year-old woman has a red, hot, hard and very tender area on the medial lower leg above the ankle, with brown pigmentation and varicose veins. She has no fever, the white cell count and CRP are normal, and two courses of antibiotics have not helped. What is the most likely diagnosis?`,
      options: [`Recurrent cellulitis`, `Acute lipodermatosclerosis`, `Erythema nodosum`, `Necrotising fasciitis`, `Superficial thrombophlebitis of the great saphenous vein`],
      correctAnswer: 1,
      explanation: `Acute lipodermatosclerosis is an inflammatory panniculitis of the gaiter area in venous hypertension: red, hot, indurated and very tender, and frequently misdiagnosed as cellulitis. The absence of fever, normal inflammatory markers and failure of antibiotics point away from infection. Erythema nodosum produces tender nodules on the shins, usually bilateral. Necrotising fasciitis causes severe systemic illness. Thrombophlebitis produces a linear cord along a vein rather than a diffuse plaque in the gaiter area.`,
    },
  ],
};

export default article;
